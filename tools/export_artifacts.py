#!/usr/bin/env python3
"""Export wiring CSV and Markdown BOM + placement sheet from ANY Hardware Lab project.json."""

from __future__ import annotations

import argparse
import csv
import json
import math
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
PROJECTS_DIR = REPO_ROOT / "projects"


def fmt_hole(board: dict, coord: list[float]) -> str:
    c, r = int(round(coord[0])), int(round(coord[1]))
    silk = board.get("silkscreen", {})
    if silk.get("style") == "py-alpha-num":
        rows = silk.get("frontRowLabels") or list("ABCDEFGHIJKLMNOPQRST")
        return f"{c:02d}{rows[r - 1]}"
    return f"{silk.get('colPrefix', 'C')}{c:02d},{silk.get('rowPrefix', 'R')}{r:02d}"


def export_project(project_id: str, out_dir: Path) -> None:
    src = PROJECTS_DIR / project_id / "project.json"
    data = json.loads(src.read_text(encoding="utf-8"))
    board = data["board"]
    pitch = float(board.get("pitchMm", 2.54))
    out_dir.mkdir(parents=True, exist_ok=True)

    # 1. Wire list CSV
    csv_path = out_dir / f"{project_id}_wires.csv"
    with csv_path.open("w", encoding="utf-8", newline="") as fh:
        w = csv.writer(fh)
        w.writerow(["wire_id", "variant", "net", "awg", "color", "from_hole", "to_hole", "length_mm", "from_label", "to_label", "notes"])
        for wire in data.get("wires", []):
            pts = wire.get("points", [])
            if len(pts) < 2:
                continue
            length_mm = sum(
                math.hypot((pts[i + 1][0] - pts[i][0]) * pitch, (pts[i + 1][1] - pts[i][1]) * pitch)
                for i in range(len(pts) - 1)
            ) + 2.0
            w.writerow([
                wire.get("id", ""),
                wire.get("variant") or "all",
                wire.get("net", ""),
                wire.get("awg", 30),
                wire.get("colorName", ""),
                fmt_hole(board, pts[0]),
                fmt_hole(board, pts[-1]),
                f"{length_mm:.1f}",
                wire.get("fromLabel", ""),
                wire.get("toLabel", ""),
                wire.get("notes", ""),
            ])

    # 2. Markdown BOM & Placement Summary
    md_path = out_dir / f"{project_id}_bom.md"
    lines = [
        f"# {data['meta']['title']} — Generated BOM & Placement Summary",
        "",
        f"- **Source of Truth:** `projects/{project_id}/project.json`",
        f"- **Board:** `{board['cols']} × {board['rows']}` holes (`{board['widthMm']} × {board['heightMm']} × {board['thicknessMm']} mm` @ `{pitch} mm` pitch)",
        f"- **Evidence Level:** `{data['meta'].get('evidenceLevel', 'NOT_TESTED')}`",
        "",
        "## Bill of Materials",
        "",
        "| Qty | Part | Spec | Notes |",
        "| ---: | :--- | :--- | :--- |",
    ]
    for item in data.get("bom", []):
        lines.append(f"| {item['qty']} | {item['part']} | {item.get('spec', '')} | {item.get('notes', '')} |")
    md_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Exported {csv_path} and {md_path}")


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("project_id", help="Project ID under projects/<id>/")
    ap.add_argument("--out", type=Path, default=None, help="Output directory")
    args = ap.parse_args()
    out_dir = args.out or (PROJECTS_DIR / args.project_id / "exports")
    export_project(args.project_id, out_dir)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
