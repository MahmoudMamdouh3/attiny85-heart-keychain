#!/usr/bin/env python3
"""Import ESP32-S3-Handheld-Gaming-Console's hardware/layout.json + wire_list.csv into Hardware Lab project.json.

Read-only with respect to the ESP32-S3 source repository; deterministically generates
projects/esp32-s3-handheld/project.json with exact pad-level coordinates, forbidden-pin
metadata, Z-stackup zones (2xAA safe vs 3xAA collision variant), and a 10-step Build Studio.
"""

from __future__ import annotations

import argparse
import csv
import json
import re
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parents[1]
DEFAULT_BMO_REPO = REPO_ROOT.parent / "ESP32-S3-Handheld-Gaming-Console"
OUT_JSON = REPO_ROOT / "projects" / "esp32-s3-handheld" / "project.json"

WIRE_COLOR_HEX = {
    "Red": "#ef4444",
    "Black": "#111827",
    "Yellow": "#facc15",
    "Blue": "#38bdf8",
    "Orange": "#fb923c",
    "Green": "#22c55e",
    "White": "#f8fafc",
    "Purple": "#c084fc",
    "Grey": "#94a3b8",
}


def parse_hole(hole_str: str) -> list[int]:
    m = re.match(r"C(\d+)\s*,\s*R(\d+)", hole_str.strip())
    if not m:
        raise ValueError(f"Unrecognized hole coordinate: {hole_str!r}")
    return [int(m.group(1)), int(m.group(2))]


def route_clean_ortho(src: list[int], dst: list[int], wire_id: str, idx: int) -> list[list[float]]:
    """Build clean orthogonal / chamfered perfboard routing between exact hole endpoints."""
    c0, r0 = src
    c1, r1 = dst
    if c0 == c1 or r0 == r1:
        return [[c0, r0], [c1, r1]]

    # Display SPI wires (W01..W07): route cleanly up central/upper corridor into Row 3 header
    if wire_id in {"W01", "W02", "W03", "W04", "W05", "W06", "W07"}:
        lane_c = 14.0 + (idx % 3) * 0.35 if c0 == 13 else (1.5 + (idx % 4) * 0.25 if r0 < 10 else 14.2 + (idx % 5) * 0.28)
        if c0 == 3 and r0 == 5:
            return [[c0, r0], [3, 3.6], [15, 3.6], [c1, r1]]
        if c0 == 13 and r0 == 5:
            return [[c0, r0], [13.5, 4.0], [c1, 4.0], [c1, r1]]
        # SPI lines from C03,R12..R18 -> route right across gap at R04..R03 or neatly up C14.x channel
        mid_r = max(3.6, min(4.6, 3.6 + (idx % 5) * 0.2))
        mid_c = 14.2 + (idx % 5) * 0.22
        return [[c0, r0], [mid_c, r0], [mid_c, mid_r], [c1, mid_r], [c1, r1]]

    # MicroSD shared SPI wires (W08..W13): bridge neatly across C14..C15 corridor to C16
    if wire_id in {"W08", "W09", "W10", "W11", "W12", "W13"}:
        mid_c = 14.4 + (idx % 4) * 0.25
        return [[c0, r0], [mid_c, r0], [mid_c, r1], [c1, r1]]

    # Button wires (W14..W21, W23..W26): drop vertically down tidy left/center channels
    if c0 == 3:
        lane_c = 1.4 + (idx % 5) * 0.25 if c1 <= 7 else 14.4 + (idx % 4) * 0.25
        return [[c0, r0], [lane_c, r0], [lane_c, r1], [c1, r1]]
    lane_c = 14.6 + (idx % 5) * 0.25
    return [[c0, r0], [lane_c, r0], [lane_c, r1], [c1, r1]]


