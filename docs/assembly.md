# Assembly Procedure, QA Checks & Troubleshooting

Use [../index.html](../index.html) in **Build Guide** mode alongside this checklist for pad-level 2D/3D visual highlights (Steps 1–21).

---

## Pre-Assembly Safety & Iron Setup (Steps 1–2)

- Wear clear safety glasses whenever clipping leads (`Model 170` cutters launch off-cuts).
- Set `RELIFE 936` iron to `320–335 C` for `60/40` `0.8 mm` leaded solder; keep both cellulose sponges (`35 x 50 mm` + `55 x 55 mm`) damp (not dripping) and tin the tip shiny silver.
- **Optional — 20-Minute Confidence Ramp *(skip if you already feel comfortable soldering)*:** Before touching your final `4 x 6 cm` keychain board, spend 20 minutes on a **spare practice perfboard** (`3 x 7` or `2 x 8 cm`):
  1. Solder **5–10 spare `330 Ohm` resistors** (you have 49 spares!) and **5 short `30 AWG` wires**.
  2. **Intentionally make a solder bridge** between two adjacent pads, add a tiny dab of `AD-223` flux, and wick it completely clean with `Goot CP-2515` (and optionally clear one filled hole with your `Pro'sKit DP-366D` pump).
  3. The moment you prove to yourself *"I can erase any mistake in 5 seconds,"* most of the fear disappears.
- **Board Orientation (`PY-4cm*6cm 2.54MM 22402A-18 dx`):**
  - **Front Face:** Keychain coil at **TOP-LEFT (`01A`)**, columns `01 -> 14` left-to-right (**Factory Quirk:** Front Column `06` is misprinted upside-down as **`90`** between `05` and `07`!), rows `A -> T` top-to-bottom.
  - **Back Face (flipped horizontally like a book page):** Keychain coil at **TOP-RIGHT**, `PY-4cm*6cm 2.54MM 22402A-18 dx` along the **RIGHT edge**, columns `14 -> 01` left-to-right (printed 180 deg upside-down), and **printed Back row letters are sideways and run upside-down (`T` at top -> `A` at bottom)**! Always check both coordinates below (`Front [Back print]`).
- Keep the **ATtiny85 IC** and **CR2032 cells** off the board until Phase 4 passes.

---

## Phase 1 — Back-Mounted Components & 5 Flush Front Bridges (Steps 3–8)

Insert parts from the **Back Face** (columns mirrored `14 -> 01`), tape flat with masking tape, flip to the empty **Front Face**, solder cleanly, and form the 5 flush Front DIP-8 breakout bridges (so zero Phase 3 Back wires ever touch the `10.16 x 10.16 mm` socket plastic!):

1. **Step 3 — 8-Pin DIP Socket (`06I–09L`):** Oriented **horizontally** across `Cols 06–09`, Front `Rows I & L` (**printed Back rows `L` upper & `I` lower**), with half-moon **notch pointing RIGHT in Back View (`Col 06` / `PY-4cm*6cm` edge)**. Tack 1 corner pin first, verify dead-flat AND dead-straight (so it never crowds tight neighbors `0.1 uF` at `Col 05` or `330 Ohm` at `Col 10`!), then solder all 8 from the Front.
2. **Step 4 — `0.1 uF` (`104`) Ceramic Cap (`05J` [Back `05K`], `05L` [Back `05I`]) + Bridge `05L<->06L`:** Non-polarized. **CRITICAL — LEAVE STANDING UPRIGHT!** Do NOT bend flat (inward hits DIP-8 wall; outward buries `LED 2` pads `04K`/`04L`). Upright gives a snug `~0.02 mm` kiss to DIP-8 and `+0.44 mm` clearance to Col 04. Solder on Front; **before trimming `05L`**, bend its Front tail 1 hole over onto `06L` (Pin 8 VCC), solder flush, trim, and save the lead off-cut!
3. **Step 5 — `330 Ohm` 1/4 W Resistor (`10I` [Back `10L`], `10L` [Back `10I`]) + Bridge `10L<->09L`:** Blue 5-band (`orange-orange-black-black-brown`); verify `~.325–.335` on `DT9205A` (`2k` range). Bend leads tightly 90 deg right at end caps (`6.3 mm` body in `7.62 mm` span) and seat flat (`+0.12 mm` to DIP-8). Solder on Front; **before trimming `10L`**, bend its Front tail 1 hole over onto `09L` (Pin 5 PB0), solder flush, trim, and save both stiff lead off-cuts!
4. **Step 6 — `1N4007` Diode (`02N` [Back `02G`], `02Q` [Back `02D`]):** Vertical near the **RIGHT edge in Back View (`Col 02`)**. **Silver cathode band MUST face UP toward keychain at `02N` (Back `02G`)**; plain black anode at `02Q` (Back `02D`). Solder on Front, trim flush, and verify `500–700 mV` forward on `DT9205A` Diode mode (`RED` on `02Q`, `BLACK` on `02N`).
5. **Step 7 — `470 uF` 10 V `6 x 11 mm` Cap (`14O` [Back `14F`], `14P` [Back `14E`]):** Do NOT substitute `100 uF 100 V` spare caps! **Long `+` leg at `14O` (Back `14F`), short `-` stripe leg at `14P` (Back `14E`).** Leave **`~2.5 mm` lead slack** and **KEEP STANDING UPRIGHT FOR NOW** (folding early blocks `Col 13/14` during Phase 3 wiring — fold UPWARD at Step 19!). Solder on Front and trim flush.
6. **Step 8 — Final 3 Front Breakout Bridges (`07H<->07I`, `08H<->08I`, `09H<->09I`) & Inspect:** Push 3 saved clipped lead off-cuts (~6 mm) through empty holes `07H`, `08H`, `09H` from the Back (leaving ~1.5 mm Back solder posts), bend Front ends 1 hole DOWN onto `07I` (PB3), `08I` (PB4), `09I` (GND), solder flush, and trim. Inspect all **19 Front solder dots** (`16` back-part pins + `3` Row-H posts) and **5 flush bridges** under `TE-801` (`3.5X/12X`, `3x AAA`); beep-test that `07H<->08H` and `08H<->09H` are **OPEN**.

