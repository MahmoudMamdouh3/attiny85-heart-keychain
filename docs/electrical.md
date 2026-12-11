# Electrical Design, Coordinate Map & Wiring Netlist

## 1. Power Architecture & Voltage-Sag Physics

Two primary `CR2032` lithium coin cells wired in series yield loaded nominal `V_oc ≈ 6.0 V` (fresh blister-pack open-circuit `6.4–6.6 V`) with combined internal ESR `R_int ≈ 30 Ohm` (fresh) rising to `50+ Ohm` (half-used). Under load current `I`:

```text
V_rail = V_oc - (I * R_int) - V_f(1N4007)
```

where `V_f(1N4007)` follows the silicon Shockley curve: `~0.63 V` at `7 mA`, `~0.68 V` at `20 mA`, `~0.70–0.72 V` at `30–50 mA`.

### Key Thresholds & Verified Operating Margins
- **WS2812D-F5 Recommended Range:** `3.70 V` to `5.30 V` (`PL9823`/`APA106`-class 5 mm RGB LEDs commonly specify `4.5–6.0 V`).
- **Fresh Blister-Pack Idle Caution:** With brand-new `6.50–6.60 V` `ECR2032` cells on an **empty socket** (`~7.2 mA` LED quiescent load, `V_f ≈ 0.63 V`), unloaded `V_rail` briefly reaches `5.65–5.79 V`. Always perform Step 17/18 empty-socket and first-boot bench tests using **Arduino Uno `5.0 V`** (`V_rail ≈ 4.2–4.4 V` after `1N4007`)! Once the flashed MCU drives LEDs (`>= 20 mA`), fresh CR2032 `V_rail` immediately settles safely into `4.3–5.2 V`.
- **Blue LED Forward Threshold (`V_rail < 3.70 V`):** The blue die (`~3.0–3.2 V` Vf + driver overhead) dims sharply, shifting pink toward red/orange.
- **ATtiny85 Brown-Out Floor (`B.O.D. Enabled 2.7V`, `2.5–2.9 V`):** Hardware BOD resets cleanly before clock instability (`8 MHz` remains within ATtiny85 speed grade down to `2.5 V`).
- **Per-Mode Brightness Caps (`MODE_CAP[6]`) + Power-Normalized Palette (`R+G+B <= 385`):** Every mode and every one of the 6 firmware colors stays **`<= 31.3 mA` avg** (`<= 45.7 mA` worst peak under conservative `20 mA/ch` modeling), guaranteeing **Fresh `V_rail >= 4.34 V` avg / `>= 3.91 V` peak** and **Half-Used (`5.8 V / 50 Ohm`) `V_rail >= 2.81 V` peak (0 brown-outs across all 6 modes × all 6 colors!)**:
  - `0: Heartbeat`: `8%` (`20/255`) — `10-LED`: `10%` (`26/255`)
  - `1: Sparkle`: `30%` (`77/255`) — `10-LED`: `40%` (`102/255`)
  - `2: Chase`: `19%` (`48/255`) — `10-LED`: `23%` (`59/255`)
  - `3: Twin Comets`: `11%` (`28/255`) — `10-LED`: `12%` (`31/255`)
  - `4: SymFill`: `6%` (`15/255`) — `10-LED`: `8%` (`20/255`)
  - `5: Solid`: `4%` (`10/255`) — `10-LED`: `5%` (`13/255`)
- **30 AWG Bus & Passive Margins:** Total 12-LED VCC trace `~139 mm` (`0.047 Ohm`), GND trace `~217 mm` (`0.073 Ohm`) -> worst-case IR drop `@ 50 mA` is `~1.5 mV`. `470 uF` + `30 Ohm` charges to 95% in `~42 ms` (`< 64 ms` ATtiny85 `SUT1:0` startup delay), keeping 2 kHz PWM ripple `~21 mV`. `330 Ohm` max short-circuit dissipation is `76 mW` (`< 250 mW` 1/4 W rating).

---

## 2. Perfboard Coordinate System (`14 x 20` Grid — `PY-4cm*6cm 2.54MM 22402A-18`)

- **Keyring Corner:** **Top-Left (`01A`)** on Front Face -> flips horizontally to **Top-Right** on Back Face (with `PY-4cm*6cm 2.54MM 22402A-18 dx` printed down the Back right edge).
- **Columns:** `01` to `14` left-to-right on Front Face (**Factory Quirk:** Front Column `06` is misprinted upside-down as **`90`** between `05` and `07`!). On Back Face, columns mirror `14` to `01` left-to-right (printed 180 deg upside-down).
- **Rows:** Logical Front rows run `A` (`1`) at top to `T` (`20`) at bottom. **Factory Silkscreen Quirk:** on the Back Face, left-edge row letters are rotated 90 deg sideways and run **upside-down (`T` at top to `A` at bottom)** — e.g. Front `Row H` = Back print `M`, Front `Row I` = Back print `L`, Front `Row L` = Back print `I`, Front `Row N` = Back print `G`, Front `Row T` = Back print `A`!
- **Pitch & Corner Holes:** `2.54 mm` (`0.1 in`) grid pitch; `~2.2 mm` unplated M2 corner mounting holes (`~3.5–3.9 mm` center-to-center from `01T`/`14T`/`14A`).

