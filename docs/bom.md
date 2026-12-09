# Bill of Materials & Hardware Allocation Ledger

## 1. Keychain Build BOM (Rev 1.0 — 12-LED Default & 10-LED Variant)

| Designator | Component | Exact Specification / Package | Board Coordinates | Qty (12-LED) | Qty (10-LED) |
| --- | --- | --- | --- | :---: | :---: |
| `D0–D11` | Addressable RGB LED | `WS2812D-F5` 5 mm diffused (milky) 4-pin through-hole, 5 V | Heart perimeter (`+3 mm` standoff) | 12 | 10 |
| `U1` | Microcontroller | `ATtiny85-20U` / `ATtiny85-20PU`, DIP-8 bare IC | Rear socket `06I–09L` | 1 | 1 |
| `J1` | IC Socket | 8-pin DIP IC socket (4+4), 2.54 mm pitch | Rear `06I–09L` (notch toward `Col 06`) | 1 | 1 |
| `R1` | Data Line Resistor | `330 Ohm`, 1/4 W (0.25 W), axial through-hole | Rear `10I–10L` | 1 | 1 |
| `D_PWR` | Voltage-Drop Diode | `1N4007` general-purpose silicon diode, 1 A, DO-41 | Rear `02N` (K) / `02Q` (A) | 1 | 1 |
| `C_BULK` | Bulk Electrolytic Cap | `470 uF`, 10 V, compact `6 x 11 mm` radial (bent 90 deg flat UPWARD) | Rear `14O` (`+`) / `14P` (`-`) | 1 | 1 |
| `C_DEC` | Decoupling Ceramic Cap | `100 nF` (`0.1 uF`, marked `104`), 50 V, radial ceramic disc | Rear `05J` (GND) / `05L` (VCC) | 1 | 1 |
| `SW_PWR` | Power Slide Switch | 3-pin ON-OFF SPDT, 2.54 mm pitch | Front `06S–08S` | 1 | 1 |
| `SW_MODE` | Mode Tactile Switch | `6 x 6 x 5.5 mm`, 4-pin through-hole | Front `01R–03T` | 1 | 1 |
| `SW_COLOR` | Color Tactile Switch | `6 x 6 x 5.5 mm`, 4-pin through-hole | Front `12R–14T` | 1 | 1 |
| `BH1–BH2` | Battery Holders | Flat PCB-mount `CR2032` coin-cell holder | Rear `Rows A–H` and `Rows M–T` | 2 | 2 |
| `BT1–BT2` | Coin Batteries | `Energizer ECR2032` 3 V primary lithium (235 mAh; backup: Panasonic `CR2032`) | Wired in series (`07T` `+`, `10T` `-`) | 2 | 2 |
| `PCB1` | Perfboard Substrate | `4 x 6 cm` double-sided FR-4, `14 x 20` holes, 2.54 mm pitch | Full board | 1 | 1 |
| `W_RED` | Regulated VCC Wire (`5.3 V`) | `30 AWG` insulated wrapping wire, **Red** | Rear inner VCC ring (after `1N4007` cathode `02N`) | ~0.5 m | ~0.45 m |
| `W_BLK` | Ground Bus Wire (`0 V GND`) | `30 AWG` insulated wrapping wire, **Black** | Rear outer GND ring + `Top Holder (-) -> 10T` | ~0.6 m | ~0.55 m |
| `W_YLW` | Data Chain Wire | `30 AWG` insulated wrapping wire, **Yellow** | Rear `09L->10L->10I->08P->...` | ~0.4 m | ~0.35 m |
| `W_WHT` | Pre-Diode `6 V` Power Wire | `30 AWG` insulated wrapping wire, **White** | `Bot Holder (+) -> 07T -> 07S` & `08S -> 02Q` | ~0.15 m | ~0.15 m |
| `W_PUR` | `MODE` Button Signal Wire | `30 AWG` insulated wrapping wire, **Purple** | Rear `03R -> 07I` (`ATtiny85 PB3`) | ~0.08 m | ~0.08 m |
| `W_BLU` | `COLOR` Button Signal Wire | `30 AWG` insulated wrapping wire, **Blue** | Rear `12R -> 08I` (`ATtiny85 PB4`) | ~0.08 m | ~0.08 m |
| `W_GRN` | CR2032 Series Link Wire | `30 AWG` insulated wrapping wire, **Green** | Rear `Top Holder (+) -> Bot Holder (-)` | ~0.06 m | ~0.06 m |
| `INS1` | Pocket Insulation | Kapton polyimide tape, 20 mm width | Rear `Rows A–H` and `Rows M–T` | ~0.2 m | ~0.2 m |
| `MECH1` | Optional Back Armor | `4 x 6 cm x 2 mm` clear acrylic plate + `3x M2 x 16 mm` screws + `9x M2` nuts | 3 non-keyring corner holes | 1 set | 1 set |

