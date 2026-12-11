# Bill of Materials & Hardware Allocation Ledger

## 1. Keychain Build BOM (Rev 1.1 — 12-LED Default & 10-LED Variant)

| Designator | Component | Exact Specification / Package | Board Coordinates | Qty (12-LED) | Qty (10-LED) |
| --- | --- | --- | --- | :---: | :---: |
| `D0–D11` | Addressable RGB LED | `WS2812D-F5` / `PL9823`-class 5 mm diffused (milky) 4-pin through-hole, 5 V (`NEO_RGB` verified on this kit) | Heart perimeter (`+3.0 mm` standoff) | 12 | 10 |
| `U1` | Microcontroller | `ATtiny85-20U` / `ATtiny85-20PU`, DIP-8 bare IC | Rear socket `06I–09L` (Pin 1 dot at `06I`) | 1 | 1 |
| `J1` | IC Socket | 8-pin DIP IC socket (4+4), 2.54 mm pitch (`10.16 x 10.16 mm` body) | Rear `06I–09L` (notch RIGHT toward `Col 06`) + 5 Front breakout bridges | 1 | 1 |
| `R1` | Data Line Resistor | `330 Ohm`, 1/4 W (0.25 W), blue 5-band metal-film (`Org-Org-Blk-Blk-Brn`) | Rear `10I` (OUT) / `10L` (IN, Front bridge `10L<->09L`) | 1 | 1 |
| `D_PWR` | Voltage-Drop Diode | `1N4007` general-purpose silicon diode, 1 A, DO-41 | Rear `02N` (Silver Cathode UP) / `02Q` (Anode DOWN) | 1 | 1 |
| `C_BULK` | Bulk Electrolytic Cap | `470 uF`, 10 V, compact `6 x 11 mm` radial (keep upright w/ `~2.5 mm` slack until Step 19, then fold 90 deg flat UPWARD) | Rear `14O` (`+`) / `14P` (`-`) | 1 | 1 |
| `C_DEC` | Decoupling Ceramic Cap | `100 nF` (`0.1 uF`, marked `104`), 50 V, radial ceramic disc (**standing upright**, do NOT bend flat) | Rear `05J` (GND) / `05L` (VCC, Front bridge `05L<->06L`) | 1 | 1 |
| `SW_PWR` | Power Slide Switch | `SS12D00G3` 3-pin ON-OFF SPDT, 2.54 mm pitch (`0.5 A` / `50 V` DC) | Front `06S–08S` (`06S` OFF, `07S` COM, `08S` ON) | 1 | 1 |
| `SW_MODE` | Mode Tactile Switch | `6 x 6 x 5.5 mm`, 4-pin through-hole (`6.5 x 4.5 mm` natural leg pitch) | Front `01R–04T` (`7.62 x 5.08 mm` natural fit) | 1 | 1 |
| `SW_COLOR` | Color Tactile Switch | `6 x 6 x 5.5 mm`, 4-pin through-hole (`6.5 x 4.5 mm` natural leg pitch) | Front `11R–14T` (`7.62 x 5.08 mm` natural fit) | 1 | 1 |
| `BH1–BH2` | Battery Holders | Flat PCB-mount `CR2032` coin-cell holder (`23.0 mm OD x 8.0 mm` tall, `25.0 mm` w/ `+` tab) | Rear pushed `~0.5 mm` to Top & Bottom PCB edges (`~13.0 mm` center bay) | 2 | 2 |
| `BT1–BT2` | Coin Batteries | `Energizer ECR2032` 3 V primary lithium (235–240 mAh; backup: Panasonic `CR2032`) | Wired in series (`07T` `BATT+`, `10T` `BATT-`) | 2 | 2 |
| `PCB1` | Perfboard Substrate | `4 x 6 cm` double-sided FR-4 (`PY-4cm*6cm 2.54MM 22402A-18`), `14 x 20` holes, 2.54 mm pitch | Full board | 1 | 1 |
| `W_RED` | Regulated VCC Wire (`5.3 V`) | `30 AWG` `B-30-1000` PVC insulated wrapping wire (`0.55 mm` OD), **Red** | Rear inner VCC ring (after `1N4007` cathode `02N`) | ~0.5 m | ~0.45 m |
| `W_BLK` | Ground Bus Wire (`0 V GND`) | `30 AWG` `B-30-1000` PVC insulated wrapping wire, **Black** *(4-col kit: Blue)* | Rear outer GND ring + `Top Holder (-) -> 10T` + `09H -> 05J` | ~0.6 m | ~0.55 m |
| `W_YLW` | Data Chain Wire | `30 AWG` `B-30-1000` PVC insulated wrapping wire, **Yellow** | Rear `10I -> 08P -> LED 0..11` (`09L<->10L` bridged on Front) | ~0.4 m | ~0.35 m |
| `W_WHT` | Pre-Diode `6 V` Power Wire | `30 AWG` `B-30-1000` PVC insulated wrapping wire, **White** *(4-col kit: Red)* | `Bot Holder (+) -> 07T -> 07S` & `08S -> 02Q` | ~0.15 m | ~0.15 m |
| `W_PUR` | `MODE` Button Signal Wire | `30 AWG` `B-30-1000` PVC insulated wrapping wire, **Purple** *(4-col kit: Green)* | Rear `04R -> 07H` breakout (`Front <-> 07I PB3`) | ~0.08 m | ~0.08 m |
| `W_BLU` | `COLOR` Button Signal Wire | `30 AWG` `B-30-1000` PVC insulated wrapping wire, **Blue** *(4-col kit: Green)* | Rear `11R -> 08H` breakout (`Front <-> 08I PB4`) | ~0.08 m | ~0.08 m |
| `W_GRN` | CR2032 Series Link Wire | `30 AWG` `B-30-1000` PVC insulated wrapping wire, **Green** | Rear `Top Holder (+) -> Bot Holder (-)` | ~0.06 m | ~0.06 m |
| `INS1` | Pocket Insulation | Kapton polyimide tape, 20 mm width + thin plastic shield (`0.3 mm` blister or gift card) | Top (`A–H`), trimmed Bottom (`Cols 03–13`, `M–T`), + full holder undersides | ~0.25 m | ~0.25 m |
| `MECH1` | Optional Back Armor | `4 x 6 cm x 2 mm` clear acrylic plate + `3x M2` screws + `9x M2` ISO 4032 hex nuts | 3 non-keyring corners (leave Front Top-Left open!) | 1 set | 1 set |