### Front-Mounted Controls

| Control | Hole Span | Pin Mapping |
| --- | --- | --- |
| `MODE` Tactile Button | `01R–04T` (`7.62 x 5.08 mm`) | `01R`/`04R` internally bridged `SIG` (`04R -> 07H` breakout `-> 07I PB3`) · `01T`/`04T` internally bridged `GND` (`04T -> GND bus`; trim `01T` dead flat for M2 nut!) |
| `PWR` SPDT Slide Switch | `06S–08S` (`5.08 mm`, centered `Col 07`) | `06S` `OFF` (NC) · `07S` `COM` (`<- 07T BATT+`) · `08S` `ON` (`-> 02Q 1N4007 A`) |
| `COLOR` Tactile Button | `11R–14T` (`7.62 x 5.08 mm`) | `11R`/`14R` internally bridged `SIG` (`11R -> 08H` breakout `-> 08I PB4`) · `11T`/`14T` internally bridged `GND` (`11T <- 10T BATT-`; trim `14T` dead flat for M2 nut!) |

### 5 Flush Front-Side DIP-8 Breakout Bridges

Because a real `10.16 x 10.16 mm` DIP-8 socket covers all 8 Back pads (`06I–09L`), all 5 active pins break out cleanly on the **Front Face** so zero Back wires ever touch socket plastic:

| Bridge (Front Face) | Net | Purpose & Back Soldering Note |
| --- | --- | --- |
| `06L <-> 05L` | `VCC` | Links DIP-8 Pin 8 (`06L`) to `0.1 uF` VCC leg (`05L` / Back `05I`) using `05L`'s bent Front lead tail |
| `09L <-> 10L` | `DATA` | Links DIP-8 Pin 5 (`09L PB0`) to `330 Ohm` IN (`10L` / Back `10I`) using `10L`'s bent Front lead tail |
| `07I <-> 07H` | `MODE` | Links Pin 2 (`07I PB3`) to open post `07H` (Back `07M`) — **trim Back post dead-flush (`< 0.8 mm`) after soldering wire!** |
| `08I <-> 08H` | `COLOR` | Links Pin 3 (`08I PB4`) to open post `08H` (Back `08M`) — **trim Back post dead-flush (`< 0.8 mm`) after soldering wire!** |
| `09I <-> 09H` | `GND` | Links Pin 4 (`09I GND`) to open post `09H` (Back `09M`) — **trim Back post dead-flush (`< 0.8 mm`) after soldering wire!** |

### Back-Mounted Support Hardware

| Part | Hole Span | Orientation & Pin Connections |
| --- | --- | --- |
| `DIP-8` Socket + `ATtiny85-20U` | `06I–09L` | Mounted horizontally in open `~13.0 mm` center bay (`Rows I–L`). Socket notch **RIGHT in Back View (`Col 06` edge)**; chip circular **Pin 1 dot at `06I` (Back `06L`, TOP-RIGHT in Back View)**.<br>Row `I` (Back `L`): `06I` Pin 1 (`RST` NC), `07I` Pin 2 (`PB3 -> 07H`), `08I` Pin 3 (`PB4 -> 08H`), `09I` Pin 4 (`GND -> 09H`).<br>Row `L` (Back `I`): `06L` Pin 8 (`VCC -> 05L`), `07L` Pin 7 (`PB2`), `08L` Pin 6 (`PB1`), `09L` Pin 5 (`PB0 -> 10L`). |
| `0.1 uF` (`104`) Ceramic Cap | `05J–05L` | **STANDING UPRIGHT** (`~5.5 mm` tall, `2.5 mm` thick — snug `+0.02 mm` to DIP-8 wall, `+0.44 mm` to `04K`/`04L`; do NOT bend flat!). `05J` (`GND <- 09H`) · `05L` (`VCC <-> 06L`). Non-polarized. |
| `330 Ohm` 1/4 W Resistor | `10I–10L` | Seated flat along `Col 10` (`+0.12 mm` to DIP-8 wall; bend leads tightly 90 deg at end caps). `10I` (`OUT -> LED 0 DIN 08P`) · `10L` (`IN <-> 09L` Front bridge). |
| `1N4007` Diode | `02N–02Q` | Vertical near Back right edge (`Col 02`, Back print `02G–02D`). **Silver cathode band UP** at `02N` (`-> VCC Bus`); plain black anode at `02Q` (`<- 08S`). |
| `470 uF` 10 V Cap (`6 x 11 mm`) | `14O–14P` | **Keep upright with `~2.5 mm` lead slack during Phase 3 wiring**, then fold 90 deg flat **UPWARD** along `Col 14` (`Rows O->K`, clearing `14R–14T`, `LED 9`, `LED 10`) at Step 19! `+` long leg at `14O` (`-> 09N` / 10-LED `10M`); `-` stripe leg at `14P` (`-> 14T`/`10T`). |
| Rear Battery Lead Pads | `07T` & `10T` | `07T` (Back `07A`, `BATT+` ~6 cm White/Red pigtail -> Bottom Holder `+`) · `10T` (Back `10A`, `BATT-` ~6 cm Black/Blue pigtail -> Top Holder `-`). Solder pigtails at end of Phase 3 BEFORE Step 17 power tests & Kapton! |

