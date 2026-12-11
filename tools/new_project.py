#!/usr/bin/env python3
"""Scaffold a brand-new Hardware Lab project under projects/<project-id>/ with zero boilerplate.

Example:
  python3 tools/new_project.py esp32-weather-station --title "ESP32 Weather Station" --cols 20 --rows 28
  python3 tools/sync_projects.py
  python3 tools/verify_project.py esp32-weather-station
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
PROJECTS_DIR = REPO_ROOT / "projects"


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("project_id", help="URL-safe lowercase slug (e.g. esp32-weather-station)")
    ap.add_argument("--title", default=None, help="Human-readable project title")
    ap.add_argument("--cols", type=int, default=20, help="Perfboard columns (2.54 mm pitch)")
    ap.add_argument("--rows", type=int, default=28, help="Perfboard rows (2.54 mm pitch)")
    ap.add_argument("--with-plugin", action="store_true", help="Also generate an optional plugin.js stub")
    ap.add_argument("--force", action="store_true", help="Overwrite if project folder already exists")
    args = ap.parse_args()

    pid = args.project_id.strip().lower()
    if not re.match(r"^[a-z0-9][a-z0-9-]{1,48}$", pid):
        print("ERROR: project_id must match ^[a-z0-9][a-z0-9-]{1,48}$", file=sys.stderr)
        return 1

    target_dir = PROJECTS_DIR / pid
    if target_dir.exists() and not args.force:
        print(f"ERROR: {target_dir} already exists (pass --force to overwrite)", file=sys.stderr)
        return 1

    title = args.title or pid.replace("-", " ").title()
    cols, rows = args.cols, args.rows
    pitch = 2.54
    width_mm = round((cols + 1) * pitch, 2)
    height_mm = round((rows + 1) * pitch, 2)
    mid_c = max(4, cols // 2)
    mid_r = max(6, rows // 2)

    manifest = {
        "schemaVersion": 1,
        "id": pid,
        "meta": {
            "title": title,
            "switcherLabel": f"{title} ({cols}×{rows})",
            "subtitle": f"{cols}×{rows} Perfboard ({width_mm}×{height_mm} mm) · Starter Hardware Lab Project",
            "badge": f"{cols}×{rows} Perfboard · Starter",
            "accent": "#22d3ee",
            "evidenceLevel": "NOT_TESTED",
            "difficulty": "Beginner",
            "defaultAmbientLight": 0.60,
        },
        "board": {
            "cols": cols,
            "rows": rows,
            "pitchMm": pitch,
            "widthMm": width_mm,
            "heightMm": height_mm,
            "thicknessMm": 1.6,
            "padOdMm": 1.70,
            "padIdMm": 1.00,
            "maskColor": "#08522d",
            "silkscreen": {
                "style": "grid-cr",
                "colPrefix": "C",
                "rowPrefix": "R",
                "padDigits": 2,
                "ovalEdgePads": False,
                "hasRefColumnOnBack": False,
            },
            "mountingHoles": [
                {"id": "MH_TL", "col": 1, "row": 1, "drillMm": 2.2, "odMm": 3.4},
                {"id": "MH_TR", "col": cols, "row": 1, "drillMm": 2.2, "odMm": 3.4},
                {"id": "MH_BL", "col": 1, "row": rows, "drillMm": 2.2, "odMm": 3.4},
                {"id": "MH_BR", "col": cols, "row": rows, "drillMm": 2.2, "odMm": 3.4},
            ],
        },
        "variants": [{"id": "default", "label": "Standard", "default": True}],
        "nets": [
            {"id": "vcc", "label": "VCC", "sublabel": "Red 28 AWG", "color": "#ef4444", "defaultVisible": True},
            {"id": "gnd", "label": "GND", "sublabel": "Black 28 AWG", "color": "#111827", "defaultVisible": True},
            {"id": "sig", "label": "Signals", "sublabel": "Yellow 30 AWG", "color": "#facc15", "defaultVisible": True},
        ],
        "explodeLayers": {
            "frontControls": 10.0,
            "backWires": -5.5,
            "backParts": -11.0,
        },
        "layerToggles3d": [],
        "parts": [
            {
                "id": "sw_main",
                "shortName": "SW1",
                "type": "tactile-switch",
                "side": "front",
                "name": "User Tactile Button (SW1)",
                "value": "6×6 mm Tactile Switch",
                "coords": f"FRONT · C{mid_c:02d},R{mid_r:02d}",
                "summary": "Starter tactile switch wired active-LOW to resistor R1.",
                "stepInstalled": 1,
                "explodeLayer": "frontControls",
                "props": {"bodyMm": 6.0, "totalH": 5.5, "capLabel": "BTN", "accentColor": "#22d3ee"},
                "pins": [
                    {"label": "SIG", "coord": [mid_c, mid_r], "color": "amber", "role": "Signal terminal"},
                    {"label": "GND", "coord": [mid_c, mid_r + 1], "color": "sky", "role": "Ground return"},
                ],
            },
            {
                "id": "r1",
                "shortName": "R1",
                "type": "resistor-axial",
                "side": "back",
                "name": "330 Ω Series Resistor (R1)",
                "value": "330Ω",
                "coords": f"BACK · C{mid_c + 3:02d},R{mid_r:02d}–R{mid_r + 3:02d}",
                "summary": "Starter axial 1/4W resistor on Back side.",
                "stepInstalled": 2,
                "explodeLayer": "backParts",
                "props": {},
                "pins": [
                    {"label": "IN", "coord": [mid_c + 3, mid_r], "color": "amber", "role": "Connected to SW1 SIG"},
                    {"label": "OUT", "coord": [mid_c + 3, mid_r + 3], "color": "red", "role": "Output pad"},
                ],
            },
        ],
        "frontBridges": [],
        "wires": [
            {
                "id": "W01",
                "net": "sig",
                "side": "back",
                "color": "#facc15",
                "colorName": "Yellow 30AWG",
                "awg": 30,
                "stepInstalled": 2,
                "fromLabel": f"SW1 SIG (C{mid_c:02d},R{mid_r:02d})",
                "toLabel": f"R1 IN (C{mid_c + 3:02d},R{mid_r:02d})",
                "points": [[mid_c, mid_r], [mid_c + 3, mid_r]],
                "notes": "Starter signal wire — replace with your circuit netlist.",
            }
        ],
        "bom": [
            {"qty": 1, "part": f"{cols}×{rows} Perfboard", "spec": f"{width_mm}×{height_mm}×1.6 mm", "notes": "2.54 mm pitch"},
            {"qty": 1, "part": "6×6 mm Tactile Switch", "spec": "Through-hole", "notes": "SW1"},
            {"qty": 1, "part": "330 Ω 1/4W Resistor", "spec": "Axial", "notes": "R1"},
        ],
        "steps": [
            {
                "id": 1,
                "phase": "Phase 1 · Prep",
                "title": "Step 1 — Mount Front Switch SW1",
                "side": "front",
                "tools": "Soldering iron, 60/40 solder",
                "instr": f"<p>Seat <strong>SW1</strong> on the Front face at <code>C{mid_c:02d},R{mid_r:02d}</code> and solder from the Back.</p>",
                "tip": "Check alignment before soldering the second leg.",
                "expect": "SW1 sits flat against the perfboard.",
                "holes": [{"coord": [mid_c, mid_r], "label": "SIG", "color": "amber"}],
                "checkItems": ["SW1 mounted flat and soldered cleanly."],
            },
            {
                "id": 2,
                "phase": "Phase 2 · Wiring",
                "title": "Step 2 — Mount Back Resistor R1 & Wire W01",
                "side": "back",
                "wireNet": "sig",
                "tools": "30 AWG wire, flush cutters",
                "instr": f"<p>Install <strong>R1</strong> at <code>C{mid_c + 3:02d},R{mid_r:02d}–R{mid_r + 3:02d}</code> and solder wire <code>W01</code> from <code>SW1 SIG</code> to <code>R1 IN</code>.</p>",
                "tip": "Keep stripped copper ends short (~0.8 mm) so no stray bare wire touches neighboring pads.",
                "expect": "Clean point-to-point connection verified with multimeter continuity test.",
                "holes": [
                    {"coord": [mid_c, mid_r], "label": "SW1", "color": "amber"},
                    {"coord": [mid_c + 3, mid_r], "label": "R1 IN", "color": "amber"},
                ],
                "checkItems": ["R1 soldered cleanly.", "Continuity beep verified across W01."],
            },
        ],
    }

    target_dir.mkdir(parents=True, exist_ok=True)
    (target_dir / "project.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    if args.with_plugin:
        plugin_stub = (
            "(function (HWLab) {\n"
            "  'use strict';\n"
            f"  HWLab.registerPlugin('{pid}', {{\n"
            "    mount(container, api) {\n"
            f"      container.innerHTML = '<div class=\"rounded-2xl bg-slate-900/95 border border-slate-800 p-4 text-xs text-slate-300\">Custom plugin mounted for <strong>{pid}</strong>.</div>';\n"
            "    },\n"
            "    unmount() {},\n"
            "  });\n"
            "})(window.HWLab);\n"
        )
        (target_dir / "plugin.js").write_text(plugin_stub, encoding="utf-8")

    print(f"Created starter project -> {target_dir.relative_to(REPO_ROOT)}/project.json")
    print("Next steps:")
    print("  1. python3 tools/sync_projects.py")
    print(f"  2. python3 tools/verify_project.py {pid}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
