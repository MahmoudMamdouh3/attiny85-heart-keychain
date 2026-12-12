# Hardware Lab State Summary (`docs/ai/STATE.md`)

- **Branch:** `hardware-lab` (branched from verified `main` @ `0b99055`; `main` remains untouched as the ready-to-solder single-project Heart Keychain build).
- **Platform Architecture:** Zero-build, offline (`file://` + `http://`) modular perfboard CAD, 3D WebGL/Canvas2D engine, DRC verifier, and interactive Build Studio (`engine/` + `projects/` + `tools/`).

## Registered Projects (`projects/`)

| Project ID | Perfboard | Components / Wires | Plugin Capabilities | Evidence |
| :--- | :--- | :--- | :--- | :--- |
| `attiny85-heart-keychain` | `14×20` (`40×60 mm`, `PY-4cm*6cm`) | 23/21 parts (`12led`/`10led`), 24/23 wires, 21 steps | Live 60 FPS NeoPixel engine, CR2032 ESR voltage-sag lab, Pink Lab, ATtiny85 `.ino` generator | `HOST_TESTED` |
| `esp32-s3-handheld` | `31×46` (`78.74×116.84 mm`, `C01..C31 / R01..R46`) | 22 parts/variant (official 44-pin Espressif `J3=C03 / J1=C12`, 5 BOM passives, 8+4 `6×6 mm` switches), 35 wires (`W01–W27`), 11 steps | Z-stackup `2×AA` vs `3×AA` collision analyzer, Forbidden-Pin beacons (`0,3,35–37,45,46`), 3-way synced `X/Y/L/R` expansion toggle, Step 8 `MISO<=3.35V` gate | `NOT_TESTED` |

## Key Tooling (`tools/`)

- `tools/sync_projects.py [--check]` — Generates `projects/<id>/project.js`, `projects/registry.js`, and syncs `index.html`.
- `tools/verify_project.py [--all | <id>]` — Generic zero-trust DRC (bounds, mounting holes, pad collisions, forbidden pins, wire landing, Build Studio step integrity, Z-stackup).
- `tools/new_project.py <id>` — Scaffolds a new hardware project in seconds.
- `tools/import_bmo.py` — Deterministically imports `ESP32-S3-Handheld-Gaming-Console` (`layout.json` + `wire_list.csv`) read-only.
- `tools/export_artifacts.py <id>` — Generates wiring CSV and Markdown BOM from any `project.json`.