---

## 3. LED Pin Coordinates (`LEDS_12` Default, `+3.0 mm` Standoff)

All 12 LEDs share the exact same clockwise Front-view pin order (`DIN -> GND -> DOUT -> VDD`), allowing one identical zero-crossover `2 x 2` bend (`0.636 mm` min 3D lead air gap) rotated `0/90/180/270 deg`.

| LED # | Position | `2x2` Block | `VDD` (VCC) | `GND` | `DIN` | `DOUT` |
| :---: | --- | --- | :---: | :---: | :---: | :---: |
| `0` | Bottom Tip | `07P–08Q` | `07P` | `08Q` | `08P` | `07Q` |
| `1` | L5 Taper | `05N–06O` | `06N` | `05O` | `06O` | `05N` |
| `2` | L4 Lower | `03K–04L` | `04K` | `03L` | `04L` | `03K` |
| `3` | L3 Mid | `01H–02I` | `02H` | `01I` | `02I` | `01H` |
| `4` | L2 Upper | `01D–02E` | `02E` | `01D` | `01E` | `02D` |
| `5` | L1 Peak | `04A–05B` | `05B` | `04A` | `04B` | `05A` |
| `6` | Top Dip | `07C–08D` | `07D` | `08C` | `07C` | `08D` |
| `7` | R1 Peak | `10A–11B` | `10B` | `11A` | `10A` | `11B` |
| `8` | R2 Upper | `13D–14E` | `13E` | `14D` | `13D` | `14E` |
| `9` | R3 Mid | `13H–14I` | `13H` | `14I` | `14H` | `13I` |
| `10` | R4 Lower | `11K–12L` | `11K` | `12L` | `12K` | `11L` |
| `11` | R5 Taper | `09N–10O` | `09N` | `10O` | `10N` | `09O` *(NC)* |

Minimum center-to-center spacing is `7.18 mm` (`>= 1.38 mm` radial flange air gap; `9.16 mm` / `>= 3.36 mm` for `LEDS_10`).

---

## 4. 30 AWG Back-Side Wiring Netlist (7-Color Scheme · 4-Color Spool Fallback in Parentheses)

Zero Back wires touch the DIP-8 socket plastic (`06I–09L`) — all 5 active socket nets connect via the open Front-bridged breakout pads (`05L`, `10L`, `07H`, `08H`, `09H`).

| Net | Physical 30 AWG Wire Color | Connected Pads (Back Wiring + Front Bridges) |
| --- | --- | --- |
| `DATA` | **Yellow** *(Yellow)* | Front bridge `09L <-> 10L`; Back `10I -> 08P` (LED 0 DIN), then daisy-chain `LED 0 DOUT (07Q) -> LED 1 DIN (06O) ... -> LED 11 DIN (10N)` |
| `VCC (5.3 V)` | **Red** *(Red)* | `02N (1N4007 K) -> 06N (LED 1 VDD)`, all `LED VDD` inner ring, `05L (0.1 uF, Front-bridged <-> 06L Pin 8) -> inner VCC ring`, `14O (470 uF +) -> 09N` *(10-LED: `10M`)* |
| `GND (0 V)` | **Black** *(Blue)* | `Top Holder (-) -> 10T (BATT-) -> 11T/14T -> 14P (470 uF -) -> 08Q (LED 0 GND)`, outer `LED GND` ring, `04T -> Col 05 -> 05O` *(10-LED: `04N`)*, `09H` breakout (`Front <-> 09I Pin 4`) -> above Row H -> `05J (0.1 uF) -> 03L` *(10-LED: `02J`)* |
| `RAW / SW 6 V` | **White** *(Red)* | `Bot Holder (+) -> 07T (BATT+) -> 07S (PWR COM)`, and `08S (PWR ON) -> 02Q (1N4007 Anode)` |
| `MODE SIG` | **Purple** *(Green)* | `04R (MODE SIG) -> Col 4.55` *(10-LED: `Col 3.2`)* `-> 07H` breakout (`Front <-> 07I Pin 2 PB3`) |
| `COLOR SIG` | **Blue** *(Green)* | `11R (COLOR SIG) -> Col 10.5` *(10-LED: `Col 11.6`)* `-> above Row H -> 08H` breakout (`Front <-> 08I Pin 3 PB4`) |
| `CELL SERIES` | **Green** *(Green)* | `Top CR2032 Holder (+) -> Bottom CR2032 Holder (-)` (external rear series jumper on Back right edge) |
