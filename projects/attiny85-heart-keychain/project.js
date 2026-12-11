// AUTO-GENERATED FROM project.json BY tools/sync_projects.py — DO NOT EDIT BY HAND
(function (HWLab) {
  'use strict';
  HWLab.registerProject({
  "schemaVersion": 1,
  "id": "attiny85-heart-keychain",
  "meta": {
    "title": "Heart Keychain Perfboard Simulator",
    "switcherLabel": "Heart Keychain (ATtiny85 · 14×20)",
    "subtitle": "Front: Only Heart LEDs + MODE / PWR / COLOR · Back: Accessible DIP-8 Socket + Passives + 2× CR2032",
    "badge": "Clean-Front · Back Socket · 3 Controls",
    "accent": "#ec4899",
    "evidenceLevel": "HOST_TESTED",
    "difficulty": "Beginner",
    "defaultAmbientLight": 0.3,
    "wireBarTitle": "30 AWG Insulated Back-Side Wires & Clearance",
    "indexToggleLabel": "Show LED Indices",
    "wireLegend3d": "30AWG: Red=VCC · Black=GND · Yellow=DATA · White=6V · Purple=MODE · Blue=COLOR · Green=Series",
    "stageHintHtml": "Click <strong class=\"text-purple-300\">MODE (01R–04T)</strong> · <strong class=\"text-emerald-300\">PWR (06S–08S)</strong> · <strong class=\"text-pink-300\">COLOR (11R–14T)</strong>",
    "inspectorIntroHtml": "The <strong class=\"text-white\">Front</strong> stays 100% clean with only the heart LEDs and 3 symmetric controls (<strong class=\"text-purple-300\">MODE</strong>, <strong class=\"text-emerald-300\">PWR</strong>, <strong class=\"text-pink-300\">COLOR</strong>). Switch to <strong class=\"text-white\">Back (Mirrored)</strong> to inspect the accessible <strong class=\"text-white\">8-pin DIP socket</strong> sitting right between the two CR2032 holders!",
    "inspectorCards": [
      {
        "title": "Easy Reprogramming Anytime",
        "titleClass": "text-emerald-400",
        "bodyHtml": "The 8-pin DIP socket (<span class=\"font-mono text-slate-200\">06I–09L</span>) sits in the open ~13.0 mm bay between Top &amp; Bottom CR2032 holders — pop the ATtiny85 out to reflash anytime without desoldering."
      },
      {
        "title": "DRC Verified · 0 Pad Hazards",
        "titleClass": "text-pink-400",
        "bodyHtml": "Zero shared holes, zero socket-plastic soldering (5 flush Front breakout bridges), and zero back-body overlap across all 12/10 LEDs, 3 front controls, DIP-8 socket, 0.1µF, 330Ω, 1N4007, and 470µF."
      }
    ],
    "clearanceBannerHtml": "<div class=\"font-bold text-emerald-300 mb-1\">Zero-Collision Mechanical Clearance &amp; Uniform ~3 mm Leg-Splay Standoff</div><p class=\"text-[11px] text-slate-300 leading-relaxed\">Every LED sits <span class=\"font-mono text-white\">≥7.18 mm</span> center-to-center (leaving <span class=\"font-mono text-emerald-300\">≥+1.38 mm</span> air gap). Slip a uniform <strong class=\"text-sky-300\">~3 mm cardboard strip spacer</strong> under every LED before soldering.</p>"
  },
  "board": {
    "cols": 14,
    "rows": 20,
    "pitchMm": 2.54,
    "widthMm": 40,
    "heightMm": 60,
    "thicknessMm": 1.6,
    "padOdMm": 1.7,
    "padIdMm": 1,
    "maskColor": "#08522d",
    "silkscreen": {
      "style": "py-alpha-num",
      "frontRowLabels": [
        "A",
        "B",
        "C",
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L",
        "M",
        "N",
        "O",
        "P",
        "Q",
        "R",
        "S",
        "T"
      ],
      "backRowLabels": [
        "T",
        "S",
        "R",
        "Q",
        "P",
        "O",
        "N",
        "M",
        "L",
        "K",
        "J",
        "I",
        "H",
        "G",
        "F",
        "E",
        "D",
        "C",
        "B",
        "A"
      ],
      "colLabels": [
        "01",
        "02",
        "03",
        "04",
        "05",
        "06",
        "07",
        "08",
        "09",
        "10",
        "11",
        "12",
        "13",
        "14"
      ],
      "backColQuirks": {
        "6": "90"
      },
      "backFactoryText": "PY-4cm*6cm  2.54MM  22402A-18  dx",
      "ovalEdgePads": true,
      "hasRefColumnOnBack": true
    },
    "mountingHoles": [
      {
        "id": "MH_TL",
        "corner": "TL",
        "offsetMm": 2.5,
        "drillMm": 2.2,
        "odMm": 3.4
      },
      {
        "id": "MH_TR",
        "corner": "TR",
        "offsetMm": 2.5,
        "drillMm": 2.2,
        "odMm": 3.4
      },
      {
        "id": "MH_BL",
        "corner": "BL",
        "offsetMm": 2.5,
        "drillMm": 2.2,
        "odMm": 3.4
      },
      {
        "id": "MH_BR",
        "corner": "BR",
        "offsetMm": 2.5,
        "drillMm": 2.2,
        "odMm": 3.4
      }
    ],
    "keychainRing": {
      "label": "Keyring Split Ring (Top-Left Hole)"
    }
  },
  "variants": [
    {
      "id": "12led",
      "label": "12 LEDs (Max Safe · 2× CR2032)",
      "default": true
    },
    {
      "id": "10led",
      "label": "10 LEDs (Beginner Eco)",
      "default": false
    }
  ],
  "nets": [
    {
      "id": "vcc",
      "label": "VCC 5.3V",
      "sublabel": "30AWG Red",
      "color": "#ef4444",
      "defaultVisible": true
    },
    {
      "id": "gnd",
      "label": "GND 0V",
      "sublabel": "Blk / 4-col Blu",
      "color": "#111827",
      "defaultVisible": true
    },
    {
      "id": "data",
      "label": "Data Chain",
      "sublabel": "Yellow LED Chain",
      "color": "#facc15",
      "defaultVisible": true
    },
    {
      "id": "ctrl",
      "label": "6V & Btns",
      "sublabel": "Wht/Pur/Blu",
      "color": "#c084fc",
      "defaultVisible": true
    }
  ],
  "cameraPresets3d": [
    {
      "id": "iso",
      "label": "Iso",
      "yaw": 0.44,
      "pitch": 0.26,
      "dist": 124,
      "tx": 0,
      "ty": 2.5,
      "tz": 0
    },
    {
      "id": "front",
      "label": "Front",
      "yaw": 0,
      "pitch": 0.03,
      "dist": 122,
      "tx": 0,
      "ty": 2.5,
      "tz": 0
    },
    {
      "id": "back",
      "label": "Back",
      "yaw": 3.14159,
      "pitch": 0.04,
      "dist": 122,
      "tx": 0,
      "ty": 2.5,
      "tz": 0
    },
    {
      "id": "side",
      "label": "Side (+3mm)",
      "yaw": 1.508,
      "pitch": 0.06,
      "dist": 94,
      "tx": 0,
      "ty": -1.5,
      "tz": 1
    },
    {
      "id": "ledleg",
      "label": "LED Macro",
      "yaw": 1.08,
      "pitch": 0.14,
      "dist": 26,
      "tx": 0,
      "ty": -15.2,
      "tz": 4
    },
    {
      "id": "socket",
      "label": "DIP-8 Macro",
      "yaw": 2.86,
      "pitch": 0.18,
      "dist": 38,
      "tx": 0,
      "ty": -1.3,
      "tz": -3.2
    },
    {
      "id": "wires",
      "label": "Wire Macro",
      "yaw": 3.38,
      "pitch": 0.22,
      "dist": 40,
      "tx": -1.5,
      "ty": -11,
      "tz": -1.5,
      "hideLayers": [
        "holders",
        "armor"
      ]
    }
  ],
  "explodeLayers": {
    "frontControls": 9.5,
    "frontLeds": 15.5,
    "backWires": -5.5,
    "backParts": -10.5,
    "backChip": -19,
    "backKapton": -22,
    "backPower": -29,
    "backArmor": -38
  },
  "layerToggles3d": [
    {
      "id": "holders",
      "label": "CR2032s",
      "default": true,
      "accent": "amber"
    },
    {
      "id": "armor",
      "label": "Acrylic Armor",
      "default": true,
      "accent": "sky"
    }
  ],
  "parts": [
    {
      "id": "modeButton",
      "shortName": "MODE",
      "type": "tactile-switch",
      "side": "front",
      "name": "MODE Push Button (Front Bottom-Left)",
      "value": "6×6×5.5 mm Tactile Switch",
      "coords": "Cols 01–04 · Rows R–T (01R–04T · 7.62×5.08 mm)",
      "summary": "4-pin through-hole 6×6×5.5 mm tactile switch on the clean front face. Spanning 01R–04T (7.62×5.08 mm) matches its natural 6.5×4.5 mm leg pitch without folding pins inward under the 6.0 mm body! Beep-test bridged pairs (01R↔04R SIG, 01T↔04T GND) before soldering.",
      "stepInstalled": 9,
      "explodeLayer": "frontControls",
      "props": {
        "bodyMm": 6,
        "totalH": 5.5,
        "capLabel": "MODE",
        "accentColor": "#c084fc",
        "clickAction": "modeButton"
      },
      "pins": [
        {
          "label": "Top-Left (SIG)",
          "coord": [
            1,
            18
          ],
          "role": "Internally bridged to 04R",
          "color": "purple"
        },
        {
          "label": "Top-Right (SIG)",
          "coord": [
            4,
            18
          ],
          "role": "30 AWG Purple (4-col: Green) → 07H breakout → ATtiny PB3 (07I)",
          "color": "purple"
        },
        {
          "label": "Bot-Left (GND)",
          "coord": [
            1,
            20
          ],
          "role": "Internally bridged to 04T (trim Back joint dead flat for M2 nut!)",
          "color": "sky"
        },
        {
          "label": "Bot-Right (GND)",
          "coord": [
            4,
            20
          ],
          "role": "Tied to Outer GND Bus",
          "color": "sky"
        }
      ]
    },
    {
      "id": "powerSwitch",
      "shortName": "PWR",
      "type": "slide-switch",
      "side": "front",
      "name": "PWR ON/OFF Slide Switch (Front Bottom-Center)",
      "value": "SS12D00G3 SPDT Slide Switch",
      "coords": "Cols 06–08 · Row S (06S–08S)",
      "summary": "SS12D00G3 SPDT slide switch centered neatly along the bottom row. Cuts BATT+ physically for 0.0 µA standby drain. Click directly on the board to toggle ON/OFF.",
      "stepInstalled": 10,
      "explodeLayer": "frontControls",
      "props": {
        "clickAction": "powerSwitch"
      },
      "pins": [
        {
          "label": "Pin 1 (OFF)",
          "coord": [
            6,
            19
          ],
          "role": "NC (mechanical anchor)",
          "color": "slate"
        },
        {
          "label": "Pin 2 (COM)",
          "coord": [
            7,
            19
          ],
          "role": "Raw Battery (+) from BATT+ pad (07T)",
          "color": "purple"
        },
        {
          "label": "Pin 3 (ON)",
          "coord": [
            8,
            19
          ],
          "role": "Switched (+V) → 1N4007 Anode (02Q)",
          "color": "purple"
        }
      ]
    },
    {
      "id": "colorButton",
      "shortName": "COLOR",
      "type": "tactile-switch",
      "side": "front",
      "name": "COLOR Push Button (Front Bottom-Right)",
      "value": "6×6×5.5 mm Tactile Switch",
      "coords": "Cols 11–14 · Rows R–T (11R–14T · 7.62×5.08 mm)",
      "summary": "4-pin through-hole 6×6×5.5 mm tactile switch mounted symmetrically at 11R–14T (7.62×5.08 mm natural leg fit). Boots on your signature Pink and cycles through the 6 firmware palette colors! Beep-test bridged pairs (11R↔14R SIG, 11T↔14T GND).",
      "stepInstalled": 11,
      "explodeLayer": "frontControls",
      "props": {
        "bodyMm": 6,
        "totalH": 5.5,
        "capLabel": "COLOR",
        "accentColor": "#f472b6",
        "clickAction": "colorButton"
      },
      "pins": [
        {
          "label": "Top-Left (SIG)",
          "coord": [
            11,
            18
          ],
          "role": "30 AWG Blue (4-col: Green) → 08H breakout → ATtiny PB4 (08I)",
          "color": "purple"
        },
        {
          "label": "Top-Right (SIG)",
          "coord": [
            14,
            18
          ],
          "role": "Internally bridged to 11R",
          "color": "purple"
        },
        {
          "label": "Bot-Left (GND)",
          "coord": [
            11,
            20
          ],
          "role": "1-hole jump ← BATT− (10T) & Outer GND Bus",
          "color": "sky"
        },
        {
          "label": "Bot-Right (GND)",
          "coord": [
            14,
            20
          ],
          "role": "Tied to 470µF (−) (14P) & 11T (trim Back joint dead flat for M2 nut!)",
          "color": "sky"
        }
      ]
    },
    {
      "id": "attiny85",
      "shortName": "ATtiny85",
      "type": "dip-ic",
      "side": "back",
      "name": "8-Pin DIP Socket + ATtiny85-20U (Back Center Bay)",
      "value": "ATtiny85-20PU + 8-Pin DIP Socket",
      "coords": "BACK · Cols 06–09 · Rows I & L (06I–09L) + Front Breakouts",
      "summary": "Mounted horizontally on the BACK in the open ~13.0 mm bay between Top & Bottom CR2032 holders (Notch RIGHT in Back View / Col 06 side). Because the 10.16×10.16 mm socket body covers all 8 Back pads, all 5 active pins break out via tiny flush Front-side lead bridges (06L↔05L, 09L↔10L, 07I↔07H, 08I↔08H, 09I↔09H) so Back wires solder cleanly with zero melted plastic!",
      "stepInstalled": 3,
      "explodeLayer": "backParts",
      "props": {
        "socketLengthMm": 10.16,
        "socketWidthMm": 10.16,
        "socketHeightMm": 4.5,
        "chipLengthMm": 9.27,
        "chipWidthMm": 6.35,
        "chipHeightMm": 3.3,
        "chipLabel": "ATtiny85",
        "subLabel": "DIP-8 SOCKET",
        "subLabel3d": "20U · DIP-8",
        "chipInsertStep": 18,
        "chipExplodeLayer": "backChip"
      },
      "pins": [
        {
          "label": "Pin 1 (RST)",
          "coord": [
            6,
            9
          ],
          "role": "NC (Back Top-Right)",
          "color": "slate"
        },
        {
          "label": "Pin 2 (PB3/MODE)",
          "coord": [
            7,
            9
          ],
          "role": "Front bridge → 07H (Back 07M) ← MODE Button (04R)",
          "color": "purple"
        },
        {
          "label": "Pin 3 (PB4/COLOR)",
          "coord": [
            8,
            9
          ],
          "role": "Front bridge → 08H (Back 08M) ← COLOR Button (11R)",
          "color": "purple"
        },
        {
          "label": "Pin 4 (GND)",
          "coord": [
            9,
            9
          ],
          "role": "Front bridge → 09H (Back 09M) → 0.1µF GND (05J)",
          "color": "sky"
        },
        {
          "label": "Pin 5 (PB0/DATA)",
          "coord": [
            9,
            12
          ],
          "role": "Front bridge → 330Ω IN (10L)",
          "color": "amber"
        },
        {
          "label": "Pin 6 (PB1)",
          "coord": [
            8,
            12
          ],
          "role": "Spare GPIO",
          "color": "slate"
        },
        {
          "label": "Pin 7 (PB2)",
          "coord": [
            7,
            12
          ],
          "role": "Spare GPIO",
          "color": "slate"
        },
        {
          "label": "Pin 8 (VCC)",
          "coord": [
            6,
            12
          ],
          "role": "Front bridge → 0.1µF VCC (05L) & VCC Bus",
          "color": "red"
        }
      ]
    },
    {
      "id": "cap100nf",
      "shortName": "0.1µF",
      "type": "cap-ceramic",
      "side": "back",
      "name": "0.1µF (104) Ceramic Cap (Back Col 05 · Standing Upright!)",
      "value": "0.1 µF (104) 50V Ceramic",
      "coords": "BACK · Col 05 · 05J (GND) & 05L (VCC) [Back print: 05K, 05I]",
      "summary": "Mounted STANDING UPRIGHT (~5.5 mm tall, 2.5 mm thick) on the BACK beside DIP-8 Pin 8 (06L). Do NOT bend flat — bending inward hits the DIP-8 socket wall, and bending outward buries LED 2 pads 04K/04L before Step 12! Non-polarized.",
      "stepInstalled": 4,
      "explodeLayer": "backParts",
      "props": {
        "codeLabel": "104 ↑"
      },
      "pins": [
        {
          "label": "Top Leg (GND)",
          "coord": [
            5,
            10
          ],
          "role": "Back wire ← 09H breakout (ATtiny Pin 4) & Outer GND Bus",
          "color": "sky"
        },
        {
          "label": "Bot Leg (VCC)",
          "coord": [
            5,
            12
          ],
          "role": "Front lead bridge → ATtiny Pin 8 (06L) + Back Red VCC Bus",
          "color": "red"
        }
      ]
    },
    {
      "id": "resistor",
      "shortName": "330Ω",
      "type": "resistor-axial",
      "side": "back",
      "name": "330Ω 1/4W Resistor (Back Col 10 · Left of Socket)",
      "value": "330Ω",
      "coords": "BACK · Col 10 · 10I (OUT) & 10L (IN) [Back print: 10L, 10I]",
      "summary": "Mounted on the BACK right next to ATtiny85 PB0 (09L). Bend leads tightly 90° right against the blue end caps (6.3 mm body in 7.62 mm span). Front lead tail at 10L bridges 1 hole over to 09L (PB0). Blue 5-band (Org-Org-Blk-Blk-Brn) reads ~.330 on DT9205A 2kΩ range.",
      "stepInstalled": 5,
      "explodeLayer": "backParts",
      "props": {
        "bodyColor": "#38bdf8",
        "bandColors": [
          "#f97316",
          "#f97316",
          "#0f172a",
          "#0f172a",
          "#78350f"
        ]
      },
      "pins": [
        {
          "label": "Top Leg (OUT)",
          "coord": [
            10,
            9
          ],
          "role": "30 AWG Yellow wire → LED 0 Bottom Tip DIN (08P)",
          "color": "amber"
        },
        {
          "label": "Bot Leg (IN)",
          "coord": [
            10,
            12
          ],
          "role": "Front lead bridge ← ATtiny85 Pin 5 PB0 (09L)",
          "color": "amber"
        }
      ]
    },
    {
      "id": "diode",
      "shortName": "1N4007",
      "type": "diode-axial",
      "side": "back",
      "name": "1N4007 Voltage-Drop Diode (Back Col 02 · Right Edge)",
      "value": "1N4007",
      "coords": "BACK · Col 02 · 02N (Cathode) & 02Q (Anode) [Back print: 02G, 02D]",
      "summary": "Tucked vertically in the open back-right strip (Back view, Col 02) alongside the bottom CR2032 holder. Silver cathode band MUST point UP toward the top of the board (02N / Back 02G)!",
      "stepInstalled": 6,
      "explodeLayer": "backParts",
      "props": {},
      "pins": [
        {
          "label": "Cathode (Band UP)",
          "coord": [
            2,
            14
          ],
          "role": "Post-diode VCC → Inner VCC Bus (30 AWG Red)",
          "color": "red"
        },
        {
          "label": "Anode (Black DN)",
          "coord": [
            2,
            17
          ],
          "role": "Switched (+V) ← Slide Switch ON (08S, White / 4-col Red)",
          "color": "purple"
        }
      ]
    },
    {
      "id": "cap470uf",
      "shortName": "470µF",
      "type": "cap-electrolytic",
      "side": "back",
      "name": "470µF 10V Compact Cap (Back Col 14 · Fold UP After Wiring)",
      "value": "470µF 10V",
      "coords": "BACK · Col 14 · 14O (+) & 14P (−) [Back print: 14F, 14E]",
      "summary": "Compact 6×11 mm 470µF 10V electrolytic cap (DO NOT substitute the 100µF 100V Rubycon!). Leave standing upright with ~2–3 mm lead slack during Phase 3 wiring so 14O/14P & Col 13 stay open, then gently fold 90° flat UPWARD along Col 14 (Rows O→K, never downward over 14R–14T) at Step 19!",
      "stepInstalled": 7,
      "explodeLayer": "backParts",
      "props": {
        "diameterMm": 6,
        "lengthMm": 11,
        "foldStep": 19
      },
      "pins": [
        {
          "label": "Cap (+) Long Leg",
          "coord": [
            14,
            15
          ],
          "role": "Tied directly to LED 11 VDD 09N (10-LED: 10M) in 30 AWG Red",
          "color": "red"
        },
        {
          "label": "Cap (−) Stripe Leg",
          "coord": [
            14,
            16
          ],
          "role": "Tied to ColorBtn GND (14T) & BATT− (10T) in Black (4-col Blue)",
          "color": "sky"
        }
      ]
    },
    {
      "id": "battPads",
      "shortName": "BATT",
      "type": "wire-pad-pair",
      "side": "back",
      "name": "Rear Battery Pack Wire Pads (Row T / Back Row A)",
      "value": "BATT+ / BATT− Pads",
      "coords": "Row T · 07T (BATT+) & 10T (BATT−) [Back print: 07A, 10A]",
      "summary": "Dedicated bottom-edge pads for ~6 cm insulated flying battery pigtails (White / 4-col Red to 07T; Black / 4-col Blue to 10T). Solder pigtails at the END of Step 16 BEFORE Step 17 power checks and Kapton taping, with a small strip of Kapton strain-relief!",
      "stepInstalled": 15,
      "explodeLayer": "backParts",
      "props": {
        "posLabel": "BATT+",
        "negLabel": "BATT−",
        "flyingPigtailSteps": [
          17,
          20
        ]
      },
      "pins": [
        {
          "label": "BATT (+) White/Red",
          "coord": [
            7,
            20
          ],
          "role": "1-hole jump → Slide Switch COM (07S) + Bottom Holder (+)",
          "color": "purple"
        },
        {
          "label": "BATT (−) Black/Blue",
          "coord": [
            10,
            20
          ],
          "role": "1-hole jump → ColorBtn GND (11T) & LED 0 GND (08Q) + Top Holder (−)",
          "color": "sky"
        }
      ]
    },
    {
      "id": "backBatteryPack",
      "shortName": "2×CR2032",
      "type": "battery-cr2032-pack",
      "side": "back",
      "name": "Top & Bottom 23 mm CR2032 Holders (8.0 mm Tall · Series Pack)",
      "value": "2× CR2032 23 mm Holders (Series 6V)",
      "coords": "BACK · Pushed ~0.5 mm From Top & Bottom Edges (~13.0 mm Open Bay!)",
      "summary": "Two 22.5–23.0 mm OD × 8.0 mm tall (25.0 mm w/ + tab) PCB-mount CR2032 holders. Bend bottom pins 90° flat radially outward past the circular rim ONCE ONLY, solder leads (<2 s), and tape 20 mm Kapton across the ENTIRE underside (covering both bent pins & the two flush − metal clinch dots!). Push both holders to ~0.5 mm from Top & Bottom PCB edges so the center DIP-8 socket bay stays ~13.0 mm wide.",
      "stepInstalled": 20,
      "explodeLayer": "backPower",
      "props": {
        "kaptonStep": 19
      },
      "pins": []
    },
    {
      "id": "acrylicArmor",
      "shortName": "Acrylic",
      "type": "acrylic-armor",
      "side": "back",
      "name": "40×60×2 mm Clear Acrylic Back Armor + 3× M2 Hardware",
      "value": "MECH1 Clear Acrylic",
      "coords": "BACK · Full 40×60 mm Shield",
      "summary": "Optional rear protective clear acrylic shield mounted on 3 non-keyring M2 corner standoffs.",
      "stepInstalled": 21,
      "explodeLayer": "backArmor",
      "props": {
        "gapMm": 10.4,
        "thicknessMm": 2,
        "mountXMm": 17.5,
        "mountYMm": 27.5
      },
      "pins": []
    },
    {
      "id": "led_12led_0",
      "shortName": "L0",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 0 (Bottom Tip)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 07P–08Q",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 0.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "12led",
      "props": {
        "ledIndex": 0,
        "blockCol": 7,
        "blockRow": 16,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            7,
            16
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            8,
            17
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            8,
            16
          ],
          "color": "amber",
          "role": "Data IN from back 330Ω Resistor OUT (10I / Back 10L)"
        },
        {
          "label": "DOUT",
          "coord": [
            7,
            17
          ],
          "color": "yellow",
          "role": "Data OUT to LED 1 DIN"
        }
      ]
    },
    {
      "id": "led_12led_1",
      "shortName": "L1",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 1 (L5 Taper)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 05N–06O",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 11.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "12led",
      "props": {
        "ledIndex": 1,
        "blockCol": 5,
        "blockRow": 14,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            6,
            14
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            5,
            15
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            6,
            15
          ],
          "color": "amber",
          "role": "Data IN from LED 0 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            5,
            14
          ],
          "color": "yellow",
          "role": "Data OUT to LED 2 DIN"
        }
      ]
    },
    {
      "id": "led_12led_2",
      "shortName": "L2",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 2 (L4 Lower)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 03K–04L",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 10.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "12led",
      "props": {
        "ledIndex": 2,
        "blockCol": 3,
        "blockRow": 11,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            4,
            11
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            3,
            12
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            4,
            12
          ],
          "color": "amber",
          "role": "Data IN from LED 1 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            3,
            11
          ],
          "color": "yellow",
          "role": "Data OUT to LED 3 DIN"
        }
      ]
    },
    {
      "id": "led_12led_3",
      "shortName": "L3",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 3 (L3 Mid)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 01H–02I",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 9.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "12led",
      "props": {
        "ledIndex": 3,
        "blockCol": 1,
        "blockRow": 8,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            2,
            8
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            1,
            9
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            2,
            9
          ],
          "color": "amber",
          "role": "Data IN from LED 2 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            1,
            8
          ],
          "color": "yellow",
          "role": "Data OUT to LED 4 DIN"
        }
      ]
    },
    {
      "id": "led_12led_4",
      "shortName": "L4",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 4 (L2 Upper)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 01D–02E",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 8.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "12led",
      "props": {
        "ledIndex": 4,
        "blockCol": 1,
        "blockRow": 4,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            2,
            5
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            1,
            4
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            1,
            5
          ],
          "color": "amber",
          "role": "Data IN from LED 3 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            2,
            4
          ],
          "color": "yellow",
          "role": "Data OUT to LED 5 DIN"
        }
      ]
    },
    {
      "id": "led_12led_5",
      "shortName": "L5",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 5 (L1 Peak)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 04A–05B",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 7.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "12led",
      "props": {
        "ledIndex": 5,
        "blockCol": 4,
        "blockRow": 1,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            5,
            2
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            4,
            1
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            4,
            2
          ],
          "color": "amber",
          "role": "Data IN from LED 4 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            5,
            1
          ],
          "color": "yellow",
          "role": "Data OUT to LED 6 DIN"
        }
      ]
    },
    {
      "id": "led_12led_6",
      "shortName": "L6",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 6 (Top Dip)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 07C–08D",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 6.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "12led",
      "props": {
        "ledIndex": 6,
        "blockCol": 7,
        "blockRow": 3,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            7,
            4
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            8,
            3
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            7,
            3
          ],
          "color": "amber",
          "role": "Data IN from LED 5 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            8,
            4
          ],
          "color": "yellow",
          "role": "Data OUT to LED 7 DIN"
        }
      ]
    },
    {
      "id": "led_12led_7",
      "shortName": "L7",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 7 (R1 Peak)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 10A–11B",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 5.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "12led",
      "props": {
        "ledIndex": 7,
        "blockCol": 10,
        "blockRow": 1,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            10,
            2
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            11,
            1
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            10,
            1
          ],
          "color": "amber",
          "role": "Data IN from LED 6 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            11,
            2
          ],
          "color": "yellow",
          "role": "Data OUT to LED 8 DIN"
        }
      ]
    },
    {
      "id": "led_12led_8",
      "shortName": "L8",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 8 (R2 Upper)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 13D–14E",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 4.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "12led",
      "props": {
        "ledIndex": 8,
        "blockCol": 13,
        "blockRow": 4,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            13,
            5
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            14,
            4
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            13,
            4
          ],
          "color": "amber",
          "role": "Data IN from LED 7 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            14,
            5
          ],
          "color": "yellow",
          "role": "Data OUT to LED 9 DIN"
        }
      ]
    },
    {
      "id": "led_12led_9",
      "shortName": "L9",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 9 (R3 Mid)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 13H–14I",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 3.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "12led",
      "props": {
        "ledIndex": 9,
        "blockCol": 13,
        "blockRow": 8,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            13,
            8
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            14,
            9
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            14,
            8
          ],
          "color": "amber",
          "role": "Data IN from LED 8 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            13,
            9
          ],
          "color": "yellow",
          "role": "Data OUT to LED 10 DIN"
        }
      ]
    },
    {
      "id": "led_12led_10",
      "shortName": "L10",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 10 (R4 Lower)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 11K–12L",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 2.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "12led",
      "props": {
        "ledIndex": 10,
        "blockCol": 11,
        "blockRow": 11,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            11,
            11
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            12,
            12
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            12,
            11
          ],
          "color": "amber",
          "role": "Data IN from LED 9 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            11,
            12
          ],
          "color": "yellow",
          "role": "Data OUT to LED 11 DIN"
        }
      ]
    },
    {
      "id": "led_12led_11",
      "shortName": "L11",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 11 (R5 Taper)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 09N–10O",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 1.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "12led",
      "props": {
        "ledIndex": 11,
        "blockCol": 9,
        "blockRow": 14,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            9,
            14
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            10,
            15
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            10,
            14
          ],
          "color": "amber",
          "role": "Data IN from LED 10 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            9,
            15
          ],
          "color": "yellow",
          "role": "End of daisy-chain (NC — leave unsoldered)"
        }
      ]
    },
    {
      "id": "led_10led_0",
      "shortName": "L0",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 0 (Bottom Tip)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 07P–08Q",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 0.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "10led",
      "props": {
        "ledIndex": 0,
        "blockCol": 7,
        "blockRow": 16,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            7,
            16
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            8,
            17
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            8,
            16
          ],
          "color": "amber",
          "role": "Data IN from back 330Ω Resistor OUT (10I / Back 10L)"
        },
        {
          "label": "DOUT",
          "coord": [
            7,
            17
          ],
          "color": "yellow",
          "role": "Data OUT to LED 1 DIN"
        }
      ]
    },
    {
      "id": "led_10led_1",
      "shortName": "L1",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 1 (L4 Lower)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 04M–05N",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 9.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "10led",
      "props": {
        "ledIndex": 1,
        "blockCol": 4,
        "blockRow": 13,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            5,
            13
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            4,
            14
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            5,
            14
          ],
          "color": "amber",
          "role": "Data IN from LED 0 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            4,
            13
          ],
          "color": "yellow",
          "role": "Data OUT to LED 2 DIN"
        }
      ]
    },
    {
      "id": "led_10led_2",
      "shortName": "L2",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 2 (L3 Mid)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 02I–03J",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 8.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "10led",
      "props": {
        "ledIndex": 2,
        "blockCol": 2,
        "blockRow": 9,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            3,
            9
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            2,
            10
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            3,
            10
          ],
          "color": "amber",
          "role": "Data IN from LED 1 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            2,
            9
          ],
          "color": "yellow",
          "role": "Data OUT to LED 3 DIN"
        }
      ]
    },
    {
      "id": "led_10led_3",
      "shortName": "L3",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 3 (L2 Upper)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 02E–03F",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 7.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "10led",
      "props": {
        "ledIndex": 3,
        "blockCol": 2,
        "blockRow": 5,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            3,
            6
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            2,
            5
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            2,
            6
          ],
          "color": "amber",
          "role": "Data IN from LED 2 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            3,
            5
          ],
          "color": "yellow",
          "role": "Data OUT to LED 4 DIN"
        }
      ]
    },
    {
      "id": "led_10led_4",
      "shortName": "L4",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 4 (L1 Peak)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 04A–05B",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 6.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "10led",
      "props": {
        "ledIndex": 4,
        "blockCol": 4,
        "blockRow": 1,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            5,
            2
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            4,
            1
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            4,
            2
          ],
          "color": "amber",
          "role": "Data IN from LED 3 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            5,
            1
          ],
          "color": "yellow",
          "role": "Data OUT to LED 5 DIN"
        }
      ]
    },
    {
      "id": "led_10led_5",
      "shortName": "L5",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 5 (Top Dip)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 07C–08D",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 5.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "10led",
      "props": {
        "ledIndex": 5,
        "blockCol": 7,
        "blockRow": 3,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            7,
            4
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            8,
            3
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            7,
            3
          ],
          "color": "amber",
          "role": "Data IN from LED 4 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            8,
            4
          ],
          "color": "yellow",
          "role": "Data OUT to LED 6 DIN"
        }
      ]
    },
    {
      "id": "led_10led_6",
      "shortName": "L6",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 6 (R1 Peak)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 10A–11B",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 4.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "10led",
      "props": {
        "ledIndex": 6,
        "blockCol": 10,
        "blockRow": 1,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            10,
            2
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            11,
            1
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            10,
            1
          ],
          "color": "amber",
          "role": "Data IN from LED 5 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            11,
            2
          ],
          "color": "yellow",
          "role": "Data OUT to LED 7 DIN"
        }
      ]
    },
    {
      "id": "led_10led_7",
      "shortName": "L7",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 7 (R2 Upper)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 12E–13F",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 3.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "10led",
      "props": {
        "ledIndex": 7,
        "blockCol": 12,
        "blockRow": 5,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            12,
            6
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            13,
            5
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            12,
            5
          ],
          "color": "amber",
          "role": "Data IN from LED 6 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            13,
            6
          ],
          "color": "yellow",
          "role": "Data OUT to LED 8 DIN"
        }
      ]
    },
    {
      "id": "led_10led_8",
      "shortName": "L8",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 8 (R3 Mid)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 12I–13J",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 2.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "10led",
      "props": {
        "ledIndex": 8,
        "blockCol": 12,
        "blockRow": 9,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            12,
            9
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            13,
            10
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            13,
            9
          ],
          "color": "amber",
          "role": "Data IN from LED 7 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            12,
            10
          ],
          "color": "yellow",
          "role": "Data OUT to LED 9 DIN"
        }
      ]
    },
    {
      "id": "led_10led_9",
      "shortName": "L9",
      "type": "led-5mm-rgb",
      "side": "front",
      "name": "LED 9 (R4 Lower)",
      "value": "WS2812D-F5 5 mm Diffused RGB (+3.0 mm standoff)",
      "coords": "FRONT · 2×2 Block 10M–11N",
      "summary": "Uniform ~3.0 mm standoff spacer for gentle 2×2 leg splay (zero flange contact). Mirror partner: LED 1.",
      "stepInstalled": 12,
      "explodeLayer": "frontLeds",
      "variant": "10led",
      "props": {
        "ledIndex": 9,
        "blockCol": 10,
        "blockRow": 13,
        "standoffMm": 3
      },
      "pins": [
        {
          "label": "VDD",
          "coord": [
            10,
            13
          ],
          "color": "red",
          "role": "Inner VCC (+5.3V) 30 AWG Red Insulated Bus"
        },
        {
          "label": "GND",
          "coord": [
            11,
            14
          ],
          "color": "sky",
          "role": "Outer GND (0V) 30 AWG Black (4-col: Blue) Bus"
        },
        {
          "label": "DIN",
          "coord": [
            11,
            13
          ],
          "color": "amber",
          "role": "Data IN from LED 8 DOUT"
        },
        {
          "label": "DOUT",
          "coord": [
            10,
            14
          ],
          "color": "yellow",
          "role": "End of daisy-chain (NC — leave unsoldered)"
        }
      ]
    }
  ],
  "frontBridges": [
    {
      "id": "br_vcc",
      "from": [
        6,
        12
      ],
      "to": [
        5,
        12
      ],
      "net": "vcc",
      "color": "#ef4444",
      "stepInstalled": 4,
      "throughPost": false,
      "label": "06L↔05L (Pin 8 VCC → 0.1µF)"
    },
    {
      "id": "br_data",
      "from": [
        9,
        12
      ],
      "to": [
        10,
        12
      ],
      "net": "data",
      "color": "#facc15",
      "stepInstalled": 5,
      "throughPost": false,
      "label": "09L↔10L (Pin 5 PB0 → 330Ω IN)"
    },
    {
      "id": "br_mode",
      "from": [
        7,
        9
      ],
      "to": [
        7,
        8
      ],
      "net": "mode",
      "color": "#c084fc",
      "stepInstalled": 8,
      "throughPost": true,
      "label": "07I↔07H (Pin 2 PB3 breakout)"
    },
    {
      "id": "br_color",
      "from": [
        8,
        9
      ],
      "to": [
        8,
        8
      ],
      "net": "color",
      "color": "#38bdf8",
      "stepInstalled": 8,
      "throughPost": true,
      "label": "08I↔08H (Pin 3 PB4 breakout)"
    },
    {
      "id": "br_gnd",
      "from": [
        9,
        9
      ],
      "to": [
        9,
        8
      ],
      "net": "gnd",
      "color": "#94a3b8",
      "stepInstalled": 8,
      "throughPost": true,
      "label": "09I↔09H (Pin 4 GND breakout)"
    }
  ],
  "wires": [
    {
      "id": "HK_12led_01",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "12led",
      "points": [
        [
          10,
          9
        ],
        [
          10.5,
          10
        ],
        [
          10.5,
          12.8
        ],
        [
          8.5,
          13.2
        ],
        [
          8.5,
          15
        ],
        [
          8,
          16
        ]
      ]
    },
    {
      "id": "HK_12led_02",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "12led",
      "points": [
        [
          7,
          17
        ],
        [
          6,
          15
        ]
      ]
    },
    {
      "id": "HK_12led_03",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "12led",
      "points": [
        [
          5,
          14
        ],
        [
          4,
          12
        ]
      ]
    },
    {
      "id": "HK_12led_04",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "12led",
      "points": [
        [
          3,
          11
        ],
        [
          2,
          9
        ]
      ]
    },
    {
      "id": "HK_12led_05",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "12led",
      "points": [
        [
          1,
          8
        ],
        [
          1,
          5
        ]
      ]
    },
    {
      "id": "HK_12led_06",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "12led",
      "points": [
        [
          2,
          4
        ],
        [
          4,
          2
        ]
      ]
    },
    {
      "id": "HK_12led_07",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "12led",
      "points": [
        [
          5,
          1
        ],
        [
          7,
          3
        ]
      ]
    },
    {
      "id": "HK_12led_08",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "12led",
      "points": [
        [
          8,
          4
        ],
        [
          10,
          1
        ]
      ]
    },
    {
      "id": "HK_12led_09",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "12led",
      "points": [
        [
          11,
          2
        ],
        [
          13,
          4
        ]
      ]
    },
    {
      "id": "HK_12led_10",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "12led",
      "points": [
        [
          14,
          5
        ],
        [
          14,
          8
        ]
      ]
    },
    {
      "id": "HK_12led_11",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "12led",
      "points": [
        [
          13,
          9
        ],
        [
          12,
          11
        ]
      ]
    },
    {
      "id": "HK_12led_12",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "12led",
      "points": [
        [
          11,
          12
        ],
        [
          10,
          14
        ]
      ]
    },
    {
      "id": "HK_12led_13",
      "net": "vcc",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 14,
      "variant": "12led",
      "points": [
        [
          7,
          16
        ],
        [
          6,
          14
        ],
        [
          5,
          12
        ],
        [
          4,
          11
        ],
        [
          2,
          8
        ],
        [
          2,
          5
        ],
        [
          5,
          2
        ],
        [
          7,
          4
        ],
        [
          7,
          5
        ],
        [
          9,
          5
        ],
        [
          9.5,
          3.5
        ],
        [
          10,
          2
        ],
        [
          13,
          5
        ],
        [
          13,
          8
        ],
        [
          11,
          11
        ],
        [
          10.5,
          11.2
        ],
        [
          10.5,
          13
        ],
        [
          9.4,
          13.3
        ],
        [
          9,
          14
        ],
        [
          7,
          16
        ]
      ]
    },
    {
      "id": "HK_12led_14",
      "net": "vcc",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 14,
      "variant": "12led",
      "points": [
        [
          2,
          14
        ],
        [
          3,
          13.2
        ],
        [
          5.5,
          13.2
        ],
        [
          6,
          14
        ]
      ]
    },
    {
      "id": "HK_12led_15",
      "net": "vcc",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 14,
      "variant": "12led",
      "points": [
        [
          14,
          15
        ],
        [
          13,
          13.3
        ],
        [
          9.4,
          13.3
        ],
        [
          9,
          14
        ]
      ]
    },
    {
      "id": "HK_12led_16",
      "net": "gnd",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 15,
      "variant": "12led",
      "points": [
        [
          8,
          17
        ],
        [
          7.5,
          18
        ],
        [
          6,
          17.5
        ],
        [
          5,
          15
        ],
        [
          3,
          12
        ],
        [
          1,
          9
        ],
        [
          0.35,
          8.5
        ],
        [
          0.35,
          4.5
        ],
        [
          1,
          4
        ],
        [
          4,
          1
        ],
        [
          4.5,
          0.35
        ],
        [
          6.5,
          0.35
        ],
        [
          8,
          3
        ],
        [
          8.5,
          0.35
        ],
        [
          10.5,
          0.35
        ],
        [
          11,
          1
        ],
        [
          14,
          4
        ],
        [
          14.65,
          4.5
        ],
        [
          14.65,
          8.5
        ],
        [
          14,
          9
        ],
        [
          12,
          12
        ],
        [
          10,
          15
        ],
        [
          9.5,
          17
        ],
        [
          8,
          17
        ]
      ]
    },
    {
      "id": "HK_12led_17",
      "net": "gnd",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 15,
      "variant": "12led",
      "points": [
        [
          14,
          16
        ],
        [
          14.6,
          17
        ],
        [
          14.6,
          19
        ],
        [
          14,
          20
        ],
        [
          11,
          20
        ],
        [
          10,
          20
        ],
        [
          9.5,
          17.8
        ],
        [
          8,
          17
        ]
      ]
    },
    {
      "id": "HK_12led_18",
      "net": "gnd",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 15,
      "variant": "12led",
      "points": [
        [
          4,
          20
        ],
        [
          5,
          20
        ],
        [
          5,
          15
        ]
      ]
    },
    {
      "id": "HK_12led_19",
      "net": "gnd",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 15,
      "variant": "12led",
      "points": [
        [
          9,
          8
        ],
        [
          9,
          7.1
        ],
        [
          5,
          7.1
        ],
        [
          5,
          10
        ]
      ]
    },
    {
      "id": "HK_12led_20",
      "net": "gnd",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 15,
      "variant": "12led",
      "points": [
        [
          5,
          10
        ],
        [
          4,
          9.5
        ],
        [
          2.3,
          10.8
        ],
        [
          3,
          12
        ]
      ]
    },
    {
      "id": "HK_12led_21",
      "net": "ctrl",
      "side": "back",
      "color": "#f8fafc",
      "colorName": "White 30AWG (RAW 6V)",
      "awg": 30,
      "dash": "6 3",
      "stepInstalled": 16,
      "variant": "12led",
      "points": [
        [
          7,
          20
        ],
        [
          7,
          19
        ]
      ]
    },
    {
      "id": "HK_12led_22",
      "net": "ctrl",
      "side": "back",
      "color": "#f8fafc",
      "colorName": "White 30AWG (SW 6V→D1)",
      "awg": 30,
      "dash": "6 3",
      "stepInstalled": 16,
      "variant": "12led",
      "points": [
        [
          8,
          19
        ],
        [
          8,
          18.2
        ],
        [
          5.3,
          18.2
        ],
        [
          4.6,
          17.2
        ],
        [
          2,
          17
        ]
      ]
    },
    {
      "id": "HK_12led_23",
      "net": "ctrl",
      "side": "back",
      "color": "#c084fc",
      "colorName": "Purple 30AWG (MODE PB3)",
      "awg": 30,
      "dash": "7 4",
      "stepInstalled": 16,
      "variant": "12led",
      "points": [
        [
          4,
          18
        ],
        [
          4.55,
          16.5
        ],
        [
          4.55,
          9.5
        ],
        [
          4.8,
          8
        ],
        [
          7,
          8
        ]
      ]
    },
    {
      "id": "HK_12led_24",
      "net": "ctrl",
      "side": "back",
      "color": "#38bdf8",
      "colorName": "Blue 30AWG (COLOR PB4)",
      "awg": 30,
      "dash": "7 4",
      "stepInstalled": 16,
      "variant": "12led",
      "points": [
        [
          11,
          18
        ],
        [
          10.5,
          17
        ],
        [
          10.5,
          13.5
        ],
        [
          10.5,
          6.8
        ],
        [
          8,
          6.8
        ],
        [
          8,
          8
        ]
      ]
    },
    {
      "id": "HK_10led_01",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "10led",
      "points": [
        [
          10,
          9
        ],
        [
          10.55,
          10
        ],
        [
          10.55,
          12.5
        ],
        [
          9.8,
          12.5
        ],
        [
          9.3,
          12.85
        ],
        [
          8.5,
          13.2
        ],
        [
          8.5,
          15
        ],
        [
          8,
          16
        ]
      ]
    },
    {
      "id": "HK_10led_02",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "10led",
      "points": [
        [
          7,
          17
        ],
        [
          5,
          14
        ]
      ]
    },
    {
      "id": "HK_10led_03",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "10led",
      "points": [
        [
          4,
          13
        ],
        [
          3,
          10
        ]
      ]
    },
    {
      "id": "HK_10led_04",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "10led",
      "points": [
        [
          2,
          9
        ],
        [
          2,
          6
        ]
      ]
    },
    {
      "id": "HK_10led_05",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "10led",
      "points": [
        [
          3,
          5
        ],
        [
          4,
          2
        ]
      ]
    },
    {
      "id": "HK_10led_06",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "10led",
      "points": [
        [
          5,
          1
        ],
        [
          7,
          3
        ]
      ]
    },
    {
      "id": "HK_10led_07",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "10led",
      "points": [
        [
          8,
          4
        ],
        [
          10,
          1
        ]
      ]
    },
    {
      "id": "HK_10led_08",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "10led",
      "points": [
        [
          11,
          2
        ],
        [
          12,
          5
        ]
      ]
    },
    {
      "id": "HK_10led_09",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "10led",
      "points": [
        [
          13,
          6
        ],
        [
          13,
          9
        ]
      ]
    },
    {
      "id": "HK_10led_10",
      "net": "data",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 13,
      "variant": "10led",
      "points": [
        [
          12,
          10
        ],
        [
          11,
          13
        ]
      ]
    },
    {
      "id": "HK_10led_11",
      "net": "vcc",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 14,
      "variant": "10led",
      "points": [
        [
          7,
          16
        ],
        [
          5,
          13
        ],
        [
          3,
          9
        ],
        [
          3,
          6
        ],
        [
          5,
          2
        ],
        [
          7,
          4
        ],
        [
          7,
          5
        ],
        [
          9,
          5
        ],
        [
          9.5,
          3.5
        ],
        [
          10,
          2
        ],
        [
          12,
          6
        ],
        [
          12,
          9
        ],
        [
          10,
          13
        ],
        [
          7,
          16
        ]
      ]
    },
    {
      "id": "HK_10led_12",
      "net": "vcc",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 14,
      "variant": "10led",
      "points": [
        [
          2,
          14
        ],
        [
          3.5,
          12.2
        ],
        [
          4.6,
          12.4
        ],
        [
          5,
          13
        ]
      ]
    },
    {
      "id": "HK_10led_13",
      "net": "vcc",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 14,
      "variant": "10led",
      "points": [
        [
          5,
          12
        ],
        [
          5,
          13
        ]
      ]
    },
    {
      "id": "HK_10led_14",
      "net": "vcc",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 14,
      "variant": "10led",
      "points": [
        [
          14,
          15
        ],
        [
          13,
          12.5
        ],
        [
          11.5,
          12.2
        ],
        [
          10,
          13
        ]
      ]
    },
    {
      "id": "HK_10led_15",
      "net": "gnd",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 15,
      "variant": "10led",
      "points": [
        [
          8,
          17
        ],
        [
          7.5,
          18
        ],
        [
          6,
          17.5
        ],
        [
          4,
          14
        ],
        [
          2,
          10
        ],
        [
          1.3,
          9
        ],
        [
          1.3,
          6
        ],
        [
          2,
          5
        ],
        [
          4,
          1
        ],
        [
          4.5,
          0.35
        ],
        [
          6.5,
          0.35
        ],
        [
          8,
          3
        ],
        [
          8.5,
          0.35
        ],
        [
          10.5,
          0.35
        ],
        [
          11,
          1
        ],
        [
          13,
          5
        ],
        [
          13.7,
          6
        ],
        [
          13.7,
          9
        ],
        [
          13,
          10
        ],
        [
          11,
          14
        ],
        [
          9.5,
          17
        ],
        [
          8,
          17
        ]
      ]
    },
    {
      "id": "HK_10led_16",
      "net": "gnd",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 15,
      "variant": "10led",
      "points": [
        [
          14,
          16
        ],
        [
          14.6,
          17
        ],
        [
          14.6,
          19
        ],
        [
          14,
          20
        ],
        [
          11,
          20
        ],
        [
          10,
          20
        ],
        [
          9.5,
          17.8
        ],
        [
          8,
          17
        ]
      ]
    },
    {
      "id": "HK_10led_17",
      "net": "gnd",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 15,
      "variant": "10led",
      "points": [
        [
          4,
          20
        ],
        [
          5,
          20
        ],
        [
          5,
          16.5
        ],
        [
          4,
          14
        ]
      ]
    },
    {
      "id": "HK_10led_18",
      "net": "gnd",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 15,
      "variant": "10led",
      "points": [
        [
          9,
          8
        ],
        [
          9,
          7.1
        ],
        [
          5,
          7.1
        ],
        [
          5,
          10
        ]
      ]
    },
    {
      "id": "HK_10led_19",
      "net": "gnd",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 30AWG",
      "awg": 30,
      "dash": null,
      "stepInstalled": 15,
      "variant": "10led",
      "points": [
        [
          5,
          10
        ],
        [
          4,
          11
        ],
        [
          2,
          10
        ]
      ]
    },
    {
      "id": "HK_10led_20",
      "net": "ctrl",
      "side": "back",
      "color": "#f8fafc",
      "colorName": "White 30AWG (RAW 6V)",
      "awg": 30,
      "dash": "6 3",
      "stepInstalled": 16,
      "variant": "10led",
      "points": [
        [
          7,
          20
        ],
        [
          7,
          19
        ]
      ]
    },
    {
      "id": "HK_10led_21",
      "net": "ctrl",
      "side": "back",
      "color": "#f8fafc",
      "colorName": "White 30AWG (SW 6V→D1)",
      "awg": 30,
      "dash": "6 3",
      "stepInstalled": 16,
      "variant": "10led",
      "points": [
        [
          8,
          19
        ],
        [
          8,
          18.2
        ],
        [
          5.3,
          18.2
        ],
        [
          4.6,
          17.2
        ],
        [
          2,
          17
        ]
      ]
    },
    {
      "id": "HK_10led_22",
      "net": "ctrl",
      "side": "back",
      "color": "#c084fc",
      "colorName": "Purple 30AWG (MODE PB3)",
      "awg": 30,
      "dash": "7 4",
      "stepInstalled": 16,
      "variant": "10led",
      "points": [
        [
          4,
          18
        ],
        [
          3.2,
          16.5
        ],
        [
          3.4,
          12
        ],
        [
          4.4,
          8
        ],
        [
          7,
          8
        ]
      ]
    },
    {
      "id": "HK_10led_23",
      "net": "ctrl",
      "side": "back",
      "color": "#38bdf8",
      "colorName": "Blue 30AWG (COLOR PB4)",
      "awg": 30,
      "dash": "7 4",
      "stepInstalled": 16,
      "variant": "10led",
      "points": [
        [
          11,
          18
        ],
        [
          11.6,
          15.5
        ],
        [
          11.6,
          12
        ],
        [
          10.55,
          11.2
        ],
        [
          10.55,
          6.8
        ],
        [
          8,
          6.8
        ],
        [
          8,
          8
        ]
      ]
    }
  ],
  "bom": [
    {
      "qty": 1,
      "part": "ATtiny85-20PU + 8-Pin DIP Socket",
      "spec": "8 MHz internal, B.O.D. 2.7V",
      "notes": "Back Center Bay (06I–09L)"
    },
    {
      "qty": 12,
      "part": "5 mm Diffused Addressable RGB LEDs",
      "spec": "WS2812D-F5 / Makers NEO_RGB",
      "notes": "+3.0 mm uniform cardboard spacer"
    },
    {
      "qty": 2,
      "part": "6×6×5.5 mm Tactile Push Buttons",
      "spec": "4-pin through-hole",
      "notes": "MODE (01R–04T) & COLOR (11R–14T)"
    },
    {
      "qty": 1,
      "part": "SS12D00G3 SPDT Slide Switch",
      "spec": "3-pin 2.54 mm pitch",
      "notes": "PWR ON/OFF (06S–08S)"
    },
    {
      "qty": 1,
      "part": "330 Ω 1/4W Metal-Film Resistor",
      "spec": "5-band blue",
      "notes": "Data protection (10I–10L)"
    },
    {
      "qty": 1,
      "part": "1N4007 Silicon Diode",
      "spec": "DO-41 (~0.72V drop)",
      "notes": "Band UP at 02N, Anode 02Q"
    },
    {
      "qty": 1,
      "part": "0.1 µF (104) Ceramic Cap",
      "spec": "50V non-polarized",
      "notes": "Standing upright 05J–05L"
    },
    {
      "qty": 1,
      "part": "470 µF 10V Compact Electrolytic Cap",
      "spec": "6×11 mm radial",
      "notes": "14O(+)/14P(−), fold UP at Step 19"
    },
    {
      "qty": 2,
      "part": "23 mm CR2032 Holders + ECR2032 Cells",
      "spec": "Series 6.0V pack",
      "notes": "Pushed ~0.5 mm to top/bottom edges"
    },
    {
      "qty": 1,
      "part": "4×6 cm Double-Sided Perfboard",
      "spec": "14×20 holes @ 2.54 mm",
      "notes": "PY-4cm*6cm"
    }
  ],
  "steps": [
    {
      "id": 1,
      "phase": "Phase 1 · Prep & Firmware",
      "title": "Step 1 — Orient Your Blank 4×6 cm Perfboard & Bench Setup",
      "side": "front",
      "variant": "12led",
      "tools": "RELIFE 936 (320–335 °C) · Iron Stand (128×85×110 mm) · 35×50 + 55×55 mm Sponges · 60/40 0.8 mm Solder · Spare 3×7 or 2×8 cm FR-4 Board · Spare 330Ω Resistors & 30 AWG Wire · Goot CP-2515 Wick · Pro'sKit DP-366D Pump · MECHANIC AD-223 Flux · Safety Glasses",
      "instr": "<p>Hold one of your <code>14×20</code> green <code>4×6 cm</code> FR-4 perfboards (<code>PY-4cm*6cm 22402A-18</code>) <strong>vertically (portrait)</strong> with the keychain coil &amp; split-ring at the <strong>TOP-LEFT corner (<code>01A</code>)</strong>.</p>\n<p>This side facing you is the <strong>Front (Clean Showcase Face)</strong>: columns read left-to-right <code>01 → 14</code>, and rows read top-to-bottom <code>A → T</code> along both left and right edges.</p>\n<p><strong>Factory Silkscreen Quirk:</strong> On this board's Front Face, <strong>Column <code>06</code> is factory-misprinted upside-down as <code>90</code></strong> (right between <code>05</code> and <code>07</code> — right where ATtiny85 Pin 1/8 and PWR OFF sit!). Count <code>05 → 06 (\"90\") → 07</code> carefully.</p>\n<p><strong>First-Time Soldering Setup:</strong> Place your <code>RELIFE 936</code> in the weighted <code>128×85×110 mm</code> iron stand, dampen both sponges (<code>35×50 mm</code> in stand + <code>55×55 mm</code> on bench — damp, not dripping), set iron to <strong><code>320–335 °C</code></strong> for <code>60/40 0.8 mm</code> leaded solder, and tin the tip shiny silver.</p>",
      "tip": "Rule for every shiny joint (~2s): touch iron to BOTH pad + leg (1s), feed 60/40 solder into the junction, pull solder away first, then iron, hold still 1s. Use the optional 20-minute confidence ramp below on a spare 3×7 / 2×8 cm board (or click Skip Warm-Up to jump straight into the build).",
      "expect": "Board held portrait, keychain coil at TOP-LEFT, columns 01→14 (noting Col 06 printed as \"90\"), rows A→T down both sides, all 280 pads clean and empty.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "front",
      "holes": [],
      "checkItems": [
        "Board is vertical (4×6 cm) with keychain coil at TOP-LEFT (01A corner)",
        "Noted factory print quirk: Front Col 06 is printed upside-down as \"90\"",
        "RELIFE 936 in stand at 320–335 °C, damp sponges ready (optional 20-min warm-up completed or skipped)"
      ],
      "optionalPractice": {
        "title": "20-Minute Confidence Ramp (Spare Practice Board)",
        "bodyHtml": "<p>Spend <strong>20 minutes on a spare practice board</strong> (e.g. a spare <code>3×7 cm</code> or <code>2×8 cm</code> board) before touching your main <code>4×6 cm</code> board:</p><ul class=\"list-disc ml-4 space-y-1\"><li>Solder <strong>5–10 spare <code>330 Ω</code> resistors</strong> (you have 49 spares!) and <strong>5 short <code>30 AWG</code> wires</strong> until your fillets look like shiny Hershey Kisses.</li><li><strong>Intentional bridge drill:</strong> deliberately make a solder bridge between two adjacent pads, add a tiny dab of <code>AD-223</code> flux, lay <code>Goot CP-2515</code> solder wick over it, press the iron tip for 2–3 s, and lift iron + wick together.</li></ul><p class=\"text-emerald-300\">The moment you prove to yourself \"I can erase any mistake in 5 seconds,\" most of the soldering stress disappears!</p>"
      }
    },
    {
      "id": 2,
      "phase": "Phase 1 · Prep & Firmware",
      "title": "Step 2 — Flip to Back Face (Read the Real Silkscreen Quirks!)",
      "side": "back",
      "variant": "12led",
      "tools": "Visual Inspection Only (Board + Simulator Back View)",
      "instr": "<p>Flip the perfboard horizontally like turning a book page so the <strong>Back Face</strong> faces up:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li>The keychain coil is now at the <strong>TOP-RIGHT corner</strong>.</li>\n  <li>The factory text <code>PY-4cm*6cm 2.54MM 22402A-18 dx</code> runs down the <strong>RIGHT edge</strong>.</li>\n  <li>Columns are mirrored left-to-right: <code>14 → 01</code> (<strong>printed 180° upside-down</strong> along the top &amp; bottom edges; Col <code>01</code> is next to the keychain at TOP-RIGHT).</li>\n  <li><strong>CRITICAL FACTORY SILKSCREEN NOTE:</strong> On this board's Back Face, the left-edge row letters are <strong>rotated 90° sideways AND run upside-down (<code>T</code> at top → <code>A</code> at bottom)</strong>! The simulator shows <strong>BOTH</strong>: yellow <code>PRT</code> (printed on your green board) and cyan <code>REF</code> (matching Front rows <code>A → T</code>). Every Back step below lists both!</li>\n</ul>",
      "tip": "Never flip the board vertically! Always verify: Keychain coil = TOP-RIGHT, \"PY-4cm*6cm\" = RIGHT edge, Col 14 = LEFT, Col 01 = RIGHT. Always double-check the yellow \"Back print\" coordinate before inserting or soldering!",
      "expect": "Keychain coil at TOP-RIGHT, \"PY-4cm*6cm\" on the RIGHT edge, columns 14→01 left-to-right (upside-down print), and sideways printed Back row \"T\" at top matching the simulator.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [],
      "checkItems": [
        "Board flipped horizontally: keychain coil is at TOP-RIGHT",
        "Factory text \"PY-4cm*6cm 2.54MM 22402A-18 dx\" is on the RIGHT edge",
        "Verified Back columns 14→01 (upside-down print) and Back rows T (top) → A (bottom) match yellow PRT on screen"
      ]
    },
    {
      "id": 3,
      "phase": "Phase 2 · Back Hardware",
      "title": "Step 3 — Back: 8-Pin DIP IC Socket (06I–09L, Horizontal)",
      "side": "back",
      "variant": "12led",
      "tools": "RELIFE 936 + Stand + 60/40 Solder · Masking Tape · Safety Glasses",
      "instr": "<p>Place the <strong>empty 8-pin DIP IC socket</strong> on the <strong>Back Face</strong> in the center bay (<code>06I–09L</code>), lying <strong>horizontally</strong> (4 cols × 2 rows):</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>UPPER row — Front Row I (<span class=\"text-amber-300\">printed Back row L</span>):</strong> <code>06</code> (Pin 1 RST), <code>07</code> (Pin 2 PB3/MODE), <code>08</code> (Pin 3 PB4/COLOR), <code>09</code> (Pin 4 GND)</li>\n  <li><strong>LOWER row — Front Row L (<span class=\"text-amber-300\">printed Back row I</span>):</strong> <code>06</code> (Pin 8 VCC), <code>07</code> (Pin 7 PB2), <code>08</code> (Pin 6 PB1), <code>09</code> (Pin 5 PB0/DATA)</li>\n  <li><strong>Half-moon notch MUST point RIGHT in Back View</strong> (toward <code>Col 06</code> / the <code>PY-4cm*6cm</code> right edge)!</li>\n</ul>\n<p>Tape it flat with masking tape, flip to the empty Front Face, <strong>tack ONLY 1 corner pin first</strong>, check the socket sits dead flat and dead-straight against the Back (so it never crowds tight neighbors <code>0.1µF</code> at Col <code>05</code> or <code>330Ω</code> at Col <code>10</code>!), then solder all 8 pins cleanly from the Front.</p>\n<p><strong>Why Front Breakout Bridges Matter:</strong> A real <code>10.16 × 10.16 mm</code> DIP-8 socket completely covers all 8 Back copper pads! In Steps 4, 5, and 8 we bridge all 5 active pins on the <strong>exposed Front Face</strong> to adjacent open pads (<code>05L</code>, <code>10L</code>, <code>07H</code>, <code>08H</code>, <code>09H</code>) so you NEVER have to touch your hot iron near the socket plastic in Phase 3!</p>",
      "tip": "Keep the ATtiny85 chip OUT of the socket until Step 18! Checking flatness after just 1 corner pin makes it trivial to straighten if tilted.",
      "expect": "8-pin socket sits dead flat horizontally on the Back between printed Back rows L (top) and I (bottom), notch pointing RIGHT toward Col 06. Front shows 8 tiny shiny silver dots.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "socket",
      "holes": [
        {
          "coord": [
            6,
            9
          ],
          "label": "06I P1·RST",
          "color": "slate"
        },
        {
          "coord": [
            7,
            9
          ],
          "label": "07I P2·PB3",
          "color": "purple"
        },
        {
          "coord": [
            8,
            9
          ],
          "label": "08I P3·PB4",
          "color": "purple"
        },
        {
          "coord": [
            9,
            9
          ],
          "label": "09I P4·GND",
          "color": "sky"
        },
        {
          "coord": [
            9,
            12
          ],
          "label": "09L P5·PB0",
          "color": "amber"
        },
        {
          "coord": [
            8,
            12
          ],
          "label": "08L P6·PB1",
          "color": "slate"
        },
        {
          "coord": [
            7,
            12
          ],
          "label": "07L P7·PB2",
          "color": "slate"
        },
        {
          "coord": [
            6,
            12
          ],
          "label": "06L P8·VCC",
          "color": "red"
        }
      ],
      "checkItems": [
        "Socket placed horizontally in Cols 06–09, printed Back rows L (upper) & I (lower)",
        "Socket half-moon notch points RIGHT in Back View (Col 06 / PY-4cm*6cm side)",
        "Tacked 1 pin, verified flat, then soldered all 8 pins from Front with zero bridges",
        "ATtiny85 chip is still kept safely off the board"
      ]
    },
    {
      "id": 4,
      "phase": "Phase 2 · Back Hardware",
      "title": "Step 4 — Back: 0.1µF (104) Ceramic Cap Upright + Front Bridge 05L↔06L",
      "side": "back",
      "variant": "12led",
      "tools": "Sunshine ST-14S Tweezers · Masking Tape · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses",
      "instr": "<p>Take one <strong>0.1µF (100nF) ceramic disc capacitor</strong> marked <code>104</code> (orange/tan disc, non-polarized). Position it with <code>Sunshine ST-14S</code> tweezers from the <strong>Back Face</strong> in Column <code>05</code>:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><code>05J</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 05K)</span> → GND leg (will connect to Pin 4 breakout <code>09H</code> in Step 15)</li>\n  <li><code>05L</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 05I)</span> → VCC leg (1 hole beside ATtiny Pin 8 VCC at <code>06L</code> / Back <code>06I</code>)</li>\n</ul>\n<p><strong>CRITICAL — LEAVE STANDING UPRIGHT!</strong> Do <strong>NOT</strong> bend this disc flat: bending inward collides into the DIP-8 socket wall, and bending outward toward Col 04 buries <code>LED 2</code>'s Back pads (<code>04K</code>/<code>04L</code>) before Step 12! Standing upright (~5.5 mm tall, 2.5 mm thick — a snug <code>~0.02 mm</code> kiss beside the DIP-8 wall and <code>+0.44 mm</code> clear of Col 04) clears BOTH the DIP-8 socket AND neighbors cleanly and stays well under the 7.5 mm ATtiny85.</p>\n<p><strong>Front-Side VCC Bridge (<code>05L ↔ 06L</code>):</strong> Tape upright, flip to Front, solder <code>05J</code> and <code>05L</code>. <strong>BEFORE trimming the <code>05L</code> leg</strong>, bend its Front tail flat 1 hole sideways onto <code>06L</code> (DIP-8 Pin 8 VCC), solder flush onto <code>06L</code>, then trim both leads flush with your <code>Model 170</code> cutters (wear safety glasses — save the clipped lead off-cut for Step 8!).</p>",
      "tip": "Bridging 05L↔06L on the Front Face creates the shortest possible decoupling path AND lets you solder the Back Red VCC wire cleanly to open pad 05L in Step 14 without ever melting the DIP-8 socket!",
      "expect": "0.1µF disc stands straight upright at Col 05 (Back 05K & 05I) clearing both DIP-8 and Col 04; Front shows a neat flush silver bridge from 05L to 06L.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            5,
            10
          ],
          "label": "05J GND",
          "color": "sky"
        },
        {
          "coord": [
            5,
            12
          ],
          "label": "05L VCC",
          "color": "red"
        },
        {
          "coord": [
            6,
            12
          ],
          "label": "06L P8↔05L",
          "color": "red"
        }
      ],
      "checkItems": [
        "Legs inserted into 05J (Back print 05K) and 05L (Back print 05I)",
        "Cap body left STANDING UPRIGHT (not bent toward DIP-8 or Col 04)",
        "Bridged Front tail of 05L flush onto 06L (Pin 8 VCC), soldered cleanly, trimmed flush & saved lead off-cut"
      ]
    },
    {
      "id": 5,
      "phase": "Phase 2 · Back Hardware",
      "title": "Step 5 — Back: 330Ω 1/4W Resistor + Front Bridge 10L↔09L",
      "side": "back",
      "variant": "12led",
      "tools": "DT9205A Multimeter · TNI-U TU-506 Pliers · Masking Tape · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses",
      "instr": "<p>Take one <strong>330Ω 1/4W blue 5-band metal-film resistor</strong> (<code>orange-orange-black-black-brown</code>, non-polarized). Verify on your <code>DT9205A</code> in the <code>2kΩ</code> range: it displays <strong><code>.325–.335</code></strong> (in kΩ! If your <code>DT9205A</code> variant omits a Hold button, read live while probing).</p>\n<p>Because the <code>6.3 mm</code> resistor body is snug inside a 3-hole (<code>7.62 mm</code>) span (<code>0.66 mm</code> per side), use <code>TU-506</code> pliers to bend both leads 90° tightly right against the blue end caps, and insert from the <strong>Back Face</strong> into Column <code>10</code>:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><code>10I</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 10L)</span> → Data OUT side (routes to LED 0 DIN in Step 13)</li>\n  <li><code>10L</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 10I)</span> → Data IN side (1 hole beside ATtiny Pin 5 PB0 at <code>09L</code> / Back <code>09I</code>)</li>\n</ul>\n<p><strong>Front-Side DATA Bridge (<code>10L ↔ 09L</code>):</strong> Tape flat, flip to Front, solder <code>10I</code> &amp; <code>10L</code>. <strong>BEFORE trimming the <code>10L</code> leg</strong>, bend its Front tail flat 1 hole sideways onto <code>09L</code> (DIP-8 Pin 5 PB0), solder flush onto <code>09L</code>, then trim both leads flush (save both stiff clipped lead off-cuts for Step 8!).</p>",
      "tip": "Now PB0 (09L) is ALREADY permanently linked to 330Ω IN (10L) via the flush Front bridge — zero Back-side soldering against the socket plastic!",
      "expect": "Blue 330Ω resistor sits flat between 10I (Back 10L) and 10L (Back 10I); Front shows a neat flush silver bridge from 10L to 09L.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            10,
            9
          ],
          "label": "10I OUT→DIN",
          "color": "amber"
        },
        {
          "coord": [
            10,
            12
          ],
          "label": "10L IN←PB0",
          "color": "amber"
        },
        {
          "coord": [
            9,
            12
          ],
          "label": "09L P5↔10L",
          "color": "amber"
        }
      ],
      "checkItems": [
        "Confirmed ~.325–.335 kΩ (~330 Ω) live on DT9205A (2kΩ range)",
        "Bent leads tightly 90° against end caps and seated flat in 10I (Back 10L) & 10L (Back 10I)",
        "Bridged Front tail of 10L flush onto 09L (Pin 5 PB0), trimmed flush & saved lead off-cuts"
      ]
    },
    {
      "id": 6,
      "phase": "Phase 2 · Back Hardware",
      "title": "Step 6 — Back: 1N4007 Voltage-Drop Diode (02N & 02Q)",
      "side": "back",
      "variant": "12led",
      "tools": "TNI-U TU-506 Pliers · Masking Tape · RELIFE 936 + 60/40 · Model 170 Flush Cutters · DT9205A · Safety Glasses",
      "instr": "<p>Take one <strong>1N4007 DO-41 axial diode</strong>. <strong>POLARITY IS CRITICAL:</strong> find the <strong>silver/grey ring (Cathode K)</strong> at one end.</p>\n<p>Bend its thick leads 90° with <code>TU-506</code> pliers and insert vertically from the <strong>Back Face</strong> into Column <code>02</code> (near the <strong>RIGHT edge</strong> in Back view, right beside <code>PY-4cm*6cm</code>):</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong><code>02N</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 02G)</span> (UPPER hole, toward keychain/top)</strong> ← <strong>Silver Cathode Band (K)</strong> facing UP</li>\n  <li><strong><code>02Q</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 02D)</span> (LOWER hole, toward bottom)</strong> ← <strong>Plain Black Anode (A)</strong> facing DOWN</li>\n</ul>\n<p>Seat it flat against the Back board, tape it, flip to Front, solder cleanly, and trim flush with <code>Model 170</code> cutters.</p>",
      "tip": "Verify on DT9205A in Diode mode (read live — displays millivolts!): RED probe on 02Q (Back 02D), BLACK probe on 02N (Back 02G) must read ~500–700 (mV); reversed reads \"1\" (OL).",
      "expect": "1N4007 seated flat at Col 02 (Back 02G & 02D) with silver stripe unmistakably pointing UP toward the keychain.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            2,
            14
          ],
          "label": "02N K(Band)",
          "color": "red"
        },
        {
          "coord": [
            2,
            17
          ],
          "label": "02Q A(Black)",
          "color": "purple"
        }
      ],
      "checkItems": [
        "Silver cathode stripe points UP into 02N (Back print 02G)",
        "Plain black anode end goes DOWN into 02Q (Back print 02D)",
        "Soldered on Front, trimmed flush, and DT9205A diode test reads ~500–700 mV forward"
      ]
    },
    {
      "id": 7,
      "phase": "Phase 2 · Back Hardware",
      "title": "Step 7 — Back: 470µF 10V Cap (14O & 14P — Keep Upright Until Step 19!)",
      "side": "back",
      "variant": "12led",
      "tools": "Sunshine ST-14S Tweezers · Masking Tape · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses",
      "instr": "<p>Take your compact black <strong>470µF 10V (6×11 mm)</strong> electrolytic capacitor — <strong>DO NOT grab the larger 100µF 100V Rubycon caps</strong> from your spare stock! <strong>POLARITY IS CRITICAL:</strong></p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong><code>14O</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 14F)</span> (UPPER hole)</strong> ← <strong>Longer leg (+)</strong> positive VCC side (NO stripe)</li>\n  <li><strong><code>14P</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 14E)</span> (LOWER hole)</strong> ← <strong>Shorter leg (−)</strong> marked by the pale grey stripe down the black can</li>\n</ul>\n<p><strong>IMPORTANT BUILD-ORDER FIX:</strong> Leave <strong><code>~2.5 mm</code> of exposed lead clearance</strong> on the Back face so it can fold cleanly later, and <strong>LEAVE IT STANDING UPRIGHT FOR NOW!</strong> Do <strong>NOT</strong> fold it flat yet — folding it flat in Step 7 covers <code>Col 13</code> and blocks your Step 14 &amp; Step 15 wiring access! We will gently fold it 90° flat UPWARD along <code>Col 14</code> at Step 19 right after Phase 3 wiring is done.</p>\n<p>Tape it upright, flip to Front, solder both legs cleanly, and trim flush with <code>Model 170</code> cutters.</p>",
      "tip": "Leaving ~2.5 mm of lead slack underneath the black rubber bung lets you solder to 14O/14P easily in Steps 14–15 AND fold the can smoothly 90° UPWARD in Step 19 without stressing the Front joints!",
      "expect": "Compact 470µF 10V black cylinder stands upright at Col 14 (Back 14F + / 14E −) with ~2.5 mm lead slack; Col 13 and COLOR pads 14R–14T stay 100% open.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            14,
            15
          ],
          "label": "14O + VCC",
          "color": "red"
        },
        {
          "coord": [
            14,
            16
          ],
          "label": "14P − GND",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Confirmed part is 470µF 10V (6×11 mm) — NOT 100µF 100V Rubycon!",
        "Long (+) leg in 14O (Back 14F); (−) stripe leg in 14P (Back 14E)",
        "Left ~2.5 mm lead slack, kept STANDING UPRIGHT for now, soldered on Front & trimmed flush"
      ]
    },
    {
      "id": 8,
      "phase": "Phase 2 · Back Hardware",
      "title": "Step 8 — Front: Solder 3 DIP-8 Breakout Bridges (07H/08H/09H) & Inspect All 19 Front Dots",
      "side": "front",
      "variant": "12led",
      "tools": "TE-801 Magnifier (3.5X/12X, needs 3× AAA) · RELIFE 936 + 60/40 · 3 Clipped Lead Off-Cuts · Sunshine ST-14S · Model 170 Cutters · Goot CP-2515 + AD-223 + DP-366D",
      "instr": "<p>Turn to the <strong>Front Face</strong> (keychain TOP-LEFT, rows <code>A → T</code>). Before mounting any Front parts, finish the final <strong>3 flush DIP-8 breakout bridges</strong> (so you NEVER have to solder against the socket plastic on the Back!):</p>\n<ol class=\"list-decimal ml-4 space-y-1\">\n  <li>Take <strong>3 short (~6 mm) clipped resistor/cap leads</strong> saved from Steps 4–6 (or stripped <code>30 AWG</code> core).</li>\n  <li>Push one piece through empty hole <strong><code>07H</code></strong> from the Back (leaving ~1.5 mm poking out the Back as a clean solder post), bend the Front end 1 hole DOWN flat onto <strong><code>07I</code></strong> (Pin 2 PB3), solder both pads flush on the Front, and trim!</li>\n  <li>Repeat for <strong><code>08H ↔ 08I</code></strong> (Pin 3 PB4) and <strong><code>09H ↔ 09I</code></strong> (Pin 4 GND). Notice all 3 parallel vertical bridges stay separated by a full 0.84 mm gap!</li>\n</ol>\n<p>Now inspect the entire Front under your <code>TE-801</code> magnifier (<code>3.5X / 12X</code> — install <code>3× AAA</code> batteries for the LED lamp): verify all <strong>19 Front solder dots</strong> (<code>16</code> back-part pins + <code>3</code> Row-H breakout posts) and all <strong>5 tiny flush bridges</strong> (<code>06L↔05L</code>, <code>09L↔10L</code>, <code>07I↔07H</code>, <code>08I↔08H</code>, <code>09I↔09H</code>) are shiny silver with zero unintended bridges!</p>",
      "tip": "Now is the easiest moment to fix any dull joint or unwanted bridge (tiny dot of AD-223 flux + Goot CP-2515 wick or Pro'sKit DP-366D pump) while the Front is wide open! Beep-test that 07H↔08H and 08H↔09H are OPEN (no bridge between neighbors!).",
      "expect": "Front face stays super clean and flat with 19 trimmed silver dots (16 back-part pins + 3 Row-H breakout posts) plus 5 tidy 1-hole flush DIP-8 breakout links (05L↔06L, 10L↔09L, 07H↔07I, 08H↔08I, 09H↔09I) and zero shorts.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "socket",
      "holes": [
        {
          "coord": [
            7,
            8
          ],
          "label": "07H P2→07H",
          "color": "purple"
        },
        {
          "coord": [
            8,
            8
          ],
          "label": "08H P3→08H",
          "color": "sky"
        },
        {
          "coord": [
            9,
            8
          ],
          "label": "09H P4→09H",
          "color": "sky"
        },
        {
          "coord": [
            7,
            9
          ],
          "label": "07I P2",
          "color": "purple"
        },
        {
          "coord": [
            8,
            9
          ],
          "label": "08I P3",
          "color": "sky"
        },
        {
          "coord": [
            9,
            9
          ],
          "label": "09I P4",
          "color": "sky"
        },
        {
          "coord": [
            6,
            9
          ],
          "label": "06I P1",
          "color": "slate"
        },
        {
          "coord": [
            6,
            12
          ],
          "label": "06L P8↔05L",
          "color": "red"
        },
        {
          "coord": [
            9,
            12
          ],
          "label": "09L P5↔10L",
          "color": "amber"
        },
        {
          "coord": [
            5,
            10
          ],
          "label": "05J C1",
          "color": "sky"
        },
        {
          "coord": [
            5,
            12
          ],
          "label": "05L C1",
          "color": "red"
        },
        {
          "coord": [
            10,
            9
          ],
          "label": "10I R1",
          "color": "amber"
        },
        {
          "coord": [
            10,
            12
          ],
          "label": "10L R1",
          "color": "amber"
        },
        {
          "coord": [
            2,
            14
          ],
          "label": "02N D1",
          "color": "red"
        },
        {
          "coord": [
            2,
            17
          ],
          "label": "02Q D1",
          "color": "purple"
        },
        {
          "coord": [
            14,
            15
          ],
          "label": "14O C2+",
          "color": "red"
        },
        {
          "coord": [
            14,
            16
          ],
          "label": "14P C2−",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Soldered 3 vertical Front breakout bridges: 07H↔07I, 08H↔08I, and 09H↔09I (posts protruding ~1.5 mm on Back)",
        "Confirmed Steps 4–5 bridges (05L↔06L and 10L↔09L) + all 19 Front dots (16 back-part + 3 breakout) under TE-801 magnifier",
        "Verified with DT9205A: 07H↔08H and 08H↔09H are OPEN (no sideways solder bridges!)"
      ]
    },
    {
      "id": 9,
      "phase": "Phase 3 · Front Controls & LEDs",
      "title": "Step 9 — Front: MODE Push Button (01R–04T · 7.62×5.08 mm Natural Fit)",
      "side": "front",
      "variant": "12led",
      "tools": "DT9205A Multimeter · TNI-U TU-506 Pliers · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses",
      "instr": "<p>Pick one <strong>4-pin through-hole <code>6×6×5.5 mm</code> tactile switch</strong> (<strong>DO NOT</strong> grab your 2-pin, right-angle, SMD <code>TS-6029A</code>, or giant <code>12×12</code> OMRON switches!). First beep-test it on <code>DT9205A</code> to confirm which two leg pairs <strong>ALWAYS beep</strong> unpressed.</p>\n<p><strong>Natural Mechanical Fit (<code>01R–04T</code>):</strong> A <code>6×6 mm</code> switch has <code>6.5 × 4.5 mm</code> leg spacing (exact breadboard trench width!). Gently nudge its legs slightly outward with <code>TU-506</code> pliers so they drop stress-free into the <strong><code>7.62 × 5.08 mm</code></strong> span at <strong>Front bottom-left (<code>01R–04T</code>)</strong>:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><code>01R</code> &amp; <code>04R</code> = always-bridged SIG pair (top row)</li>\n  <li><code>01T</code> &amp; <code>04T</code> = always-bridged GND pair (bottom row)</li>\n</ul>\n<p>Seat flat on the Front Face, flip to Back, tack 1 leg first to check squareness, solder all 4 legs, and <strong>trim <code>01T</code> dead flat</strong> with <code>Model 170</code> cutters (corner M2 hex nut sits just <code>0.35 mm</code> away in Step 21!).</p>",
      "tip": "Rotating the button 90° permanently shorts SIG to GND! Always confirm 04R↔04T is OPEN unpressed and BEEPS only while pressed.",
      "expect": "MODE button sits dead flat and stress-free at Front bottom-left (01R–04T); 01T Back joint trimmed ultra-flat for M2 nut clearance.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "front",
      "holes": [
        {
          "coord": [
            1,
            18
          ],
          "label": "01R SIG",
          "color": "purple"
        },
        {
          "coord": [
            4,
            18
          ],
          "label": "04R SIG",
          "color": "purple"
        },
        {
          "coord": [
            1,
            20
          ],
          "label": "01T GND",
          "color": "sky"
        },
        {
          "coord": [
            4,
            20
          ],
          "label": "04T GND",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Confirmed part is 4-pin through-hole 6×6×5.5 mm (NOT 2-pin/SMD/right-angle/OMRON)",
        "Beep-tested: 01R↔04R & 01T↔04T always beep; 04R↔04T beeps ONLY while held",
        "Seated flat at 01R–04T, soldered on Back, trimmed flush (01T dead flat!)"
      ]
    },
    {
      "id": 10,
      "phase": "Phase 3 · Front Controls & LEDs",
      "title": "Step 10 — Front: PWR ON/OFF Slide Switch (06S–08S)",
      "side": "front",
      "variant": "12led",
      "tools": "DT9205A Multimeter · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses",
      "instr": "<p>Insert your <strong>SS12D00G3 3-pin SPDT slide switch</strong> on the <strong>Front bottom-center (<code>06S–08S</code>)</strong> (remember Front Col <code>06</code> is misprinted as <code>90</code>!):</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><code>06S</code> = Pin 1 (<strong>OFF / NC</strong> — mechanical anchor only)</li>\n  <li><code>07S</code> = Pin 2 (<strong>COM</strong> — center common pin ← raw <code>BATT+</code>)</li>\n  <li><code>08S</code> = Pin 3 (<strong>ON</strong> — switched <code>+V</code> output → diode <code>02Q</code>)</li>\n</ul>\n<p>Seat the metal shell flat and level along Row S, flip to Back, tack center pin <code>07S</code> first, verify it's straight from the Front, then solder <code>06S</code> &amp; <code>08S</code> and trim flush.</p>",
      "tip": "Verify on DT9205A continuity: slid LEFT (toward 06S) → 07S↔08S is OPEN (PWR OFF). Slid RIGHT (toward 08S) → 07S↔08S BEEPS (PWR ON).",
      "expect": "Slide switch sits straight and centered along Row S between MODE and COLOR buttons; clicks crisply left/right.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "front",
      "holes": [
        {
          "coord": [
            6,
            19
          ],
          "label": "06S OFF(NC)",
          "color": "slate"
        },
        {
          "coord": [
            7,
            19
          ],
          "label": "07S COM",
          "color": "purple"
        },
        {
          "coord": [
            8,
            19
          ],
          "label": "08S ON(+V)",
          "color": "purple"
        }
      ],
      "checkItems": [
        "Switch seated flat and level at 06S, 07S, 08S on Front Face",
        "All 3 pins soldered cleanly on Back and trimmed flush",
        "Continuity test: 07S↔08S OPEN when left (OFF), BEEPS when right (ON)"
      ]
    },
    {
      "id": 11,
      "phase": "Phase 3 · Front Controls & LEDs",
      "title": "Step 11 — Front: COLOR Push Button (11R–14T · 7.62×5.08 mm Natural Fit)",
      "side": "front",
      "variant": "12led",
      "tools": "DT9205A Multimeter · TNI-U TU-506 Pliers · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses",
      "instr": "<p>Beep-test your second <strong>4-pin through-hole <code>6×6×5.5 mm</code> tactile switch</strong> just like Step 9, and gently nudge its legs to drop stress-free into the symmetric <strong>Front bottom-right (<code>11R–14T</code>)</strong>:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><code>11R</code> &amp; <code>14R</code> = always-bridged SIG pair (top row)</li>\n  <li><code>11T</code> &amp; <code>14T</code> = always-bridged GND pair (bottom row — <code>11T</code> sits just 1 hole from <code>BATT− 10T</code>!)</li>\n</ul>\n<p>Flip to Back, tack 1 pin, verify clean symmetry with MODE &amp; PWR from the Front, solder all 4 legs, and <strong>trim <code>14T</code> dead flat</strong> with <code>Model 170</code> cutters (corner M2 hex nut sits just <code>0.35 mm</code> away in Step 21!).</p>",
      "tip": "Look at the Front Face now: MODE (01R–04T) and COLOR (11R–14T) mirror symmetrically with PWR (06S–08S) neatly balanced in the center (centered on Col 07 on the even 14-col grid) and zero stressed switch legs!",
      "expect": "All 3 symmetric bottom controls sit dead flat and aligned on Front; 11R↔11T only beeps when pressed; 14T Back joint trimmed dead flat.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "front",
      "holes": [
        {
          "coord": [
            11,
            18
          ],
          "label": "11R SIG",
          "color": "purple"
        },
        {
          "coord": [
            14,
            18
          ],
          "label": "14R SIG",
          "color": "purple"
        },
        {
          "coord": [
            11,
            20
          ],
          "label": "11T GND",
          "color": "sky"
        },
        {
          "coord": [
            14,
            20
          ],
          "label": "14T GND",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Bridged pairs oriented horizontally (11R↔14R and 11T↔14T)",
        "Seated flat on Front at 11R–14T, soldered on Back, trimmed flush (14T dead flat!)"
      ]
    },
    {
      "id": 12,
      "phase": "Phase 3 · Front Controls & LEDs",
      "title": "Step 12 — Front: Place All 12 WS2812D-F5 LEDs (+3.0 mm Standoff)",
      "side": "front",
      "variant": "12led",
      "tools": "TNI-U TU-506 Pliers · 3.0 mm Cardboard Spacer · RELIFE 936 + 60/40 · Model 170 Flush Cutters · TE-801 Magnifier · Safety Glasses",
      "instr": "<p>Your <strong>verified 5mm RGB LED leg order</strong> (legs down, <strong>LONGEST leg on right-middle</strong>): <code>DIN (short) | GND (2nd long) | VDD +5V (LONGEST) | DOUT (short)</code>.</p>\n<p><strong>ONE Identical Bend Fits All 12 LEDs!</strong> Every LED on the heart shares the exact clockwise pin order (<code>DIN→GND→DOUT→VDD</code>), just rotated 0°/90°/180°/270°:</p>\n<ol class=\"list-decimal ml-4 space-y-0.5\">\n  <li>Hold each LED the same way (longest leg <code>VDD</code> right-middle). Grip ~2 mm below the dome with <code>TU-506</code> pliers and gently stagger <code>DIN</code> &amp; <code>VDD</code> slightly toward you, and <code>GND</code> &amp; <code>DOUT</code> slightly away into a tiny <code>2×2</code> square (zero crossed legs!).</li>\n  <li>Cut a uniform <strong><code>3.0 mm</code> cardboard spacer strip</strong> and slide it under each LED flange so every dome stands at the exact same height.</li>\n  <li>Use the <strong>LED Focus buttons below</strong> (or click any LED on the board) to drop in LEDs <code>0 → 11</code> one by one. <strong>Tack ONLY 1 leg first</strong>, flip to Front to verify it's laser-straight and level (re-melt that 1 leg to nudge if tilted!), then solder the other 3 pins in <strong>&lt;2 seconds each</strong> and trim flush with <code>Model 170</code> cutters.</li>\n</ol>",
      "tip": "Always double-check LONGEST leg = RED (VDD) and 2nd-longest = CYAN (GND) before soldering! Inspect Back joints under TE-801 so zero LED legs bridge adjacent holes.",
      "expect": "All 12 milky diffused LEDs stand laser-straight at an identical ~3.0 mm height above the Front Face forming a crisp symmetrical heart, with zero bridged Back pads.",
      "wireNet": null,
      "focusPartType": "led-5mm-rgb",
      "camera3d": "ledleg",
      "holes": [],
      "checkItems": [
        "Pre-bent LEDs identically ~2 mm below flange using TU-506 pliers",
        "Used a uniform 3.0 mm cardboard spacer strip under every LED flange",
        "Verified exact 4-hole orientation (Longest=VDD, 2nd=GND) for all 12 LEDs",
        "Tacked 1 leg → verified alignment on Front → soldered remaining 3 (<2s each) & trimmed flush"
      ]
    },
    {
      "id": 13,
      "phase": "Phase 4 · 30 AWG Wiring",
      "title": "Step 13 — Back Wire 1/4: Data Chain (30 AWG Yellow)",
      "side": "back",
      "variant": "12led",
      "tools": "TU-065A Stripper (light touch on 30 AWG PVC) · Model 170 Cutters · TE-801 (pad jaws w/ Kapton) · Sunshine ST-14S · MECHANIC AD-223 Flux · RELIFE 936 + 60/40 · DT9205A",
      "instr": "<p>Flip to <strong>Back View</strong> (Keychain TOP-RIGHT, <code>PY-4cm*6cm</code> on RIGHT). Pad your <code>TE-801</code> alligator jaws with Kapton tape so they don't scratch pads. Strip 2–3 mm ends of <strong>30 AWG Yellow</strong> (<code>B-30-1000</code> PVC) using a <strong>light touch</strong> on your <code>TU-065A</code> (don't nick the 0.25 mm core!), add a tiny dot of <code>AD-223</code> flux, pre-tin, and solder in <strong>&lt;1.5 s</strong> so PVC doesn't shrink back:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>Already Done on Front!</strong> ATtiny Pin 5 <code>09L</code> ↔ <code>330Ω IN 10L</code> was bridged cleanly on the Front in Step 5 — zero soldering near the socket plastic!</li>\n  <li><strong>Resistor to Heart:</strong> 330Ω OUT <code>10I</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 10L)</span> → route down Col <code>10.5</code> to <strong>LED 0 DIN</strong> <code>08P</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 08E)</span></li>\n  <li><strong>Heart Daisy-Chain (<code>LED 0 → LED 11</code> · <code>Front[Back print]</code>):</strong> wire each <code>DOUT → next DIN</code>:<br><span class=\"font-mono text-[10px] text-amber-300 break-words\">07Q[07D]→06O[06F], 05N[05G]→04L[04I], 03K[03J]→02I[02L], 01H[01M]→01E[01P], 02D[02Q]→04B[04S], 05A[05T]→07C[07R], 08D[08Q]→10A[10T], 11B[11S]→13D[13Q], 14E[14P]→14H[14M], 13I[13L]→12K[12J], 11L[11I]→10N[10G]</span></li>\n  <li>Leave the final LED's <code>DOUT</code> (<code>09O</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 09F)</span>) unconnected.</li>\n</ul>",
      "tip": "PVC Wire Guardrail: B-30-1000 has 80–105 °C PVC insulation (not high-temp Kynar). Hold the wire with Sunshine ST-14S tweezers, pre-tin the bare tip, and finish each joint in <1.5 s!",
      "expect": "Continuous insulated Yellow data chain lying flat on the Back from 330Ω OUT (10I / Back 10L) into LED 0 DIN (08P / Back 08E) and around all LEDs.",
      "wireNet": "data",
      "focusPartType": null,
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            10,
            9
          ],
          "label": "10I 330OUT",
          "color": "amber"
        },
        {
          "coord": [
            8,
            16
          ],
          "label": "08P L0·IN",
          "color": "amber"
        },
        {
          "coord": [
            6,
            15
          ],
          "label": "06O L1·IN",
          "color": "amber"
        },
        {
          "coord": [
            4,
            12
          ],
          "label": "04L L2·IN",
          "color": "amber"
        },
        {
          "coord": [
            2,
            9
          ],
          "label": "02I L3·IN",
          "color": "amber"
        },
        {
          "coord": [
            1,
            5
          ],
          "label": "01E L4·IN",
          "color": "amber"
        },
        {
          "coord": [
            4,
            2
          ],
          "label": "04B L5·IN",
          "color": "amber"
        },
        {
          "coord": [
            7,
            3
          ],
          "label": "07C L6·IN",
          "color": "amber"
        },
        {
          "coord": [
            10,
            1
          ],
          "label": "10A L7·IN",
          "color": "amber"
        },
        {
          "coord": [
            13,
            4
          ],
          "label": "13D L8·IN",
          "color": "amber"
        },
        {
          "coord": [
            14,
            8
          ],
          "label": "14H L9·IN",
          "color": "amber"
        },
        {
          "coord": [
            12,
            11
          ],
          "label": "12K L10·IN",
          "color": "amber"
        },
        {
          "coord": [
            10,
            14
          ],
          "label": "10N L11·IN",
          "color": "amber"
        },
        {
          "coord": [
            7,
            17
          ],
          "label": "07Q L0·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            5,
            14
          ],
          "label": "05N L1·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            3,
            11
          ],
          "label": "03K L2·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            1,
            8
          ],
          "label": "01H L3·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            2,
            4
          ],
          "label": "02D L4·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            5,
            1
          ],
          "label": "05A L5·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            8,
            4
          ],
          "label": "08D L6·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            11,
            2
          ],
          "label": "11B L7·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            14,
            5
          ],
          "label": "14E L8·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            13,
            9
          ],
          "label": "13I L9·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            11,
            12
          ],
          "label": "11L L10·OUT",
          "color": "yellow"
        }
      ],
      "checkItems": [
        "Confirmed Step 5 Front bridge 09L↔10L has continuity on DT9205A",
        "Wired 330Ω OUT (10I / Back 10L) cleanly to LED 0 DIN (08P / Back 08E)",
        "All 11 DOUT → DIN hops soldered neatly in Yellow (<1.5s/joint) from LED 0 through LED 11"
      ]
    },
    {
      "id": 14,
      "phase": "Phase 4 · 30 AWG Wiring",
      "title": "Step 14 — Back Wire 2/4: Inner VCC Bus (30 AWG Red)",
      "side": "back",
      "variant": "12led",
      "tools": "TU-065A Stripper · Model 170 Cutters · TE-801 (Kapton-padded) · Sunshine ST-14S · MECHANIC AD-223 · RELIFE 936 + 60/40 · DT9205A",
      "instr": "<p>Now wire the <strong>Inner Regulated VCC (+5.3V) Bus</strong> in <strong>30 AWG Red insulated wire</strong> (same Red spool for both 7-color and 4-color kits!):</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>Regulated input:</strong> 1N4007 Silver Cathode <code>02N</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 02G)</span> → inner LED <code>VDD</code> ring</li>\n  <li><strong>ATtiny85 + Decoupling (Zero Socket Melt!):</strong> Solder directly to open pad <code>0.1µF</code> <code>05L</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 05I)</span> (already bridged on Front to Pin 8 <code>06L</code> in Step 4!) ↔ inner VCC ring</li>\n  <li><strong>Bulk Cap (Direct Pad-to-Pad!):</strong> <code>470µF (+)</code> at <code>14O</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 14F)</span> (easily reachable while cap stands upright!) → directly to nearest LED <code>VDD</code> at <code>09N</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 09G)</span></li>\n  <li><strong>All LED VDD pads (<code>Front[Back print]</code>):</strong><br><span class=\"font-mono text-[10px] text-red-300 break-words\">L0:07P[07E], L1:06N[06G], L2:04K[04J], L3:02H[02M], L4:02E[02P], L5:05B[05S], L6:07D[07Q], L7:10B[10S], L8:13E[13P], L9:13H[13M], L10:11K[11J], L11:09N[09G]</span></li>\n</ul>",
      "tip": "NEVER bridge Red VCC directly to Raw Battery+ (07T / Back 07A) — regulated VCC MUST begin AFTER the 1N4007 silver cathode band (02N / Back 02G) so the diode drops 6V safely!",
      "expect": "Every LED VDD pin, ATtiny Pin 8 (06L via Front bridge 05L), 0.1µF (05L), 470µF+ (14O), and 1N4007 Cathode (02N) all beep together on DT9205A.",
      "wireNet": "vcc",
      "focusPartType": null,
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            2,
            14
          ],
          "label": "02N D1·K",
          "color": "red"
        },
        {
          "coord": [
            5,
            12
          ],
          "label": "05L 0.1µF+P8",
          "color": "red"
        },
        {
          "coord": [
            14,
            15
          ],
          "label": "14O 470µF+",
          "color": "red"
        },
        {
          "coord": [
            7,
            16
          ],
          "label": "07P L0",
          "color": "red"
        },
        {
          "coord": [
            6,
            14
          ],
          "label": "06N L1",
          "color": "red"
        },
        {
          "coord": [
            4,
            11
          ],
          "label": "04K L2",
          "color": "red"
        },
        {
          "coord": [
            2,
            8
          ],
          "label": "02H L3",
          "color": "red"
        },
        {
          "coord": [
            2,
            5
          ],
          "label": "02E L4",
          "color": "red"
        },
        {
          "coord": [
            5,
            2
          ],
          "label": "05B L5",
          "color": "red"
        },
        {
          "coord": [
            7,
            4
          ],
          "label": "07D L6",
          "color": "red"
        },
        {
          "coord": [
            10,
            2
          ],
          "label": "10B L7",
          "color": "red"
        },
        {
          "coord": [
            13,
            5
          ],
          "label": "13E L8",
          "color": "red"
        },
        {
          "coord": [
            13,
            8
          ],
          "label": "13H L9",
          "color": "red"
        },
        {
          "coord": [
            11,
            11
          ],
          "label": "11K L10",
          "color": "red"
        },
        {
          "coord": [
            9,
            14
          ],
          "label": "09N L11",
          "color": "red"
        }
      ],
      "checkItems": [
        "1N4007 Cathode (02N / Back 02G) tied into inner Red VCC bus",
        "Open pad 05L (Back 05I — Front-bridged to Pin 8 06L) tied into Red VCC bus",
        "470µF (+) (14O / Back 14F) wired directly to 09N (Back 09G)",
        "All 12 LED VDD pins connected together & verified with DT9205A continuity"
      ]
    },
    {
      "id": 15,
      "phase": "Phase 4 · 30 AWG Wiring",
      "title": "Step 15 — Back Wire 3/4: Outer GND Bus (30 AWG Black · 4-Color: Blue)",
      "side": "back",
      "variant": "12led",
      "tools": "TU-065A Stripper · Model 170 Cutters · TE-801 (Kapton-padded) · Sunshine ST-14S · MECHANIC AD-223 · RELIFE 936 + 60/40 · DT9205A",
      "instr": "<p>Wire the <strong>Outer GND (0V) Bus</strong> in <strong>30 AWG Black</strong> <span class=\"text-sky-300 font-semibold\">(4-color spool kit: use BLUE for ALL GND wires!)</span>:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>Bottom Ground Tie:</strong> <code>BATT−</code> <code>10T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 10A)</span> → 1-hole jump to <code>COLOR GND</code> <code>11T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 11A)</span> / <code>14T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 14A)</span> → <code>470µF (−)</code> <code>14P</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 14E)</span> → <code>LED 0 GND</code> <code>08Q</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 08D)</span></li>\n  <li><strong>MODE GND Tie:</strong> <code>MODE GND</code> <code>04T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 04A)</span> → route via Col <code>05</code> (around <code>04R</code>!) → <code>LED 1 GND</code> <code>05O</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 05F)</span></li>\n  <li><strong>ATtiny85 Pin 4 + Decoupling (Via Open Breakout Post <code>09H</code>!):</strong> Solder to your Step 8 breakout post <code>09H</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 09M)</span> (Front-bridged to Pin 4 <code>09I</code>), route neatly <strong>above Row H (along Row G / Back Row N)</strong> clearing <code>07H/08H</code> → <code>0.1µF</code> <code>05J</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 05K)</span> → outer GND bus, then <strong>trim the <code>09H</code> Back post dead-flush (&lt;0.8 mm)</strong> so it sits flat under Step 19 Kapton!</li>\n  <li><strong>Outer Heart GND Ring (<code>Front[Back print]</code>):</strong><br><span class=\"font-mono text-[10px] text-sky-300 break-words\">L0:08Q[08D], L1:05O[05F], L2:03L[03I], L3:01I[01L], L4:01D[01Q], L5:04A[04T], L6:08C[08R], L7:11A[11T], L8:14D[14Q], L9:14I[14L], L10:12L[12I], L11:10O[10F]</span></li>\n</ul>",
      "tip": "Note for 4-color spool builders: Blue = GND throughout this build! (In Step 16 we use Green for both MODE & COLOR buttons so Blue NEVER clashes with GND.) Keep 09H → 05J routed cleanly above 07H/08H!",
      "expect": "10T (BATT−), both buttons GND (04T, 11T, 14T), 470µF− (14P), 0.1µF (05J), ATtiny Pin 4 breakout (09H / Front 09I), and all LED GND pins beep together.",
      "wireNet": "gnd",
      "focusPartType": null,
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            10,
            20
          ],
          "label": "10T BATT−",
          "color": "sky"
        },
        {
          "coord": [
            11,
            20
          ],
          "label": "11T CLR·G",
          "color": "sky"
        },
        {
          "coord": [
            14,
            20
          ],
          "label": "14T CLR·G",
          "color": "sky"
        },
        {
          "coord": [
            14,
            16
          ],
          "label": "14P 470µF−",
          "color": "sky"
        },
        {
          "coord": [
            4,
            20
          ],
          "label": "04T MOD·G",
          "color": "sky"
        },
        {
          "coord": [
            5,
            10
          ],
          "label": "05J 0.1µF",
          "color": "sky"
        },
        {
          "coord": [
            9,
            8
          ],
          "label": "09H P4·BRK",
          "color": "sky"
        },
        {
          "coord": [
            8,
            17
          ],
          "label": "08Q L0",
          "color": "sky"
        },
        {
          "coord": [
            5,
            15
          ],
          "label": "05O L1",
          "color": "sky"
        },
        {
          "coord": [
            3,
            12
          ],
          "label": "03L L2",
          "color": "sky"
        },
        {
          "coord": [
            1,
            9
          ],
          "label": "01I L3",
          "color": "sky"
        },
        {
          "coord": [
            1,
            4
          ],
          "label": "01D L4",
          "color": "sky"
        },
        {
          "coord": [
            4,
            1
          ],
          "label": "04A L5",
          "color": "sky"
        },
        {
          "coord": [
            8,
            3
          ],
          "label": "08C L6",
          "color": "sky"
        },
        {
          "coord": [
            11,
            1
          ],
          "label": "11A L7",
          "color": "sky"
        },
        {
          "coord": [
            14,
            4
          ],
          "label": "14D L8",
          "color": "sky"
        },
        {
          "coord": [
            14,
            9
          ],
          "label": "14I L9",
          "color": "sky"
        },
        {
          "coord": [
            12,
            12
          ],
          "label": "12L L10",
          "color": "sky"
        },
        {
          "coord": [
            10,
            15
          ],
          "label": "10O L11",
          "color": "sky"
        }
      ],
      "checkItems": [
        "BATT− (10T / Back 10A) → 11T → 14T → 470µF− (14P) → LED 0 GND (08Q) linked in Black (4-col: Blue)",
        "MODE GND (04T / Back 04A) routed via Col 05 (clearing 04R) to LED 1 GND (05O / Back 05F)",
        "DIP-8 Pin 4 breakout post 09H (Back 09M) routed above Row H to 0.1µF (05J) & outer GND ring, then 09H post trimmed dead-flush (<0.8 mm)",
        "All 12 LED GND pins connected around outer ring & verified with DT9205A"
      ]
    },
    {
      "id": 16,
      "phase": "Phase 4 · 30 AWG Wiring",
      "title": "Step 16 — Back Wire 4/4: 6V, Buttons & Battery Pigtails (Solder Pigtails NOW!)",
      "side": "back",
      "variant": "12led",
      "tools": "TU-065A Stripper · Model 170 Cutters · TE-801 (Kapton-padded) · Sunshine ST-14S · MECHANIC AD-223 · RELIFE 936 + 60/40 · Kapton Tape · DT9205A",
      "instr": "<p>Solder the final <strong>4 control / 6V wires</strong> PLUS your <strong>2 battery pigtails</strong> now <span class=\"text-emerald-300 font-semibold\">(4-color spool kit: Red = 6V &amp; BATT+, Blue = BATT−, Green = BOTH buttons — never use Blue for COLOR!)</span>:</p>\n<ol class=\"list-decimal ml-4 space-y-0.5\">\n  <li><strong>WHITE <em>(4-col: RED)</em> — Raw 6V → Switch COM:</strong> <code>07T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 07A)</span> → <code>07S</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 07B)</span> (1-hole jump)</li>\n  <li><strong>WHITE <em>(4-col: RED)</em> — Switched 6V → Diode:</strong> <code>08S</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 08B)</span> → <code>02Q</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 02D)</span> (1N4007 plain black Anode, clearing <code>04R</code> &amp; <code>06S</code>)</li>\n  <li><strong>PURPLE <em>(4-col: GREEN)</em> — MODE Signal:</strong> <code>04R</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 04C)</span> → route cleanly up Col <code>4.55</code> → breakout post <code>07H</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 07M)</span> (Front-bridged to Pin 2 <code>07I</code>)</li>\n  <li><strong>BLUE <em>(4-col: GREEN)</em> — COLOR Signal:</strong> <code>11R</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 11C)</span> → route up Col <code>10.5</code> above Row H → breakout post <code>08H</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 08M)</span> (Front-bridged to Pin 3 <code>08I</code>)</li>\n  <li><strong>TRIM <code>07H</code>/<code>08H</code>/<code>09H</code> POSTS DEAD-FLUSH NOW:</strong> Because the pushed-out Top <code>23 mm</code> CR2032 holder rim in Step 20 reaches <code>+6.57 mm</code> (overlapping the upper edge of Row H pads!), snip all three Back breakout posts (<code>07H</code>, <code>08H</code>, <code>09H</code>) <strong>dead-flush (&lt;0.8 mm)</strong> with your <code>Model 170</code> cutters right after soldering!</li>\n  <li><strong>BATTERY PIGTAILS NOW (Makes Step 17 Testing 100% Safe Without Alligator Clips!):</strong> Solder two <strong>~6 cm</strong> flying leads routed out the <strong>LEFT edge (Col 14 side in Back view)</strong> and tack them down with a small strip of Kapton tape for strain-relief:\n    <br>— <strong>WHITE <em>(4-col: RED)</em> ~6 cm</strong> → <code>07T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 07A)</span> (<code>BATT+</code>)\n    <br>— <strong>BLACK <em>(4-col: BLUE)</em> ~6 cm</strong> → <code>10T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 10A)</span> (<code>BATT−</code>)</li>\n</ol>",
      "tip": "Soldering the 07T/10T pigtails right now prevents ever trying to hold bare 6V wires 7.62 mm apart during Step 17! A small Kapton strain-relief strip stops the solid 0.25 mm 30 AWG PVC cores from snapping at the solder joint.",
      "expect": "All 4 control/6V paths connected cleanly to open breakout posts 07H & 08H (zero socket touches!), plus two ~6 cm strain-relieved battery pigtails exiting the Left edge.",
      "wireNet": "ctrl",
      "focusPartType": null,
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            7,
            20
          ],
          "label": "07T BATT+",
          "color": "slate"
        },
        {
          "coord": [
            7,
            19
          ],
          "label": "07S SW·COM",
          "color": "slate"
        },
        {
          "coord": [
            8,
            19
          ],
          "label": "08S SW·ON",
          "color": "slate"
        },
        {
          "coord": [
            2,
            17
          ],
          "label": "02Q D1·A",
          "color": "slate"
        },
        {
          "coord": [
            4,
            18
          ],
          "label": "04R MOD·SIG",
          "color": "purple"
        },
        {
          "coord": [
            7,
            8
          ],
          "label": "07H P2·BRK",
          "color": "purple"
        },
        {
          "coord": [
            11,
            18
          ],
          "label": "11R CLR·SIG",
          "color": "sky"
        },
        {
          "coord": [
            8,
            8
          ],
          "label": "08H P3·BRK",
          "color": "sky"
        },
        {
          "coord": [
            10,
            20
          ],
          "label": "10T BATT−",
          "color": "sky"
        }
      ],
      "checkItems": [
        "07T (Back 07A) jumped to 07S (Back 07B) and 08S (Back 08B) wired to 02Q (Back 02D) in White (4-col: Red)",
        "04R (MODE SIG / Back 04C) wired to breakout post 07H (Back 07M) in Purple (4-col: Green)",
        "11R (COLOR SIG / Back 11C) wired to breakout post 08H (Back 08M) in Blue (4-col: Green)",
        "Trimmed all 3 Back breakout posts (07H, 08H, 09H) dead-flush (<0.8 mm) with Model 170 cutters so Top CR2032 holder sits flat",
        "Soldered ~6 cm pigtails to 07T (White / 4-col Red) & 10T (Black / 4-col Blue) with Kapton strain-relief"
      ]
    },
    {
      "id": 17,
      "phase": "Phase 5 · Bench Tests & MCU",
      "title": "Step 17 — Mandatory Multimeter Safety Checks (Socket Still Empty!)",
      "side": "back",
      "variant": "12led",
      "tools": "DT9205A Multimeter (read live; Auto Power Off ~15 min) · TE-801 Magnifier · Arduino Uno R3 (5.0V safe bench power) · Rework Kit if needed",
      "instr": "<p><strong>DO NOT skip this step!</strong> With the DIP-8 socket still empty and NO power attached, run all 4 checks on your <code>DT9205A</code> (remember: <code>DT9205A</code> auto-powers off after ~15 min — read the LCD live while holding probes!):</p>\n<ol class=\"list-decimal ml-4 space-y-1\">\n  <li><strong>Zero VCC↔GND Short (Probe Polarity Matters!):</strong> Continuity/Diode mode — <strong>RED on <code>02N</code> (Back <code>02G</code>, VCC)</strong> and <strong>BLACK on <code>10T</code> (Back <code>10A</code>, GND)</strong>. After a brief &lt;0.5s chirp as <code>470µF</code> charges, it must stay <strong>SILENT</strong> (reversing probes forward-biases WS2812 ESD diodes!).</li>\n  <li><strong>Switch Isolation:</strong> Probes on <code>07T</code> (Back <code>07A</code>) &amp; <code>02Q</code> (Back <code>02D</code>): <strong>OPEN / silent</strong> with PWR left (OFF); <strong>BEEPS</strong> with PWR right (ON).</li>\n  <li><strong>Diode Polarity:</strong> Diode mode — RED on <code>02Q</code> (Back <code>02D</code>), BLACK on <code>02N</code> (Back <code>02G</code>) reads <strong><code>500–700</code> (mV)</strong>; reversed reads <code>1</code> (OL).</li>\n  <li><strong>Safe Empty-Socket Power Test (Probe EXPOSED FRONT Dots — NEVER Jam Probes Into Socket Leaves!):</strong>\n    <br>• Set <strong>PWR OFF FIRST</strong> (testing OFF <em>after</em> ON shows residual <code>0.8–1.8 V</code> while <code>470µF</code> bleeds down over several seconds!).\n    <br>• <strong>Recommended safe bench power:</strong> Connect your <code>Arduino Uno R3</code> <strong><code>5V</code></strong> pin to the <code>07T</code> pigtail and <strong><code>GND</code></strong> to the <code>10T</code> pigtail (<strong>NEVER wire 4×AA alkaline directly!</strong>).\n    <br>• Probe the <strong>exposed Front solder dots <code>06L</code> (Pin 8 VCC) &amp; <code>09I</code> (Pin 4 GND)</strong> on 20V DC: must read <strong><code>0.00 V</code> with PWR OFF</strong>, and <strong><code>~4.2–4.4 V</code> with PWR ON</strong>!\n    <br>• <em>Fresh CR2032 Idle Note:</em> Fresh blister-pack <code>2× Energizer ECR2032</code> (<code>V_oc ≈ 6.5 V</code>) with an empty socket (~7 mA) briefly read <code>~5.4–5.7 V</code> (above WS2812D-F5 <code>5.30 V</code> &amp; ATtiny85 <code>5.50 V</code> max; up to <code>6.0 V</code> on low-Iq V6 LEDs!). Keep any empty-socket coin-cell check &lt;5 s — once the flashed MCU runs LEDs (≥20 mA), loaded <code>V_rail</code> drops immediately below <code>5.2 V</code>!</li>\n</ol>",
      "tip": "If Check #1 beeps continuously (RED on 02N, BLACK on 10T), STOP and inspect every pad under your TE-801 magnifier! Always probe Front dots 06L/09I — jamming probes into DIP-8 socket holes permanently bends the spring leaves.",
      "expect": "No VCC↔GND short, switch isolates cleanly, diode reads 500–700 mV, and Front dots 06L↔09I read 0.00 V (PWR OFF first) and ~4.2–4.4 V from Uno 5V (PWR ON).",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            2,
            14
          ],
          "label": "02N VCC(K)",
          "color": "red"
        },
        {
          "coord": [
            10,
            20
          ],
          "label": "10T BATT−",
          "color": "sky"
        },
        {
          "coord": [
            7,
            20
          ],
          "label": "07T BATT+",
          "color": "purple"
        },
        {
          "coord": [
            2,
            17
          ],
          "label": "02Q SW→D1",
          "color": "purple"
        },
        {
          "coord": [
            6,
            12
          ],
          "label": "06L Front P8",
          "color": "red"
        },
        {
          "coord": [
            9,
            9
          ],
          "label": "09I Front P4",
          "color": "sky"
        }
      ],
      "checkItems": [
        "RED on 02N (Back 02G) & BLACK on 10T (Back 10A) stays SILENT after <0.5s cap chirp",
        "07T ↔ 02Q is OPEN with PWR OFF and BEEPS with PWR ON",
        "Diode forward reads 500–700 (mV) (02Q→02N), reverse reads 1 / OL",
        "Tested PWR OFF (0.00 V) FIRST, then PWR ON (~4.2–4.4 V via Arduino Uno 5V pigtails) probing Front dots 06L↔09I"
      ]
    },
    {
      "id": 18,
      "phase": "Phase 5 · Bench Tests & MCU",
      "title": "Step 18 — Flash & Insert ATtiny85-20U Into Back Socket",
      "side": "back",
      "variant": "12led",
      "tools": "Arduino Uno R3 + USB Cable · 400-pt Breadboard + Jumpers · 10µF 50V Cap (NOT 470µF/100µF!) · Flat Bench · Sunshine ST-14S (PWR OFF!)",
      "instr": "<p>Slide <strong>PWR OFF</strong> and disconnect test power from the pigtails.</p>\n<p><strong>1. Flash on Breadboard First (Arduino as ISP):</strong> Place the <code>10µF 50V</code> cap across Uno <code>RESET (+)</code> &amp; <code>GND (−)</code> (<em>NOT</em> the 470µF or 100µF Rubycon!), select <strong>Board: <code>ATtiny25/45/85 (No bootloader)</code></strong>, <strong>Chip: <code>ATtiny85</code></strong>, <strong>Clock: <code>8 MHz (internal)</code></strong>, and <strong>B.O.D. Level: <code>B.O.D. Enabled (2.7V)</code></strong>, run <strong>Tools → Burn Bootloader</strong> ONCE, then upload <code>firmware/heart_keychain_12led/heart_keychain_12led.ino</code> (breadboard-verified <strong><code>NEO_RGB</code></strong> + CR2032-safe <code>MODE_CAP[6]</code>).</p>\n<p><strong>2. Seat Chip Into Back Socket:</strong> Gently press the 8 legs straight against a flat table if splayed. <strong>Check the Pin 1 Dot!</strong> Real <code>ATtiny85-20U</code> packages use a <strong>circular Pin 1 dot</strong> (and may not have a deep half-moon cutout on the chip itself) — align that <strong>Pin 1 dot to <code>06I</code> (Back print <code>06L</code> — TOP-RIGHT corner of the chip in Back View, matching the socket's RIGHT notch!)</strong>, and press evenly into <code>06I–09L</code>.</p>",
      "tip": "Sunshine ST-14S steel tweezers are CONDUCTIVE — never touch pins while powered! Before Step 19 taping, do a live bench smoke test using Arduino Uno 5V on the 07T/10T pigtails (PWR ON → ~4.3 V): confirm all LEDs pulse Hot Neon Pink and BOTH MODE & COLOR buttons cycle cleanly!",
      "expect": "ATtiny85-20U seated flush in 06I–09L with Pin 1 dot at 06I (Back 06L, TOP-RIGHT matching socket notch), zero bent legs, and quick Uno 5V bench test lights all LEDs Pink with both buttons working.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "socket",
      "holes": [
        {
          "coord": [
            6,
            9
          ],
          "label": "06I P1(Notch)",
          "color": "cyan"
        },
        {
          "coord": [
            7,
            9
          ],
          "label": "07I P2",
          "color": "purple"
        },
        {
          "coord": [
            8,
            9
          ],
          "label": "08I P3",
          "color": "purple"
        },
        {
          "coord": [
            9,
            9
          ],
          "label": "09I P4",
          "color": "sky"
        },
        {
          "coord": [
            9,
            12
          ],
          "label": "09L P5",
          "color": "amber"
        },
        {
          "coord": [
            8,
            12
          ],
          "label": "08L P6",
          "color": "slate"
        },
        {
          "coord": [
            7,
            12
          ],
          "label": "07L P7",
          "color": "slate"
        },
        {
          "coord": [
            6,
            12
          ],
          "label": "06L P8",
          "color": "red"
        }
      ],
      "checkItems": [
        "Flashed ATtiny85 with Clock=8 MHz (internal), B.O.D.=Enabled (2.7V), Burn Bootloader run once, NEO_RGB verified",
        "PWR OFF and pigtails disconnected before inserting chip",
        "Chip Pin 1 dot is at 06I (Back print 06L, TOP-RIGHT in Back View matching socket notch on Col 06 side)",
        "All 8 legs seated cleanly; live Uno 5V bench test passed (all LEDs Pink + MODE & COLOR work!)"
      ]
    },
    {
      "id": 19,
      "phase": "Phase 6 · Power & Armor",
      "title": "Step 19 — Fold 470µF UP, IPA Flux Cleanup & Trimmed Split Kapton",
      "side": "back",
      "variant": "12led",
      "tools": "90–99% IPA + Cotton Swabs · Kapton Tape 20 mm · Scissors + Thin Plastic Sheet (0.3 mm blister for M2×16, or gift card for M2×20)",
      "instr": "<p><strong>1. Gently Fold <code>470µF</code> Cap 90° Flat UPWARD NOW:</strong> With Phase 3 wiring complete and tested, gently bend the <code>470µF 10V</code> black cylinder <strong>90° flat UPWARD along Column 14 (Rows O → K / Back Rows F → J)</strong>! <strong>NEVER bend downward</strong> (that blocks COLOR button <code>14R–14T</code> and the bottom holder tab).</p>\n<p><strong>2. Verify Pigtails &amp; Scrub Flux:</strong> Confirm both ~6 cm pigtails (<code>07T</code> White/Red, <code>10T</code> Black/Blue) are intact. Scrub all brown rosin and pale-amber <code>AD-223</code> flux off the Back (and Front) with <strong>90–99% IPA</strong> + cotton swabs; let dry completely.</p>\n<p><strong>3. Trimmed Split Kapton + Thin Rigid Plastic Shields:</strong> Apply <strong>2 overlapping layers of 20 mm Kapton tape</strong> + cut rigid plastic over two zones (keeping both pigtails poking out the LEFT edge with Kapton strain-relief):</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>Top Zone:</strong> Full width <code>Cols 01–14</code>, Front <code>Rows A–H</code> (Back <code>T–M</code>).</li>\n  <li><strong>Bottom Zone (TRIMMED NARROWER!):</strong> Trim Kapton &amp; plastic to <strong><code>Cols 03–13</code></strong> (<code>~25 mm</code> wide, Front <code>Rows M–T</code> / Back <code>H–A</code>) so it sits cleanly <strong>BETWEEN <code>1N4007</code> (Col 02) and <code>470µF</code> (Col 14)</strong> without overlapping the DIP-8 socket!</li>\n  <li><strong>LEAVE CENTER BAY OPEN:</strong> Keep <code>Rows I–L</code> (Back <code>L–I</code>) completely uncovered so you can pop out the ATtiny85 anytime!</li>\n</ul>",
      "tip": "Stack Height Tip for Step 21: If you want to use your owned M2×16 mm screws for the acrylic backplate, cut the insulating shields from thin ~0.3 mm clear plastic (blister pack / binder divider) instead of a thick 0.76 mm gift card!",
      "expect": "470µF folded flat UPWARD along Col 14, flux-free board, Top (A–H) & trimmed Bottom (Cols 03–13, M–T) Kapton + plastic shields in place, center socket open, and both strain-relieved pigtails emerging left.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            14,
            15
          ],
          "label": "14O Fold 470µF ↑",
          "color": "red"
        },
        {
          "coord": [
            7,
            20
          ],
          "label": "07T BATT+ Lead",
          "color": "slate"
        },
        {
          "coord": [
            10,
            20
          ],
          "label": "10T BATT− Lead",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Folded 470µF cap gently 90° flat UPWARD along Col 14 (clearing 14R–14T)",
        "Scrubbed all rosin & AD-223 flux clean with 90–99% IPA and dried completely",
        "Applied 2× Kapton + thin plastic on Top (A–H) and trimmed Bottom (Cols 03–13, M–T); center socket bay (I–L) open",
        "Both ~6 cm pigtails (07T White/Red, 10T Black/Blue) emerge cleanly with Kapton strain-relief"
      ]
    },
    {
      "id": 20,
      "phase": "Phase 6 · Power & Armor",
      "title": "Step 20 — Prep & Mount 23 mm CR2032 Holders, Series Wire & Live Coin-Cell Test",
      "side": "back",
      "variant": "12led",
      "tools": "DT9205A · TNI-U TU-506 Pliers · TE-801 (Kapton-padded) · Sunshine ST-14S · RELIFE 936 + 60/40 + AD-223 · Kapton Tape 20 mm (MANDATORY underside!) · Double-Sided Tape",
      "instr": "<p><strong>1. Prep &amp; Solder Both <code>23 mm × 8.0 mm</code> CR2032 Holders BEFORE Sticking Down:</strong> Your holders have a short <code>−</code> blade pin right next to <strong>two flush metal clinch dots</strong> on the underside, plus a <code>+</code> pin under the rectangular tab:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>Verify polarity first:</strong> Pop one <code>ECR2032</code> in and probe with <code>DT9205A</code> (20V DC): RED on rectangular tab pin (<code>+</code>), BLACK on recessed pin (<code>−</code>) → <code>+3.2–3.3 V</code>. <strong>Remove cells before soldering!</strong></li>\n  <li><strong>Bend both pins 90° flat radially OUTWARD past the circular rim ONCE ONLY</strong> with <code>TU-506</code> pliers (never bend back and forth or twist!) so the ~0.8–1.0 mm soldered wire joints sit outside the center adhesive pad and never lift the holder off thin <code>0.3 mm</code> tape!</li>\n  <li><strong>Solder wires first</strong> in your Kapton-padded <code>TE-801</code> (tiny dot of <code>AD-223</code> flux, <strong>&lt;2 s</strong> per pin so plastic doesn't soften!):\n    <br>— <strong>GREEN (Series Link):</strong> Top Holder (<code>+</code>) → Bottom Holder (<code>−</code>)\n    <br>— <strong>WHITE <em>(4-col: RED)</em> Pigtail (from <code>07T</code>):</strong> → Bottom Holder (<code>+</code>)\n    <br>— <strong>BLACK <em>(4-col: BLUE)</em> Pigtail (from <code>10T</code>):</strong> → Top Holder (<code>−</code>) <em>(route cleanly INSIDE the <code>470µF</code> cylinder, not over it!)</em></li>\n  <li><strong>MANDATORY FULL-UNDERSIDE KAPTON:</strong> Cover the <strong>ENTIRE bottom face</strong> of each holder with 20 mm Kapton tape — insulating BOTH bent pins AND the two flush <code>−</code> metal clinch dots!</li>\n</ul>\n<p><strong>2. Mount Pushed Right Up to PCB Edges (Creates a ~13.0–13.2 mm Center Bay!):</strong> Stick double-sided tape (~0.3 mm thin tape for <code>M2×16 mm</code> screws, or 0.8–1.0 mm foam tape if upgrading to <code>M2×20 mm</code>) to each holder and mount:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>CRITICAL ALIGNMENT:</strong> Push BOTH holders out to <strong><code>~0.5 mm</code> from the Top &amp; Bottom PCB edges</strong> (overlapping the unused oval edge pads — still <code>6.1 mm</code> clear of keyring &amp; M2 nuts!). Do <strong>NOT</strong> align Top Holder down at Row A, or it will creep onto the DIP-8 socket!</li>\n  <li><strong>Top Holder:</strong> Rectangular <code>+</code> tab pointing <strong>RIGHT in Back view (Col 01 side)</strong>.</li>\n  <li><strong>Bottom Holder:</strong> Rectangular <code>+</code> tab pointing <strong>LEFT in Back view (Col 14 side, safely below <code>14P</code>)</strong>.</li>\n</ul>\n<p><strong>3. Snap in 2× Energizer <code>ECR2032</code> cells</strong> (<code>+</code> side facing up/out), flip to Front, and slide <strong>PWR ON</strong>!</p>",
      "tip": "Dry-fit both holders first to confirm ~1.5 mm breathing room on BOTH sides of the 10.16 mm DIP-8 socket (~13.0–13.2 mm bay)! If colors look swapped on a different LED batch, pop the ATtiny85 from the open Back socket and toggle NEO_RGB ↔ NEO_GRB in the Sketch tab.",
      "expect": "Both 23 mm CR2032 holders sit pushed ~0.5 mm to Top/Bottom edges with full underside Kapton & open ~13 mm center bay; all 12 LEDs pulse Hot Neon Pink and MODE & COLOR buttons respond crisply.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            7,
            20
          ],
          "label": "07T BATT+",
          "color": "red"
        },
        {
          "coord": [
            10,
            20
          ],
          "label": "10T BATT−",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Bent both pins 90° flat radially outward past the rim ONCE ONLY, soldered <2s with AD-223, and taped Kapton across ENTIRE underside (covering flush − clinch dots!)",
        "Pushed both holders ~0.5 mm from Top & Bottom PCB edges (+ tabs RIGHT top / LEFT bottom), verifying ~13 mm open socket bay",
        "Series wiring verified: Green Top(+)→Bot(−), White/Red 07T→Bot(+), Black/Blue 10T→Top(−) routed clear of 470µF",
        "Inserted 2× Energizer ECR2032 (+ out); PWR ON → Pink Heartbeat glows & MODE + COLOR buttons work!"
      ]
    },
    {
      "id": 21,
      "phase": "Phase 6 · Power & Armor",
      "title": "Step 21 — Optional Acrylic Back Armor (3× M2 Screws + 9× Nuts) & Finish!",
      "side": "back",
      "variant": "12led",
      "tools": "PH0/PH1 Phillips Screwdriver · Sunshine ST-14S Tweezers or TNI-U TU-506 Pliers",
      "instr": "<p>Protect your Back electronics inside your pocket with a <strong><code>4×6 cm × 2 mm</code> clear laser-cut acrylic backplate</strong> using <strong>3× M2 screws + 9× M2 hex nuts</strong> (<strong>DO NOT</strong> use your <code>12mm×3mm</code> nylon standoffs — their 3 mm bore won't fit 2.2 mm holes and 12 mm is too tall!):</p>\n<p><strong>Which 3 Corners?</strong> Leave the <strong>Keyring corner OPEN</strong> (Front Top-Left / Back Top-Right) and install screws on the <strong>other 3 corners</strong> (Front Top-Right, Bottom-Left, Bottom-Right).</p>\n<p><strong>Exact Stack Height Check (Honest Math — 8.0 mm Holders!):</strong></p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>Max rear gap on <code>M2×16 mm</code>:</strong> <code>16.0 − 1.6 (PCB) − 2.0 (acrylic) − 1.6 (Nut 3) =</code> <strong><code>10.80 mm</code></strong>.</li>\n  <li><strong>Thin Stack (fits owned <code>M2×16 mm</code>):</strong> <code>1.2 mm</code> wires/Kapton + <code>0.3 mm</code> thin plastic + <code>0.3 mm</code> thin tape + <code>8.0 mm</code> holder = <strong><code>~9.8–10.0 mm</code></strong> (~1.5 threads on Nut 3).</li>\n  <li><strong>Standard Stack (foam tape + gift card = <code>10.9–11.1 mm</code>):</strong> Too tall for <code>M2×16 mm</code> — upgrade to <strong><code>M2×20 mm</code></strong> screws! <em>(Note: omitting Nut 1 saves <code>0.00 mm</code> because Nut 1 sits inside the standoff gap between PCB back and Nut 2!)</em></li>\n</ul>\n<p><strong>3-Nut Standoff Assembly (per corner, using <code>PH0/PH1</code> screwdriver):</strong></p>\n<ol class=\"list-decimal ml-4 space-y-0.5\">\n  <li>Pass an M2 pan-head screw through the corner hole from the <strong>Front Face</strong>.</li>\n  <li>Thread <strong>Nut 1</strong> snug behind the perfboard — verify Nut 1 clears your dead-flat <code>01T</code>/<code>14T</code> joints (<code>0.35 mm</code> gap!).</li>\n  <li>Spin <strong>Nut 2</strong> out to clear the 8.0 mm holders (<code>~10.4 mm</code> behind PCB for thin stack, or <code>~11.5 mm</code> with <code>M2×20 mm</code>).</li>\n  <li>Seat the <code>4×6 cm × 2 mm</code> clear acrylic plate onto the 3 screws against Nut 2 and lock with <strong>Nut 3</strong>!</li>\n</ol>\n<p><strong>Flip to Front Face (or switch to 3D World Mode + Room Light 0%!)</strong> and admire your finished glowing heart keychain!</p>",
      "tip": "Keep all 3 M2 nuts snug (don't over-torque acrylic or it can craze). Make sure Nut 1 does NOT touch any solder fillet at 01T, 14T, or the oval edge pads!",
      "expect": "Optically clear 2 mm acrylic backplate locked neatly on the 3 non-keyring corners (keyring stays free at Front Top-Left), protecting the entire Back with zero nut shorts.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [],
      "checkItems": [
        "Confirmed NOT using 12mm×3mm nylon standoffs; dry-fit stack height (thin stack ≤10.0 mm for M2×16, or M2×20 for foam stack)",
        "Installed 3× M2 screws from Front with PH0/PH1 screwdriver & 9× M2 nuts; verified Nut 1 clears 01T/14T joints",
        "Verified keyring coil swings freely and PWR / MODE / COLOR all work cleanly!"
      ]
    },
    {
      "id": 1,
      "phase": "Phase 1 · Prep & Firmware",
      "title": "Step 1 — Orient Your Blank 4×6 cm Perfboard & Bench Setup",
      "side": "front",
      "variant": "10led",
      "tools": "RELIFE 936 (320–335 °C) · Iron Stand (128×85×110 mm) · 35×50 + 55×55 mm Sponges · 60/40 0.8 mm Solder · Spare 3×7 or 2×8 cm FR-4 Board · Spare 330Ω Resistors & 30 AWG Wire · Goot CP-2515 Wick · Pro'sKit DP-366D Pump · MECHANIC AD-223 Flux · Safety Glasses",
      "instr": "<p>Hold one of your <code>14×20</code> green <code>4×6 cm</code> FR-4 perfboards (<code>PY-4cm*6cm 22402A-18</code>) <strong>vertically (portrait)</strong> with the keychain coil &amp; split-ring at the <strong>TOP-LEFT corner (<code>01A</code>)</strong>.</p>\n<p>This side facing you is the <strong>Front (Clean Showcase Face)</strong>: columns read left-to-right <code>01 → 14</code>, and rows read top-to-bottom <code>A → T</code> along both left and right edges.</p>\n<p><strong>Factory Silkscreen Quirk:</strong> On this board's Front Face, <strong>Column <code>06</code> is factory-misprinted upside-down as <code>90</code></strong> (right between <code>05</code> and <code>07</code> — right where ATtiny85 Pin 1/8 and PWR OFF sit!). Count <code>05 → 06 (\"90\") → 07</code> carefully.</p>\n<p><strong>First-Time Soldering Setup:</strong> Place your <code>RELIFE 936</code> in the weighted <code>128×85×110 mm</code> iron stand, dampen both sponges (<code>35×50 mm</code> in stand + <code>55×55 mm</code> on bench — damp, not dripping), set iron to <strong><code>320–335 °C</code></strong> for <code>60/40 0.8 mm</code> leaded solder, and tin the tip shiny silver.</p>",
      "tip": "Rule for every shiny joint (~2s): touch iron to BOTH pad + leg (1s), feed 60/40 solder into the junction, pull solder away first, then iron, hold still 1s. Use the optional 20-minute confidence ramp below on a spare 3×7 / 2×8 cm board (or click Skip Warm-Up to jump straight into the build).",
      "expect": "Board held portrait, keychain coil at TOP-LEFT, columns 01→14 (noting Col 06 printed as \"90\"), rows A→T down both sides, all 280 pads clean and empty.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "front",
      "holes": [],
      "checkItems": [
        "Board is vertical (4×6 cm) with keychain coil at TOP-LEFT (01A corner)",
        "Noted factory print quirk: Front Col 06 is printed upside-down as \"90\"",
        "RELIFE 936 in stand at 320–335 °C, damp sponges ready (optional 20-min warm-up completed or skipped)"
      ],
      "optionalPractice": {
        "title": "20-Minute Confidence Ramp (Spare Practice Board)",
        "bodyHtml": "<p>Spend <strong>20 minutes on a spare practice board</strong> (e.g. a spare <code>3×7 cm</code> or <code>2×8 cm</code> board) before touching your main <code>4×6 cm</code> board:</p><ul class=\"list-disc ml-4 space-y-1\"><li>Solder <strong>5–10 spare <code>330 Ω</code> resistors</strong> (you have 49 spares!) and <strong>5 short <code>30 AWG</code> wires</strong> until your fillets look like shiny Hershey Kisses.</li><li><strong>Intentional bridge drill:</strong> deliberately make a solder bridge between two adjacent pads, add a tiny dab of <code>AD-223</code> flux, lay <code>Goot CP-2515</code> solder wick over it, press the iron tip for 2–3 s, and lift iron + wick together.</li></ul><p class=\"text-emerald-300\">The moment you prove to yourself \"I can erase any mistake in 5 seconds,\" most of the soldering stress disappears!</p>"
      }
    },
    {
      "id": 2,
      "phase": "Phase 1 · Prep & Firmware",
      "title": "Step 2 — Flip to Back Face (Read the Real Silkscreen Quirks!)",
      "side": "back",
      "variant": "10led",
      "tools": "Visual Inspection Only (Board + Simulator Back View)",
      "instr": "<p>Flip the perfboard horizontally like turning a book page so the <strong>Back Face</strong> faces up:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li>The keychain coil is now at the <strong>TOP-RIGHT corner</strong>.</li>\n  <li>The factory text <code>PY-4cm*6cm 2.54MM 22402A-18 dx</code> runs down the <strong>RIGHT edge</strong>.</li>\n  <li>Columns are mirrored left-to-right: <code>14 → 01</code> (<strong>printed 180° upside-down</strong> along the top &amp; bottom edges; Col <code>01</code> is next to the keychain at TOP-RIGHT).</li>\n  <li><strong>CRITICAL FACTORY SILKSCREEN NOTE:</strong> On this board's Back Face, the left-edge row letters are <strong>rotated 90° sideways AND run upside-down (<code>T</code> at top → <code>A</code> at bottom)</strong>! The simulator shows <strong>BOTH</strong>: yellow <code>PRT</code> (printed on your green board) and cyan <code>REF</code> (matching Front rows <code>A → T</code>). Every Back step below lists both!</li>\n</ul>",
      "tip": "Never flip the board vertically! Always verify: Keychain coil = TOP-RIGHT, \"PY-4cm*6cm\" = RIGHT edge, Col 14 = LEFT, Col 01 = RIGHT. Always double-check the yellow \"Back print\" coordinate before inserting or soldering!",
      "expect": "Keychain coil at TOP-RIGHT, \"PY-4cm*6cm\" on the RIGHT edge, columns 14→01 left-to-right (upside-down print), and sideways printed Back row \"T\" at top matching the simulator.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [],
      "checkItems": [
        "Board flipped horizontally: keychain coil is at TOP-RIGHT",
        "Factory text \"PY-4cm*6cm 2.54MM 22402A-18 dx\" is on the RIGHT edge",
        "Verified Back columns 14→01 (upside-down print) and Back rows T (top) → A (bottom) match yellow PRT on screen"
      ]
    },
    {
      "id": 3,
      "phase": "Phase 2 · Back Hardware",
      "title": "Step 3 — Back: 8-Pin DIP IC Socket (06I–09L, Horizontal)",
      "side": "back",
      "variant": "10led",
      "tools": "RELIFE 936 + Stand + 60/40 Solder · Masking Tape · Safety Glasses",
      "instr": "<p>Place the <strong>empty 8-pin DIP IC socket</strong> on the <strong>Back Face</strong> in the center bay (<code>06I–09L</code>), lying <strong>horizontally</strong> (4 cols × 2 rows):</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>UPPER row — Front Row I (<span class=\"text-amber-300\">printed Back row L</span>):</strong> <code>06</code> (Pin 1 RST), <code>07</code> (Pin 2 PB3/MODE), <code>08</code> (Pin 3 PB4/COLOR), <code>09</code> (Pin 4 GND)</li>\n  <li><strong>LOWER row — Front Row L (<span class=\"text-amber-300\">printed Back row I</span>):</strong> <code>06</code> (Pin 8 VCC), <code>07</code> (Pin 7 PB2), <code>08</code> (Pin 6 PB1), <code>09</code> (Pin 5 PB0/DATA)</li>\n  <li><strong>Half-moon notch MUST point RIGHT in Back View</strong> (toward <code>Col 06</code> / the <code>PY-4cm*6cm</code> right edge)!</li>\n</ul>\n<p>Tape it flat with masking tape, flip to the empty Front Face, <strong>tack ONLY 1 corner pin first</strong>, check the socket sits dead flat and dead-straight against the Back (so it never crowds tight neighbors <code>0.1µF</code> at Col <code>05</code> or <code>330Ω</code> at Col <code>10</code>!), then solder all 8 pins cleanly from the Front.</p>\n<p><strong>Why Front Breakout Bridges Matter:</strong> A real <code>10.16 × 10.16 mm</code> DIP-8 socket completely covers all 8 Back copper pads! In Steps 4, 5, and 8 we bridge all 5 active pins on the <strong>exposed Front Face</strong> to adjacent open pads (<code>05L</code>, <code>10L</code>, <code>07H</code>, <code>08H</code>, <code>09H</code>) so you NEVER have to touch your hot iron near the socket plastic in Phase 3!</p>",
      "tip": "Keep the ATtiny85 chip OUT of the socket until Step 18! Checking flatness after just 1 corner pin makes it trivial to straighten if tilted.",
      "expect": "8-pin socket sits dead flat horizontally on the Back between printed Back rows L (top) and I (bottom), notch pointing RIGHT toward Col 06. Front shows 8 tiny shiny silver dots.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "socket",
      "holes": [
        {
          "coord": [
            6,
            9
          ],
          "label": "06I P1·RST",
          "color": "slate"
        },
        {
          "coord": [
            7,
            9
          ],
          "label": "07I P2·PB3",
          "color": "purple"
        },
        {
          "coord": [
            8,
            9
          ],
          "label": "08I P3·PB4",
          "color": "purple"
        },
        {
          "coord": [
            9,
            9
          ],
          "label": "09I P4·GND",
          "color": "sky"
        },
        {
          "coord": [
            9,
            12
          ],
          "label": "09L P5·PB0",
          "color": "amber"
        },
        {
          "coord": [
            8,
            12
          ],
          "label": "08L P6·PB1",
          "color": "slate"
        },
        {
          "coord": [
            7,
            12
          ],
          "label": "07L P7·PB2",
          "color": "slate"
        },
        {
          "coord": [
            6,
            12
          ],
          "label": "06L P8·VCC",
          "color": "red"
        }
      ],
      "checkItems": [
        "Socket placed horizontally in Cols 06–09, printed Back rows L (upper) & I (lower)",
        "Socket half-moon notch points RIGHT in Back View (Col 06 / PY-4cm*6cm side)",
        "Tacked 1 pin, verified flat, then soldered all 8 pins from Front with zero bridges",
        "ATtiny85 chip is still kept safely off the board"
      ]
    },
    {
      "id": 4,
      "phase": "Phase 2 · Back Hardware",
      "title": "Step 4 — Back: 0.1µF (104) Ceramic Cap Upright + Front Bridge 05L↔06L",
      "side": "back",
      "variant": "10led",
      "tools": "Sunshine ST-14S Tweezers · Masking Tape · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses",
      "instr": "<p>Take one <strong>0.1µF (100nF) ceramic disc capacitor</strong> marked <code>104</code> (orange/tan disc, non-polarized). Position it with <code>Sunshine ST-14S</code> tweezers from the <strong>Back Face</strong> in Column <code>05</code>:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><code>05J</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 05K)</span> → GND leg (will connect to Pin 4 breakout <code>09H</code> in Step 15)</li>\n  <li><code>05L</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 05I)</span> → VCC leg (1 hole beside ATtiny Pin 8 VCC at <code>06L</code> / Back <code>06I</code>)</li>\n</ul>\n<p><strong>CRITICAL — LEAVE STANDING UPRIGHT!</strong> Do <strong>NOT</strong> bend this disc flat: bending inward collides into the DIP-8 socket wall, and bending outward toward Col 04 crowds the left wiring channel in Col 04! Standing upright (~5.5 mm tall, 2.5 mm thick — a snug <code>~0.02 mm</code> kiss beside the DIP-8 wall and <code>+0.44 mm</code> clear of Col 04) clears BOTH the DIP-8 socket AND neighbors cleanly and stays well under the 7.5 mm ATtiny85.</p>\n<p><strong>Front-Side VCC Bridge (<code>05L ↔ 06L</code>):</strong> Tape upright, flip to Front, solder <code>05J</code> and <code>05L</code>. <strong>BEFORE trimming the <code>05L</code> leg</strong>, bend its Front tail flat 1 hole sideways onto <code>06L</code> (DIP-8 Pin 8 VCC), solder flush onto <code>06L</code>, then trim both leads flush with your <code>Model 170</code> cutters (wear safety glasses — save the clipped lead off-cut for Step 8!).</p>",
      "tip": "Bridging 05L↔06L on the Front Face creates the shortest possible decoupling path AND lets you solder the Back Red VCC wire cleanly to open pad 05L in Step 14 without ever melting the DIP-8 socket!",
      "expect": "0.1µF disc stands straight upright at Col 05 (Back 05K & 05I) clearing both DIP-8 and Col 04; Front shows a neat flush silver bridge from 05L to 06L.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            5,
            10
          ],
          "label": "05J GND",
          "color": "sky"
        },
        {
          "coord": [
            5,
            12
          ],
          "label": "05L VCC",
          "color": "red"
        },
        {
          "coord": [
            6,
            12
          ],
          "label": "06L P8↔05L",
          "color": "red"
        }
      ],
      "checkItems": [
        "Legs inserted into 05J (Back print 05K) and 05L (Back print 05I)",
        "Cap body left STANDING UPRIGHT (not bent toward DIP-8 or Col 04)",
        "Bridged Front tail of 05L flush onto 06L (Pin 8 VCC), soldered cleanly, trimmed flush & saved lead off-cut"
      ]
    },
    {
      "id": 5,
      "phase": "Phase 2 · Back Hardware",
      "title": "Step 5 — Back: 330Ω 1/4W Resistor + Front Bridge 10L↔09L",
      "side": "back",
      "variant": "10led",
      "tools": "DT9205A Multimeter · TNI-U TU-506 Pliers · Masking Tape · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses",
      "instr": "<p>Take one <strong>330Ω 1/4W blue 5-band metal-film resistor</strong> (<code>orange-orange-black-black-brown</code>, non-polarized). Verify on your <code>DT9205A</code> in the <code>2kΩ</code> range: it displays <strong><code>.325–.335</code></strong> (in kΩ! If your <code>DT9205A</code> variant omits a Hold button, read live while probing).</p>\n<p>Because the <code>6.3 mm</code> resistor body is snug inside a 3-hole (<code>7.62 mm</code>) span (<code>0.66 mm</code> per side), use <code>TU-506</code> pliers to bend both leads 90° tightly right against the blue end caps, and insert from the <strong>Back Face</strong> into Column <code>10</code>:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><code>10I</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 10L)</span> → Data OUT side (routes to LED 0 DIN in Step 13)</li>\n  <li><code>10L</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 10I)</span> → Data IN side (1 hole beside ATtiny Pin 5 PB0 at <code>09L</code> / Back <code>09I</code>)</li>\n</ul>\n<p><strong>Front-Side DATA Bridge (<code>10L ↔ 09L</code>):</strong> Tape flat, flip to Front, solder <code>10I</code> &amp; <code>10L</code>. <strong>BEFORE trimming the <code>10L</code> leg</strong>, bend its Front tail flat 1 hole sideways onto <code>09L</code> (DIP-8 Pin 5 PB0), solder flush onto <code>09L</code>, then trim both leads flush (save both stiff clipped lead off-cuts for Step 8!).</p>",
      "tip": "Now PB0 (09L) is ALREADY permanently linked to 330Ω IN (10L) via the flush Front bridge — zero Back-side soldering against the socket plastic!",
      "expect": "Blue 330Ω resistor sits flat between 10I (Back 10L) and 10L (Back 10I); Front shows a neat flush silver bridge from 10L to 09L.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            10,
            9
          ],
          "label": "10I OUT→DIN",
          "color": "amber"
        },
        {
          "coord": [
            10,
            12
          ],
          "label": "10L IN←PB0",
          "color": "amber"
        },
        {
          "coord": [
            9,
            12
          ],
          "label": "09L P5↔10L",
          "color": "amber"
        }
      ],
      "checkItems": [
        "Confirmed ~.325–.335 kΩ (~330 Ω) live on DT9205A (2kΩ range)",
        "Bent leads tightly 90° against end caps and seated flat in 10I (Back 10L) & 10L (Back 10I)",
        "Bridged Front tail of 10L flush onto 09L (Pin 5 PB0), trimmed flush & saved lead off-cuts"
      ]
    },
    {
      "id": 6,
      "phase": "Phase 2 · Back Hardware",
      "title": "Step 6 — Back: 1N4007 Voltage-Drop Diode (02N & 02Q)",
      "side": "back",
      "variant": "10led",
      "tools": "TNI-U TU-506 Pliers · Masking Tape · RELIFE 936 + 60/40 · Model 170 Flush Cutters · DT9205A · Safety Glasses",
      "instr": "<p>Take one <strong>1N4007 DO-41 axial diode</strong>. <strong>POLARITY IS CRITICAL:</strong> find the <strong>silver/grey ring (Cathode K)</strong> at one end.</p>\n<p>Bend its thick leads 90° with <code>TU-506</code> pliers and insert vertically from the <strong>Back Face</strong> into Column <code>02</code> (near the <strong>RIGHT edge</strong> in Back view, right beside <code>PY-4cm*6cm</code>):</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong><code>02N</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 02G)</span> (UPPER hole, toward keychain/top)</strong> ← <strong>Silver Cathode Band (K)</strong> facing UP</li>\n  <li><strong><code>02Q</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 02D)</span> (LOWER hole, toward bottom)</strong> ← <strong>Plain Black Anode (A)</strong> facing DOWN</li>\n</ul>\n<p>Seat it flat against the Back board, tape it, flip to Front, solder cleanly, and trim flush with <code>Model 170</code> cutters.</p>",
      "tip": "Verify on DT9205A in Diode mode (read live — displays millivolts!): RED probe on 02Q (Back 02D), BLACK probe on 02N (Back 02G) must read ~500–700 (mV); reversed reads \"1\" (OL).",
      "expect": "1N4007 seated flat at Col 02 (Back 02G & 02D) with silver stripe unmistakably pointing UP toward the keychain.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            2,
            14
          ],
          "label": "02N K(Band)",
          "color": "red"
        },
        {
          "coord": [
            2,
            17
          ],
          "label": "02Q A(Black)",
          "color": "purple"
        }
      ],
      "checkItems": [
        "Silver cathode stripe points UP into 02N (Back print 02G)",
        "Plain black anode end goes DOWN into 02Q (Back print 02D)",
        "Soldered on Front, trimmed flush, and DT9205A diode test reads ~500–700 mV forward"
      ]
    },
    {
      "id": 7,
      "phase": "Phase 2 · Back Hardware",
      "title": "Step 7 — Back: 470µF 10V Cap (14O & 14P — Keep Upright Until Step 19!)",
      "side": "back",
      "variant": "10led",
      "tools": "Sunshine ST-14S Tweezers · Masking Tape · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses",
      "instr": "<p>Take your compact black <strong>470µF 10V (6×11 mm)</strong> electrolytic capacitor — <strong>DO NOT grab the larger 100µF 100V Rubycon caps</strong> from your spare stock! <strong>POLARITY IS CRITICAL:</strong></p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong><code>14O</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 14F)</span> (UPPER hole)</strong> ← <strong>Longer leg (+)</strong> positive VCC side (NO stripe)</li>\n  <li><strong><code>14P</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 14E)</span> (LOWER hole)</strong> ← <strong>Shorter leg (−)</strong> marked by the pale grey stripe down the black can</li>\n</ul>\n<p><strong>IMPORTANT BUILD-ORDER FIX:</strong> Leave <strong><code>~2.5 mm</code> of exposed lead clearance</strong> on the Back face so it can fold cleanly later, and <strong>LEAVE IT STANDING UPRIGHT FOR NOW!</strong> Do <strong>NOT</strong> fold it flat yet — folding it flat in Step 7 covers <code>Col 13</code> and blocks your Step 14 &amp; Step 15 wiring access! We will gently fold it 90° flat UPWARD along <code>Col 14</code> at Step 19 right after Phase 3 wiring is done.</p>\n<p>Tape it upright, flip to Front, solder both legs cleanly, and trim flush with <code>Model 170</code> cutters.</p>",
      "tip": "Leaving ~2.5 mm of lead slack underneath the black rubber bung lets you solder to 14O/14P easily in Steps 14–15 AND fold the can smoothly 90° UPWARD in Step 19 without stressing the Front joints!",
      "expect": "Compact 470µF 10V black cylinder stands upright at Col 14 (Back 14F + / 14E −) with ~2.5 mm lead slack; Col 13 and COLOR pads 14R–14T stay 100% open.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            14,
            15
          ],
          "label": "14O + VCC",
          "color": "red"
        },
        {
          "coord": [
            14,
            16
          ],
          "label": "14P − GND",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Confirmed part is 470µF 10V (6×11 mm) — NOT 100µF 100V Rubycon!",
        "Long (+) leg in 14O (Back 14F); (−) stripe leg in 14P (Back 14E)",
        "Left ~2.5 mm lead slack, kept STANDING UPRIGHT for now, soldered on Front & trimmed flush"
      ]
    },
    {
      "id": 8,
      "phase": "Phase 2 · Back Hardware",
      "title": "Step 8 — Front: Solder 3 DIP-8 Breakout Bridges (07H/08H/09H) & Inspect All 19 Front Dots",
      "side": "front",
      "variant": "10led",
      "tools": "TE-801 Magnifier (3.5X/12X, needs 3× AAA) · RELIFE 936 + 60/40 · 3 Clipped Lead Off-Cuts · Sunshine ST-14S · Model 170 Cutters · Goot CP-2515 + AD-223 + DP-366D",
      "instr": "<p>Turn to the <strong>Front Face</strong> (keychain TOP-LEFT, rows <code>A → T</code>). Before mounting any Front parts, finish the final <strong>3 flush DIP-8 breakout bridges</strong> (so you NEVER have to solder against the socket plastic on the Back!):</p>\n<ol class=\"list-decimal ml-4 space-y-1\">\n  <li>Take <strong>3 short (~6 mm) clipped resistor/cap leads</strong> saved from Steps 4–6 (or stripped <code>30 AWG</code> core).</li>\n  <li>Push one piece through empty hole <strong><code>07H</code></strong> from the Back (leaving ~1.5 mm poking out the Back as a clean solder post), bend the Front end 1 hole DOWN flat onto <strong><code>07I</code></strong> (Pin 2 PB3), solder both pads flush on the Front, and trim!</li>\n  <li>Repeat for <strong><code>08H ↔ 08I</code></strong> (Pin 3 PB4) and <strong><code>09H ↔ 09I</code></strong> (Pin 4 GND). Notice all 3 parallel vertical bridges stay separated by a full 0.84 mm gap!</li>\n</ol>\n<p>Now inspect the entire Front under your <code>TE-801</code> magnifier (<code>3.5X / 12X</code> — install <code>3× AAA</code> batteries for the LED lamp): verify all <strong>19 Front solder dots</strong> (<code>16</code> back-part pins + <code>3</code> Row-H breakout posts) and all <strong>5 tiny flush bridges</strong> (<code>06L↔05L</code>, <code>09L↔10L</code>, <code>07I↔07H</code>, <code>08I↔08H</code>, <code>09I↔09H</code>) are shiny silver with zero unintended bridges!</p>",
      "tip": "Now is the easiest moment to fix any dull joint or unwanted bridge (tiny dot of AD-223 flux + Goot CP-2515 wick or Pro'sKit DP-366D pump) while the Front is wide open! Beep-test that 07H↔08H and 08H↔09H are OPEN (no bridge between neighbors!).",
      "expect": "Front face stays super clean and flat with 19 trimmed silver dots (16 back-part pins + 3 Row-H breakout posts) plus 5 tidy 1-hole flush DIP-8 breakout links (05L↔06L, 10L↔09L, 07H↔07I, 08H↔08I, 09H↔09I) and zero shorts.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "socket",
      "holes": [
        {
          "coord": [
            7,
            8
          ],
          "label": "07H P2→07H",
          "color": "purple"
        },
        {
          "coord": [
            8,
            8
          ],
          "label": "08H P3→08H",
          "color": "sky"
        },
        {
          "coord": [
            9,
            8
          ],
          "label": "09H P4→09H",
          "color": "sky"
        },
        {
          "coord": [
            7,
            9
          ],
          "label": "07I P2",
          "color": "purple"
        },
        {
          "coord": [
            8,
            9
          ],
          "label": "08I P3",
          "color": "sky"
        },
        {
          "coord": [
            9,
            9
          ],
          "label": "09I P4",
          "color": "sky"
        },
        {
          "coord": [
            6,
            9
          ],
          "label": "06I P1",
          "color": "slate"
        },
        {
          "coord": [
            6,
            12
          ],
          "label": "06L P8↔05L",
          "color": "red"
        },
        {
          "coord": [
            9,
            12
          ],
          "label": "09L P5↔10L",
          "color": "amber"
        },
        {
          "coord": [
            5,
            10
          ],
          "label": "05J C1",
          "color": "sky"
        },
        {
          "coord": [
            5,
            12
          ],
          "label": "05L C1",
          "color": "red"
        },
        {
          "coord": [
            10,
            9
          ],
          "label": "10I R1",
          "color": "amber"
        },
        {
          "coord": [
            10,
            12
          ],
          "label": "10L R1",
          "color": "amber"
        },
        {
          "coord": [
            2,
            14
          ],
          "label": "02N D1",
          "color": "red"
        },
        {
          "coord": [
            2,
            17
          ],
          "label": "02Q D1",
          "color": "purple"
        },
        {
          "coord": [
            14,
            15
          ],
          "label": "14O C2+",
          "color": "red"
        },
        {
          "coord": [
            14,
            16
          ],
          "label": "14P C2−",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Soldered 3 vertical Front breakout bridges: 07H↔07I, 08H↔08I, and 09H↔09I (posts protruding ~1.5 mm on Back)",
        "Confirmed Steps 4–5 bridges (05L↔06L and 10L↔09L) + all 19 Front dots (16 back-part + 3 breakout) under TE-801 magnifier",
        "Verified with DT9205A: 07H↔08H and 08H↔09H are OPEN (no sideways solder bridges!)"
      ]
    },
    {
      "id": 9,
      "phase": "Phase 3 · Front Controls & LEDs",
      "title": "Step 9 — Front: MODE Push Button (01R–04T · 7.62×5.08 mm Natural Fit)",
      "side": "front",
      "variant": "10led",
      "tools": "DT9205A Multimeter · TNI-U TU-506 Pliers · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses",
      "instr": "<p>Pick one <strong>4-pin through-hole <code>6×6×5.5 mm</code> tactile switch</strong> (<strong>DO NOT</strong> grab your 2-pin, right-angle, SMD <code>TS-6029A</code>, or giant <code>12×12</code> OMRON switches!). First beep-test it on <code>DT9205A</code> to confirm which two leg pairs <strong>ALWAYS beep</strong> unpressed.</p>\n<p><strong>Natural Mechanical Fit (<code>01R–04T</code>):</strong> A <code>6×6 mm</code> switch has <code>6.5 × 4.5 mm</code> leg spacing (exact breadboard trench width!). Gently nudge its legs slightly outward with <code>TU-506</code> pliers so they drop stress-free into the <strong><code>7.62 × 5.08 mm</code></strong> span at <strong>Front bottom-left (<code>01R–04T</code>)</strong>:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><code>01R</code> &amp; <code>04R</code> = always-bridged SIG pair (top row)</li>\n  <li><code>01T</code> &amp; <code>04T</code> = always-bridged GND pair (bottom row)</li>\n</ul>\n<p>Seat flat on the Front Face, flip to Back, tack 1 leg first to check squareness, solder all 4 legs, and <strong>trim <code>01T</code> dead flat</strong> with <code>Model 170</code> cutters (corner M2 hex nut sits just <code>0.35 mm</code> away in Step 21!).</p>",
      "tip": "Rotating the button 90° permanently shorts SIG to GND! Always confirm 04R↔04T is OPEN unpressed and BEEPS only while pressed.",
      "expect": "MODE button sits dead flat and stress-free at Front bottom-left (01R–04T); 01T Back joint trimmed ultra-flat for M2 nut clearance.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "front",
      "holes": [
        {
          "coord": [
            1,
            18
          ],
          "label": "01R SIG",
          "color": "purple"
        },
        {
          "coord": [
            4,
            18
          ],
          "label": "04R SIG",
          "color": "purple"
        },
        {
          "coord": [
            1,
            20
          ],
          "label": "01T GND",
          "color": "sky"
        },
        {
          "coord": [
            4,
            20
          ],
          "label": "04T GND",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Confirmed part is 4-pin through-hole 6×6×5.5 mm (NOT 2-pin/SMD/right-angle/OMRON)",
        "Beep-tested: 01R↔04R & 01T↔04T always beep; 04R↔04T beeps ONLY while held",
        "Seated flat at 01R–04T, soldered on Back, trimmed flush (01T dead flat!)"
      ]
    },
    {
      "id": 10,
      "phase": "Phase 3 · Front Controls & LEDs",
      "title": "Step 10 — Front: PWR ON/OFF Slide Switch (06S–08S)",
      "side": "front",
      "variant": "10led",
      "tools": "DT9205A Multimeter · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses",
      "instr": "<p>Insert your <strong>SS12D00G3 3-pin SPDT slide switch</strong> on the <strong>Front bottom-center (<code>06S–08S</code>)</strong> (remember Front Col <code>06</code> is misprinted as <code>90</code>!):</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><code>06S</code> = Pin 1 (<strong>OFF / NC</strong> — mechanical anchor only)</li>\n  <li><code>07S</code> = Pin 2 (<strong>COM</strong> — center common pin ← raw <code>BATT+</code>)</li>\n  <li><code>08S</code> = Pin 3 (<strong>ON</strong> — switched <code>+V</code> output → diode <code>02Q</code>)</li>\n</ul>\n<p>Seat the metal shell flat and level along Row S, flip to Back, tack center pin <code>07S</code> first, verify it's straight from the Front, then solder <code>06S</code> &amp; <code>08S</code> and trim flush.</p>",
      "tip": "Verify on DT9205A continuity: slid LEFT (toward 06S) → 07S↔08S is OPEN (PWR OFF). Slid RIGHT (toward 08S) → 07S↔08S BEEPS (PWR ON).",
      "expect": "Slide switch sits straight and centered along Row S between MODE and COLOR buttons; clicks crisply left/right.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "front",
      "holes": [
        {
          "coord": [
            6,
            19
          ],
          "label": "06S OFF(NC)",
          "color": "slate"
        },
        {
          "coord": [
            7,
            19
          ],
          "label": "07S COM",
          "color": "purple"
        },
        {
          "coord": [
            8,
            19
          ],
          "label": "08S ON(+V)",
          "color": "purple"
        }
      ],
      "checkItems": [
        "Switch seated flat and level at 06S, 07S, 08S on Front Face",
        "All 3 pins soldered cleanly on Back and trimmed flush",
        "Continuity test: 07S↔08S OPEN when left (OFF), BEEPS when right (ON)"
      ]
    },
    {
      "id": 11,
      "phase": "Phase 3 · Front Controls & LEDs",
      "title": "Step 11 — Front: COLOR Push Button (11R–14T · 7.62×5.08 mm Natural Fit)",
      "side": "front",
      "variant": "10led",
      "tools": "DT9205A Multimeter · TNI-U TU-506 Pliers · RELIFE 936 + 60/40 · Model 170 Flush Cutters · Safety Glasses",
      "instr": "<p>Beep-test your second <strong>4-pin through-hole <code>6×6×5.5 mm</code> tactile switch</strong> just like Step 9, and gently nudge its legs to drop stress-free into the symmetric <strong>Front bottom-right (<code>11R–14T</code>)</strong>:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><code>11R</code> &amp; <code>14R</code> = always-bridged SIG pair (top row)</li>\n  <li><code>11T</code> &amp; <code>14T</code> = always-bridged GND pair (bottom row — <code>11T</code> sits just 1 hole from <code>BATT− 10T</code>!)</li>\n</ul>\n<p>Flip to Back, tack 1 pin, verify clean symmetry with MODE &amp; PWR from the Front, solder all 4 legs, and <strong>trim <code>14T</code> dead flat</strong> with <code>Model 170</code> cutters (corner M2 hex nut sits just <code>0.35 mm</code> away in Step 21!).</p>",
      "tip": "Look at the Front Face now: MODE (01R–04T) and COLOR (11R–14T) mirror symmetrically with PWR (06S–08S) neatly balanced in the center (centered on Col 07 on the even 14-col grid) and zero stressed switch legs!",
      "expect": "All 3 symmetric bottom controls sit dead flat and aligned on Front; 11R↔11T only beeps when pressed; 14T Back joint trimmed dead flat.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "front",
      "holes": [
        {
          "coord": [
            11,
            18
          ],
          "label": "11R SIG",
          "color": "purple"
        },
        {
          "coord": [
            14,
            18
          ],
          "label": "14R SIG",
          "color": "purple"
        },
        {
          "coord": [
            11,
            20
          ],
          "label": "11T GND",
          "color": "sky"
        },
        {
          "coord": [
            14,
            20
          ],
          "label": "14T GND",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Bridged pairs oriented horizontally (11R↔14R and 11T↔14T)",
        "Seated flat on Front at 11R–14T, soldered on Back, trimmed flush (14T dead flat!)"
      ]
    },
    {
      "id": 12,
      "phase": "Phase 3 · Front Controls & LEDs",
      "title": "Step 12 — Front: Place All 10 WS2812D-F5 LEDs (+3.0 mm Standoff)",
      "side": "front",
      "variant": "10led",
      "tools": "TNI-U TU-506 Pliers · 3.0 mm Cardboard Spacer · RELIFE 936 + 60/40 · Model 170 Flush Cutters · TE-801 Magnifier · Safety Glasses",
      "instr": "<p>Your <strong>verified 5mm RGB LED leg order</strong> (legs down, <strong>LONGEST leg on right-middle</strong>): <code>DIN (short) | GND (2nd long) | VDD +5V (LONGEST) | DOUT (short)</code>.</p>\n<p><strong>ONE Identical Bend Fits All 10 LEDs!</strong> Every LED on the heart shares the exact clockwise pin order (<code>DIN→GND→DOUT→VDD</code>), just rotated 0°/90°/180°/270°:</p>\n<ol class=\"list-decimal ml-4 space-y-0.5\">\n  <li>Hold each LED the same way (longest leg <code>VDD</code> right-middle). Grip ~2 mm below the dome with <code>TU-506</code> pliers and gently stagger <code>DIN</code> &amp; <code>VDD</code> slightly toward you, and <code>GND</code> &amp; <code>DOUT</code> slightly away into a tiny <code>2×2</code> square (zero crossed legs!).</li>\n  <li>Cut a uniform <strong><code>3.0 mm</code> cardboard spacer strip</strong> and slide it under each LED flange so every dome stands at the exact same height.</li>\n  <li>Use the <strong>LED Focus buttons below</strong> (or click any LED on the board) to drop in LEDs <code>0 → 9</code> one by one. <strong>Tack ONLY 1 leg first</strong>, flip to Front to verify it's laser-straight and level (re-melt that 1 leg to nudge if tilted!), then solder the other 3 pins in <strong>&lt;2 seconds each</strong> and trim flush with <code>Model 170</code> cutters.</li>\n</ol>",
      "tip": "Always double-check LONGEST leg = RED (VDD) and 2nd-longest = CYAN (GND) before soldering! Inspect Back joints under TE-801 so zero LED legs bridge adjacent holes.",
      "expect": "All 10 milky diffused LEDs stand laser-straight at an identical ~3.0 mm height above the Front Face forming a crisp symmetrical heart, with zero bridged Back pads.",
      "wireNet": null,
      "focusPartType": "led-5mm-rgb",
      "camera3d": "ledleg",
      "holes": [],
      "checkItems": [
        "Pre-bent LEDs identically ~2 mm below flange using TU-506 pliers",
        "Used a uniform 3.0 mm cardboard spacer strip under every LED flange",
        "Verified exact 4-hole orientation (Longest=VDD, 2nd=GND) for all 10 LEDs",
        "Tacked 1 leg → verified alignment on Front → soldered remaining 3 (<2s each) & trimmed flush"
      ]
    },
    {
      "id": 13,
      "phase": "Phase 4 · 30 AWG Wiring",
      "title": "Step 13 — Back Wire 1/4: Data Chain (30 AWG Yellow)",
      "side": "back",
      "variant": "10led",
      "tools": "TU-065A Stripper (light touch on 30 AWG PVC) · Model 170 Cutters · TE-801 (pad jaws w/ Kapton) · Sunshine ST-14S · MECHANIC AD-223 Flux · RELIFE 936 + 60/40 · DT9205A",
      "instr": "<p>Flip to <strong>Back View</strong> (Keychain TOP-RIGHT, <code>PY-4cm*6cm</code> on RIGHT). Pad your <code>TE-801</code> alligator jaws with Kapton tape so they don't scratch pads. Strip 2–3 mm ends of <strong>30 AWG Yellow</strong> (<code>B-30-1000</code> PVC) using a <strong>light touch</strong> on your <code>TU-065A</code> (don't nick the 0.25 mm core!), add a tiny dot of <code>AD-223</code> flux, pre-tin, and solder in <strong>&lt;1.5 s</strong> so PVC doesn't shrink back:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>Already Done on Front!</strong> ATtiny Pin 5 <code>09L</code> ↔ <code>330Ω IN 10L</code> was bridged cleanly on the Front in Step 5 — zero soldering near the socket plastic!</li>\n  <li><strong>Resistor to Heart:</strong> 330Ω OUT <code>10I</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 10L)</span> → route down Col <code>10.5</code> to <strong>LED 0 DIN</strong> <code>08P</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 08E)</span></li>\n  <li><strong>Heart Daisy-Chain (<code>LED 0 → LED 9</code> · <code>Front[Back print]</code>):</strong> wire each <code>DOUT → next DIN</code>:<br><span class=\"font-mono text-[10px] text-amber-300 break-words\">07Q[07D]→05N[05G], 04M[04H]→03J[03K], 02I[02L]→02F[02O], 03E[03P]→04B[04S], 05A[05T]→07C[07R], 08D[08Q]→10A[10T], 11B[11S]→12E[12P], 13F[13O]→13I[13L], 12J[12K]→11M[11H]</span></li>\n  <li>Leave the final LED's <code>DOUT</code> (<code>10N</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 10G)</span>) unconnected.</li>\n</ul>",
      "tip": "PVC Wire Guardrail: B-30-1000 has 80–105 °C PVC insulation (not high-temp Kynar). Hold the wire with Sunshine ST-14S tweezers, pre-tin the bare tip, and finish each joint in <1.5 s!",
      "expect": "Continuous insulated Yellow data chain lying flat on the Back from 330Ω OUT (10I / Back 10L) into LED 0 DIN (08P / Back 08E) and around all LEDs.",
      "wireNet": "data",
      "focusPartType": null,
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            10,
            9
          ],
          "label": "10I 330OUT",
          "color": "amber"
        },
        {
          "coord": [
            8,
            16
          ],
          "label": "08P L0·IN",
          "color": "amber"
        },
        {
          "coord": [
            5,
            14
          ],
          "label": "05N L1·IN",
          "color": "amber"
        },
        {
          "coord": [
            3,
            10
          ],
          "label": "03J L2·IN",
          "color": "amber"
        },
        {
          "coord": [
            2,
            6
          ],
          "label": "02F L3·IN",
          "color": "amber"
        },
        {
          "coord": [
            4,
            2
          ],
          "label": "04B L4·IN",
          "color": "amber"
        },
        {
          "coord": [
            7,
            3
          ],
          "label": "07C L5·IN",
          "color": "amber"
        },
        {
          "coord": [
            10,
            1
          ],
          "label": "10A L6·IN",
          "color": "amber"
        },
        {
          "coord": [
            12,
            5
          ],
          "label": "12E L7·IN",
          "color": "amber"
        },
        {
          "coord": [
            13,
            9
          ],
          "label": "13I L8·IN",
          "color": "amber"
        },
        {
          "coord": [
            11,
            13
          ],
          "label": "11M L9·IN",
          "color": "amber"
        },
        {
          "coord": [
            7,
            17
          ],
          "label": "07Q L0·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            4,
            13
          ],
          "label": "04M L1·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            2,
            9
          ],
          "label": "02I L2·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            3,
            5
          ],
          "label": "03E L3·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            5,
            1
          ],
          "label": "05A L4·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            8,
            4
          ],
          "label": "08D L5·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            11,
            2
          ],
          "label": "11B L6·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            13,
            6
          ],
          "label": "13F L7·OUT",
          "color": "yellow"
        },
        {
          "coord": [
            12,
            10
          ],
          "label": "12J L8·OUT",
          "color": "yellow"
        }
      ],
      "checkItems": [
        "Confirmed Step 5 Front bridge 09L↔10L has continuity on DT9205A",
        "Wired 330Ω OUT (10I / Back 10L) cleanly to LED 0 DIN (08P / Back 08E)",
        "All 9 DOUT → DIN hops soldered neatly in Yellow (<1.5s/joint) from LED 0 through LED 9"
      ]
    },
    {
      "id": 14,
      "phase": "Phase 4 · 30 AWG Wiring",
      "title": "Step 14 — Back Wire 2/4: Inner VCC Bus (30 AWG Red)",
      "side": "back",
      "variant": "10led",
      "tools": "TU-065A Stripper · Model 170 Cutters · TE-801 (Kapton-padded) · Sunshine ST-14S · MECHANIC AD-223 · RELIFE 936 + 60/40 · DT9205A",
      "instr": "<p>Now wire the <strong>Inner Regulated VCC (+5.3V) Bus</strong> in <strong>30 AWG Red insulated wire</strong> (same Red spool for both 7-color and 4-color kits!):</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>Regulated input:</strong> 1N4007 Silver Cathode <code>02N</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 02G)</span> → inner LED <code>VDD</code> ring</li>\n  <li><strong>ATtiny85 + Decoupling (Zero Socket Melt!):</strong> Solder directly to open pad <code>0.1µF</code> <code>05L</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 05I)</span> (already bridged on Front to Pin 8 <code>06L</code> in Step 4!) ↔ inner VCC ring</li>\n  <li><strong>Bulk Cap (Direct Pad-to-Pad!):</strong> <code>470µF (+)</code> at <code>14O</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 14F)</span> (easily reachable while cap stands upright!) → directly to nearest LED <code>VDD</code> at <code>10M</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 10H)</span></li>\n  <li><strong>All LED VDD pads (<code>Front[Back print]</code>):</strong><br><span class=\"font-mono text-[10px] text-red-300 break-words\">L0:07P[07E], L1:05M[05H], L2:03I[03L], L3:03F[03O], L4:05B[05S], L5:07D[07Q], L6:10B[10S], L7:12F[12O], L8:12I[12L], L9:10M[10H]</span></li>\n</ul>",
      "tip": "NEVER bridge Red VCC directly to Raw Battery+ (07T / Back 07A) — regulated VCC MUST begin AFTER the 1N4007 silver cathode band (02N / Back 02G) so the diode drops 6V safely!",
      "expect": "Every LED VDD pin, ATtiny Pin 8 (06L via Front bridge 05L), 0.1µF (05L), 470µF+ (14O), and 1N4007 Cathode (02N) all beep together on DT9205A.",
      "wireNet": "vcc",
      "focusPartType": null,
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            2,
            14
          ],
          "label": "02N D1·K",
          "color": "red"
        },
        {
          "coord": [
            5,
            12
          ],
          "label": "05L 0.1µF+P8",
          "color": "red"
        },
        {
          "coord": [
            14,
            15
          ],
          "label": "14O 470µF+",
          "color": "red"
        },
        {
          "coord": [
            7,
            16
          ],
          "label": "07P L0",
          "color": "red"
        },
        {
          "coord": [
            5,
            13
          ],
          "label": "05M L1",
          "color": "red"
        },
        {
          "coord": [
            3,
            9
          ],
          "label": "03I L2",
          "color": "red"
        },
        {
          "coord": [
            3,
            6
          ],
          "label": "03F L3",
          "color": "red"
        },
        {
          "coord": [
            5,
            2
          ],
          "label": "05B L4",
          "color": "red"
        },
        {
          "coord": [
            7,
            4
          ],
          "label": "07D L5",
          "color": "red"
        },
        {
          "coord": [
            10,
            2
          ],
          "label": "10B L6",
          "color": "red"
        },
        {
          "coord": [
            12,
            6
          ],
          "label": "12F L7",
          "color": "red"
        },
        {
          "coord": [
            12,
            9
          ],
          "label": "12I L8",
          "color": "red"
        },
        {
          "coord": [
            10,
            13
          ],
          "label": "10M L9",
          "color": "red"
        }
      ],
      "checkItems": [
        "1N4007 Cathode (02N / Back 02G) tied into inner Red VCC bus",
        "Open pad 05L (Back 05I — Front-bridged to Pin 8 06L) tied into Red VCC bus",
        "470µF (+) (14O / Back 14F) wired directly to 10M (Back 10H)",
        "All 10 LED VDD pins connected together & verified with DT9205A continuity"
      ]
    },
    {
      "id": 15,
      "phase": "Phase 4 · 30 AWG Wiring",
      "title": "Step 15 — Back Wire 3/4: Outer GND Bus (30 AWG Black · 4-Color: Blue)",
      "side": "back",
      "variant": "10led",
      "tools": "TU-065A Stripper · Model 170 Cutters · TE-801 (Kapton-padded) · Sunshine ST-14S · MECHANIC AD-223 · RELIFE 936 + 60/40 · DT9205A",
      "instr": "<p>Wire the <strong>Outer GND (0V) Bus</strong> in <strong>30 AWG Black</strong> <span class=\"text-sky-300 font-semibold\">(4-color spool kit: use BLUE for ALL GND wires!)</span>:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>Bottom Ground Tie:</strong> <code>BATT−</code> <code>10T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 10A)</span> → 1-hole jump to <code>COLOR GND</code> <code>11T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 11A)</span> / <code>14T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 14A)</span> → <code>470µF (−)</code> <code>14P</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 14E)</span> → <code>LED 0 GND</code> <code>08Q</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 08D)</span></li>\n  <li><strong>MODE GND Tie:</strong> <code>MODE GND</code> <code>04T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 04A)</span> → route via Col <code>05</code> (around <code>04R</code>!) → <code>LED 1 GND</code> <code>04N</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 04G)</span></li>\n  <li><strong>ATtiny85 Pin 4 + Decoupling (Via Open Breakout Post <code>09H</code>!):</strong> Solder to your Step 8 breakout post <code>09H</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 09M)</span> (Front-bridged to Pin 4 <code>09I</code>), route neatly <strong>above Row H (along Row G / Back Row N)</strong> clearing <code>07H/08H</code> → <code>0.1µF</code> <code>05J</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 05K)</span> → outer GND bus, then <strong>trim the <code>09H</code> Back post dead-flush (&lt;0.8 mm)</strong> so it sits flat under Step 19 Kapton!</li>\n  <li><strong>Outer Heart GND Ring (<code>Front[Back print]</code>):</strong><br><span class=\"font-mono text-[10px] text-sky-300 break-words\">L0:08Q[08D], L1:04N[04G], L2:02J[02K], L3:02E[02P], L4:04A[04T], L5:08C[08R], L6:11A[11T], L7:13E[13P], L8:13J[13K], L9:11N[11G]</span></li>\n</ul>",
      "tip": "Note for 4-color spool builders: Blue = GND throughout this build! (In Step 16 we use Green for both MODE & COLOR buttons so Blue NEVER clashes with GND.) Keep 09H → 05J routed cleanly above 07H/08H!",
      "expect": "10T (BATT−), both buttons GND (04T, 11T, 14T), 470µF− (14P), 0.1µF (05J), ATtiny Pin 4 breakout (09H / Front 09I), and all LED GND pins beep together.",
      "wireNet": "gnd",
      "focusPartType": null,
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            10,
            20
          ],
          "label": "10T BATT−",
          "color": "sky"
        },
        {
          "coord": [
            11,
            20
          ],
          "label": "11T CLR·G",
          "color": "sky"
        },
        {
          "coord": [
            14,
            20
          ],
          "label": "14T CLR·G",
          "color": "sky"
        },
        {
          "coord": [
            14,
            16
          ],
          "label": "14P 470µF−",
          "color": "sky"
        },
        {
          "coord": [
            4,
            20
          ],
          "label": "04T MOD·G",
          "color": "sky"
        },
        {
          "coord": [
            5,
            10
          ],
          "label": "05J 0.1µF",
          "color": "sky"
        },
        {
          "coord": [
            9,
            8
          ],
          "label": "09H P4·BRK",
          "color": "sky"
        },
        {
          "coord": [
            8,
            17
          ],
          "label": "08Q L0",
          "color": "sky"
        },
        {
          "coord": [
            4,
            14
          ],
          "label": "04N L1",
          "color": "sky"
        },
        {
          "coord": [
            2,
            10
          ],
          "label": "02J L2",
          "color": "sky"
        },
        {
          "coord": [
            2,
            5
          ],
          "label": "02E L3",
          "color": "sky"
        },
        {
          "coord": [
            4,
            1
          ],
          "label": "04A L4",
          "color": "sky"
        },
        {
          "coord": [
            8,
            3
          ],
          "label": "08C L5",
          "color": "sky"
        },
        {
          "coord": [
            11,
            1
          ],
          "label": "11A L6",
          "color": "sky"
        },
        {
          "coord": [
            13,
            5
          ],
          "label": "13E L7",
          "color": "sky"
        },
        {
          "coord": [
            13,
            10
          ],
          "label": "13J L8",
          "color": "sky"
        },
        {
          "coord": [
            11,
            14
          ],
          "label": "11N L9",
          "color": "sky"
        }
      ],
      "checkItems": [
        "BATT− (10T / Back 10A) → 11T → 14T → 470µF− (14P) → LED 0 GND (08Q) linked in Black (4-col: Blue)",
        "MODE GND (04T / Back 04A) routed via Col 05 (clearing 04R) to LED 1 GND (04N / Back 04G)",
        "DIP-8 Pin 4 breakout post 09H (Back 09M) routed above Row H to 0.1µF (05J) & outer GND ring, then 09H post trimmed dead-flush (<0.8 mm)",
        "All 10 LED GND pins connected around outer ring & verified with DT9205A"
      ]
    },
    {
      "id": 16,
      "phase": "Phase 4 · 30 AWG Wiring",
      "title": "Step 16 — Back Wire 4/4: 6V, Buttons & Battery Pigtails (Solder Pigtails NOW!)",
      "side": "back",
      "variant": "10led",
      "tools": "TU-065A Stripper · Model 170 Cutters · TE-801 (Kapton-padded) · Sunshine ST-14S · MECHANIC AD-223 · RELIFE 936 + 60/40 · Kapton Tape · DT9205A",
      "instr": "<p>Solder the final <strong>4 control / 6V wires</strong> PLUS your <strong>2 battery pigtails</strong> now <span class=\"text-emerald-300 font-semibold\">(4-color spool kit: Red = 6V &amp; BATT+, Blue = BATT−, Green = BOTH buttons — never use Blue for COLOR!)</span>:</p>\n<ol class=\"list-decimal ml-4 space-y-0.5\">\n  <li><strong>WHITE <em>(4-col: RED)</em> — Raw 6V → Switch COM:</strong> <code>07T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 07A)</span> → <code>07S</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 07B)</span> (1-hole jump)</li>\n  <li><strong>WHITE <em>(4-col: RED)</em> — Switched 6V → Diode:</strong> <code>08S</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 08B)</span> → <code>02Q</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 02D)</span> (1N4007 plain black Anode, clearing <code>04R</code> &amp; <code>06S</code>)</li>\n  <li><strong>PURPLE <em>(4-col: GREEN)</em> — MODE Signal:</strong> <code>04R</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 04C)</span> → route cleanly up Col <code>3.2</code> → breakout post <code>07H</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 07M)</span> (Front-bridged to Pin 2 <code>07I</code>)</li>\n  <li><strong>BLUE <em>(4-col: GREEN)</em> — COLOR Signal:</strong> <code>11R</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 11C)</span> → route up Col <code>11.6</code> above Row H → breakout post <code>08H</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 08M)</span> (Front-bridged to Pin 3 <code>08I</code>)</li>\n  <li><strong>TRIM <code>07H</code>/<code>08H</code>/<code>09H</code> POSTS DEAD-FLUSH NOW:</strong> Because the pushed-out Top <code>23 mm</code> CR2032 holder rim in Step 20 reaches <code>+6.57 mm</code> (overlapping the upper edge of Row H pads!), snip all three Back breakout posts (<code>07H</code>, <code>08H</code>, <code>09H</code>) <strong>dead-flush (&lt;0.8 mm)</strong> with your <code>Model 170</code> cutters right after soldering!</li>\n  <li><strong>BATTERY PIGTAILS NOW (Makes Step 17 Testing 100% Safe Without Alligator Clips!):</strong> Solder two <strong>~6 cm</strong> flying leads routed out the <strong>LEFT edge (Col 14 side in Back view)</strong> and tack them down with a small strip of Kapton tape for strain-relief:\n    <br>— <strong>WHITE <em>(4-col: RED)</em> ~6 cm</strong> → <code>07T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 07A)</span> (<code>BATT+</code>)\n    <br>— <strong>BLACK <em>(4-col: BLUE)</em> ~6 cm</strong> → <code>10T</code> <span class=\"text-amber-300/90 font-mono text-[10.5px]\">(Back print 10A)</span> (<code>BATT−</code>)</li>\n</ol>",
      "tip": "Soldering the 07T/10T pigtails right now prevents ever trying to hold bare 6V wires 7.62 mm apart during Step 17! A small Kapton strain-relief strip stops the solid 0.25 mm 30 AWG PVC cores from snapping at the solder joint.",
      "expect": "All 4 control/6V paths connected cleanly to open breakout posts 07H & 08H (zero socket touches!), plus two ~6 cm strain-relieved battery pigtails exiting the Left edge.",
      "wireNet": "ctrl",
      "focusPartType": null,
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            7,
            20
          ],
          "label": "07T BATT+",
          "color": "slate"
        },
        {
          "coord": [
            7,
            19
          ],
          "label": "07S SW·COM",
          "color": "slate"
        },
        {
          "coord": [
            8,
            19
          ],
          "label": "08S SW·ON",
          "color": "slate"
        },
        {
          "coord": [
            2,
            17
          ],
          "label": "02Q D1·A",
          "color": "slate"
        },
        {
          "coord": [
            4,
            18
          ],
          "label": "04R MOD·SIG",
          "color": "purple"
        },
        {
          "coord": [
            7,
            8
          ],
          "label": "07H P2·BRK",
          "color": "purple"
        },
        {
          "coord": [
            11,
            18
          ],
          "label": "11R CLR·SIG",
          "color": "sky"
        },
        {
          "coord": [
            8,
            8
          ],
          "label": "08H P3·BRK",
          "color": "sky"
        },
        {
          "coord": [
            10,
            20
          ],
          "label": "10T BATT−",
          "color": "sky"
        }
      ],
      "checkItems": [
        "07T (Back 07A) jumped to 07S (Back 07B) and 08S (Back 08B) wired to 02Q (Back 02D) in White (4-col: Red)",
        "04R (MODE SIG / Back 04C) wired to breakout post 07H (Back 07M) in Purple (4-col: Green)",
        "11R (COLOR SIG / Back 11C) wired to breakout post 08H (Back 08M) in Blue (4-col: Green)",
        "Trimmed all 3 Back breakout posts (07H, 08H, 09H) dead-flush (<0.8 mm) with Model 170 cutters so Top CR2032 holder sits flat",
        "Soldered ~6 cm pigtails to 07T (White / 4-col Red) & 10T (Black / 4-col Blue) with Kapton strain-relief"
      ]
    },
    {
      "id": 17,
      "phase": "Phase 5 · Bench Tests & MCU",
      "title": "Step 17 — Mandatory Multimeter Safety Checks (Socket Still Empty!)",
      "side": "back",
      "variant": "10led",
      "tools": "DT9205A Multimeter (read live; Auto Power Off ~15 min) · TE-801 Magnifier · Arduino Uno R3 (5.0V safe bench power) · Rework Kit if needed",
      "instr": "<p><strong>DO NOT skip this step!</strong> With the DIP-8 socket still empty and NO power attached, run all 4 checks on your <code>DT9205A</code> (remember: <code>DT9205A</code> auto-powers off after ~15 min — read the LCD live while holding probes!):</p>\n<ol class=\"list-decimal ml-4 space-y-1\">\n  <li><strong>Zero VCC↔GND Short (Probe Polarity Matters!):</strong> Continuity/Diode mode — <strong>RED on <code>02N</code> (Back <code>02G</code>, VCC)</strong> and <strong>BLACK on <code>10T</code> (Back <code>10A</code>, GND)</strong>. After a brief &lt;0.5s chirp as <code>470µF</code> charges, it must stay <strong>SILENT</strong> (reversing probes forward-biases WS2812 ESD diodes!).</li>\n  <li><strong>Switch Isolation:</strong> Probes on <code>07T</code> (Back <code>07A</code>) &amp; <code>02Q</code> (Back <code>02D</code>): <strong>OPEN / silent</strong> with PWR left (OFF); <strong>BEEPS</strong> with PWR right (ON).</li>\n  <li><strong>Diode Polarity:</strong> Diode mode — RED on <code>02Q</code> (Back <code>02D</code>), BLACK on <code>02N</code> (Back <code>02G</code>) reads <strong><code>500–700</code> (mV)</strong>; reversed reads <code>1</code> (OL).</li>\n  <li><strong>Safe Empty-Socket Power Test (Probe EXPOSED FRONT Dots — NEVER Jam Probes Into Socket Leaves!):</strong>\n    <br>• Set <strong>PWR OFF FIRST</strong> (testing OFF <em>after</em> ON shows residual <code>0.8–1.8 V</code> while <code>470µF</code> bleeds down over several seconds!).\n    <br>• <strong>Recommended safe bench power:</strong> Connect your <code>Arduino Uno R3</code> <strong><code>5V</code></strong> pin to the <code>07T</code> pigtail and <strong><code>GND</code></strong> to the <code>10T</code> pigtail (<strong>NEVER wire 4×AA alkaline directly!</strong>).\n    <br>• Probe the <strong>exposed Front solder dots <code>06L</code> (Pin 8 VCC) &amp; <code>09I</code> (Pin 4 GND)</strong> on 20V DC: must read <strong><code>0.00 V</code> with PWR OFF</strong>, and <strong><code>~4.2–4.4 V</code> with PWR ON</strong>!\n    <br>• <em>Fresh CR2032 Idle Note:</em> Fresh blister-pack <code>2× Energizer ECR2032</code> (<code>V_oc ≈ 6.5 V</code>) with an empty socket (~7 mA) briefly read <code>~5.4–5.7 V</code> (above WS2812D-F5 <code>5.30 V</code> &amp; ATtiny85 <code>5.50 V</code> max; up to <code>6.0 V</code> on low-Iq V6 LEDs!). Keep any empty-socket coin-cell check &lt;5 s — once the flashed MCU runs LEDs (≥20 mA), loaded <code>V_rail</code> drops immediately below <code>5.2 V</code>!</li>\n</ol>",
      "tip": "If Check #1 beeps continuously (RED on 02N, BLACK on 10T), STOP and inspect every pad under your TE-801 magnifier! Always probe Front dots 06L/09I — jamming probes into DIP-8 socket holes permanently bends the spring leaves.",
      "expect": "No VCC↔GND short, switch isolates cleanly, diode reads 500–700 mV, and Front dots 06L↔09I read 0.00 V (PWR OFF first) and ~4.2–4.4 V from Uno 5V (PWR ON).",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            2,
            14
          ],
          "label": "02N VCC(K)",
          "color": "red"
        },
        {
          "coord": [
            10,
            20
          ],
          "label": "10T BATT−",
          "color": "sky"
        },
        {
          "coord": [
            7,
            20
          ],
          "label": "07T BATT+",
          "color": "purple"
        },
        {
          "coord": [
            2,
            17
          ],
          "label": "02Q SW→D1",
          "color": "purple"
        },
        {
          "coord": [
            6,
            12
          ],
          "label": "06L Front P8",
          "color": "red"
        },
        {
          "coord": [
            9,
            9
          ],
          "label": "09I Front P4",
          "color": "sky"
        }
      ],
      "checkItems": [
        "RED on 02N (Back 02G) & BLACK on 10T (Back 10A) stays SILENT after <0.5s cap chirp",
        "07T ↔ 02Q is OPEN with PWR OFF and BEEPS with PWR ON",
        "Diode forward reads 500–700 (mV) (02Q→02N), reverse reads 1 / OL",
        "Tested PWR OFF (0.00 V) FIRST, then PWR ON (~4.2–4.4 V via Arduino Uno 5V pigtails) probing Front dots 06L↔09I"
      ]
    },
    {
      "id": 18,
      "phase": "Phase 5 · Bench Tests & MCU",
      "title": "Step 18 — Flash & Insert ATtiny85-20U Into Back Socket",
      "side": "back",
      "variant": "10led",
      "tools": "Arduino Uno R3 + USB Cable · 400-pt Breadboard + Jumpers · 10µF 50V Cap (NOT 470µF/100µF!) · Flat Bench · Sunshine ST-14S (PWR OFF!)",
      "instr": "<p>Slide <strong>PWR OFF</strong> and disconnect test power from the pigtails.</p>\n<p><strong>1. Flash on Breadboard First (Arduino as ISP):</strong> Place the <code>10µF 50V</code> cap across Uno <code>RESET (+)</code> &amp; <code>GND (−)</code> (<em>NOT</em> the 470µF or 100µF Rubycon!), select <strong>Board: <code>ATtiny25/45/85 (No bootloader)</code></strong>, <strong>Chip: <code>ATtiny85</code></strong>, <strong>Clock: <code>8 MHz (internal)</code></strong>, and <strong>B.O.D. Level: <code>B.O.D. Enabled (2.7V)</code></strong>, run <strong>Tools → Burn Bootloader</strong> ONCE, then upload the <strong>10-LED sketch copied from the ATtiny85 Sketch tab</strong> (do NOT upload the 12-LED standalone file!) (breadboard-verified <strong><code>NEO_RGB</code></strong> + CR2032-safe <code>MODE_CAP[6]</code>).</p>\n<p><strong>2. Seat Chip Into Back Socket:</strong> Gently press the 8 legs straight against a flat table if splayed. <strong>Check the Pin 1 Dot!</strong> Real <code>ATtiny85-20U</code> packages use a <strong>circular Pin 1 dot</strong> (and may not have a deep half-moon cutout on the chip itself) — align that <strong>Pin 1 dot to <code>06I</code> (Back print <code>06L</code> — TOP-RIGHT corner of the chip in Back View, matching the socket's RIGHT notch!)</strong>, and press evenly into <code>06I–09L</code>.</p>",
      "tip": "Sunshine ST-14S steel tweezers are CONDUCTIVE — never touch pins while powered! Before Step 19 taping, do a live bench smoke test using Arduino Uno 5V on the 07T/10T pigtails (PWR ON → ~4.3 V): confirm all LEDs pulse Hot Neon Pink and BOTH MODE & COLOR buttons cycle cleanly!",
      "expect": "ATtiny85-20U seated flush in 06I–09L with Pin 1 dot at 06I (Back 06L, TOP-RIGHT matching socket notch), zero bent legs, and quick Uno 5V bench test lights all LEDs Pink with both buttons working.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "socket",
      "holes": [
        {
          "coord": [
            6,
            9
          ],
          "label": "06I P1(Notch)",
          "color": "cyan"
        },
        {
          "coord": [
            7,
            9
          ],
          "label": "07I P2",
          "color": "purple"
        },
        {
          "coord": [
            8,
            9
          ],
          "label": "08I P3",
          "color": "purple"
        },
        {
          "coord": [
            9,
            9
          ],
          "label": "09I P4",
          "color": "sky"
        },
        {
          "coord": [
            9,
            12
          ],
          "label": "09L P5",
          "color": "amber"
        },
        {
          "coord": [
            8,
            12
          ],
          "label": "08L P6",
          "color": "slate"
        },
        {
          "coord": [
            7,
            12
          ],
          "label": "07L P7",
          "color": "slate"
        },
        {
          "coord": [
            6,
            12
          ],
          "label": "06L P8",
          "color": "red"
        }
      ],
      "checkItems": [
        "Flashed ATtiny85 with Clock=8 MHz (internal), B.O.D.=Enabled (2.7V), Burn Bootloader run once, NEO_RGB verified",
        "PWR OFF and pigtails disconnected before inserting chip",
        "Chip Pin 1 dot is at 06I (Back print 06L, TOP-RIGHT in Back View matching socket notch on Col 06 side)",
        "All 8 legs seated cleanly; live Uno 5V bench test passed (all LEDs Pink + MODE & COLOR work!)"
      ]
    },
    {
      "id": 19,
      "phase": "Phase 6 · Power & Armor",
      "title": "Step 19 — Fold 470µF UP, IPA Flux Cleanup & Trimmed Split Kapton",
      "side": "back",
      "variant": "10led",
      "tools": "90–99% IPA + Cotton Swabs · Kapton Tape 20 mm · Scissors + Thin Plastic Sheet (0.3 mm blister for M2×16, or gift card for M2×20)",
      "instr": "<p><strong>1. Gently Fold <code>470µF</code> Cap 90° Flat UPWARD NOW:</strong> With Phase 3 wiring complete and tested, gently bend the <code>470µF 10V</code> black cylinder <strong>90° flat UPWARD along Column 14 (Rows O → K / Back Rows F → J)</strong>! <strong>NEVER bend downward</strong> (that blocks COLOR button <code>14R–14T</code> and the bottom holder tab).</p>\n<p><strong>2. Verify Pigtails &amp; Scrub Flux:</strong> Confirm both ~6 cm pigtails (<code>07T</code> White/Red, <code>10T</code> Black/Blue) are intact. Scrub all brown rosin and pale-amber <code>AD-223</code> flux off the Back (and Front) with <strong>90–99% IPA</strong> + cotton swabs; let dry completely.</p>\n<p><strong>3. Trimmed Split Kapton + Thin Rigid Plastic Shields:</strong> Apply <strong>2 overlapping layers of 20 mm Kapton tape</strong> + cut rigid plastic over two zones (keeping both pigtails poking out the LEFT edge with Kapton strain-relief):</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>Top Zone:</strong> Full width <code>Cols 01–14</code>, Front <code>Rows A–H</code> (Back <code>T–M</code>).</li>\n  <li><strong>Bottom Zone (TRIMMED NARROWER!):</strong> Trim Kapton &amp; plastic to <strong><code>Cols 03–13</code></strong> (<code>~25 mm</code> wide, Front <code>Rows M–T</code> / Back <code>H–A</code>) so it sits cleanly <strong>BETWEEN <code>1N4007</code> (Col 02) and <code>470µF</code> (Col 14)</strong> without overlapping the DIP-8 socket!</li>\n  <li><strong>LEAVE CENTER BAY OPEN:</strong> Keep <code>Rows I–L</code> (Back <code>L–I</code>) completely uncovered so you can pop out the ATtiny85 anytime!</li>\n</ul>",
      "tip": "Stack Height Tip for Step 21: If you want to use your owned M2×16 mm screws for the acrylic backplate, cut the insulating shields from thin ~0.3 mm clear plastic (blister pack / binder divider) instead of a thick 0.76 mm gift card!",
      "expect": "470µF folded flat UPWARD along Col 14, flux-free board, Top (A–H) & trimmed Bottom (Cols 03–13, M–T) Kapton + plastic shields in place, center socket open, and both strain-relieved pigtails emerging left.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            14,
            15
          ],
          "label": "14O Fold 470µF ↑",
          "color": "red"
        },
        {
          "coord": [
            7,
            20
          ],
          "label": "07T BATT+ Lead",
          "color": "slate"
        },
        {
          "coord": [
            10,
            20
          ],
          "label": "10T BATT− Lead",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Folded 470µF cap gently 90° flat UPWARD along Col 14 (clearing 14R–14T)",
        "Scrubbed all rosin & AD-223 flux clean with 90–99% IPA and dried completely",
        "Applied 2× Kapton + thin plastic on Top (A–H) and trimmed Bottom (Cols 03–13, M–T); center socket bay (I–L) open",
        "Both ~6 cm pigtails (07T White/Red, 10T Black/Blue) emerge cleanly with Kapton strain-relief"
      ]
    },
    {
      "id": 20,
      "phase": "Phase 6 · Power & Armor",
      "title": "Step 20 — Prep & Mount 23 mm CR2032 Holders, Series Wire & Live Coin-Cell Test",
      "side": "back",
      "variant": "10led",
      "tools": "DT9205A · TNI-U TU-506 Pliers · TE-801 (Kapton-padded) · Sunshine ST-14S · RELIFE 936 + 60/40 + AD-223 · Kapton Tape 20 mm (MANDATORY underside!) · Double-Sided Tape",
      "instr": "<p><strong>1. Prep &amp; Solder Both <code>23 mm × 8.0 mm</code> CR2032 Holders BEFORE Sticking Down:</strong> Your holders have a short <code>−</code> blade pin right next to <strong>two flush metal clinch dots</strong> on the underside, plus a <code>+</code> pin under the rectangular tab:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>Verify polarity first:</strong> Pop one <code>ECR2032</code> in and probe with <code>DT9205A</code> (20V DC): RED on rectangular tab pin (<code>+</code>), BLACK on recessed pin (<code>−</code>) → <code>+3.2–3.3 V</code>. <strong>Remove cells before soldering!</strong></li>\n  <li><strong>Bend both pins 90° flat radially OUTWARD past the circular rim ONCE ONLY</strong> with <code>TU-506</code> pliers (never bend back and forth or twist!) so the ~0.8–1.0 mm soldered wire joints sit outside the center adhesive pad and never lift the holder off thin <code>0.3 mm</code> tape!</li>\n  <li><strong>Solder wires first</strong> in your Kapton-padded <code>TE-801</code> (tiny dot of <code>AD-223</code> flux, <strong>&lt;2 s</strong> per pin so plastic doesn't soften!):\n    <br>— <strong>GREEN (Series Link):</strong> Top Holder (<code>+</code>) → Bottom Holder (<code>−</code>)\n    <br>— <strong>WHITE <em>(4-col: RED)</em> Pigtail (from <code>07T</code>):</strong> → Bottom Holder (<code>+</code>)\n    <br>— <strong>BLACK <em>(4-col: BLUE)</em> Pigtail (from <code>10T</code>):</strong> → Top Holder (<code>−</code>) <em>(route cleanly INSIDE the <code>470µF</code> cylinder, not over it!)</em></li>\n  <li><strong>MANDATORY FULL-UNDERSIDE KAPTON:</strong> Cover the <strong>ENTIRE bottom face</strong> of each holder with 20 mm Kapton tape — insulating BOTH bent pins AND the two flush <code>−</code> metal clinch dots!</li>\n</ul>\n<p><strong>2. Mount Pushed Right Up to PCB Edges (Creates a ~13.0–13.2 mm Center Bay!):</strong> Stick double-sided tape (~0.3 mm thin tape for <code>M2×16 mm</code> screws, or 0.8–1.0 mm foam tape if upgrading to <code>M2×20 mm</code>) to each holder and mount:</p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>CRITICAL ALIGNMENT:</strong> Push BOTH holders out to <strong><code>~0.5 mm</code> from the Top &amp; Bottom PCB edges</strong> (overlapping the unused oval edge pads — still <code>6.1 mm</code> clear of keyring &amp; M2 nuts!). Do <strong>NOT</strong> align Top Holder down at Row A, or it will creep onto the DIP-8 socket!</li>\n  <li><strong>Top Holder:</strong> Rectangular <code>+</code> tab pointing <strong>RIGHT in Back view (Col 01 side)</strong>.</li>\n  <li><strong>Bottom Holder:</strong> Rectangular <code>+</code> tab pointing <strong>LEFT in Back view (Col 14 side, safely below <code>14P</code>)</strong>.</li>\n</ul>\n<p><strong>3. Snap in 2× Energizer <code>ECR2032</code> cells</strong> (<code>+</code> side facing up/out), flip to Front, and slide <strong>PWR ON</strong>!</p>",
      "tip": "Dry-fit both holders first to confirm ~1.5 mm breathing room on BOTH sides of the 10.16 mm DIP-8 socket (~13.0–13.2 mm bay)! If colors look swapped on a different LED batch, pop the ATtiny85 from the open Back socket and toggle NEO_RGB ↔ NEO_GRB in the Sketch tab.",
      "expect": "Both 23 mm CR2032 holders sit pushed ~0.5 mm to Top/Bottom edges with full underside Kapton & open ~13 mm center bay; all 10 LEDs pulse Hot Neon Pink and MODE & COLOR buttons respond crisply.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [
        {
          "coord": [
            7,
            20
          ],
          "label": "07T BATT+",
          "color": "red"
        },
        {
          "coord": [
            10,
            20
          ],
          "label": "10T BATT−",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Bent both pins 90° flat radially outward past the rim ONCE ONLY, soldered <2s with AD-223, and taped Kapton across ENTIRE underside (covering flush − clinch dots!)",
        "Pushed both holders ~0.5 mm from Top & Bottom PCB edges (+ tabs RIGHT top / LEFT bottom), verifying ~13 mm open socket bay",
        "Series wiring verified: Green Top(+)→Bot(−), White/Red 07T→Bot(+), Black/Blue 10T→Top(−) routed clear of 470µF",
        "Inserted 2× Energizer ECR2032 (+ out); PWR ON → Pink Heartbeat glows & MODE + COLOR buttons work!"
      ]
    },
    {
      "id": 21,
      "phase": "Phase 6 · Power & Armor",
      "title": "Step 21 — Optional Acrylic Back Armor (3× M2 Screws + 9× Nuts) & Finish!",
      "side": "back",
      "variant": "10led",
      "tools": "PH0/PH1 Phillips Screwdriver · Sunshine ST-14S Tweezers or TNI-U TU-506 Pliers",
      "instr": "<p>Protect your Back electronics inside your pocket with a <strong><code>4×6 cm × 2 mm</code> clear laser-cut acrylic backplate</strong> using <strong>3× M2 screws + 9× M2 hex nuts</strong> (<strong>DO NOT</strong> use your <code>12mm×3mm</code> nylon standoffs — their 3 mm bore won't fit 2.2 mm holes and 12 mm is too tall!):</p>\n<p><strong>Which 3 Corners?</strong> Leave the <strong>Keyring corner OPEN</strong> (Front Top-Left / Back Top-Right) and install screws on the <strong>other 3 corners</strong> (Front Top-Right, Bottom-Left, Bottom-Right).</p>\n<p><strong>Exact Stack Height Check (Honest Math — 8.0 mm Holders!):</strong></p>\n<ul class=\"list-disc ml-4 space-y-0.5\">\n  <li><strong>Max rear gap on <code>M2×16 mm</code>:</strong> <code>16.0 − 1.6 (PCB) − 2.0 (acrylic) − 1.6 (Nut 3) =</code> <strong><code>10.80 mm</code></strong>.</li>\n  <li><strong>Thin Stack (fits owned <code>M2×16 mm</code>):</strong> <code>1.2 mm</code> wires/Kapton + <code>0.3 mm</code> thin plastic + <code>0.3 mm</code> thin tape + <code>8.0 mm</code> holder = <strong><code>~9.8–10.0 mm</code></strong> (~1.5 threads on Nut 3).</li>\n  <li><strong>Standard Stack (foam tape + gift card = <code>10.9–11.1 mm</code>):</strong> Too tall for <code>M2×16 mm</code> — upgrade to <strong><code>M2×20 mm</code></strong> screws! <em>(Note: omitting Nut 1 saves <code>0.00 mm</code> because Nut 1 sits inside the standoff gap between PCB back and Nut 2!)</em></li>\n</ul>\n<p><strong>3-Nut Standoff Assembly (per corner, using <code>PH0/PH1</code> screwdriver):</strong></p>\n<ol class=\"list-decimal ml-4 space-y-0.5\">\n  <li>Pass an M2 pan-head screw through the corner hole from the <strong>Front Face</strong>.</li>\n  <li>Thread <strong>Nut 1</strong> snug behind the perfboard — verify Nut 1 clears your dead-flat <code>01T</code>/<code>14T</code> joints (<code>0.35 mm</code> gap!).</li>\n  <li>Spin <strong>Nut 2</strong> out to clear the 8.0 mm holders (<code>~10.4 mm</code> behind PCB for thin stack, or <code>~11.5 mm</code> with <code>M2×20 mm</code>).</li>\n  <li>Seat the <code>4×6 cm × 2 mm</code> clear acrylic plate onto the 3 screws against Nut 2 and lock with <strong>Nut 3</strong>!</li>\n</ol>\n<p><strong>Flip to Front Face (or switch to 3D World Mode + Room Light 0%!)</strong> and admire your finished glowing heart keychain!</p>",
      "tip": "Keep all 3 M2 nuts snug (don't over-torque acrylic or it can craze). Make sure Nut 1 does NOT touch any solder fillet at 01T, 14T, or the oval edge pads!",
      "expect": "Optically clear 2 mm acrylic backplate locked neatly on the 3 non-keyring corners (keyring stays free at Front Top-Left), protecting the entire Back with zero nut shorts.",
      "wireNet": null,
      "focusPartType": null,
      "camera3d": "back",
      "holes": [],
      "checkItems": [
        "Confirmed NOT using 12mm×3mm nylon standoffs; dry-fit stack height (thin stack ≤10.0 mm for M2×16, or M2×20 for foam stack)",
        "Installed 3× M2 screws from Front with PH0/PH1 screwdriver & 9× M2 nuts; verified Nut 1 clears 01T/14T joints",
        "Verified keyring coil swings freely and PWR / MODE / COLOR all work cleanly!"
      ]
    }
  ]
});
})(window.HWLab);