---

## 2. Purchased Hardware Stock & Allocation Ledger

Tracks total build-component units owned against the units allocated to one 12-LED keychain build (`Owned = Allocated + Spare`).

| Component | Owned | Allocated (12-LED) | Spare / Reserve | Unit | Unit Cost (EGP) | Source |
| --- | :---: | :---: | :---: | :---: | :---: | --- |
| `WS2812` RGB Diffused 5 mm LED | 18 | 12 | 6 | pcs | 10.00 | Makers Electronics |
| `ATtiny85-20U` DIP-8 MCU | 2 | 1 | 1 | pcs | 170.00 | Micro Ohm Electronics |
| `8-Pin DIP` IC Socket (4+4) | 3 | 1 | 2 | pcs | 0.75 | Makers Electronics |
| `330 Ohm` 1/4 W Axial Resistor (Blue 5-Band) | 50 | 1 | 49 | pcs | 0.15 | Micro Ohm Electronics |
| `1N4007` DO-41 Diode | 5 | 1 | 4 | pcs | 0.50 | Makers Electronics |
| `470 uF` 10 V `6 x 11 mm` Electrolytic Cap | 5 | 1 | 4 | pcs | 1.00 | Makers Electronics |
| `100 nF` 50 V Ceramic Disc Cap (`104`) | 5 | 1 | 4 | pcs | 0.50 | Makers Electronics |
| `10 uF` 50 V Electrolytic Cap *(ISP programmer RESET bypass)* | 10 | 1 | 9 | pcs | 1.00 | Micro Ohm Electronics |
| `SPDT` 3-Pin Slide Switch (`SS12D00G3`) | 5 | 1 | 4 | pcs | 2.50 | Makers Electronics |
| `6 x 6 x 5.5 mm` 4-Pin Tactile Push Button | 10 | 2 | 8 | pcs | 1.00 | Makers Electronics |
| `CR2032` PCB Battery Holder (`23 x 8.0 mm`) | 3 | 2 | 1 | pcs | 5.00 | Makers Electronics |
| Energizer `ECR2032` 3 V Lithium Battery | 2 | 2 | 0 | pcs | 60.00 | Local Retail |
| Panasonic `CR2032` 3 V Lithium Battery (Reserve) | 4 | 0 | 4 | pcs | 15.00 | Micro Ohm Electronics |
| `M2 x 16 mm` Machine Screw | 4 | 3 | 1 | pcs | 1.50 | Micro Ohm Electronics |
| `M2` Hex Nut (`ISO 4032`: `4.0 mm` AF, `1.6 mm` thick) | 24 | 9 | 15 | pcs | 0.25 | Micro Ohm Electronics |
| `4 x 6 cm` Double-Sided FR-4 Perfboard | 3 | 1 | 2 | pcs | 20.00 | Pre-owned |
| `30 AWG` `B-30-1000` PVC Wrapping Wire — Red | 10 | 0.5 | 9.5 | m | 2.00 | Micro Ohm Electronics |
| `30 AWG` `B-30-1000` PVC Wrapping Wire — Blue | 10 | 0.6 | 9.4 | m | 2.00 | Makers Electronics |
| `30 AWG` `B-30-1000` PVC Wrapping Wire — Yellow | 10 | 0.4 | 9.6 | m | 2.00 | Micro Ohm Electronics |
| `30 AWG` `B-30-1000` PVC Wrapping Wire — Green | 10 | 0.3 | 9.7 | m | 2.00 | Makers Electronics |
| Kapton Tape `20 mm x 30 m` | 30 | 0.25 | 29.75 | m | 4.50 | Makers Electronics |
| `60/40` Rosin-Core Solder Wire `0.8 mm` (`100 g`) | 100 | 3 | 97 | g | 1.95 | Makers Electronics |
| `MECHANIC AD-223` Flux Paste (`10 ml` syringe) | 10 | 0.5 | 9.5 | ml | 15.00 | Micro Ohm Electronics |
| `Goot CP-2515` Desoldering Wick (`2.5 mm`, `1.5 m`) | 1.5 | 0.1 | 1.4 | m | 90.00 | Micro Ohm Electronics |

