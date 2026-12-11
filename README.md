# Hardware Lab — Modular Perfboard CAD, 3D Wiring & Build Studio

> **Branch:** `hardware-lab` (modular multi-project workbench; switch to `main` for the standalone verified Heart Keychain build).

**Hardware Lab** turns a single declarative `project.json` into a full interactive hardware workbench — running **100% offline** by double-clicking [`index.html`](index.html) (`file://`) or over any local HTTP server, with **zero npm packages or build steps**.

## Included Projects (Live in the Project Switcher)

1. **`attiny85-heart-keychain`** — Clean-Front, Back-Socketed 12-LED / 10-LED ATtiny85 Heart Keychain (`14×20` perfboard, `40×60 mm`, live NeoPixel animations, CR2032 ESR voltage-sag lab, ATtiny85 `.ino` sketch generator, 21-step Build Studio with optional skippable 20-min confidence ramp).
2. **`esp32-s3-handheld`** — BMO ESP32-S3-N16R8 Handheld Gaming Console (`31×46` perfboard, `78.74×116.84 mm`, directly imported from `ESP32-S3-Handheld-Gaming-Console/hardware/layout.json` & `docs/wiring/wire_list.csv` via [`tools/import_bmo.py`](tools/import_bmo.py), with `2.4" ST7789` TFT, shared-FSPI MicroSD, 8+4 tactile controls, glowing red Forbidden-Pin beacons, `2×AA` vs `3×AA` Z-stackup collision lab, and 10-step Build Studio).

## Architecture

```text
├── index.html                  # Project-agnostic Hardware Lab workspace shell
├── AGENTS.md                   # AI coding agent guide & verification workflow
├── PROJECT_SCHEMA.md           # Canonical project.json schema, component catalog & plugin hooks
├── engine/
│   ├── core.js                 # Project registry, multi-board coordinate/silkscreen math, variant & pad resolvers
│   ├── components/
│   │   ├── registry.js         # Pluggable 2D SVG + 3D WebGL component registry
│   │   ├── through_hole.js     # Tactile switches, slide switch, 5mm RGB LED, DIP IC, axial passives, CR2032, acrylic
│   │   └── modules.js          # ESP32-S3 DevKitC-1, 2.4" ST7789 TFT, MicroSD breakout, 5V Boost, 2xAA/3xAA packs
│   ├── board2d.js              # Generic interactive 2D SVG perfboard renderer (Front / Back / X-Ray)
│   ├── world3d.js              # Zero-dependency WebGL 1.0 + Canvas2D CAD engine (zero-gap wires, fillets, explode)
│   ├── inspector.js            # Universal component, pad & wire inspector
│   ├── tutorial.js             # Universal Build Studio (checklists, collision-free pills, skippable practice drills)
│   └── shell.js                # Project switcher, dynamic net filters, plugin mount/unmount host
├── projects/
│   ├── attiny85-heart-keychain/# project.json + synced project.js + live NeoPixel/ESR plugin.js
│   └── esp32-s3-handheld/      # project.json + synced project.js + Z-stackup/Hard-Stop plugin.js
└── tools/
    ├── new_project.py          # Scaffold a brand-new hardware project in seconds
    ├── sync_projects.py        # Sync project.json -> project.js, registry.js & index.html
    ├── verify_project.py       # Zero-trust DRC (bounds, collisions, forbidden pins, wire endpoints, Z-stackup)
    ├── import_bmo.py           # Read-only importer from ESP32-S3-Handheld-Gaming-Console
    └── export_artifacts.py     # Generate wiring CSV + Markdown BOM from any project.json
```

## Add a New Hardware Project in 3 Commands

```bash
python3 tools/new_project.py my-esp32-synth --title "ESP32 Synth" --cols 24 --rows 32
python3 tools/sync_projects.py
python3 tools/verify_project.py --all
```

Then open [`index.html`](index.html) directly in any browser — your new project immediately appears in the top Project Switcher with full 2D/3D CAD, zero-gap wiring, Explode Z-stack, Pad Inspector, BOM overview, and Build Studio!
