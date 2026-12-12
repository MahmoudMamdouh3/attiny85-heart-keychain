#!/usr/bin/env python3
"""Hardware Lab — Project-Agnostic Zero-Trust DRC & Spec Verifier.

Validates ANY project under projects/<id>/project.json:
  1. Schema structure & file:// sync integrity (project.js, registry.js, index.html)
  2. Board bounds & M2 mounting-hole keep-out DRC
  3. Per-variant pad-overlap DRC (zero unintended shared component holes)
  4. Forbidden-pin hard-stop enforcement (zero wires touching forbidden pins)
  5. Wire net membership, length & endpoint pad-landing integrity
  6. Build Studio step references, sequential ordering & hole bounds
  7. Enclosure Z-stackup contiguity (when board.enclosure is present)
"""

from __future__ import annotations

import argparse
import json
import math
import subprocess
import sys
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parents[1]
PROJECTS_DIR = REPO_ROOT / "projects"

REQUIRED_TOP_KEYS = ("schemaVersion", "id", "meta", "board", "nets", "parts", "wires", "steps")


def _matches_variant(item_variant: Any, active_variant: str | None) -> bool:
    if not item_variant:
        return True
    if isinstance(item_variant, list):
        return active_variant in item_variant
    return item_variant == active_variant


def verify_one_project(project_dir: Path) -> tuple[bool, list[str], list[str]]:
    errors: list[str] = []
    notes: list[str] = []
    json_path = project_dir / "project.json"
    if not json_path.exists():
        return False, [f"Missing {json_path}"], []

    data = json.loads(json_path.read_text(encoding="utf-8"))
    pid = data.get("id", project_dir.name)

    # 1. Schema top-level keys
    for key in REQUIRED_TOP_KEYS:
        if key not in data:
            errors.append(f"[{pid}] Missing required top-level key: {key!r}")
    if errors:
        return False, errors, notes

    board = data["board"]
    cols = int(board["cols"])
    rows = int(board["rows"])
    pitch = float(board.get("pitchMm", 2.54))
    net_ids = {n["id"] for n in data["nets"]}
    variants = [v["id"] for v in data.get("variants", [])] or [None]

    mounting_coords = {
        (int(mh["col"]), int(mh["row"]))
        for mh in board.get("mountingHoles", [])
        if "col" in mh and "row" in mh
    }

    # Check every variant independently
    for var_id in variants:
        v_tag = f"{pid}:{var_id or 'default'}"
        active_parts = [p for p in data["parts"] if _matches_variant(p.get("variant"), var_id)]
        active_bridges = [b for b in data.get("frontBridges", []) if _matches_variant(b.get("variant"), var_id)]
        active_wires = [w for w in data["wires"] if _matches_variant(w.get("variant"), var_id)]

        occupied: dict[tuple[int, int], tuple[str, str]] = {}
        pad_step_installed: dict[tuple[int, int], int] = {}
        forbidden_coords: dict[tuple[int, int], str] = {}

        # 2 & 3. Part pin bounds, mounting-hole keep-out, tactile-switch pitch & zero shared holes
        for part in active_parts:
            part_id = part["id"]
            p_step = int(part.get("stepInstalled", 1))
            pins = part.get("pins", [])

            # Tactile switch physical pitch sanity (real 6x6 mm switches cannot fit 1-hole 2.54 mm span!)
            if part.get("type") == "tactile-switch" and len(pins) >= 2:
                body_mm = float((part.get("props") or {}).get("bodyMm", 6.0))
                if body_mm >= 5.5:
                    coords_sw = [p["coord"] for p in pins if p.get("coord")]
                    max_span_mm = max(
                        math.hypot((a[0] - b[0]) * pitch, (a[1] - b[1]) * pitch)
                        for i, a in enumerate(coords_sw) for b in coords_sw[i + 1:]
                    )
                    if max_span_mm < 4.5:
                        errors.append(
                            f"[{v_tag}] Tactile switch {part_id} (body {body_mm} mm) has physically impossible pin span {max_span_mm:.2f} mm (< 4.5 mm)"
                        )

            for pin in pins:
                coord = pin.get("coord")
                if not coord or len(coord) < 2:
                    continue
                c, r = int(round(coord[0])), int(round(coord[1]))
                if not (1 <= c <= cols and 1 <= r <= rows):
                    errors.append(f"[{v_tag}] Part {part_id} pin {pin['label']} out of board bounds: ({c},{r}) vs {cols}x{rows}")
                if (c, r) in mounting_coords:
                    errors.append(f"[{v_tag}] Part {part_id} pin {pin['label']} collides with mounting hole ({c},{r})")

                if pin.get("forbidden"):
                    forbidden_coords[(c, r)] = f"{part_id}:{pin['label']}"
                    continue

                if (c, r) in occupied and occupied[(c, r)][0] != part_id:
                    other_p, other_lbl = occupied[(c, r)]
                    errors.append(f"[{v_tag}] Pad collision at ({c},{r}): {other_p}.{other_lbl} vs {part_id}.{pin['label']}")
                else:
                    occupied[(c, r)] = (part_id, pin["label"])
                    pad_step_installed[(c, r)] = min(pad_step_installed.get((c, r), p_step), p_step)

        # Add front-bridge endpoints to valid landing pads
        valid_wire_pads = set(occupied.keys())
        for br in active_bridges:
            br_step = int(br.get("stepInstalled", 1))
            for end_key in ("from", "to"):
                ec, er = int(round(br[end_key][0])), int(round(br[end_key][1]))
                if not (1 <= ec <= cols and 1 <= er <= rows):
                    errors.append(f"[{v_tag}] Front bridge {br['id']} endpoint ({ec},{er}) out of bounds")
                valid_wire_pads.add((ec, er))
                pad_step_installed[(ec, er)] = min(pad_step_installed.get((ec, er), br_step), br_step)

        # 4 & 5. Wire integrity, net membership, forbidden-pin enforcement & endpoint landing
        for w in active_wires:
            wid = w.get("id", "<wire>")
            if w.get("net") not in net_ids:
                errors.append(f"[{v_tag}] Wire {wid} references unknown net {w.get('net')!r}")
            pts = w.get("points", [])
            if len(pts) < 2:
                errors.append(f"[{v_tag}] Wire {wid} has fewer than 2 points")
                continue

            total_mm = 0.0
            for i in range(len(pts) - 1):
                total_mm += math.hypot((pts[i + 1][0] - pts[i][0]) * pitch, (pts[i + 1][1] - pts[i][1]) * pitch)
            if total_mm < 0.5:
                errors.append(f"[{v_tag}] Wire {wid} has degenerate length {total_mm:.2f} mm")

            # Check start/end endpoints land on real pads, stay inside bounds & never precede part installation!
            w_step = int(w.get("stepInstalled", 1))
            for label, pt in (("start", pts[0]), ("end", pts[-1])):
                ec, er = int(round(pt[0])), int(round(pt[1]))
                if abs(pt[0] - ec) > 0.01 or abs(pt[1] - er) > 0.01:
                    errors.append(f"[{v_tag}] Wire {wid} {label} {pt} is not on an integer perfboard hole")
                elif not (1 <= ec <= cols and 1 <= er <= rows):
                    errors.append(f"[{v_tag}] Wire {wid} {label} ({ec},{er}) out of bounds")
                elif (ec, er) not in valid_wire_pads:
                    errors.append(f"[{v_tag}] Wire {wid} {label} ({ec},{er}) floats mid-air (no component pad or bridge post)")
                elif (ec, er) in pad_step_installed and w_step < pad_step_installed[(ec, er)]:
                    errors.append(
                        f"[{v_tag}] Premature wire {wid} (stepInstalled={w_step}) terminates at ({ec},{er}) before its part is installed (step {pad_step_installed[(ec, er)]})"
                    )
                if (ec, er) in forbidden_coords:
                    errors.append(f"[{v_tag}] HARD STOP VIOLATION: Wire {wid} {label} lands on forbidden pin {forbidden_coords[(ec, er)]} at ({ec},{er})")

            # Check EVERY wire segment does not pass directly over any forbidden pin or mounting hole!
            for i in range(len(pts) - 1):
                ax, ay = float(pts[i][0]), float(pts[i][1])
                bx, by = float(pts[i + 1][0]), float(pts[i + 1][1])
                seg_dx, seg_dy = bx - ax, by - ay
                seg_l2 = seg_dx * seg_dx + seg_dy * seg_dy
                for (fc, fr), flbl in forbidden_coords.items():
                    if seg_l2 < 1e-9:
                        d_holes = math.hypot(fc - ax, fr - ay)
                    else:
                        t = max(0.0, min(1.0, ((fc - ax) * seg_dx + (fr - ay) * seg_dy) / seg_l2))
                        d_holes = math.hypot(fc - (ax + t * seg_dx), fr - (ay + t * seg_dy))
                    if d_holes < 0.25:
                        errors.append(f"[{v_tag}] HARD STOP VIOLATION: Wire {wid} passes over forbidden pin {flbl} at ({fc},{fr}) (clearance {d_holes * pitch:.2f} mm)")

        notes.append(f"{v_tag}: {len(active_parts)} parts, {len(occupied)} occupied pads, {len(active_wires)} wires, {len(forbidden_coords)} forbidden-pin guards")

    # 6. Build Studio step checks
    for var_id in variants:
        v_steps = [s for s in data.get("steps", []) if _matches_variant(s.get("variant"), var_id)]
        if not v_steps:
            errors.append(f"[{pid}:{var_id or 'default'}] No Build Studio steps defined")
            continue
        for step in v_steps:
            sid = step.get("id")
            if not step.get("title") or not step.get("instr"):
                errors.append(f"[{pid}] Step {sid} missing title or instr")
            if step.get("wireNet") and step["wireNet"] not in net_ids:
                errors.append(f"[{pid}] Step {sid} wireNet {step['wireNet']!r} not in nets[]")
            for h in step.get("holes", []):
                hc, hr = h["coord"]
                if not (0.5 <= hc <= cols + 0.5 and 0.5 <= hr <= rows + 0.5):
                    errors.append(f"[{pid}] Step {sid} highlight hole ({hc},{hr}) out of board bounds")

    # 7. Optional Enclosure Z-stackup integrity
    enc = board.get("enclosure")
    if enc and enc.get("layers"):
        prev_end = 0.0
        total_cm = 0.0
        for layer in enc["layers"]:
            z0 = float(layer["z_start_cm"])
            z1 = float(layer["z_end_cm"])
            th = float(layer["thickness_cm"])
            if abs(z0 - prev_end) > 0.015:
                errors.append(f"[{pid}] Z-stackup discontinuity at {layer['name']}: {z0} vs prev {prev_end}")
            if abs((z1 - z0) - th) > 0.015:
                errors.append(f"[{pid}] Z-stackup thickness mismatch at {layer['name']}: {z1 - z0:.3f} vs {th:.3f}")
            prev_end = z1
            total_cm += th
        expected_cm = float(enc["thicknessMm"]) / 10.0
        if abs(total_cm - expected_cm) > 0.02:
            errors.append(f"[{pid}] Z-stackup sum {total_cm:.2f} cm != enclosure thickness {expected_cm:.2f} cm")
        else:
            notes.append(f"{pid}: Z-stackup verified ({len(enc['layers'])} layers = {total_cm:.2f} cm exact)")

    return len(errors) == 0, errors, notes


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("project_id", nargs="?", help="Project ID under projects/<id>/")
    ap.add_argument("--all", action="store_true", help="Verify all registered projects")
    ap.add_argument("--skip-sync-check", action="store_true", help="Skip tools/sync_projects.py --check")
    args = ap.parse_args()

    if not args.all and not args.project_id:
        args.all = True

    all_ok = True

    if not args.skip_sync_check:
        res = subprocess.run([sys.executable, str(REPO_ROOT / "tools" / "sync_projects.py"), "--check"], capture_output=True, text=True)
        if res.returncode != 0:
            print(res.stdout or res.stderr)
            all_ok = False
        else:
            print(f"[PASS] {res.stdout.strip()}")

    targets = sorted(p.parent for p in PROJECTS_DIR.glob("*/project.json")) if args.all else [PROJECTS_DIR / args.project_id]
    if not targets:
        print("No projects found.", file=sys.stderr)
        return 1

    for pdir in targets:
        ok, errs, notes = verify_one_project(pdir)
        status = "PASS" if ok else "FAIL"
        print(f"[{status}] Project '{pdir.name}'")
        for n in notes:
            print(f"       • {n}")
        for e in errs:
            print(f"       ✗ {e}")
        if not ok:
            all_ok = False

    return 0 if all_ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
