# Assembly Procedure, QA Checks & Troubleshooting

Use [../index.html](../index.html) in **Build Guide** mode alongside this checklist for pad-level visual highlights.

---

## Pre-Assembly Safety & Iron Setup

- Wear clear safety glasses whenever clipping leads (`Model 170` cutters launch off-cuts).
- Set `RELIFE 936` iron to `320–335 C` for `60/40` `0.8 mm` leaded solder; keep the `55 x 55 mm` cellulose sponge damp for wiping tip oxidation.
- Practice 10 joints + 1 desoldering-wick cleanup on a spare `4 x 6 cm` perfboard before soldering the final board.
- **Board Orientation (`PY-4cm*6cm 2.54MM 22402A-18`):**
  - **Front Face:** Keychain coil at **TOP-LEFT (`01A`)**, columns `01 -> 14` left-to-right, rows `A -> T` top-to-bottom.
  - **Back Face (flipped horizontally like a book page):** Keychain coil at **TOP-RIGHT**, `PY-4cm*6cm` text along the **RIGHT edge**, columns `14 -> 01` left-to-right, and **printed Back row letters run upside-down (`T` at top -> `A` at bottom)**! Always match both coordinates below (`Front [Back print]`).
- Keep **ATtiny85 IC** and **CR2032 cells** off the board until Phase 4 passes.

---

## Phase 1 — Back-Mounted Components First (While Front Is Empty)

Insert from the **Back Face** (remember: Back View mirrors columns `14 -> 01`), tape flat with masking tape, flip to the empty **Front Face**, solder flush, and clip leads cleanly on the Front:

1. **8-Pin DIP Socket (`06I–09L`):** Oriented **horizontally** across `Cols 06–09`, `Front Rows I & L` (**printed Back rows `L` upper & `I` lower**), with half-moon **notch pointing RIGHT in Back View (`Col 06` / `PY-4cm*6cm` edge)**. Tack 1 pin first, verify flat, then solder all 8.
2. **`0.1 uF` (`104`) Ceramic Cap (`05J` [Back `05K`], `05L` [Back `05I`]):** Bend flat inside the center bay (`Rows I–L`). Non-polarized.
3. **`330 Ohm` 1/4 W Resistor (`10I` [Back `10L`], `10L` [Back `10I`]):** Blue 5-band (`orange-orange-black-black-brown`) or tan 4-band (`orange-orange-brown-gold`); verify `~330 Ohm` on `DT9205A`. Bend leads tightly 90 deg right next to body and seat flat. Non-polarized.
4. **`1N4007` Diode (`02N` [Back `02G`], `02Q` [Back `02D`]):** Vertical near the **RIGHT edge in Back View (`Col 02`)**. **Silver cathode band MUST face UP toward keychain at `02N` (Back `02G`)**; plain black anode at `02Q` (Back `02D`).
5. **`470 uF` 10 V `6 x 11 mm` Cap (`14O` [Back `14F`], `14P` [Back `14E`]):** **Long `+` leg at `14O` (Back `14F`), short `-` stripe leg at `14P` (Back `14E`).** Leave ~1.5 mm lead clearance and bend 90 deg so the black cylinder lies **flat UPWARD along `Col 14` (`Rows O -> K`)** — **NEVER bend downward** (that blocks COLOR button `14R–14T`)!

Inspect the Front Face before continuing: verify **16 clean, shiny silver joints** and zero solder bridges.

---

## Phase 2 — Front Controls & Heart LEDs

Insert from the **Front Face**, solder on the **Back**, and trim leads flush:

1. **Controls Along Bottom Row:**
   - Beep-test both `6 x 6 mm` tactile buttons first to locate the permanently bridged leg pairs (`01R<->03R` & `01T<->03T`, and `12R<->14R` & `12T<->14T`) so pressing shorts `SIG` to `GND` only while held. Gently straighten the slight outward leg kink with `TU-506` pliers so they drop smoothly into the `5.08 x 5.08 mm` holes.
   - Install `MODE` button (`01R–03T`), `PWR` slide switch (`06S–08S`), and `COLOR` button (`12R–14T`). Tack 1 pin per control first, check alignment from Front, then solder the rest.
2. **12x `WS2812D-F5` LEDs (`LED 0` through `LED 11`):**
   - Verified leg order (legs down, longest leg right-middle): `DIN (short) | GND (2nd long) | VDD +5V (LONGEST) | DOUT (short)`.
   - All 12 LEDs share the exact same clockwise pin order (`DIN -> GND -> DOUT -> VDD`), so pre-bend every LED identically ~2 mm below the dome using `TU-506` pliers (stagger `DIN`/`VDD` slightly toward you, `GND`/`DOUT` slightly away into a `2 x 2` square), then rotate 0/90/180/270 deg to match Step 12 `L0–L11`.
   - Slip a uniform `3.0 mm` cardboard strip underneath each LED flange. **Tack 1 leg first**, flip to Front to confirm laser-straight alignment & identical height with neighbors, then solder the remaining 3 pins in `< 2 s` each.

---

## Phase 3 — Back-Side 30 AWG Wiring (7-Color Scheme · 4-Color Spool Fallback in Parentheses)