---

## Phase 2 — Front Controls & Heart LEDs (Steps 9–12)

Insert from the **Front Face**, solder on the **Back**, and trim leads flush:

1. **Steps 9–11 — Bottom-Row Controls (`01R–04T`, `06S–08S`, `11R–14T`):**
   - Pick only **4-pin through-hole `6 x 6 x 5.5 mm` tactile buttons** (not 2-pin/SMD/right-angle/12x12). Beep-test each switch to confirm the permanently bridged leg pairs run horizontally (`01R<->04R` & `01T<->04T`; `11R<->14R` & `11T<->14T`) and pressing shorts `Row R` to `Row T` only while held. Gently nudge legs into the natural `7.62 x 5.08 mm` span (`01R–04T` and `11R–14T`).
   - Install `MODE` (`01R–04T`), `PWR` slide switch (`06S–08S`, noting Front Col `06` is printed `"90"`), and `COLOR` (`11R–14T`). Tack 1 pin per control first, verify alignment from Front, solder remaining legs, and **trim `01T` and `14T` Back joints dead-flat** for corner M2 nut clearance!
2. **Step 12 — `12x` (or `10x`) `WS2812D-F5` LEDs (`LED 0` through `LED 11`):**
   - Verified leg order (legs down, **LONGEST leg right-middle**): `DIN (short) | GND (2nd long) | VDD +5V (LONGEST) | DOUT (short)`.
   - All LEDs share the exact same clockwise pin order (`DIN -> GND -> DOUT -> VDD`), so pre-bend every LED identically ~2 mm below the dome with `TU-506` pliers (stagger `DIN`/`VDD` slightly toward you, `GND`/`DOUT` slightly away into a `2 x 2` square — zero crossed legs!), then rotate `0/90/180/270 deg` per Step 12 `L0–L11`.
   - Slip a uniform **`3.0 mm` cardboard spacer strip** under every LED flange. **Tack 1 leg first**, flip to Front to confirm laser-straight alignment & identical height, then solder the remaining 3 pins in `< 2 s` each and trim flush.

---

## Phase 3 — Back-Side `30 AWG` Wiring & Battery Pigtails (Steps 13–16)

Pad `TE-801` alligator jaws with Kapton tape. Strip 2–3 mm ends of `30 AWG B-30-1000` PVC wire lightly with `TU-065A`, add a dot of `AD-223` flux, pre-tin, and solder in **`< 1.5 s`** (PVC melts above `105 C`). **Zero wires touch the DIP-8 socket plastic** — all 5 socket nets solder to open breakout pads (`05L`, `10L`, `07H`, `08H`, `09H`):

