# ATtiny85 Heart LED Keychain

Clean-front, back-socketed 12-LED (or 10-LED) WS2812D-F5 heart keychain built on a standard 4x6 cm (14x20-hole, 2.54 mm pitch) double-sided FR-4 perfboard, powered by 2x CR2032 lithium coin cells in series with physical zero-drain switching and pure-integer ATtiny85 firmware.

---

## Key Specifications

| Parameter | Value | Notes |
| --- | --- | --- |
| MCU | `ATtiny85-20U` / `20PU` (DIP-8) | 8 MHz internal RC oscillator (`Burn Bootloader` required once) |
| LED Array | 12x `WS2812D-F5` 5 mm diffused | 10-LED eco variant selectable in simulator (`LEDS_10`) |
| Board | 4x6 cm double-sided FR-4 perfboard | 14 columns (`01–14`) x 20 rows (`A–T`), 2.54 mm pitch |
| Power Supply | 2x `CR2032` 3 V in series (6.0 V nominal) | `1N4007` series diode drops rail to ~5.3 V; `470 uF` + `0.1 uF` decoupling |
| Controls | `MODE` (`01R–03T`), `PWR` (`06S–08S`), `COLOR` (`12R–14T`) | Hardware SPDT slide switch gives 0.0 uA off-state draw |
| Firmware Math | Pure integer (`uint8_t` / `uint16_t`) | 16-entry `SIN16` LUT + single-stage right-shift scaling (`>> 8`), no `float` |
| Brightness Caps | `MODE_CAP[6]` per-pattern limits | Prevents CR2032 voltage sag (< 3.70 V blue dropout) and brown-out reset (< 2.70 V) |

---

## Hardware Architecture

1. **Clean Front Face:** Only the diffused 5 mm heart LEDs (uniform ~3 mm leg-splay standoff) and three bottom-edge controls (`MODE`, `PWR`, `COLOR`) populate the front. Passives, microcontroller socket, wiring, and battery holders reside on the rear.
2. **Accessible Rear DIP-8 Socket:** The top `CR2032` holder (`Rows A–H`) and bottom `CR2032` holder (`Rows M–T`) leave an 11.5 mm center bay (`Rows I–L`) open. Soldering an 8-pin DIP socket at `06I–09L` allows removing and reprogramming the `ATtiny85` without desoldering or unmounting either battery holder.
3. **Optional Rear Mechanical Protection:** A 4x6 cm x 2 mm clear acrylic backplate mounts onto the three non-keyring corners using `M2 x 16 mm` machine screws and `M2` hex nuts (~10 mm rear standoff clearance).

---

## Repository Layout

```text
attiny85-heart-keychain/
├── .editorconfig
├── .gitignore
├── LICENSE
├── README.md
├── index.html                        # Interactive perfboard workbench (opens directly via file://)
├── docs/
│   ├── bom.md                        # Build BOM, hardware stock allocation ledger, and bench equipment
│   ├── electrical.md                 # Power budget, sag model, pin coordinates, and 30 AWG netlist
│   ├── firmware.md                   # ATTinyCore setup, Arduino-as-ISP flashing, and firmware design
│   └── assembly.md                   # Ordered build procedure, multimeter QA checks, and fault diagnosis
├── firmware/
│   └── heart_keychain_12led/
│       └── heart_keychain_12led.ino  # Standalone 12-LED production Arduino sketch (NEO_RGB, 8 MHz)
├── simulator/
│   ├── styles.css                    # Workbench UI and walkthrough drawer styles
│   ├── config.js                     # Board geometry, LED layouts, components, palettes, and state
│   ├── traces.js                     # DRC-verified 30 AWG back-side trace definitions
│   ├── sketch.js                     # Pure-integer ATtiny85 .ino code generator
│   ├── inspector.js                  # Hover tooltips and click-to-pin coordinate inspector
│   ├── animation.js                  # 60 FPS LED simulation and CR2032 voltage-sag physics
│   ├── renderer.js                   # Front / Back (mirrored) / X-Ray SVG renderer
│   ├── tutorial.js                   # 20-step assembly walkthrough with per-LED and per-net focus
│   └── ui.js                         # Control bindings, layer helpers, and startup
├── scripts/
│   └── verify.py                     # Automated JS syntax, DOM, DRC, firmware, and hygiene verifier
└── archive/
    └── 18_led_max_density_heart_keychain_perfboard_simulator.html  # Deprecated early draft (do not build)
```

---

## Quick Start

1. **Interactive Perfboard & Voltage-Sag Simulator:** Open [index.html](index.html) directly in any browser (`file://`, no local server or build step required). Use **Build Guide** in the top bar for the 20-step assembly walkthrough, **Back (Mirrored Hardware)** for soldering orientation (`14 -> 01`), and the **ATtiny85 Sketch** tab to switch between `NEO_RGB` and `NEO_GRB` or customize the boot pink RGB value.
2. **Firmware:** Open [firmware/heart_keychain_12led/heart_keychain_12led.ino](firmware/heart_keychain_12led/heart_keychain_12led.ino) in Arduino IDE with `ATTinyCore` installed, burn bootloader at `8 MHz (internal)`, verify `NEO_RGB` vs `NEO_GRB` on a breadboard, and flash via `Arduino as ISP`.
3. **Verification:** Run the full automated check suite from the repository root:

```bash
python scripts/verify.py
```

---

## Documentation

- [Bill of Materials & Hardware Allocation Ledger](docs/bom.md)
- [Electrical Design, Coordinates & Wiring Netlist](docs/electrical.md)
- [Firmware Architecture & Flashing Guide](docs/firmware.md)
- [Assembly Procedure, QA Checks & Troubleshooting](docs/assembly.md)

---

## Archive Notice

[archive/18_led_max_density_heart_keychain_perfboard_simulator.html](archive/18_led_max_density_heart_keychain_perfboard_simulator.html) is kept strictly as an engineering archive of the initial 18-LED revision and should not be built.
