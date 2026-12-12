(function (HWLab) {
  'use strict';

  // =========================================================================
  // BMO ESP32-S3 HANDHELD PLUGIN
  // Provides interactive Z-Stackup & 2xAA/3xAA Collision Analyzer, Forbidden
  // Pin & Expansion toggles (two-way synced with 2D/3D!), Shared FSPI Bus
  // safety guardrails, and honest bench bring-up / datasheet caveats.
  // =========================================================================
  let mountContainer = null;
  let hostApi = null;

  function renderPanel() {
    if (!mountContainer || !hostApi) return;
    const project = hostApi.project;
    const state = hostApi.state;
    const is3xaa = state.variantId === '3xaa_clash';
    const enc = project.board.enclosure || {};
    const layers = enc.layers || [];
    const showForbidden = state.toggles3d.forbidden !== false;
    const showExpansion = Boolean(state.toggles3d.expansion);

    const layerColors = [
      '#64748b', '#38bdf8', '#10b981', '#facc15', is3xaa ? '#ef4444' : '#14b8a6', '#64748b',
    ];

    mountContainer.innerHTML = `
      <!-- 1. Z-STACKUP & PORTABLE BATTERY BAY COLLISION LAB -->
      <div class="rounded-2xl bg-slate-900/95 border ${is3xaa ? 'border-red-500/55' : 'border-slate-800'} p-4 shadow-lg space-y-3">
        <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
          <div>
            <h2 class="text-sm font-bold text-white">Z-Stackup &amp; Enclosure Clearance Lab</h2>
            <p class="text-[11px] text-slate-400">8.80 × 12.40 × 3.20 cm Shell · Stage 2 Rear XY Split</p>
          </div>
          <span class="text-[10.5px] font-mono font-bold px-2.5 py-0.5 rounded-full border ${
            is3xaa
              ? 'bg-red-500/20 text-red-200 border-red-500/60'
              : 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
          }">
            ${is3xaa ? 'COLLISION DETECTED' : '0 COLLISIONS · PASS'}
          </span>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <button type="button" data-bmo-variant="2xaa_safe" class="bmo-var-btn p-2.5 rounded-xl border text-left transition ${
            !is3xaa ? 'bg-teal-500/15 border-teal-500/40 text-white' : 'bg-slate-950/75 border-slate-800 text-slate-300 hover:border-slate-700'
          }">
            <div class="text-xs font-bold flex items-center justify-between">
              <span>2×AA NiMH Bay</span>
              <span class="text-[10px] font-mono text-emerald-300">+0.9 mm Z</span>
            </div>
            <p class="text-[10.5px] text-slate-400 mt-0.5">5.80×3.20×1.65 cm + 0.5 mm insulator</p>
          </button>

          <button type="button" data-bmo-variant="3xaa_clash" class="bmo-var-btn p-2.5 rounded-xl border text-left transition ${
            is3xaa ? 'bg-red-950/40 border-red-500/60 text-white' : 'bg-slate-950/75 border-slate-800 text-slate-300 hover:border-slate-700'
          }">
            <div class="text-xs font-bold flex items-center justify-between">
              <span>3×AA Variant Test</span>
              <span class="text-[10px] font-mono text-red-400">CLASH!</span>
            </div>
            <p class="text-[10.5px] text-slate-400 mt-0.5">5.80×4.80×1.65 cm · Hits DevKitC-1 (+1.26 cm Z)</p>
          </button>
        </div>

        ${is3xaa ? `
          <div class="p-3 rounded-xl bg-red-950/40 border border-red-500/60 text-[11px] text-red-200 leading-relaxed">
            <strong class="text-red-300">Proven Mechanical Clash (layout_3xaa_variant.json):</strong>
            Clear space below DevKitC-1 is <span class="font-mono text-white">4.61 cm</span>, so a <span class="font-mono text-white">4.80 cm</span> 3×AA pack overlaps DevKitC-1 by <span class="font-mono text-red-300 font-bold">~2.6 mm in Y</span> and exceeds the 1.74 cm rear cavity by <span class="font-mono text-red-300 font-bold">1.26 cm in Z</span> (needs 4.46 cm vs 3.20 cm shell).
          </div>
        ` : `
          <div class="p-2.5 rounded-xl bg-emerald-950/35 border border-emerald-500/35 text-[11px] text-emerald-100 leading-relaxed">
            <strong class="text-emerald-300">Clean Rear XY Split:</strong> Upper Y (<span class="font-mono">1.00–7.60 cm</span>) holds DevKitC-1 (<span class="font-mono">1.35 cm</span>, <span class="font-mono text-emerald-300">+0.39 cm</span> clear), MicroSD &amp; Boost; Lower Y (<span class="font-mono">7.80–11.80 cm</span>) holds 2×AA + <span class="font-mono">0.5 mm</span> Kapton insulator (<span class="font-mono text-emerald-300">+0.09 cm</span> Z clear).
          </div>
        `}

        <!-- 6-Layer Z-Stack Visual Bar -->
        <div class="space-y-1.5">
          <div class="flex items-center justify-between text-[10px] font-mono text-slate-400">
            <span>6-LAYER Z-AXIS BUDGET (FRONT → BACK)</span>
            <span class="text-slate-200 font-bold">${is3xaa ? '4.46 cm (OVER +1.26 cm!)' : '3.20 cm EXACT'}</span>
          </div>
          <div class="flex h-3.5 w-full rounded-lg overflow-hidden border border-slate-800 bg-slate-950">
            ${layers.map((l, i) => {
              const pct = ((l.thickness_cm || 0.2) / 3.20) * 100;
              return `<div title="${HWLab.escapeHtml(l.name)} (${l.thickness_cm} cm)" style="width:${pct.toFixed(1)}%;background:${layerColors[i % layerColors.length]};" class="h-full border-r border-slate-950/80"></div>`;
            }).join('')}
          </div>
          <div class="grid grid-cols-2 gap-1 text-[10px] font-mono text-slate-400">
            ${layers.map((l, i) => `
              <div class="flex items-center gap-1.5 truncate">
                <span class="w-2 h-2 rounded-sm shrink-0" style="background:${layerColors[i % layerColors.length]}"></span>
                <span class="truncate text-slate-300">${l.thickness_cm.toFixed(2)}cm · ${HWLab.escapeHtml(l.name.split('(')[0].trim())}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- 2. HARDWARE HARD STOPS, FORBIDDEN PINS & EXPANSION CONTROLS -->
      <div class="rounded-2xl bg-slate-900/95 border border-slate-800 p-4 shadow-lg space-y-3">
        <div class="flex items-center justify-between gap-2 pb-2 border-b border-slate-800">
          <div>
            <h2 class="text-sm font-bold text-white">Hardware Hard Stops &amp; Datasheet Audit</h2>
            <p class="text-[11px] text-slate-400">Verified vs Espressif J1/J3, pin_map.h &amp; bringup.md</p>
          </div>
          <span class="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/40">${HWLab.escapeHtml(project.meta.evidenceLevel || 'NOT_TESTED')}</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <label class="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/80 border ${showForbidden ? 'border-red-500/45' : 'border-slate-800'} cursor-pointer select-none">
            <input id="bmoChkForbidden" type="checkbox" ${showForbidden ? 'checked' : ''} class="accent-red-500 w-3.5 h-3.5 cursor-pointer" />
            <span class="text-xs font-semibold text-red-300 leading-tight">
              Forbidden Pin Beacons
              <span class="block text-[10px] font-mono text-slate-400">GPIO 0, 3, 35–37, 45, 46</span>
            </span>
          </label>

          <label class="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/80 border ${showExpansion ? 'border-orange-500/40' : 'border-slate-800'} cursor-pointer select-none">
            <input id="bmoChkExpansion" type="checkbox" ${showExpansion ? 'checked' : ''} class="accent-orange-400 w-3.5 h-3.5 cursor-pointer" />
            <span class="text-xs font-semibold text-orange-300 leading-tight">
              4× Expansion Buttons
              <span class="block text-[10px] font-mono text-slate-400">X(14), Y(42), L(47), R(48)</span>
            </span>
          </label>
        </div>

        <!-- Shared FSPI Bus & Safety Verification Table -->
        <div class="space-y-1.5">
          <div class="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">Shared FSPI Bus (All Pins on DevKit J1 · C12!)</div>
          <div class="grid grid-cols-2 gap-1.5 font-mono text-[10.5px]">
            <div class="p-2 rounded-lg bg-slate-950/85 border border-slate-800">
              <div class="text-amber-300 font-bold">ST7789 2.4" (40/80 MHz)</div>
              <div class="text-slate-300 mt-0.5">SCK=12 · MOSI=11 · CS=10</div>
              <div class="text-slate-400">DC=8 · RST=9 · BLK=3V3</div>
              <div class="text-[9.5px] text-amber-300/90 mt-0.5">Datasheet max 62.5 MHz</div>
            </div>
            <div class="p-2 rounded-lg bg-slate-950/85 border border-slate-800">
              <div class="text-purple-300 font-bold">MicroSD (Type A/B)</div>
              <div class="text-slate-300 mt-0.5">SCK=12 · MOSI=11 · CS=13</div>
              <div class="text-red-300">MISO=15: TEST &lt;= 3.35V!</div>
              <div class="text-[9.5px] text-slate-400 mt-0.5">Type A→3V3 · Type B→5V</div>
            </div>
          </div>
        </div>

        <div class="p-2.5 rounded-xl bg-slate-950/90 border border-slate-800 text-[11px] text-slate-300 space-y-1">
          <div class="font-mono text-[10px] uppercase tracking-wider text-teal-300 font-bold">Critical Bench Guardrails</div>
          <div>• <strong class="text-amber-200">Caliper Check:</strong> Official DevKitC-1 = <code class="font-mono text-white">22.86 mm</code> (9 holes); wide clones = <code class="font-mono text-white">25.40 mm</code> (10 holes)</div>
          <div>• <strong class="text-slate-100">Flash Profile:</strong> <code class="font-mono text-slate-100">FlashMode=qio, 16M, PSRAM=opi</code> — run <code class="font-mono text-teal-300">esptool flash-id</code> first!</div>
          <div>• <strong class="text-red-300">USB vs Battery:</strong> ALWAYS flip <code class="font-mono text-white">SW1 OFF</code> + remove 1 AA cell before plugging in USB-C!</div>
        </div>
      </div>
    `;

    mountContainer.querySelectorAll('.bmo-var-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        hostApi.setVariant(btn.dataset.bmoVariant);
      });
    });

    const cbForb = mountContainer.querySelector('#bmoChkForbidden');
    if (cbForb) {
      cbForb.addEventListener('change', (e) => {
        state.toggles3d.forbidden = e.target.checked;
        const topCb = document.querySelector('.world-layer-toggle[data-layer-id="forbidden"]');
        if (topCb) topCb.checked = e.target.checked;
        hostApi.renderBoard();
      });
    }

    const cbExp = mountContainer.querySelector('#bmoChkExpansion');
    if (cbExp) {
      cbExp.addEventListener('change', (e) => {
        hostApi.setNetLayerStates({ expansion: e.target.checked }, false);
      });
    }
  }

  HWLab.registerPlugin('esp32-s3-handheld', {
    mount(container, api) {
      mountContainer = container;
      hostApi = api;
      renderPanel();
    },
    unmount() {
      mountContainer = null;
      hostApi = null;
    },
    onVariantChanged() {
      renderPanel();
    },
    onStateChanged() {
      renderPanel();
    },
  });
})(window.HWLab);