1. **Step 13 — Yellow (`DATA`):** `09L<->10L` is already bridged on Front! Wire `10I` [Back `10L`] `-> 08P` [Back `08E`] (`LED 0 DIN`), then daisy-chain `LED 0 DOUT -> LED 1 DIN ... -> LED 11 DIN` (leave final `DOUT` NC).
2. **Step 14 — Red (`VCC 5.3 V` — post-diode):** `02N` [Back `02G`] `->` inner `LED VDD` loop, open pad `05L` [Back `05I`, Front-bridged to Pin 8 `06L`] `<->` inner VCC loop, and upright `470 uF (+)` `14O` [Back `14F`] `-> 09N` *(10-LED: `10M`)*.
3. **Step 15 — Black *(4-col: Blue)* (`GND 0 V`):** `10T` [Back `10A`] `-> 11T/14T -> 14P (470 uF -) -> 08Q (LED 0 GND)`, outer `LED GND` loop, `04T -> Col 05 -> 05O` *(10-LED: `04N`)*, and breakout post `09H` [Back `09M`, Front-bridged to Pin 4 `09I`] `->` route **above Row H (Row G / Back Row N)** `-> 05J (0.1 uF) -> 03L` *(10-LED: `02J`)*.
4. **Step 16 — `6 V`, Buttons, Trim `07H`/`08H`/`09H` Flush & Solder Pigtails NOW:**
   - **White *(4-col: Red)* (`6 V`):** `07T -> 07S` (`BATT+` to `PWR COM`) and `08S -> 02Q` (`PWR ON` to `1N4007` anode).
   - **Purple *(4-col: Green)* (`MODE`):** `04R -> Col 4.55` *(10-LED: `Col 3.2`)* `-> 07H` [Back `07M`].
   - **Blue *(4-col: Green)* (`COLOR`):** `11R -> Col 10.5` *(10-LED: `Col 11.6`)* `-> above Row H -> 08H` [Back `08M`].
   - **CRITICAL — TRIM `07H`, `08H`, `09H` BACK POSTS DEAD-FLUSH (`< 0.8 mm`) NOW!** The pushed-out Top 23 mm CR2032 holder rim in Step 20 reaches `+6.57 mm` (overlapping the upper edge of Row H pads); flush joints ensure the holder and Kapton sit completely flat.
   - **Solder `~6 cm` Battery Pigtails NOW (with Kapton strain-relief, exiting LEFT edge / Col 14 in Back View):** **White *(4-col: Red)*** `-> 07T` (`BATT+`) and **Black *(4-col: Blue)*** `-> 10T` (`BATT-`).

---

## Phase 4 — Mandatory Multimeter Safety Checks & MCU Insertion (Steps 17–18)

Run all 4 checks on `DT9205A` with the **DIP-8 socket still empty**:

1. **Zero VCC-to-GND Short (Probe Polarity Matters!):** Continuity/Diode mode — **RED probe on `02N` (Back `02G`, VCC)** and **BLACK probe on `10T` (Back `10A`, GND)**. After a `< 0.5 s` cap-charging chirp, meter must stay **SILENT** (reversing probes forward-biases WS2812 ESD diodes!).
2. **Switch Isolation:** Probes on `07T` (Back `07A`) and `02Q` (Back `02D`). **OPEN (silent)** with `PWR` left (`OFF`); **BEEPS** with `PWR` right (`ON`).
3. **Diode Polarity:** Diode mode — RED on `02Q` (Back `02D`), BLACK on `02N` (Back `02G`) reads **`500–700` (mV)**; reversed reads `1` / `OL`.
4. **Safe Empty-Socket Power Test (Probe EXPOSED FRONT Dots — NEVER Jam Probes Into Socket Leaves!):**
   - Set **`PWR OFF` FIRST** (testing OFF after ON shows residual `0.8–1.8 V` while `470 uF` discharges!).
   - Connect **Arduino Uno R3 `5V`** to `07T` pigtail and **`GND`** to `10T` pigtail *(safer than fresh `6.5 V` CR2032s, which read `5.65–5.79 V` on an empty socket!)*.
   - Probe **exposed Front solder dots `06L` (Pin 8 VCC) & `09I` (Pin 4 GND)** on `20 V DC`: must read **`0.00 V` when `OFF`** and **`~4.2–4.4 V` when `ON`**.

Disconnect power, set `PWR OFF`, flash the `ATtiny85-20U` on your breadboard (`8 MHz internal`, **`B.O.D. Enabled (2.7V)`**, `Burn Bootloader` once, **`NEO_RGB`** verified), align the chip's **circular Pin 1 dot to `06I` (Back print `06L`, TOP-RIGHT corner in Back View matching socket notch on `Col 06` side)**, and press evenly into `06I–09L`. Perform a quick **Arduino Uno `5 V` live bench smoke test** (all LEDs pulse Hot Neon Pink + both `MODE` & `COLOR` buttons work!) before Phase 5 taping.

---

## Phase 5 — Fold `470 uF`, IPA Cleanup, Trimmed Kapton, Holders & Acrylic Armor (Steps 19–21)

