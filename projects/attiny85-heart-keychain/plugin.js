(function (HWLab) {
  'use strict';

  // =========================================================================
  // HEART KEYCHAIN PLUGIN
  // Live 60 FPS Symmetric NeoPixel Animation Engine, CR2032 ESR Voltage-Sag
  // Safety Monitor, Safe Mode Limiter, Calibrated Pink Lab, ATtiny85 .ino
  // Sketch Generator, 2D/3D LED glow & LED-to-LED caliper overlays!
  // =========================================================================
  const MCU_IDLE_MA = 4.5;
  const LED_IDLE_MA = 1.0;
  const SIN16 = [0, 50, 98, 142, 180, 212, 236, 250, 255, 250, 236, 212, 180, 142, 98, 50];
  const PATTERNS = ['heartbeat', 'sparkle', 'chase', 'twincomets', 'symfill', 'solid'];

  const MODE_SAFE_PCT = {
    12: { heartbeat: 8, sparkle: 30, chase: 19, twincomets: 11, symfill: 6, solid: 4 },
    10: { heartbeat: 10, sparkle: 40, chase: 23, twincomets: 12, symfill: 8, solid: 5 },
  };

  const POWER_PROFILES = {
    cr2032_fresh: {
      id: 'cr2032_fresh',
      name: '2× CR2032 — Fresh Cells',
      voc: 6.0, rInt: 30, vDiode: 0.72, capMah: 50, safeMa: 32, burstMa: 53, gaugeMaxMa: 80,
      specsHtml: '6.0V loaded nom. (fresh V_oc ~6.5V), <span class="font-mono text-slate-200">30Ω</span> ESR + <span class="font-mono text-slate-200">0.72V</span> 1N4007 · Safe <span class="text-emerald-300 font-mono">≤32 mA</span> (V_rail ≥4.32V) · Blue sag &lt;3.70V at <span class="font-mono text-amber-300">≥53 mA</span>.',
    },
    cr2032_mid: {
      id: 'cr2032_mid',
      name: '2× CR2032 — Half-Used Cells',
      voc: 5.8, rInt: 50, vDiode: 0.71, capMah: 25, safeMa: 24, burstMa: 28, gaugeMaxMa: 80,
      specsHtml: '5.8V aging cells, <span class="font-mono text-amber-300">50Ω</span> ESR + <span class="font-mono text-slate-200">0.71V</span> 1N4007 · Safe <span class="text-emerald-300 font-mono">≤24 mA</span> (V_rail ≥3.89V) · Blue sag &lt;3.70V at <span class="font-mono text-amber-300">≥28 mA</span>.',
    },
    usb_lipo: {
      id: 'usb_lipo',
      name: '5V USB Bench Supply (or 3.7V LiPo bypassing 1N4007)',
      voc: 5.0, rInt: 0.25, vDiode: 0, capMah: 400, safeMa: 400, burstMa: 500, gaugeMaxMa: 450,
      specsHtml: 'Models <span class="font-mono text-emerald-300">5.0V USB</span> (Arduino Uno 5V / MB102 / MP1584EN calibrated to 5.00V) · <span class="text-emerald-300 font-mono">0.25Ω</span> ESR · Never wire 4×AA alkaline directly!',
    },
  };

  const PINK_PRESETS = [
    { id: 'hot-neon', name: 'Hot Neon Pink', r: 255, g: 15, b: 115 },
    { id: 'sakura', name: 'Sakura Pastel', r: 225, g: 50, b: 110 },
    { id: 'rose-mag', name: 'Rose Magenta', r: 255, g: 0, b: 85 },
    { id: 'barbie', name: 'Barbie Pink', r: 230, g: 25, b: 130 },
    { id: 'cyber-fuch', name: 'Cyber Fuchsia', r: 220, g: 0, b: 165 },
    { id: 'warm-blush', name: 'Warm Blush', r: 255, g: 35, b: 75 },
  ];

  const ALT_PRESETS = [
    { id: 'lavender', name: 'Lavender', r: 150, g: 20, b: 215 },
    { id: 'ice-cyan', name: 'Ice Cyan', r: 0, g: 175, b: 210 },
    { id: 'warm-gold', name: 'Warm Gold', r: 240, g: 135, b: 10 },
  ];
  const ALL_PRESETS = [...PINK_PRESETS, ...ALT_PRESETS];
  const BASE_FIRMWARE_EXTRAS = [
    { id: 'sakura', name: 'Sakura Pastel', r: 225, g: 50, b: 110 },
    { id: 'rose-mag', name: 'Rose Magenta', r: 255, g: 0, b: 85 },
    { id: 'cyber-fuch', name: 'Cyber Fuchsia', r: 220, g: 0, b: 165 },
    { id: 'lavender', name: 'Lavender', r: 150, g: 20, b: 215 },
    { id: 'ice-cyan', name: 'Ice Cyan', r: 0, g: 175, b: 210 },
    { id: 'warm-gold', name: 'Warm Gold', r: 240, g: 135, b: 10 },
  ];

  let hostApi = null;
  let rootEl = null;
  let smoothedTotalMa = 23.8;
  let smoothedActiveMa = 7.3;
  let smoothedVRail = 4.57;
  let lastMeterUpdate = 0;

  function ps() {
    return HWLab.state.pluginState;
  }

  function density() {
    return HWLab.state.variantId === '10led' ? 10 : 12;
  }

  function currentSafeCap() {
    return MODE_SAFE_PCT[density()][ps().pattern || 'heartbeat'];
  }

  function getFirmwarePalette(bootR, bootG, bootB, bootName) {
    const matched = ALL_PRESETS.find((p) => p.r === bootR && p.g === bootG && p.b === bootB);
    const first = { id: matched ? matched.id : 'custom', name: bootName || (matched ? matched.name : 'Custom Boot Pink'), r: bootR, g: bootG, b: bootB };
    const rest = BASE_FIRMWARE_EXTRAS.filter((c) => !(c.r === bootR && c.g === bootG && c.b === bootB)).slice(0, 5);
    return [first, ...rest];
  }

  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60) { r = c; g = x; }
    else if (h < 120) { r = x; g = c; }
    else if (h < 180) { g = c; b = x; }
    else if (h < 240) { g = x; b = c; }
    else if (h < 300) { r = x; b = c; }
    else { r = c; b = x; }
    return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
  }

  function getPatternPeakSum(pattern, n) {
    if (pattern === 'solid' || pattern === 'heartbeat' || pattern === 'symfill') return n;
    if (pattern === 'chase') return (255 + 170 + 85 + (n - 3) * 10) / 255;
    if (pattern === 'twincomets') return (2 * (255 + 170 + 85) + (n - 6) * 14) / 255;
    if (pattern === 'sparkle') {
      let maxSum = 0;
      for (let ph = 0; ph < 64; ph++) {
        let s = 0;
        for (let i = 0; i < n; i++) {
          const idx = (ph + i * 19) & 63;
          if (idx < 16) { const w = SIN16[idx]; const sq = (w * w) >> 8; s += (10 + ((((sq * sq) >> 8) * 245) >> 8)) / 255; }
          else s += 10 / 255;
        }
        if (s > maxSum) maxSum = s;
      }
      return maxSum;
    }
    return n;
  }

  function getPatternAvgSum(pattern, n) {
    if (pattern === 'solid') return n;
    if (pattern === 'heartbeat') {
      let total = 0;
      for (let p = 0; p < 1350; p++) {
        let lvl = 32;
        if (p < 180) lvl = 32 + ((SIN16[Math.floor((p * 16) / 180)] * 223) >> 8);
        else if (p >= 260 && p < 460) lvl = 32 + ((SIN16[Math.floor(((p - 260) * 16) / 200)] * 170) >> 8);
        total += lvl / 255;
      }
      return n * (total / 1350);
    }
    if (pattern === 'symfill') {
      const half = n / 2, steps = half + 6;
      let total = 0;
      for (let st = 0; st < steps; st++) for (let i = 0; i < n; i++) total += (Math.min(i, n - i) <= st && st <= half + 3) ? 1.0 : (20 / 255);
      return total / steps;
    }
    if (pattern === 'chase') return (255 + 170 + 85 + (n - 3) * 10) / 255;
    if (pattern === 'twincomets') return (2 * (255 + 170 + 85) + (n - 6) * 14) / 255;
    if (pattern === 'sparkle') {
      let total = 0;
      for (let ph = 0; ph < 64; ph++) for (let i = 0; i < n; i++) {
        const idx = (ph + i * 19) & 63;
        if (idx < 16) { const w = SIN16[idx]; const sq = (w * w) >> 8; total += (10 + ((((sq * sq) >> 8) * 245) >> 8)) / 255; }
        else total += 10 / 255;
      }
      return total / 64;
    }
    return n * 0.5;
  }

  function generateSketch() {
    const s = ps();
    const n = density();
    const half = n / 2;
    const r = s.bootR, g = s.bootG, b = s.bootB;
    const hex = `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
    const defaultPcts = MODE_SAFE_PCT[n];
    const customCaps = s.customModeCaps[n] || {};
    const modePcts = PATTERNS.map((p) => {
      if (typeof customCaps[p] === 'number') return s.safeModeCap ? Math.min(customCaps[p], defaultPcts[p]) : customCaps[p];
      return defaultPcts[p];
    });
    const modeBytes = modePcts.map((pct) => Math.max(1, Math.min(255, Math.round((pct / 100) * 255))));
    const palette = getFirmwarePalette(r, g, b, s.bootName);
    const paletteLines = palette.map((c, idx) => {
      const rgbStr = `{${String(c.r).padStart(3, ' ')}, ${String(c.g).padStart(2, ' ')}, ${String(c.b).padStart(3, ' ')}}`;
      return `  ${rgbStr}${idx < palette.length - 1 ? ',' : ' '} // ${idx}: ${idx === 0 ? `${c.name} (${hex})` : c.name}`;
    }).join('\n');

    return `// =========================================================================
// ${n}-LED Clean-Front Heart Keychain — ATtiny85-20PU @ 8 MHz (Internal)
// ATTinyCore: Clock = "8 MHz (internal)", B.O.D. = "2.7V" -> Burn Bootloader ONCE!
// =========================================================================
#include <Adafruit_NeoPixel.h>

#define DATA_PIN       0   // ATtiny85 PB0 (Pin 5 @ 09L -> 330R -> LED 0 DIN)
#define MODE_BTN_PIN   3   // ATtiny85 PB3 (Pin 2 @ 07I -> MODE 01R-04T)
#define COLOR_BTN_PIN  4   // ATtiny85 PB4 (Pin 3 @ 08I -> COLOR 11R-14T)
#define NUM_LEDS      ${n}

Adafruit_NeoPixel strip(NUM_LEDS, DATA_PIN, ${s.colorOrder} + NEO_KHZ800);

// 0:Heartbeat(${modePcts[0]}%), 1:Sparkle(${modePcts[1]}%), 2:Chase(${modePcts[2]}%), 3:TwinComets(${modePcts[3]}%), 4:SymFill(${modePcts[4]}%), 5:Solid(${modePcts[5]}%)
const uint8_t MODE_CAP[6] = {${modeBytes.join(', ')}};

const uint8_t PALETTE[][3] = {
${paletteLines}
};
const uint8_t NUM_COLORS = sizeof(PALETTE) / 3;
const uint8_t SIN16[16] = {0, 50, 98, 142, 180, 212, 236, 250, 255, 250, 236, 212, 180, 142, 98, 50};
uint8_t modeIdx = 0, colorIdx = 0;
bool modeStable = HIGH, modeRaw = HIGH, colorStable = HIGH, colorRaw = HIGH;
uint32_t modeEdgeTime = 0, colorEdgeTime = 0, lastFrame = 0;

uint32_t scaledColor(uint8_t lvl) {
  uint16_t prod = (uint16_t)lvl * MODE_CAP[modeIdx];
  return strip.Color(
    (uint8_t)(((uint32_t)PALETTE[colorIdx][0] * prod + 32768UL) >> 16),
    (uint8_t)(((uint32_t)PALETTE[colorIdx][1] * prod + 32768UL) >> 16),
    (uint8_t)(((uint32_t)PALETTE[colorIdx][2] * prod + 32768UL) >> 16)
  );
}

void pollButtons(uint32_t now) {
  bool m = digitalRead(MODE_BTN_PIN);
  if (m != modeRaw) { modeRaw = m; modeEdgeTime = now; }
  if ((now - modeEdgeTime) >= 35 && m != modeStable) { modeStable = m; if (modeStable == LOW) modeIdx = (modeIdx + 1) % 6; }
  bool c = digitalRead(COLOR_BTN_PIN);
  if (c != colorRaw) { colorRaw = c; colorEdgeTime = now; }
  if ((now - colorEdgeTime) >= 35 && c != colorStable) { colorStable = c; if (colorStable == LOW) colorIdx = (colorIdx + 1) % NUM_COLORS; }
}

void setup() {
  pinMode(MODE_BTN_PIN, INPUT_PULLUP);
  pinMode(COLOR_BTN_PIN, INPUT_PULLUP);
  strip.begin(); strip.setBrightness(255); strip.clear(); strip.show();
}

void loop() {
  uint32_t ms = millis(); pollButtons(ms);
  if ((ms - lastFrame) < 20) return;
  lastFrame = ms;
  for (uint8_t i = 0; i < NUM_LEDS; i++) {
    uint8_t sym = (i <= ${half}) ? i : (NUM_LEDS - i), lvl = 0;
    switch (modeIdx) {
      case 0: { uint16_t p = ms % 1350; lvl = p < 180 ? (32 + (((uint16_t)SIN16[(p * 16) / 180] * 223) >> 8)) : (p >= 260 && p < 460 ? (32 + (((uint16_t)SIN16[((p - 260) * 16) / 200] * 170) >> 8)) : 32); break; }
      case 1: { uint8_t idx = ((uint8_t)(ms / 45) + i * 19) & 0x3F; if (idx < 16) { uint8_t w = SIN16[idx]; uint16_t sq = ((uint16_t)w * w) >> 8; lvl = 10 + ((((sq * sq) >> 8) * 245) >> 8); } else lvl = 10; break; }
      case 2: { uint8_t h = (ms / 90) % NUM_LEDS, d = (h + NUM_LEDS - i) % NUM_LEDS; lvl = (d < 3) ? (uint8_t)(255 - d * 85) : 10; break; }
      case 3: { uint8_t h1 = (ms / 95) % NUM_LEDS, h2 = (h1 + ${half}) % NUM_LEDS, d1 = (h1 + NUM_LEDS - i) % NUM_LEDS, d2 = (h2 + NUM_LEDS - i) % NUM_LEDS; uint8_t l1 = d1 < 3 ? (255 - d1 * 85) : 14, l2 = d2 < 3 ? (255 - d2 * 85) : 14; lvl = l1 > l2 ? l1 : l2; break; }
      case 4: { uint8_t st = (ms / 130) % (${half} + 6); lvl = (sym <= st && st <= ${half} + 3) ? 255 : 20; break; }
      case 5: lvl = 255; break;
    }
    strip.setPixelColor(i, scaledColor(lvl));
  }
  strip.show();
}`;
  }

  function updateCodeSnippet() {
    const codeEl = document.getElementById('hkCodeSnippet');
    if (codeEl) codeEl.textContent = generateSketch();
  }

  function syncBrightnessReadout() {
    const s = ps();
    const byteVal = Math.round((s.brightnessPct / 100) * 255);
    const valEl = document.getElementById('hkValBright');
    if (valEl) valEl.textContent = `${s.brightnessPct}% (${byteVal}/255)`;
    const pill = document.getElementById('hkSafeCapPill');
    if (pill) {
      const cap = currentSafeCap();
      if (s.safeModeCap) {
        pill.className = 'text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/40';
        pill.textContent = `Safe Cap Active: ${cap}%`;
      } else {
        pill.className = 'text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/40';
        pill.textContent = 'Unlocked (Sag Test)';
      }
    }
  }

  function syncModeCapBadges() {
    const caps = MODE_SAFE_PCT[density()];
    PATTERNS.forEach((p) => {
      const el = document.getElementById(`hkCap-${p}`);
      if (el) el.textContent = `Cap ${caps[p]}%`;
    });
  }

  function setColor(r, g, b, labelName = null, updateBoot = false) {
    const s = ps();
    s.r = r; s.g = g; s.b = b;
    if (updateBoot) {
      const matched = ALL_PRESETS.find((p) => p.r === r && p.g === g && p.b === b);
      s.bootR = r; s.bootG = g; s.bootB = b;
      s.bootName = labelName || (matched ? matched.name : 'Custom Boot Pink');
    }
    const rgb = `rgb(${r}, ${g}, ${b})`;
    const hex = `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
    const matched = ALL_PRESETS.find((p) => p.r === r && p.g === g && p.b === b);
    const name = labelName || (matched ? matched.name : 'Custom Pink Mix');
    const sr = document.getElementById('hkSliderR'), sg = document.getElementById('hkSliderG'), sb = document.getElementById('hkSliderB');
    if (sr) sr.value = r; if (sg) sg.value = g; if (sb) sb.value = b;
    const vr = document.getElementById('hkValR'), vg = document.getElementById('hkValG'), vb = document.getElementById('hkValB');
    if (vr) vr.textContent = r; if (vg) vg.textContent = g; if (vb) vb.textContent = b;
    ['hkLiveSwatch', 'hkAnimDot'].forEach((id) => {
      const n = document.getElementById(id);
      if (n) { n.style.background = rgb; n.style.boxShadow = `0 0 12px ${rgb}`; }
    });
    const hx = document.getElementById('hkLiveHex'), an = document.getElementById('hkAnimName'), ar = document.getElementById('hkAnimRgb');
    if (hx) hx.textContent = hex;
    if (an) an.textContent = name;
    if (ar) ar.textContent = `RGB(${r}, ${g}, ${b}) · ${hex}`;
    renderPresetButtons();
    updateCodeSnippet();
  }

  function renderPresetButtons() {
    const s = ps();
    const pinkWrap = document.getElementById('hkPinkGrid');
    const altWrap = document.getElementById('hkAltGrid');
    if (!pinkWrap || !altWrap) return;
    const makeBtn = (p, isBoot) => {
      const active = s.r === p.r && s.g === p.g && s.b === p.b;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `px-2.5 py-2 rounded-xl border text-left transition flex items-center gap-2 ${
        active ? 'bg-slate-800 border-pink-400/80' : 'bg-slate-950/75 border-slate-800 hover:border-slate-700'
      }`;
      btn.innerHTML = `
        <span class="w-4 h-4 rounded-full shrink-0 border border-white/25" style="background:rgb(${p.r},${p.g},${p.b});"></span>
        <span class="min-w-0 flex-1"><span class="block text-[11px] font-semibold text-slate-100 truncate">${p.name}</span><span class="block text-[9.5px] font-mono text-slate-400">${p.r},${p.g},${p.b}</span></span>
      `;
      btn.addEventListener('click', () => {
        s.autoColorCycle = false;
        const cb = document.getElementById('hkAutoCycle');
        if (cb) cb.checked = false;
        if (isBoot) { s.bootR = p.r; s.bootG = p.g; s.bootB = p.b; s.bootName = p.name; s.colorIdx = 0; }
        else {
          const idx = getFirmwarePalette(s.bootR, s.bootG, s.bootB, s.bootName).findIndex((c) => c.r === p.r && c.g === p.g && c.b === p.b);
          if (idx >= 0) s.colorIdx = idx;
        }
        setColor(p.r, p.g, p.b, p.name, isBoot);
      });
      return btn;
    };
    pinkWrap.innerHTML = '';
    altWrap.innerHTML = '';
    PINK_PRESETS.forEach((p) => pinkWrap.appendChild(makeBtn(p, true)));
    ALT_PRESETS.forEach((p) => altWrap.appendChild(makeBtn(p, false)));
  }

  function setPattern(pat) {
    const s = ps();
    s.pattern = pat;
    document.querySelectorAll('.hk-pattern-btn').forEach((btn) => {
      const act = btn.dataset.pattern === pat;
      btn.className = act
        ? 'hk-pattern-btn text-left p-2.5 rounded-xl border transition bg-pink-500/15 border-pink-500/55 text-pink-100'
        : 'hk-pattern-btn text-left p-2.5 rounded-xl border transition bg-slate-950/75 border-slate-800 text-slate-200 hover:border-slate-700';
    });
    const custom = s.customModeCaps[density()]?.[pat];
    const cap = currentSafeCap();
    s.brightnessPct = s.safeModeCap
      ? (typeof custom === 'number' ? Math.min(custom, cap) : cap)
      : (typeof custom === 'number' ? custom : cap);
    const sl = document.getElementById('hkSliderBright');
    if (sl) sl.value = s.brightnessPct;
    syncBrightnessReadout();
  }

  function togglePower() {
    const s = ps();
    s.powerOn = !s.powerOn;
    const btn = document.getElementById('hkBtnPower');
    const dot = document.getElementById('hkPowerDot');
    const lbl = document.getElementById('hkPowerLbl');
    if (btn && dot && lbl) {
      if (s.powerOn) {
        btn.className = 'flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all bg-emerald-500/15 border-emerald-500/40 text-emerald-300';
        dot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-400';
        lbl.textContent = 'PWR: ON';
      } else {
        btn.className = 'flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all bg-slate-800/80 border-slate-700 text-slate-400';
        dot.className = 'w-2.5 h-2.5 rounded-full bg-slate-500';
        lbl.textContent = 'PWR: OFF';
      }
    }
    if (hostApi) hostApi.renderBoard();
  }

  function cyclePattern() {
    const s = ps();
    const next = PATTERNS[(PATTERNS.indexOf(s.pattern) + 1) % PATTERNS.length];
    setPattern(next);
    if (hostApi) hostApi.showToast(`MODE → ${next}`);
  }

  function cycleColor() {
    const s = ps();
    s.autoColorCycle = false;
    const cb = document.getElementById('hkAutoCycle');
    if (cb) cb.checked = false;
    const pal = getFirmwarePalette(s.bootR, s.bootG, s.bootB, s.bootName);
    s.colorIdx = (s.colorIdx + 1) % pal.length;
    const c = pal[s.colorIdx];
    setColor(c.r, c.g, c.b, c.name, false);
    if (hostApi) hostApi.showToast(`COLOR (${s.colorIdx + 1}/${pal.length}) → ${c.name}`);
  }

  function applyAutoSafe() {
    const s = ps();
    const prof = POWER_PROFILES[s.powerSource];
    const n = density();
    const idleMa = n * LED_IDLE_MA + MCU_IDLE_MA;
    const rgbUnitMa = Math.max(0.1, ((s.r + s.g + s.b) / 255) * 20);
    const avgAt100 = getPatternAvgSum(s.pattern, n) * rgbUnitMa;
    const peakAt100 = getPatternPeakSum(s.pattern, n) * rgbUnitMa;
    const maxMaAvg = ((prof.voc - prof.vDiode - 3.85) / Math.max(0.1, prof.rInt)) * 1000;
    const maxMaPeak = ((prof.voc - prof.vDiode - 3.70) / Math.max(0.1, prof.rInt)) * 1000;
    let safePct = Math.max(1, Math.min(100,
      Math.floor((Math.max(0, Math.min(prof.safeMa, maxMaAvg) - idleMa) / Math.max(0.1, avgAt100)) * 100),
      Math.floor((Math.max(0, maxMaPeak - idleMa) / Math.max(0.1, peakAt100)) * 100)
    ));
    if (s.safeModeCap) safePct = Math.min(safePct, currentSafeCap());
    s.brightnessPct = safePct;
    s.customModeCaps[n][s.pattern] = safePct;
    const sl = document.getElementById('hkSliderBright');
    if (sl) sl.value = safePct;
    syncBrightnessReadout();
    updateCodeSnippet();
    if (hostApi) hostApi.showToast(`Auto-Safe set to ${safePct}%`);
  }

  function applyLedVisuals2D() {
    const nodes = HWLab.ledDomNodes || [];
    if (!nodes.length) return;
    const s = ps();
    const st = HWLab.state;
    const isXray = st.viewMode === 'xray';
    const unlit = st.tutorialMode && (st.tutorialStepId < 20);
    const brownout = s.powerOn && s.liveVRail < 2.7;
    let gF = 1.0, bF = 1.0;
    if (s.powerOn && s.liveVRail < 3.7) {
      bF = Math.max(0.05, (s.liveVRail - 3.0) / 0.7);
      gF = Math.max(0.15, (s.liveVRail - 2.9) / 0.8);
    }

    for (let i = 0; i < nodes.length; i++) {
      const node = nodes[i];
      const col = s.ledLiveColors[i];
      if (!node || !col) continue;
      if (!s.powerOn || unlit || brownout || col.a <= 0.002) {
        node.glowCore.setAttribute('opacity', '0');
        node.halo.setAttribute('opacity', '0');
        node.hotSpot.setAttribute('opacity', '0');
        node.flange.setAttribute('stroke', brownout ? '#ef4444' : '#94a3b8');
        if (node.numLabel) node.numLabel.setAttribute('fill', '#0f172a');
        continue;
      }
      const vis = Math.min(1, Math.pow(col.a, 0.42));
      const rgb = `rgb(${col.r}, ${Math.round(col.g * gF)}, ${Math.round(col.b * bF)})`;
      node.glowCore.setAttribute('fill', rgb);
      node.glowCore.setAttribute('opacity', (vis * (isXray ? 0.76 : 0.95)).toFixed(3));
      node.halo.setAttribute('fill', rgb);
      node.halo.setAttribute('opacity', (vis * (isXray ? 0.52 : 0.86)).toFixed(3));
      node.hotSpot.setAttribute('opacity', (vis * 0.65).toFixed(3));
      node.flange.setAttribute('stroke', rgb);
      if (node.numLabel) node.numLabel.setAttribute('fill', vis > 0.42 ? '#ffffff' : '#0f172a');
    }
  }

  function updateMeters(totalMa, idleMa, activeMa, vRail) {
    const s = ps();
    const prof = POWER_PROFILES[s.powerSource];
    const n = density();
    const peakSum = getPatternPeakSum(s.pattern, n);
    const peakMa = s.powerOn ? (n * LED_IDLE_MA + MCU_IDLE_MA + peakSum * ((s.r + s.g + s.b) / 255) * 20 * (s.brightnessPct / 100)) : 0;

    const setTxt = (id, t) => { const e = document.getElementById(id); if (e) e.textContent = t; };
    setTxt('hkCurReadout', `${totalMa.toFixed(1)} mA`);
    setTxt('hkIdleMa', idleMa.toFixed(1));
    setTxt('hkActiveMa', activeMa.toFixed(1));
    setTxt('hkPeakMa', `${Math.round(peakMa)} mA`);

    const vEl = document.getElementById('hkRailV');
    const rtEl = document.getElementById('hkRuntime');
    if (vEl && rtEl) {
      if (!s.powerOn) { vEl.textContent = '0.00 V'; vEl.className = 'font-bold text-slate-400'; rtEl.textContent = '∞ (OFF)'; }
      else {
        vEl.textContent = `${vRail.toFixed(2)} V`;
        vEl.className = vRail < 2.7 ? 'font-bold text-red-400' : (vRail < 3.7 ? 'font-bold text-amber-300' : 'font-bold text-emerald-300');
        const hrs = prof.capMah / Math.max(1, totalMa);
        rtEl.textContent = hrs >= 100 ? `${Math.round(hrs)} hrs` : `${hrs.toFixed(1)} hrs`;
      }
    }
    const bar = document.getElementById('hkCurBar');
    const badge = document.getElementById('hkSafetyBadge');
    const pct = Math.min(100, (totalMa / prof.gaugeMaxMa) * 100);
    if (bar) bar.style.width = `${pct.toFixed(1)}%`;
    const sm = document.getElementById('hkSafeLine'), bm = document.getElementById('hkBurstLine');
    if (sm) sm.style.left = `${Math.min(96, (prof.safeMa / prof.gaugeMaxMa) * 100)}%`;
    if (bm) bm.style.left = `${Math.min(98, (prof.burstMa / prof.gaugeMaxMa) * 100)}%`;
    setTxt('hkLimitLbl', `Safe ≤${prof.safeMa} mA · Sag ≥${prof.burstMa} mA`);

    if (bar && badge) {
      if (!s.powerOn) {
        bar.className = 'h-full rounded-full transition-all duration-100 bg-slate-600';
        badge.className = 'text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700';
        badge.textContent = 'Standby (0 µA)';
      } else if (vRail < 2.7) {
        bar.className = 'h-full rounded-full transition-all duration-100 bg-red-500';
        badge.className = 'text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-300 border border-red-500/45';
        badge.textContent = 'Brown-Out (<2.7V)';
      } else if (vRail < 3.7) {
        bar.className = 'h-full rounded-full transition-all duration-100 bg-orange-400';
        badge.className = 'text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-300 border border-orange-500/45';
        badge.textContent = 'Blue Fade (<3.7V)';
      } else if (totalMa <= prof.safeMa) {
        bar.className = 'h-full rounded-full transition-all duration-100 bg-emerald-400';
        badge.className = 'text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/40';
        badge.textContent = 'Safe';
      } else {
        bar.className = 'h-full rounded-full transition-all duration-100 bg-amber-400';
        badge.className = 'text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/40';
        badge.textContent = 'Borderline';
      }
    }
  }

  HWLab.registerPlugin('attiny85-heart-keychain', {
    mount(container, api) {
      hostApi = api;
      rootEl = container;
      Object.assign(HWLab.state.pluginState, {
        powerOn: true,
        powerSource: 'cr2032_fresh',
        safeModeCap: true,
        pattern: 'heartbeat',
        colorOrder: 'NEO_RGB',
        colorIdx: 0,
        bootR: 255, bootG: 15, bootB: 115, bootName: 'Hot Neon Pink',
        r: 255, g: 15, b: 115,
        brightnessPct: 8,
        customModeCaps: { 12: {}, 10: {} },
        autoColorCycle: false,
        liveVRail: 4.57,
        ledLiveColors: Array.from({ length: 12 }, () => ({ r: 255, g: 15, b: 115, a: 0 })),
      });

      container.innerHTML = `
        <div class="rounded-2xl bg-slate-900/95 border border-slate-800 p-4 shadow-lg">
          <div class="flex items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div>
              <h2 class="text-sm font-bold text-white">Power, Voltage-Sag &amp; Current Safety Lab</h2>
              <p class="text-[11px] text-slate-400">100% CR2032-Safe Per-Mode Auto-Limiter + Sag Physics</p>
            </div>
            <button id="hkBtnPower" type="button" class="flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all bg-emerald-500/15 border-emerald-500/40 text-emerald-300">
              <span id="hkPowerDot" class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
              <span id="hkPowerLbl" class="text-xs font-mono font-bold">PWR: ON</span>
            </button>
          </div>
          <div class="mt-3">
            <label for="hkPowerSource" class="block text-[11px] font-mono uppercase tracking-wider text-slate-400 font-semibold mb-1.5">Power Source &amp; Cell State</label>
            <select id="hkPowerSource" class="w-full rounded-xl bg-slate-950 border border-slate-700/90 px-3 py-2 text-xs font-medium text-slate-100 cursor-pointer">
              <option value="cr2032_fresh">2× CR2032 — Fresh Cells (+ 1N4007 + 470µF)</option>
              <option value="cr2032_mid">2× CR2032 — Half-Used Cells (Everyday Sag Test)</option>
              <option value="usb_lipo">5V USB Bench Supply (or 3.7V LiPo bypassing 1N4007)</option>
            </select>
            <p id="hkPowerSpecs" class="mt-1.5 text-[11px] text-slate-400 leading-snug"></p>
          </div>
          <div class="mt-3 p-3 rounded-xl bg-slate-950/75 border border-slate-800/90 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <label class="inline-flex items-center gap-2 text-xs font-semibold text-emerald-300 cursor-pointer select-none">
                <input id="hkSafeCapCb" type="checkbox" checked class="accent-emerald-500 w-3.5 h-3.5 rounded cursor-pointer" />
                <span>Safe Mode Limiter (100% CR2032-Safe)</span>
              </label>
              <span id="hkSafeCapPill" class="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/40">Safe Cap Active: 8%</span>
            </div>
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-mono text-amber-300 font-semibold">Brightness: <span id="hkValBright" class="text-white">8% (20/255)</span></span>
              <button id="hkBtnAutoSafe" type="button" class="px-2.5 py-1 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/45 text-emerald-300 text-[11px] font-semibold transition">Auto-Safe Brightness</button>
            </div>
            <input id="hkSliderBright" type="range" min="1" max="100" value="8" class="lab-slider w-full" style="background:linear-gradient(90deg,#1e293b,#f59e0b);" />
          </div>
          <div class="mt-3 p-3 rounded-xl bg-slate-950/95 border border-slate-800 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-baseline gap-2">
                <span id="hkCurReadout" class="text-lg font-mono font-bold text-white">23.8 mA</span>
                <span class="text-[10px] font-mono text-slate-400">(Idle: <span id="hkIdleMa" class="text-slate-300">16.5</span> + RGB: <span id="hkActiveMa" class="text-pink-300">7.3</span>)</span>
              </div>
              <span id="hkSafetyBadge" class="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/40">Safe</span>
            </div>
            <div class="grid grid-cols-3 gap-1.5 text-[11px] font-mono">
              <div class="px-2 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800"><span class="block text-[9.5px] text-slate-400">Loaded V_rail</span><span id="hkRailV" class="font-bold text-emerald-300">4.57 V</span></div>
              <div class="px-2 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800"><span class="block text-[9.5px] text-slate-400">Est. Runtime</span><span id="hkRuntime" class="font-bold text-sky-300">2.1 hrs</span></div>
              <div class="px-2 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800"><span class="block text-[9.5px] text-slate-400">Peak Frame</span><span id="hkPeakMa" class="font-bold text-slate-200">45 mA</span></div>
            </div>
            <div class="relative h-3 w-full rounded-full bg-slate-800 overflow-hidden">
              <div id="hkCurBar" class="h-full rounded-full transition-all duration-100 bg-emerald-400" style="width:30%;"></div>
              <div id="hkSafeLine" class="absolute top-0 bottom-0 w-0.5 bg-emerald-200/90" style="left:40%;"></div>
              <div id="hkBurstLine" class="absolute top-0 bottom-0 w-0.5 bg-amber-300/90" style="left:66%;"></div>
            </div>
            <div class="flex justify-between text-[10px] font-mono text-slate-400"><span>0 mA</span><span id="hkLimitLbl" class="text-slate-300">Safe ≤32 mA · Sag ≥53 mA</span><span>Min V: 3.70 V</span></div>
          </div>
        </div>

        <div class="rounded-2xl bg-slate-900/95 border border-slate-800 shadow-lg overflow-hidden flex flex-col">
          <div class="grid grid-cols-3 bg-slate-950/90 border-b border-slate-800 p-1.5 gap-1">
            <button data-hktab="modes" class="hk-tab px-2 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-white">Modes (6)</button>
            <button data-hktab="pink" class="hk-tab px-2 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white">Color &amp; Pink Lab</button>
            <button data-hktab="sketch" class="hk-tab px-2 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white">ATtiny85 Sketch</button>
          </div>
          <div id="hktab-modes" class="hk-panel p-4 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">6 CR2032-Safe Modes</span>
              <div class="flex items-center gap-1.5">
                <button id="hkSimMode" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-mono text-purple-300 border border-purple-500/30">MODE Btn</button>
                <button id="hkSimColor" class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-[11px] font-mono text-pink-300 border border-pink-500/30">COLOR Btn</button>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-2">
              ${[
                ['heartbeat', '1. Heartbeat Pulse', 'Realistic lub-dub double-thump.'],
                ['sparkle', '2. Pink Sparkle', 'Low-duty glints — brightest!'],
                ['chase', '3. Clockwise Chase', '3-LED glowing tail around rim.'],
                ['twincomets', '4. Twin Comets', 'Two opposite 3-LED comets.'],
                ['symfill', '5. Symmetric Fill', 'Tip 0 up both halves to Dip.'],
                ['solid', '6. Solid Glow', 'All LEDs steady (auto-capped).'],
              ].map(([id, title, desc], i) => `
                <button data-pattern="${id}" class="hk-pattern-btn text-left p-2.5 rounded-xl border transition ${i === 0 ? 'bg-pink-500/15 border-pink-500/55 text-pink-100' : 'bg-slate-950/75 border-slate-800 text-slate-200 hover:border-slate-700'}">
                  <div class="flex items-center justify-between mb-0.5"><span class="text-xs font-bold">${title}</span><span id="hkCap-${id}" class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300">Cap</span></div>
                  <p class="text-[11px] text-slate-400">${desc}</p>
                </button>
              `).join('')}
            </div>
            <div class="p-3 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2">
              <div class="flex items-center gap-2.5">
                <span id="hkAnimDot" class="w-5 h-5 rounded-full border border-white/30" style="background:rgb(255,15,115);"></span>
                <div><div id="hkAnimName" class="text-xs font-semibold text-white">Hot Neon Pink</div><div id="hkAnimRgb" class="text-[10px] font-mono text-slate-400">RGB(255, 15, 115) · #FF0F73</div></div>
              </div>
              <label class="inline-flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer"><input id="hkAutoCycle" type="checkbox" class="accent-pink-500 rounded" /><span>Color Cycle</span></label>
            </div>
          </div>

          <div id="hktab-pink" class="hk-panel hidden p-4 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">Calibrated Pink Shade Lab</span>
              <div class="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-slate-950 border border-slate-800">
                <span id="hkLiveSwatch" class="w-4 h-4 rounded-full border border-white/30" style="background:rgb(255,15,115);"></span>
                <span id="hkLiveHex" class="text-[11px] font-mono text-slate-200">#FF0F73</span>
              </div>
            </div>
            <div id="hkPinkGrid" class="grid grid-cols-2 gap-1.5"></div>
            <div id="hkAltGrid" class="grid grid-cols-3 gap-1.5"></div>
            <div class="space-y-2 p-3 rounded-xl bg-slate-950/80 border border-slate-800">
              <div><div class="flex justify-between text-xs"><span class="font-mono text-red-400">R</span><span id="hkValR" class="font-mono">255</span></div><input id="hkSliderR" type="range" min="0" max="255" value="255" class="lab-slider w-full" style="background:linear-gradient(90deg,#1e293b,#ef4444);" /></div>
              <div><div class="flex justify-between text-xs"><span class="font-mono text-emerald-400">G</span><span id="hkValG" class="font-mono">15</span></div><input id="hkSliderG" type="range" min="0" max="255" value="15" class="lab-slider w-full" style="background:linear-gradient(90deg,#1e293b,#10b981);" /></div>
              <div><div class="flex justify-between text-xs"><span class="font-mono text-sky-400">B</span><span id="hkValB" class="font-mono">115</span></div><input id="hkSliderB" type="range" min="0" max="255" value="115" class="lab-slider w-full" style="background:linear-gradient(90deg,#1e293b,#38bdf8);" /></div>
            </div>
          </div>

          <div id="hktab-sketch" class="hk-panel hidden p-4 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-300 font-mono">ATtiny85 Integer Sketch (.ino)</span>
              <button id="hkCopyCode" type="button" class="px-3 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-500 text-white text-xs font-semibold">Copy Full Sketch</button>
            </div>
            <div class="grid grid-cols-2 gap-1.5">
              <button data-order="NEO_RGB" class="hk-order-btn px-2 py-1.5 rounded-lg text-[11px] font-mono font-semibold bg-pink-600 text-white">NEO_RGB (Verified Kit)</button>
              <button data-order="NEO_GRB" class="hk-order-btn px-2 py-1.5 rounded-lg text-[11px] font-mono font-semibold bg-slate-900 text-slate-300 border border-slate-800">NEO_GRB (Worldsemi)</button>
            </div>
            <pre id="hkCodeSnippet" class="p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-200 overflow-x-auto max-h-[380px] overflow-y-auto leading-relaxed whitespace-pre"></pre>
          </div>
        </div>
      `;

      // Bind interactive controls
      document.getElementById('hkPowerSpecs').innerHTML = POWER_PROFILES.cr2032_fresh.specsHtml;
      document.getElementById('hkBtnPower').addEventListener('click', togglePower);
      document.getElementById('hkPowerSource').addEventListener('change', (e) => {
        const s = ps();
        s.powerSource = e.target.value;
        document.getElementById('hkPowerSpecs').innerHTML = POWER_PROFILES[s.powerSource].specsHtml;
        const capCb = document.getElementById('hkSafeCapCb');
        if (s.powerSource === 'usb_lipo') {
          s.safeModeCap = false; capCb.checked = false;
        } else {
          s.safeModeCap = true; capCb.checked = true;
          s.customModeCaps = { 12: {}, 10: {} };
          s.brightnessPct = currentSafeCap();
          document.getElementById('hkSliderBright').value = s.brightnessPct;
        }
        syncBrightnessReadout();
        updateCodeSnippet();
        api.renderBoard();
      });
      document.getElementById('hkSafeCapCb').addEventListener('change', (e) => {
        const s = ps();
        s.safeModeCap = e.target.checked;
        if (s.safeModeCap) {
          s.customModeCaps = { 12: {}, 10: {} };
          s.brightnessPct = currentSafeCap();
          document.getElementById('hkSliderBright').value = s.brightnessPct;
        }
        syncBrightnessReadout();
        updateCodeSnippet();
      });
      document.getElementById('hkSliderBright').addEventListener('input', (e) => {
        const s = ps();
        let val = Number(e.target.value);
        if (s.safeModeCap) { const cap = currentSafeCap(); if (val > cap) { val = cap; e.target.value = cap; } }
        s.brightnessPct = val;
        if (val === currentSafeCap()) delete s.customModeCaps[density()][s.pattern];
        else s.customModeCaps[density()][s.pattern] = val;
        syncBrightnessReadout();
        updateCodeSnippet();
      });
      document.getElementById('hkBtnAutoSafe').addEventListener('click', applyAutoSafe);
      document.getElementById('hkSimMode').addEventListener('click', cyclePattern);
      document.getElementById('hkSimColor').addEventListener('click', cycleColor);
      document.getElementById('hkAutoCycle').addEventListener('change', (e) => { ps().autoColorCycle = e.target.checked; });

      container.querySelectorAll('.hk-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          const target = tab.dataset.hktab;
          container.querySelectorAll('.hk-tab').forEach((t) => {
            t.className = t.dataset.hktab === target
              ? 'hk-tab px-2 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-white'
              : 'hk-tab px-2 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white';
          });
          container.querySelectorAll('.hk-panel').forEach((p) => p.classList.toggle('hidden', p.id !== `hktab-${target}`));
        });
      });

      container.querySelectorAll('.hk-pattern-btn').forEach((b) => {
        b.addEventListener('click', () => setPattern(b.dataset.pattern));
      });

      const onRgb = () => {
        const s = ps();
        s.autoColorCycle = false;
        document.getElementById('hkAutoCycle').checked = false;
        s.colorIdx = 0;
        setColor(Number(document.getElementById('hkSliderR').value), Number(document.getElementById('hkSliderG').value), Number(document.getElementById('hkSliderB').value), null, true);
      };
      ['hkSliderR', 'hkSliderG', 'hkSliderB'].forEach((id) => document.getElementById(id).addEventListener('input', onRgb));

      container.querySelectorAll('.hk-order-btn').forEach((b) => {
        b.addEventListener('click', () => {
          ps().colorOrder = b.dataset.order;
          container.querySelectorAll('.hk-order-btn').forEach((o) => {
            o.className = o.dataset.order === ps().colorOrder
              ? 'hk-order-btn px-2 py-1.5 rounded-lg text-[11px] font-mono font-semibold bg-pink-600 text-white'
              : 'hk-order-btn px-2 py-1.5 rounded-lg text-[11px] font-mono font-semibold bg-slate-900 text-slate-300 border border-slate-800';
          });
          updateCodeSnippet();
        });
      });

      document.getElementById('hkCopyCode').addEventListener('click', () => {
        const txt = document.getElementById('hkCodeSnippet').textContent;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).then(() => api.showToast(`Copied ${density()}-LED ATtiny85 sketch!`)).catch(() => api.showToast('Select sketch text to copy.'));
        } else {
          api.showToast('Select sketch text to copy.');
        }
      });

      syncModeCapBadges();
      renderPresetButtons();
      syncBrightnessReadout();
      updateCodeSnippet();
    },

    unmount() {
      rootEl = null;
      hostApi = null;
    },

    onVariantChanged() {
      const s = ps();
      syncModeCapBadges();
      const cap = currentSafeCap();
      const custom = s.customModeCaps[density()]?.[s.pattern];
      s.brightnessPct = s.safeModeCap ? (typeof custom === 'number' ? Math.min(custom, cap) : cap) : (typeof custom === 'number' ? custom : cap);
      const sl = document.getElementById('hkSliderBright');
      if (sl) sl.value = s.brightnessPct;
      syncBrightnessReadout();
      updateCodeSnippet();
    },

    onPartClick(part, action) {
      if (action === 'modeButton') cyclePattern();
      else if (action === 'colorButton') cycleColor();
      else if (action === 'powerSwitch') togglePower();
    },

    onFrame(ts) {
      const s = ps();
      if (!s || !s.ledLiveColors) return;
      const ms = Math.floor(ts);
      const t = ts * 0.001;
      const n = density();
      const half = n / 2;
      const brightFactor = s.brightnessPct / 100;
      const prof = POWER_PROFILES[s.powerSource];

      let baseR = s.r, baseG = s.g, baseB = s.b;
      if (s.autoColorCycle && s.powerOn) {
        const c = hslToRgb((325 + Math.sin(t * 0.45) * 45 + t * 18) % 360, 0.94, 0.53);
        baseR = c.r; baseG = c.g; baseB = c.b;
      }

      let activeRgbMa = 0;
      for (let i = 0; i < n; i++) {
        let level = 0;
        const symDist = Math.min(i, n - i);
        if (!s.powerOn) level = 0;
        else if (s.pattern === 'heartbeat') {
          const p = ms % 1350;
          level = p < 180 ? (32 + Math.sin((p / 180) * Math.PI) * 223) / 255 : (p >= 260 && p < 460 ? (32 + Math.sin(((p - 260) / 200) * Math.PI) * 170) / 255 : 32 / 255);
        } else if (s.pattern === 'symfill') {
          const step = Math.floor(ms / 130) % (half + 6);
          level = (symDist <= step && step <= half + 3) ? 1.0 : (20 / 255);
        } else if (s.pattern === 'twincomets') {
          const h1 = (ms / 95) % n, h2 = (h1 + half) % n;
          const d1 = (h1 - i + n) % n, d2 = (h2 - i + n) % n;
          level = Math.max(d1 < 3 ? (1 - d1 / 3) : 14 / 255, d2 < 3 ? (1 - d2 / 3) : 14 / 255);
        } else if (s.pattern === 'sparkle') {
          const phase = ((ms / 45) + i * 19) % 64;
          level = phase < 16 ? (10 + Math.pow(Math.max(0, Math.sin((phase / 16) * Math.PI)), 4) * 245) / 255 : 10 / 255;
        } else if (s.pattern === 'chase') {
          const d = (((ms / 90) % n) - i + n) % n;
          level = d < 3 ? (1 - d / 3) : 10 / 255;
        } else level = 1.0;

        const eff = level * brightFactor;
        s.ledLiveColors[i] = { r: baseR, g: baseG, b: baseB, a: eff };
        if (s.powerOn) activeRgbMa += ((baseR + baseG + baseB) / 255) * 20 * eff;
      }

      const idleMa = s.powerOn ? (n * LED_IDLE_MA + MCU_IDLE_MA) : 0;
      const instantTotal = idleMa + activeRgbMa;
      const instantV = s.powerOn ? Math.max(0, prof.voc - (instantTotal / 1000) * prof.rInt - prof.vDiode) : 0;
      s.liveVRail = instantV;
      if (!s.powerOn) { smoothedActiveMa = 0; smoothedTotalMa = 0; smoothedVRail = 0; }
      else {
        smoothedActiveMa = smoothedActiveMa * 0.88 + activeRgbMa * 0.12;
        smoothedTotalMa = smoothedTotalMa * 0.88 + instantTotal * 0.12;
        smoothedVRail = smoothedVRail * 0.85 + instantV * 0.15;
      }
      applyLedVisuals2D();
      if (ts - lastMeterUpdate > 95) {
        lastMeterUpdate = ts;
        updateMeters(smoothedTotalMa, idleMa, smoothedActiveMa, smoothedVRail);
      }
    },

    getLiveLedRgb3D(ledIdx, ambientLight) {
      const s = ps();
      const st = HWLab.state;
      const unlit = st.tutorialMode && (st.tutorialStepId < 20);
      const col = s.ledLiveColors && s.ledLiveColors[ledIdx];
      const vRail = s.liveVRail;
      const brownout = s.powerOn && vRail < 2.7;
      if (unlit || !s.powerOn || brownout || !col || col.a <= 0.004) {
        return { r: 0.89, g: 0.92, b: 0.95, rawR: 220, rawG: 230, rawB: 240, vis: 0, brownout };
      }
      let gF = 1.0, bF = 1.0;
      if (vRail < 3.7) { bF = Math.max(0.05, (vRail - 3.0) / 0.7); gF = Math.max(0.15, (vRail - 2.9) / 0.8); }
      const vis = Math.min(1, Math.pow(col.a, 0.38) * (0.76 + (1 - ambientLight) * 0.54));
      return {
        r: 0.89 * (1 - vis) + (col.r / 255) * vis,
        g: 0.92 * (1 - vis) + ((col.g * gF) / 255) * vis,
        b: 0.95 * (1 - vis) + ((col.b * bF) / 255) * vis,
        rawR: Math.round(col.r), rawG: Math.round(col.g * gF), rawB: Math.round(col.b * bF),
        vis, brownout: false,
      };
    },

    renderCalipers3D(drawCaliper, { board, halfT, ledAnchors, backFacing }) {
      if (ledAnchors.length > 1) {
        const n = ledAnchors.length;
        for (let i = 0; i < n; i++) {
          const a = ledAnchors[i], b = ledAnchors[(i + 1) % n];
          const d = HWLab.distMm(board, [a.part.props.blockCol, a.part.props.blockRow], [b.part.props.blockCol, b.part.props.blockRow]);
          drawCaliper([a.x, a.y, a.baseZ + 1.0], [b.x, b.y, b.baseZ + 1.0], `${d.toFixed(2)} mm`, '#34d399');
        }
        const l0 = ledAnchors[0];
        drawCaliper([l0.x + 3.6, l0.y, halfT], [l0.x + 3.6, l0.y, l0.baseZ], '+3.00 mm', '#38bdf8', 26, 0);
      }
      if (backFacing) drawCaliper([-14, 6.5, -halfT - 2.5], [-14, -6.5, -halfT - 2.5], '13.00 mm Bay', '#fbbf24', -34, 0);
    },
  });
})(window.HWLab);
