# Assembly Procedure, QA Checks & Troubleshooting

Use [../index.html](../index.html) in **Build Guide** mode alongside this checklist for pad-level visual highlights.

---

## Pre-Assembly Safety & Iron Setup

- Wear clear safety glasses whenever clipping leads (`Model 170` cutters launch off-cuts).
- Set `RELIFE 936` iron to `315–330 C` for `60/40` `0.8 mm` leaded solder; keep the `55 x 55 mm` cellulose sponge damp for wiping tip oxidation.
- Practice 5–10 joints on a spare `4 x 6 cm` perfboard before soldering the final board.
- Keep **ATtiny85 IC** and **CR2032 cells** off the board until Phase 4 passes.

---

## Phase 1 — Back-Mounted Components First (While Front Is Empty)

Insert from the **Back Face** (remember: Back View mirrors columns `14 -> 01`), tape flat with masking tape, flip to the empty **Front Face**, solder flush, and clip leads cleanly on the Front:

1. **8-Pin DIP Socket (`06I–09L`):** Oriented **horizontally** across `Cols 06–09`, `Rows I & L`, with half-moon **notch pointing RIGHT in Back View (`Col 06` side)**.
2. **`0.1 uF` (`104`) Ceramic Cap (`05J`, `05L`):** Bend flat inside the center bay (`Rows I–L`). Non-polarized.
3. **`330 Ohm` 1/4 W Resistor (`10I`, `10L`):** Bend leads 90 deg and seat flat. Non-polarized.
4. **`1N4007` Diode (`02N`, `02Q`):** Vertical in lower-left (`Front`) strip. **Silver cathode band MUST face UP at `02N`**; anode at `02Q`.
5. **`470 uF` 10 V `6 x 11 mm` Cap (`14O`, `14P`):** **Long `+` leg at `14O`, short `-` stripe leg at `14P`.** Bend leads 90 deg so the aluminum cylinder lies **flat sideways along `Col 14`**.

Inspect the Front Face before continuing: verify **16 clean, shiny silver joints** and zero solder bridges.

---

## Phase 2 — Front Controls & Heart LEDs

Insert from the **Front Face**, solder on the **Back**, and trim leads flush:

1. **Controls Along Bottom Row:**
   - Beep-test both `6 x 6 mm` tactile buttons first to locate the permanently bridged leg pairs (`01R<->03R` & `01T<->03T`, and `12R<->14R` & `12T<->14T`) so pressing shorts `SIG` to `GND` only while held.
   - Install `MODE` button (`01R–03T`), `PWR` slide switch (`06S–08S`), and `COLOR` button (`12R–14T`).
2. **12x `WS2812D-F5` LEDs (`LED 0` through `LED 11`):**
   - Gently splay the 4 inline legs outward into a `2 x 2` square with `TNI-U TU-506` bent-nose pliers.
   - Slip a uniform `~3 mm` cardboard strip underneath each LED flange so all domes sit at identical height.
   - Verify all 4 pin positions (`VDD`, `GND`, `DIN`, `DOUT`) against [electrical.md](electrical.md) or Step 12 `L0–L11` in the simulator.
   - Solder each pin in `< 2 s` to avoid thermal damage to the internal WS2812 driver IC.

---

## Phase 3 — Back-Side 30 AWG Wiring

Route `30 AWG` insulated wire neatly around occupied pads using `TU-065A` to strip `2–3 mm` ends:
1. **Yellow (`DATA`):** `09L -> 10L`, `10I -> 08P`, then `LED 0 DOUT -> LED 1 DIN ... -> LED 11 DIN`.
2. **Red (`VCC`):** `02N` -> inner `LED VDD` loop, `06L <-> 05L <-> VCC`, `14O -> 09N`.
3. **Blue (`GND`):** `10T -> 12T/14T -> 14P -> 08Q`, outer `LED GND` loop, `03T -> 05O`, `09I -> 05J -> 03L`.
4. **Green (`CTRL`):** `07T -> 07S`, `08S -> 02Q`, `03R -> 07I`, `12R -> 08I`.

---

## Phase 4 — Mandatory Multimeter Safety Checks (`DT9205A`)

Run all 4 checks with the **socket still empty**:

1. **VCC-to-GND Short Test (Continuity Buzzer):** Probes on `10T` (`BATT-`) and `02N` (`1N4007` K). After a `< 0.5 s` cap-charging chirp, meter must stay **silent**.
2. **Switch Isolation Test:** Probes on `07T` (`BATT+`) and `02Q` (`1N4007` A). **Open (silent)** with `PWR` slid left (`OFF`); **beeps** with `PWR` slid right (`ON`).
3. **Diode Polarity Test:** Red probe on `02Q`, black on `02N` reads `0.5–0.7 V`; reversed reads `OL`.
4. **Empty-Socket Power Test:** Clip `2x CR2032` (`+` to `07T`, `-` to `10T`). Socket Pin 8 (`06L`) to Pin 4 (`09I`) must read `0.00 V` when `OFF` and `4.7–5.4 V` when `ON`.

Disconnect power, set `PWR OFF`, align the flashed `ATtiny85` notch **RIGHT in Back View (`Col 06` edge)**, and press evenly into `06I–09L`.

---

## Phase 5 — Flux Cleanup, Split Kapton & Battery Pack

1. Scrub all rear flux off with `90–99%` IPA and cotton swabs; let dry completely.
2. Apply **2 overlapping layers of 20 mm Kapton tape** over the top (`Rows A–H`) and bottom (`Rows M–T`) rear zones, **leaving the center socket bay (`Rows I–L`) exposed**.
3. Mount the two flat `CR2032` holders onto `Rows A–H` and `Rows M–T` over thin plastic/foam tape.
4. Wire holders in series (`Top + -> Bot -`), solder `Bot +` to `07T` and `Top -` to `10T`, insulate those two pads with small Kapton strips, insert two Energizer `ECR2032` primary cells (keep Panasonic `CR2032` cells as spare reserve), and test.
5. **Optional Acrylic Backplate (`3x M2 x 16 mm` screws + `M2` nuts):** On the three non-keyring corners, insert an `M2 x 16 mm` screw from the front, lock `Nut 1` behind the perfboard, spin `Nut 2` out ~10 mm, fit a `4 x 6 cm x 2 mm` clear acrylic plate, and tighten `Nut 3` behind the acrylic. Attach the keychain split ring to the top-right corner hole.

---

## Troubleshooting

| Symptom | Root Cause & Fix |
| --- | --- |
| All LEDs stay dark | (1) New `ATtiny85` still running at `1 MHz` — pull chip, run **Burn Bootloader** (`8 MHz internal`), and re-upload.<br>(2) Chip inserted backwards (notch must face `Col 06`).<br>(3) `1N4007` reversed (silver band must be at `02N`). |
| Pink renders green or cyan | Batch expects `NEO_GRB` instead of `NEO_RGB`. Pull chip from rear socket, reflash with `NEO_GRB`, re-insert. |
| `MODE` or `COLOR` stuck / unresponsive | Button rotated 90 deg (permanently shorting `SIG` to `GND`) or `07I` (`PB3`) / `08I` (`PB4`) swapped. |
| Chain stops after LED `k` | Open `DOUT -> DIN` wire between LED `k` and `k+1`, or reversed `VDD`/`GND` on LED `k+1`. |
