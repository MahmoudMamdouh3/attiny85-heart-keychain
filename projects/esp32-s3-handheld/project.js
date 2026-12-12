// AUTO-GENERATED FROM project.json BY tools/sync_projects.py — DO NOT EDIT BY HAND
(function (HWLab) {
  'use strict';
  HWLab.registerProject({
  "schemaVersion": 1,
  "id": "esp32-s3-handheld",
  "meta": {
    "title": "BMO ESP32-S3 Handheld Console",
    "switcherLabel": "BMO Handheld (ESP32-S3 · 31×46)",
    "subtitle": "31×46 Perfboard · Official 44-Pin ESP32-S3-N16R8 · 2.4\" ST7789 (8-Pin) · Shared FSPI MicroSD · 5 Passives · 8+4 Switches",
    "badge": "31×46 Perfboard · Datasheet-Audited 44-Pin",
    "accent": "#14b8a6",
    "evidenceLevel": "NOT_TESTED",
    "difficulty": "Intermediate",
    "defaultAmbientLight": 0.65,
    "wireBarTitle": "Datasheet-Verified Point-to-Point Wiring (pin_map.h + Espressif J1/J3 · W01–W27)",
    "indexToggleLabel": "Show Pin Labels",
    "wireLegend3d": "26–30 AWG: Red=3V3 · Black=GND · Yellow=SCK · Blue=MOSI · Purple=MISO (Step 8!) · Green/Blue/Yellow=8 Btns",
    "stageHintHtml": "Verified against <code class=\"font-mono text-teal-300\">pin_map.h</code> + official <strong class=\"text-white\">Espressif DevKitC-1 J1/J3</strong> 44-pin datasheet (<span class=\"text-amber-300\">fixes upstream wire_list.csv row drift</span>)",
    "inspectorIntroHtml": "Datasheet-verified CAD of your <strong class=\"text-teal-300\">BMO ESP32-S3 Handheld</strong> (<span class=\"font-mono text-white\">31×46</span> perfboard, official <span class=\"font-mono text-white\">22.86 mm</span> 44-pin DevKitC-1, real <span class=\"font-mono text-white\">3×2</span> hole 6×6 mm switches, and all 5 BOM passives). Open <strong class=\"text-pink-300\">Build Guide</strong> for the 11-step bench walkthrough!",
    "inspectorCards": [
      {
        "title": "Official Espressif J1/J3 Pinout",
        "titleClass": "text-teal-300",
        "bodyHtml": "Exact 22-pin headers at <span class=\"font-mono text-slate-200\">J3=C03</span> &amp; <span class=\"font-mono text-slate-200\">J1=C12</span> (<span class=\"font-mono text-slate-200\">R06..R27</span>, 22.86 mm), cross-checked against <span class=\"font-mono text-slate-200\">pin_map.h</span> — fixing upstream <span class=\"font-mono text-amber-300\">wire_list.csv</span> pin-row shifts."
      },
      {
        "title": "Bench Hard Stops Enforced",
        "titleClass": "text-red-400",
        "bodyHtml": "7 forbidden pins (<span class=\"font-mono text-slate-200\">0, 3, 35–37, 45, 46</span>) guarded in 2D/3D/DRC; <span class=\"font-mono text-purple-300\">W12 MISO</span> gated to Step 8 AFTER standalone <span class=\"font-mono text-slate-200\">&lt;= 3.35 V</span> multimeter test!"
      }
    ],
    "clearanceBannerHtml": "<div class=\"font-bold text-emerald-300 mb-1\">31×46 Perfboard &amp; 3.20 cm Enclosure Z-Stackup Clearances</div><p class=\"text-[11px] text-slate-300 leading-relaxed\">Rear cavity (<span class=\"font-mono text-white\">1.74 cm</span> depth) splits cleanly into <strong class=\"text-teal-300\">Upper Y (1.00–7.60 cm)</strong> for DevKitC-1 (<span class=\"font-mono\">25.4×62.74 mm</span>, <span class=\"text-emerald-300\">+0.39 cm</span> Z clear) + MicroSD + Boost, and <strong class=\"text-amber-300\">Lower Y (7.80–11.80 cm)</strong> for 2×AA (<span class=\"font-mono\">1.65 cm</span> + <span class=\"font-mono\">0.5 mm</span> insulator, <span class=\"text-emerald-300\">+0.09 cm</span> clear). All 10 face switches use true <span class=\"font-mono text-emerald-300\">6.5×4.5 mm (3×2 hole)</span> footprints.</p>"
  },
  "board": {
    "cols": 31,
    "rows": 46,
    "pitchMm": 2.54,
    "widthMm": 78.74,
    "heightMm": 116.84,
    "thicknessMm": 1.6,
    "padOdMm": 1.65,
    "padIdMm": 0.95,
    "maskColor": "#0d5c3a",
    "padColor": "#d9ae48",
    "silkscreen": {
      "style": "grid-cr",
      "colPrefix": "C",
      "rowPrefix": "R",
      "padDigits": 2,
      "ovalEdgePads": false,
      "hasRefColumnOnBack": false
    },
    "mountingHoles": [
      {
        "id": "MH_TL",
        "col": 2,
        "row": 2,
        "drillMm": 2.2,
        "odMm": 3.6
      },
      {
        "id": "MH_TR",
        "col": 30,
        "row": 2,
        "drillMm": 2.2,
        "odMm": 3.6
      },
      {
        "id": "MH_BL",
        "col": 2,
        "row": 45,
        "drillMm": 2.2,
        "odMm": 3.6
      },
      {
        "id": "MH_BR",
        "col": 30,
        "row": 45,
        "drillMm": 2.2,
        "odMm": 3.6
      }
    ],
    "enclosure": {
      "widthMm": 88.0,
      "heightMm": 124.0,
      "thicknessMm": 32.0,
      "holeC01R01Mm": [
        5.9,
        4.85
      ],
      "layers": [
        {
          "name": "Front shell wall & display lens",
          "z_start_cm": 0.0,
          "z_end_cm": 0.2,
          "thickness_cm": 0.2
        },
        {
          "name": "Tactile switches, button caps & ST7789 panel above perfboard",
          "z_start_cm": 0.2,
          "z_end_cm": 0.9,
          "thickness_cm": 0.7
        },
        {
          "name": "Perfboard FR-4 substrate (31x46 holes)",
          "z_start_cm": 0.9,
          "z_end_cm": 1.06,
          "thickness_cm": 0.16
        },
        {
          "name": "Rear solder joints & 28-30 AWG point-to-point wiring",
          "z_start_cm": 1.06,
          "z_end_cm": 1.26,
          "thickness_cm": 0.2
        },
        {
          "name": "Rear electronics & battery bay (split into Upper Y and Lower Y zones)",
          "z_start_cm": 1.26,
          "z_end_cm": 3.0,
          "thickness_cm": 1.74
        },
        {
          "name": "Back shell wall & battery door",
          "z_start_cm": 3.0,
          "z_end_cm": 3.2,
          "thickness_cm": 0.2
        }
      ],
      "rearZones": {
        "upper_zone": {
          "y_range_cm": [
            1.0,
            7.6
          ],
          "available_depth_cm": 1.74,
          "components": [
            {
              "name": "ESP32-S3-DevKitC-1-N16R8 (44-pin carrier)",
              "x_range_cm": [
                1.098,
                3.638
              ],
              "y_range_cm": [
                1.247,
                7.577
              ],
              "perfboard_cols": [
                3,
                13
              ],
              "perfboard_rows": [
                4,
                29
              ],
              "width_cm": 2.54,
              "height_cm": 6.33,
              "depth_cm": 1.35,
              "clearance_cm": 0.39
            },
            {
              "name": "MicroSD Breakout Module (3.3V SPI)",
              "x_range_cm": [
                4.4,
                6.8
              ],
              "y_range_cm": [
                1.5,
                5.7
              ],
              "perfboard_cols": [
                16,
                25
              ],
              "perfboard_rows": [
                5,
                21
              ],
              "width_cm": 2.4,
              "height_cm": 4.2,
              "depth_cm": 0.4,
              "clearance_cm": 1.34
            },
            {
              "name": "Pololu 5V Step-Up Boost Module (U3V40F5 / S7V7F5)",
              "x_range_cm": [
                4.9,
                6.93
              ],
              "y_range_cm": [
                5.95,
                7.47
              ],
              "perfboard_cols": [
                18,
                26
              ],
              "perfboard_rows": [
                22,
                28
              ],
              "width_cm": 2.03,
              "height_cm": 1.52,
              "depth_cm": 0.5,
              "clearance_cm": 1.24
            }
          ]
        },
        "lower_zone": {
          "y_range_cm": [
            7.8,
            11.8
          ],
          "available_depth_cm": 1.74,
          "components": [
            {
              "name": "2xAA NiMH Holder (Recommended) or 3xAA Holder",
              "x_range_cm": [
                1.5,
                7.3
              ],
              "y_range_cm": [
                8.1,
                11.3
              ],
              "width_cm": 5.8,
              "height_cm": 3.2,
              "depth_cm": 1.65,
              "clearance_cm": 0.09,
              "note": "Sits behind the flat solder side of D-pad and ABXY switches. Must NOT overlap the DevKitC-1 in Y (stacking both in Z would require 4.46 cm vs 3.20 cm shell thickness)."
            }
          ]
        }
      },
      "variant3xaaNotes": "BMO Handheld 3xAA Holder Fit Variant (Collision Check Only — Do Not Alter layout.json Defaults)"
    }
  },
  "variants": [
    {
      "id": "2xaa_safe",
      "label": "2×AA Safe Bay (3.20 cm)",
      "default": true
    },
    {
      "id": "3xaa_clash",
      "label": "3×AA Clash Test (Collision)",
      "default": false
    }
  ],
  "nets": [
    {
      "id": "power",
      "label": "3V3 & GND",
      "sublabel": "26 AWG + Caps",
      "color": "#ef4444",
      "defaultVisible": true
    },
    {
      "id": "display",
      "label": "Display SPI",
      "sublabel": "28 AWG 40/80M",
      "color": "#facc15",
      "defaultVisible": true
    },
    {
      "id": "microsd",
      "label": "MicroSD SPI",
      "sublabel": "28 AWG Shared",
      "color": "#c084fc",
      "defaultVisible": true
    },
    {
      "id": "buttons",
      "label": "8 Buttons",
      "sublabel": "30 AWG + W22",
      "color": "#22c55e",
      "defaultVisible": true
    },
    {
      "id": "expansion",
      "label": "Expansion (4)",
      "sublabel": "X/Y/L/R Opt",
      "color": "#fb923c",
      "defaultVisible": false
    }
  ],
  "cameraPresets3d": [
    {
      "id": "iso",
      "label": "Iso",
      "yaw": 0.44,
      "pitch": 0.24,
      "dist": 225,
      "tx": 0,
      "ty": 0,
      "tz": 0
    },
    {
      "id": "front",
      "label": "Front",
      "yaw": 0.0,
      "pitch": 0.03,
      "dist": 220,
      "tx": 0,
      "ty": 0,
      "tz": 0
    },
    {
      "id": "back",
      "label": "Back",
      "yaw": 3.14159,
      "pitch": 0.04,
      "dist": 220,
      "tx": 0,
      "ty": 0,
      "tz": 0
    },
    {
      "id": "side",
      "label": "Side (Z-Stack)",
      "yaw": 1.52,
      "pitch": 0.05,
      "dist": 185,
      "tx": 0,
      "ty": 0,
      "tz": 0
    },
    {
      "id": "devkit",
      "label": "ESP32 Macro",
      "yaw": 2.92,
      "pitch": 0.16,
      "dist": 95,
      "tx": -20,
      "ty": 16,
      "tz": -6
    },
    {
      "id": "wires",
      "label": "Wire Macro",
      "yaw": 3.22,
      "pitch": 0.18,
      "dist": 115,
      "tx": 0,
      "ty": 12,
      "tz": -2,
      "hideLayers": [
        "holders"
      ]
    }
  ],
  "explodeLayers": {
    "frontDisplay": 26.0,
    "frontControls": 12.0,
    "backWires": -5.5,
    "backParts": -10.5,
    "backModules": -17.5,
    "backPower": -34.0
  },
  "layerToggles3d": [
    {
      "id": "holders",
      "label": "AA Battery Bay",
      "default": true,
      "accent": "amber"
    },
    {
      "id": "forbidden",
      "label": "Forbidden Pins",
      "default": true,
      "accent": "red"
    },
    {
      "id": "expansion",
      "label": "Expansion (X/Y/L/R)",
      "default": false,
      "accent": "orange"
    }
  ],
  "parts": [
    {
      "id": "st7789_display",
      "shortName": "ST7789",
      "type": "tft-module",
      "side": "front",
      "name": "2.4\" ST7789VW SPI TFT Display (320×240, 8-Pin)",
      "value": "2.4\" 320×240 · 40/80 MHz FSPI",
      "coords": "FRONT · 8-Pin Header C14..C21, R03 (incl. BLK) · PCB 65.0×46.8 mm",
      "summary": "2.4\" 320×240 ST7789 SPI TFT mounted on the Front side with its 8-pin header (GND, VCC, SCK, MOSI, RST, DC, CS, BLK) passing straight into the top edge of the red carrier PCB. Shares FSPI bus (SCK=GPIO12, MOSI=GPIO11) with MicroSD via SpiArbiter::ScopedLock. Note: ST7789VW datasheet max serial write clock is 62.5 MHz — test at 40 MHz in bringup.ino first, then compare 80 MHz vs 40 MHz Safe Mode!",
      "stepInstalled": 4,
      "explodeLayer": "frontDisplay",
      "props": {
        "centerCoord": [
          16,
          11.5
        ],
        "pcbWidthMm": 65.0,
        "pcbHeightMm": 46.8,
        "activeWidthMm": 48.96,
        "activeHeightMm": 36.72,
        "screenLabel": "2.4\" ST7789 · 320×240 · 40/80 MHz"
      },
      "pins": [
        {
          "label": "1:GND",
          "coord": [
            14,
            3
          ],
          "color": "sky",
          "role": "GND <- DevKit J3#1 GND (C03,R06) via C_TFT"
        },
        {
          "label": "2:VCC",
          "coord": [
            15,
            3
          ],
          "color": "red",
          "role": "3.3V Supply <- DevKit J1#1 3V3 (C12,R06) via C_TFT"
        },
        {
          "label": "3:SCK",
          "coord": [
            16,
            3
          ],
          "color": "yellow",
          "role": "TFT_SCK <- DevKit GPIO12 (J1 #18 · C12,R23) (W03)"
        },
        {
          "label": "4:MOSI",
          "coord": [
            17,
            3
          ],
          "color": "sky",
          "role": "TFT_MOSI <- DevKit GPIO11 (J1 #17 · C12,R22) (W04)"
        },
        {
          "label": "5:RST",
          "coord": [
            18,
            3
          ],
          "color": "slate",
          "role": "TFT_RST <- DevKit GPIO9 (J1 #15 · C12,R20) (W07)"
        },
        {
          "label": "6:DC",
          "coord": [
            19,
            3
          ],
          "color": "emerald",
          "role": "TFT_DC <- DevKit GPIO8 (J1 #12 · C12,R17) (W06)"
        },
        {
          "label": "7:CS",
          "coord": [
            20,
            3
          ],
          "color": "orange",
          "role": "TFT_CS <- DevKit GPIO10 (J1 #16 · C12,R21) (W05 + R_CS1 10 kΩ pull-up)"
        },
        {
          "label": "8:BLK",
          "coord": [
            21,
            3
          ],
          "color": "red",
          "role": "Backlight Enable -> Tied to 3.3V via W01b (verify silkscreen: some boards have internal pull-up)"
        }
      ]
    },
    {
      "id": "esp32_devkit",
      "shortName": "ESP32-S3",
      "type": "devkit-carrier",
      "side": "back",
      "name": "ESP32-S3-DevKitC-1-N16R8 (Official 44-Pin Carrier)",
      "value": "16 MB Flash · 8 MB OPI PSRAM · 22.86 mm Pitch",
      "coords": "BACK · Upper Y Zone · J3=C03, J1=C12, R06..R27 (25.40×62.74 mm)",
      "summary": "Official Espressif ESP32-S3-DevKitC-1-N16R8 mounted on the BACK face (RF shield outward, antenna UP at R06, dual USB-C DOWN at R27). Exact 22 pins/side (44 total) with 22.86 mm (9-hole) header spacing: in Back view, J1 lands on C12 (facing display/SD!) and J3 lands on C03. CALIPER CHECK: wider third-party clones (e.g. YD-ESP32-S3) use 25.40 mm (10-hole) spacing — measure before soldering headers! NEVER solder to strapping (0, 3, 45, 46) or Octal PSRAM (35–37) pins!",
      "stepInstalled": 3,
      "explodeLayer": "backModules",
      "props": {
        "colsSpan": [
          3,
          12
        ],
        "rowsSpan": [
          6,
          27
        ],
        "j1Col": 12,
        "j3Col": 3,
        "widthMm": 25.4,
        "heightMm": 62.74,
        "depthMm": 13.5,
        "headerHeightMm": 4.8,
        "rfLabel": "ESP32-S3 WROOM-1",
        "boardLabel": "DevKitC-1 N16R8",
        "forbiddenPins": [
          0,
          3,
          26,
          27,
          28,
          29,
          30,
          31,
          32,
          33,
          34,
          35,
          36,
          37,
          45,
          46
        ]
      },
      "pins": [
        {
          "label": "J1#1 3V3",
          "coord": [
            12,
            6
          ],
          "color": "red",
          "role": "3.3V supply -> ST7789 VCC (W01), C_TFT, R_CS1"
        },
        {
          "label": "J1#2 3V3",
          "coord": [
            12,
            7
          ],
          "color": "red",
          "role": "3.3V supply -> MicroSD VCC Type A (W08), C_SD1/2, R_CS2"
        },
        {
          "label": "J1#21 5V",
          "coord": [
            12,
            26
          ],
          "color": "amber",
          "role": "5V / VBUS — Stage 2 Boost 5V Out OR Type B Catalex SD VCC (never power with USB simultaneously!)"
        },
        {
          "label": "J1#22 GND",
          "coord": [
            12,
            27
          ],
          "color": "sky",
          "role": "GND return -> MicroSD GND (W09), C_SD1/2"
        },
        {
          "label": "J1#4 GPIO4",
          "coord": [
            12,
            9
          ],
          "color": "emerald",
          "role": "BTN_UP (W14 -> SW_UP, active-LOW INPUT_PULLUP)"
        },
        {
          "label": "J1#5 GPIO5",
          "coord": [
            12,
            10
          ],
          "color": "emerald",
          "role": "BTN_DOWN (W15 -> SW_DOWN, active-LOW INPUT_PULLUP)"
        },
        {
          "label": "J1#6 GPIO6",
          "coord": [
            12,
            11
          ],
          "color": "emerald",
          "role": "BTN_LEFT (W16 -> SW_LEFT, active-LOW INPUT_PULLUP)"
        },
        {
          "label": "J1#7 GPIO7",
          "coord": [
            12,
            12
          ],
          "color": "emerald",
          "role": "BTN_RIGHT (W17 -> SW_RIGHT, active-LOW INPUT_PULLUP)"
        },
        {
          "label": "J1#8 GPIO15",
          "coord": [
            12,
            13
          ],
          "color": "purple",
          "role": "SD_MISO (W12 -> MicroSD MISO; connect ONLY after standalone MISO <= 3.35V test!)"
        },
        {
          "label": "J1#9 GPIO16",
          "coord": [
            12,
            14
          ],
          "color": "sky",
          "role": "BTN_A (W18 -> SW_A, active-LOW INPUT_PULLUP)"
        },
        {
          "label": "J1#10 GPIO17",
          "coord": [
            12,
            15
          ],
          "color": "sky",
          "role": "BTN_B (W19 -> SW_B, active-LOW INPUT_PULLUP)"
        },
        {
          "label": "J1#11 GPIO18",
          "coord": [
            12,
            16
          ],
          "color": "yellow",
          "role": "BTN_START (W20 -> SW_START, active-LOW INPUT_PULLUP)"
        },
        {
          "label": "J1#12 GPIO8",
          "coord": [
            12,
            17
          ],
          "color": "amber",
          "role": "TFT_DC (W06 -> ST7789 DC)"
        },
        {
          "label": "J1#15 GPIO9",
          "coord": [
            12,
            20
          ],
          "color": "amber",
          "role": "TFT_RST (W07 -> ST7789 RST)"
        },
        {
          "label": "J1#16 GPIO10",
          "coord": [
            12,
            21
          ],
          "color": "amber",
          "role": "TFT_CS (W05 -> ST7789 CS + R_CS1 10 kΩ pull-up to 3V3)"
        },
        {
          "label": "J1#17 GPIO11",
          "coord": [
            12,
            22
          ],
          "color": "amber",
          "role": "Shared FSPI MOSI (W04 -> ST7789 MOSI; W11 -> MicroSD MOSI)"
        },
        {
          "label": "J1#18 GPIO12",
          "coord": [
            12,
            23
          ],
          "color": "amber",
          "role": "Shared FSPI SCK (W03 -> ST7789 SCK; W10 -> MicroSD SCK)"
        },
        {
          "label": "J1#19 GPIO13",
          "coord": [
            12,
            24
          ],
          "color": "purple",
          "role": "SD_CS (W13 -> MicroSD CS + R_CS2 10 kΩ pull-up to 3V3)"
        },
        {
          "label": "J1#20 GPIO14",
          "coord": [
            12,
            25
          ],
          "color": "orange",
          "role": "BTN_X optional expansion (W23 -> SW_X, unsoldered Stage 1)"
        },
        {
          "label": "J3#1 GND",
          "coord": [
            3,
            6
          ],
          "color": "sky",
          "role": "GND return -> ST7789 GND (W02) & C_TFT"
        },
        {
          "label": "J3#6 GPIO42",
          "coord": [
            3,
            11
          ],
          "color": "orange",
          "role": "BTN_Y optional expansion (W24 -> SW_Y, unsoldered Stage 1)"
        },
        {
          "label": "J3#16 GPIO48",
          "coord": [
            3,
            21
          ],
          "color": "orange",
          "role": "BTN_R optional expansion (W26 -> SW_R; note: shares v1.0 onboard WS2812 RGB LED!)"
        },
        {
          "label": "J3#17 GPIO47",
          "coord": [
            3,
            22
          ],
          "color": "orange",
          "role": "BTN_L optional expansion (W25 -> SW_L, unsoldered Stage 1)"
        },
        {
          "label": "J3#18 GPIO21",
          "coord": [
            3,
            23
          ],
          "color": "yellow",
          "role": "BTN_SELECT (W21 -> SW_SELECT, active-LOW INPUT_PULLUP)"
        },
        {
          "label": "J3#21 GND",
          "coord": [
            3,
            26
          ],
          "color": "sky",
          "role": "GND -> Common 8-Button GND Daisy-Chain Bus (W22)"
        },
        {
          "label": "J3#22 GND",
          "coord": [
            3,
            27
          ],
          "color": "sky",
          "role": "Spare GND / Stage 2 Power Return"
        },
        {
          "label": "J1#13 GPIO3 (STRAP)",
          "coord": [
            12,
            18
          ],
          "color": "red",
          "forbidden": true,
          "role": "DO NOT SOLDER — Boot strapping pin (JTAG source)"
        },
        {
          "label": "J1#14 GPIO46 (STRAP)",
          "coord": [
            12,
            19
          ],
          "color": "red",
          "forbidden": true,
          "role": "DO NOT SOLDER — Boot strapping pin (ROM log, input-only)"
        },
        {
          "label": "J3#11 GPIO37 (PSRAM)",
          "coord": [
            3,
            16
          ],
          "color": "red",
          "forbidden": true,
          "role": "DO NOT SOLDER — Reserved for 8 MB Octal SPI PSRAM"
        },
        {
          "label": "J3#12 GPIO36 (PSRAM)",
          "coord": [
            3,
            17
          ],
          "color": "red",
          "forbidden": true,
          "role": "DO NOT SOLDER — Reserved for 8 MB Octal SPI PSRAM"
        },
        {
          "label": "J3#13 GPIO35 (PSRAM)",
          "coord": [
            3,
            18
          ],
          "color": "red",
          "forbidden": true,
          "role": "DO NOT SOLDER — Reserved for 8 MB Octal SPI PSRAM"
        },
        {
          "label": "J3#14 GPIO0 (BOOT)",
          "coord": [
            3,
            19
          ],
          "color": "red",
          "forbidden": true,
          "role": "DO NOT SOLDER — Boot mode strapping pin"
        },
        {
          "label": "J3#15 GPIO45 (STRAP)",
          "coord": [
            3,
            20
          ],
          "color": "red",
          "forbidden": true,
          "role": "DO NOT SOLDER — VDD_SPI voltage strapping pin"
        }
      ]
    },
    {
      "id": "microsd_breakout",
      "shortName": "MicroSD",
      "type": "microsd-breakout",
      "side": "back",
      "name": "MicroSD SPI Breakout Module (Type A 3.3V Recommended)",
      "value": "Shared FSPI · Verify MISO <= 3.35V!",
      "coords": "BACK · Upper Y Zone · Header C18, R07..R12 · Envelope C18..C27, R06..R20",
      "summary": "SPI MicroSD breakout beside DevKitC-1 in the Upper Y Zone (1.34 cm spare Z clearance). TYPE A (3.3V-only, no AMS1117, e.g. Adafruit #4682 — RECOMMENDED): wire VCC to 3V3 ONLY. TYPE B (5V blue Catalex with AMS1117-3.3 + 74LVC125A): wire VCC to 5V (J1#21) ONLY — never test Type B on 3V3 (causes ~2.2V brownout & false-pass!). ALWAYS verify silkscreen pin order on your physical board and verify standalone MISO <= 3.35V (no card + FAT32 card) BEFORE soldering W12 to GPIO 15!",
      "stepInstalled": 5,
      "explodeLayer": "backModules",
      "props": {
        "colsSpan": [
          18,
          27
        ],
        "rowsSpan": [
          6,
          20
        ],
        "widthMm": 24.0,
        "heightMm": 38.0,
        "depthMm": 4.0
      },
      "pins": [
        {
          "label": "VCC",
          "coord": [
            18,
            7
          ],
          "color": "red",
          "role": "Type A (3.3V-only, e.g. Adafruit #4682) -> 3V3 (W08); Type B (5V AMS1117 Catalex) -> 5V (J1#21)!"
        },
        {
          "label": "GND",
          "coord": [
            18,
            8
          ],
          "color": "sky",
          "role": "GND <- DevKit J1#22 GND (C12,R27) via C_SD1/C_SD2 (W09)"
        },
        {
          "label": "SCK",
          "coord": [
            18,
            9
          ],
          "color": "yellow",
          "role": "SD_SCK (shared FSPI) <- DevKit GPIO12 (J1 #18 · C12,R23) (W10)"
        },
        {
          "label": "MOSI",
          "coord": [
            18,
            10
          ],
          "color": "sky",
          "role": "SD_MOSI (shared FSPI) <- DevKit GPIO11 (J1 #17 · C12,R22) (W11)"
        },
        {
          "label": "MISO",
          "coord": [
            18,
            11
          ],
          "color": "purple",
          "role": "SD_MISO <- DevKit GPIO15 (J1 #8 · C12,R13) (W12 — solder ONLY in Step 8 after standalone MISO <= 3.35V passes!)"
        },
        {
          "label": "CS",
          "coord": [
            18,
            12
          ],
          "color": "slate",
          "role": "SD_CS <- DevKit GPIO13 (J1 #19 · C12,R24) (W13 + R_CS2 10 kΩ pull-up)"
        }
      ]
    },
    {
      "id": "c_tft",
      "shortName": "C_TFT",
      "type": "cap-ceramic",
      "side": "back",
      "name": "Display Local Decoupling Capacitor (0.1 µF Ceramic · 104)",
      "value": "0.1 µF (104)",
      "coords": "BACK · C14,R04 (GND) ↔ C15,R04 (3V3)",
      "summary": "0.1 µF (100 nF, marked '104') non-polarized ceramic disc capacitor placed directly 2.54 mm below the ST7789 display GND/VCC header pins (C14/C15, R03) to suppress high-frequency FSPI switching noise.",
      "stepInstalled": 4,
      "explodeLayer": "backParts",
      "props": {
        "codeLabel": "104"
      },
      "pins": [
        {
          "label": "GND",
          "coord": [
            14,
            4
          ],
          "color": "sky",
          "role": "Display local GND (2.54 mm below ST7789 GND C14,R03)"
        },
        {
          "label": "3V3",
          "coord": [
            15,
            4
          ],
          "color": "red",
          "role": "Display local 3.3V (2.54 mm below ST7789 VCC C15,R03)"
        }
      ]
    },
    {
      "id": "r_cs1",
      "shortName": "R_CS1",
      "type": "resistor-axial",
      "side": "back",
      "name": "TFT_CS Pull-Up Resistor (10 kΩ · 1/4W)",
      "value": "10 kΩ",
      "coords": "BACK · C15,R13 (3V3) ↔ C15,R17 (TFT_CS GPIO10)",
      "summary": "Mandatory 10 kΩ pull-up resistor between 3V3 and TFT_CS (GPIO 10). Keeps the ST7789 chip-select cleanly HIGH (deselected) during boot and during MicroSD SPI transactions so both SPI devices never collide on the bus!",
      "stepInstalled": 4,
      "explodeLayer": "backParts",
      "props": {
        "bodyColor": "#38bdf8",
        "bandColors": [
          "#78350f",
          "#0f172a",
          "#0f172a",
          "#ef4444",
          "#78350f"
        ]
      },
      "pins": [
        {
          "label": "3V3",
          "coord": [
            15,
            13
          ],
          "color": "red",
          "role": "Tied to 3.3V rail (W_RCS1_3V3)"
        },
        {
          "label": "TFT_CS",
          "coord": [
            15,
            17
          ],
          "color": "orange",
          "role": "Tied to TFT_CS / GPIO 10 (W_RCS1_CS)"
        }
      ]
    },
    {
      "id": "c_sd1",
      "shortName": "C_SD1",
      "type": "cap-electrolytic",
      "side": "back",
      "name": "MicroSD Bulk Electrolytic Capacitor (10 µF · 10–16V)",
      "value": "10 µF",
      "coords": "BACK · C16,R05 (+ VCC) · C16,R06 (− GND)",
      "summary": "Polarized 10 µF radial electrolytic reservoir capacitor right beside the MicroSD power pins. Absorbs the sharp 40–100 mA current spikes when a MicroSD card initializes or writes saves (.sav / .s01). POLARITY CRITICAL: long leg (+) to VCC (C16,R05), white stripe (−) to GND (C16,R06)!",
      "stepInstalled": 5,
      "explodeLayer": "backParts",
      "props": {
        "diameterMm": 5.0,
        "lengthMm": 7.0,
        "foldedUp": false
      },
      "pins": [
        {
          "label": "+ (VCC)",
          "coord": [
            16,
            5
          ],
          "color": "red",
          "role": "Long lead (+) -> MicroSD VCC rail"
        },
        {
          "label": "− (GND)",
          "coord": [
            16,
            6
          ],
          "color": "sky",
          "role": "Short lead / white stripe (−) -> MicroSD GND"
        }
      ]
    },
    {
      "id": "c_sd2",
      "shortName": "C_SD2",
      "type": "cap-ceramic",
      "side": "back",
      "name": "MicroSD High-Frequency Decoupling Cap (0.1 µF · 104)",
      "value": "0.1 µF (104)",
      "coords": "BACK · C15,R07 (VCC) ↔ C15,R08 (GND)",
      "summary": "0.1 µF (100 nF, marked '104') ceramic disc capacitor paired with C_SD1 right next to the MicroSD breakout power header to filter fast SPI clock edges.",
      "stepInstalled": 5,
      "explodeLayer": "backParts",
      "props": {
        "codeLabel": "104"
      },
      "pins": [
        {
          "label": "VCC",
          "coord": [
            15,
            7
          ],
          "color": "red",
          "role": "MicroSD VCC rail (W08 passes directly through this pad)"
        },
        {
          "label": "GND",
          "coord": [
            15,
            8
          ],
          "color": "sky",
          "role": "MicroSD GND return (W09)"
        }
      ]
    },
    {
      "id": "r_cs2",
      "shortName": "R_CS2",
      "type": "resistor-axial",
      "side": "back",
      "name": "SD_CS Pull-Up Resistor (10 kΩ · 1/4W)",
      "value": "10 kΩ",
      "coords": "BACK · C15,R19 (3V3) ↔ C15,R23 (SD_CS GPIO13)",
      "summary": "Mandatory 10 kΩ pull-up resistor between 3V3 and SD_CS (GPIO 13). Keeps the MicroSD card cleanly deselected during boot and during 40/80 MHz ST7789 display DMA bursts!",
      "stepInstalled": 5,
      "explodeLayer": "backParts",
      "props": {
        "bodyColor": "#38bdf8",
        "bandColors": [
          "#78350f",
          "#0f172a",
          "#0f172a",
          "#ef4444",
          "#78350f"
        ]
      },
      "pins": [
        {
          "label": "3V3",
          "coord": [
            15,
            19
          ],
          "color": "red",
          "role": "Tied to 3.3V rail (W_RCS2_3V3)"
        },
        {
          "label": "SD_CS",
          "coord": [
            15,
            23
          ],
          "color": "purple",
          "role": "Tied to SD_CS / GPIO 13 (W_RCS2_CS)"
        }
      ]
    },
    {
      "id": "boost_module",
      "shortName": "5V Boost",
      "type": "boost-module",
      "side": "back",
      "name": "5V Step-Up Boost Module (Stage 2 · PowerBoost 1000 Basic #2030)",
      "value": "2×AA (1.8–5.5V) -> 5.2V >= 1A (ADR-0006)",
      "coords": "BACK · Upper Y Lower-Right · Header C18, R23..R27 · Envelope C18..C28, R22..R29",
      "summary": "STAGE 2 PORTABLE POWER SLOT (leave empty during Stage 1 USB-C bench bring-up!). Vetted for 2×AA NiMH (2.0–2.9 V): Adafruit PowerBoost 1000 Basic (#2030, TPS61030, 29×23 mm) or TI TPS61022 carrier. Disqualified for 2×AA: Pololu S7V7F5 (~500 mA boost limit) & Pololu U3V40F5 (2.7 V min start-up). Must be preceded by MF-R300 (3.0A polyfuse), >= 3A DC SW1 switch, and DMP2035U reverse-polarity P-MOSFET (Drain->Batt+/F1, Source->Boost BAT+, Gate->GND)!",
      "stepInstalled": 10,
      "explodeLayer": "backModules",
      "props": {
        "colsSpan": [
          18,
          28
        ],
        "rowsSpan": [
          22,
          29
        ],
        "widthMm": 29.0,
        "heightMm": 21.0,
        "depthMm": 7.5
      },
      "pins": [
        {
          "label": "BAT+",
          "coord": [
            18,
            23
          ],
          "color": "red",
          "role": "Stage 2 Battery In (+2.0–2.9V) <- Q1 DMP2035U Source <- SW1 (>=3A) <- F1 MF-R300 <- 2×AA (+)"
        },
        {
          "label": "GND",
          "coord": [
            18,
            24
          ],
          "color": "sky",
          "role": "Stage 2 Common Ground <-> 2×AA (−) & DevKit GND"
        },
        {
          "label": "5V",
          "coord": [
            18,
            25
          ],
          "color": "amber",
          "role": "Stage 2 5.0V/5.2V Out -> DevKit J1#21 5V (opt. 1N5822 diode; NEVER connect with USB-C!)"
        },
        {
          "label": "EN",
          "coord": [
            18,
            26
          ],
          "color": "emerald",
          "role": "Enable (float=ON, tie to GND=shutdown; ~20µA standby)"
        },
        {
          "label": "LBO",
          "coord": [
            18,
            27
          ],
          "color": "slate",
          "role": "Low Battery Output (note: PowerBoost #2030 triggers at 3.2V LiPo threshold, unused for 2×AA NiMH)"
        }
      ]
    },
    {
      "id": "battery_2xaa",
      "shortName": "2×AA Pack",
      "type": "battery-aa-pack",
      "side": "back",
      "name": "2×AA NiMH Battery Holder + 0.5 mm Insulator (Stage 2 Safe Bay)",
      "value": "58.0×32.0×16.5 mm · +0.9 mm Z Clear",
      "coords": "BACK · Lower Y Zone · y = 8.10..11.30 cm (behind flat-trimmed button pins)",
      "summary": "STAGE 2 PORTABLE POWER (do NOT install until USB-C bring-up Steps 8–9 pass!). Sits in the Lower Y Zone (y=8.10..11.30 cm, +5.4 mm clear below DevKitC-1 bottom!) with a mandatory 0.5 mm Kapton/fishpaper insulating barrier over the flat-trimmed button solder pins. Total thickness = 3.11 cm inside 3.20 cm shell (+0.09 cm Z clearance). HARD SAFETY RULE: ALWAYS flip SW1 OFF AND remove 1 AA cell before connecting USB-C!",
      "stepInstalled": 10,
      "explodeLayer": "backPower",
      "variant": "2xaa_safe",
      "props": {
        "cellCount": 2,
        "centerCoord": [
          16,
          37.28
        ],
        "widthMm": 58.0,
        "heightMm": 32.0,
        "depthMm": 16.5,
        "collisionWarning": false
      },
      "pins": []
    },
    {
      "id": "battery_3xaa",
      "shortName": "3×AA Clash",
      "type": "battery-aa-pack",
      "side": "back",
      "name": "3×AA Battery Holder Variant (PROVEN Y/Z COLLISION)",
      "value": "58.0×48.0×16.5 mm · CLASHES WITH DEVKITC-1",
      "coords": "BACK · Collides with DevKitC-1 by ~2.6 mm Y & 12.6 mm Z!",
      "summary": "Analytical collision test from hardware/layout_3xaa_variant.json: a 3×AA holder (4.80 cm tall, y=7.30..12.10 cm) exceeds the 4.61 cm clear span below DevKitC-1 (y_max=7.56 cm), overlapping DevKitC-1 by ~2.6 mm in Y and clashing by 12.6 mm in Z inside the 3.20 cm shell (needs 4.46 cm). Choosing 3×AA requires growing the enclosure height by +0.6–1.0 cm.",
      "stepInstalled": 10,
      "explodeLayer": "backPower",
      "variant": "3xaa_clash",
      "props": {
        "cellCount": 3,
        "centerCoord": [
          16,
          37.28
        ],
        "widthMm": 58.0,
        "heightMm": 48.0,
        "depthMm": 16.5,
        "collisionWarning": true
      },
      "pins": []
    },
    {
      "id": "sw_up",
      "shortName": "SW_UP",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: UP (BTN_UP · GPIO 4)",
      "value": "6×6×7 mm 4-Pin (B3F-1000 · 6.5×4.5 mm pitch)",
      "coords": "FRONT · 4-Pin 6×6 mm · SIG C06/C09,R30 · GND C06/C09,R32",
      "summary": "Active Stage 1 6×6 mm 4-pin tactile switch (3×2 hole span: horizontally bridged 6.5 mm leg pairs, vertically switched 4.5 mm gap). Active-LOW from GPIO4 (J1 #4 · C12,R09) to GND (internal INPUT_PULLUP).",
      "stepInstalled": 6,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "UP",
        "accentColor": "#22c55e",
        "centerCoord": [
          7.5,
          31.0
        ],
        "rightAngle": false,
        "gpio": 4,
        "group": "dpad"
      },
      "pins": [
        {
          "label": "SIG-L (GPIO4)",
          "coord": [
            6,
            30
          ],
          "color": "emerald",
          "role": "Top bridged pair (SIG) — internally joined to C09,R30; -> DevKit GPIO4 (J1 #4 · C12,R09)"
        },
        {
          "label": "SIG-R (GPIO4)",
          "coord": [
            9,
            30
          ],
          "color": "emerald",
          "role": "Top bridged pair (SIG) — internally joined to C06,R30"
        },
        {
          "label": "GND-L",
          "coord": [
            6,
            32
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C09,R32; -> Button GND bus (W22)"
        },
        {
          "label": "GND-R",
          "coord": [
            9,
            32
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C06,R32"
        }
      ]
    },
    {
      "id": "sw_down",
      "shortName": "SW_DOWN",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: DOWN (BTN_DOWN · GPIO 5)",
      "value": "6×6×7 mm 4-Pin (B3F-1000 · 6.5×4.5 mm pitch)",
      "coords": "FRONT · 4-Pin 6×6 mm · SIG C06/C09,R39 · GND C06/C09,R41",
      "summary": "Active Stage 1 6×6 mm 4-pin tactile switch (3×2 hole span: horizontally bridged 6.5 mm leg pairs, vertically switched 4.5 mm gap). Active-LOW from GPIO5 (J1 #5 · C12,R10) to GND (internal INPUT_PULLUP).",
      "stepInstalled": 6,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "DOW",
        "accentColor": "#22c55e",
        "centerCoord": [
          7.5,
          40.0
        ],
        "rightAngle": false,
        "gpio": 5,
        "group": "dpad"
      },
      "pins": [
        {
          "label": "SIG-L (GPIO5)",
          "coord": [
            6,
            39
          ],
          "color": "emerald",
          "role": "Top bridged pair (SIG) — internally joined to C09,R39; -> DevKit GPIO5 (J1 #5 · C12,R10)"
        },
        {
          "label": "SIG-R (GPIO5)",
          "coord": [
            9,
            39
          ],
          "color": "emerald",
          "role": "Top bridged pair (SIG) — internally joined to C06,R39"
        },
        {
          "label": "GND-L",
          "coord": [
            6,
            41
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C09,R41; -> Button GND bus (W22)"
        },
        {
          "label": "GND-R",
          "coord": [
            9,
            41
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C06,R41"
        }
      ]
    },
    {
      "id": "sw_left",
      "shortName": "SW_LEFT",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: LEFT (BTN_LEFT · GPIO 6)",
      "value": "6×6×7 mm 4-Pin (B3F-1000 · 6.5×4.5 mm pitch)",
      "coords": "FRONT · 4-Pin 6×6 mm · SIG C02/C05,R34 · GND C02/C05,R36",
      "summary": "Active Stage 1 6×6 mm 4-pin tactile switch (3×2 hole span: horizontally bridged 6.5 mm leg pairs, vertically switched 4.5 mm gap). Active-LOW from GPIO6 (J1 #6 · C12,R11) to GND (internal INPUT_PULLUP).",
      "stepInstalled": 6,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "LEF",
        "accentColor": "#22c55e",
        "centerCoord": [
          3.5,
          35.0
        ],
        "rightAngle": false,
        "gpio": 6,
        "group": "dpad"
      },
      "pins": [
        {
          "label": "SIG-L (GPIO6)",
          "coord": [
            2,
            34
          ],
          "color": "emerald",
          "role": "Top bridged pair (SIG) — internally joined to C05,R34; -> DevKit GPIO6 (J1 #6 · C12,R11)"
        },
        {
          "label": "SIG-R (GPIO6)",
          "coord": [
            5,
            34
          ],
          "color": "emerald",
          "role": "Top bridged pair (SIG) — internally joined to C02,R34"
        },
        {
          "label": "GND-L",
          "coord": [
            2,
            36
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C05,R36; -> Button GND bus (W22)"
        },
        {
          "label": "GND-R",
          "coord": [
            5,
            36
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C02,R36"
        }
      ]
    },
    {
      "id": "sw_right",
      "shortName": "SW_RIGHT",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: RIGHT (BTN_RIGHT · GPIO 7)",
      "value": "6×6×7 mm 4-Pin (B3F-1000 · 6.5×4.5 mm pitch)",
      "coords": "FRONT · 4-Pin 6×6 mm · SIG C11/C14,R34 · GND C11/C14,R36",
      "summary": "Active Stage 1 6×6 mm 4-pin tactile switch (3×2 hole span: horizontally bridged 6.5 mm leg pairs, vertically switched 4.5 mm gap). Active-LOW from GPIO7 (J1 #7 · C12,R12) to GND (internal INPUT_PULLUP).",
      "stepInstalled": 6,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "RIG",
        "accentColor": "#22c55e",
        "centerCoord": [
          12.5,
          35.0
        ],
        "rightAngle": false,
        "gpio": 7,
        "group": "dpad"
      },
      "pins": [
        {
          "label": "SIG-L (GPIO7)",
          "coord": [
            11,
            34
          ],
          "color": "emerald",
          "role": "Top bridged pair (SIG) — internally joined to C14,R34; -> DevKit GPIO7 (J1 #7 · C12,R12)"
        },
        {
          "label": "SIG-R (GPIO7)",
          "coord": [
            14,
            34
          ],
          "color": "emerald",
          "role": "Top bridged pair (SIG) — internally joined to C11,R34"
        },
        {
          "label": "GND-L",
          "coord": [
            11,
            36
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C14,R36; -> Button GND bus (W22)"
        },
        {
          "label": "GND-R",
          "coord": [
            14,
            36
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C11,R36"
        }
      ]
    },
    {
      "id": "sw_select",
      "shortName": "SW_SELECT",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: SELECT (BTN_SELECT · GPIO 21)",
      "value": "6×6×7 mm 4-Pin (B3F-1000 · 6.5×4.5 mm pitch)",
      "coords": "FRONT · 4-Pin 6×6 mm · SIG C12/C15,R43 · GND C12/C15,R45",
      "summary": "Active Stage 1 6×6 mm 4-pin tactile switch (3×2 hole span: horizontally bridged 6.5 mm leg pairs, vertically switched 4.5 mm gap). Active-LOW from GPIO21 (J3 #18 · C03,R23) to GND (internal INPUT_PULLUP).",
      "stepInstalled": 6,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "SEL",
        "accentColor": "#facc15",
        "centerCoord": [
          13.5,
          44.0
        ],
        "rightAngle": false,
        "gpio": 21,
        "group": "system"
      },
      "pins": [
        {
          "label": "SIG-L (GPIO21)",
          "coord": [
            12,
            43
          ],
          "color": "yellow",
          "role": "Top bridged pair (SIG) — internally joined to C15,R43; -> DevKit GPIO21 (J3 #18 · C03,R23)"
        },
        {
          "label": "SIG-R (GPIO21)",
          "coord": [
            15,
            43
          ],
          "color": "yellow",
          "role": "Top bridged pair (SIG) — internally joined to C12,R43"
        },
        {
          "label": "GND-L",
          "coord": [
            12,
            45
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C15,R45; -> Button GND bus (W22)"
        },
        {
          "label": "GND-R",
          "coord": [
            15,
            45
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C12,R45"
        }
      ]
    },
    {
      "id": "sw_start",
      "shortName": "SW_START",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: START (BTN_START · GPIO 18)",
      "value": "6×6×7 mm 4-Pin (B3F-1000 · 6.5×4.5 mm pitch)",
      "coords": "FRONT · 4-Pin 6×6 mm · SIG C18/C21,R43 · GND C18/C21,R45",
      "summary": "Active Stage 1 6×6 mm 4-pin tactile switch (3×2 hole span: horizontally bridged 6.5 mm leg pairs, vertically switched 4.5 mm gap). Active-LOW from GPIO18 (J1 #11 · C12,R16) to GND (internal INPUT_PULLUP).",
      "stepInstalled": 6,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "STA",
        "accentColor": "#facc15",
        "centerCoord": [
          19.5,
          44.0
        ],
        "rightAngle": false,
        "gpio": 18,
        "group": "system"
      },
      "pins": [
        {
          "label": "SIG-L (GPIO18)",
          "coord": [
            18,
            43
          ],
          "color": "yellow",
          "role": "Top bridged pair (SIG) — internally joined to C21,R43; -> DevKit GPIO18 (J1 #11 · C12,R16)"
        },
        {
          "label": "SIG-R (GPIO18)",
          "coord": [
            21,
            43
          ],
          "color": "yellow",
          "role": "Top bridged pair (SIG) — internally joined to C18,R43"
        },
        {
          "label": "GND-L",
          "coord": [
            18,
            45
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C21,R45; -> Button GND bus (W22)"
        },
        {
          "label": "GND-R",
          "coord": [
            21,
            45
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C18,R45"
        }
      ]
    },
    {
      "id": "sw_b",
      "shortName": "SW_B",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: B (BTN_B · GPIO 17)",
      "value": "6×6×7 mm 4-Pin (B3F-1000 · 6.5×4.5 mm pitch)",
      "coords": "FRONT · 4-Pin 6×6 mm · SIG C24/C27,R38 · GND C24/C27,R40",
      "summary": "Active Stage 1 6×6 mm 4-pin tactile switch (3×2 hole span: horizontally bridged 6.5 mm leg pairs, vertically switched 4.5 mm gap). Active-LOW from GPIO17 (J1 #10 · C12,R15) to GND (internal INPUT_PULLUP).",
      "stepInstalled": 6,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "B",
        "accentColor": "#38bdf8",
        "centerCoord": [
          25.5,
          39.0
        ],
        "rightAngle": false,
        "gpio": 17,
        "group": "abxy"
      },
      "pins": [
        {
          "label": "SIG-L (GPIO17)",
          "coord": [
            24,
            38
          ],
          "color": "sky",
          "role": "Top bridged pair (SIG) — internally joined to C27,R38; -> DevKit GPIO17 (J1 #10 · C12,R15)"
        },
        {
          "label": "SIG-R (GPIO17)",
          "coord": [
            27,
            38
          ],
          "color": "sky",
          "role": "Top bridged pair (SIG) — internally joined to C24,R38"
        },
        {
          "label": "GND-L",
          "coord": [
            24,
            40
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C27,R40; -> Button GND bus (W22)"
        },
        {
          "label": "GND-R",
          "coord": [
            27,
            40
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C24,R40"
        }
      ]
    },
    {
      "id": "sw_a",
      "shortName": "SW_A",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: A (BTN_A · GPIO 16)",
      "value": "6×6×7 mm 4-Pin (B3F-1000 · 6.5×4.5 mm pitch)",
      "coords": "FRONT · 4-Pin 6×6 mm · SIG C28/C31,R34 · GND C28/C31,R36",
      "summary": "Active Stage 1 6×6 mm 4-pin tactile switch (3×2 hole span: horizontally bridged 6.5 mm leg pairs, vertically switched 4.5 mm gap). Active-LOW from GPIO16 (J1 #9 · C12,R14) to GND (internal INPUT_PULLUP).",
      "stepInstalled": 6,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "A",
        "accentColor": "#38bdf8",
        "centerCoord": [
          29.5,
          35.0
        ],
        "rightAngle": false,
        "gpio": 16,
        "group": "abxy"
      },
      "pins": [
        {
          "label": "SIG-L (GPIO16)",
          "coord": [
            28,
            34
          ],
          "color": "sky",
          "role": "Top bridged pair (SIG) — internally joined to C31,R34; -> DevKit GPIO16 (J1 #9 · C12,R14)"
        },
        {
          "label": "SIG-R (GPIO16)",
          "coord": [
            31,
            34
          ],
          "color": "sky",
          "role": "Top bridged pair (SIG) — internally joined to C28,R34"
        },
        {
          "label": "GND-L",
          "coord": [
            28,
            36
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C31,R36; -> Button GND bus (W22)"
        },
        {
          "label": "GND-R",
          "coord": [
            31,
            36
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C28,R36"
        }
      ]
    },
    {
      "id": "sw_x",
      "shortName": "SW_X",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: X (BTN_X · GPIO 14)",
      "value": "6×6×7 mm 4-Pin (B3F-1000 · 6.5×4.5 mm pitch)",
      "coords": "FRONT · 4-Pin 6×6 mm · SIG C24/C27,R30 · GND C24/C27,R32",
      "summary": "Optional expansion (unsoldered in Stage 1) 6×6 mm 4-pin tactile switch (3×2 hole span: horizontally bridged 6.5 mm leg pairs, vertically switched 4.5 mm gap). Active-LOW from GPIO14 (J1 #20 · C12,R25) to GND (internal INPUT_PULLUP).",
      "stepInstalled": 11,
      "explodeLayer": "frontControls",
      "optionalGroup": "expansion",
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "X",
        "accentColor": "#38bdf8",
        "centerCoord": [
          25.5,
          31.0
        ],
        "rightAngle": false,
        "gpio": 14,
        "group": "abxy"
      },
      "pins": [
        {
          "label": "SIG-L (GPIO14)",
          "coord": [
            24,
            30
          ],
          "color": "sky",
          "role": "Top bridged pair (SIG) — internally joined to C27,R30; -> DevKit GPIO14 (J1 #20 · C12,R25)"
        },
        {
          "label": "SIG-R (GPIO14)",
          "coord": [
            27,
            30
          ],
          "color": "sky",
          "role": "Top bridged pair (SIG) — internally joined to C24,R30"
        },
        {
          "label": "GND-L",
          "coord": [
            24,
            32
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C27,R32; -> Button GND bus (W22)"
        },
        {
          "label": "GND-R",
          "coord": [
            27,
            32
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C24,R32"
        }
      ]
    },
    {
      "id": "sw_y",
      "shortName": "SW_Y",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: Y (BTN_Y · GPIO 42)",
      "value": "6×6×7 mm 4-Pin (B3F-1000 · 6.5×4.5 mm pitch)",
      "coords": "FRONT · 4-Pin 6×6 mm · SIG C20/C23,R34 · GND C20/C23,R36",
      "summary": "Optional expansion (unsoldered in Stage 1) 6×6 mm 4-pin tactile switch (3×2 hole span: horizontally bridged 6.5 mm leg pairs, vertically switched 4.5 mm gap). Active-LOW from GPIO42 (J3 #6 · C03,R11) to GND (internal INPUT_PULLUP).",
      "stepInstalled": 11,
      "explodeLayer": "frontControls",
      "optionalGroup": "expansion",
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "Y",
        "accentColor": "#38bdf8",
        "centerCoord": [
          21.5,
          35.0
        ],
        "rightAngle": false,
        "gpio": 42,
        "group": "abxy"
      },
      "pins": [
        {
          "label": "SIG-L (GPIO42)",
          "coord": [
            20,
            34
          ],
          "color": "sky",
          "role": "Top bridged pair (SIG) — internally joined to C23,R34; -> DevKit GPIO42 (J3 #6 · C03,R11)"
        },
        {
          "label": "SIG-R (GPIO42)",
          "coord": [
            23,
            34
          ],
          "color": "sky",
          "role": "Top bridged pair (SIG) — internally joined to C20,R34"
        },
        {
          "label": "GND-L",
          "coord": [
            20,
            36
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C23,R36; -> Button GND bus (W22)"
        },
        {
          "label": "GND-R",
          "coord": [
            23,
            36
          ],
          "color": "sky",
          "role": "Bottom bridged pair (GND) — internally joined to C20,R36"
        }
      ]
    },
    {
      "id": "sw_l",
      "shortName": "SW_L",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: L (BTN_L · GPIO 47)",
      "value": "6×6 mm Right-Angle (B3F-3100 · 5.0 mm pitch)",
      "coords": "FRONT TOP EDGE · Right-Angle C04,R01 (SIG) & C06,R01 (GND)",
      "summary": "Optional expansion (unsoldered in Stage 1) right-angle edge-actuated shoulder switch. Active-LOW from GPIO47 (J3 #17 · C03,R22) to GND (internal INPUT_PULLUP).",
      "stepInstalled": 11,
      "explodeLayer": "frontControls",
      "optionalGroup": "expansion",
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "L",
        "accentColor": "#fb923c",
        "centerCoord": [
          5.0,
          1.0
        ],
        "rightAngle": true,
        "gpio": 47,
        "group": "shoulder"
      },
      "pins": [
        {
          "label": "SIG (GPIO47)",
          "coord": [
            4,
            1
          ],
          "color": "orange",
          "role": "Active-LOW signal -> DevKit GPIO47 (J3 #17 · C03,R22)"
        },
        {
          "label": "GND",
          "coord": [
            6,
            1
          ],
          "color": "sky",
          "role": "Common GND return (W27a)"
        }
      ]
    },
    {
      "id": "sw_r",
      "shortName": "SW_R",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: R (BTN_R · GPIO 48)",
      "value": "6×6 mm Right-Angle (B3F-3100 · 5.0 mm pitch)",
      "coords": "FRONT TOP EDGE · Right-Angle C26,R01 (SIG) & C28,R01 (GND)",
      "summary": "Optional expansion (unsoldered in Stage 1) right-angle edge-actuated shoulder switch. Active-LOW from GPIO48 (J3 #16 · C03,R21) to GND (internal INPUT_PULLUP). NOTE: GPIO 48 shares the v1.0 DevKitC-1 onboard WS2812 RGB LED!",
      "stepInstalled": 11,
      "explodeLayer": "frontControls",
      "optionalGroup": "expansion",
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "R",
        "accentColor": "#fb923c",
        "centerCoord": [
          27.0,
          1.0
        ],
        "rightAngle": true,
        "gpio": 48,
        "group": "shoulder"
      },
      "pins": [
        {
          "label": "SIG (GPIO48)",
          "coord": [
            26,
            1
          ],
          "color": "orange",
          "role": "Active-LOW signal -> DevKit GPIO48 (J3 #16 · C03,R21)"
        },
        {
          "label": "GND",
          "coord": [
            28,
            1
          ],
          "color": "sky",
          "role": "Common GND return (W27a)"
        }
      ]
    }
  ],
  "frontBridges": [],
  "wires": [
    {
      "id": "W01",
      "net": "power",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 26AWG",
      "awg": 26,
      "stepInstalled": 4,
      "splitAtPads": true,
      "fromLabel": "DevKit J1#1 3V3 (C12,R06)",
      "toLabel": "C_TFT (C15,R04) → ST7789 VCC (C15,R03)",
      "points": [
        [
          12,
          6
        ],
        [
          12,
          4
        ],
        [
          15,
          4
        ],
        [
          15,
          3
        ]
      ],
      "notes": "3.3V display rail passing directly through C_TFT (0.1 µF) into ST7789 VCC."
    },
    {
      "id": "W01b",
      "net": "power",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 28AWG",
      "awg": 28,
      "stepInstalled": 4,
      "splitAtPads": false,
      "fromLabel": "ST7789 VCC (C15,R03)",
      "toLabel": "ST7789 BLK Backlight (C21,R03)",
      "points": [
        [
          15,
          3
        ],
        [
          15,
          2
        ],
        [
          21,
          2
        ],
        [
          21,
          3
        ]
      ],
      "notes": "Ties ST7789 backlight (BLK pin 8) permanently ON to 3.3V (routes along R02 clear of SPI pins)."
    },
    {
      "id": "W02",
      "net": "power",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 26AWG",
      "awg": 26,
      "stepInstalled": 4,
      "splitAtPads": true,
      "fromLabel": "DevKit J3#1 GND (C03,R06)",
      "toLabel": "C_TFT (C14,R04) → ST7789 GND (C14,R03)",
      "points": [
        [
          3,
          6
        ],
        [
          3,
          4
        ],
        [
          14,
          4
        ],
        [
          14,
          3
        ]
      ],
      "notes": "Display GND return passing directly through C_TFT (0.1 µF) into ST7789 GND."
    },
    {
      "id": "W_RCS1_3V3",
      "net": "power",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 30AWG",
      "awg": 30,
      "stepInstalled": 4,
      "splitAtPads": false,
      "fromLabel": "DevKit J1#1 3V3 (C12,R06)",
      "toLabel": "R_CS1 10kΩ 3V3 Leg (C15,R13)",
      "points": [
        [
          12,
          6
        ],
        [
          14.5,
          6
        ],
        [
          14.5,
          13
        ],
        [
          15,
          13
        ]
      ],
      "notes": "3.3V feed to TFT_CS 10 kΩ pull-up resistor R_CS1."
    },
    {
      "id": "W_RCS1_CS",
      "net": "display",
      "side": "back",
      "color": "#fb923c",
      "colorName": "Orange 30AWG",
      "awg": 30,
      "stepInstalled": 4,
      "splitAtPads": false,
      "fromLabel": "R_CS1 10kΩ CS Leg (C15,R17)",
      "toLabel": "DevKit GPIO10 (J1 #16 · C12,R21)",
      "points": [
        [
          15,
          17
        ],
        [
          14.6,
          17
        ],
        [
          14.6,
          21
        ],
        [
          12,
          21
        ]
      ],
      "notes": "Connects R_CS1 10 kΩ pull-up directly to TFT_CS (GPIO 10)."
    },
    {
      "id": "W03",
      "net": "display",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 28AWG",
      "awg": 28,
      "stepInstalled": 4,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO12 (J1 #18 · C12,R23)",
      "toLabel": "ST7789 SCK (C16,R03)",
      "points": [
        [
          12,
          23
        ],
        [
          13.0,
          23
        ],
        [
          13.0,
          4.9
        ],
        [
          16,
          4.9
        ],
        [
          16,
          3
        ]
      ],
      "notes": "Shared FSPI clock (~62 mm orthogonal / ~52 mm direct; optional 22–33 Ω series damping resistor if ringing at 80 MHz)."
    },
    {
      "id": "W04",
      "net": "display",
      "side": "back",
      "color": "#38bdf8",
      "colorName": "Blue 28AWG",
      "awg": 28,
      "stepInstalled": 4,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO11 (J1 #17 · C12,R22)",
      "toLabel": "ST7789 MOSI (C17,R03)",
      "points": [
        [
          12,
          22
        ],
        [
          13.3,
          22
        ],
        [
          13.3,
          4.6
        ],
        [
          17,
          4.6
        ],
        [
          17,
          3
        ]
      ],
      "notes": "Shared FSPI MOSI (~62 mm orthogonal / ~52 mm direct; keep short and neat)."
    },
    {
      "id": "W05",
      "net": "display",
      "side": "back",
      "color": "#fb923c",
      "colorName": "Orange 28AWG",
      "awg": 28,
      "stepInstalled": 4,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO10 (J1 #16 · C12,R21)",
      "toLabel": "ST7789 CS (C20,R03)",
      "points": [
        [
          12,
          21
        ],
        [
          13.6,
          21
        ],
        [
          13.6,
          4.2
        ],
        [
          20,
          4.2
        ],
        [
          20,
          3
        ]
      ],
      "notes": "TFT Chip Select (pulled HIGH by R_CS1 10 kΩ)."
    },
    {
      "id": "W06",
      "net": "display",
      "side": "back",
      "color": "#22c55e",
      "colorName": "Green 28AWG",
      "awg": 28,
      "stepInstalled": 4,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO8 (J1 #12 · C12,R17)",
      "toLabel": "ST7789 DC (C19,R03)",
      "points": [
        [
          12,
          17
        ],
        [
          14.2,
          17
        ],
        [
          14.2,
          4.4
        ],
        [
          19,
          4.4
        ],
        [
          19,
          3
        ]
      ],
      "notes": "ST7789 Data/Command control line."
    },
    {
      "id": "W07",
      "net": "display",
      "side": "back",
      "color": "#f8fafc",
      "colorName": "White 28AWG",
      "awg": 28,
      "stepInstalled": 4,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO9 (J1 #15 · C12,R20)",
      "toLabel": "ST7789 RST (C18,R03)",
      "points": [
        [
          12,
          20
        ],
        [
          13.9,
          20
        ],
        [
          13.9,
          4.5
        ],
        [
          18,
          4.5
        ],
        [
          18,
          3
        ]
      ],
      "notes": "ST7789 active-LOW hardware reset."
    },
    {
      "id": "W08",
      "net": "power",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 26AWG",
      "awg": 26,
      "stepInstalled": 5,
      "splitAtPads": true,
      "fromLabel": "DevKit J1#2 3V3 (C12,R07)",
      "toLabel": "C_SD2 (C15,R07) → MicroSD VCC (C18,R07)",
      "points": [
        [
          12,
          7
        ],
        [
          15,
          7
        ],
        [
          18,
          7
        ]
      ],
      "notes": "Type A (3.3V-only, e.g. Adafruit #4682) MicroSD VCC rail. FOR TYPE B 5V CATALEX: move origin from J1#2 3V3 to J1#21 5V!"
    },
    {
      "id": "W_CSD1_V",
      "net": "power",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 28AWG",
      "awg": 28,
      "stepInstalled": 5,
      "splitAtPads": false,
      "fromLabel": "C_SD2 VCC (C15,R07)",
      "toLabel": "C_SD1 10µF (+) (C16,R05)",
      "points": [
        [
          15,
          7
        ],
        [
          16,
          7
        ],
        [
          16,
          5
        ]
      ],
      "notes": "Connects 10 µF bulk electrolytic (+) anode straight to MicroSD VCC."
    },
    {
      "id": "W09",
      "net": "power",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 26AWG",
      "awg": 26,
      "stepInstalled": 5,
      "splitAtPads": true,
      "fromLabel": "DevKit J1#22 GND (C12,R27)",
      "toLabel": "C_SD2 (C15,R08) → MicroSD GND (C18,R08)",
      "points": [
        [
          12,
          27
        ],
        [
          16.5,
          27
        ],
        [
          16.5,
          8
        ],
        [
          15,
          8
        ],
        [
          18,
          8
        ]
      ],
      "notes": "Dedicated MicroSD 26 AWG GND return through C_SD2."
    },
    {
      "id": "W_CSD1_G",
      "net": "power",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 28AWG",
      "awg": 28,
      "stepInstalled": 5,
      "splitAtPads": false,
      "fromLabel": "C_SD1 10µF (−) (C16,R06)",
      "toLabel": "MicroSD GND (C18,R08)",
      "points": [
        [
          16,
          6
        ],
        [
          17.4,
          6
        ],
        [
          17.4,
          8
        ],
        [
          18,
          8
        ]
      ],
      "notes": "Connects 10 µF bulk electrolytic (−) cathode to MicroSD GND."
    },
    {
      "id": "W_RCS2_3V3",
      "net": "power",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 30AWG",
      "awg": 30,
      "stepInstalled": 5,
      "splitAtPads": false,
      "fromLabel": "R_CS1 3V3 Leg (C15,R13)",
      "toLabel": "R_CS2 10kΩ 3V3 Leg (C15,R19)",
      "points": [
        [
          15,
          13
        ],
        [
          15.5,
          13
        ],
        [
          15.5,
          19
        ],
        [
          15,
          19
        ]
      ],
      "notes": "3.3V bus jumper from R_CS1 to SD_CS pull-up R_CS2."
    },
    {
      "id": "W_RCS2_CS",
      "net": "microsd",
      "side": "back",
      "color": "#94a3b8",
      "colorName": "Grey 30AWG",
      "awg": 30,
      "stepInstalled": 5,
      "splitAtPads": false,
      "fromLabel": "R_CS2 10kΩ CS Leg (C15,R23)",
      "toLabel": "DevKit GPIO13 (J1 #19 · C12,R24)",
      "points": [
        [
          15,
          23
        ],
        [
          15,
          24
        ],
        [
          12,
          24
        ]
      ],
      "notes": "Connects R_CS2 10 kΩ pull-up directly to SD_CS (GPIO 13)."
    },
    {
      "id": "W10",
      "net": "microsd",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 28AWG",
      "awg": 28,
      "stepInstalled": 5,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO12 (J1 #18 · C12,R23)",
      "toLabel": "MicroSD SCK (C18,R09)",
      "points": [
        [
          12,
          23
        ],
        [
          16.8,
          23
        ],
        [
          16.8,
          9
        ],
        [
          18,
          9
        ]
      ],
      "notes": "Shared FSPI clock to MicroSD (serialized via SpiArbiter::ScopedLock)."
    },
    {
      "id": "W11",
      "net": "microsd",
      "side": "back",
      "color": "#38bdf8",
      "colorName": "Blue 28AWG",
      "awg": 28,
      "stepInstalled": 5,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO11 (J1 #17 · C12,R22)",
      "toLabel": "MicroSD MOSI (C18,R10)",
      "points": [
        [
          12,
          22
        ],
        [
          17.1,
          22
        ],
        [
          17.1,
          10
        ],
        [
          18,
          10
        ]
      ],
      "notes": "Shared FSPI MOSI to MicroSD."
    },
    {
      "id": "W13",
      "net": "microsd",
      "side": "back",
      "color": "#94a3b8",
      "colorName": "Grey 28AWG",
      "awg": 28,
      "stepInstalled": 5,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO13 (J1 #19 · C12,R24)",
      "toLabel": "MicroSD CS (C18,R12)",
      "points": [
        [
          12,
          24
        ],
        [
          17.4,
          24
        ],
        [
          17.4,
          12
        ],
        [
          18,
          12
        ]
      ],
      "notes": "MicroSD Chip Select (pulled HIGH by R_CS2 10 kΩ)."
    },
    {
      "id": "W12",
      "net": "microsd",
      "side": "back",
      "color": "#c084fc",
      "colorName": "Purple 28AWG",
      "awg": 28,
      "stepInstalled": 8,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO15 (J1 #8 · C12,R13)",
      "toLabel": "MicroSD MISO (C18,R11)",
      "points": [
        [
          12,
          13
        ],
        [
          16.0,
          13
        ],
        [
          16.0,
          11
        ],
        [
          18,
          11
        ]
      ],
      "notes": "BENCH GATE: Leave DISCONNECTED during Step 8 power-on until standalone SD MISO measures <= 3.35 V (both no-card & FAT32 card inserted)!"
    },
    {
      "id": "W14",
      "net": "buttons",
      "side": "back",
      "color": "#22c55e",
      "colorName": "Green 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO4 (J1 #4 · C12,R09)",
      "toLabel": "SW_UP SIG-R (C09,R30)",
      "points": [
        [
          12,
          9
        ],
        [
          12.7,
          9
        ],
        [
          12.7,
          29.0
        ],
        [
          9,
          29.0
        ],
        [
          9,
          30
        ]
      ],
      "notes": "D-Pad UP active-LOW signal (GPIO 4, internal INPUT_PULLUP)."
    },
    {
      "id": "W15",
      "net": "buttons",
      "side": "back",
      "color": "#22c55e",
      "colorName": "Green 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO5 (J1 #5 · C12,R10)",
      "toLabel": "SW_DOWN SIG-R (C09,R39)",
      "points": [
        [
          12,
          10
        ],
        [
          12.9,
          10
        ],
        [
          12.9,
          37.5
        ],
        [
          9,
          37.5
        ],
        [
          9,
          39
        ]
      ],
      "notes": "D-Pad DOWN active-LOW signal (GPIO 5)."
    },
    {
      "id": "W16",
      "net": "buttons",
      "side": "back",
      "color": "#22c55e",
      "colorName": "Green 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO6 (J1 #6 · C12,R11)",
      "toLabel": "SW_LEFT SIG-R (C05,R34)",
      "points": [
        [
          12,
          11
        ],
        [
          13.1,
          11
        ],
        [
          13.1,
          29.5
        ],
        [
          5,
          29.5
        ],
        [
          5,
          34
        ]
      ],
      "notes": "D-Pad LEFT active-LOW signal (GPIO 6)."
    },
    {
      "id": "W17",
      "net": "buttons",
      "side": "back",
      "color": "#22c55e",
      "colorName": "Green 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO7 (J1 #7 · C12,R12)",
      "toLabel": "SW_RIGHT SIG-R (C14,R34)",
      "points": [
        [
          12,
          12
        ],
        [
          13.5,
          12
        ],
        [
          13.5,
          33.2
        ],
        [
          14,
          33.2
        ],
        [
          14,
          34
        ]
      ],
      "notes": "D-Pad RIGHT active-LOW signal (GPIO 7)."
    },
    {
      "id": "W18",
      "net": "buttons",
      "side": "back",
      "color": "#38bdf8",
      "colorName": "Blue 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO16 (J1 #9 · C12,R14)",
      "toLabel": "SW_A SIG-L (C28,R34)",
      "points": [
        [
          12,
          14
        ],
        [
          15.8,
          14
        ],
        [
          15.8,
          29.4
        ],
        [
          28,
          29.4
        ],
        [
          28,
          34
        ]
      ],
      "notes": "Action A active-LOW signal (GPIO 16)."
    },
    {
      "id": "W19",
      "net": "buttons",
      "side": "back",
      "color": "#38bdf8",
      "colorName": "Blue 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO17 (J1 #10 · C12,R15)",
      "toLabel": "SW_B SIG-L (C24,R38)",
      "points": [
        [
          12,
          15
        ],
        [
          16.0,
          15
        ],
        [
          16.0,
          37.2
        ],
        [
          24,
          37.2
        ],
        [
          24,
          38
        ]
      ],
      "notes": "Action B active-LOW signal (GPIO 17; hold at boot for 40 MHz Safe Mode)."
    },
    {
      "id": "W20",
      "net": "buttons",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO18 (J1 #11 · C12,R16)",
      "toLabel": "SW_START SIG-L (C18,R43)",
      "points": [
        [
          12,
          16
        ],
        [
          16.2,
          16
        ],
        [
          16.2,
          42.2
        ],
        [
          18,
          42.2
        ],
        [
          18,
          43
        ]
      ],
      "notes": "START active-LOW signal (GPIO 18)."
    },
    {
      "id": "W21",
      "net": "buttons",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO21 (J3 #18 · C03,R23)",
      "toLabel": "SW_SELECT SIG-L (C12,R43)",
      "points": [
        [
          3,
          23
        ],
        [
          1.8,
          23
        ],
        [
          1.8,
          42.4
        ],
        [
          12,
          42.4
        ],
        [
          12,
          43
        ]
      ],
      "notes": "SELECT active-LOW signal (GPIO 21; hold at boot for 40 MHz Safe Mode)."
    },
    {
      "id": "W22",
      "net": "buttons",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 28AWG",
      "awg": 28,
      "stepInstalled": 7,
      "splitAtPads": true,
      "fromLabel": "DevKit J3#21 GND (C03,R26)",
      "toLabel": "All 8 Active Switch GND-L Pads (Orthogonal Bus)",
      "points": [
        [
          3,
          26
        ],
        [
          3,
          32
        ],
        [
          6,
          32
        ],
        [
          6,
          33.2
        ],
        [
          2,
          33.2
        ],
        [
          2,
          36
        ],
        [
          2,
          41
        ],
        [
          6,
          41
        ],
        [
          6,
          42.0
        ],
        [
          10.4,
          42.0
        ],
        [
          10.4,
          36
        ],
        [
          11,
          36
        ],
        [
          11,
          45
        ],
        [
          12,
          45
        ],
        [
          12,
          45.6
        ],
        [
          18,
          45.6
        ],
        [
          18,
          45
        ],
        [
          18,
          45.6
        ],
        [
          22.4,
          45.6
        ],
        [
          22.4,
          40
        ],
        [
          24,
          40
        ],
        [
          24,
          41.2
        ],
        [
          28,
          41.2
        ],
        [
          28,
          36
        ]
      ],
      "notes": "Continuous 28 AWG common GND bus daisy-chained across every active switch's GND-L pad (zero diagonal shorts over SIG pins!)."
    },
    {
      "id": "W23",
      "net": "expansion",
      "side": "back",
      "color": "#fb923c",
      "colorName": "Orange 30AWG",
      "awg": 30,
      "stepInstalled": 11,
      "optionalGroup": "expansion",
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO14 (J1 #20 · C12,R25)",
      "toLabel": "SW_X SIG-L (C24,R30)",
      "points": [
        [
          12,
          25
        ],
        [
          16.6,
          25
        ],
        [
          16.6,
          28.8
        ],
        [
          24,
          28.8
        ],
        [
          24,
          30
        ]
      ],
      "notes": "Optional SNES/expansion button X (GPIO 14)."
    },
    {
      "id": "W24",
      "net": "expansion",
      "side": "back",
      "color": "#fb923c",
      "colorName": "Orange 30AWG",
      "awg": 30,
      "stepInstalled": 11,
      "optionalGroup": "expansion",
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO42 (J3 #6 · C03,R11)",
      "toLabel": "SW_Y SIG-L (C20,R34)",
      "points": [
        [
          3,
          11
        ],
        [
          1.4,
          11
        ],
        [
          1.4,
          28.4
        ],
        [
          20,
          28.4
        ],
        [
          20,
          34
        ]
      ],
      "notes": "Optional SNES/expansion button Y (GPIO 42)."
    },
    {
      "id": "W25",
      "net": "expansion",
      "side": "back",
      "color": "#fb923c",
      "colorName": "Orange 30AWG",
      "awg": 30,
      "stepInstalled": 11,
      "optionalGroup": "expansion",
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO47 (J3 #17 · C03,R22)",
      "toLabel": "SW_L Right-Angle SIG (C04,R01)",
      "points": [
        [
          3,
          22
        ],
        [
          1.1,
          22
        ],
        [
          1.1,
          1
        ],
        [
          4,
          1
        ]
      ],
      "notes": "Optional left shoulder switch L (GPIO 47)."
    },
    {
      "id": "W26",
      "net": "expansion",
      "side": "back",
      "color": "#fb923c",
      "colorName": "Orange 30AWG",
      "awg": 30,
      "stepInstalled": 11,
      "optionalGroup": "expansion",
      "splitAtPads": false,
      "fromLabel": "DevKit GPIO48 (J3 #16 · C03,R21)",
      "toLabel": "SW_R Right-Angle SIG (C26,R01)",
      "points": [
        [
          3,
          21
        ],
        [
          1.5,
          21
        ],
        [
          1.5,
          3.0
        ],
        [
          10,
          3.0
        ],
        [
          10,
          1.4
        ],
        [
          26,
          1.4
        ],
        [
          26,
          1
        ]
      ],
      "notes": "Optional right shoulder switch R (GPIO 48 — shares v1.0 DevKitC-1 onboard RGB LED!)."
    },
    {
      "id": "W27a",
      "net": "expansion",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 30AWG",
      "awg": 30,
      "stepInstalled": 11,
      "optionalGroup": "expansion",
      "splitAtPads": true,
      "fromLabel": "SW_L GND (C06,R01)",
      "toLabel": "ST7789 GND (C14,R03) → SW_R GND (C28,R01)",
      "points": [
        [
          6,
          1
        ],
        [
          6,
          1.8
        ],
        [
          14,
          1.8
        ],
        [
          14,
          3
        ],
        [
          14,
          1.8
        ],
        [
          28,
          1.8
        ],
        [
          28,
          1
        ]
      ],
      "notes": "Common GND return linking optional top shoulder switches L & R to ST7789 GND."
    },
    {
      "id": "W27b",
      "net": "expansion",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 30AWG",
      "awg": 30,
      "stepInstalled": 11,
      "optionalGroup": "expansion",
      "splitAtPads": true,
      "fromLabel": "SW_A GND-L (C28,R36)",
      "toLabel": "SW_X (C24,R32) → SW_Y GND-L (C20,R36)",
      "points": [
        [
          28,
          36
        ],
        [
          28,
          32
        ],
        [
          24,
          32
        ],
        [
          20,
          32
        ],
        [
          20,
          36
        ]
      ],
      "notes": "Common GND return linking optional face buttons X & Y into the button GND bus."
    }
  ],
  "bom": [
    {
      "qty": 1,
      "part": "ESP32-S3-DevKitC-1-N16R8",
      "spec": "16 MB Flash / 8 MB OPI PSRAM (2×22, 22.86 mm)",
      "notes": "Back Upper Y (J3=C03, J1=C12, R06..R27) + low-profile 2×22 female headers"
    },
    {
      "qty": 1,
      "part": "2.4\" ST7789VW SPI TFT",
      "spec": "320×240 · 3.3V · 8-pin (incl. BLK)",
      "notes": "Front header C14..C21, R03 (65.0×46.8 mm)"
    },
    {
      "qty": 1,
      "part": "MicroSD SPI Breakout (Type A rec.)",
      "spec": "Adafruit #4682 (3.3V-native) rec.",
      "notes": "Back C18..C27, R06..R20 (test MISO <= 3.35V!)"
    },
    {
      "qty": 1,
      "part": "31×46 Double-Sided Perfboard",
      "spec": "78.74×116.84×1.60 mm @ 2.54 mm",
      "notes": "4× M2 corner holes (C02/30, R02/45)"
    },
    {
      "qty": 8,
      "part": "6×6×7 mm 4-Pin Tactile Switches",
      "spec": "Omron B3F-1000 (6.5×4.5 mm pitch)",
      "notes": "3×2 hole span (+2 opt X/Y + 2 opt B3F-3100 L/R)"
    },
    {
      "qty": 2,
      "part": "10 kΩ Pull-Up Resistors (1/4W)",
      "spec": "1% metal film (R_CS1, R_CS2)",
      "notes": "C15,R13..17 (TFT_CS) & C15,R19..23 (SD_CS)"
    },
    {
      "qty": 2,
      "part": "0.1 µF Ceramic Disc Caps (104)",
      "spec": "50V X7R/NP0 (C_TFT, C_SD2)",
      "notes": "C14/15,R04 (TFT) & C15,R07/08 (MicroSD)"
    },
    {
      "qty": 1,
      "part": "10 µF Electrolytic Cap",
      "spec": "10–16V radial, 5×7 mm (C_SD1)",
      "notes": "C16,R05(+) / C16,R06(−) beside MicroSD"
    },
    {
      "qty": 1,
      "part": "Stage 2: 5V Boost (ADR-0006)",
      "spec": "PowerBoost 1000 Basic #2030 / TPS61022",
      "notes": "Back C18..C28, R22..R29 (Stage 2 only!)"
    },
    {
      "qty": 1,
      "part": "Stage 2: Protection & 2×AA Pack",
      "spec": "MF-R300 + >=3A SW1 + DMP2035U + 2×AA + 0.5mm Kapton",
      "notes": "Lower Y Bay (+0.09 cm Z clearance; Stage 2 only!)"
    }
  ],
  "steps": [
    {
      "id": 1,
      "phase": "Phase 1 · Prep & Warm-Up",
      "title": "Step 1 — Perfboard Orientation & Optional Practice Ramp",
      "side": "front",
      "tools": "31×46 FR-4 perfboard (78.74×116.84 mm), calipers, multimeter, soldering iron, flux + wick",
      "instr": "<p>Inspect your <strong>31×46 double-sided perfboard</strong> (<code>78.74 × 116.84 × 1.60 mm</code>, <code>2.54 mm</code> pitch). Mark the four <strong>M2 corner mounting holes</strong> at <code>C02,R02</code>, <code>C30,R02</code>, <code>C02,R45</code>, and <code>C30,R45</code> — keep them 100% clear of parts and wires.</p><p><strong>Stage 1 vs Stage 2 Rule:</strong> Build and fully bench-verify <strong>Stage 1 (USB-C powered)</strong> through Step 9 BEFORE ever buying or soldering portable AA battery parts in Step 10!</p>",
      "optionalPractice": {
        "title": "20-Minute Soldering Confidence Ramp (Recommended First-Timer Warm-Up)",
        "bodyHtml": "<p>Before touching your main 31×46 board, spend 20 minutes on a spare scrap perfboard: solder 5–10 spare resistors and 5 short 28–30 AWG hookup wires, then <strong>intentionally make a solder bridge</strong> between two 2.54 mm pads and clean it off with flux + desoldering wick.</p><p>Proving you can erase any bridge cleanly in 5 seconds removes the fear before soldering your 44-pin ESP32-S3 headers.</p>"
      },
      "polarityBadge": {
        "label": "STAGE 1: USB-C ONLY FIRST",
        "tone": "emerald"
      },
      "expect": "Clean 31×46 board with 4 M2 corner holes marked and Rear XY Split orientation understood.",
      "tip": "If you just finished the ATtiny85 Heart Keychain, you already know every soldering technique needed here — this board is simply larger with tighter 2.54 mm headers and more methodical multimeter checks.",
      "camera3d": "front",
      "holes": [
        {
          "coord": [
            2,
            2
          ],
          "label": "MH_TL",
          "color": "cyan"
        },
        {
          "coord": [
            30,
            2
          ],
          "label": "MH_TR",
          "color": "cyan"
        },
        {
          "coord": [
            2,
            45
          ],
          "label": "MH_BL",
          "color": "cyan"
        },
        {
          "coord": [
            30,
            45
          ],
          "label": "MH_BR",
          "color": "cyan"
        }
      ],
      "checkItems": [
        "Confirmed 31×46 perfboard grid (78.74 × 116.84 mm @ 2.54 mm pitch).",
        "Marked all 4 corner M2 holes (C02/C30, R02/R45) to keep completely clear."
      ]
    },
    {
      "id": 2,
      "phase": "Phase 1 · Hard Stops",
      "title": "Step 2 — Caliper-Check DevKitC-1 & Mask Forbidden Pins",
      "side": "back",
      "tools": "Calipers (or dry-fit on perfboard), fine-tip marker or Kapton tape",
      "instr": "<p><strong>1. Dry-fit / Caliper Check:</strong> Official Espressif <code>ESP32-S3-DevKitC-1</code> (v1.0/v1.1) has <strong>22 pins/side (44 total)</strong> spaced <strong><code>22.86 mm</code> (9 perfboard pitches: <code>C03</code> &amp; <code>C12</code>)</strong>. Some third-party wide clones (e.g. YD-ESP32-S3) are <code>25.40 mm</code> (10 pitches: <code>C03</code> &amp; <code>C13</code>) — dry-fit your actual board BEFORE soldering female headers!</p><p><strong>2. Hardware Hard Stops (NEVER SOLDER):</strong><br>• <strong>J1 (<code>C12</code>):</strong> <code>J1#13 GPIO3 (C12,R18)</code> &amp; <code>J1#14 GPIO46 (C12,R19)</code> (strapping)<br>• <strong>J3 (<code>C03</code>):</strong> <code>J3#11..#13 GPIO37/36/35 (C03,R16..R18)</code> (8 MB OPI PSRAM), <code>J3#14 GPIO0 (C03,R19)</code> (BOOT), <code>J3#15 GPIO45 (C03,R20)</code> (VDD_SPI strap).</p><p><em>Audit Note:</em> Always follow the silkscreen printed directly on your DevKitC-1 board and this verified J1/J3 map (the raw hole column in upstream <code>wire_list.csv</code> had shifted row numbers).</p>",
      "polarityBadge": {
        "label": "HARD STOP · 7 FORBIDDEN PINS",
        "tone": "red"
      },
      "expect": "Physical DevKitC-1 width verified and all 7 exposed forbidden pins clearly marked so zero wires ever land on them.",
      "tip": "Toggle 'Forbidden Pins' in 3D World Mode to see glowing red hazard beacons directly on J1#13–14 and J3#11–15!",
      "camera3d": "devkit",
      "holes": [
        {
          "coord": [
            12,
            18
          ],
          "label": "NO GPIO3",
          "color": "red"
        },
        {
          "coord": [
            12,
            19
          ],
          "label": "NO GPIO46",
          "color": "red"
        },
        {
          "coord": [
            3,
            16
          ],
          "label": "NO PSRAM37",
          "color": "red"
        },
        {
          "coord": [
            3,
            17
          ],
          "label": "NO PSRAM36",
          "color": "red"
        },
        {
          "coord": [
            3,
            18
          ],
          "label": "NO PSRAM35",
          "color": "red"
        },
        {
          "coord": [
            3,
            19
          ],
          "label": "NO BOOT0",
          "color": "red"
        },
        {
          "coord": [
            3,
            20
          ],
          "label": "NO GPIO45",
          "color": "red"
        }
      ],
      "checkItems": [
        "Dry-fit DevKitC-1 on perfboard to confirm 22-pin length and 9-hole (22.86 mm) vs 10-hole width.",
        "Identified & masked all 7 exposed forbidden pins (GPIO 0, 3, 35, 36, 37, 45, 46)."
      ]
    },
    {
      "id": 3,
      "phase": "Phase 2 · Core MCU",
      "title": "Step 3 — Solder Low-Profile 2×22 Headers & Seat DevKitC-1",
      "side": "back",
      "tools": "ESP32-S3-DevKitC-1-N16R8, two 1×22 low-profile female header strips (<= 5 mm tall)",
      "instr": "<p>Mount two <strong>22-pin low-profile female headers</strong> on the <strong>BACK</strong> face along columns <code>C03</code> (<code>J3</code>) and <code>C12</code> (<code>J1</code>), rows <code>R06..R27</code>. Using female headers lets you unplug the ESP32-S3 for safe troubleshooting!</p><p><strong>Orientation Check (Looking at BACK face):</strong> With the WROOM-1 metal RF shield facing <strong>OUTWARD</strong> toward you, PCB antenna at the <strong>TOP (<code>R06</code>)</strong>, and dual USB-C ports at the <strong>BOTTOM (<code>R27</code>)</strong>, header <strong><code>J1</code> (3V3, SPI, buttons)</strong> sits on the LEFT of your Back view = <code>C12</code>, and header <strong><code>J3</code></strong> sits on the RIGHT = <code>C03</code>!</p>",
      "polarityBadge": {
        "label": "ANTENNA TOP (R06) · USB-C DOWN (R27)",
        "tone": "amber"
      },
      "expect": "Both 22-pin headers soldered straight with zero pin-to-pin bridges; DevKitC-1 unplugs smoothly and stays <= 13.5 mm Z depth.",
      "tip": "Plug the DevKitC-1 into both loose female headers BEFORE soldering to act as a precision alignment jig, tack 2 opposite corner pins, check squareness, then remove the board and finish soldering!",
      "camera3d": "devkit",
      "holes": [
        {
          "coord": [
            12,
            6
          ],
          "label": "J1#1 3V3",
          "color": "red"
        },
        {
          "coord": [
            3,
            6
          ],
          "label": "J3#1 GND",
          "color": "sky"
        },
        {
          "coord": [
            12,
            27
          ],
          "label": "J1#22 GND",
          "color": "sky"
        },
        {
          "coord": [
            3,
            27
          ],
          "label": "J3#22 GND",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Tack-aligned both 22-pin headers at C03 (J3) and C12 (J1), R06..R27.",
        "Confirmed J1#1 (3V3) lands on C12,R06 and J3#1 (GND) lands on C03,R06 with USB-C facing down.",
        "Inspected all 44 joints under bright light — zero solder bridges between adjacent pins."
      ]
    },
    {
      "id": 4,
      "phase": "Phase 3 · Display SPI",
      "title": "Step 4 — Mount 2.4\" ST7789, C_TFT, R_CS1 & Wire Display (W01–W07)",
      "side": "back",
      "tools": "2.4\" ST7789 8-pin TFT, 0.1 µF ceramic cap (104), 10 kΩ resistor, 26/28 AWG wire",
      "instr": "<p><strong>1. Mount Display &amp; Local Passives:</strong> Seat the <strong>ST7789 8-pin header</strong> on the Front face along <code>R03</code> (<code>C14..C21</code>: <code>GND, VCC, SCK, MOSI, RST, DC, CS, BLK</code> — verify your module's silkscreen!). On the Back, mount <strong><code>C_TFT</code> (0.1 µF)</strong> at <code>C14,R04 ↔ C15,R04</code> and <strong><code>R_CS1</code> (10 kΩ pull-up)</strong> at <code>C15,R13 ↔ C15,R17</code>.</p><p><strong>2. Wire Power &amp; FSPI (keep SPI leads short, <code>~5.5–6.8 cm</code> routed orthogonally):</strong><br>• <code>W01</code> 3V3 (Red 26AWG): <code>J1#1 (C12,R06) → C_TFT (C15,R04) → TFT VCC (C15,R03)</code> + <code>W01b</code> jumper to <code>BLK (C21,R03)</code><br>• <code>W02</code> GND (Black 26AWG): <code>J3#1 (C03,R06) → C_TFT (C14,R04) → TFT GND (C14,R03)</code><br>• <code>W03</code> SCK: <code>J1#18 GPIO12 (C12,R23) → C16,R03</code> · <code>W04</code> MOSI: <code>J1#17 GPIO11 (C12,R22) → C17,R03</code><br>• <code>W05</code> CS: <code>J1#16 GPIO10 (C12,R21) → C20,R03</code> (+ <code>R_CS1 10 kΩ</code> to 3V3)<br>• <code>W06</code> DC: <code>J1#12 GPIO8 (C12,R17) → C19,R03</code> · <code>W07</code> RST: <code>J1#15 GPIO9 (C12,R20) → C18,R03</code></p>",
      "polarityBadge": {
        "label": "3.3V ONLY · SHORT FSPI LEADS",
        "tone": "amber"
      },
      "expect": "ST7789 sits flat on Front; Back has C_TFT (0.1 µF), R_CS1 (10 kΩ), W01/W01b/W02 power, and W03–W07 SPI routed cleanly down C13–C14 corridor.",
      "tip": "Notice how EVERY display SPI pin sits on J1 (C12) right beside the open C13–C14 corridor — zero wires ever cross near the forbidden PSRAM pins on C03! Optional: add 22–33 Ω series resistors on SCK/MOSI if testing 80 MHz later.",
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            14,
            3
          ],
          "label": "TFT GND",
          "color": "sky"
        },
        {
          "coord": [
            15,
            3
          ],
          "label": "TFT 3V3",
          "color": "red"
        },
        {
          "coord": [
            16,
            3
          ],
          "label": "SCK",
          "color": "yellow"
        },
        {
          "coord": [
            17,
            3
          ],
          "label": "MOSI",
          "color": "sky"
        },
        {
          "coord": [
            18,
            3
          ],
          "label": "RST",
          "color": "slate"
        },
        {
          "coord": [
            19,
            3
          ],
          "label": "DC",
          "color": "emerald"
        },
        {
          "coord": [
            20,
            3
          ],
          "label": "CS",
          "color": "orange"
        },
        {
          "coord": [
            21,
            3
          ],
          "label": "BLK 3V3",
          "color": "red"
        }
      ],
      "checkItems": [
        "Mounted ST7789 8-pin header (C14..C21, R03), C_TFT (0.1 µF), and R_CS1 (10 kΩ).",
        "Wired W01, W01b (BLK->3V3), W02 (GND), and W03–W07 (SCK/MOSI/CS/DC/RST) matching silkscreen names.",
        "Confirmed R_CS1 links TFT_CS (GPIO10) to 3V3."
      ]
    },
    {
      "id": 5,
      "phase": "Phase 3 · Shared SD SPI",
      "title": "Step 5 — Mount MicroSD, C_SD1/C_SD2, R_CS2 & Wire Bus (HOLD W12 MISO!)",
      "side": "back",
      "tools": "MicroSD breakout, 10 µF electrolytic, 0.1 µF ceramic, 10 kΩ resistor, 26/28 AWG wire",
      "instr": "<p><strong>1. Identify Your MicroSD Board Type FIRST (CRITICAL!):</strong><br>• <strong>Type A (3.3V-native, NO 3-pin <code>AMS1117</code> chip, e.g. Adafruit #4682 — RECOMMENDED):</strong> Wire <code>W08</code> VCC to <strong><code>3V3 (J1#2 C12,R07)</code></strong> ONLY.<br>• <strong>Type B (blue Catalex with black <code>AMS1117-3.3</code> LDO + <code>74LVC125A</code>):</strong> Wire <code>W08</code> VCC to <strong><code>5V (J1#21 C12,R26)</code></strong> ONLY — NEVER power Type B on 3V3 (drops to ~2.2 V and causes a dangerous MISO false-pass!).</p><p><strong>2. Mount Parts &amp; Wire Everything EXCEPT MISO:</strong> Mount MicroSD header (<code>C18, R07..R12</code> — match by silkscreen label!), <strong><code>C_SD1</code> (10 µF, long leg + at <code>C16,R05</code>, stripe − at <code>C16,R06</code>)</strong>, <strong><code>C_SD2</code> (0.1 µF at <code>C15,R07..R08</code>)</strong>, and <strong><code>R_CS2</code> (10 kΩ at <code>C15,R19..R23</code>)</strong>. Wire <code>W08</code> (VCC), <code>W09</code> (GND), <code>W10</code> (SCK <code>GPIO12</code>), <code>W11</code> (MOSI <code>GPIO11</code>), and <code>W13</code> (CS <code>GPIO13</code> + <code>R_CS2</code>).</p><p><strong>STOP — DO NOT SOLDER <code>W12 (MISO → GPIO 15)</code> YET!</strong> Leave MISO disconnected until Step 8 passes the standalone <code><= 3.35 V</code> multimeter check!</p>",
      "polarityBadge": {
        "label": "HOLD W12 MISO UNTIL STEP 8!",
        "tone": "red"
      },
      "expect": "MicroSD, C_SD1 (10 µF), C_SD2 (0.1 µF), and R_CS2 (10 kΩ) installed cleanly; W08/W09/W10/W11/W13 wired; MISO intentionally left disconnected.",
      "tip": "Double-check pin order printed on your MicroSD board! Adafruit #4682 reads '3V GND DET CLK SO SI CS', while Catalex reads 'CS SCK MOSI MISO VCC GND' (or reversed). Always wire by printed signal name!",
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            18,
            7
          ],
          "label": "SD VCC",
          "color": "red"
        },
        {
          "coord": [
            18,
            8
          ],
          "label": "SD GND",
          "color": "sky"
        },
        {
          "coord": [
            18,
            9
          ],
          "label": "SD SCK",
          "color": "yellow"
        },
        {
          "coord": [
            18,
            10
          ],
          "label": "SD MOSI",
          "color": "sky"
        },
        {
          "coord": [
            18,
            11
          ],
          "label": "MISO (HOLD!)",
          "color": "red"
        },
        {
          "coord": [
            18,
            12
          ],
          "label": "SD CS",
          "color": "slate"
        },
        {
          "coord": [
            16,
            5
          ],
          "label": "C_SD1 +",
          "color": "red"
        }
      ],
      "checkItems": [
        "Verified MicroSD Type A (3V3) vs Type B (5V) and wired W08 to the matching permanent rail.",
        "Installed C_SD1 (10 µF, checked +/− polarity!), C_SD2 (0.1 µF), and R_CS2 (10 kΩ to GPIO13).",
        "Wired W09 (GND), W10 (SCK), W11 (MOSI), W13 (CS) — and confirmed W12 (MISO) is STILL DISCONNECTED!"
      ]
    },
    {
      "id": 6,
      "phase": "Phase 4 · Front Controls",
      "title": "Step 6 — Mount & Solder 8 Active 6×6 mm Front Tactile Switches",
      "side": "front",
      "tools": "8× 6×6×7 mm 4-pin tactile switches (Omron B3F-1000), multimeter, flush cutters",
      "instr": "<p><strong>CRITICAL 4-PIN SWITCH ORIENTATION TEST:</strong> A standard <code>6×6 mm</code> 4-pin tactile switch has legs spaced <strong><code>6.5 mm</code> (3 holes) × <code>4.5 mm</code> (2 holes)</strong>. The two legs across the <code>6.5 mm</code> (3-hole) span are <strong>internally bridged permanently</strong>; pressing the button connects the top pair to the bottom pair across the <code>4.5 mm</code> (2-hole) gap!</p><p>Verify one switch with your multimeter in Continuity mode BEFORE soldering: orient EVERY switch so the <strong>3-hole bridged pairs run HORIZONTALLY</strong> (top row = SIG, bottom row = GND):</p><p>• <strong>D-Pad:</strong> <code>UP</code> (<code>C06/09, R30/32</code>), <code>DOWN</code> (<code>C06/09, R39/41</code>), <code>LEFT</code> (<code>C02/05, R34/36</code>), <code>RIGHT</code> (<code>C11/14, R34/36</code>)<br>• <strong>Action:</strong> <code>A</code> (<code>C28/31, R34/36</code>), <code>B</code> (<code>C24/27, R38/40</code>)<br>• <strong>System:</strong> <code>SELECT</code> (<code>C12/15, R43/45</code>), <code>START</code> (<code>C18/21, R43/45</code>)</p><p>After soldering on the Back, <strong>trim all 32 switch pins completely flat (<code><= 2 mm</code>)</strong> so they clear the Stage 2 <code>2×AA</code> battery bay!</p>",
      "polarityBadge": {
        "label": "3×2 HOLE SPAN · BEEP-TEST FIRST!",
        "tone": "emerald"
      },
      "expect": "All 8 switches sit flush on Front in identical orientation; unpressed top-to-bottom reads OPEN, pressed reads ~0 Ω; Back pins trimmed <= 2 mm.",
      "tip": "If you rotate a 4-pin tactile switch 90° by accident, SIG and GND will be permanently shorted together and the button will stay stuck pressed forever. A 3-second beep test guarantees zero mistakes!",
      "camera3d": "front",
      "holes": [
        {
          "coord": [
            7.5,
            31
          ],
          "label": "UP",
          "color": "emerald"
        },
        {
          "coord": [
            7.5,
            40
          ],
          "label": "DOWN",
          "color": "emerald"
        },
        {
          "coord": [
            3.5,
            35
          ],
          "label": "LEFT",
          "color": "emerald"
        },
        {
          "coord": [
            12.5,
            35
          ],
          "label": "RIGHT",
          "color": "emerald"
        },
        {
          "coord": [
            29.5,
            35
          ],
          "label": "A",
          "color": "sky"
        },
        {
          "coord": [
            25.5,
            39
          ],
          "label": "B",
          "color": "sky"
        },
        {
          "coord": [
            13.5,
            44
          ],
          "label": "SEL",
          "color": "yellow"
        },
        {
          "coord": [
            19.5,
            44
          ],
          "label": "STR",
          "color": "yellow"
        }
      ],
      "checkItems": [
        "Beep-tested switch leg pairs (confirmed 3-hole horizontal = bridged, 2-hole vertical = switched).",
        "Soldered all 8 active tactile switches squarely at their exact 3×2 hole footprints.",
        "Trimmed all Back switch legs flush (<= 2 mm) to preserve Stage 2 battery bay clearance."
      ]
    },
    {
      "id": 7,
      "phase": "Phase 4 · Button Wiring",
      "title": "Step 7 — Wire 8 Button Signals (W14–W21) & Common GND Bus (W22)",
      "side": "back",
      "wireNet": "buttons",
      "tools": "30 AWG Green/Blue/Yellow wire (W14–W21), 28 AWG Black wire (W22)",
      "instr": "<p>Flip to the <strong>BACK</strong> face and wire the 8 active-LOW button signal lines (<code>30 AWG</code>) from each switch's top <code>SIG</code> row to its exact DevKitC-1 GPIO:</p><p>• <code>W14</code> UP: <code>J1#4 GPIO4 (C12,R09) → C09,R30</code> · <code>W15</code> DOWN: <code>J1#5 GPIO5 (C12,R10) → C09,R39</code><br>• <code>W16</code> LEFT: <code>J1#6 GPIO6 (C12,R11) → C05,R34</code> · <code>W17</code> RIGHT: <code>J1#7 GPIO7 (C12,R12) → C14,R34</code><br>• <code>W18</code> A: <code>J1#9 GPIO16 (C12,R14) → C28,R34</code> · <code>W19</code> B: <code>J1#10 GPIO17 (C12,R15) → C24,R38</code><br>• <code>W20</code> START: <code>J1#11 GPIO18 (C12,R16) → C18,R43</code> · <code>W21</code> SELECT: <code>J3#18 GPIO21 (C03,R23) → C12,R43</code></p><p>Then route <strong><code>W22</code> (28 AWG Black)</strong> orthogonally from <code>J3#21 GND (C03,R26)</code> across every switch's bottom <code>GND-L</code> pad (<code>UP→LEFT→DOWN→RIGHT→SELECT→START→B→A</code>).</p>",
      "polarityBadge": {
        "label": "ACTIVE-LOW · INTERNAL PULLUP",
        "tone": "emerald"
      },
      "expect": "All 8 signal leads + clean orthogonal W22 GND bus soldered flat against Back PCB; zero wires crossing any forbidden pin.",
      "tip": "Keep all Lower Y button wires tucked tightly flat against the FR-4 perfboard so they stay cleanly beneath the 0.5 mm insulating sheet if you add 2×AA batteries later.",
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            12,
            9
          ],
          "label": "UP 4",
          "color": "emerald"
        },
        {
          "coord": [
            12,
            10
          ],
          "label": "DN 5",
          "color": "emerald"
        },
        {
          "coord": [
            12,
            11
          ],
          "label": "LT 6",
          "color": "emerald"
        },
        {
          "coord": [
            12,
            12
          ],
          "label": "RT 7",
          "color": "emerald"
        },
        {
          "coord": [
            12,
            14
          ],
          "label": "A 16",
          "color": "sky"
        },
        {
          "coord": [
            12,
            15
          ],
          "label": "B 17",
          "color": "sky"
        },
        {
          "coord": [
            12,
            16
          ],
          "label": "STR 18",
          "color": "yellow"
        },
        {
          "coord": [
            3,
            23
          ],
          "label": "SEL 21",
          "color": "yellow"
        },
        {
          "coord": [
            3,
            26
          ],
          "label": "GND BUS",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Soldered W14–W21 from exact DevKitC-1 J1/J3 GPIO pads to each switch's top SIG row.",
        "Soldered W22 orthogonal Black 28 AWG GND bus to all 8 switches' bottom GND-L pads."
      ]
    },
    {
      "id": 8,
      "phase": "Phase 5 · Mandatory Bench Gate",
      "title": "Step 8 — Continuity Checks, First USB Power-On & MISO <= 3.35V Gate → Solder W12",
      "side": "back",
      "tools": "Digital multimeter, USB-C data cable (ideally with USB current meter), FAT32 MicroSD card",
      "instr": "<p>Follow <code>docs/guides/bringup.md</code> Steps 1–2 strictly in order (USB &amp; batteries <strong>UNPLUGGED</strong> first, <code>W12 MISO</code> still <strong>DISCONNECTED</strong>):</p><p><strong>A. Unpowered Continuity &amp; Resistance:</strong><br>1. <code>GND → 3V3</code> and <code>GND → 5V</code>: <strong>NO continuous beep</strong> (<code>&gt; 100 Ω</code>). Also confirm zero short between <code>3V3</code> and <code>5V</code>!<br>2. Measure <code>GPIO10 → 3V3</code> and <code>GPIO13 → 3V3</code>: both read <strong><code>~10 kΩ</code></strong> (confirms <code>R_CS1</code> &amp; <code>R_CS2</code>!).<br>3. Each of the 8 button GPIOs to <code>GND</code>: OPEN when unpressed, <code>~0 Ω</code> beep ONLY while pressed.</p><p><strong>B. First USB-C Power-On &amp; Standalone MISO Test (<code><= 3.35 V</code>):</strong><br>4. Remove any SD card, keep <code>W12 MISO</code> disconnected from <code>GPIO 15</code>, plug USB-C into the DevKit's <strong><code>UART/COM</code></strong> port. Check 5-second touch heat (cool/mild, <code>40–180 mA</code>; unplug immediately if hot or <code>&gt; 400 mA</code>!).<br>5. Verify DC Volts: <code>3V3 = 3.20–3.40 V</code>, <code>5V = 4.75–5.25 V</code>.<br>6. Measure standalone MicroSD <code>MISO (C18,R11)</code> relative to <code>GND</code> with <strong>NO card</strong> AND with a <strong>FAT32 card inserted</strong>. <strong>PASS = <code><= 3.35 V</code> in BOTH states!</strong> (If <code>&gt; 3.35 V</code>: STOP &amp; replace with 3.3V-native Adafruit #4682!)<br>7. <strong>ONLY after PASS:</strong> Unplug USB-C and solder <strong><code>W12</code> (Purple 28AWG: <code>J1#8 GPIO15 C12,R13 → C18,R11</code>)</strong>!</p>",
      "polarityBadge": {
        "label": "MANDATORY GATE · MISO <= 3.35V",
        "tone": "red"
      },
      "expect": "Zero power shorts, ~10 kΩ on both CS pull-ups, clean 3.30V/5.0V rails, standalone SD MISO <= 3.35 V in both states, and W12 safely soldered!",
      "tip": "Never skip the unpowered continuity test or the disconnected MISO voltage check — a single 5V-leaking MicroSD clone can permanently fry GPIO 15 on an ESP32-S3!",
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            12,
            13
          ],
          "label": "GPIO15 MISO",
          "color": "purple"
        },
        {
          "coord": [
            18,
            11
          ],
          "label": "SD MISO",
          "color": "purple"
        },
        {
          "coord": [
            12,
            6
          ],
          "label": "3V3 CHK",
          "color": "red"
        },
        {
          "coord": [
            3,
            6
          ],
          "label": "GND PROBE",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Unpowered check: NO short on 3V3/GND or 5V/GND; ~10 kΩ measured on TFT_CS & SD_CS; all 8 buttons beep only when pressed.",
        "Powered check: 3V3 = 3.20–3.40 V, 5V = 4.75–5.25 V, cool regulator (40–180 mA idle).",
        "Standalone MicroSD MISO measured <= 3.35 V BOTH with no card AND with FAT32 card inserted.",
        "Unplugged USB-C and soldered W12 (GPIO15 C12,R13 → SD MISO C18,R11)."
      ]
    },
    {
      "id": 9,
      "phase": "Phase 6 · Firmware Bring-Up",
      "title": "Step 9 — esptool flash-id, bringup.ino (40 MHz), Then Full BmoGameboy",
      "side": "front",
      "tools": "PC + USB-C data cable, esptool v5.3.1, arduino-cli, FAT32 MicroSD with test .gb/.nes ROMs",
      "instr": "<p>Follow <code>docs/guides/bringup.md</code> Steps 3–7 in order (keep batteries disconnected!):</p><p><strong>1. Read-Only Silicon Check:</strong> Run <code>esptool --chip esp32s3 --port COMx flash-id</code> (and <code>chip-id</code>) BEFORE flashing anything. <em>Owner Note:</em> <code>sketch.yaml</code> locks <code>FlashMode=qio, FlashSize=16M, PSRAM=opi</code> per WROOM-1 datasheet, though an earlier board note observed a <code>qio</code> boot-loop — if you see repeating <code>rst:0x...</code> reboots, run the temporary <code>--fqbn ...FlashMode=dio</code> or <code>opi</code> diagnostic test from <code>bringup.md</code> without editing <code>sketch.yaml</code>.</p><p><strong>2. Flash <code>firmware/bringup/bringup.ino</code> FIRST:</strong> Confirms <strong>8 MB OPI PSRAM</strong> (<code>1MiB_memtest=PASS</code>), crisp <strong>40 MHz ST7789 color bars</strong>, <strong>25 MHz FAT32 MicroSD mount</strong>, and all <strong>8 buttons</strong>.</p><p><strong>3. Flash Full <code>BmoGameboy</code> &amp; Compare SPI Clocks:</strong> Firmware defaults to <code>80 MHz</code> (above Sitronix ST7789VW's <code>62.5 MHz</code> datasheet max); hold <strong><code>SELECT</code> or <code>B</code></strong> at boot for <code>40 MHz</code> Safe Mode and compare display stability! Record all measurements in <code>docs/hardware_measurements.md</code>.</p>",
      "polarityBadge": {
        "label": "BRINGUP.INO FIRST · 40 vs 80 MHz",
        "tone": "cyan"
      },
      "expect": "PSRAM 8 MB PASS, crisp ST7789 bars, MicroSD mounts cleanly, all 8 buttons register, and ROMs + .sav/.s01 saves work!",
      "tip": "If esptool fails to connect over USB-C, hold the DevKit's BOOT button, tap RST, release RST, then release BOOT and retry.",
      "camera3d": "iso",
      "holes": [],
      "checkItems": [
        "Ran read-only esptool flash-id & chip-id and saved output to docs/hardware_measurements.md.",
        "bringup.ino passed [PSRAM], [TFT 40 MHz bars], [SD 25 MHz mount], and all 8 [BTN] presses.",
        "Full BmoGameboy boots cleanly, compares 80 MHz vs 40 MHz Safe Mode (hold SELECT/B), and reloads .sav/.s01 saves."
      ]
    },
    {
      "id": 10,
      "phase": "Phase 7 · Stage 2 Portable Power",
      "title": "Step 10 — Stage 2 Portable Power (2×AA Bay, Boost & Protection Chain)",
      "side": "back",
      "tools": "PowerBoost 1000 Basic (#2030) or TPS61022, Bourns MF-R300, >=3A DC SW1, DMP2035U, 0.5 mm Kapton/fishpaper sheet, 2×AA NiMH holder",
      "instr": "<p><strong>ONLY after Steps 1–9 pass 100% on USB-C!</strong> Per <code>ADR-0006</code>, wire the protected <code>2×AA NiMH</code> power chain strictly in series:</p><p><code>2×AA (+) → F1 (Bourns MF-R300 3.0A polyfuse) → SW1 (&gt;= 3A DC slide/toggle, NOT 0.1A signal switch!) → Q1 (DMP2035U SOT-23: Drain=Batt/F1, Source=Boost BAT+, Gate=GND!) → Boost 5V Out (C18,R25) → DevKit J1#21 5V (C12,R26)</code></p><p><strong>Mechanical &amp; Insulation Check:</strong> Place a <strong><code>0.5 mm</code> Kapton / fishpaper insulating sheet</strong> over the flat-trimmed Back button joints before seating the <code>2×AA</code> holder (`58×32×16.5 mm`, `y=8.10..11.30 cm`, `+0.9 mm` Z clearance in 3.20 cm shell). Switch variant to <strong>3×AA Clash Test</strong> to see why <code>3×AA</code> collides with DevKitC-1 by <code>~2.6 mm Y / 12.6 mm Z</code>!</p><p><strong>MANDATORY USB INTERLOCK RULE:</strong> DevKitC-1 USB-C and <code>5V</code> pin are mutually exclusive, and no low-battery hardware cutoff exists yet (<code>FEATURE_BATTERY_MONITOR=0</code>). <strong>ALWAYS flip <code>SW1</code> OFF AND remove 1 AA cell before plugging in USB-C!</strong></p>",
      "polarityBadge": {
        "label": "SW1 OFF + 1 AA OUT ON USB!",
        "tone": "red"
      },
      "expect": "Protected boost chain outputs 5.0–5.2 V cleanly; 0.5 mm insulator shields all Back button joints; zero overlap between 2×AA bay and DevKitC-1.",
      "tip": "Never use withdrawn Pololu S7V7F5 (~500 mA boost limit), Pololu U3V40F5 (2.7 V min start-up fails 2×AA), OS102011MA1QN1 (0.1 A switch), or IRF9540N/FQP27P06 (-10 V gate FETs) on 2×AA!",
      "camera3d": "side",
      "holes": [
        {
          "coord": [
            18,
            23
          ],
          "label": "BOOST BAT+",
          "color": "red"
        },
        {
          "coord": [
            18,
            24
          ],
          "label": "BOOST GND",
          "color": "sky"
        },
        {
          "coord": [
            18,
            25
          ],
          "label": "BOOST 5V",
          "color": "amber"
        },
        {
          "coord": [
            12,
            26
          ],
          "label": "MCU 5V",
          "color": "amber"
        }
      ],
      "checkItems": [
        "Verified DMP2035U orientation (Drain->Batt+/F1, Source->Boost BAT+, Gate->GND) & MF-R300 + >=3A SW1.",
        "Placed 0.5 mm non-conductive insulator sheet over flat-trimmed Back button joints under 2×AA bay.",
        "Verified enclosure closes cleanly to 3.20 cm without pinching wires; confirmed SW1 OFF + 1 AA cell removed whenever USB-C connects."
      ]
    },
    {
      "id": 11,
      "phase": "Phase 8 · Optional Expansion",
      "title": "Step 11 — Optional 4× Expansion Controls (X/Y Face & L/R Right-Angle Shoulders)",
      "side": "front",
      "wireNet": "expansion",
      "tools": "2× 6×6×7 mm 4-pin switches (X/Y), 2× Omron B3F-3100 right-angle switches (L/R), 30 AWG wire",
      "instr": "<p>BMO firmware already supports 4 extra controls (<code>X, Y, L, R</code>) kept unsoldered in Stage 1. To populate them later:</p><p>• <strong><code>SW_X</code> (<code>GPIO 14</code>, <code>J1#20 C12,R25</code>):</strong> 4-pin <code>6×6 mm</code> at <code>C24/27, R30/32</code> (<code>W23</code>)<br>• <strong><code>SW_Y</code> (<code>GPIO 42</code>, <code>J3#6 C03,R11</code>):</strong> 4-pin <code>6×6 mm</code> at <code>C20/23, R34/36</code> (<code>W24</code>)<br>• <strong><code>SW_L</code> (<code>GPIO 47</code>, <code>J3#17 C03,R22</code>):</strong> Right-angle <code>B3F-3100</code> on top edge <code>C04/C06, R01</code> (<code>W25</code>)<br>• <strong><code>SW_R</code> (<code>GPIO 48</code>, <code>J3#16 C03,R21</code>):</strong> Right-angle <code>B3F-3100</code> on top edge <code>C26/C28, R01</code> (<code>W26</code>) — <em>Note: on DevKitC-1 v1.0, GPIO 48 shares the onboard WS2812 RGB LED!</em></p><p>Connect their GND terminals via <code>W27a</code> (top shoulders to ST7789 GND) and <code>W27b</code> (X/Y to button GND bus).</p>",
      "polarityBadge": {
        "label": "OPTIONAL · GPIO48 v1.0 LED NOTE",
        "tone": "amber"
      },
      "expect": "All 4 expansion switches (including right-angle L/R plungers pointing off the top edge) wired cleanly to GPIO 14/42/47/48 + GND.",
      "tip": "Leaving Expansion unchecked hides these 4 switches and W23–W27 so your Stage 1 board view stays clutter-free!",
      "camera3d": "front",
      "holes": [
        {
          "coord": [
            25.5,
            31
          ],
          "label": "OPT X (14)",
          "color": "orange"
        },
        {
          "coord": [
            21.5,
            35
          ],
          "label": "OPT Y (42)",
          "color": "orange"
        },
        {
          "coord": [
            5,
            1
          ],
          "label": "OPT L (47)",
          "color": "orange"
        },
        {
          "coord": [
            27,
            1
          ],
          "label": "OPT R (48)",
          "color": "orange"
        }
      ],
      "checkItems": [
        "Checked board revision (v1.0 vs v1.1) before wiring optional BTN_R on GPIO 48.",
        "Verified X/Y/L/R register cleanly in bringup.ino with zero ghost presses."
      ]
    }
  ]
});
})(window.HWLab);
