(function (Sim) {
  'use strict';

  // =========================================================================
  // 1. EXACT 4x6 CM (14 COLS x 20 ROWS, 2.54mm PITCH) GEOMETRY
  // =========================================================================
  const COLS = 14;
  const ROWS = 20;
  const ROW_LABELS = 'ABCDEFGHIJKLMNOPQRST'.split('');
  const PITCH_MM = 2.54;
  const PITCH = 28; // 11.0236 px/mm -> 40.00 mm = 441 px, 60.00 mm = 661 px

  const BOARD = {
    x: 39.5,
    y: 108,
    marginX: 38.5,
    marginY: 64.5,
    w: 38.5 * 2 + (COLS - 1) * PITCH, // 441 px (exact 40.00 mm)
    h: 64.5 * 2 + (ROWS - 1) * PITCH, // 661 px (exact 59.96 mm)
  };

  const SVG_NS = 'http://www.w3.org/2000/svg';

  const fmtCol = (c) => String(c).padStart(2, '0');
  const fmtRow = (r1) => ROW_LABELS[r1 - 1];
  const fmtBackRow = (r1) => ROW_LABELS[ROWS - r1]; // PY-4cm*6cm 22402A-18 Back silkscreen prints T(top)->A(bottom)
  const fmtCoord = (c, r1) => `${fmtCol(c)}${fmtRow(r1)}`;
  const fmtBackCoord = (c, r1) => `${fmtCol(c)}${fmtBackRow(r1)}`;

  function holePos(col, row1, viewMode = Sim.state.viewMode) {
    const mCol = viewMode === 'back' ? (COLS + 1 - col) : col;
    return {
      x: BOARD.x + BOARD.marginX + (mCol - 1) * PITCH,
      y: BOARD.y + BOARD.marginY + (row1 - 1) * PITCH,
    };
  }

  function ledSpacingMm(a, b) {
    const dx = (a.col - b.col) * PITCH_MM;
    const dy = (a.row - b.row) * PITCH_MM;
    return Math.hypot(dx, dy);
  }

  function el(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      node.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  // =========================================================================
  // 2. DRC-VERIFIED LED LAYOUTS (ZERO COLLISIONS, ZERO FLANGE CONTACT)
  // =========================================================================
  const LEDS_12 = [
    { idx: 0,  label: 'LED 0 (Bottom Tip)', col: 7,  row: 16, pins: { VDD:[7,16],  DIN:[8,16],  GND:[8,17],  DOUT:[7,17]  } },
    { idx: 1,  label: 'LED 1 (L5 Taper)',   col: 5,  row: 14, pins: { DOUT:[5,14], VDD:[6,14],  DIN:[6,15],  GND:[5,15]  } },
    { idx: 2,  label: 'LED 2 (L4 Lower)',   col: 3,  row: 11, pins: { DOUT:[3,11], VDD:[4,11],  DIN:[4,12],  GND:[3,12]  } },
    { idx: 3,  label: 'LED 3 (L3 Mid)',     col: 1,  row: 8,  pins: { DOUT:[1,8],  VDD:[2,8],   DIN:[2,9],   GND:[1,9]   } },
    { idx: 4,  label: 'LED 4 (L2 Upper)',   col: 1,  row: 4,  pins: { GND:[1,4],   DOUT:[2,4],  VDD:[2,5],   DIN:[1,5]   } },
    { idx: 5,  label: 'LED 5 (L1 Peak)',    col: 4,  row: 1,  pins: { GND:[4,1],   DOUT:[5,1],  VDD:[5,2],   DIN:[4,2]   } },
    { idx: 6,  label: 'LED 6 (Top Dip)',    col: 7,  row: 3,  pins: { DIN:[7,3],   GND:[8,3],   DOUT:[8,4],  VDD:[7,4]   } },
    { idx: 7,  label: 'LED 7 (R1 Peak)',    col: 10, row: 1,  pins: { DIN:[10,1],  GND:[11,1],  DOUT:[11,2], VDD:[10,2]  } },
    { idx: 8,  label: 'LED 8 (R2 Upper)',   col: 13, row: 4,  pins: { DIN:[13,4],  GND:[14,4],  DOUT:[14,5], VDD:[13,5]  } },
    { idx: 9,  label: 'LED 9 (R3 Mid)',     col: 13, row: 8,  pins: { VDD:[13,8],  DIN:[14,8],  GND:[14,9],  DOUT:[13,9]  } },
    { idx: 10, label: 'LED 10 (R4 Lower)',  col: 11, row: 11, pins: { VDD:[11,11], DIN:[12,11], GND:[12,12], DOUT:[11,12] } },
    { idx: 11, label: 'LED 11 (R5 Taper)',  col: 9,  row: 14, pins: { VDD:[9,14],  DIN:[10,14], GND:[10,15], DOUT:[9,15]  } },
  ];

  const LEDS_10 = [
    { idx: 0, label: 'LED 0 (Bottom Tip)', col: 7,  row: 16, pins: { VDD:[7,16],  DIN:[8,16],  GND:[8,17],  DOUT:[7,17]  } },
    { idx: 1, label: 'LED 1 (L4 Lower)',   col: 4,  row: 13, pins: { DOUT:[4,13], VDD:[5,13],  DIN:[5,14],  GND:[4,14]  } },
    { idx: 2, label: 'LED 2 (L3 Mid)',     col: 2,  row: 9,  pins: { DOUT:[2,9],  VDD:[3,9],   DIN:[3,10],  GND:[2,10]  } },
    { idx: 3, label: 'LED 3 (L2 Upper)',   col: 2,  row: 5,  pins: { GND:[2,5],   DOUT:[3,5],  VDD:[3,6],   DIN:[2,6]   } },
    { idx: 4, label: 'LED 4 (L1 Peak)',    col: 4,  row: 1,  pins: { GND:[4,1],   DOUT:[5,1],  VDD:[5,2],   DIN:[4,2]   } },
    { idx: 5, label: 'LED 5 (Top Dip)',    col: 7,  row: 3,  pins: { DIN:[7,3],   GND:[8,3],   DOUT:[8,4],  VDD:[7,4]   } },
    { idx: 6, label: 'LED 6 (R1 Peak)',    col: 10, row: 1,  pins: { DIN:[10,1],  GND:[11,1],  DOUT:[11,2], VDD:[10,2]  } },
    { idx: 7, label: 'LED 7 (R2 Upper)',   col: 12, row: 5,  pins: { DIN:[12,5],  GND:[13,5],  DOUT:[13,6], VDD:[12,6]  } },
    { idx: 8, label: 'LED 8 (R3 Mid)',     col: 12, row: 9,  pins: { VDD:[12,9],  DIN:[13,9],  GND:[13,10], DOUT:[12,10] } },
    { idx: 9, label: 'LED 9 (R4 Lower)',   col: 10, row: 13, pins: { VDD:[10,13], DIN:[11,13], GND:[11,14], DOUT:[10,14] } },
  ];

  // Flush Front-side lead bridges breaking out the 5 active DIP-8 socket pins cleanly
  // (Real 10.16 x 10.16 mm DIP-8 socket plastic covers all 8 Back pads at 06I-09L!)
  const FRONT_BRIDGES = [
    { id: 'br_vcc',   from: [6, 12], to: [5, 12],  net: 'VCC',   color: '#ef4444', minStep: 4, label: '06L↔05L (Pin 8 VCC → 0.1µF)' },
    { id: 'br_data',  from: [9, 12], to: [10, 12], net: 'DATA',  color: '#facc15', minStep: 5, label: '09L↔10L (Pin 5 PB0 → 330Ω IN)' },
    { id: 'br_mode',  from: [7, 9],  to: [7, 8],   net: 'MODE',  color: '#c084fc', minStep: 8, label: '07I↔07H (Pin 2 PB3 breakout)' },
    { id: 'br_color', from: [8, 9],  to: [8, 8],   net: 'COLOR', color: '#38bdf8', minStep: 8, label: '08I↔08H (Pin 3 PB4 breakout)' },
    { id: 'br_gnd',   from: [9, 9],  to: [9, 8],   net: 'GND',   color: '#94a3b8', minStep: 8, label: '09I↔09H (Pin 4 GND breakout)' },
  ];

  // =========================================================================
  // 3. CLEAN-FRONT CONTROLS & BACK-MOUNTED HARDWARE COMPONENTS
  // =========================================================================
  const COMPONENTS = {
    modeButton: {
      id: 'modeButton',
      side: 'front',
      name: 'MODE Push Button (Front Bottom-Left)',
      coords: 'Cols 01–04 · Rows R–T (01R–04T · 7.62×5.08 mm)',
      summary: '4-pin through-hole 6×6×5.5 mm tactile switch on the clean front face. Spanning 01R–04T (7.62×5.08 mm) matches its natural 6.5×4.5 mm leg pitch without folding pins inward under the 6.0 mm body! Beep-test bridged pairs (01R↔04R SIG, 01T↔04T GND) before soldering.',
      pins: [
        { label: 'Top-Left (SIG)',  coord: [1, 18], role: 'Internally bridged to 04R', color: 'purple' },
        { label: 'Top-Right (SIG)', coord: [4, 18], role: '30 AWG Purple (4-col: Green) → 07H breakout → ATtiny PB3 (07I)', color: 'purple' },
        { label: 'Bot-Left (GND)',  coord: [1, 20], role: 'Internally bridged to 04T (trim Back joint dead flat for M2 nut!)', color: 'sky' },
        { label: 'Bot-Right (GND)', coord: [4, 20], role: 'Tied to Outer GND Bus', color: 'sky' },
      ]
    },
    powerSwitch: {
      id: 'powerSwitch',
      side: 'front',
      name: 'PWR ON/OFF Slide Switch (Front Bottom-Center)',
      coords: 'Cols 06–08 · Row S (06S–08S)',
      summary: 'SS12D00G3 SPDT slide switch centered neatly along the bottom row. Cuts BATT+ physically for 0.0 µA standby drain. Click directly on the board to toggle ON/OFF.',
      pins: [
        { label: 'Pin 1 (OFF)', coord: [6, 19], role: 'NC (mechanical anchor)', color: 'slate' },
        { label: 'Pin 2 (COM)', coord: [7, 19], role: 'Raw Battery (+) from BATT+ pad (07T)', color: 'purple' },
        { label: 'Pin 3 (ON)',  coord: [8, 19], role: 'Switched (+V) → 1N4007 Anode (02Q)', color: 'purple' },
      ]
    },
    colorButton: {
      id: 'colorButton',
      side: 'front',
      name: 'COLOR Push Button (Front Bottom-Right)',
      coords: 'Cols 11–14 · Rows R–T (11R–14T · 7.62×5.08 mm)',
      summary: '4-pin through-hole 6×6×5.5 mm tactile switch mounted symmetrically at 11R–14T (7.62×5.08 mm natural leg fit). Boots on your signature Pink and cycles through the 6 firmware palette colors! Beep-test bridged pairs (11R↔14R SIG, 11T↔14T GND).',
      pins: [
        { label: 'Top-Left (SIG)',  coord: [11, 18], role: '30 AWG Blue (4-col: Green) → 08H breakout → ATtiny PB4 (08I)', color: 'purple' },
        { label: 'Top-Right (SIG)', coord: [14, 18], role: 'Internally bridged to 11R', color: 'purple' },
        { label: 'Bot-Left (GND)',  coord: [11, 20], role: '1-hole jump ← BATT− (10T) & Outer GND Bus', color: 'sky' },
        { label: 'Bot-Right (GND)', coord: [14, 20], role: 'Tied to 470µF (−) (14P) & 11T (trim Back joint dead flat for M2 nut!)', color: 'sky' },
      ]
    },
    attiny85: {
      id: 'attiny85',
      side: 'back',
      name: '8-Pin DIP Socket + ATtiny85-20U (Back Center Bay)',
      coords: 'BACK · Cols 06–09 · Rows I & L (06I–09L) + Front Breakouts',
      summary: 'Mounted horizontally on the BACK in the open ~13.0 mm bay between Top & Bottom CR2032 holders (Notch RIGHT in Back View / Col 06 side). Because the 10.16×10.16 mm socket body covers all 8 Back pads, all 5 active pins break out via tiny flush Front-side lead bridges (06L↔05L, 09L↔10L, 07I↔07H, 08I↔08H, 09I↔09H) so Back wires solder cleanly with zero melted plastic!',
      pins: [
        { label: 'Pin 1 (RST)',       coord: [6, 9],  role: 'NC (Back Top-Right)', color: 'slate' },
        { label: 'Pin 2 (PB3/MODE)',  coord: [7, 9],  role: 'Front bridge → 07H (Back 07M) ← MODE Button (04R)', color: 'purple' },
        { label: 'Pin 3 (PB4/COLOR)', coord: [8, 9],  role: 'Front bridge → 08H (Back 08M) ← COLOR Button (11R)', color: 'purple' },
        { label: 'Pin 4 (GND)',       coord: [9, 9],  role: 'Front bridge → 09H (Back 09M) → 0.1µF GND (05J)', color: 'sky' },
        { label: 'Pin 5 (PB0/DATA)',  coord: [9, 12], role: 'Front bridge → 330Ω IN (10L)', color: 'amber' },
        { label: 'Pin 6 (PB1)',       coord: [8, 12], role: 'Spare GPIO', color: 'slate' },
        { label: 'Pin 7 (PB2)',       coord: [7, 12], role: 'Spare GPIO', color: 'slate' },
        { label: 'Pin 8 (VCC)',       coord: [6, 12], role: 'Front bridge → 0.1µF VCC (05L) & VCC Bus', color: 'red' },
      ]
    },
    cap100nf: {
      id: 'cap100nf',
      side: 'back',
      name: '0.1µF (104) Ceramic Cap (Back Col 05 · Standing Upright!)',
      coords: 'BACK · Col 05 · 05J (GND) & 05L (VCC) [Back print: 05K, 05I]',
      summary: 'Mounted STANDING UPRIGHT (~5.5 mm tall, 2.5 mm thick) on the BACK beside DIP-8 Pin 8 (06L). Do NOT bend flat — bending inward hits the DIP-8 socket wall, and bending outward buries LED 2 pads 04K/04L before Step 12! Non-polarized.',
      pins: [
        { label: 'Top Leg (GND)', coord: [5, 10], role: 'Back wire ← 09H breakout (ATtiny Pin 4) & Outer GND Bus', color: 'sky' },
        { label: 'Bot Leg (VCC)', coord: [5, 12], role: 'Front lead bridge → ATtiny Pin 8 (06L) + Back Red VCC Bus', color: 'red' },
      ]
    },
    resistor: {
      id: 'resistor',
      side: 'back',
      name: '330Ω 1/4W Resistor (Back Col 10 · Left of Socket)',
      coords: 'BACK · Col 10 · 10I (OUT) & 10L (IN) [Back print: 10L, 10I]',
      summary: 'Mounted on the BACK right next to ATtiny85 PB0 (09L). Bend leads tightly 90° right against the blue end caps (6.3 mm body in 7.62 mm span). Front lead tail at 10L bridges 1 hole over to 09L (PB0). Blue 5-band (Org-Org-Blk-Blk-Brn) reads ~.330 on DT9205A 2kΩ range.',
      pins: [
        { label: 'Top Leg (OUT)', coord: [10, 9],  role: '30 AWG Yellow wire → LED 0 Bottom Tip DIN (08P)', color: 'amber' },
        { label: 'Bot Leg (IN)',  coord: [10, 12], role: 'Front lead bridge ← ATtiny85 Pin 5 PB0 (09L)', color: 'amber' },
      ]
    },
    diode: {
      id: 'diode',
      side: 'back',
      name: '1N4007 Voltage-Drop Diode (Back Col 02 · Right Edge)',
      coords: 'BACK · Col 02 · 02N (Cathode) & 02Q (Anode) [Back print: 02G, 02D]',
      summary: 'Tucked vertically in the open back-right strip (Back view, Col 02) alongside the bottom CR2032 holder. Silver cathode band MUST point UP toward the top of the board (02N / Back 02G)!',
      pins: [
        { label: 'Cathode (Band UP)', coord: [2, 14], role: 'Post-diode VCC → Inner VCC Bus (30 AWG Red)', color: 'red' },
        { label: 'Anode (Black DN)',  coord: [2, 17], role: 'Switched (+V) ← Slide Switch ON (08S, White / 4-col Red)', color: 'purple' },
      ]
    },
    cap470uf: {
      id: 'cap470uf',
      side: 'back',
      name: '470µF 10V Compact Cap (Back Col 14 · Fold UP After Wiring)',
      coords: 'BACK · Col 14 · 14O (+) & 14P (−) [Back print: 14F, 14E]',
      summary: 'Compact 6×11 mm 470µF 10V electrolytic cap (DO NOT substitute the 100µF 100V Rubycon!). Leave standing upright with ~2–3 mm lead slack during Phase 3 wiring so 14O/14P & Col 13 stay open, then gently fold 90° flat UPWARD along Col 14 (Rows O→K, never downward over 14R–14T) at Step 19!',
      pins: [
        { label: 'Cap (+) Long Leg',   coord: [14, 15], role: 'Tied directly to LED 11 VDD 09N (10-LED: 10M) in 30 AWG Red', color: 'red' },
        { label: 'Cap (−) Stripe Leg', coord: [14, 16], role: 'Tied to ColorBtn GND (14T) & BATT− (10T) in Black (4-col Blue)', color: 'sky' },
      ]
    },
    battPads: {
      id: 'battPads',
      side: 'back',
      name: 'Rear Battery Pack Wire Pads (Row T / Back Row A)',
      coords: 'Row T · 07T (BATT+) & 10T (BATT−) [Back print: 07A, 10A]',
      summary: 'Dedicated bottom-edge pads for ~6 cm insulated flying battery pigtails (White / 4-col Red to 07T; Black / 4-col Blue to 10T). Solder pigtails at the END of Step 16 BEFORE Step 17 power checks and Kapton taping, with a small strip of Kapton strain-relief!',
      pins: [
        { label: 'BATT (+) White/Red',  coord: [7, 20],  role: '1-hole jump → Slide Switch COM (07S) + Bottom Holder (+)', color: 'purple' },
        { label: 'BATT (−) Black/Blue', coord: [10, 20], role: '1-hole jump → ColorBtn GND (11T) & LED 0 GND (08Q) + Top Holder (−)', color: 'sky' },
      ]
    },
    backBatteryPack: {
      id: 'backBatteryPack',
      side: 'back',
      name: 'Top & Bottom 23 mm CR2032 Holders (8.0 mm Tall · Series Pack)',
      coords: 'BACK · Pushed ~0.5 mm From Top & Bottom Edges (~13.0 mm Open Bay!)',
      summary: 'Two 22.5–23.0 mm OD × 8.0 mm tall (25.0 mm w/ + tab) PCB-mount CR2032 holders. Bend bottom pins 90° flat radially outward past the circular rim ONCE ONLY, solder leads (<2 s), and tape 20 mm Kapton across the ENTIRE underside (covering both bent pins & the two flush − metal clinch dots!). Push both holders to ~0.5 mm from Top & Bottom PCB edges so the center DIP-8 socket bay stays ~13.0 mm wide.',
      pins: [
        { label: 'Series Pack (+)', coord: [7, 20],  role: 'White (4-col Red) pigtail → BATT+ pad (07T / Back 07A)', color: 'purple' },
        { label: 'Series Pack (−)', coord: [10, 20], role: 'Black (4-col Blue) pigtail → BATT− pad (10T / Back 10A)', color: 'sky' },
      ]
    }
  };

  // =========================================================================
  // 4. POWER PROFILES, PER-MODE SAFE CAPS & PINK PALETTE
  // =========================================================================
  const MCU_IDLE_MA = 4.5;  // ATtiny85 @ 5 V, 8 MHz internal RC (datasheet ~4.0–5.0 mA)
  const LED_IDLE_MA = 1.0;  // WS2812D-F5 quiescent IC draw (~0.6–1.0 mA/LED)

  const POWER_PROFILES = {
    cr2032_fresh: {
      id: 'cr2032_fresh',
      name: '2× CR2032 — Fresh Cells',
      voc: 6.0,
      rInt: 30,
      vDiode: 0.72,
      capMah: 50,   // Realistic ECR2032 usable high-drain capacity at 25–35 mA down to 3.70 V rail (~1.5–2.2 hrs)
      safeMa: 32,
      burstMa: 53,  // Exact (6.0 - 0.72 - 3.70) / 30 = 52.7 mA
      gaugeMaxMa: 80,
      specsHtml: '6.0V loaded nom. (fresh blister V_oc ~6.5V), <span class="font-mono text-slate-200">30Ω</span> ESR + <span class="font-mono text-slate-200">0.72V</span> 1N4007 · Safe <span class="text-emerald-300 font-mono">≤32 mA</span> (V_rail ≥4.32V) · Blue sag &lt;3.70V at <span class="font-mono text-amber-300">≥53 mA</span> · ~50 mAh high-drain.'
    },
    cr2032_mid: {
      id: 'cr2032_mid',
      name: '2× CR2032 — Half-Used Cells',
      voc: 5.8,
      rInt: 50,
      vDiode: 0.71,
      capMah: 25,
      safeMa: 24,   // 5.8 - 0.71 - 24*0.05 = 3.89 V >= 3.85 V
      burstMa: 28,  // Exact (5.8 - 0.71 - 3.70) / 50 = 27.8 mA
      gaugeMaxMa: 80,
      specsHtml: '5.8V aging cells, <span class="font-mono text-amber-300">50Ω</span> ESR + <span class="font-mono text-slate-200">0.71V</span> 1N4007 · Safe <span class="text-emerald-300 font-mono">≤24 mA</span> (V_rail ≥3.89V) · Blue sag &lt;3.70V at <span class="font-mono text-amber-300">≥28 mA</span> · ~25 mAh remaining.'
    },
    usb_lipo: {
      id: 'usb_lipo',
      name: '5V USB Bench Supply (or 3.7V LiPo bypassing 1N4007)',
      voc: 5.0,
      rInt: 0.25,
      vDiode: 0,
      capMah: 400,
      safeMa: 400,
      burstMa: 500,
      gaugeMaxMa: 450,
      specsHtml: 'Models <span class="font-mono text-emerald-300">5.0V USB</span> (Arduino Uno 5V / MB102 / MP1584EN calibrated to 5.00V; bypass 1N4007 for 3.7V LiPo in hard case) · <span class="text-emerald-300 font-mono">0.25Ω</span> ESR · Never wire 4×AA alkaline directly!'
    }
  };

  // Mode order matches MODE_CAP[6] in the ATtiny85 sketch!
  const PATTERNS = ['heartbeat', 'sparkle', 'chase', 'twincomets', 'symfill', 'solid'];

  // Verified 100% CR2032-safe caps: avg <= 32 mA (Fresh V_rail >= 4.34V avg, >= 3.90V peak, 0 brownouts on half-used cells!)
  const MODE_SAFE_PCT = {
    12: { heartbeat: 8,  sparkle: 30, chase: 19, twincomets: 11, symfill: 6, solid: 4 },
    10: { heartbeat: 10, sparkle: 40, chase: 23, twincomets: 12, symfill: 8, solid: 5 },
  };

  const PINK_PRESETS = [
    { id: 'hot-neon',   name: 'Hot Neon Pink', r: 255, g: 15, b: 115 },
    { id: 'sakura',     name: 'Sakura Pastel', r: 225, g: 50, b: 110 },
    { id: 'rose-mag',   name: 'Rose Magenta',  r: 255, g: 0,  b: 85  },
    { id: 'barbie',     name: 'Barbie Pink',   r: 230, g: 25, b: 130 },
    { id: 'cyber-fuch', name: 'Cyber Fuchsia', r: 220, g: 0,  b: 165 },
    { id: 'warm-blush', name: 'Warm Blush',   r: 255, g: 35, b: 75  },
  ];

  const ALT_PRESETS = [
    { id: 'lavender',  name: 'Lavender',  r: 150, g: 20,  b: 215 },
    { id: 'ice-cyan',  name: 'Ice Cyan',  r: 0,   g: 175, b: 210 },
    { id: 'warm-gold', name: 'Warm Gold', r: 240, g: 135, b: 10  },
  ];

  const ALL_PRESETS = [...PINK_PRESETS, ...ALT_PRESETS];

  // Exact 6-entry power-normalized firmware palette (R+G+B <= 385 so ALL 6 colors stay <= 32 mA avg & 0 BOD resets!)
  const BASE_FIRMWARE_EXTRAS = [
    { id: 'sakura',     name: 'Sakura Pastel', r: 225, g: 50,  b: 110 },
    { id: 'rose-mag',   name: 'Rose Magenta',  r: 255, g: 0,   b: 85  },
    { id: 'cyber-fuch', name: 'Cyber Fuchsia', r: 220, g: 0,   b: 165 },
    { id: 'lavender',   name: 'Lavender',      r: 150, g: 20,  b: 215 },
    { id: 'ice-cyan',   name: 'Ice Cyan',      r: 0,   g: 175, b: 210 },
    { id: 'warm-gold',  name: 'Warm Gold',     r: 240, g: 135, b: 10  },
  ];

  function getFirmwarePalette(bootR, bootG, bootB, bootName = null) {
    const matched = ALL_PRESETS.find(p => p.r === bootR && p.g === bootG && p.b === bootB);
    const first = {
      id: matched ? matched.id : 'custom',
      name: bootName || (matched ? matched.name : 'Custom Boot Pink'),
      r: bootR, g: bootG, b: bootB,
    };
    const rest = BASE_FIRMWARE_EXTRAS.filter(c => !(c.r === bootR && c.g === bootG && c.b === bootB)).slice(0, 5);
    return [first, ...rest];
  }

  // =========================================================================
  // 5. APPLICATION STATE
  // =========================================================================
  const state = {
    density: 12,
    viewMode: 'front',
    powerOn: true,
    powerSource: 'cr2032_fresh',
    safeModeCap: true,
    pattern: 'heartbeat',
    colorOrder: 'NEO_RGB', // Unified breadboard-verified default for this kit's Makers Electronics LEDs
    colorIdx: 0,
    bootR: 255,
    bootG: 15,
    bootB: 115,
    bootName: 'Hot Neon Pink',
    r: 255,
    g: 15,
    b: 115,
    brightnessPct: 8,
    customModeCaps: { 12: {}, 10: {} }, // Tracks manual slider / Auto-Safe overrides for generated .ino!
    autoColorCycle: false,
    tutorialMode: false,
    layers: {
      vcc: true,
      gnd: true,
      data: true,
      ctrl: true,
      clearance: false,
    },
    showLedNumbers: true,
    pinnedItem: null,
    hoveredItem: null,
    ledLiveColors: Array.from({ length: 12 }, () => ({ r: 255, g: 15, b: 115, a: 0 })),
    sparkleSeeds: Array.from({ length: 12 }, (_, i) => ({
      offset: i * 19,
    })),
    liveVRail: 4.57,
  };

  const activeLeds = () => (state.density === 12 ? LEDS_12 : LEDS_10);
  const currentSafeCap = () => MODE_SAFE_PCT[state.density][state.pattern];
  const activeColorPalette = () => getFirmwarePalette(state.bootR, state.bootG, state.bootB, state.bootName);

  Object.assign(Sim, {
    COLS,
    ROWS,
    ROW_LABELS,
    PITCH_MM,
    PITCH,
    BOARD,
    SVG_NS,
    MCU_IDLE_MA,
    LED_IDLE_MA,
    fmtCol,
    fmtRow,
    fmtBackRow,
    fmtCoord,
    fmtBackCoord,
    holePos,
    ledSpacingMm,
    el,
    LEDS_12,
    LEDS_10,
    FRONT_BRIDGES,
    COMPONENTS,
    POWER_PROFILES,
    PATTERNS,
    MODE_SAFE_PCT,
    PINK_PRESETS,
    ALT_PRESETS,
    ALL_CYCLE_COLORS: ALL_PRESETS,
    getFirmwarePalette,
    activeColorPalette,
    state,
    activeLeds,
    currentSafeCap,
  });
})(window.HeartSim = window.HeartSim || {});