Route `30 AWG` insulated wire neatly flat around occupied pads using `TU-065A` to strip `2–3 mm` ends and pre-tin tips. **Never run wires across the middle of the DIP-8 socket (`06I–09L`)** — route `09I->05J` and `12R->08I` around the **OUTSIDE above Row I (`Row H` / Back `Row M`)**, and solder socket pads on their outer rim angled away from the black plastic:
1. **Yellow (`DATA`):** `09L -> 10L`, `10I -> 08P`, then `LED 0 DOUT -> LED 1 DIN ... -> LED 11 DIN`.
2. **Red (`VCC 5.3 V` — post-diode):** `02N` -> inner `LED VDD` loop, `06L <-> 05L <-> VCC`, `14O -> 09N`.
3. **Black *(or Blue)* (`GND 0 V`):** `10T -> 12T/14T -> 14P -> 08Q`, outer `LED GND` loop, `03T -> 05O`, `09I` -> **outside above socket (`Row H`)** -> `05J -> 03L`.
4. **White *(or Red)* (`Pre-Diode 6 V`):** `07T -> 07S` (raw `BATT+` to switch `COM`) and `08S -> 02Q` (switched `6 V` to `1N4007` anode).
5. **Purple *(or Green)* (`MODE`):** `03R -> 07I` (`ATtiny85 Pin 2 / PB3`).
6. **Blue *(or Green)* (`COLOR`):** `12R` -> up beside `Col 10.5` -> **outside above socket (`Row H`)** -> `08I` (`ATtiny85 Pin 3 / PB4`).

---

## Phase 4 — Mandatory Multimeter Safety Checks (`DT9205A`)

Run all 4 checks with the **socket still empty**:

1. **VCC-to-GND Short Test (Probe Polarity Matters!):** Continuity/Diode mode — **RED probe on `02N` (Back `02G`, VCC)** and **BLACK probe on `10T` (Back `10A`, GND)**. After a `< 0.5 s` cap-charging chirp, meter must stay **silent** (reversing probes forward-biases WS2812 ESD diodes!).
2. **Switch Isolation Test:** Probes on `07T` (Back `07A`) and `02Q` (Back `02D`). **Open (silent)** with `PWR` slid left (`OFF`); **beeps** with `PWR` slid right (`ON`).
3. **Diode Polarity Test:** Red probe on `02Q` (Back `02D`), black on `02N` (Back `02G`) reads `0.5–0.7 V`; reversed reads `OL` / `1`.
4. **Empty-Socket Power Test:** Clip `2x CR2032` (`+` to `07T`, `-` to `10T`). Socket Pin 8 (`06L` / Back `06I`) to Pin 4 (`09I` / Back `09L`) must read `0.00 V` when `OFF` and `4.7–5.6 V` when `ON` (fresh `3.25 V` Energizers with dark LEDs legitimately read `~5.4–5.6 V`).

Disconnect power, set `PWR OFF`, align the flashed `ATtiny85` (`8 MHz internal`, `NEO_GRB`) notch **RIGHT in Back View (`Col 06` / `PY-4cm*6cm` edge)**, and press evenly into `06I–09L`. Perform a quick bench power-on check before taping up the Back!

---

## Phase 5 — Battery Pigtails FIRST, Flux Cleanup, Split Kapton & Battery Pack

1. **Solder Battery Pigtails FIRST (BEFORE Kapton/Holders!):** Because the bottom CR2032 holder covers `07T` & `10T`, solder two ~6 cm flying leads now and route both out the **LEFT edge (Col 14 side in Back view)**: **White *(or Red)* -> `07T` (Back `07A`, `BATT+`)** and **Black *(or Blue)* -> `10T` (Back `10A`, `BATT-`)**.
2. Scrub all rear flux off with `90–99%` IPA and cotton swabs; let dry completely.
3. Apply **2 overlapping layers of 20 mm Kapton tape** + thin rigid plastic (old gift card) over Top (`Rows A–H` / Back `T–M`) and Bottom (`Rows M–T` / Back `H–A`) zones, **leaving the center socket bay (`Rows I–L` / Back `L–I`) exposed** and both battery pigtails poking out the left edge.
4. **Prep & Mount PCB-Mount CR2032 Holders:** Carefully bend the **2 sharp metal bottom PCB pins 90 deg flat outward** on each holder and cover the underside metal with Kapton so they can never pierce into your wires. Stick onto the plastic pads with double-sided foam tape: **Top Holder (`+` tab pointing RIGHT in Back view)** and **Bottom Holder (`+` tab pointing LEFT in Back view, safely below `14P`)**.
5. Wire in series: **Green** (`Top +` -> `Bot -`, right edge), **White pigtail (`07T`)** -> `Bot +` (left edge), **Black pigtail (`10T`)** -> `Top -` (left edge). Insulate holder pins with Kapton, insert two Energizer `ECR2032` primary cells (`+` facing out), flip to Front, and slide `PWR ON`!
6. **Optional Acrylic Backplate (`3x M2` screws + `M2` nuts):** Uses the **3 non-keyring corners (Top-Right, Bottom-Left, Bottom-Right on Front — leaving TOP-LEFT for the keyring)**. Dry-fit stack height first since closed-wall holders are ~7.6 mm tall (`M2 x 16 mm` may be tight with Nut 1; test-fit before locking).

---

## Troubleshooting

| Symptom | Root Cause & Fix |
| --- | --- |
| All LEDs stay dark | (1) New `ATtiny85` still running at `1 MHz` — pull chip, run **Burn Bootloader** (`8 MHz internal`), and re-upload.<br>(2) Chip inserted backwards (notch must face `Col 06` / right in Back view).<br>(3) `1N4007` reversed (silver band must be UP at `02N` / Back `02G`). |
| Pink renders green or cyan | Batch expects `NEO_RGB` instead of `NEO_GRB` (or vice versa). Pull chip from open rear socket, toggle color order in Sketch tab, reflash, re-insert. |
| `MODE` or `COLOR` stuck / unresponsive | Button rotated 90 deg (permanently shorting `SIG` to `GND`) or `07I` (`PB3`) / `08I` (`PB4`) swapped. |
| Chain stops after LED `k` | Open `DOUT -> DIN` wire between LED `k` and `k+1`, or reversed `VDD`/`GND` on LED `k+1`. |
