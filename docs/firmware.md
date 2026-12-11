# Firmware Architecture & Flashing Guide

Standalone 12-LED sketch path: [../firmware/heart_keychain_12led/heart_keychain_12led.ino](../firmware/heart_keychain_12led/heart_keychain_12led.ino)

You can also customize the LED count (`12` or `10`), color order (`NEO_RGB` or `NEO_GRB`), per-mode caps, and default boot RGB color directly inside the **ATtiny85 Sketch** tab of [../index.html](../index.html) (byte-for-byte synced with the standalone `.ino` on defaults).

---

## 1. Arduino IDE Prerequisites

1. Install **ATTinyCore** via **File -> Preferences -> Additional Boards Manager URLs**:
   ```text
   http://drazzy.com/package_drazzy.com_index.json
   ```
2. Open **Tools -> Board -> Boards Manager**, search `ATTinyCore`, and install.
3. Open **Tools -> Manage Libraries**, search `Adafruit NeoPixel`, and install.

---

## 2. Breadboard LED Verification (Before Soldering)

`WS2812D-F5` / `PL9823` / `APA106` through-hole 5 mm batches from different suppliers can differ in both **physical pinout** and **color byte order** (`NEO_RGB` vs `NEO_GRB`).

1. Wire **1 LED** to an `Arduino Uno R3` `5 V` supply on a solderless breadboard (`Uno D6 -> 330 Ohm -> DIN`, `0.1 uF` across `5 V–GND`).
2. **Verified Leg Order (legs down, LONGEST leg on right-middle):** left-to-right is `DIN (short) | GND (2nd long) | VDD +5V (LONGEST) | DOUT (short)`.
3. Command `strip.Color(255, 0, 0)`:
   - Lights **Red** with `NEO_RGB` -> **verified default** for this kit's Makers Electronics LEDs in `heart_keychain_12led.ino` and the Simulator Sketch tab.
   - Lights **Green** -> switch to `NEO_GRB` (standard Worldsemi `WS2812D-F5`).

---

## 3. Arduino-as-ISP Wiring & Flashing Procedure

1. Open **File -> Examples -> 11.ArduinoISP -> ArduinoISP** and upload it to your `Arduino Uno R3` (nothing wired to pins `D10–D13` yet).
2. Insert the bare `ATtiny85-20U` into your 400-point breadboard (locate the circular **Pin 1 dot**) and wire as follows:

| Arduino Uno Pin | ATtiny85 DIP-8 Physical Pin *(Pin 1 Dot = Top-Left)* | Signal |
| --- | --- | --- |
| `D10` | Pin 1 (`PB5 / RESET`) | Target Reset |
| `D11` | Pin 5 (`PB0 / MOSI`) | Data In |
| `D12` | Pin 6 (`PB1 / MISO`) | Data Out |
| `D13` | Pin 7 (`PB2 / SCK`) | Serial Clock |
| `5V` | Pin 8 (`VCC`) | Power (+5 V) |
| `GND` | Pin 4 (`GND`) | Ground |
| `RESET <-> GND` *(on Uno)* | — | **`10 uF 50 V` cap (`+` to `RESET`, `-` to `GND`)** inserted **after** uploading `ArduinoISP` *(do NOT use the 470 uF cap!)* |

3. Set Arduino IDE **Tools** menu options:
   - **Board:** `ATtiny25/45/85 (No bootloader)`
   - **Chip:** `ATtiny85`
   - **Clock Source:** `8 MHz (internal)`
   - **B.O.D. Level:** **`B.O.D. Enabled (2.7V)`**
   - **Programmer:** `Arduino as ISP`
4. Run **Tools -> Burn Bootloader** **ONCE per brand-new chip**. This programs the hardware fuses (`lfuse = 0xE2`, `hfuse = 0xD5`, `efuse = 0xFF`) for `8 MHz` internal RC operation with 64 ms power-up delay (exceeding the `~42 ms` `470 uF` rail rise time) and `2.7 V` Brown-Out Detection. Factory default `1 MHz` fails `800 kHz` WS2812 bit timing.
5. Open `heart_keychain_12led.ino` (or paste your 10-LED sketch from the Simulator Sketch tab) and upload via **Sketch -> Upload Using Programmer** (`Ctrl+Shift+U`).
6. Remove `D10–D13` ISP jumpers on the breadboard and verify `PB0 -> 330 Ohm -> LED 0 DIN` plus momentary `GND` taps on `PB3` (`MODE`) and `PB4` (`COLOR`).

---

## 4. Firmware Architecture Notes (Verified via `avr-gcc` & `simavr`)

- **Zero Floating-Point Overhead:** Uses a 16-entry half-sine lookup table (`SIN16[16]`) and pure integer arithmetic (`uint8_t` / `uint16_t` / `uint32_t`). Verified compiled footprint with `ATTinyCore 1.5.2` + `Adafruit_NeoPixel 1.15.6`: **`3706 / 8192` bytes Flash (`45.2%`)**, **`98` bytes static RAM (`19.1%`)** + `~40` bytes NeoPixel heap (`malloc(36)`) = `~138 / 512` bytes total RAM (`~374` bytes free stack), **0 float routines** linked.
- **True Single-Stage Color Scaling (`scaledColor`):** Computes `prod = lvl * MODE_CAP[modeIdx]` once and rounds with `(channel * prod + 32768UL) >> 16`, preserving dim background levels and accurate Pink `R:G:B` ratios without double-truncation.
- **CR2032-Safe Per-Mode Caps (`MODE_CAP[6]`) + Power-Normalized Palette:** Bounds peak LED current per pattern (`Heartbeat: 20`, `Sparkle: 77`, `Chase: 48`, `Twin Comets: 28`, `SymFill: 15`, `Solid: 10` out of `255` for 12-LED; `{26, 102, 59, 31, 20, 13}` for 10-LED). All 6 palette colors are power-normalized to `R+G+B <= 385` so **every mode × every color** stays `<= 31.3 mA` avg (`V_rail >= 4.34 V` fresh avg / `>= 3.91 V` fresh peak / `>= 2.81 V` half-used peak — zero BOD resets).
- **Stable-State Debouncing (`35 ms`) & Non-Blocking Loop:** `pollButtons()` requires `35 ms` of stable input on `MODE_BTN_PIN` (`PB3`) and `COLOR_BTN_PIN` (`PB4`) before toggling on the falling edge (`LOW`), rejecting both contact bounce and release bounce while maintaining `20 ms` (`~48.8–50 FPS`) frame pacing and exact `800 kHz` WS2812 wire timing (`T0H = 250 ns`, `T1H = 875 ns`, `T_bit = 1250 ns`).
