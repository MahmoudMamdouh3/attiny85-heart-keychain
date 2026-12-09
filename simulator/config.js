(function (Sim) {
  'use strict';

  // =========================================================================
  // 1. EXACT 4x6 CM (14 COLS x 20 ROWS, 2.54mm PITCH) GEOMETRY
  // =========================================================================
  const COLS = 14;
  const ROWS = 20;
  const ROW_LABELS = 'ABCDEFGHIJKLMNOPQRST'.split('');
  const PITCH_MM = 2.54;
  const PITCH = 28;

  const BOARD = {
    x: 30,
    y: 108,
    marginX: 48,
    marginY: 64,
    w: 48 * 2 + (COLS - 1) * PITCH, // 460
    h: 64 * 2 + (ROWS - 1) * PITCH, // 660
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

  // =========================================================================
  // 3. CLEAN-FRONT CONTROLS & BACK-MOUNTED HARDWARE COMPONENTS
  // =========================================================================
  const COMPONENTS = {
    modeButton: {
      id: 'modeButton',
      side: 'front',
      name: 'MODE Push Button (Front Bottom-Left)',
      coords: 'Cols 01–03 · Rows R–T (01R–03T)',
      summary: '6×6 mm tactile push button on the clean front face. Single press cycles safely through the 6 light-up patterns (auto-capped for CR2032). Check internal connected pairs with multimeter before soldering.',
      pins: [
        { label: 'Top-Left (SIG)',  coord: [1, 18], role: 'Internally bridged to 03R', color: 'purple' },
        { label: 'Top-Right (SIG)', coord: [3, 18], role: '30 AWG wire → ATtiny85 Pin 2 PB3 (07I)', color: 'purple' },
        { label: 'Bot-Left (GND)',  coord: [1, 20], role: 'Internally bridged to 03T', color: 'sky' },
        { label: 'Bot-Right (GND)', coord: [3, 20], role: 'Tied to Outer GND Bus', color: 'sky' },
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
      coords: 'Cols 12–14 · Rows R–T (12R–14T)',
      summary: '6×6 mm tactile push button on the front bottom-right. Always boots on your calibrated Pink, and single press cycles through Pink & bonus palette colors!',
      pins: [
        { label: 'Top-Left (SIG)',  coord: [12, 18], role: '30 AWG wire → ATtiny85 Pin 3 PB4 (08I)', color: 'purple' },
        { label: 'Top-Right (SIG)', coord: [14, 18], role: 'Internally bridged to 12R', color: 'purple' },
        { label: 'Bot-Left (GND)',  coord: [12, 20], role: 'Tied to BATT− (10T) & Outer GND Bus', color: 'sky' },
        { label: 'Bot-Right (GND)', coord: [14, 20], role: 'Tied to 470µF (−) (14P) & 12T', color: 'sky' },
      ]
    },
    attiny85: {
      id: 'attiny85',
      side: 'back',
      name: '8-Pin DIP Socket + ATtiny85-20PU (Back Center Waist)',
      coords: 'BACK · Cols 06–09 · Rows I & L (06I–09L)',
      summary: 'Mounted horizontally on the BACK in the open 11.5 mm gap between Top & Bottom CR2032 holders! Solder the 8-pin DIP socket first from the empty front side (Notch on RIGHT in Back View / Col 06 side), so you can pop the ATtiny85 out to reprogram anytime!',
      pins: [
        { label: 'Pin 1 (RST)',       coord: [6, 9],  role: 'NC (Back Top-Right)', color: 'slate' },
        { label: 'Pin 2 (PB3/MODE)',  coord: [7, 9],  role: 'INPUT_PULLUP ← MODE Button (03R)', color: 'purple' },
        { label: 'Pin 3 (PB4/COLOR)', coord: [8, 9],  role: 'INPUT_PULLUP ← COLOR Button (12R)', color: 'purple' },
        { label: 'Pin 4 (GND)',       coord: [9, 9],  role: 'To 0.1µF GND (05J) & Outer GND Bus', color: 'sky' },
        { label: 'Pin 5 (PB0/DATA)',  coord: [9, 12], role: '1-hole jump → 330Ω IN (10L)', color: 'amber' },
        { label: 'Pin 6 (PB1)',       coord: [8, 12], role: 'Spare GPIO', color: 'slate' },
        { label: 'Pin 7 (PB2)',       coord: [7, 12], role: 'Spare GPIO', color: 'slate' },
        { label: 'Pin 8 (VCC)',       coord: [6, 12], role: '1-hole jump → 0.1µF VCC (05L) & VCC Bus', color: 'red' },
      ]
    },
    cap100nf: {
      id: 'cap100nf',
      side: 'back',
      name: '0.1µF (104) Ceramic Cap (Back Col 05 · Right of Socket)',
      coords: 'BACK · Col 05 · 05J (GND) & 05L (VCC) [Back print: 05K, 05I]',
      summary: 'Mounted flat on the BACK inside the center gap right beside ATtiny85 Pin 8 (06L) and Pin 1 (06I) to filter high-frequency noise. Non-polarized.',
      pins: [
        { label: 'Top Leg (GND)', coord: [5, 10], role: 'Routes around Row H to ATtiny Pin 4 (09I) & Outer GND Bus', color: 'sky' },
        { label: 'Bot Leg (VCC)', coord: [5, 12], role: '1-hole jump → ATtiny Pin 8 (06L) & VCC Bus', color: 'red' },
      ]
    },
    resistor: {
      id: 'resistor',
      side: 'back',
      name: '330Ω 1/4W Resistor (Back Col 10 · Left of Socket)',
      coords: 'BACK · Col 10 · 10I (OUT) & 10L (IN) [Back print: 10L, 10I]',
      summary: 'Mounted on the BACK right next to ATtiny85 PB0 (09L). Protects LED 0 DIN and keeps the front face completely uncluttered. Blue 5-band (Org-Org-Blk-Blk-Brn) or tan 4-band (Org-Org-Brn-Gold).',
      pins: [
        { label: 'Top Leg (OUT)', coord: [10, 9],  role: '30 AWG Yellow wire → LED 0 Bottom Tip DIN (08P)', color: 'amber' },
        { label: 'Bot Leg (IN)',  coord: [10, 12], role: '1-hole jump ← ATtiny85 Pin 5 PB0 (09L)', color: 'amber' },
      ]
    },
    diode: {
      id: 'diode',
      side: 'back',
      name: '1N4007 Voltage-Drop Diode (Back Col 02 · Right Edge)',
      coords: 'BACK · Col 02 · 02N (Cathode) & 02Q (Anode) [Back print: 02G, 02D]',
      summary: 'Tucked vertically in the open back-right strip (Back view, Col 02) alongside the bottom CR2032 holder. Silver cathode band MUST point UP toward the top of the board (02N / Back 02G)!',
      pins: [
        { label: 'Cathode (Band UP)', coord: [2, 14], role: 'Regulated ~5.3V → Inner VCC Bus (30 AWG Red)', color: 'red' },
        { label: 'Anode (Black DN)',  coord: [2, 17], role: 'Switched (+V) ← Slide Switch ON (08S, 30 AWG White)', color: 'purple' },
      ]
    },
    cap470uf: {
      id: 'cap470uf',
      side: 'back',
      name: '470µF 10V Compact Cap (Back Col 14 · Left Edge, Bent UP)',
      coords: 'BACK · Col 14 · 14O (+) & 14P (−) [Back print: 14F, 14E]',
      summary: 'Compact 6×11 mm 470µF 10V cap bent 90° flat UPWARD along Col 14 (Rows O→K, keeping COLOR button pads 14R–14T completely clear!). Polarized: + long leg at 14O, − stripe leg at 14P.',
      pins: [
        { label: 'Cap (+) Long Leg',   coord: [14, 15], role: 'Tied to Inner VCC Bus (30 AWG Red)', color: 'red' },
        { label: 'Cap (−) Stripe Leg', coord: [14, 16], role: 'Tied to ColorBtn GND (14T) & BATT− (10T, 30 AWG Black)', color: 'sky' },
      ]
    },
    battPads: {
      id: 'battPads',
      side: 'back',
      name: 'Rear Battery Pack Wire Pads (Row T / Back Row A)',
      coords: 'Row T · 07T (BATT+) & 10T (BATT−) [Back print: 07A, 10A]',
      summary: 'Dedicated bottom-edge pads receiving the insulated White (+) and Black (−) flying leads from the Top & Bottom CR2032 holders. Solder flying pigtails HERE BEFORE applying Kapton tape or sticking the bottom holder down!',
      pins: [
        { label: 'BATT (+) White Lead', coord: [7, 20],  role: '1-hole jump → Slide Switch COM (07S) + Bottom Holder (+)', color: 'purple' },
        { label: 'BATT (−) Black Lead', coord: [10, 20], role: 'Tied to ColorBtn GND (12T) & LED 0 GND (08Q) + Top Holder (−)', color: 'sky' },
      ]
    },
    backBatteryPack: {
      id: 'backBatteryPack',
      side: 'back',
      name: 'Top & Bottom 23 mm CR2032 Holders (Series Pack)',
      coords: 'BACK · Rows A–H & Rows M–T (Center Socket Open!)',
      summary: 'Two PCB-mount 23 mm CR2032 holders with their bottom pins carefully bent 90° flat and insulated, mounted over 2 layers of Kapton tape + thin rigid plastic at Top (Rows A–H) and Bottom (Rows M–T). Bottom holder (+) tab points LEFT in Back view (toward Col 14 below 14P), leaving the Center DIP-8 Socket (Rows I–L) completely open!',
      pins: [
        { label: 'Series Pack (+)', coord: [7, 20],  role: 'White insulated lead → BATT+ pad (07T / Back 07A)', color: 'purple' },
        { label: 'Series Pack (−)', coord: [10, 20], role: 'Black insulated lead → BATT− pad (10T / Back 10A)', color: 'sky' },
      ]
    }
  };

  // =========================================================================
  // 4. POWER PROFILES, PER-MODE SAFE CAPS & PINK PALETTE
  // =========================================================================
  const POWER_PROFILES = {
    cr2032_fresh: {
      id: 'cr2032_fresh',
      name: '2× CR2032 — Fresh Cells',
      voc: 6.0,
      rInt: 30,
      vDiode: 0.72,
      capMah: 110,
      safeMa: 32,
      burstMa: 48,
      gaugeMaxMa: 80,
      specsHtml: '6.0V nominal, <span class="font-mono text-slate-200">30Ω</span> total internal R + <span class="font-mono text-slate-200">0.72V</span> 1N4007 drop · Safe <span class="text-emerald-300 font-mono">≤32 mA</span> · Blue sag below <span class="font-mono text-amber-300">3.70V</span> (~48 mA).'
    },
    cr2032_mid: {
      id: 'cr2032_mid',
      name: '2× CR2032 — Half-Used Cells',
      voc: 5.8,
      rInt: 50,
      vDiode: 0.71,
      capMah: 60,
      safeMa: 25,
      burstMa: 30,
      gaugeMaxMa: 80,
      specsHtml: '5.8V aging cells, <span class="font-mono text-amber-300">50Ω</span> internal R + <span class="font-mono text-slate-200">0.71V</span> 1N4007 drop · Safe <span class="text-emerald-300 font-mono">≤25 mA</span> · Blue dims noticeably above <span class="font-mono text-amber-300">~28 mA</span>.'
    },
    usb_lipo: {
      id: 'usb_lipo',
      name: '5V USB / Protected 3.7V LiPo',
      voc: 5.0,
      rInt: 0.25,
      vDiode: 0,
      capMah: 400,
      safeMa: 400,
      burstMa: 500,
      gaugeMaxMa: 450,
      specsHtml: '5.0V USB-C / protected LiPo in rigid case (bypass 1N4007 for 3.7V LiPo) · <span class="text-emerald-300 font-mono">0.25Ω</span> ESR · Runs 100% solid glow without voltage sag.'
    }
  };

  // Mode order matches MODE_CAP[6] in the ATtiny85 sketch!
  const PATTERNS = ['heartbeat', 'sparkle', 'chase', 'twincomets', 'symfill', 'solid'];

  const MODE_SAFE_PCT = {
    12: { heartbeat: 16, sparkle: 28, chase: 32, twincomets: 24, symfill: 14, solid: 8  },
    10: { heartbeat: 20, sparkle: 34, chase: 38, twincomets: 28, symfill: 18, solid: 10 },
  };

  const PINK_PRESETS = [
    { id: 'hot-neon',   name: 'Hot Neon Pink', r: 255, g: 15, b: 115 },
    { id: 'sakura',     name: 'Sakura Pastel', r: 255, g: 55, b: 125 },
    { id: 'rose-mag',   name: 'Rose Magenta',  r: 255, g: 0,  b: 85  },
    { id: 'barbie',     name: 'Barbie Pink',   r: 255, g: 25, b: 145 },
    { id: 'cyber-fuch', name: 'Cyber Fuchsia', r: 235, g: 0,  b: 175 },
    { id: 'warm-blush', name: 'Warm Blush',    r: 255, g: 35, b: 75  },
  ];

  const ALT_PRESETS = [
    { id: 'lavender',  name: 'Lavender',  r: 175, g: 25,  b: 255 },
    { id: 'ice-cyan',  name: 'Ice Cyan',  r: 0,   g: 210, b: 255 },
    { id: 'warm-gold', name: 'Warm Gold', r: 255, g: 145, b: 10  },
  ];

  const ALL_CYCLE_COLORS = [...PINK_PRESETS, ...ALT_PRESETS];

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
    colorOrder: 'NEO_GRB',
    colorIdx: 0,
    r: 255,
    g: 15,
    b: 115,
    brightnessPct: 16,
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
      phase: i * 1.618 * Math.PI + (i % 3) * 0.9,
      speed: 1.5 + (i % 5) * 0.42
    })),
    liveVRail: 4.56,
  };

  const activeLeds = () => (state.density === 12 ? LEDS_12 : LEDS_10);
  const currentSafeCap = () => MODE_SAFE_PCT[state.density][state.pattern];

  Object.assign(Sim, {
    COLS,
    ROWS,
    ROW_LABELS,
    PITCH_MM,
    PITCH,
    BOARD,
    SVG_NS,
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
    COMPONENTS,
    POWER_PROFILES,
    PATTERNS,
    MODE_SAFE_PCT,
    PINK_PRESETS,
    ALT_PRESETS,
    ALL_CYCLE_COLORS,
    state,
    activeLeds,
    currentSafeCap,
  });
})(window.HeartSim = window.HeartSim || {});