1. **Step 19 — Fold `470 uF` UP, IPA Scrub & Trimmed Split Kapton:**
   - Gently fold the `470 uF 10 V` black cylinder **90 deg flat UPWARD along `Col 14` (`Rows O -> K` / Back `F -> J`)** — NEVER downward over `14R–14T`.
   - Scrub all rosin and `AD-223` flux clean with `90–99%` IPA + cotton swabs; let dry completely.
   - Apply **2 overlapping layers of 20 mm Kapton tape** + thin rigid plastic shield (`0.3 mm` clear blister for `M2 x 16 mm`, or gift card for `M2 x 20 mm`) over **Top Zone (`Cols 01–14`, `Rows A–H`)** and **trimmed Bottom Zone (`Cols 03–13`, `~25 mm` wide, `Rows M–T`, fitting between `1N4007` and `470 uF`)**, leaving the **center DIP-8 bay (`Rows I–L`) completely open** and both pigtails emerging left with Kapton strain-relief.
2. **Step 20 — Prep & Mount `23 x 8.0 mm` CR2032 Holders, Series Wiring & Live Coin-Cell Test:**
   - Confirm holder polarity with one `ECR2032` + `DT9205A` (`+3.2–3.3 V`), then **remove cells before soldering**.
   - **Bend both bottom metal pins 90 deg flat radially OUTWARD past the circular rim ONCE ONLY** (so the `~0.8–1.0 mm` soldered joints sit outside the center adhesive pad and never lift the holder off thin `0.3 mm` tape!).
   - Solder in Kapton-padded `TE-801` (`< 2 s`/pin with `AD-223`): **Green** (`Top +` `-> Bot -`, right edge), **White/Red pigtail (`07T`)** `-> Bot +` (left edge), **Black/Blue pigtail (`10T`)** `-> Top -` (left edge, routed cleanly inside `470 uF`, not over it!).
   - **MANDATORY FULL-UNDERSIDE KAPTON:** Cover the **entire bottom face** of each holder with 20 mm Kapton (insulating both bent pins AND the two flush `-` metal clinch dots!).
   - Stick double-sided tape (`0.3 mm` thin tape for `M2 x 16 mm`, or `0.8–1.0 mm` foam for `M2 x 20 mm`) and **push both holders `~0.5 mm` to the Top & Bottom PCB edges** (`~13.0 mm` open center bay!): **Top Holder `+` tab pointing RIGHT in Back view**; **Bottom Holder `+` tab pointing LEFT in Back view** (safely below `14P`).
   - Snap in `2x Energizer ECR2032` (`+` facing out), flip to Front, and slide **`PWR ON`**!
3. **Step 21 — Optional Acrylic Back Armor (`3x M2` screws + `9x M2` nuts):**
   - Mount onto the **3 non-keyring corners** (Front Top-Right, Bottom-Left, Bottom-Right — leaving Front Top-Left open for the keyring) using a `PH0/PH1` screwdriver.
   - Verify **stack height**: max rear gap on `M2 x 16 mm` is `10.80 mm` (fits thin `0.3 mm` plastic + `0.3 mm` tape stack `~9.8–10.0 mm`; standard gift-card + foam stack `~10.9–11.1 mm` requires **`M2 x 20 mm`** — omitting Nut 1 saves `0.00 mm`!). Confirm Nut 1 clears dead-flat `01T`/`14T` solder fillets.

---

## Troubleshooting

| Symptom | Root Cause & Fix |
| --- | --- |
| All LEDs stay dark | (1) New `ATtiny85` still running at `1 MHz` — pull chip from open rear socket, set `8 MHz (internal)` + `B.O.D. 2.7V`, run **Burn Bootloader**, and re-upload.<br>(2) Chip inserted backwards (Pin 1 dot must be at `06I` / Back `06L`, TOP-RIGHT in Back view).<br>(3) `1N4007` reversed (silver band must be UP at `02N` / Back `02G`). |
| Pink renders green or cyan | Different LED batch expects `NEO_GRB` instead of `NEO_RGB` (or vice versa). Pull chip from open rear socket, toggle color order in Simulator Sketch tab, reflash, re-insert. |
| `MODE` or `COLOR` stuck / unresponsive | Button rotated 90 deg (permanently shorting `SIG` to `GND`), missing `07H`/`08H` Front bridge, or `07H` (`PB3`) / `08H` (`PB4`) swapped. |
| Chain stops after LED `k` | Open `DOUT -> DIN` wire between LED `k` and `k+1`, or reversed `VDD`/`GND` on LED `k+1`. |
