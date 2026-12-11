# Hardware Lab — Canonical `project.json` Schema & Plugin Contract

Every project in `projects/<project-id>/project.json` conforms to `schemaVersion: 1`. A pure declarative `project.json` renders in 2D SVG, 3D WebGL CAD (with zero-gap wire routing and Explode Z-stack), Pad/Wire Inspector, Build Studio, and built-in BOM/Wire Overview with **zero custom JavaScript**.

---

## 1. Top-Level Structure

```json
{
  "schemaVersion": 1,
  "id": "my-project",
  "meta": {
    "title": "My Hardware Project",
    "switcherLabel": "My Project (20×28)",
    "subtitle": "Short description shown under the top header",
    "badge": "20×28 Perfboard",
    "accent": "#22d3ee",
    "evidenceLevel": "NOT_TESTED",
    "difficulty": "Beginner",
    "defaultAmbientLight": 0.55
  },
  "board": { ... },
  "variants": [ { "id": "default", "label": "Standard", "default": true } ],
  "nets": [ { "id": "vcc", "label": "VCC", "sublabel": "Red 28 AWG", "color": "#ef4444", "defaultVisible": true } ],
  "cameraPresets3d": [ { "id": "iso", "label": "Iso", "yaw": 0.44, "pitch": 0.26, "dist": 160, "tx": 0, "ty": 0, "tz": 0 } ],
  "explodeLayers": { "frontControls": 10.0, "backWires": -5.5, "backParts": -10.5 },
  "layerToggles3d": [ { "id": "holders", "label": "Battery Pack", "default": true, "accent": "amber" } ],
  "parts": [ ... ],
  "frontBridges": [ ... ],
  "wires": [ ... ],
  "bom": [ { "qty": 1, "part": "...", "spec": "...", "notes": "..." } ],
  "steps": [ ... ]
}
```

---

## 2. Board & Silkscreen Conventions (`board`)

- `cols`, `rows`, `pitchMm` (`2.54`), `widthMm`, `heightMm`, `thicknessMm` (`1.60`).
- `silkscreen.style`:
  - `"grid-cr"` — standard numbered perfboard (`C01..C31`, `R01..R46`).
  - `"py-alpha-num"` — lettered rows (`A..T`) + numbered cols (`01..14`), supporting reversed Back rows (`backRowLabels: T..A`), factory misprints (`backColQuirks`), `ovalEdgePads: true`, and cyan Back `REF` row strip.
- `mountingHoles[]`: `{ "id": "MH_TL", "col": 2, "row": 2, "drillMm": 2.2, "odMm": 3.4 }` OR corner offset `{ "corner": "TL", "offsetMm": 2.5 }`.
- `enclosure` (optional): `{ "widthMm", "heightMm", "thicknessMm", "layers": [...], "rearZones": { ... } }` — automatically validated for Z-stackup contiguity by `tools/verify_project.py`.

---

## 3. Built-In Component Library (`part.type`)

All component footprints render automatically in **both 2D SVG and 3D WebGL** (`engine/components/`):

### Through-Hole Components (`engine/components/through_hole.js`)
| `type` | Physical Footprint | Key `props` |
| :--- | :--- | :--- |
| `tactile-switch` | `6×6` or `12×12 mm` through-hole push button (2-pin or 4-pin) | `bodyMm`, `totalH`, `capLabel`, `accentColor`, `centerCoord`, `clickAction` |
| `slide-switch` | 3-pin SPDT slide switch (`SS12D00G3`) | `clickAction` |
| `led-5mm-rgb` | 5 mm diffused RGB LED (`WS2812D-F5`) on `+3.0 mm` splayed standoff | `ledIndex`, `blockCol`, `blockRow`, `standoffMm` |
| `dip-ic` | DIP IC socket + step-gated removable IC chip | `socketLengthMm`, `socketWidthMm`, `chipLabel`, `chipInsertStep`, `chipExplodeLayer` |
| `cap-ceramic` | Standing upright ceramic disc cap (`100 nF / 104`) | `codeLabel` |
| `resistor-axial` | 1/4 W axial resistor with color bands + wire clearance obstacle | `bodyColor`, `bandColors` |
| `diode-axial` | DO-41 axial diode (`1N4007`) with cathode band | — |
| `cap-electrolytic` | Radial electrolytic cap (upright or step-gated 90° fold) | `diameterMm`, `lengthMm`, `foldStep` |
| `wire-pad-pair` | Dedicated solder wire pad pair (`BATT+`/`BATT−`) + optional test pigtails | `posLabel`, `negLabel`, `flyingPigtailSteps` |
| `battery-cr2032-pack` | Twin 23 mm CR2032 holders + Kapton shield (or USB bench pack) | `kaptonStep` |
| `acrylic-armor` | Clear laser-cut rear acrylic armor + M2 bolts & hex nuts | `gapMm`, `thicknessMm`, `mountXMm`, `mountYMm` |

