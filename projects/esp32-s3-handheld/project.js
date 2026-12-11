// AUTO-GENERATED FROM project.json BY tools/sync_projects.py — DO NOT EDIT BY HAND
(function (HWLab) {
  'use strict';
  HWLab.registerProject({
  "schemaVersion": 1,
  "id": "esp32-s3-handheld",
  "meta": {
    "title": "BMO ESP32-S3 Handheld Console",
    "switcherLabel": "BMO Handheld (ESP32-S3 · 31×46)",
    "subtitle": "31×46 Perfboard · ESP32-S3-N16R8 · 2.4\" ST7789 SPI TFT · Shared FSPI MicroSD · 8+4 Tactile Controls",
    "badge": "31×46 Perfboard · Shared FSPI · 8+4 Btns",
    "accent": "#14b8a6",
    "evidenceLevel": "NOT_TESTED",
    "difficulty": "Intermediate",
    "defaultAmbientLight": 0.65,
    "wireBarTitle": "Imported Point-to-Point Wiring (docs/wiring/wire_list.csv · W01–W26)",
    "indexToggleLabel": "Show Pin Labels",
    "wireLegend3d": "26–30 AWG: Red=3V3 · Black=GND · Yellow=SCK · Blue=MOSI · Purple=MISO · Green/Blue/Yellow=8 Btns",
    "stageHintHtml": "Imported directly from <code class=\"font-mono text-teal-300\">ESP32-S3-Handheld-Gaming-Console/hardware/layout.json</code> &amp; <code class=\"font-mono text-teal-300\">wire_list.csv</code>",
    "inspectorIntroHtml": "Direct single-source-of-truth import of your <strong class=\"text-teal-300\">BMO ESP32-S3 Handheld</strong> (<span class=\"font-mono text-white\">31×46</span> perfboard, <span class=\"font-mono text-white\">8.80×12.40×3.20 cm</span> shell). Switch to <strong class=\"text-white\">Back</strong> or <strong class=\"text-white\">World Mode (3D)</strong> to inspect every zero-gap wire from <span class=\"font-mono text-slate-200\">wire_list.csv</span> and glowing red forbidden-pin beacons!",
    "inspectorCards": [
      {
        "title": "Zero-Drift SSOT Import",
        "titleClass": "text-teal-300",
        "bodyHtml": "Generated deterministically by <span class=\"font-mono text-slate-200\">tools/import_bmo.py</span> directly from <span class=\"font-mono text-slate-200\">hardware/layout.json</span> and <span class=\"font-mono text-slate-200\">wire_list.csv</span> — fixing the coordinate drift in hand-typed 3D wire meshes."
      },
      {
        "title": "Hardware Hard Stops Enforced",
        "titleClass": "text-red-400",
        "bodyHtml": "Strapping (<span class=\"font-mono text-slate-200\">0, 3, 45, 46</span>), Flash (<span class=\"font-mono text-slate-200\">26–32</span>), and Octal PSRAM (<span class=\"font-mono text-slate-200\">33–37</span>) pins are flagged live in 2D/3D and verified by <span class=\"font-mono text-slate-200\">tools/verify_project.py</span>."
      }
    ],
    "clearanceBannerHtml": "<div class=\"font-bold text-emerald-300 mb-1\">31×46 Perfboard &amp; 3.20 cm Enclosure Z-Stackup Clearances</div><p class=\"text-[11px] text-slate-300 leading-relaxed\">Rear cavity (<span class=\"font-mono text-white\">1.74 cm</span> depth) splits cleanly into <strong class=\"text-teal-300\">Upper Y (1.00–7.60 cm)</strong> for DevKitC-1 (<span class=\"font-mono\">1.35 cm</span>, <span class=\"text-emerald-300\">+0.39 cm</span> clear) + MicroSD + Boost, and <strong class=\"text-amber-300\">Lower Y (7.80–11.80 cm)</strong> for the 2×AA holder (<span class=\"font-mono\">1.65 cm</span>, <span class=\"text-emerald-300\">+0.09 cm</span> clear). ABXY <span class=\"font-mono\">6×6 mm</span> switches leave <span class=\"font-mono text-emerald-300\">8.14 mm</span> edge gap (2–3 holes).</p>"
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
      "sublabel": "26 AWG + Btn GND",
      "color": "#ef4444",
      "defaultVisible": true
    },
    {
      "id": "display",
      "label": "Display SPI",
      "sublabel": "28 AWG 80 MHz",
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
      "sublabel": "30 AWG Pull-Up",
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
      "yaw": 2.86,
      "pitch": 0.16,
      "dist": 95,
      "tx": -18,
      "ty": 18,
      "tz": -6
    },
    {
      "id": "wires",
      "label": "Wire Macro",
      "yaw": 3.25,
      "pitch": 0.18,
      "dist": 115,
      "tx": 0,
      "ty": 10,
      "tz": -2,
      "hideLayers": [
        "holders"
      ]
    }
  ],
  "explodeLayers": {
    "frontDisplay": 26.0,
    "frontControls": 12.0,
    "backWires": -6.0,
    "backModules": -16.0,
    "backPower": -32.0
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
      "name": "2.4\" ST7789VW SPI TFT Display (320×240)",
      "value": "2.4\" 320×240 · 80 MHz FSPI",
      "coords": "FRONT · Header C14..C20, R03 · Panel 67×43 mm",
      "summary": "2.4\" 320×240 ST7789 SPI TFT mounted on the front side above the perfboard. Shares FSPI bus (SCK=GPIO12, MOSI=GPIO11) with MicroSD via SpiArbiter::ScopedLock. Add 10 kΩ pull-up on CS (GPIO10) and 0.1 µF decoupling cap at header.",
      "stepInstalled": 5,
      "explodeLayer": "frontDisplay",
      "props": {
        "centerCoord": [
          16,
          13.5
        ],
        "pcbWidthMm": 67.0,
        "pcbHeightMm": 43.0,
        "activeWidthMm": 49.0,
        "activeHeightMm": 36.7,
        "screenLabel": "2.4\" ST7789 · 320×240 · 80 MHz FSPI"
      },
      "pins": [
        {
          "label": "VCC + BLK",
          "coord": [
            15,
            3
          ],
          "color": "red",
          "role": "3V3_DISPLAY ← DevKit 3V3 (C03,R05)"
        },
        {
          "label": "GND",
          "coord": [
            14,
            3
          ],
          "color": "sky",
          "role": "GND_DISPLAY ← DevKit GND (C13,R05)"
        },
        {
          "label": "SCL/SCK",
          "coord": [
            16,
            3
          ],
          "color": "amber",
          "role": "TFT_SCK (FSPI_CLK) ← DevKit GPIO12 (C03,R18)"
        },
        {
          "label": "SDA/MOSI",
          "coord": [
            17,
            3
          ],
          "color": "amber",
          "role": "TFT_MOSI (FSPI_D) ← DevKit GPIO11 (C03,R17)"
        },
        {
          "label": "CS",
          "coord": [
            20,
            3
          ],
          "color": "amber",
          "role": "TFT_CS ← DevKit GPIO10 (C03,R16)"
        },
        {
          "label": "DC",
          "coord": [
            19,
            3
          ],
          "color": "amber",
          "role": "TFT_DC ← DevKit GPIO8 (C03,R12)"
        },
        {
          "label": "RES/RST",
          "coord": [
            18,
            3
          ],
          "color": "amber",
          "role": "TFT_RST ← DevKit GPIO9 (C03,R15)"
        }
      ]
    },
    {
      "id": "esp32_devkit",
      "shortName": "ESP32-S3",
      "type": "devkit-carrier",
      "side": "back",
      "name": "ESP32-S3-DevKitC-1-N16R8 (44-Pin Carrier)",
      "value": "16 MB QIO Flash · 8 MB OPI PSRAM",
      "coords": "BACK · Upper Y Zone · C03..C13, R04..R29 (25.4×63.3 mm)",
      "summary": "Core MCU mounted vertically in the Upper Y Rear Zone behind the display (USB-C facing downward). Hard-stop profile: FlashMode=qio, FlashSize=16M, PSRAM=opi. NEVER solder to strapping (0, 3, 45, 46), SPI Flash (26–32), or Octal PSRAM (33–37) pins!",
      "stepInstalled": 3,
      "explodeLayer": "backModules",
      "props": {
        "colsSpan": [
          3,
          13
        ],
        "rowsSpan": [
          4,
          29
        ],
        "widthMm": 25.4,
        "heightMm": 63.3,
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
          "label": "3V3",
          "coord": [
            3,
            5
          ],
          "color": "red",
          "role": "3V3_DISPLAY -> ST7789_2.4_TFT (C15,R03); 3V3_SD"
        },
        {
          "label": "GND",
          "coord": [
            13,
            5
          ],
          "color": "sky",
          "role": "GND_DISPLAY -> ST7789_2.4_TFT (C14,R03); GND_SD"
        },
        {
          "label": "GPIO12",
          "coord": [
            3,
            18
          ],
          "color": "amber",
          "role": "TFT_SCK (FSPI_CLK) -> ST7789_2.4_TFT (C16,R03); SD_SCK (FSPI_CLK)"
        },
        {
          "label": "GPIO11",
          "coord": [
            3,
            17
          ],
          "color": "amber",
          "role": "TFT_MOSI (FSPI_D) -> ST7789_2.4_TFT (C17,R03); SD_MOSI (FSPI_D)"
        },
        {
          "label": "GPIO10",
          "coord": [
            3,
            16
          ],
          "color": "amber",
          "role": "TFT_CS -> ST7789_2.4_TFT (C20,R03)"
        },
        {
          "label": "GPIO8",
          "coord": [
            3,
            12
          ],
          "color": "amber",
          "role": "TFT_DC -> ST7789_2.4_TFT (C19,R03)"
        },
        {
          "label": "GPIO9",
          "coord": [
            3,
            15
          ],
          "color": "amber",
          "role": "TFT_RST -> ST7789_2.4_TFT (C18,R03)"
        },
        {
          "label": "GPIO15",
          "coord": [
            13,
            10
          ],
          "color": "purple",
          "role": "SD_MISO (FSPI_Q) -> MicroSD_Breakout (C16,R10)"
        },
        {
          "label": "GPIO13",
          "coord": [
            3,
            19
          ],
          "color": "purple",
          "role": "SD_CS -> MicroSD_Breakout (C16,R11)"
        },
        {
          "label": "GPIO4",
          "coord": [
            3,
            8
          ],
          "color": "emerald",
          "role": "BTN_UP -> SW_UP (C07,R31)"
        },
        {
          "label": "GPIO5",
          "coord": [
            3,
            9
          ],
          "color": "emerald",
          "role": "BTN_DOWN -> SW_DOWN (C07,R40)"
        },
        {
          "label": "GPIO6",
          "coord": [
            3,
            10
          ],
          "color": "emerald",
          "role": "BTN_LEFT -> SW_LEFT (C03,R35)"
        },
        {
          "label": "GPIO7",
          "coord": [
            3,
            11
          ],
          "color": "emerald",
          "role": "BTN_RIGHT -> SW_RIGHT (C12,R35)"
        },
        {
          "label": "GPIO16",
          "coord": [
            13,
            11
          ],
          "color": "emerald",
          "role": "BTN_A -> SW_A (C29,R35)"
        },
        {
          "label": "GPIO17",
          "coord": [
            13,
            12
          ],
          "color": "emerald",
          "role": "BTN_B -> SW_B (C25,R39)"
        },
        {
          "label": "GPIO18",
          "coord": [
            13,
            13
          ],
          "color": "emerald",
          "role": "BTN_START -> SW_START (C19,R44)"
        },
        {
          "label": "GPIO21",
          "coord": [
            13,
            16
          ],
          "color": "emerald",
          "role": "BTN_SELECT -> SW_SELECT (C13,R44)"
        },
        {
          "label": "GND",
          "coord": [
            13,
            28
          ],
          "color": "sky",
          "role": "BTN_GND_BUS -> SW_UP..SW_SELECT (C07,R32..C29,R36)"
        },
        {
          "label": "GPIO14",
          "coord": [
            3,
            20
          ],
          "color": "emerald",
          "role": "BTN_X (OPTIONAL) -> SW_X (C25,R31)"
        },
        {
          "label": "GPIO42",
          "coord": [
            13,
            23
          ],
          "color": "emerald",
          "role": "BTN_Y (OPTIONAL) -> SW_Y (C21,R35)"
        },
        {
          "label": "GPIO47",
          "coord": [
            3,
            24
          ],
          "color": "emerald",
          "role": "BTN_L (OPTIONAL) -> SW_L (C05,R01)"
        },
        {
          "label": "GPIO48",
          "coord": [
            3,
            25
          ],
          "color": "emerald",
          "role": "BTN_R (OPTIONAL) -> SW_R (C27,R01)"
        },
        {
          "label": "GPIO3 (STRAP)",
          "coord": [
            3,
            13
          ],
          "color": "red",
          "forbidden": true,
          "role": "DO NOT SOLDER — Boot strapping pin (JTAG source)"
        },
        {
          "label": "GPIO46 (STRAP)",
          "coord": [
            3,
            14
          ],
          "color": "red",
          "forbidden": true,
          "role": "DO NOT SOLDER — Boot strapping pin (LOG/ROM)"
        },
        {
          "label": "GPIO37 (PSRAM)",
          "coord": [
            13,
            15
          ],
          "color": "red",
          "forbidden": true,
          "role": "DO NOT SOLDER — Reserved for 8 MB Octal SPI PSRAM"
        },
        {
          "label": "GPIO36 (PSRAM)",
          "coord": [
            13,
            17
          ],
          "color": "red",
          "forbidden": true,
          "role": "DO NOT SOLDER — Reserved for 8 MB Octal SPI PSRAM"
        },
        {
          "label": "GPIO35 (PSRAM)",
          "coord": [
            13,
            18
          ],
          "color": "red",
          "forbidden": true,
          "role": "DO NOT SOLDER — Reserved for 8 MB Octal SPI PSRAM"
        },
        {
          "label": "GPIO0 (BOOT)",
          "coord": [
            13,
            19
          ],
          "color": "red",
          "forbidden": true,
          "role": "DO NOT SOLDER — Boot mode strapping pin"
        },
        {
          "label": "GPIO45 (STRAP)",
          "coord": [
            13,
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
      "name": "MicroSD Breakout Module (3.3V SPI)",
      "value": "Shared FSPI · MISO <= 3.3V",
      "coords": "BACK · Upper Y Zone · C16..C25, R05..R21 (24.0×42.0 mm)",
      "summary": "3.3V SPI MicroSD breakout sitting beside DevKitC-1 in the Upper Y Zone (1.34 cm spare Z clearance). CRITICAL SAFETY CHECK: verify idle MISO voltage is <= 3.30 V with a multimeter before connecting to GPIO15! Add 10 µF + 0.1 µF decoupling caps and 10 kΩ pull-up on SD_CS (GPIO13).",
      "stepInstalled": 6,
      "explodeLayer": "backModules",
      "props": {
        "colsSpan": [
          16,
          25
        ],
        "rowsSpan": [
          5,
          21
        ],
        "widthMm": 24.0,
        "heightMm": 42.0,
        "depthMm": 4.0
      },
      "pins": [
        {
          "label": "VCC (3.3V)",
          "coord": [
            16,
            6
          ],
          "color": "red",
          "role": "3V3_SD ← DevKit 3V3 (C03,R05)"
        },
        {
          "label": "GND",
          "coord": [
            16,
            7
          ],
          "color": "sky",
          "role": "GND_SD ← DevKit GND (C13,R05)"
        },
        {
          "label": "CLK/SCK",
          "coord": [
            16,
            8
          ],
          "color": "purple",
          "role": "SD_SCK (FSPI_CLK) ← DevKit GPIO12 (C03,R18)"
        },
        {
          "label": "MOSI/DI",
          "coord": [
            16,
            9
          ],
          "color": "purple",
          "role": "SD_MOSI (FSPI_D) ← DevKit GPIO11 (C03,R17)"
        },
        {
          "label": "MISO/DO",
          "coord": [
            16,
            10
          ],
          "color": "purple",
          "role": "SD_MISO (FSPI_Q) ← DevKit GPIO15 (C13,R10)"
        },
        {
          "label": "CS",
          "coord": [
            16,
            11
          ],
          "color": "purple",
          "role": "SD_CS ← DevKit GPIO13 (C03,R19)"
        }
      ]
    },
    {
      "id": "boost_module",
      "shortName": "5V Boost",
      "type": "boost-module",
      "side": "back",
      "name": "5V Step-Up Boost Module (PowerBoost 1000 / TI TPS61022)",
      "value": "2×AA -> 5V Regulated (ADR-0006)",
      "coords": "BACK · Upper Y Zone · C18..C26, R22..R28 (20.3×15.2 mm)",
      "summary": "Reserved boost-converter slot below the MicroSD breakout (1.24 cm spare Z clearance). Per ADR-0006, use Adafruit PowerBoost 1000 Basic (#2030) or TI TPS61022 for 2×AA NiMH (2.0–2.9 V input); Pololu S7V7F5 / U3V40F5 are withdrawn for 2×AA.",
      "stepInstalled": 8,
      "explodeLayer": "backModules",
      "props": {
        "colsSpan": [
          18,
          26
        ],
        "rowsSpan": [
          22,
          28
        ],
        "widthMm": 20.3,
        "heightMm": 15.2,
        "depthMm": 5.0
      },
      "pins": []
    },
    {
      "id": "battery_2xaa",
      "shortName": "2×AA Pack",
      "type": "battery-aa-pack",
      "side": "back",
      "name": "2×AA NiMH Battery Holder (Lower Y Safe Bay)",
      "value": "58.0×32.0×16.5 mm · +0.9 mm Z Clearance",
      "coords": "BACK · Lower Y Zone · x=1.50..7.30 cm, y=8.10..11.30 cm",
      "summary": "Sits behind the flat solder pins of the D-pad and ABXY switches in the Lower Y Zone (y=7.80..11.80 cm). Does NOT overlap DevKitC-1 in Y, keeping total console thickness strictly within the 3.20 cm shell (+0.09 cm Z clearance)!",
      "stepInstalled": 9,
      "explodeLayer": "backPower",
      "variant": "2xaa_safe",
      "props": {
        "cellCount": 2,
        "centerCoord": [
          16,
          37.5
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
      "name": "3×AA Battery Holder Variant (Z/Y COLLISION PROOF)",
      "value": "58.0×48.0×16.5 mm · CLASHES WITH DEVKITC-1",
      "coords": "BACK · Collides with Upper Y Zone by 0.277 cm Y / 1.26 cm Z!",
      "summary": "Analytical collision test from hardware/layout_3xaa_variant.json: a 3×AA holder (4.80 cm tall) exceeds the 4.613 cm clear span below DevKitC-1, overlapping DevKitC-1 by 0.277 cm in Y and clashing by 1.26 cm in Z inside a 3.20 cm shell. Requires a ~0.60–1.00 cm taller enclosure.",
      "stepInstalled": 9,
      "explodeLayer": "backPower",
      "variant": "3xaa_clash",
      "props": {
        "cellCount": 3,
        "centerCoord": [
          16,
          34.5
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
      "value": "6×6×7 mm Through-Hole (INPUT_PULLUP)",
      "coords": "FRONT · C07,R31 (Snap offset 0.086 cm)",
      "summary": "Soldered 6×6 mm tactile switch wired active-LOW from GPIO 4 to the common button GND bus. Recommended 6×6 mm footprint leaves 8.14 mm (2–3 holes) between adjacent ABXY switches.",
      "stepInstalled": 7,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "UP",
        "accentColor": "#22c55e",
        "centerCoord": [
          7,
          31.5
        ],
        "gpio": 4,
        "group": "dpad"
      },
      "pins": [
        {
          "label": "SIG (GPIO4)",
          "coord": [
            7,
            31
          ],
          "color": "emerald",
          "role": "Active-LOW signal to DevKitC-1 GPIO 4 (internal INPUT_PULLUP)"
        },
        {
          "label": "GND (Term B)",
          "coord": [
            7,
            32
          ],
          "color": "sky",
          "role": "Connected to common button GND daisy-chain bus (W22 -> C13,R28)"
        }
      ]
    },
    {
      "id": "sw_down",
      "shortName": "SW_DOWN",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: DOWN (BTN_DOWN · GPIO 5)",
      "value": "6×6×7 mm Through-Hole (INPUT_PULLUP)",
      "coords": "FRONT · C07,R40 (Snap offset 0.125 cm)",
      "summary": "Soldered 6×6 mm tactile switch wired active-LOW from GPIO 5 to the common button GND bus. Recommended 6×6 mm footprint leaves 8.14 mm (2–3 holes) between adjacent ABXY switches.",
      "stepInstalled": 7,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "DOW",
        "accentColor": "#22c55e",
        "centerCoord": [
          7,
          40.5
        ],
        "gpio": 5,
        "group": "dpad"
      },
      "pins": [
        {
          "label": "SIG (GPIO5)",
          "coord": [
            7,
            40
          ],
          "color": "emerald",
          "role": "Active-LOW signal to DevKitC-1 GPIO 5 (internal INPUT_PULLUP)"
        },
        {
          "label": "GND (Term B)",
          "coord": [
            7,
            41
          ],
          "color": "sky",
          "role": "Connected to common button GND daisy-chain bus (W22 -> C13,R28)"
        }
      ]
    },
    {
      "id": "sw_left",
      "shortName": "SW_LEFT",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: LEFT (BTN_LEFT · GPIO 6)",
      "value": "6×6×7 mm Through-Hole (INPUT_PULLUP)",
      "coords": "FRONT · C03,R35 (Snap offset 0.079 cm)",
      "summary": "Soldered 6×6 mm tactile switch wired active-LOW from GPIO 6 to the common button GND bus. Recommended 6×6 mm footprint leaves 8.14 mm (2–3 holes) between adjacent ABXY switches.",
      "stepInstalled": 7,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "LEF",
        "accentColor": "#22c55e",
        "centerCoord": [
          3,
          35.5
        ],
        "gpio": 6,
        "group": "dpad"
      },
      "pins": [
        {
          "label": "SIG (GPIO6)",
          "coord": [
            3,
            35
          ],
          "color": "emerald",
          "role": "Active-LOW signal to DevKitC-1 GPIO 6 (internal INPUT_PULLUP)"
        },
        {
          "label": "GND (Term B)",
          "coord": [
            3,
            36
          ],
          "color": "sky",
          "role": "Connected to common button GND daisy-chain bus (W22 -> C13,R28)"
        }
      ]
    },
    {
      "id": "sw_right",
      "shortName": "SW_RIGHT",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: RIGHT (BTN_RIGHT · GPIO 7)",
      "value": "6×6×7 mm Through-Hole (INPUT_PULLUP)",
      "coords": "FRONT · C12,R35 (Snap offset 0.115 cm)",
      "summary": "Soldered 6×6 mm tactile switch wired active-LOW from GPIO 7 to the common button GND bus. Recommended 6×6 mm footprint leaves 8.14 mm (2–3 holes) between adjacent ABXY switches.",
      "stepInstalled": 7,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "RIG",
        "accentColor": "#22c55e",
        "centerCoord": [
          12,
          35.5
        ],
        "gpio": 7,
        "group": "dpad"
      },
      "pins": [
        {
          "label": "SIG (GPIO7)",
          "coord": [
            12,
            35
          ],
          "color": "emerald",
          "role": "Active-LOW signal to DevKitC-1 GPIO 7 (internal INPUT_PULLUP)"
        },
        {
          "label": "GND (Term B)",
          "coord": [
            12,
            36
          ],
          "color": "sky",
          "role": "Connected to common button GND daisy-chain bus (W22 -> C13,R28)"
        }
      ]
    },
    {
      "id": "sw_a",
      "shortName": "SW_A",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: A (BTN_A · GPIO 16)",
      "value": "6×6×7 mm Through-Hole (INPUT_PULLUP)",
      "coords": "FRONT · C29,R35 (Snap offset 0.129 cm)",
      "summary": "Soldered 6×6 mm tactile switch wired active-LOW from GPIO 16 to the common button GND bus. Recommended 6×6 mm footprint leaves 8.14 mm (2–3 holes) between adjacent ABXY switches.",
      "stepInstalled": 7,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "A",
        "accentColor": "#38bdf8",
        "centerCoord": [
          29,
          35.5
        ],
        "gpio": 16,
        "group": "abxy"
      },
      "pins": [
        {
          "label": "SIG (GPIO16)",
          "coord": [
            29,
            35
          ],
          "color": "sky",
          "role": "Active-LOW signal to DevKitC-1 GPIO 16 (internal INPUT_PULLUP)"
        },
        {
          "label": "GND (Term B)",
          "coord": [
            29,
            36
          ],
          "color": "sky",
          "role": "Connected to common button GND daisy-chain bus (W22 -> C13,R28)"
        }
      ]
    },
    {
      "id": "sw_b",
      "shortName": "SW_B",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: B (BTN_B · GPIO 17)",
      "value": "6×6×7 mm Through-Hole (INPUT_PULLUP)",
      "coords": "FRONT · C25,R39 (Snap offset 0.107 cm)",
      "summary": "Soldered 6×6 mm tactile switch wired active-LOW from GPIO 17 to the common button GND bus. Recommended 6×6 mm footprint leaves 8.14 mm (2–3 holes) between adjacent ABXY switches.",
      "stepInstalled": 7,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "B",
        "accentColor": "#38bdf8",
        "centerCoord": [
          25,
          39.5
        ],
        "gpio": 17,
        "group": "abxy"
      },
      "pins": [
        {
          "label": "SIG (GPIO17)",
          "coord": [
            25,
            39
          ],
          "color": "sky",
          "role": "Active-LOW signal to DevKitC-1 GPIO 17 (internal INPUT_PULLUP)"
        },
        {
          "label": "GND (Term B)",
          "coord": [
            25,
            40
          ],
          "color": "sky",
          "role": "Connected to common button GND daisy-chain bus (W22 -> C13,R28)"
        }
      ]
    },
    {
      "id": "sw_x",
      "shortName": "SW_X",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: X (BTN_X · GPIO 14)",
      "value": "6×6×7 mm Through-Hole (INPUT_PULLUP)",
      "coords": "FRONT · C25,R31 (Snap offset 0.128 cm)",
      "summary": "Optional expansion (unsoldered in Stage 1) 6×6 mm tactile switch wired active-LOW from GPIO 14 to the common button GND bus. Recommended 6×6 mm footprint leaves 8.14 mm (2–3 holes) between adjacent ABXY switches.",
      "stepInstalled": 10,
      "explodeLayer": "frontControls",
      "optionalGroup": "expansion",
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "X",
        "accentColor": "#38bdf8",
        "centerCoord": [
          25,
          31.5
        ],
        "gpio": 14,
        "group": "abxy"
      },
      "pins": [
        {
          "label": "SIG (GPIO14)",
          "coord": [
            25,
            31
          ],
          "color": "sky",
          "role": "Active-LOW signal to DevKitC-1 GPIO 14 (internal INPUT_PULLUP)"
        },
        {
          "label": "GND (Term B)",
          "coord": [
            25,
            32
          ],
          "color": "sky",
          "role": "Connected to common button GND daisy-chain bus (W22 -> C13,R28)"
        }
      ]
    },
    {
      "id": "sw_y",
      "shortName": "SW_Y",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: Y (BTN_Y · GPIO 42)",
      "value": "6×6×7 mm Through-Hole (INPUT_PULLUP)",
      "coords": "FRONT · C21,R35 (Snap offset 0.106 cm)",
      "summary": "Optional expansion (unsoldered in Stage 1) 6×6 mm tactile switch wired active-LOW from GPIO 42 to the common button GND bus. Recommended 6×6 mm footprint leaves 8.14 mm (2–3 holes) between adjacent ABXY switches.",
      "stepInstalled": 10,
      "explodeLayer": "frontControls",
      "optionalGroup": "expansion",
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "Y",
        "accentColor": "#38bdf8",
        "centerCoord": [
          21,
          35.5
        ],
        "gpio": 42,
        "group": "abxy"
      },
      "pins": [
        {
          "label": "SIG (GPIO42)",
          "coord": [
            21,
            35
          ],
          "color": "sky",
          "role": "Active-LOW signal to DevKitC-1 GPIO 42 (internal INPUT_PULLUP)"
        },
        {
          "label": "GND (Term B)",
          "coord": [
            21,
            36
          ],
          "color": "sky",
          "role": "Connected to common button GND daisy-chain bus (W22 -> C13,R28)"
        }
      ]
    },
    {
      "id": "sw_select",
      "shortName": "SW_SELECT",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: SELECT (BTN_SELECT · GPIO 21)",
      "value": "6×6×7 mm Through-Hole (INPUT_PULLUP)",
      "coords": "FRONT · C13,R44 (Snap offset 0.114 cm)",
      "summary": "Soldered 6×6 mm tactile switch wired active-LOW from GPIO 21 to the common button GND bus. Recommended 6×6 mm footprint leaves 8.14 mm (2–3 holes) between adjacent ABXY switches.",
      "stepInstalled": 7,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "SEL",
        "accentColor": "#facc15",
        "centerCoord": [
          13,
          44.5
        ],
        "gpio": 21,
        "group": "system"
      },
      "pins": [
        {
          "label": "SIG (GPIO21)",
          "coord": [
            13,
            44
          ],
          "color": "amber",
          "role": "Active-LOW signal to DevKitC-1 GPIO 21 (internal INPUT_PULLUP)"
        },
        {
          "label": "GND (Term B)",
          "coord": [
            13,
            45
          ],
          "color": "sky",
          "role": "Connected to common button GND daisy-chain bus (W22 -> C13,R28)"
        }
      ]
    },
    {
      "id": "sw_start",
      "shortName": "SW_START",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: START (BTN_START · GPIO 18)",
      "value": "6×6×7 mm Through-Hole (INPUT_PULLUP)",
      "coords": "FRONT · C19,R44 (Snap offset 0.114 cm)",
      "summary": "Soldered 6×6 mm tactile switch wired active-LOW from GPIO 18 to the common button GND bus. Recommended 6×6 mm footprint leaves 8.14 mm (2–3 holes) between adjacent ABXY switches.",
      "stepInstalled": 7,
      "explodeLayer": "frontControls",
      "optionalGroup": null,
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "STA",
        "accentColor": "#facc15",
        "centerCoord": [
          19,
          44.5
        ],
        "gpio": 18,
        "group": "system"
      },
      "pins": [
        {
          "label": "SIG (GPIO18)",
          "coord": [
            19,
            44
          ],
          "color": "amber",
          "role": "Active-LOW signal to DevKitC-1 GPIO 18 (internal INPUT_PULLUP)"
        },
        {
          "label": "GND (Term B)",
          "coord": [
            19,
            45
          ],
          "color": "sky",
          "role": "Connected to common button GND daisy-chain bus (W22 -> C13,R28)"
        }
      ]
    },
    {
      "id": "sw_l",
      "shortName": "SW_L",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: L (BTN_L · GPIO 47)",
      "value": "6×6×7 mm Through-Hole (INPUT_PULLUP)",
      "coords": "FRONT · C05,R01 (Snap offset 0.485 cm)",
      "summary": "Optional expansion (unsoldered in Stage 1) 6×6 mm tactile switch wired active-LOW from GPIO 47 to the common button GND bus. Recommended 6×6 mm footprint leaves 8.14 mm (2–3 holes) between adjacent ABXY switches.",
      "stepInstalled": 10,
      "explodeLayer": "frontControls",
      "optionalGroup": "expansion",
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "L",
        "accentColor": "#fb923c",
        "centerCoord": [
          5,
          1.5
        ],
        "gpio": 47,
        "group": "shoulder"
      },
      "pins": [
        {
          "label": "SIG (GPIO47)",
          "coord": [
            5,
            1
          ],
          "color": "orange",
          "role": "Active-LOW signal to DevKitC-1 GPIO 47 (internal INPUT_PULLUP)"
        },
        {
          "label": "GND (Term B)",
          "coord": [
            5,
            2
          ],
          "color": "sky",
          "role": "Connected to common button GND daisy-chain bus (W22 -> C13,R28)"
        }
      ]
    },
    {
      "id": "sw_r",
      "shortName": "SW_R",
      "type": "tactile-switch",
      "side": "front",
      "name": "Tactile Switch: R (BTN_R · GPIO 48)",
      "value": "6×6×7 mm Through-Hole (INPUT_PULLUP)",
      "coords": "FRONT · C27,R01 (Snap offset 0.485 cm)",
      "summary": "Optional expansion (unsoldered in Stage 1) 6×6 mm tactile switch wired active-LOW from GPIO 48 to the common button GND bus. Recommended 6×6 mm footprint leaves 8.14 mm (2–3 holes) between adjacent ABXY switches.",
      "stepInstalled": 10,
      "explodeLayer": "frontControls",
      "optionalGroup": "expansion",
      "props": {
        "bodyMm": 6.0,
        "totalH": 7.0,
        "capLabel": "R",
        "accentColor": "#fb923c",
        "centerCoord": [
          27,
          1.5
        ],
        "gpio": 48,
        "group": "shoulder"
      },
      "pins": [
        {
          "label": "SIG (GPIO48)",
          "coord": [
            27,
            1
          ],
          "color": "orange",
          "role": "Active-LOW signal to DevKitC-1 GPIO 48 (internal INPUT_PULLUP)"
        },
        {
          "label": "GND (Term B)",
          "coord": [
            27,
            2
          ],
          "color": "sky",
          "role": "Connected to common button GND daisy-chain bus (W22 -> C13,R28)"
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
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 3V3 (C03,R05)",
      "toLabel": "ST7789_2.4_TFT VCC + BLK (C15,R03)",
      "points": [
        [
          3,
          5
        ],
        [
          3,
          3.6
        ],
        [
          15,
          3.6
        ],
        [
          15,
          3
        ]
      ],
      "notes": "3.3V logic power and full-brightness backlight (+0.1 uF ceramic decoupling cap to GND at display header)"
    },
    {
      "id": "W02",
      "net": "power",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 26AWG",
      "awg": 26,
      "stepInstalled": 4,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GND (C13,R05)",
      "toLabel": "ST7789_2.4_TFT GND (C14,R03)",
      "points": [
        [
          13,
          5
        ],
        [
          13.5,
          4.0
        ],
        [
          14,
          4.0
        ],
        [
          14,
          3
        ]
      ],
      "notes": "Run adjacent to or loosely twisted with W03 (TFT_SCK) to minimize 80 MHz SPI loop inductance"
    },
    {
      "id": "W03",
      "net": "display",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 28AWG",
      "awg": 28,
      "stepInstalled": 5,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO12 (C03,R18)",
      "toLabel": "ST7789_2.4_TFT SCL/SCK (C16,R03)",
      "points": [
        [
          3,
          18
        ],
        [
          14.639999999999999,
          18
        ],
        [
          14.639999999999999,
          4.0
        ],
        [
          16,
          4.0
        ],
        [
          16,
          3
        ]
      ],
      "notes": "Keep <= 6.0 cm; optional 22-47 Ohm series damping resistor at GPIO12 pin"
    },
    {
      "id": "W04",
      "net": "display",
      "side": "back",
      "color": "#38bdf8",
      "colorName": "Blue 28AWG",
      "awg": 28,
      "stepInstalled": 5,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO11 (C03,R17)",
      "toLabel": "ST7789_2.4_TFT SDA/MOSI (C17,R03)",
      "points": [
        [
          3,
          17
        ],
        [
          14.86,
          17
        ],
        [
          14.86,
          4.2
        ],
        [
          17,
          4.2
        ],
        [
          17,
          3
        ]
      ],
      "notes": "Shared FSPI MOSI bus; keep <= 6.0 cm"
    },
    {
      "id": "W05",
      "net": "display",
      "side": "back",
      "color": "#fb923c",
      "colorName": "Orange 28AWG",
      "awg": 28,
      "stepInstalled": 5,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO10 (C03,R16)",
      "toLabel": "ST7789_2.4_TFT CS (C20,R03)",
      "points": [
        [
          3,
          16
        ],
        [
          15.08,
          16
        ],
        [
          15.08,
          4.4
        ],
        [
          20,
          4.4
        ],
        [
          20,
          3
        ]
      ],
      "notes": "Add 10 kOhm pull-up resistor from GPIO10 to 3V3 so display stays deselected during reset"
    },
    {
      "id": "W06",
      "net": "display",
      "side": "back",
      "color": "#22c55e",
      "colorName": "Green 28AWG",
      "awg": 28,
      "stepInstalled": 5,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO8 (C03,R12)",
      "toLabel": "ST7789_2.4_TFT DC (C19,R03)",
      "points": [
        [
          3,
          12
        ],
        [
          14.2,
          12
        ],
        [
          14.2,
          3.6
        ],
        [
          19,
          3.6
        ],
        [
          19,
          3
        ]
      ],
      "notes": "Data/Command select line"
    },
    {
      "id": "W07",
      "net": "display",
      "side": "back",
      "color": "#f8fafc",
      "colorName": "White 28AWG",
      "awg": 28,
      "stepInstalled": 5,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO9 (C03,R15)",
      "toLabel": "ST7789_2.4_TFT RES/RST (C18,R03)",
      "points": [
        [
          3,
          15
        ],
        [
          14.42,
          15
        ],
        [
          14.42,
          3.8000000000000003
        ],
        [
          18,
          3.8000000000000003
        ],
        [
          18,
          3
        ]
      ],
      "notes": "Hardware panel reset line"
    },
    {
      "id": "W08",
      "net": "power",
      "side": "back",
      "color": "#ef4444",
      "colorName": "Red 26AWG",
      "awg": 26,
      "stepInstalled": 4,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 3V3 (C03,R05)",
      "toLabel": "MicroSD_Breakout VCC (3.3V) (C16,R06)",
      "points": [
        [
          3,
          5
        ],
        [
          15.15,
          5
        ],
        [
          15.15,
          6
        ],
        [
          16,
          6
        ]
      ],
      "notes": "Add 10 uF + 0.1 uF decoupling caps across VCC/GND at SD slot; verify MISO <= 3.3V per docs/wiring/02-sd-card.md"
    },
    {
      "id": "W09",
      "net": "power",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 26AWG",
      "awg": 26,
      "stepInstalled": 4,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GND (C13,R05)",
      "toLabel": "MicroSD_Breakout GND (C16,R07)",
      "points": [
        [
          13,
          5
        ],
        [
          14.4,
          5
        ],
        [
          14.4,
          7
        ],
        [
          16,
          7
        ]
      ],
      "notes": "Common ground reference for SD SPI"
    },
    {
      "id": "W10",
      "net": "microsd",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 28AWG",
      "awg": 28,
      "stepInstalled": 6,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO12 (C03,R18)",
      "toLabel": "MicroSD_Breakout CLK/SCK (C16,R08)",
      "points": [
        [
          3,
          18
        ],
        [
          14.65,
          18
        ],
        [
          14.65,
          8
        ],
        [
          16,
          8
        ]
      ],
      "notes": "Shared FSPI clock with ST7789 via SpiArbiter"
    },
    {
      "id": "W11",
      "net": "microsd",
      "side": "back",
      "color": "#38bdf8",
      "colorName": "Blue 28AWG",
      "awg": 28,
      "stepInstalled": 6,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO11 (C03,R17)",
      "toLabel": "MicroSD_Breakout MOSI/DI (C16,R09)",
      "points": [
        [
          3,
          17
        ],
        [
          14.9,
          17
        ],
        [
          14.9,
          9
        ],
        [
          16,
          9
        ]
      ],
      "notes": "Shared FSPI MOSI with ST7789 via SpiArbiter"
    },
    {
      "id": "W12",
      "net": "microsd",
      "side": "back",
      "color": "#c084fc",
      "colorName": "Purple 28AWG",
      "awg": 28,
      "stepInstalled": 6,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO15 (C13,R10)",
      "toLabel": "MicroSD_Breakout MISO/DO (C16,R10)",
      "points": [
        [
          13,
          10
        ],
        [
          16,
          10
        ]
      ],
      "notes": "CRITICAL: Measure idle voltage <= 3.30V before connecting to GPIO15"
    },
    {
      "id": "W13",
      "net": "microsd",
      "side": "back",
      "color": "#94a3b8",
      "colorName": "Grey 28AWG",
      "awg": 28,
      "stepInstalled": 6,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO13 (C03,R19)",
      "toLabel": "MicroSD_Breakout CS (C16,R11)",
      "points": [
        [
          3,
          19
        ],
        [
          14.4,
          19
        ],
        [
          14.4,
          11
        ],
        [
          16,
          11
        ]
      ],
      "notes": "Add 10 kOhm pull-up resistor from GPIO13 to 3V3 so SD card stays deselected during reset"
    },
    {
      "id": "W14",
      "net": "buttons",
      "side": "back",
      "color": "#22c55e",
      "colorName": "Green 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO4 (C03,R08)",
      "toLabel": "SW_UP Terminal A (C07,R31)",
      "points": [
        [
          3,
          8
        ],
        [
          2.15,
          8
        ],
        [
          2.15,
          31
        ],
        [
          7,
          31
        ]
      ],
      "notes": "Active-low INPUT_PULLUP; Terminal B connects to common button GND bus"
    },
    {
      "id": "W15",
      "net": "buttons",
      "side": "back",
      "color": "#22c55e",
      "colorName": "Green 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO5 (C03,R09)",
      "toLabel": "SW_DOWN Terminal A (C07,R40)",
      "points": [
        [
          3,
          9
        ],
        [
          2.4,
          9
        ],
        [
          2.4,
          40
        ],
        [
          7,
          40
        ]
      ],
      "notes": "Active-low INPUT_PULLUP; Terminal B connects to common button GND bus"
    },
    {
      "id": "W16",
      "net": "buttons",
      "side": "back",
      "color": "#22c55e",
      "colorName": "Green 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO6 (C03,R10)",
      "toLabel": "SW_LEFT Terminal A (C03,R35)",
      "points": [
        [
          3,
          10
        ],
        [
          3,
          35
        ]
      ],
      "notes": "Active-low INPUT_PULLUP; Terminal B connects to common button GND bus"
    },
    {
      "id": "W17",
      "net": "buttons",
      "side": "back",
      "color": "#22c55e",
      "colorName": "Green 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO7 (C03,R11)",
      "toLabel": "SW_RIGHT Terminal A (C12,R35)",
      "points": [
        [
          3,
          11
        ],
        [
          14.4,
          11
        ],
        [
          14.4,
          35
        ],
        [
          12,
          35
        ]
      ],
      "notes": "Active-low INPUT_PULLUP; Terminal B connects to common button GND bus"
    },
    {
      "id": "W18",
      "net": "buttons",
      "side": "back",
      "color": "#38bdf8",
      "colorName": "Blue 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO16 (C13,R11)",
      "toLabel": "SW_A Terminal A (C29,R35)",
      "points": [
        [
          13,
          11
        ],
        [
          15.1,
          11
        ],
        [
          15.1,
          35
        ],
        [
          29,
          35
        ]
      ],
      "notes": "Active-low INPUT_PULLUP; Terminal B connects to common button GND bus"
    },
    {
      "id": "W19",
      "net": "buttons",
      "side": "back",
      "color": "#38bdf8",
      "colorName": "Blue 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO17 (C13,R12)",
      "toLabel": "SW_B Terminal A (C25,R39)",
      "points": [
        [
          13,
          12
        ],
        [
          15.35,
          12
        ],
        [
          15.35,
          39
        ],
        [
          25,
          39
        ]
      ],
      "notes": "Active-low INPUT_PULLUP; Terminal B connects to common button GND bus"
    },
    {
      "id": "W20",
      "net": "buttons",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO18 (C13,R13)",
      "toLabel": "SW_START Terminal A (C19,R44)",
      "points": [
        [
          13,
          13
        ],
        [
          15.6,
          13
        ],
        [
          15.6,
          44
        ],
        [
          19,
          44
        ]
      ],
      "notes": "Active-low INPUT_PULLUP; Terminal B connects to common button GND bus"
    },
    {
      "id": "W21",
      "net": "buttons",
      "side": "back",
      "color": "#facc15",
      "colorName": "Yellow 30AWG",
      "awg": 30,
      "stepInstalled": 7,
      "optionalGroup": null,
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO21 (C13,R16)",
      "toLabel": "SW_SELECT Terminal A (C13,R44)",
      "points": [
        [
          13,
          16
        ],
        [
          13,
          44
        ]
      ],
      "notes": "Active-low INPUT_PULLUP; Terminal B connects to common button GND bus"
    },
    {
      "id": "W22",
      "net": "power",
      "side": "back",
      "color": "#111827",
      "colorName": "Black 28AWG",
      "awg": 28,
      "stepInstalled": 7,
      "optionalGroup": null,
      "fromLabel": "DevKit GND (C13,R28)",
      "toLabel": "All 8 Button GND Terminals (Daisy-Chain)",
      "points": [
        [
          13,
          28
        ],
        [
          12,
          36
        ],
        [
          7,
          32
        ],
        [
          3,
          36
        ],
        [
          7,
          41
        ],
        [
          13,
          45
        ],
        [
          19,
          45
        ],
        [
          25,
          40
        ],
        [
          29,
          36
        ]
      ],
      "notes": "Common ground return daisy-chained across all button Terminal B pins"
    },
    {
      "id": "W23",
      "net": "expansion",
      "side": "back",
      "color": "#fb923c",
      "colorName": "Orange 30AWG",
      "awg": 30,
      "stepInstalled": 10,
      "optionalGroup": "expansion",
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO14 (C03,R20)",
      "toLabel": "SW_X Terminal A (C25,R31)",
      "points": [
        [
          3,
          20
        ],
        [
          14.9,
          20
        ],
        [
          14.9,
          31
        ],
        [
          25,
          31
        ]
      ],
      "notes": "Configured in config.h (INPUT_PULLUP); not soldered on current 8-button board"
    },
    {
      "id": "W24",
      "net": "expansion",
      "side": "back",
      "color": "#fb923c",
      "colorName": "Orange 30AWG",
      "awg": 30,
      "stepInstalled": 10,
      "optionalGroup": "expansion",
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO42 (C13,R23)",
      "toLabel": "SW_Y Terminal A (C21,R35)",
      "points": [
        [
          13,
          23
        ],
        [
          15.35,
          23
        ],
        [
          15.35,
          35
        ],
        [
          21,
          35
        ]
      ],
      "notes": "Configured in config.h (GPIO_IN1_REG); not soldered on current 8-button board"
    },
    {
      "id": "W25",
      "net": "expansion",
      "side": "back",
      "color": "#f8fafc",
      "colorName": "White 30AWG",
      "awg": 30,
      "stepInstalled": 10,
      "optionalGroup": "expansion",
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO47 (C03,R24)",
      "toLabel": "SW_L Terminal A (C05,R01)",
      "points": [
        [
          3,
          24
        ],
        [
          2.4,
          24
        ],
        [
          2.4,
          1
        ],
        [
          5,
          1
        ]
      ],
      "notes": "Configured in config.h (GPIO_IN1_REG); top-edge right-angle switch"
    },
    {
      "id": "W26",
      "net": "expansion",
      "side": "back",
      "color": "#f8fafc",
      "colorName": "White 30AWG",
      "awg": 30,
      "stepInstalled": 10,
      "optionalGroup": "expansion",
      "splitAtPads": false,
      "fromLabel": "ESP32-S3-DevKitC-1 GPIO48 (C03,R25)",
      "toLabel": "SW_R Terminal A (C27,R01)",
      "points": [
        [
          3,
          25
        ],
        [
          14.65,
          25
        ],
        [
          14.65,
          1
        ],
        [
          27,
          1
        ]
      ],
      "notes": "Configured in config.h (GPIO_IN1_REG; shares WS2812 LED on DevKitC-1 v1.0); top-edge right-angle switch"
    }
  ],
  "bom": [
    {
      "qty": 1,
      "part": "ESP32-S3-DevKitC-1-N16R8",
      "spec": "16 MB QIO Flash / 8 MB OPI PSRAM",
      "notes": "Upper Y Rear (C03..C13, R04..R29)"
    },
    {
      "qty": 1,
      "part": "2.4\" ST7789VW SPI TFT",
      "spec": "320×240 · 3.3V · 8-pin header",
      "notes": "Front header C14..C20, R03"
    },
    {
      "qty": 1,
      "part": "MicroSD Breakout Module",
      "spec": "3.3V SPI · verify MISO <= 3.3V",
      "notes": "Upper Y Rear (C16..C25, R05..R21)"
    },
    {
      "qty": 1,
      "part": "31×46 Double-Sided Perfboard",
      "spec": "78.74×116.84×1.60 mm @ 2.54 mm",
      "notes": "4× M2 corner holes"
    },
    {
      "qty": 8,
      "part": "6×6×7 mm Tactile Switches",
      "spec": "Through-hole (+4 opt X/Y/L/R)",
      "notes": "8.14 mm ABXY gap (recommended)"
    },
    {
      "qty": 1,
      "part": "5V Boost Module (ADR-0006)",
      "spec": "PowerBoost 1000 Basic / TPS61022",
      "notes": "C18..C26, R22..R28"
    },
    {
      "qty": 1,
      "part": "2×AA NiMH Battery Holder",
      "spec": "58.0×32.0×16.5 mm",
      "notes": "Lower Y Bay (+0.09 cm Z clearance)"
    },
    {
      "qty": 2,
      "part": "10 kΩ Pull-Up Resistors",
      "spec": "1/4W",
      "notes": "TFT_CS (GPIO10) & SD_CS (GPIO13) to 3V3"
    },
    {
      "qty": 3,
      "part": "Decoupling Capacitors",
      "spec": "2× 0.1 µF ceramic + 1× 10 µF",
      "notes": "At TFT & MicroSD power headers"
    }
  ],
  "steps": [
    {
      "id": 1,
      "phase": "Phase 1 · Prep & Warm-Up",
      "title": "Step 1 — Perfboard Orientation & Optional Practice Ramp",
      "side": "front",
      "tools": "31×46 FR-4 perfboard (78.74×116.84 mm), multimeter, soldering iron, flux + wick",
      "instr": "<p>Inspect your <strong>31×46 double-sided perfboard</strong> (<code>78.74 × 116.84 × 1.60 mm</code>, <code>2.54 mm</code> pitch). Verify the four <strong>M2 corner mounting holes</strong> at <code>C02,R02</code>, <code>C30,R02</code>, <code>C02,R45</code>, and <code>C30,R45</code> stay clear of all components.</p><p>Confirm the critical <strong>Rear XY Split rule</strong>: DevKitC-1, MicroSD, and Boost sit in the <strong>Upper Y Zone</strong> (<code>R04..R29</code>) while the <code>2×AA</code> battery holder sits in the <strong>Lower Y Zone</strong> (<code>y = 8.10..11.30 cm</code>) behind the flat button solder pins.</p>",
      "optionalPractice": {
        "title": "20-Minute Soldering Confidence Ramp (Recommended First-Timer Warm-Up)",
        "bodyHtml": "<p>Spend 20 minutes on a spare scrap perfboard before touching your main 31×46 board: solder 5–10 spare resistors and 5 short 28–30 AWG hookup wires, then <strong>intentionally make a solder bridge</strong> between two 2.54 mm pads and clean it off with flux + desoldering wick.</p><p>Proving you can erase a bridge in 5 seconds removes the stress before soldering your ESP32-S3 headers.</p>"
      },
      "polarityBadge": {
        "label": "NON-POLARIZED · MECHANICAL CHECK",
        "tone": "emerald"
      },
      "expect": "Clean 31×46 board with 4 corner M2 mounting holes marked and orientation verified.",
      "tip": "Always keep the four M2 corner standoffs completely free of wires so the shell screws close cleanly.",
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
        "Verified all 4 corner M2 holes (C02/C30, R02/R45) are clear."
      ]
    },
    {
      "id": 2,
      "phase": "Phase 1 · Hard Stops",
      "title": "Step 2 — Verify ESP32-S3 Forbidden Pins Before Soldering",
      "side": "back",
      "tools": "Fine-tip marker or Kapton tape to mask forbidden pins",
      "instr": "<p>Before seating the <strong>ESP32-S3-DevKitC-1-N16R8</strong>, verify all <strong>Hardware Hard Stops</strong> from <code>AGENTS.md</code>:</p><p>• <strong>NEVER solder to Strapping pins:</strong> <code>GPIO 0, 3, 45, 46</code>.<br>• <strong>NEVER solder to SPI Flash / Octal PSRAM pins:</strong> <code>GPIO 26–37</code>.<br>• Leave <code>FEATURE_BATTERY_MONITOR=0</code> (GPIO 1) and <code>FEATURE_AUDIO=0</code> (GPIO 38–40) disabled until Stage 2 hardware is added.</p>",
      "polarityBadge": {
        "label": "HARD STOP · FORBIDDEN PINS MASKED",
        "tone": "red"
      },
      "expect": "Red hazard pins identified on DevKitC-1 J1/J3 headers so zero accidental wires land on them.",
      "tip": "Toggle 'Forbidden Pins' in 3D World Mode to see glowing red beacons directly on the hazardous DevKitC-1 pins.",
      "camera3d": "devkit",
      "holes": [
        {
          "coord": [
            3,
            13
          ],
          "label": "NO GPIO3",
          "color": "red"
        },
        {
          "coord": [
            3,
            14
          ],
          "label": "NO GPIO46",
          "color": "red"
        },
        {
          "coord": [
            13,
            15
          ],
          "label": "NO PSRAM37",
          "color": "red"
        },
        {
          "coord": [
            13,
            19
          ],
          "label": "NO BOOT0",
          "color": "red"
        },
        {
          "coord": [
            13,
            20
          ],
          "label": "NO GPIO45",
          "color": "red"
        }
      ],
      "checkItems": [
        "Marked/noted forbidden pins (GPIO 0, 3, 26–37, 45, 46).",
        "Verified Arduino/sketch profile is FlashMode=qio, FlashSize=16M, PSRAM=opi (never FlashMode=opi)."
      ]
    },
    {
      "id": 3,
      "phase": "Phase 2 · Core MCU",
      "title": "Step 3 — Mount ESP32-S3-DevKitC-1 (Back Upper Y Zone)",
      "side": "back",
      "tools": "ESP32-S3-DevKitC-1-N16R8, low-profile 2×22 female headers (or direct solder)",
      "instr": "<p>Seat the <strong>ESP32-S3-DevKitC-1</strong> vertically on the <strong>BACK</strong> across columns <code>C03..C13</code>, rows <code>R04..R29</code> with the <strong>dual USB-C ports pointing DOWN</strong> (toward <code>R29</code>) and the WROOM-1 antenna at the top (<code>R04</code>).</p><p>Tack two opposite corner pins first, check vertical alignment, then solder the active pins.</p>",
      "polarityBadge": {
        "label": "USB-C DOWN · ANTENNA TOP",
        "tone": "amber"
      },
      "expect": "DevKitC-1 seated straight in C03..C13, R04..R29 with >= 0.39 cm Z clearance inside the 3.20 cm shell.",
      "tip": "Using low-profile headers or direct solder keeps total Z-depth <= 1.35 cm (leaving 0.39 cm margin inside the 1.74 cm rear cavity).",
      "camera3d": "devkit",
      "holes": [
        {
          "coord": [
            3,
            5
          ],
          "label": "3V3",
          "color": "red"
        },
        {
          "coord": [
            13,
            5
          ],
          "label": "GND",
          "color": "sky"
        },
        {
          "coord": [
            3,
            18
          ],
          "label": "SCK12",
          "color": "yellow"
        },
        {
          "coord": [
            13,
            28
          ],
          "label": "GND",
          "color": "sky"
        }
      ],
      "checkItems": [
        "DevKitC-1 spans C03..C13, R04..R29 with USB-C facing down.",
        "No accidental bridges between adjacent 2.54 mm header pins."
      ]
    },
    {
      "id": 4,
      "phase": "Phase 3 · Power Bus",
      "title": "Step 4 — Wire 3.3V & GND Power Buses (W01, W02, W08, W09)",
      "side": "back",
      "wireNet": "power",
      "tools": "26 AWG Red & Black wire, 0.1 µF & 10 µF decoupling caps, multimeter",
      "instr": "<p>Route the <strong>26 AWG power rails</strong> from DevKitC-1 <code>3V3 (C03,R05)</code> and <code>GND (C13,R05)</code> to both the ST7789 display header (<code>C15,R03</code> / <code>C14,R03</code>) and MicroSD breakout (<code>C16,R06</code> / <code>C16,R07</code>).</p><p>Add a <code>0.1 µF</code> ceramic cap at the display header and <code>10 µF + 0.1 µF</code> across VCC/GND at the MicroSD slot.</p>",
      "polarityBadge": {
        "label": "3.3V LOGIC ONLY · CHECK SHORTS",
        "tone": "red"
      },
      "expect": "Clean 26 AWG Red/Black power rails with > 1 kΩ resistance between 3V3 and GND (zero dead shorts).",
      "tip": "ALWAYS run a multimeter continuity test between 3V3, 5V, and GND BEFORE plugging in USB-C!",
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            3,
            5
          ],
          "label": "MCU 3V3",
          "color": "red"
        },
        {
          "coord": [
            13,
            5
          ],
          "label": "MCU GND",
          "color": "sky"
        },
        {
          "coord": [
            15,
            3
          ],
          "label": "TFT VCC",
          "color": "red"
        },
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
            16,
            6
          ],
          "label": "SD VCC",
          "color": "red"
        },
        {
          "coord": [
            16,
            7
          ],
          "label": "SD GND",
          "color": "sky"
        }
      ],
      "checkItems": [
        "Soldered W01, W02 (Display 3V3/GND) and W08, W09 (MicroSD 3V3/GND).",
        "Multimeter confirms NO continuity beep between 3V3 and GND."
      ]
    },
    {
      "id": 5,
      "phase": "Phase 3 · Display SPI",
      "title": "Step 5 — Mount & Wire 2.4\" ST7789 TFT (W03–W07 · 80 MHz FSPI)",
      "side": "back",
      "wireNet": "display",
      "tools": "2.4\" ST7789 module, 28 AWG hookup wire, 10 kΩ pull-up resistor",
      "instr": "<p>Solder the <strong>ST7789 8-pin header</strong> on the Front face along Row <code>R03</code> (<code>C14..C20</code>), then route 5 short <strong>28 AWG</strong> wires (keep <code><= 6.0 cm</code> for clean 80 MHz SPI edges):</p><p>• <code>W03</code> SCK: <code>GPIO12 (C03,R18) → C16,R03</code> (Yellow)<br>• <code>W04</code> MOSI: <code>GPIO11 (C03,R17) → C17,R03</code> (Blue)<br>• <code>W05</code> CS: <code>GPIO10 (C03,R16) → C20,R03</code> (Orange + <code>10 kΩ</code> pull-up to 3V3)<br>• <code>W06</code> DC: <code>GPIO8 (C03,R12) → C19,R03</code> (Green)<br>• <code>W07</code> RST: <code>GPIO9 (C03,R15) → C18,R03</code> (White)</p>",
      "polarityBadge": {
        "label": "KEEP <= 6.0 cm · 80 MHz FSPI",
        "tone": "amber"
      },
      "expect": "ST7789 panel aligned cleanly in upper front bezel window with 5 short, neat FSPI leads.",
      "tip": "Route W02 (GND_DISPLAY) close to W03 (TFT_SCK) to minimize high-speed SPI loop inductance.",
      "camera3d": "wires",
      "holes": [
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
        }
      ],
      "checkItems": [
        "Soldered W03–W07 matching exact GPIO12/11/10/8/9 pinout.",
        "Added 10 kΩ pull-up from TFT_CS (GPIO10) to 3V3."
      ]
    },
    {
      "id": 6,
      "phase": "Phase 3 · Shared SD SPI",
      "title": "Step 6 — Mount & Wire MicroSD Breakout (W10–W13 · Shared FSPI)",
      "side": "back",
      "wireNet": "microsd",
      "tools": "3.3V MicroSD breakout, 28 AWG wire, 10 kΩ pull-up, multimeter",
      "instr": "<p>Mount the <strong>MicroSD Breakout</strong> in Back Upper Y Zone (<code>C16..C25, R05..R21</code>) with its 6-pin header at <code>C16,R06..R11</code>.</p><p>Share <code>SCK (GPIO12)</code> and <code>MOSI (GPIO11)</code> with the display (serialized in firmware via <code>SpiArbiter::ScopedLock</code>), then wire <code>W12</code> MISO (<code>GPIO15 C13,R10 → C16,R10</code>) and <code>W13</code> CS (<code>GPIO13 C03,R19 → C16,R11</code> + <code>10 kΩ</code> pull-up to 3V3).</p>",
      "polarityBadge": {
        "label": "CRITICAL: VERIFY MISO <= 3.30V!",
        "tone": "red"
      },
      "expect": "MicroSD breakout clears DevKitC-1 cleanly with MISO verified <= 3.30 V before connecting GPIO15.",
      "tip": "Some 5V MicroSD modules pull MISO above 3.3V — ALWAYS power the SD module on 3.3V and measure idle MISO <= 3.30 V with your multimeter first!",
      "camera3d": "wires",
      "holes": [
        {
          "coord": [
            16,
            8
          ],
          "label": "SD_SCK",
          "color": "yellow"
        },
        {
          "coord": [
            16,
            9
          ],
          "label": "SD_MOSI",
          "color": "sky"
        },
        {
          "coord": [
            16,
            10
          ],
          "label": "SD_MISO",
          "color": "purple"
        },
        {
          "coord": [
            16,
            11
          ],
          "label": "SD_CS",
          "color": "slate"
        }
      ],
      "checkItems": [
        "Verified idle SD MISO voltage is <= 3.30 V before soldering W12 to GPIO15.",
        "Soldered W10–W13 and added 10 kΩ pull-up on SD_CS (GPIO13)."
      ]
    },
    {
      "id": 7,
      "phase": "Phase 4 · Front Controls",
      "title": "Step 7 — Solder 8 Active Tactile Switches & Common GND Bus (W14–W22)",
      "side": "front",
      "wireNet": "buttons",
      "tools": "8× 6×6×7 mm tactile switches, 30 AWG wire (W14–W21), 28 AWG Black wire (W22)",
      "instr": "<p>Mount the <strong>8 active tactile switches</strong> on the Front Lower Y zone at their grid-snapped holes: <strong>D-Pad</strong> (<code>UP C07,R31</code>, <code>DOWN C07,R40</code>, <code>LEFT C03,R35</code>, <code>RIGHT C12,R35</code>), <strong>Action</strong> (<code>A C29,R35</code>, <code>B C25,R39</code>), and <strong>System</strong> (<code>SELECT C13,R44</code>, <code>START C19,R44</code>).</p><p>Flip to Back, wire <code>W14–W21</code> from Terminal A to DevKitC-1 GPIOs (<code>4,5,6,7,16,17,18,21</code>), and daisy-chain <code>W22</code> across every switch's Terminal B to <code>GND (C13,R28)</code>.</p>",
      "polarityBadge": {
        "label": "ACTIVE-LOW · INTERNAL PULLUP",
        "tone": "emerald"
      },
      "expect": "All 8 switches sit flush on Front; Back solder pins trimmed flat (<= 2 mm) to clear the 2×AA bay.",
      "tip": "Trim the Back switch legs completely flat after soldering — the 2×AA battery holder sits directly behind this Lower Y region!",
      "camera3d": "front",
      "holes": [
        {
          "coord": [
            7,
            31
          ],
          "label": "UP",
          "color": "emerald"
        },
        {
          "coord": [
            7,
            40
          ],
          "label": "DOWN",
          "color": "emerald"
        },
        {
          "coord": [
            3,
            35
          ],
          "label": "LEFT",
          "color": "emerald"
        },
        {
          "coord": [
            12,
            35
          ],
          "label": "RIGHT",
          "color": "emerald"
        },
        {
          "coord": [
            29,
            35
          ],
          "label": "A",
          "color": "sky"
        },
        {
          "coord": [
            25,
            39
          ],
          "label": "B",
          "color": "sky"
        },
        {
          "coord": [
            13,
            44
          ],
          "label": "SEL",
          "color": "yellow"
        },
        {
          "coord": [
            19,
            44
          ],
          "label": "STR",
          "color": "yellow"
        }
      ],
      "checkItems": [
        "All 8 tactile switches soldered squarely at their exact snapped holes.",
        "W14–W21 signals + W22 common GND bus verified with beep test (beeps only when pressed)."
      ]
    },
    {
      "id": 8,
      "phase": "Phase 5 · Portable Power",
      "title": "Step 8 — Reserve / Fit 5V Boost Module Slot (ADR-0006)",
      "side": "back",
      "tools": "Adafruit PowerBoost 1000 Basic (#2030) or TI TPS61022",
      "instr": "<p>If building portable battery power, fit the <strong>5V step-up boost converter</strong> in the Upper Y lower-right slot (<code>C18..C26, R22..R28</code>, <code>1.24 cm</code> spare Z clearance).</p><p><strong>ADR-0006 Revision:</strong> Use <code>Adafruit PowerBoost 1000 Basic (#2030)</code> or <code>TI TPS61022</code> for <code>2×AA NiMH</code> (starts cleanly down to <code>2.0 V</code>). Do NOT use the withdrawn <code>Pololu S7V7F5</code> or <code>U3V40F5</code> on 2×AA.</p>",
      "polarityBadge": {
        "label": "2×AA -> 5V REGULATED (ADR-0006)",
        "tone": "amber"
      },
      "expect": "Boost module clears both MicroSD (above) and the Lower Y battery bay (below).",
      "tip": "For Stage 1 USB-C bench bring-up, you can leave this slot empty and power the handheld directly via DevKitC-1 USB-C.",
      "camera3d": "back",
      "holes": [],
      "checkItems": [
        "Confirmed boost slot C18..C26, R22..R28 stays clear of MicroSD and Lower Y battery bay."
      ]
    },
    {
      "id": 9,
      "phase": "Phase 5 · Z-Stackup",
      "title": "Step 9 — Verify 2×AA Lower Y Bay & 3.20 cm Z-Stackup Clearance",
      "side": "back",
      "tools": "Calipers, 2×AA NiMH battery holder (58×32×16.5 mm)",
      "instr": "<p>Place the <strong>2×AA NiMH battery holder</strong> strictly inside the <strong>Lower Y Zone</strong> (<code>y = 8.10..11.30 cm</code>) behind the flat-trimmed D-pad/ABXY pins. Total stack thickness = <code>0.20 + 0.70 + 0.16 + 0.20 + 1.65 + 0.20 = 3.11 cm</code> (<code>+0.09 cm</code> spare Z clearance in the <code>3.20 cm</code> shell!).</p><p>Switch to the <strong>3×AA Clash Test</strong> variant in the header or sidebar to see why <code>3×AA</code> collides with DevKitC-1 by <code>0.277 cm</code> in Y and <code>1.26 cm</code> in Z.</p>",
      "polarityBadge": {
        "label": "Z-STACK CHECK · +0.9 mm CLEAR",
        "tone": "emerald"
      },
      "expect": "Zero mechanical overlap between DevKitC-1 (Upper Y) and 2×AA holder (Lower Y).",
      "tip": "Use the Explode slider in 3D World Mode to inspect every layer of the 6-layer Z-stackup.",
      "camera3d": "iso",
      "holes": [],
      "checkItems": [
        "Confirmed 2×AA holder stays below y = 7.80 cm (zero overlap with DevKitC-1).",
        "Verified enclosure closes cleanly to 3.20 cm without pinching wires."
      ]
    },
    {
      "id": 10,
      "phase": "Phase 6 · Bring-Up",
      "title": "Step 10 — Flash bringup.ino & Optional Expansion (X/Y/L/R)",
      "side": "front",
      "tools": "USB-C data cable, firmware/bringup/bringup.ino",
      "instr": "<p>Before flashing the full emulator suite, run the standalone <code>firmware/bringup/bringup.ino</code> sketch over USB-C to verify: <strong>8 MB OPI PSRAM</strong>, <strong>40 MHz ST7789 color bars</strong>, <strong>MicroSD mount</strong>, and all <strong>8 soldered buttons</strong>.</p><p>Later, you can optionally populate the 4 expansion switches (<code>X=GPIO14</code>, <code>Y=GPIO42</code>, <code>L=GPIO47</code>, <code>R=GPIO48</code>) — toggle <strong>Expansion (X/Y/L/R)</strong> in the sidebar or 3D toolbar to inspect <code>W23–W26</code>.</p>",
      "polarityBadge": {
        "label": "FIRST POWER-ON · BRINGUP SKETCH",
        "tone": "cyan"
      },
      "expect": "ST7789 shows crisp test bars, PSRAM reports 8 MB, SD mounts cleanly, and all 8 buttons register presses.",
      "tip": "Log your real physical voltages and pass/fail checks in docs/hardware_measurements.md to promote evidence from NOT_TESTED to HARDWARE_TESTED!",
      "camera3d": "iso",
      "holes": [
        {
          "coord": [
            25,
            31
          ],
          "label": "OPT X",
          "color": "orange"
        },
        {
          "coord": [
            21,
            35
          ],
          "label": "OPT Y",
          "color": "orange"
        },
        {
          "coord": [
            5,
            1
          ],
          "label": "OPT L",
          "color": "orange"
        },
        {
          "coord": [
            27,
            1
          ],
          "label": "OPT R",
          "color": "orange"
        }
      ],
      "checkItems": [
        "bringup.ino confirms 8 MB OPI PSRAM and ST7789 color bars.",
        "MicroSD initializes cleanly alongside ST7789 via SpiArbiter.",
        "All 8 soldered buttons register cleanly with zero ghost presses."
      ]
    }
  ]
});
})(window.HWLab);
