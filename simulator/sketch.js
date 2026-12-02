(function (Sim) {
  'use strict';

  /** Generate pure-integer ATtiny85 Arduino sketch for the given parameters. */
  function generateSketch(density, r, g, b, colorOrder) {
    const n = density;
    const half = n / 2;
    const hex = `#${[r, g, b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
    const modeCapList = n === 12
      ? '41, 71, 82, 61, 36, 20'
      : '51, 87, 97, 71, 46, 26';

    return `// =========================================================================
// ${n}-LED Clean-Front Heart Keychain — ATtiny85-20PU @ 8 MHz (Internal)
// IMPORTANT BEFORE UPLOADING:
//   In Arduino IDE (ATTinyCore): Clock = "8 MHz (internal)",
//   then run Tools -> Burn Bootloader ONCE on a brand-new chip!
// Back-Socketed Pinout (DIP-8 Socket @ 06I-09L, accessible between CR2032s):
//   Pin 5 (PB0 @ 09L) -> 330R (10I-10L) -> LED 0 Bottom Tip DIN (08P)
//   Pin 2 (PB3 @ 07I) -> MODE Button (01R-03T) -> GND
//   Pin 3 (PB4 @ 08I) -> COLOR Button (12R-14T) -> GND
// =========================================================================
#include <Adafruit_NeoPixel.h>

#define DATA_PIN       0   // ATtiny85 PB0 (Physical Pin 5 @ 09L)
#define MODE_BTN_PIN   3   // ATtiny85 PB3 (Physical Pin 2 @ 07I)
#define COLOR_BTN_PIN  4   // ATtiny85 PB4 (Physical Pin 3 @ 08I)
#define NUM_LEDS      ${n}   // LED 0 = Tip, LED ${half} = Dip, mirror(i) = ${n} - i

// Verify on breadboard first: 5mm WS2812D-F5/PL9823 = NEO_RGB; clones = NEO_GRB
Adafruit_NeoPixel strip(NUM_LEDS, DATA_PIN, ${colorOrder} + NEO_KHZ800);

// 100% CR2032-Safe Per-Mode Brightness Caps (out of 255):
// 0:Heartbeat, 1:Pink Sparkle, 2:Clockwise Chase, 3:Twin Comets, 4:SymFill, 5:Solid
const uint8_t MODE_CAP[6] = {${modeCapList}};

// Index 0 is ALWAYS your chosen signature Pink (${hex})
const uint8_t PALETTE[][3] = {
  {${r}, ${g}, ${b}},   // 0: Main Pink (${hex})
  {255, 55, 125}, // 1: Sakura Pastel
  {255, 0,  85},  // 2: Rose Magenta
  {235, 0,  175}, // 3: Cyber Fuchsia
  {175, 25, 255}, // 4: Lavender
  {0,  210, 255}  // 5: Ice Cyan
};
const uint8_t NUM_COLORS = sizeof(PALETTE) / 3;

// 16-step half-sine lookup table (0..255) — pure integer math!
const uint8_t SIN16[16] = {
  0, 50, 98, 142, 180, 212, 236, 250, 255, 250, 236, 212, 180, 142, 98, 50
};

uint8_t modeIdx  = 0; // Boots on Heartbeat Pulse
uint8_t colorIdx = 0; // Always boots on Pink (index 0)

bool lastModeBtn  = HIGH;
bool lastColorBtn = HIGH;
uint32_t lastModeTime  = 0;
uint32_t lastColorTime = 0;
uint32_t lastFrame     = 0;

// Single-stage integer scaling preserves clean Pink R:G:B ratios at low brightness
uint32_t scaledColor(uint8_t lvl) {
  uint8_t cap = MODE_CAP[modeIdx];
  uint16_t eff = ((uint16_t)lvl * cap) >> 8;
  uint8_t rr = ((uint16_t)PALETTE[colorIdx][0] * eff) >> 8;
  uint8_t gg = ((uint16_t)PALETTE[colorIdx][1] * eff) >> 8;
  uint8_t bb = ((uint16_t)PALETTE[colorIdx][2] * eff) >> 8;
  return strip.Color(rr, gg, bb);
}

void pollButtons(uint32_t now) {
  bool m = digitalRead(MODE_BTN_PIN);
  if (lastModeBtn == HIGH && m == LOW && (now - lastModeTime) > 180) {
    modeIdx = (modeIdx + 1) % 6;
    lastModeTime = now;
  }
  lastModeBtn = m;

  bool c = digitalRead(COLOR_BTN_PIN);
  if (lastColorBtn == HIGH && c == LOW && (now - lastColorTime) > 180) {
    colorIdx = (colorIdx + 1) % NUM_COLORS;
    lastColorTime = now;
  }
  lastColorBtn = c;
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
          lvl = 40 + (((uint16_t)SIN16[(p * 16) / 180] * 215) >> 8);
        } else if (p >= 260 && p < 460) {
          lvl = 40 + (((uint16_t)SIN16[((p - 260) * 16) / 200] * 170) >> 8);
        } else {
          lvl = 40;
        }
        break;
      }
      case 1: { // Pink Sparkle (Ultra-Low Current for CR2032!)
        uint8_t idx = ((uint8_t)(ms / 55) + i * 5) & 0x0F;
        uint8_t w = SIN16[idx];
        uint16_t sq = ((uint16_t)w * w) >> 8;
        lvl = 15 + (((sq * sq) >> 8) * 240 >> 8);
        break;
      }
      case 2: { // Clockwise Chase (3-LED tail)
        uint8_t h = (ms / 90) % NUM_LEDS;
        uint8_t d = (h + NUM_LEDS - i) % NUM_LEDS;
        lvl = (d < 3) ? (uint8_t)(255 - d * 85) : 6;
        break;
      }
      case 3: { // Twin Comets (180 deg apart)
        uint8_t h1 = (ms / 95) % NUM_LEDS;
        uint8_t h2 = (h1 + ${half}) % NUM_LEDS;
        uint8_t d1 = (h1 + NUM_LEDS - i) % NUM_LEDS;
        uint8_t d2 = (h2 + NUM_LEDS - i) % NUM_LEDS;
        uint8_t l1 = (d1 < 4) ? (uint8_t)(255 - d1 * 64) : 8;
        uint8_t l2 = (d2 < 4) ? (uint8_t)(255 - d2 * 64) : 8;
        lvl = (l1 > l2) ? l1 : l2;
        break;
      }
      case 4: { // Symmetric Fill (Tip 0 -> Dip ${half})
        uint8_t step = (ms / 130) % (${half} + 6);
        lvl = (sym <= step && step <= ${half} + 3) ? 255 : 12;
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
    const { density, r, g, b, colorOrder } = Sim.state;
    const codeEl = document.getElementById('codeSnippet');
    if (codeEl) {
      codeEl.textContent = generateSketch(density, r, g, b, colorOrder);
    }
  }

  Sim.generateSketch = generateSketch;
  Sim.updateCodeSnippet = updateCodeSnippet;
})(window.HeartSim = window.HeartSim || {});