---

## 2. Purchased Hardware Stock & Allocation Ledger

Tracks total units purchased across orders against the units allocated to one 12-LED keychain build.

| Component | Owned | Allocated (12-LED) | Spare / Reserve | Unit | Unit Cost (EGP) | Source |
| --- | :---: | :---: | :---: | :---: | :---: | --- |
| `WS2812` RGB Diffused 5 mm LED | 18 | 12 | 6 | pcs | 10.00 | Makers Electronics |
| `ATtiny85-20U` DIP-8 MCU | 2 | 1 | 1 | pcs | 170.00 | Micro Ohm Electronics |
| `8-Pin DIP` IC Socket (4+4) | 3 | 1 | 2 | pcs | 0.75 | Makers Electronics |
| `330 Ohm` 1/4 W Axial Resistor | 50 | 1 | 49 | pcs | 0.15 | Micro Ohm Electronics |
| `1N4007` DO-41 Diode | 5 | 1 | 4 | pcs | 0.50 | Makers Electronics |
| `470 uF` 10 V `6 x 11 mm` Electrolytic Cap | 5 | 1 | 4 | pcs | 1.00 | Makers Electronics |
| `100 nF` 50 V Ceramic Disc Cap | 5 | 1 | 4 | pcs | 0.50 | Makers Electronics |
| `10 uF` 50 V Electrolytic Cap *(ISP programmer RESET bypass)* | 10 | 1 | 9 | pcs | 1.00 | Micro Ohm Electronics |
| `SPDT` 3-Pin Slide Switch | 5 | 1 | 4 | pcs | 2.50 | Makers Electronics |
| `6 x 6 x 5.5 mm` 4-Pin Tactile Push Button | 10 | 2 | 8 | pcs | 1.00 | Makers Electronics |
| `CR2032` PCB Battery Holder | 3 | 2 | 1 | pcs | 5.00 | Makers Electronics |
| Energizer `ECR2032` 3 V Lithium Battery | 2 | 2 | 0 | pcs | 60.00 | Local Retail |
| Panasonic `CR2032` 3 V Lithium Battery (Reserve) | 4 | 0 | 4 | pcs | 15.00 | Micro Ohm Electronics |
| `M2 x 16 mm` Machine Screw | 4 | 3 | 1 | pcs | 1.50 | Micro Ohm Electronics |
| `M2` Hex Nut | 24 | 9 | 15 | pcs | 0.25 | Micro Ohm Electronics |
| `4 x 6 cm` Double-Sided FR-4 Perfboard | 3 | 1 | 2 | pcs | 20.00 | Pre-owned |
| `30 AWG` Wrapping Wire — Red | 10 | 0.5 | 9.5 | m | 2.00 | Micro Ohm Electronics |
| `30 AWG` Wrapping Wire — Blue | 10 | 0.6 | 9.4 | m | 2.00 | Makers Electronics |
| `30 AWG` Wrapping Wire — Yellow | 10 | 0.4 | 9.6 | m | 2.00 | Micro Ohm Electronics |
| `30 AWG` Wrapping Wire — Green | 10 | 0.3 | 9.7 | m | 2.00 | Makers Electronics |
| Kapton Tape `20 mm x 30 m` | 30 | 0.2 | 29.8 | m | 4.50 | Makers Electronics |
| `60/40` Rosin-Core Solder Wire `0.8 mm` (`100 g`) | 100 | 3 | 97 | g | 1.95 | Makers Electronics |
| `MECHANIC AD-223` Flux Paste (`10 ml` syringe) | 10 | 0.5 | 9.5 | ml | 15.00 | Micro Ohm Electronics |
| `Goot CP-2515` Desoldering Wick (`2.5 mm`) | 1.5 | 0.1 | 1.4 | m | 90.00 | Micro Ohm Electronics |