### Breakout & Carrier Modules (`engine/components/modules.js`)
| `type` | Physical Footprint | Key `props` |
| :--- | :--- | :--- |
| `devkit-carrier` | Dual-header MCU carrier (`ESP32-S3-DevKitC-1`, 2×22 pins, RF shield, USB-C, glowing forbidden-pin beacons) | `colsSpan`, `rowsSpan`, `widthMm`, `heightMm`, `headerHeightMm`, `rfLabel`, `boardLabel`, `forbiddenPins` |
| `tft-module` | SPI TFT display module (`2.4" ST7789 320×240`) + soldered header | `centerCoord`, `pcbWidthMm`, `pcbHeightMm`, `activeWidthMm`, `activeHeightMm`, `screenLabel` |
| `microsd-breakout` | 6-pin SPI MicroSD breakout + metal spring card cage | `colsSpan`, `rowsSpan`, `widthMm`, `heightMm` |
| `boost-module` | 5V step-up boost converter PCB (`PowerBoost 1000` / `TPS61022`) | `colsSpan`, `rowsSpan`, `widthMm`, `heightMm` |
| `battery-aa-pack` | `2×AA` or `3×AA` NiMH holder + optional Z/Y collision clash highlight | `cellCount`, `centerCoord`, `widthMm`, `heightMm`, `depthMm`, `collisionWarning` |

> Any unrecognized `part.type` falls back cleanly to a generic bounding box from its `pins[]`, and plugins can register brand-new custom footprints via `HWLab.Components.register('my-type', { render2D, render3D })`.

---

## 4. Wires & Build Studio Steps

- **Wires (`wires[]`)**: `{ id, net, side, color, colorName, awg (26|28|30), stepInstalled, variant?, optionalGroup?, splitAtPads?, fromLabel, toLabel, points: [[col, row], ...], notes }`.
  - Both 2D SVG and 3D WebGL derive directly from `points`, guaranteeing zero visual drift.
  - 3D WebGL routes every wire with exact parametric bare-copper stripping (`+0.16 mm` overlap inside the PVC sleeve = `0.000 mm` air gap) and smooth crossing arches.
- **Steps (`steps[]`)**: `{ id, phase, title, side, variant?, tools, instr, tip, expect, wireNet?, focusPartType?, camera3d?, optionalPractice?: { title, bodyHtml }, polarityBadge?: { label, tone }, holes: [{ coord, label, color }], checkItems: [...] }`.

---

## 5. Optional Project Plugin Contract (`projects/<id>/plugin.js`)

Register via `HWLab.registerPlugin('<project-id>', { ... })`. All methods are optional:

| Hook | Purpose |
| :--- | :--- |
| `mount(container, api)` | Render custom interactive right-hand sidebar labs (power calculators, firmware codegen, Z-stackup analyzers). |
| `unmount()` | Clean up plugin references before switching projects. |
| `onVariantChanged(variantId, project)` | React to header variant switches (e.g. `12led`/`10led` or `2xaa_safe`/`3xaa_clash`). |
| `onPartClick(part, action)` | Handle direct 2D/3D clicks on interactive parts (e.g. toggling power switches or cycling modes). |
| `onFrame(ts)` | Per-frame 60 FPS simulation tick (e.g. LED animations & voltage-sag physics). |
| `getLiveLedRgb3D(ledIdx, ambientLight)` | Return live `{ r, g, b, rawR, rawG, rawB, vis, brownout }` for 3D WebGL dynamic LED point lights & bloom. |
| `renderCalipers3D(drawCaliper, ctx)` | Draw project-specific 3D mm calipers when `Clearance` is enabled. |
| `formatTooltip(item, ctx)` / `formatInspector(item, ctx)` | Override or enrich hover tooltips and inspector panels for specialized components. |