def build_bmo_manifest(bmo_repo: Path) -> dict[str, Any]:
    layout = json.loads((bmo_repo / "hardware" / "layout.json").read_text(encoding="utf-8"))
    variant_3xaa_path = bmo_repo / "hardware" / "layout_3xaa_variant.json"
    variant_3xaa = json.loads(variant_3xaa_path.read_text(encoding="utf-8")) if variant_3xaa_path.exists() else None
    wire_csv_path = bmo_repo / "docs" / "wiring" / "wire_list.csv"
    with wire_csv_path.open("r", encoding="utf-8") as fh:
        wire_rows = list(csv.DictReader(fh))

    pb = layout["perfboard"]
    env = layout["enclosure"]["owner_reference_cm"]
    z_stack = layout["z_stackup"]

    cols = int(pb["columns"])
    rows = int(pb["rows"])
    pitch_mm = round(float(pb["pitch_cm"]) * 10, 2)
    width_mm = round(float(pb["width_cm"]) * 10, 2)
    height_mm = round(float(pb["height_cm"]) * 10, 2)
    thickness_mm = round(float(pb["thickness_cm"]) * 10, 2)

    # Collect DevKitC-1 wired pins dynamically from wire_list.csv + critical forbidden hazard pins!
    devkit_pins_by_coord: dict[tuple[int, int], dict[str, Any]] = {}
    for row in wire_rows:
        if row["from_component"] == "ESP32-S3-DevKitC-1":
            coord = tuple(parse_hole(row["from_hole"]))
            pin_lbl = row["from_pin"]
            sig = row["signal"]
            color = "red" if "3V3" in pin_lbl else ("sky" if "GND" in pin_lbl else ("amber" if "TFT" in sig else ("purple" if "SD" in sig else "emerald")))
            if coord in devkit_pins_by_coord:
                existing = devkit_pins_by_coord[coord]
                if sig not in existing["role"]:
                    existing["role"] += f"; {sig}"
            else:
                devkit_pins_by_coord[coord] = {
                    "label": pin_lbl,
                    "coord": list(coord),
                    "color": color,
                    "role": f"{sig} -> {row['to_component']} ({row['to_hole']})",
                }

    # Add Forbidden Hardware Hard-Stop Pins (strapping 0, 3, 45, 46; Octal PSRAM 35-37) for live 2D/3D safety overlay
    forbidden_pin_coords = [
        ("GPIO3 (STRAP)", [3, 13], "DO NOT SOLDER — Boot strapping pin (JTAG source)"),
        ("GPIO46 (STRAP)", [3, 14], "DO NOT SOLDER — Boot strapping pin (LOG/ROM)"),
        ("GPIO37 (PSRAM)", [13, 15], "DO NOT SOLDER — Reserved for 8 MB Octal SPI PSRAM"),
        ("GPIO36 (PSRAM)", [13, 17], "DO NOT SOLDER — Reserved for 8 MB Octal SPI PSRAM"),
        ("GPIO35 (PSRAM)", [13, 18], "DO NOT SOLDER — Reserved for 8 MB Octal SPI PSRAM"),
        ("GPIO0 (BOOT)", [13, 19], "DO NOT SOLDER — Boot mode strapping pin"),
        ("GPIO45 (STRAP)", [13, 20], "DO NOT SOLDER — VDD_SPI voltage strapping pin"),
    ]
    devkit_pins = list(devkit_pins_by_coord.values())
    for flbl, fcoord, frole in forbidden_pin_coords:
        if tuple(fcoord) not in devkit_pins_by_coord:
            devkit_pins.append({
                "label": flbl,
                "coord": fcoord,
                "color": "red",
                "forbidden": True,
                "role": frole,
            })

    # Display header pins from wire_list.csv (C14..C20, R03)
    tft_pins = []
    for row in wire_rows:
        if row["to_component"] == "ST7789_2.4_TFT":
            c = parse_hole(row["to_hole"])
            col_tag = "red" if "VCC" in row["to_pin"] else ("sky" if "GND" in row["to_pin"] else "amber")
            tft_pins.append({
                "label": row["to_pin"],
                "coord": c,
                "color": col_tag,
                "role": f"{row['signal']} ← DevKit {row['from_pin']} ({row['from_hole']})",
            })

    # MicroSD breakout header pins from wire_list.csv (C16, R06..R11)
    sd_pins = []
    for row in wire_rows:
        if row["to_component"] == "MicroSD_Breakout":
            c = parse_hole(row["to_hole"])
            col_tag = "red" if "VCC" in row["to_pin"] else ("sky" if "GND" in row["to_pin"] else "purple")
            sd_pins.append({
                "label": row["to_pin"],
                "coord": c,
                "color": col_tag,
                "role": f"{row['signal']} ← DevKit {row['from_pin']} ({row['from_hole']})",
            })

    parts: list[dict[str, Any]] = [
        {
            "id": "st7789_display",
            "shortName": "ST7789",
            "type": "tft-module",
            "side": "front",
            "name": '2.4" ST7789VW SPI TFT Display (320×240)',
            "value": '2.4" 320×240 · 80 MHz FSPI',
            "coords": "FRONT · Header C14..C20, R03 · Panel 67×43 mm",
            "summary": "2.4\" 320×240 ST7789 SPI TFT mounted on the front side above the perfboard. Shares FSPI bus (SCK=GPIO12, MOSI=GPIO11) with MicroSD via SpiArbiter::ScopedLock. Add 10 kΩ pull-up on CS (GPIO10) and 0.1 µF decoupling cap at header.",
            "stepInstalled": 5,
            "explodeLayer": "frontDisplay",
            "props": {
                "centerCoord": [16, 13.5],
                "pcbWidthMm": 67.0,
                "pcbHeightMm": 43.0,
                "activeWidthMm": 49.0,
                "activeHeightMm": 36.7,
                "screenLabel": '2.4" ST7789 · 320×240 · 80 MHz FSPI',
            },
            "pins": tft_pins,
        },
        {
            "id": "esp32_devkit",
            "shortName": "ESP32-S3",
            "type": "devkit-carrier",
            "side": "back",
            "name": "ESP32-S3-DevKitC-1-N16R8 (44-Pin Carrier)",
            "value": "16 MB QIO Flash · 8 MB OPI PSRAM",
            "coords": "BACK · Upper Y Zone · C03..C13, R04..R29 (25.4×63.3 mm)",
            "summary": "Core MCU mounted vertically in the Upper Y Rear Zone behind the display (USB-C facing downward). Hard-stop profile: FlashMode=qio, FlashSize=16M, PSRAM=opi. NEVER solder to strapping (0, 3, 45, 46), SPI Flash (26–32), or Octal PSRAM (33–37) pins!",
            "stepInstalled": 3,
            "explodeLayer": "backModules",
            "props": {
                "colsSpan": [3, 13],
                "rowsSpan": [4, 29],
                "widthMm": 25.4,
                "heightMm": 63.3,
                "depthMm": 13.5,
                "headerHeightMm": 4.8,
                "rfLabel": "ESP32-S3 WROOM-1",
                "boardLabel": "DevKitC-1 N16R8",
                "forbiddenPins": layout["spi_and_auxiliary_pins"]["reserved_pins"],
            },
            "pins": devkit_pins,
        },
        {
            "id": "microsd_breakout",
            "shortName": "MicroSD",
            "type": "microsd-breakout",
            "side": "back",
            "name": "MicroSD Breakout Module (3.3V SPI)",
            "value": "Shared FSPI · MISO <= 3.3V",
            "coords": "BACK · Upper Y Zone · C16..C25, R05..R21 (24.0×42.0 mm)",
            "summary": "3.3V SPI MicroSD breakout sitting beside DevKitC-1 in the Upper Y Zone (1.34 cm spare Z clearance). CRITICAL SAFETY CHECK: verify idle MISO voltage is <= 3.30 V with a multimeter before connecting to GPIO15! Add 10 µF + 0.1 µF decoupling caps and 10 kΩ pull-up on SD_CS (GPIO13).",
            "stepInstalled": 6,
            "explodeLayer": "backModules",
            "props": {
                "colsSpan": [16, 25],
                "rowsSpan": [5, 21],
                "widthMm": 24.0,
                "heightMm": 42.0,
                "depthMm": 4.0,
            },
            "pins": sd_pins,
        },
        {
            "id": "boost_module",
            "shortName": "5V Boost",
            "type": "boost-module",
            "side": "back",
            "name": "5V Step-Up Boost Module (PowerBoost 1000 / TI TPS61022)",
            "value": "2×AA -> 5V Regulated (ADR-0006)",
            "coords": "BACK · Upper Y Zone · C18..C26, R22..R28 (20.3×15.2 mm)",
            "summary": "Reserved boost-converter slot below the MicroSD breakout (1.24 cm spare Z clearance). Per ADR-0006, use Adafruit PowerBoost 1000 Basic (#2030) or TI TPS61022 for 2×AA NiMH (2.0–2.9 V input); Pololu S7V7F5 / U3V40F5 are withdrawn for 2×AA.",
            "stepInstalled": 8,
            "explodeLayer": "backModules",
            "props": {
                "colsSpan": [18, 26],
                "rowsSpan": [22, 28],
                "widthMm": 20.3,
                "heightMm": 15.2,
                "depthMm": 5.0,
            },
            "pins": [],
        },
        {
            "id": "battery_2xaa",
            "shortName": "2×AA Pack",
            "type": "battery-aa-pack",
            "side": "back",
            "name": "2×AA NiMH Battery Holder (Lower Y Safe Bay)",
            "value": "58.0×32.0×16.5 mm · +0.9 mm Z Clearance",
            "coords": "BACK · Lower Y Zone · x=1.50..7.30 cm, y=8.10..11.30 cm",
            "summary": "Sits behind the flat solder pins of the D-pad and ABXY switches in the Lower Y Zone (y=7.80..11.80 cm). Does NOT overlap DevKitC-1 in Y, keeping total console thickness strictly within the 3.20 cm shell (+0.09 cm Z clearance)!",
            "stepInstalled": 9,
            "explodeLayer": "backPower",
            "variant": "2xaa_safe",
            "props": {
                "cellCount": 2,
                "centerCoord": [16, 37.5],
                "widthMm": 58.0,
                "heightMm": 32.0,
                "depthMm": 16.5,
                "collisionWarning": False,
            },
            "pins": [],
        },
        {
            "id": "battery_3xaa",
            "shortName": "3×AA Clash",
            "type": "battery-aa-pack",
            "side": "back",
            "name": "3×AA Battery Holder Variant (Z/Y COLLISION PROOF)",
            "value": "58.0×48.0×16.5 mm · CLASHES WITH DEVKITC-1",
            "coords": "BACK · Collides with Upper Y Zone by 0.277 cm Y / 1.26 cm Z!",
            "summary": "Analytical collision test from hardware/layout_3xaa_variant.json: a 3×AA holder (4.80 cm tall) exceeds the 4.613 cm clear span below DevKitC-1, overlapping DevKitC-1 by 0.277 cm in Y and clashing by 1.26 cm in Z inside a 3.20 cm shell. Requires a ~0.60–1.00 cm taller enclosure.",
            "stepInstalled": 9,
            "explodeLayer": "backPower",
            "variant": "3xaa_clash",
            "props": {
                "cellCount": 3,
                "centerCoord": [16, 34.5],
                "widthMm": 58.0,
                "heightMm": 48.0,
                "depthMm": 16.5,
                "collisionWarning": True,
            },
            "pins": [],
        },
    ]

    # Add all 12 tactile buttons from hardware/layout.json (8 soldered + 4 optional expansion)
    group_accent = {
        "dpad": "#22c55e",
        "abxy": "#38bdf8",
        "system": "#facc15",
        "shoulder": "#fb923c",
    }
    soldered_gnd_chain_holes: list[list[int]] = []
    for btn in layout["controls"]["buttons"]:
        col = int(btn["perfboard_col"])
        row = int(btn["perfboard_row"])
        soldered = bool(btn["soldered"])
        grp = btn["group"]
        gnd_row = row + 1 if row < rows else row - 1
        if soldered:
            soldered_gnd_chain_holes.append([col, gnd_row])

        parts.append({
            "id": f"sw_{btn['label'].lower()}",
            "shortName": f"SW_{btn['label']}",
            "type": "tactile-switch",
            "side": "front",
            "name": f"Tactile Switch: {btn['label']} ({btn['name']} · GPIO {btn['gpio']})",
            "value": "6×6×7 mm Through-Hole (INPUT_PULLUP)",
            "coords": f"FRONT · C{col:02d},R{row:02d} (Snap offset {btn['snap_offset_cm']:.3f} cm)",
            "summary": (
                f"{'Soldered' if soldered else 'Optional expansion (unsoldered in Stage 1)'} 6×6 mm tactile switch "
                f"wired active-LOW from GPIO {btn['gpio']} to the common button GND bus. "
                f"Recommended 6×6 mm footprint leaves 8.14 mm (2–3 holes) between adjacent ABXY switches."
            ),
            "stepInstalled": 7 if soldered else 10,
            "explodeLayer": "frontControls",
            "optionalGroup": None if soldered else "expansion",
            "props": {
                "bodyMm": 6.0,
                "totalH": 7.0,
                "capLabel": btn["label"][:3],
                "accentColor": group_accent.get(grp, "#38bdf8"),
                "centerCoord": [col, row + 0.5 if row < rows else row - 0.5],
                "gpio": btn["gpio"],
                "group": grp,
            },
            "pins": [
                {
                    "label": f"SIG (GPIO{btn['gpio']})",
                    "coord": [col, row],
                    "color": "emerald" if grp == "dpad" else ("sky" if grp == "abxy" else ("amber" if grp == "system" else "orange")),
                    "role": f"Active-LOW signal to DevKitC-1 GPIO {btn['gpio']} (internal INPUT_PULLUP)",
                },
                {
                    "label": "GND (Term B)",
                    "coord": [col, gnd_row],
                    "color": "sky",
                    "role": "Connected to common button GND daisy-chain bus (W22 -> C13,R28)",
                },
            ],
        })

    # Convert wire_list.csv rows into exact hole-to-hole Hardware Lab wires
    wires: list[dict[str, Any]] = []
    for idx, row in enumerate(wire_rows):
        wid = row["wire_id"]
        sig = row["signal"]
        status = row["status"]
        awg = int(row["gauge_awg"])
        cname = row["wire_color"]
        chex = WIRE_COLOR_HEX.get(cname, "#94a3b8")

        if status == "UNSOLDERED_EXPANSION":
            net = "expansion"
            opt_group = "expansion"
            step_inst = 10
        elif wid in {"W01", "W02", "W08", "W09", "W22"}:
            net = "power"
            opt_group = None
            step_inst = 4 if wid != "W22" else 7
        elif wid in {"W03", "W04", "W05", "W06", "W07"}:
            net = "display"
            opt_group = None
            step_inst = 5
        elif wid in {"W10", "W11", "W12", "W13"}:
            net = "microsd"
            opt_group = None
            step_inst = 6
        else:
            net = "buttons"
            opt_group = None
            step_inst = 7

        if wid == "W22":
            # Expand W22 common button GND daisy-chain across every soldered switch's Terminal B!
            gnd_origin = parse_hole(row["from_hole"])  # C13,R28
            ordered_gnd = [
                gnd_origin,
                [12, 36],  # SW_RIGHT
                [7, 32],   # SW_UP
                [3, 36],   # SW_LEFT
                [7, 41],   # SW_DOWN
                [13, 45],  # SW_SELECT
                [19, 45],  # SW_START
                [25, 40],  # SW_B
                [29, 36],  # SW_A
            ]
            wires.append({
                "id": wid,
                "net": net,
                "side": "back",
                "color": chex,
                "colorName": f"{cname} {awg}AWG",
                "awg": awg,
                "stepInstalled": step_inst,
                "optionalGroup": opt_group,
                "fromLabel": f"DevKit GND ({row['from_hole']})",
                "toLabel": "All 8 Button GND Terminals (Daisy-Chain)",
                "points": ordered_gnd,
                "notes": row["notes"],
            })
            continue

        src = parse_hole(row["from_hole"])
        dst = parse_hole(row["to_hole"])
        pts = route_clean_ortho(src, dst, wid, idx)
        wires.append({
            "id": wid,
            "net": net,
            "side": "back",
            "color": chex,
            "colorName": f"{cname} {awg}AWG",
            "awg": awg,
            "stepInstalled": step_inst,
            "optionalGroup": opt_group,
            "splitAtPads": False,
            "fromLabel": f"{row['from_component']} {row['from_pin']} ({row['from_hole']})",
            "toLabel": f"{row['to_component']} {row['to_pin']} ({row['to_hole']})",
            "points": pts,
            "notes": row["notes"],
        })

    # 10-step beginner Build Studio (including optional skippable 20-min Confidence Ramp!)
    steps = [
        {
            "id": 1,
            "phase": "Phase 1 · Prep & Warm-Up",
            "title": "Step 1 — Perfboard Orientation & Optional Practice Ramp",
            "side": "front",
            "tools": "31×46 FR-4 perfboard (78.74×116.84 mm), multimeter, soldering iron, flux + wick",
            "instr": (
                "<p>Inspect your <strong>31×46 double-sided perfboard</strong> (<code>78.74 × 116.84 × 1.60 mm</code>, <code>2.54 mm</code> pitch). "
                "Verify the four <strong>M2 corner mounting holes</strong> at <code>C02,R02</code>, <code>C30,R02</code>, <code>C02,R45</code>, and <code>C30,R45</code> stay clear of all components.</p>"
                "<p>Confirm the critical <strong>Rear XY Split rule</strong>: DevKitC-1, MicroSD, and Boost sit in the <strong>Upper Y Zone</strong> (<code>R04..R29</code>) while the <code>2×AA</code> battery holder sits in the <strong>Lower Y Zone</strong> (<code>y = 8.10..11.30 cm</code>) behind the flat button solder pins.</p>"
            ),
            "optionalPractice": {
                "title": "20-Minute Soldering Confidence Ramp (Recommended First-Timer Warm-Up)",
                "bodyHtml": (
                    "<p>Spend 20 minutes on a spare scrap perfboard before touching your main 31×46 board: solder 5–10 spare resistors and 5 short 28–30 AWG hookup wires, then <strong>intentionally make a solder bridge</strong> between two 2.54 mm pads and clean it off with flux + desoldering wick.</p>"
                    "<p>Proving you can erase a bridge in 5 seconds removes the stress before soldering your ESP32-S3 headers.</p>"
                ),
            },
            "polarityBadge": {"label": "NON-POLARIZED · MECHANICAL CHECK", "tone": "emerald"},
            "expect": "Clean 31×46 board with 4 corner M2 mounting holes marked and orientation verified.",
            "tip": "Always keep the four M2 corner standoffs completely free of wires so the shell screws close cleanly.",
            "camera3d": "front",
            "holes": [
                {"coord": [2, 2], "label": "MH_TL", "color": "cyan"},
                {"coord": [30, 2], "label": "MH_TR", "color": "cyan"},
                {"coord": [2, 45], "label": "MH_BL", "color": "cyan"},
                {"coord": [30, 45], "label": "MH_BR", "color": "cyan"},
            ],
            "checkItems": [
                "Confirmed 31×46 perfboard grid (78.74 × 116.84 mm @ 2.54 mm pitch).",
                "Verified all 4 corner M2 holes (C02/C30, R02/R45) are clear.",
            ],
        },
        {
            "id": 2,
            "phase": "Phase 1 · Hard Stops",
            "title": "Step 2 — Verify ESP32-S3 Forbidden Pins Before Soldering",
            "side": "back",
            "tools": "Fine-tip marker or Kapton tape to mask forbidden pins",
            "instr": (
                "<p>Before seating the <strong>ESP32-S3-DevKitC-1-N16R8</strong>, verify all <strong>Hardware Hard Stops</strong> from <code>AGENTS.md</code>:</p>"
                "<p>• <strong>NEVER solder to Strapping pins:</strong> <code>GPIO 0, 3, 45, 46</code>.<br>"
                "• <strong>NEVER solder to SPI Flash / Octal PSRAM pins:</strong> <code>GPIO 26–37</code>.<br>"
                "• Leave <code>FEATURE_BATTERY_MONITOR=0</code> (GPIO 1) and <code>FEATURE_AUDIO=0</code> (GPIO 38–40) disabled until Stage 2 hardware is added.</p>"
            ),
            "polarityBadge": {"label": "HARD STOP · FORBIDDEN PINS MASKED", "tone": "red"},
            "expect": "Red hazard pins identified on DevKitC-1 J1/J3 headers so zero accidental wires land on them.",
            "tip": "Toggle 'Forbidden Pins' in 3D World Mode to see glowing red beacons directly on the hazardous DevKitC-1 pins.",
            "camera3d": "devkit",
            "holes": [
                {"coord": [3, 13], "label": "NO GPIO3", "color": "red"},
                {"coord": [3, 14], "label": "NO GPIO46", "color": "red"},
                {"coord": [13, 15], "label": "NO PSRAM37", "color": "red"},
                {"coord": [13, 19], "label": "NO BOOT0", "color": "red"},
                {"coord": [13, 20], "label": "NO GPIO45", "color": "red"},
            ],
            "checkItems": [
                "Marked/noted forbidden pins (GPIO 0, 3, 26–37, 45, 46).",
                "Verified Arduino/sketch profile is FlashMode=qio, FlashSize=16M, PSRAM=opi (never FlashMode=opi).",
            ],
        },
        {
            "id": 3,
            "phase": "Phase 2 · Core MCU",
            "title": "Step 3 — Mount ESP32-S3-DevKitC-1 (Back Upper Y Zone)",
            "side": "back",
            "tools": "ESP32-S3-DevKitC-1-N16R8, low-profile 2×22 female headers (or direct solder)",
            "instr": (
                "<p>Seat the <strong>ESP32-S3-DevKitC-1</strong> vertically on the <strong>BACK</strong> across columns <code>C03..C13</code>, rows <code>R04..R29</code> with the <strong>dual USB-C ports pointing DOWN</strong> (toward <code>R29</code>) and the WROOM-1 antenna at the top (<code>R04</code>).</p>"
                "<p>Tack two opposite corner pins first, check vertical alignment, then solder the active pins.</p>"
            ),
            "polarityBadge": {"label": "USB-C DOWN · ANTENNA TOP", "tone": "amber"},
            "expect": "DevKitC-1 seated straight in C03..C13, R04..R29 with >= 0.39 cm Z clearance inside the 3.20 cm shell.",
            "tip": "Using low-profile headers or direct solder keeps total Z-depth <= 1.35 cm (leaving 0.39 cm margin inside the 1.74 cm rear cavity).",
            "camera3d": "devkit",
            "holes": [
                {"coord": [3, 5], "label": "3V3", "color": "red"},
                {"coord": [13, 5], "label": "GND", "color": "sky"},
                {"coord": [3, 18], "label": "SCK12", "color": "yellow"},
                {"coord": [13, 28], "label": "GND", "color": "sky"},
            ],
            "checkItems": [
                "DevKitC-1 spans C03..C13, R04..R29 with USB-C facing down.",
                "No accidental bridges between adjacent 2.54 mm header pins.",
            ],
        },
        {
            "id": 4,
            "phase": "Phase 3 · Power Bus",
            "title": "Step 4 — Wire 3.3V & GND Power Buses (W01, W02, W08, W09)",
            "side": "back",
            "wireNet": "power",
            "tools": "26 AWG Red & Black wire, 0.1 µF & 10 µF decoupling caps, multimeter",
            "instr": (
                "<p>Route the <strong>26 AWG power rails</strong> from DevKitC-1 <code>3V3 (C03,R05)</code> and <code>GND (C13,R05)</code> to both the ST7789 display header (<code>C15,R03</code> / <code>C14,R03</code>) and MicroSD breakout (<code>C16,R06</code> / <code>C16,R07</code>).</p>"
                "<p>Add a <code>0.1 µF</code> ceramic cap at the display header and <code>10 µF + 0.1 µF</code> across VCC/GND at the MicroSD slot.</p>"
            ),
            "polarityBadge": {"label": "3.3V LOGIC ONLY · CHECK SHORTS", "tone": "red"},
            "expect": "Clean 26 AWG Red/Black power rails with > 1 kΩ resistance between 3V3 and GND (zero dead shorts).",
            "tip": "ALWAYS run a multimeter continuity test between 3V3, 5V, and GND BEFORE plugging in USB-C!",
            "camera3d": "wires",
            "holes": [
                {"coord": [3, 5], "label": "MCU 3V3", "color": "red"},
                {"coord": [13, 5], "label": "MCU GND", "color": "sky"},
                {"coord": [15, 3], "label": "TFT VCC", "color": "red"},
                {"coord": [14, 3], "label": "TFT GND", "color": "sky"},
                {"coord": [16, 6], "label": "SD VCC", "color": "red"},
                {"coord": [16, 7], "label": "SD GND", "color": "sky"},
            ],
            "checkItems": [
                "Soldered W01, W02 (Display 3V3/GND) and W08, W09 (MicroSD 3V3/GND).",
                "Multimeter confirms NO continuity beep between 3V3 and GND.",
            ],
        },
        {
            "id": 5,
            "phase": "Phase 3 · Display SPI",
            "title": "Step 5 — Mount & Wire 2.4\" ST7789 TFT (W03–W07 · 80 MHz FSPI)",
            "side": "back",
            "wireNet": "display",
            "tools": "2.4\" ST7789 module, 28 AWG hookup wire, 10 kΩ pull-up resistor",
            "instr": (
                "<p>Solder the <strong>ST7789 8-pin header</strong> on the Front face along Row <code>R03</code> (<code>C14..C20</code>), then route 5 short <strong>28 AWG</strong> wires (keep <code><= 6.0 cm</code> for clean 80 MHz SPI edges):</p>"
                "<p>• <code>W03</code> SCK: <code>GPIO12 (C03,R18) → C16,R03</code> (Yellow)<br>"
                "• <code>W04</code> MOSI: <code>GPIO11 (C03,R17) → C17,R03</code> (Blue)<br>"
                "• <code>W05</code> CS: <code>GPIO10 (C03,R16) → C20,R03</code> (Orange + <code>10 kΩ</code> pull-up to 3V3)<br>"
                "• <code>W06</code> DC: <code>GPIO8 (C03,R12) → C19,R03</code> (Green)<br>"
                "• <code>W07</code> RST: <code>GPIO9 (C03,R15) → C18,R03</code> (White)</p>"
            ),
            "polarityBadge": {"label": "KEEP <= 6.0 cm · 80 MHz FSPI", "tone": "amber"},
            "expect": "ST7789 panel aligned cleanly in upper front bezel window with 5 short, neat FSPI leads.",
            "tip": "Route W02 (GND_DISPLAY) close to W03 (TFT_SCK) to minimize high-speed SPI loop inductance.",
            "camera3d": "wires",
            "holes": [
                {"coord": [16, 3], "label": "SCK", "color": "yellow"},
                {"coord": [17, 3], "label": "MOSI", "color": "sky"},
                {"coord": [18, 3], "label": "RST", "color": "slate"},
                {"coord": [19, 3], "label": "DC", "color": "emerald"},
                {"coord": [20, 3], "label": "CS", "color": "orange"},
            ],
            "checkItems": [
                "Soldered W03–W07 matching exact GPIO12/11/10/8/9 pinout.",
                "Added 10 kΩ pull-up from TFT_CS (GPIO10) to 3V3.",
            ],
        },
        {
            "id": 6,
            "phase": "Phase 3 · Shared SD SPI",
            "title": "Step 6 — Mount & Wire MicroSD Breakout (W10–W13 · Shared FSPI)",
            "side": "back",
            "wireNet": "microsd",
            "tools": "3.3V MicroSD breakout, 28 AWG wire, 10 kΩ pull-up, multimeter",
            "instr": (
                "<p>Mount the <strong>MicroSD Breakout</strong> in Back Upper Y Zone (<code>C16..C25, R05..R21</code>) with its 6-pin header at <code>C16,R06..R11</code>.</p>"
                "<p>Share <code>SCK (GPIO12)</code> and <code>MOSI (GPIO11)</code> with the display (serialized in firmware via <code>SpiArbiter::ScopedLock</code>), then wire <code>W12</code> MISO (<code>GPIO15 C13,R10 → C16,R10</code>) and <code>W13</code> CS (<code>GPIO13 C03,R19 → C16,R11</code> + <code>10 kΩ</code> pull-up to 3V3).</p>"
            ),
            "polarityBadge": {"label": "CRITICAL: VERIFY MISO <= 3.30V!", "tone": "red"},
            "expect": "MicroSD breakout clears DevKitC-1 cleanly with MISO verified <= 3.30 V before connecting GPIO15.",
            "tip": "Some 5V MicroSD modules pull MISO above 3.3V — ALWAYS power the SD module on 3.3V and measure idle MISO <= 3.30 V with your multimeter first!",
            "camera3d": "wires",
            "holes": [
                {"coord": [16, 8], "label": "SD_SCK", "color": "yellow"},
                {"coord": [16, 9], "label": "SD_MOSI", "color": "sky"},
                {"coord": [16, 10], "label": "SD_MISO", "color": "purple"},
                {"coord": [16, 11], "label": "SD_CS", "color": "slate"},
            ],
            "checkItems": [
                "Verified idle SD MISO voltage is <= 3.30 V before soldering W12 to GPIO15.",
                "Soldered W10–W13 and added 10 kΩ pull-up on SD_CS (GPIO13).",
            ],
        },
        {
            "id": 7,
            "phase": "Phase 4 · Front Controls",
            "title": "Step 7 — Solder 8 Active Tactile Switches & Common GND Bus (W14–W22)",
            "side": "front",
            "wireNet": "buttons",
            "tools": "8× 6×6×7 mm tactile switches, 30 AWG wire (W14–W21), 28 AWG Black wire (W22)",
            "instr": (
                "<p>Mount the <strong>8 active tactile switches</strong> on the Front Lower Y zone at their grid-snapped holes: "
                "<strong>D-Pad</strong> (<code>UP C07,R31</code>, <code>DOWN C07,R40</code>, <code>LEFT C03,R35</code>, <code>RIGHT C12,R35</code>), "
                "<strong>Action</strong> (<code>A C29,R35</code>, <code>B C25,R39</code>), and "
                "<strong>System</strong> (<code>SELECT C13,R44</code>, <code>START C19,R44</code>).</p>"
                "<p>Flip to Back, wire <code>W14–W21</code> from Terminal A to DevKitC-1 GPIOs (<code>4,5,6,7,16,17,18,21</code>), and daisy-chain <code>W22</code> across every switch's Terminal B to <code>GND (C13,R28)</code>.</p>"
            ),
            "polarityBadge": {"label": "ACTIVE-LOW · INTERNAL PULLUP", "tone": "emerald"},
            "expect": "All 8 switches sit flush on Front; Back solder pins trimmed flat (<= 2 mm) to clear the 2×AA bay.",
            "tip": "Trim the Back switch legs completely flat after soldering — the 2×AA battery holder sits directly behind this Lower Y region!",
            "camera3d": "front",
            "holes": [
                {"coord": [7, 31], "label": "UP", "color": "emerald"},
                {"coord": [7, 40], "label": "DOWN", "color": "emerald"},
                {"coord": [3, 35], "label": "LEFT", "color": "emerald"},
                {"coord": [12, 35], "label": "RIGHT", "color": "emerald"},
                {"coord": [29, 35], "label": "A", "color": "sky"},
                {"coord": [25, 39], "label": "B", "color": "sky"},
                {"coord": [13, 44], "label": "SEL", "color": "yellow"},
                {"coord": [19, 44], "label": "STR", "color": "yellow"},
            ],
            "checkItems": [
                "All 8 tactile switches soldered squarely at their exact snapped holes.",
                "W14–W21 signals + W22 common GND bus verified with beep test (beeps only when pressed).",
            ],
        },
        {
            "id": 8,
            "phase": "Phase 5 · Portable Power",
            "title": "Step 8 — Reserve / Fit 5V Boost Module Slot (ADR-0006)",
            "side": "back",
            "tools": "Adafruit PowerBoost 1000 Basic (#2030) or TI TPS61022",
            "instr": (
                "<p>If building portable battery power, fit the <strong>5V step-up boost converter</strong> in the Upper Y lower-right slot (<code>C18..C26, R22..R28</code>, <code>1.24 cm</code> spare Z clearance).</p>"
                "<p><strong>ADR-0006 Revision:</strong> Use <code>Adafruit PowerBoost 1000 Basic (#2030)</code> or <code>TI TPS61022</code> for <code>2×AA NiMH</code> (starts cleanly down to <code>2.0 V</code>). Do NOT use the withdrawn <code>Pololu S7V7F5</code> or <code>U3V40F5</code> on 2×AA.</p>"
            ),
            "polarityBadge": {"label": "2×AA -> 5V REGULATED (ADR-0006)", "tone": "amber"},
            "expect": "Boost module clears both MicroSD (above) and the Lower Y battery bay (below).",
            "tip": "For Stage 1 USB-C bench bring-up, you can leave this slot empty and power the handheld directly via DevKitC-1 USB-C.",
            "camera3d": "back",
            "holes": [],
            "checkItems": [
                "Confirmed boost slot C18..C26, R22..R28 stays clear of MicroSD and Lower Y battery bay.",
            ],
        },
        {
            "id": 9,
            "phase": "Phase 5 · Z-Stackup",
            "title": "Step 9 — Verify 2×AA Lower Y Bay & 3.20 cm Z-Stackup Clearance",
            "side": "back",
            "tools": "Calipers, 2×AA NiMH battery holder (58×32×16.5 mm)",
            "instr": (
                "<p>Place the <strong>2×AA NiMH battery holder</strong> strictly inside the <strong>Lower Y Zone</strong> (<code>y = 8.10..11.30 cm</code>) behind the flat-trimmed D-pad/ABXY pins. Total stack thickness = <code>0.20 + 0.70 + 0.16 + 0.20 + 1.65 + 0.20 = 3.11 cm</code> (<code>+0.09 cm</code> spare Z clearance in the <code>3.20 cm</code> shell!).</p>"
                "<p>Switch to the <strong>3×AA Clash Test</strong> variant in the header or sidebar to see why <code>3×AA</code> collides with DevKitC-1 by <code>0.277 cm</code> in Y and <code>1.26 cm</code> in Z.</p>"
            ),
            "polarityBadge": {"label": "Z-STACK CHECK · +0.9 mm CLEAR", "tone": "emerald"},
            "expect": "Zero mechanical overlap between DevKitC-1 (Upper Y) and 2×AA holder (Lower Y).",
            "tip": "Use the Explode slider in 3D World Mode to inspect every layer of the 6-layer Z-stackup.",
            "camera3d": "iso",
            "holes": [],
            "checkItems": [
                "Confirmed 2×AA holder stays below y = 7.80 cm (zero overlap with DevKitC-1).",
                "Verified enclosure closes cleanly to 3.20 cm without pinching wires.",
            ],
        },
        {
            "id": 10,
            "phase": "Phase 6 · Bring-Up",
            "title": "Step 10 — Flash bringup.ino & Optional Expansion (X/Y/L/R)",
            "side": "front",
            "tools": "USB-C data cable, firmware/bringup/bringup.ino",
            "instr": (
                "<p>Before flashing the full emulator suite, run the standalone <code>firmware/bringup/bringup.ino</code> sketch over USB-C to verify: <strong>8 MB OPI PSRAM</strong>, <strong>40 MHz ST7789 color bars</strong>, <strong>MicroSD mount</strong>, and all <strong>8 soldered buttons</strong>.</p>"
                "<p>Later, you can optionally populate the 4 expansion switches (<code>X=GPIO14</code>, <code>Y=GPIO42</code>, <code>L=GPIO47</code>, <code>R=GPIO48</code>) — toggle <strong>Expansion (X/Y/L/R)</strong> in the sidebar or 3D toolbar to inspect <code>W23–W26</code>.</p>"
            ),
            "polarityBadge": {"label": "FIRST POWER-ON · BRINGUP SKETCH", "tone": "cyan"},
            "expect": "ST7789 shows crisp test bars, PSRAM reports 8 MB, SD mounts cleanly, and all 8 buttons register presses.",
            "tip": "Log your real physical voltages and pass/fail checks in docs/hardware_measurements.md to promote evidence from NOT_TESTED to HARDWARE_TESTED!",
            "camera3d": "iso",
            "holes": [
                {"coord": [25, 31], "label": "OPT X", "color": "orange"},
                {"coord": [21, 35], "label": "OPT Y", "color": "orange"},
                {"coord": [5, 1], "label": "OPT L", "color": "orange"},
                {"coord": [27, 1], "label": "OPT R", "color": "orange"},
            ],
            "checkItems": [
                "bringup.ino confirms 8 MB OPI PSRAM and ST7789 color bars.",
                "MicroSD initializes cleanly alongside ST7789 via SpiArbiter.",
                "All 8 soldered buttons register cleanly with zero ghost presses.",
            ],
        },
    ]

    bom = [
        {"qty": 1, "part": "ESP32-S3-DevKitC-1-N16R8", "spec": "16 MB QIO Flash / 8 MB OPI PSRAM", "notes": "Upper Y Rear (C03..C13, R04..R29)"},
        {"qty": 1, "part": '2.4" ST7789VW SPI TFT', "spec": "320×240 · 3.3V · 8-pin header", "notes": "Front header C14..C20, R03"},
        {"qty": 1, "part": "MicroSD Breakout Module", "spec": "3.3V SPI · verify MISO <= 3.3V", "notes": "Upper Y Rear (C16..C25, R05..R21)"},
        {"qty": 1, "part": "31×46 Double-Sided Perfboard", "spec": "78.74×116.84×1.60 mm @ 2.54 mm", "notes": "4× M2 corner holes"},
        {"qty": 8, "part": "6×6×7 mm Tactile Switches", "spec": "Through-hole (+4 opt X/Y/L/R)", "notes": "8.14 mm ABXY gap (recommended)"},
        {"qty": 1, "part": "5V Boost Module (ADR-0006)", "spec": "PowerBoost 1000 Basic / TPS61022", "notes": "C18..C26, R22..R28"},
        {"qty": 1, "part": "2×AA NiMH Battery Holder", "spec": "58.0×32.0×16.5 mm", "notes": "Lower Y Bay (+0.09 cm Z clearance)"},
        {"qty": 2, "part": "10 kΩ Pull-Up Resistors", "spec": "1/4W", "notes": "TFT_CS (GPIO10) & SD_CS (GPIO13) to 3V3"},
        {"qty": 3, "part": "Decoupling Capacitors", "spec": "2× 0.1 µF ceramic + 1× 10 µF", "notes": "At TFT & MicroSD power headers"},
    ]

    return {
        "schemaVersion": 1,
        "id": "esp32-s3-handheld",
        "meta": {
            "title": "BMO ESP32-S3 Handheld Console",
            "switcherLabel": "BMO Handheld (ESP32-S3 · 31×46)",
            "subtitle": '31×46 Perfboard · ESP32-S3-N16R8 · 2.4" ST7789 SPI TFT · Shared FSPI MicroSD · 8+4 Tactile Controls',
            "badge": "31×46 Perfboard · Shared FSPI · 8+4 Btns",
            "accent": "#14b8a6",
            "evidenceLevel": layout.get("evidence_level", "NOT_TESTED"),
            "difficulty": "Intermediate",
            "defaultAmbientLight": 0.65,
            "wireBarTitle": "Imported Point-to-Point Wiring (docs/wiring/wire_list.csv · W01–W26)",
            "indexToggleLabel": "Show Pin Labels",
            "wireLegend3d": "26–30 AWG: Red=3V3 · Black=GND · Yellow=SCK · Blue=MOSI · Purple=MISO · Green/Blue/Yellow=8 Btns",
            "stageHintHtml": 'Imported directly from <code class="font-mono text-teal-300">ESP32-S3-Handheld-Gaming-Console/hardware/layout.json</code> &amp; <code class="font-mono text-teal-300">wire_list.csv</code>',
            "inspectorIntroHtml": 'Direct single-source-of-truth import of your <strong class="text-teal-300">BMO ESP32-S3 Handheld</strong> (<span class="font-mono text-white">31×46</span> perfboard, <span class="font-mono text-white">8.80×12.40×3.20 cm</span> shell). Switch to <strong class="text-white">Back</strong> or <strong class="text-white">World Mode (3D)</strong> to inspect every zero-gap wire from <span class="font-mono text-slate-200">wire_list.csv</span> and glowing red forbidden-pin beacons!',
            "inspectorCards": [
                {
                    "title": "Zero-Drift SSOT Import",
                    "titleClass": "text-teal-300",
                    "bodyHtml": 'Generated deterministically by <span class="font-mono text-slate-200">tools/import_bmo.py</span> directly from <span class="font-mono text-slate-200">hardware/layout.json</span> and <span class="font-mono text-slate-200">wire_list.csv</span> — fixing the coordinate drift in hand-typed 3D wire meshes.',
                },
                {
                    "title": "Hardware Hard Stops Enforced",
                    "titleClass": "text-red-400",
                    "bodyHtml": 'Strapping (<span class="font-mono text-slate-200">0, 3, 45, 46</span>), Flash (<span class="font-mono text-slate-200">26–32</span>), and Octal PSRAM (<span class="font-mono text-slate-200">33–37</span>) pins are flagged live in 2D/3D and verified by <span class="font-mono text-slate-200">tools/verify_project.py</span>.',
                },
            ],
            "clearanceBannerHtml": (
                '<div class="font-bold text-emerald-300 mb-1">31×46 Perfboard &amp; 3.20 cm Enclosure Z-Stackup Clearances</div>'
                '<p class="text-[11px] text-slate-300 leading-relaxed">'
                'Rear cavity (<span class="font-mono text-white">1.74 cm</span> depth) splits cleanly into <strong class="text-teal-300">Upper Y (1.00–7.60 cm)</strong> for DevKitC-1 (<span class="font-mono">1.35 cm</span>, <span class="text-emerald-300">+0.39 cm</span> clear) + MicroSD + Boost, and '
                '<strong class="text-amber-300">Lower Y (7.80–11.80 cm)</strong> for the 2×AA holder (<span class="font-mono">1.65 cm</span>, <span class="text-emerald-300">+0.09 cm</span> clear). '
                'ABXY <span class="font-mono">6×6 mm</span> switches leave <span class="font-mono text-emerald-300">8.14 mm</span> edge gap (2–3 holes).'
                '</p>'
            ),
        },
        "board": {
            "cols": cols,
            "rows": rows,
            "pitchMm": pitch_mm,
            "widthMm": width_mm,
            "heightMm": height_mm,
            "thicknessMm": thickness_mm,
            "padOdMm": 1.65,
            "padIdMm": 0.95,
            "maskColor": "#0d5c3a",
            "padColor": "#d9ae48",
            "silkscreen": {
                "style": "grid-cr",
                "colPrefix": "C",
                "rowPrefix": "R",
                "padDigits": 2,
                "ovalEdgePads": False,
                "hasRefColumnOnBack": False,
            },
            "mountingHoles": [
                {"id": mh["id"], "col": int(mh["col"]), "row": int(mh["row"]), "drillMm": 2.2, "odMm": 3.6}
                for mh in pb["mounting_holes"]
            ],
            "enclosure": {
                "widthMm": round(float(env["width_cm"]) * 10, 2),
                "heightMm": round(float(env["height_cm"]) * 10, 2),
                "thicknessMm": round(float(env["thickness_cm"]) * 10, 2),
                "holeC01R01Mm": [round(float(v) * 10, 2) for v in pb["hole_c01_r01_cm"]],
                "layers": z_stack["layers"],
                "rearZones": z_stack["rear_zones"],
                "variant3xaaNotes": (
                    variant_3xaa.get("title") if variant_3xaa else "3xAA Variant (0.277 cm Y overlap, 1.26 cm Z clash)"
                ),
            },
        },
        "variants": [
            {"id": "2xaa_safe", "label": "2×AA Safe Bay (3.20 cm)", "default": True},
            {"id": "3xaa_clash", "label": "3×AA Clash Test (Collision)", "default": False},
        ],
        "nets": [
            {"id": "power", "label": "3V3 & GND", "sublabel": "26 AWG + Btn GND", "color": "#ef4444", "defaultVisible": True},
            {"id": "display", "label": "Display SPI", "sublabel": "28 AWG 80 MHz", "color": "#facc15", "defaultVisible": True},
            {"id": "microsd", "label": "MicroSD SPI", "sublabel": "28 AWG Shared", "color": "#c084fc", "defaultVisible": True},
            {"id": "buttons", "label": "8 Buttons", "sublabel": "30 AWG Pull-Up", "color": "#22c55e", "defaultVisible": True},
            {"id": "expansion", "label": "Expansion (4)", "sublabel": "X/Y/L/R Opt", "color": "#fb923c", "defaultVisible": False},
        ],
        "cameraPresets3d": [
            {"id": "iso", "label": "Iso", "yaw": 0.44, "pitch": 0.24, "dist": 225, "tx": 0, "ty": 0, "tz": 0},
            {"id": "front", "label": "Front", "yaw": 0.0, "pitch": 0.03, "dist": 220, "tx": 0, "ty": 0, "tz": 0},
            {"id": "back", "label": "Back", "yaw": 3.14159, "pitch": 0.04, "dist": 220, "tx": 0, "ty": 0, "tz": 0},
            {"id": "side", "label": "Side (Z-Stack)", "yaw": 1.52, "pitch": 0.05, "dist": 185, "tx": 0, "ty": 0, "tz": 0},
            {"id": "devkit", "label": "ESP32 Macro", "yaw": 2.86, "pitch": 0.16, "dist": 95, "tx": -18, "ty": 18, "tz": -6},
            {"id": "wires", "label": "Wire Macro", "yaw": 3.25, "pitch": 0.18, "dist": 115, "tx": 0, "ty": 10, "tz": -2, "hideLayers": ["holders"]},
        ],
        "explodeLayers": {
            "frontDisplay": 26.0,
            "frontControls": 12.0,
            "backWires": -6.0,
            "backModules": -16.0,
            "backPower": -32.0,
        },
        "layerToggles3d": [
            {"id": "holders", "label": "AA Battery Bay", "default": True, "accent": "amber"},
            {"id": "forbidden", "label": "Forbidden Pins", "default": True, "accent": "red"},
            {"id": "expansion", "label": "Expansion (X/Y/L/R)", "default": False, "accent": "orange"},
        ],
        "parts": parts,
        "frontBridges": [],
        "wires": wires,
        "bom": bom,
        "steps": steps,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--source", type=Path, default=DEFAULT_BMO_REPO, help="Path to ESP32-S3-Handheld-Gaming-Console repo")
    ap.add_argument("--output", type=Path, default=OUT_JSON, help="Output project.json path")
    args = ap.parse_args()

    manifest = build_bmo_manifest(args.source)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(
        f"Imported BMO ESP32-S3 Handheld -> {args.output.relative_to(REPO_ROOT)} "
        f"({manifest['board']['cols']}x{manifest['board']['rows']} board, "
        f"{len(manifest['parts'])} parts, {len(manifest['wires'])} wires, {len(manifest['steps'])} steps)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
