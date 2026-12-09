# Firmware Architecture & Flashing Guide

Standalone sketch path: [../firmware/heart_keychain_12led/heart_keychain_12led.ino](../firmware/heart_keychain_12led/heart_keychain_12led.ino)

You can also customize the LED count (`12` or `10`), color order (`NEO_RGB` or `NEO_GRB`), and default boot RGB color directly inside the **ATtiny85 Sketch** tab of [../index.html](../index.html).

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

`WS2812D-F5` through-hole batches from different suppliers can differ in both **physical pinout** and **color byte order** (`NEO_RGB` vs `NEO_GRB`).

1. Wire **1 LED** to an `Arduino Uno R3` `5 V` supply on a solderless breadboard (`Uno D6 -> 330 Ohm -> DIN`, `0.1 uF` across `5 V–GND`).
2. **Verified Leg Order (legs down, LONGEST leg on right-middle):** left-to-right is `DIN (short) | GND (2nd long) | VDD +5V (LONGEST) | DOUT (short)`.
3. Command `strip.Color(255, 0, 0)`:
   - Lights **Red** with `NEO_GRB` -> **verified default** in `heart_keychain_12led.ino` and the Simulator Sketch tab.
   - Lights **Green** -> switch to `NEO_RGB`.

---

## 3. Arduino-as-ISP Wiring & Flashing Procedure

1. Open **File -> Examples -> 11.ArduinoISP -> ArduinoISP** and upload it to your `Arduino Uno R3` (nothing wired to pins `D10–D13` yet).
2. Insert the bare `ATtiny85-20U` into your 400-point breadboard and wire as follows:

| Arduino Uno Pin | ATtiny85 DIP-8 Physical Pin *(Notch = Top)* | Signal |
| --- | --- | --- |
| `D10` | Pin 1 (`PB5 / RESET`) | Target Reset |
| `D11` | Pin 5 (`PB0 / MOSI`) | Data In |
| `D12` | Pin 6 (`PB1 / MISO`) | Data Out |
| `D13` | Pin 7 (`PB2 / SCK`) | Serial Clock |
| `5V` | Pin 8 (`VCC`) | Power (+5 V) |
| `GND` | Pin 4 (`GND`) | Ground |
| `RESET <-> GND` *(on Uno)* | — | **`10 uF` cap (`+` to `RESET`, `-` to `GND`)** inserted **after** uploading `ArduinoISP` |

3. Set Arduino IDE **Tools** menu options:
   - **Board:** `ATtiny25/45/85 (No bootloader)`
   - **Chip:** `ATtiny85`
   - **Clock Source:** `8 MHz (internal)`
   - **Programmer:** `Arduino as ISP`
4. Run **Tools -> Burn Bootloader** once per brand-new chip. This programs fuses for `8 MHz` internal clock operation (factory default is `1 MHz`, which fails `800 kHz` WS2812 bit timing).
5. Open `heart_keychain_12led.ino` and upload via **Sketch -> Upload Using Programmer** (`Ctrl+Shift+U`).
6. Remove `D10–D13` ISP jumpers on the breadboard and verify `PB0 -> 330 Ohm -> LED 0 DIN` plus momentary `GND` taps on `PB3` (`MODE`) and `PB4` (`COLOR`).

---

## 4. Firmware Architecture Notes

- **Zero Floating-Point Overhead:** Uses a 16-entry half-sine lookup table (`SIN16[16]`) and integer right-shifts (`>> 8`) so the compiled binary fits comfortably in 8 KB flash without linking `libm` soft-float routines.
- **Single-Stage Color Scaling (`scaledColor`):** Scales brightness once per pixel after computing the animation envelope so low-brightness pink (`#FF0F73` at 8–32% cap) preserves accurate `R:G:B` ratios.
- **Per-Mode Current Capping (`MODE_CAP[6]`):** Automatically bounds peak LED current for each animation mode (`Heartbeat: 41`, `Sparkle: 71`, `Chase: 82`, `Twin Comets: 61`, `SymFill: 36`, `Solid: 20` out of `255`).
- **Non-Blocking Loop:** Polls `MODE_BTN_PIN` (`PB3`, 180 ms debounce) and `COLOR_BTN_PIN` (`PB4`, 180 ms debounce) every pass with `20 ms` (`50 FPS`) frame pacing.
