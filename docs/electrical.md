# Electrical Design, Coordinate Map & Wiring Netlist

## 1. Power Architecture & Voltage-Sag Physics

Two primary `CR2032` lithium coin cells wired in series yield `V_oc ≈ 6.0–6.4 V` with combined internal ESR `R_int ≈ 30 Ohm` (fresh) rising to `50+ Ohm` (half-used). Under load current `I`:

```text
V_rail = V_oc - (I * R_int) - V_f(1N4007)
```

where `V_f(1N4007) ≈ 0.70–0.72 V` under 15–35 mA load.

### Key Thresholds
- **WS2812D-F5 Safe Input Range:** `3.70 V` to `5.30 V`.
- **Blue LED Forward Threshold (`V_rail < 3.70 V`):** The blue die (`~3.0–3.2 V` Vf + driver overhead) dims sharply, shifting pink toward red/orange.
- **ATtiny85 Brown-Out Floor (`V_rail < 2.70 V`):** MCU resets or glitches on current spikes.
- **Per-Mode Brightness Limits (`MODE_CAP[6]`):** Rather than allowing arbitrary 100% brightness (~400–720 mA peak across 12 LEDs), firmware caps each pattern according to duty cycle so steady loaded current stays `<= 32 mA` (`V_rail >= 3.85 V` on fresh cells):
  - `Heartbeat`: `16%` (`41/255`)
  - `Sparkle`: `28%` (`71/255`)
  - `Chase`: `32%` (`82/255`)
  - `Twin Comets`: `24%` (`61/255`)
  - `SymFill`: `14%` (`36/255`)
  - `Solid`: `8%` (`20/255`)

---

## 2. Perfboard Coordinate System (`14 x 20` Grid — `PY-4cm*6cm 2.54MM 22402A-18`)

- **Keyring Corner:** **Top-Left (`01A`)** on Front Face -> flips horizontally to **Top-Right** on Back Face (with `PY-4cm*6cm 2.54MM 22402A-18` printed down the Back right edge).
- **Columns:** `01` to `14` (left-to-right on Front Face; mirrored `14` to `01` left-to-right on Back Face).
- **Rows:** Logical Front rows run `A` (`1`) at top to `T` (`20`) at bottom. **Factory Silkscreen Note:** on the Back Face of `PY-4cm*6cm 22402A-18`, the left-edge row letters are printed **upside-down (`T` at top to `A` at bottom)** — e.g. Front `Row I` = Back print `L`, Front `Row N` = Back print `G`, Front `Row T` = Back print `A`!
- **Pitch:** `2.54 mm` (`0.1 in`).

### Front-Mounted Controls

| Control | Hole Span | Pin Mapping |
| --- | --- | --- |
| `MODE` Tactile Button | `01R–03T` | `01R`/`03R` bridged `SIG` (`-> 07I` ATtiny `PB3`) · `01T`/`03T` bridged `GND` |
| `PWR` SPDT Slide Switch | `06S–08S` | `06S` `OFF` (NC) · `07S` `COM` (`<- 07T BATT+`) · `08S` `ON` (`-> 02Q 1N4007 A`) |
| `COLOR` Tactile Button | `12R–14T` | `12R`/`14R` bridged `SIG` (`-> 08I` ATtiny `PB4`) · `12T`/`14T` bridged `GND` |

### Back-Mounted Support Hardware

| Part | Hole Span | Orientation & Pin Connections |
| --- | --- | --- |
| `DIP-8` Socket + `ATtiny85` | `06I–09L` | Mounted horizontally in center bay (`Rows I–L`). Notch points **RIGHT in Back View (`Col 06` edge)**.<br>Row `I`: `06I` Pin 1 (`RST` NC), `07I` Pin 2 (`PB3`), `08I` Pin 3 (`PB4`), `09I` Pin 4 (`GND`).<br>Row `L`: `06L` Pin 8 (`VCC`), `07L` Pin 7 (`PB2`), `08L` Pin 6 (`PB1`), `09L` Pin 5 (`PB0/DATA`). |
| `0.1 uF` (`104`) Ceramic Cap | `05J–05L` | `05J` (`GND -> 09I`) · `05L` (`VCC -> 06L`). Tilted flat in center bay. |
| `330 Ohm` 1/4 W Resistor | `10I–10L` | `10I` (`OUT -> LED 0 DIN 08P`) · `10L` (`IN <- 09L PB0`). |
| `1N4007` Diode | `02N–02Q` | Vertical near Back right edge (`Col 02`, Back print `02G–02D`). Silver cathode band **UP** at `02N` (`-> VCC Bus`); anode at `02Q` (`<- 08S`). |
| `470 uF` 10 V Cap | `14O–14P` | Bent 90 deg flat **UPWARD** along `Col 14` (`Rows O->K`, clearing `14R–14T`; Back print `14F–14E`). `+` long leg at `14O` (`-> VCC Bus`); `-` stripe leg at `14P` (`-> 14T`/`10T`). |
| Rear Battery Lead Pads | `07T` & `10T` | `07T` (Back `07A`, `BATT+` White/Red pigtail -> Bottom Holder `+`) · `10T` (Back `10A`, `BATT-` Black/Blue pigtail -> Top Holder `-`). Solder pigtails BEFORE Kapton/holders! |

---

## 3. LED Pin Coordinates (`LEDS_12` Default, `+3 mm` Standoff)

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

Minimum center-to-center spacing is `7.18 mm` (`>= 1.38 mm` radial flange gap).

---

## 4. 30 AWG Back-Side Wiring Netlist (7-Color Zero-Confusion Scheme)

| Net | Physical 30 AWG Wire Color | Connected Pads |
| --- | --- | --- |
| `DATA` | **Yellow** | `09L -> 10L`, `10I -> 08P`, then daisy-chain `LED 0 DOUT (07Q) -> LED 1 DIN (06O) ... -> LED 11 DIN (10N)` |
| `VCC (5.3 V)` | **Red** | `02N -> 06N (LED 1 VDD)`, all `LED VDD` inner ring, `05L (0.1 uF) <-> 06L (Pin 8) <-> VCC ring`, `14O (470 uF +) -> 09N` |
| `GND (0 V)` | **Black** | `Top Holder (-) -> 10T (BATT-) -> 12T/14T -> 14P (470 uF -) -> 08Q (LED 0 GND)`, outer `LED GND` ring, `03T -> 05O`, `09I (Pin 4) -> 05J (0.1 uF) -> 03L` |
| `RAW / SW 6 V` | **White** | `Bot Holder (+) -> 07T (BATT+) -> 07S (PWR COM)`, and `08S (PWR ON) -> 02Q (1N4007 Anode)` |
| `MODE SIG` | **Purple** | `03R (MODE SIG) -> 07I (ATtiny85 Pin 2 PB3)` |
| `COLOR SIG` | **Blue** | `12R (COLOR SIG) -> 08I (ATtiny85 Pin 3 PB4)` |
| `CELL SERIES` | **Green** | `Top CR2032 Holder (+) -> Bottom CR2032 Holder (-)` (external rear series jumper) |