*Note on 4-color vs 7-color `30 AWG` wire spools:* Section 1 shows the optional 7-color zero-confusion scheme. If building from the 4 spools in Section 2 (`Red`, `Blue`, `Yellow`, `Green`), simply map: **Red** = `VCC 5.3 V` + `Pre-Diode 6 V`, **Blue** = `GND 0 V`, **Yellow** = `DATA`, **Green** = `MODE` + `COLOR` + `CR2032 Series Link`.

*Note on `M2` acrylic backplate spacer workaround:* Each of the three non-keyring corners (**Top-Right, Bottom-Left, Bottom-Right on Front — leaving Top-Left open for the keyring**) uses one `M2` screw and `M2` nuts. Because closed-wall PCB-mount CR2032 holders are ~7.6 mm tall, dry-fit stack height before cutting/locking (`M2 x 16 mm` may require omitting Nut 1 or upgrading to `M2 x 20 mm`).

---

## 3. Bench Tools, Programming & Consumables

| Equipment / Consumable | Specification | Qty | Purpose | Source |
| --- | --- | :---: | --- | --- |
| Soldering Iron | `RELIFE 936` 90 W digital temperature-controlled | 1 | Soldering at 315–330 C | Makers Electronics |
| Iron Stand | `128 x 85 x 110 mm` weighted stand | 1 | Safe iron holster | Makers Electronics |
| Tip Sponges | `55 x 55 mm` and `35 x 50 mm` cellulose sponges | 2 | Wet tip cleaning during assembly | Micro Ohm Electronics |
| Desoldering Pump | `Pro'sKit DP-366D` spring vacuum sucker | 1 | Clearing accidental hole bridges | Makers Electronics |
| Helping Hand | `TE-801` LED magnifier + PCB clamps + iron holder | 1 | Holding perfboard steady and inspecting joints | Micro Ohm Electronics |
| Wire Stripper | `TU-065A` precision spring-return stripper | 1 | Stripping 30 AWG wire cleanly | Micro Ohm Electronics |
| Bend-Nose Pliers | `TNI-U TU-506` 5-inch bent-nose pliers | 1 | Splaying WS2812 4 inline leads to `2 x 2` spacing | Micro Ohm Electronics |
| Flush Wire Cutters | Diagonal flush electronics nippers | 1 | Trimming component leads flush on front & back | Pre-owned |
| Curved Tweezers | `Sunshine ST-14S` ESD stainless curved | 1 | Positioning 30 AWG wires and passives | Micro Ohm Electronics |
| Digital Multimeter | `DT9205A` (continuity buzzer, diode test, DC V) | 1 | Short checks, switch isolation, rail voltage test | Micro Ohm Electronics |
| ISP Programmer | `Arduino Uno R3` + `USB-A to USB-B` cable | 1 | `ArduinoISP` flashing + 5 V breadboard smoke test | Pre-owned |
| Breadboard & Jumpers | `400-point` breadboard + M-M jumper wires (`x40`) | 1 set | LED pinout/color-order test + ATtiny85 flashing | Pre-owned |
| Local Consumables | `90–99%` IPA, cotton swabs, safety glasses, masking tape, double-sided foam tape, split ring, `9 V` meter battery, optional `4 x 6 cm x 2 mm` acrylic | 1 lot | Flux cleanup, eye protection, mounting, keyring | Local pharmacy / hardware / laser shop |