*Note on 4-color vs 7-color `30 AWG` wire spools:* Section 1 shows the 7-color zero-confusion scheme rendered in the simulator. If building from the 4 spools in Section 2 (`Red`, `Blue`, `Yellow`, `Green`), map consistently: **Red** = `VCC 5.3 V` + `Pre-Diode 6 V` + `BATT+`, **Blue** = `GND 0 V` + `BATT-`, **Yellow** = `DATA`, **Green** = `MODE` + `COLOR` + `CR2032 Series Link` (never use Blue for COLOR in a 4-color build!). Note that `B-30-1000` uses `80–105 C` PVC insulation (not high-temp Kynar), so keep solder joints `< 1.5 s`.

*Note on `M2` acrylic backplate stack height (`8.0 mm` holders):* Each of the three non-keyring corners (**Front Top-Right, Bottom-Left, Bottom-Right — leaving Front Top-Left open for the keyring**) uses one `M2` screw and `3x M2` hex nuts. Max rear gap on `M2 x 16 mm` is `16.0 - 1.6 (PCB) - 2.0 (acrylic) - 1.6 (Nut 3) = 10.80 mm`.
- **Thin Stack (fits owned `M2 x 16 mm`):** `~1.2 mm` wires/Kapton + `0.3 mm` thin blister plastic + `0.3 mm` thin double-sided tape + `8.0 mm` holder (with holder pins bent radially outward past the circular rim!) = `~9.8–10.0 mm`.
- **Standard Stack (gift card + `0.8–1.0 mm` foam tape = `~10.9–11.1 mm`):** Exceeds `10.80 mm` — upgrade to **`M2 x 20 mm`** screws. *(Note: omitting Nut 1 saves `0.00 mm` because Nut 1 sits inside the standoff gap between the PCB back and Nut 2; do NOT use `12 mm x 3 mm` nylon standoffs as their 3 mm bore does not fit 2.2 mm holes.)*

