(function (Sim) {
  'use strict';

  /** Generate pure-integer ATtiny85 Arduino sketch matching live Simulator settings. */
  function generateSketch(density, r, g, b, colorOrder, opts = {}) {
    const n = density;
    const half = n / 2;
    const hex = `#${[r, g, b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;

    const defaultPcts = Sim.MODE_SAFE_PCT[n];
    const customCaps = opts.customCaps || {};
    const powerSource = opts.powerSource || 'cr2032_fresh';
    const enforceSafe = opts.safeModeCap !== undefined ? opts.safeModeCap : false;
    const modePcts = Sim.PATTERNS.map(p => {
      if (typeof customCaps[p] === 'number') {
        return enforceSafe ? Math.min(customCaps[p], defaultPcts[p]) : customCaps[p];
      }
      return defaultPcts[p];
    });
    const modeBytes = modePcts.map(pct => Math.max(1, Math.min(255, Math.round((pct / 100) * 255))));
    const modeCapList = modeBytes.join(', ');
    const isDefaultCaps = Sim.PATTERNS.every((p, i) => modePcts[i] === defaultPcts[p]);

    const capHeaderNote = isDefaultCaps
      ? `// Verified avg <= 32 mA (Fresh V_rail >= 4.34 V avg, >= 3.90 V peak, 0 brownouts)`
      : `// Customized via Simulator (${Sim.POWER_PROFILES[powerSource]?.name || powerSource})`;

    const palette = Sim.getFirmwarePalette(r, g, b, opts.bootName);
    const paletteLines = palette.map((c, idx) => {
      const rgbStr = `{${String(c.r).padStart(3, ' ')}, ${String(c.g).padStart(2, ' ')}, ${String(c.b).padStart(3, ' ')}}`;
      const suffix = idx < palette.length - 1 ? ',' : ' ';
      const lbl = idx === 0 ? `${c.name} (${hex})` : c.name;
      return `  ${rgbStr}${suffix} // ${idx}: ${lbl}`;
    }).join('\n');

    return `// =========================================================================
// ${n}-LED Clean-Front Heart Keychain — ATtiny85-20PU @ 8 MHz (Internal)
// IMPORTANT BEFORE UPLOADING:
//   In Arduino IDE (ATTinyCore):
//     Clock = "8 MHz (internal)", B.O.D. Level = "B.O.D. Enabled (2.7V)",
//     then run Tools -> Burn Bootloader ONCE on a brand-new chip!
// Back-Socketed Pinout (DIP-8 Socket @ 06I-09L, accessible between CR2032s):
//   Pin 5 (PB0 @ 09L -> Front bridge 10L) -> 330R (10I-10L) -> LED 0 DIN (08P)
//   Pin 2 (PB3 @ 07I -> Front bridge 07H) -> MODE Button (01R-04T) -> GND
//   Pin 3 (PB4 @ 08I -> Front bridge 08H) -> COLOR Button (11R-14T) -> GND
// =========================================================================
#include <Adafruit_NeoPixel.h>

#define DATA_PIN       0   // ATtiny85 PB0 (Physical Pin 5 @ 09L)
#define MODE_BTN_PIN   3   // ATtiny85 PB3 (Physical Pin 2 @ 07I)
#define COLOR_BTN_PIN  4   // ATtiny85 PB4 (Physical Pin 3 @ 08I)
#define NUM_LEDS      ${n}   // LED 0 = Tip, LED ${half} = Dip, mirror(i) = ${n} - i

// Verify Color(255,0,0) on breadboard first:
//   This kit's Makers Electronics LEDs / PL9823 / APA106 = NEO_RGB
//   Standard Worldsemi WS2812D-F5                        = NEO_GRB
Adafruit_NeoPixel strip(NUM_LEDS, DATA_PIN, ${colorOrder} + NEO_KHZ800);

// 100% CR2032-Safe Per-Mode Brightness Caps (out of 255):
${capHeaderNote}
// 0:Heartbeat(${modePcts[0]}%), 1:Sparkle(${modePcts[1]}%), 2:Chase(${modePcts[2]}%), 3:Twin Comets(${modePcts[3]}%), 4:SymFill(${modePcts[4]}%), 5:Solid(${modePcts[5]}%)
const uint8_t MODE_CAP[6] = {${modeCapList}};

// Index 0 is ALWAYS your chosen signature Pink (${hex})
const uint8_t PALETTE[][3] = {
${paletteLines}
};
const uint8_t NUM_COLORS = sizeof(PALETTE) / 3;

// 16-step half-sine lookup table (0..255) — pure integer math!
const uint8_t SIN16[16] = {
  0, 50, 98, 142, 180, 212, 236, 250, 255, 250, 236, 212, 180, 142, 98, 50
};

uint8_t modeIdx  = 0; // Boots on Heartbeat Pulse
uint8_t colorIdx = 0; // Always boots on Pink (index 0)

bool modeStable  = HIGH, modeRaw  = HIGH;
bool colorStable = HIGH, colorRaw = HIGH;
uint32_t modeEdgeTime  = 0;
uint32_t colorEdgeTime = 0;
uint32_t lastFrame     = 0;

// True single-stage integer scaling (no intermediate >> 8 truncation):
// Preserves dim backgrounds and accurate Pink R:G:B ratios at CR2032 caps.
uint32_t scaledColor(uint8_t lvl) {
  uint16_t prod = (uint16_t)lvl * MODE_CAP[modeIdx];
  uint8_t rr = (uint8_t)(((uint32_t)PALETTE[colorIdx][0] * prod + 32768UL) >> 16);
  uint8_t gg = (uint8_t)(((uint32_t)PALETTE[colorIdx][1] * prod + 32768UL) >> 16);
  uint8_t bb = (uint8_t)(((uint32_t)PALETTE[colorIdx][2] * prod + 32768UL) >> 16);
  return strip.Color(rr, gg, bb);
}

// Stable-state debouncer (35 ms): rejects both press bounce and release bounce
void pollButtons(uint32_t now) {
  bool m = digitalRead(MODE_BTN_PIN);
  if (m != modeRaw) {
    modeRaw = m;
    modeEdgeTime = now;
  }
  if ((now - modeEdgeTime) >= 35 && m != modeStable) {
    modeStable = m;
    if (modeStable == LOW) {
      modeIdx = (modeIdx + 1) % 6;
    }
  }

  bool c = digitalRead(COLOR_BTN_PIN);
  if (c != colorRaw) {
    colorRaw = c;
    colorEdgeTime = now;
  }
  if ((now - colorEdgeTime) >= 35 && c != colorStable) {
    colorStable = c;
    if (colorStable == LOW) {
      colorIdx = (colorIdx + 1) % NUM_COLORS;
    }
  }
}

void setup() {
  pinMode(MODE_BTN_PIN, INPUT_PULLUP);
  pinMode(COLOR_BTN_PIN, INPUT_PULLUP);
  strip.begin();
  strip.setBrightness(255); // Keep 255; scaling happens cleanly in scaledColor()
  strip.clear();
  strip.show();
}

void loop() {
  uint32_t ms = millis();
  pollButtons(ms);
  if ((ms - lastFrame) < 20) return; // Non-blocking 50 FPS frame pacing
  lastFrame = ms;

  for (uint8_t i = 0; i < NUM_LEDS; i++) {
    uint8_t sym = (i <= ${half}) ? i : (NUM_LEDS - i);
    uint8_t lvl = 0;

    switch (modeIdx) {
      case 0: { // Heartbeat Pulse (lub-dub)
        uint16_t p = ms % 1350;
        if (p < 180) {
          lvl = 32 + (((uint16_t)SIN16[(p * 16) / 180] * 223) >> 8);
        } else if (p >= 260 && p < 460) {
          lvl = 32 + (((uint16_t)SIN16[((p - 260) * 16) / 200] * 170) >> 8);
        } else {
          lvl = 32;
        }
        break;
      }
      case 1: { // Pink Sparkle (64-step low-duty twinkle — brightest for CR2032!)
        uint8_t idx = ((uint8_t)(ms / 45) + i * 19) & 0x3F;
        if (idx < 16) {
          uint8_t w = SIN16[idx];
          uint16_t sq = ((uint16_t)w * w) >> 8;
          lvl = 10 + ((((sq * sq) >> 8) * 245) >> 8);
        } else {
          lvl = 10;
        }
        break;
      }
      case 2: { // Clockwise Chase (3-LED tail)
        uint8_t h = (ms / 90) % NUM_LEDS;
        uint8_t d = (h + NUM_LEDS - i) % NUM_LEDS;
        lvl = (d < 3) ? (uint8_t)(255 - d * 85) : 10;
        break;
      }
      case 3: { // Twin Comets (180 deg apart, 3-LED tails)
        uint8_t h1 = (ms / 95) % NUM_LEDS;
        uint8_t h2 = (h1 + ${half}) % NUM_LEDS;
        uint8_t d1 = (h1 + NUM_LEDS - i) % NUM_LEDS;
        uint8_t d2 = (h2 + NUM_LEDS - i) % NUM_LEDS;
        uint8_t l1 = (d1 < 3) ? (uint8_t)(255 - d1 * 85) : 14;
        uint8_t l2 = (d2 < 3) ? (uint8_t)(255 - d2 * 85) : 14;
        lvl = (l1 > l2) ? l1 : l2;
        break;
      }
      case 4: { // Symmetric Fill (Tip 0 -> Dip ${half})
        uint8_t step = (ms / 130) % (${half} + 6);
        lvl = (sym <= step && step <= ${half} + 3) ? 255 : 20;
        break;
      }
      case 5: { // Solid Glow (Safe Cap Applied)
        lvl = 255;
        break;
      }
    }
    strip.setPixelColor(i, scaledColor(lvl));
  }
  strip.show();
}`;
  }

  function updateCodeSnippet() {
    const { density, bootR, bootG, bootB, bootName, colorOrder, customModeCaps, powerSource, safeModeCap } = Sim.state;
    const codeEl = document.getElementById('codeSnippet');
    if (codeEl) {
      codeEl.textContent = generateSketch(density, bootR, bootG, bootB, colorOrder, {
        bootName,
        customCaps: customModeCaps[density] || {},
        powerSource,
        safeModeCap,
      });
    }
  }

  Sim.generateSketch = generateSketch;
  Sim.updateCodeSnippet = updateCodeSnippet;
})(window.HeartSim = window.HeartSim || {});
