# ATtiny85 Heart LED Keychain

Clean-front, back-socketed 12-LED (or 10-LED) WS2812D-F5 heart keychain built on a standard 4×6 cm (14×20-hole, 2.54 mm pitch) double-sided FR-4 perfboard, powered by 2× CR2032 lithium coin cells in series with physical zero-drain switching and pure-integer ATtiny85 firmware.

---

## Key Specifications

| Parameter | Value | Notes |
| --- | --- | --- |
| MCU | `ATtiny85-20U` / `20PU` (DIP-8) | `8 MHz (internal)` RC + **`B.O.D. Enabled (2.7V)`** (`Burn Bootloader` required once) |
| LED Array | 12× `WS2812D-F5` 5 mm diffused | 10-LED eco variant selectable in simulator (`LEDS_10`); this kit verified `NEO_RGB` |
| Board | 4×6 cm double-sided FR-4 perfboard | `PY-4cm*6cm 2.54MM 22402A-18`: 14 cols (`01–14`) × 20 rows (`A–T`), 2.54 mm pitch |
| Power Supply | 2× `CR2032` 3 V in series (6.0 V nom.) | `1N4007` series diode + `470 uF` + `0.1 uF` decoupling (active rail ~4.3–5.2 V) |
| Controls | `MODE` (`01R–04T`), `PWR` (`06S–08S`), `COLOR` (`11R–14T`) | Natural 7.62×5.08 mm tactile fit; SPDT slide switch gives 0.0 uA off-state draw |
| Firmware Math | Pure integer (`uint8_t` / `uint16_t` / `uint32_t`) | 16-entry `SIN16` LUT, single-stage `(prod + 32768) >> 16` scaling, 35 ms state debounce, no `float` |
| Brightness Caps | `MODE_CAP[6]` + normalized palette | Keeps ALL 6 modes × ALL 6 colors `<= 32 mA` avg (Fresh `V_rail >= 4.34 V` avg / `>= 3.91 V` peak; Half-Used `>= 2.81 V` peak — 0 brown-outs) |

---

## Hardware Architecture

1. **Clean Front Face:** Only the diffused 5 mm heart LEDs (uniform `~3.0 mm` leg-splay standoff) and three balanced bottom-edge controls (`MODE` at `01R–04T`, `PWR` at `06S–08S`, `COLOR` at `11R–14T`) populate the front. Passives, microcontroller socket, wiring, and battery holders reside on the rear.
2. **Accessible Rear DIP-8 Socket + Flush Front Breakouts:** Pushing the two `23.0 mm × 8.0 mm` `CR2032` holders to `~0.5 mm` from the Top & Bottom PCB edges leaves a **`~13.0–13.2 mm` open center bay** around the horizontal DIP-8 socket (`06I–09L`, `10.16 × 10.16 mm`). Because the socket body covers all 8 Back pads, all 5 active pins break out cleanly via tiny flush Front-side lead bridges (`06L↔05L`, `09L↔10L`, `07I↔07H`, `08I↔08H`, `09I↔09H`) so Back wires solder onto open pads without ever melting socket plastic.
3. **Optional Rear Mechanical Protection:** A `4×6 cm × 2 mm` clear acrylic backplate mounts onto the three non-keyring corners using `3× M2` machine screws and `9× M2` hex nuts. Standard foam + gift-card stacks (`~10.9–11.1 mm`) require **`M2 × 20 mm`** screws; thin-shield stacks (`~0.3 mm` clear plastic + `~0.3 mm` tape = `~9.8–10.0 mm`) fit owned **`M2 × 16 mm`** screws.

---

## Repository Layout

```text
attiny85-heart-keychain/
├── .editorconfig
├── .gitignore
├── LICENSE
├── README.md
├── index.html                        # Interactive 2D/3D perfboard workbench (100% offline / file://)
├── docs/
│   ├── bom.md                        # Build BOM, owned hardware stock ledger, and bench tools
│   ├── electrical.md                 # Power budget, sag physics, pin coordinates, and 30 AWG netlist
│   ├── firmware.md                   # ATTinyCore + B.O.D. 2.7V setup, Arduino-as-ISP, and firmware math
│   └── assembly.md                   # Ordered 21-step build procedure, multimeter QA checks, and faults
├── firmware/
│   └── heart_keychain_12led/
│       └── heart_keychain_12led.ino  # Standalone 12-LED production Arduino sketch (NEO_RGB, 8 MHz)
├── simulator/
│   ├── tailwind.css                  # Self-contained offline Tailwind utility stylesheet (0 CDN deps)
│   ├── styles.css                    # Workbench UI, 3D stage, and walkthrough drawer styles
│   ├── config.js                     # Board geometry, LED layouts, Front bridges, components, state
│   ├── traces.js                     # DRC-verified 30 AWG back-side trace definitions (12 & 10 LED)
│   ├── sketch.js                     # Pure-integer ATtiny85 .ino code generator (live-synced w/ UI)
│   ├── inspector.js                  # Hover tooltips and click-to-pin coordinate inspector (Front/Back)
│   ├── animation.js                  # 60 FPS LED simulation and CR2032 voltage-sag physics
│   ├── renderer.js                   # True-to-scale Front / Back (mirrored) / X-Ray SVG renderer
│   ├── world3d.js                    # Exact 0.01 mm WebGL / Canvas2D 3D hardware world inspector
│   ├── tutorial.js                   # 21-step assembly walkthrough with owned tools & per-LED focus
│   └── ui.js                         # Control bindings, 6-color firmware palette sync, and startup
├── scripts/
│   └── verify.py                     # Automated JS, DOM, CSS, DRC, clearance, firmware, and physics verifier
└── archive/
    └── 18_led_max_density_heart_keychain_perfboard_simulator.html  # Deprecated early draft (do not build)
```

---

## Quick Start

1. **Interactive Perfboard & Voltage-Sag Simulator:** Open [index.html](index.html) directly in any browser (`file://`, zero CDN or local server required). Use **Build Guide** in the top bar for the 21-step assembly walkthrough, **Back (Mirrored Hardware)** for soldering orientation (`14 → 01`, printed Back rows `T → A`), **World Mode (3D)** for exact millimeter inspection, and the **ATtiny85 Sketch** tab to switch between `NEO_RGB` and `NEO_GRB` or customize your boot Pink & mode caps.
2. **Firmware:** Open [firmware/heart_keychain_12led/heart_keychain_12led.ino](firmware/heart_keychain_12led/heart_keychain_12led.ino) in Arduino IDE with `ATTinyCore` installed, set **`8 MHz (internal)`** + **`B.O.D. Enabled (2.7V)`**, run **Burn Bootloader** once, verify `NEO_RGB` vs `NEO_GRB` on a breadboard, and upload via `Arduino as ISP`.
3. **Verification:** Run the full automated check suite from the repository root (requires `python3` and `node` in `PATH`):

```bash
python3 scripts/verify.py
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