---

## 3. Bench Tools, Programming & Consumables

| Equipment / Consumable | Specification | Qty | Purpose | Source |
| --- | --- | :---: | --- | --- |
| Soldering Iron | `RELIFE 936` 90 W digital temperature-controlled (900M tips) | 1 | Soldering at `320–335 C` for `60/40` leaded solder | Makers Electronics |
| Iron Stand | `128 x 85 x 110 mm` weighted stand | 1 | Safe iron holster | Makers Electronics |
| Tip Sponges | `55 x 55 mm` and `35 x 50 mm` cellulose sponges | 2 | Damp tip cleaning during assembly | Micro Ohm Electronics |
| Desoldering Pump | `Pro'sKit DP-366D` spring vacuum sucker (`35 cm-Hg`) | 1 | Clearing accidental hole bridges | Makers Electronics |
| Helping Hand | `TE-801` `3.5X / 12X` LED magnifier (`3x AAA`) + PCB clamps | 1 | Holding perfboard (pad jaws w/ Kapton) & inspecting joints | Micro Ohm Electronics |
| Wire Stripper | `TU-065A` precision spring-return stripper | 1 | Light-touch stripping of `30 AWG` PVC wire | Micro Ohm Electronics |
| Bend-Nose Pliers | `TNI-U TU-506` 5-inch bent-nose pliers | 1 | Splaying LED 4 inline leads to `2 x 2` & bending passive leads | Micro Ohm Electronics |
| Flush Wire Cutters | `Model 170` diagonal flush electronics nippers | 1 | Trimming component leads & `07H/08H/09H`/`01T`/`14T` dead flat | Pre-owned |
| Curved Tweezers | `Sunshine ST-14S` ESD stainless curved *(conductive!)* | 1 | Positioning `30 AWG` wires and passives (power OFF!) | Micro Ohm Electronics |
| Digital Multimeter | `DT9205A` (continuity buzzer, diode mV test, 20 V DC, 2 kOhm) | 1 | Short checks, switch isolation, diode & rail voltage tests | Micro Ohm Electronics |
| Screwdriver | `PH0 / PH1` Phillips screwdriver | 1 | Installing optional `M2` acrylic backplate screws | Pre-owned |
| ISP Programmer | `Arduino Uno R3` + `USB-A to USB-B` cable | 1 | `ArduinoISP` flashing + safe `5.0 V` Step 17/18 bench test | Pre-owned |
| Breadboard & Jumpers | `400-point` breadboard + M-M jumper wires (`x40`) | 1 set | LED pinout/color-order verification + ATtiny85 flashing | Pre-owned |
| Local Consumables | `90–99%` IPA, cotton swabs, safety glasses, masking tape, thin/foam double-sided tape, `0.3 mm` clear plastic or gift card, split ring, `9 V` meter battery, `3x AAA` batteries, spare practice perfboard (`3x7` / `2x8` / `4x6 cm`), optional `4 x 6 cm x 2 mm` acrylic | 1 lot | Flux cleanup, eye protection, mounting, practice, keyring | Local pharmacy / hardware / laser shop |
