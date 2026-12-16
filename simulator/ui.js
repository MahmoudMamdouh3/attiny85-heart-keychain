(function (Sim) {
  'use strict';

  // =========================================================================
  // 10. UI RENDERERS, CONTROLS & VIEW/LAYER STATE HELPERS
  // =========================================================================
  function renderPresetButtons() {
    const state = Sim.state;
    const makeBtn = (p, isBootPinkPreset) => {
      const active = state.r === p.r && state.g === p.g && state.b === p.b;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `px-2.5 py-2 rounded-xl border text-left transition flex items-center gap-2 ${
        active
          ? 'bg-slate-800 border-pink-400/80 ring-1 ring-pink-400/30'
          : 'bg-slate-950/75 border-slate-800 hover:border-slate-700'
      }`;
      btn.innerHTML = `
        <span class="w-4 h-4 rounded-full shrink-0 border border-white/25" style="background: rgb(${p.r},${p.g},${p.b}); box-shadow: 0 0 8px rgba(${p.r},${p.g},${p.b},0.7);"></span>
        <span class="min-w-0 flex-1">
          <span class="block text-[11px] font-semibold text-slate-100 truncate">${p.name}</span>
          <span class="block text-[9.5px] font-mono text-slate-400">${p.r},${p.g},${p.b}</span>
        </span>
      `;
      btn.addEventListener('click', () => {
        state.autoColorCycle = false;
        document.getElementById('toggleAutoColorCycle').checked = false;
        if (isBootPinkPreset) {
          state.bootR = p.r; state.bootG = p.g; state.bootB = p.b; state.bootName = p.name;
          state.colorIdx = 0;
        } else {
          const pal = Sim.activeColorPalette();
          const idx = pal.findIndex(c => c.r === p.r && c.g === p.g && c.b === p.b);
          if (idx >= 0) state.colorIdx = idx;
        }
        setColor(p.r, p.g, p.b, p.name, isBootPinkPreset);
      });
      return btn;
    };

    const pinkWrap = document.getElementById('pinkPresetGrid');
    const altWrap  = document.getElementById('altPresetGrid');
    pinkWrap.innerHTML = '';
    altWrap.innerHTML  = '';
    Sim.PINK_PRESETS.forEach(p => pinkWrap.appendChild(makeBtn(p, true)));
    Sim.ALT_PRESETS.forEach(p  => altWrap.appendChild(makeBtn(p, false)));
  }

  function setColor(r, g, b, labelName = null, updateBoot = false) {
    const state = Sim.state;
    state.r = r; state.g = g; state.b = b;
    if (updateBoot) {
      const matched = Sim.ALL_CYCLE_COLORS.find(p => p.r === r && p.g === g && p.b === b);
      state.bootR = r; state.bootG = g; state.bootB = b;
      state.bootName = labelName || (matched ? matched.name : 'Custom Boot Pink');
    }
    document.getElementById('sliderR').value = r;
    document.getElementById('sliderG').value = g;
    document.getElementById('sliderB').value = b;
    document.getElementById('valR').textContent = r;
    document.getElementById('valG').textContent = g;
    document.getElementById('valB').textContent = b;

    const rgb = `rgb(${r}, ${g}, ${b})`;
    const hex = `#${[r, g, b].map(v => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
    const matched = Sim.ALL_CYCLE_COLORS.find(p => p.r === r && p.g === g && p.b === b);
    const name = labelName || (matched ? matched.name : 'Custom Pink Mix');

    ['liveColorSwatch', 'animColorDot'].forEach(id => {
      const node = document.getElementById(id);
      node.style.background = rgb;
      node.style.boxShadow = `0 0 12px ${rgb}`;
    });
    document.getElementById('liveHexText').textContent = hex;
    document.getElementById('animColorName').textContent = name;
    document.getElementById('animColorRgb').textContent = `RGB(${r}, ${g}, ${b}) · ${hex}`;

    renderPresetButtons();
    Sim.updateCodeSnippet();
  }

  function syncBrightnessReadout() {
    const state = Sim.state;
    const byteVal = Math.round((state.brightnessPct / 100) * 255);
    document.getElementById('valBright').textContent = `${state.brightnessPct}% (${byteVal}/255)`;
    const cap = Sim.currentSafeCap();
    const pill = document.getElementById('safeCapPill');
    if (state.safeModeCap) {
      pill.className = 'text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/40';
      pill.textContent = `Safe Cap Active: ${cap}%`;
    } else {
      pill.className = 'text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/40';
      pill.textContent = 'Unlocked (Sag Test)';
    }
  }

  function syncModeCapBadges() {
    const caps = Sim.MODE_SAFE_PCT[Sim.state.density];
    Sim.PATTERNS.forEach(p => {
      const elBadge = document.getElementById(`capBadge-${p}`);
      if (elBadge) elBadge.textContent = `Cap ${caps[p]}%`;
    });
  }

  function togglePower() {
    Sim.state.powerOn = !Sim.state.powerOn;
    const btn = document.getElementById('btnPowerToggle');
    const dot = document.getElementById('powerDot');
    const lbl = document.getElementById('powerLabel');
    if (Sim.state.powerOn) {
      btn.className = 'flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/20';
      dot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]';
      lbl.textContent = 'PWR: ON';
    } else {
      btn.className = 'flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all bg-slate-800/80 border-slate-700 text-slate-400 hover:bg-slate-800';
      dot.className = 'w-2.5 h-2.5 rounded-full bg-slate-500';
      lbl.textContent = 'PWR: OFF';
    }
    Sim.renderBoard();
  }

  function setPattern(pat) {
    Sim.state.pattern = pat;
    document.querySelectorAll('.pattern-btn').forEach(btn => {
      const act = btn.dataset.pattern === pat;
      btn.classList.toggle('bg-pink-500/15', act);
      btn.classList.toggle('border-pink-500/55', act);
      btn.classList.toggle('text-pink-100', act);
      btn.classList.toggle('bg-slate-950/75', !act);
      btn.classList.toggle('border-slate-800', !act);
      btn.classList.toggle('text-slate-200', !act);
    });
    const custom = Sim.state.customModeCaps[Sim.state.density]?.[pat];
    const safeCap = Sim.currentSafeCap();
    if (Sim.state.safeModeCap) {
      Sim.state.brightnessPct = typeof custom === 'number' ? Math.min(custom, safeCap) : safeCap;
    } else {
      Sim.state.brightnessPct = typeof custom === 'number' ? custom : safeCap;
    }
    document.getElementById('sliderBright').value = Sim.state.brightnessPct;
    syncBrightnessReadout();
  }

  function cyclePattern() {
    const PATTERNS = Sim.PATTERNS;
    setPattern(PATTERNS[(PATTERNS.indexOf(Sim.state.pattern) + 1) % PATTERNS.length]);
  }

  function cycleColor() {
    Sim.state.autoColorCycle = false;
    const autoCb = document.getElementById('toggleAutoColorCycle');
    if (autoCb) autoCb.checked = false;
    const pal = Sim.activeColorPalette();
    Sim.state.colorIdx = (Sim.state.colorIdx + 1) % pal.length;
    const c = pal[Sim.state.colorIdx];
    setColor(c.r, c.g, c.b, c.name, false);
    return { color: c, idx: Sim.state.colorIdx, total: pal.length };
  }

  function formatPatternName(key) {
    return {
      heartbeat: 'Heartbeat Pulse',
      sparkle: 'Pink Sparkle',
      chase: 'Clockwise Chase',
      twincomets: 'Twin Comets',
      symfill: 'Symmetric Fill',
      solid: 'Solid Glow'
    }[key] || key;
  }

  let toastTimer = null;
  function showToast(msg) {
    const box = document.getElementById('toastBox');
    document.getElementById('toastText').textContent = msg;
    box.classList.remove('opacity-0', 'translate-y-2');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.add('opacity-0', 'translate-y-2'), 2300);
  }

  function setViewMode(view) {
    Sim.state.viewMode = view;
    if (typeof Sim.hideHoverTooltip === 'function') Sim.hideHoverTooltip();
    document.querySelectorAll('.view-btn').forEach(b => {
      const act = b.dataset.view === view;
      const isWorldBtn = b.dataset.view === 'world';
      b.className = act
        ? (isWorldBtn
            ? 'view-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all bg-cyan-600 text-white shadow-sm'
            : 'view-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all bg-emerald-600 text-white shadow-sm')
        : (isWorldBtn
            ? 'view-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all text-cyan-300 hover:text-white hover:bg-slate-800'
            : 'view-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all text-slate-300 hover:text-white hover:bg-slate-800');
    });
    const zoomBar = document.getElementById('stage2dZoomBar');
    if (zoomBar) zoomBar.classList.toggle('hidden', view === 'world');
    if (typeof Sim.setWorldActive === 'function') {
      Sim.setWorldActive(view === 'world');
    }
    if (typeof Sim.syncTutorial3dBtn === 'function') {
      Sim.syncTutorial3dBtn();
    }
    if (Sim.state.pinnedItem && typeof Sim.updateInspectorPanel === 'function') {
      Sim.updateInspectorPanel(Sim.state.pinnedItem, true);
    }
    Sim.renderBoard();
  }

  function setLayerStates(map, skipRender = false) {
    const idMap = {
      vcc: 'layerVcc',
      gnd: 'layerGnd',
      data: 'layerData',
      ctrl: 'layerCtrl',
    };
    Object.entries(idMap).forEach(([key, id]) => {
      if (typeof map[key] === 'boolean') {
        Sim.state.layers[key] = map[key];
        const cb = document.getElementById(id);
        if (cb) cb.checked = map[key];
      }
    });
    if (!skipRender) Sim.renderBoard();
  }

  // =========================================================================
  // 11. EVENT WIRING & BOOT WORKBENCH
  // =========================================================================
  function bindEvents() {
    const state = Sim.state;

    document.querySelectorAll('.density-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.density = Number(btn.dataset.density);
        if (typeof Sim.clearPinnedSelection === 'function') {
          Sim.clearPinnedSelection(true);
        } else {
          state.pinnedItem = null;
          document.getElementById('btnClearPin').classList.add('hidden');
        }
        document.querySelectorAll('.density-btn').forEach(b => {
          const act = Number(b.dataset.density) === state.density;
          b.className = act
            ? 'density-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all bg-pink-600 text-white shadow-sm'
            : 'density-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all text-slate-300 hover:text-white hover:bg-slate-800';
        });
        syncModeCapBadges();
        const custom = state.customModeCaps[state.density]?.[state.pattern];
        const safeCap = Sim.currentSafeCap();
        if (state.safeModeCap) {
          state.brightnessPct = typeof custom === 'number' ? Math.min(custom, safeCap) : safeCap;
        } else {
          state.brightnessPct = typeof custom === 'number' ? custom : safeCap;
        }
        document.getElementById('sliderBright').value = state.brightnessPct;
        syncBrightnessReadout();
        Sim.updateCodeSnippet();
        if (state.tutorialMode && typeof Sim.refreshTutorialStep === 'function') {
          Sim.refreshTutorialStep();
        } else {
          Sim.renderBoard();
        }
        showToast(state.density === 12 ? '12-LED Max Safe Layout (2× CR2032)' : '10-LED Beginner Eco Layout');
      });
    });

    // 2D Board Zoom controls (crisp infinite-resolution vector SVG zoom!)
    let zoom2dPct = 100;
    const apply2dZoom = (pct) => {
      zoom2dPct = Math.max(100, Math.min(240, pct));
      const wrap = document.getElementById('stage2dWrap');
      const svg = document.getElementById('perfboardSvg');
      const valEl = document.getElementById('val2dZoom');
      if (wrap) wrap.style.maxWidth = zoom2dPct > 100 ? '100%' : '';
      if (svg) svg.style.width = `${zoom2dPct}%`;
      if (valEl) valEl.textContent = `${zoom2dPct}%`;
    };
    document.getElementById('btn2dZoomIn').addEventListener('click', () => apply2dZoom(zoom2dPct + 30));
    document.getElementById('btn2dZoomOut').addEventListener('click', () => apply2dZoom(zoom2dPct - 30));
    document.getElementById('btn2dZoomReset').addEventListener('click', () => apply2dZoom(100));

    document.querySelectorAll('.view-btn').forEach(btn => {
      btn.addEventListener('click', () => setViewMode(btn.dataset.view));
    });

    [
      ['layerVcc', 'vcc'],
      ['layerGnd', 'gnd'],
      ['layerData', 'data'],
      ['layerCtrl', 'ctrl'],
      ['layerClearance', 'clearance'],
    ].forEach(([id, key]) => {
      document.getElementById(id).addEventListener('change', (e) => {
        state.layers[key] = e.target.checked;
        if (key === 'clearance') {
          document.getElementById('clearanceBanner').classList.toggle('hidden', !e.target.checked);
        }
        Sim.renderBoard();
      });
    });

    document.getElementById('toggleLedNumbers').addEventListener('change', (e) => {
      state.showLedNumbers = e.target.checked;
      Sim.renderBoard();
    });

    document.querySelectorAll('.lab-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        document.querySelectorAll('.lab-tab').forEach(t => {
          const act = t.dataset.tab === target;
          t.className = act
            ? 'lab-tab px-2 py-2 rounded-xl text-xs font-semibold transition bg-slate-800 text-white shadow-sm'
            : 'lab-tab px-2 py-2 rounded-xl text-xs font-semibold transition text-slate-400 hover:text-white hover:bg-slate-900';
        });
        document.querySelectorAll('.tab-panel').forEach(p => {
          p.classList.toggle('hidden', p.id !== `tab-${target}`);
        });
      });
    });

    document.getElementById('btnPowerToggle').addEventListener('click', togglePower);
    document.getElementById('powerSourceSelect').addEventListener('change', (e) => {
      state.powerSource = e.target.value;
      document.getElementById('powerSourceSpecs').innerHTML = Sim.POWER_PROFILES[state.powerSource].specsHtml;
      const capCb = document.getElementById('toggleSafeModeCap');
      if (state.powerSource === 'usb_lipo') {
        state.safeModeCap = false;
        capCb.checked = false;
        showToast('5V USB mode — Safe Limiter unlocked to 100% (adjust slider to update sketch)');
      } else {
        state.safeModeCap = true;
        capCb.checked = true;
        state.customModeCaps = { 12: {}, 10: {} };
        const cap = Sim.currentSafeCap();
        state.brightnessPct = cap;
        document.getElementById('sliderBright').value = cap;
      }
      const holdersCb = document.getElementById('toggleWorldHolders');
      if (holdersCb && holdersCb.nextElementSibling) {
        holdersCb.nextElementSibling.textContent = state.powerSource === 'usb_lipo' ? 'USB Pack' : 'CR2032s';
      }
      syncBrightnessReadout();
      Sim.updateCodeSnippet();
      Sim.renderBoard();
    });

    document.getElementById('toggleSafeModeCap').addEventListener('change', (e) => {
      state.safeModeCap = e.target.checked;
      if (state.safeModeCap) {
        state.customModeCaps = { 12: {}, 10: {} };
        state.brightnessPct = Sim.currentSafeCap();
        document.getElementById('sliderBright').value = state.brightnessPct;
        showToast(`CR2032 Safe Limiter ON (reset to verified safe caps: ${state.brightnessPct}%)`);
      } else {
        showToast('Safe Limiter OFF — slider unlocked to 100% (updates Sketch MODE_CAP)');
      }
      syncBrightnessReadout();
      Sim.updateCodeSnippet();
    });

    let lastCapToast = 0;
    document.getElementById('sliderBright').addEventListener('input', (e) => {
      let val = Number(e.target.value);
      if (state.safeModeCap) {
        const cap = Sim.currentSafeCap();
        if (val > cap) {
          val = cap;
          e.target.value = cap;
          const now = Date.now();
          if (now - lastCapToast > 2400) {
            lastCapToast = now;
            showToast(`Safe Cap active (${cap}%) — uncheck Safe Mode Limiter to test higher`);
          }
        }
      }
      state.brightnessPct = val;
      if (val === Sim.currentSafeCap()) {
        delete state.customModeCaps[state.density][state.pattern];
      } else {
        state.customModeCaps[state.density][state.pattern] = val;
      }
      syncBrightnessReadout();
      Sim.updateCodeSnippet();
    });
    document.getElementById('btnAutoSafe').addEventListener('click', Sim.applyAutoSafeBrightness);

    document.querySelectorAll('.pattern-btn').forEach(btn => {
      btn.addEventListener('click', () => setPattern(btn.dataset.pattern));
    });
    document.getElementById('btnSimModeBtn').addEventListener('click', () => {
      cyclePattern();
      showToast(`MODE → ${formatPatternName(state.pattern)}`);
    });
    document.getElementById('btnSimColorBtn').addEventListener('click', () => {
      const res = cycleColor();
      showToast(`COLOR (${res.idx + 1}/${res.total}) → ${res.color.name}`);
    });
    document.getElementById('toggleAutoColorCycle').addEventListener('change', (e) => {
      state.autoColorCycle = e.target.checked;
    });

    const onRgbInput = () => {
      state.autoColorCycle = false;
      document.getElementById('toggleAutoColorCycle').checked = false;
      state.colorIdx = 0;
      setColor(
        Number(document.getElementById('sliderR').value),
        Number(document.getElementById('sliderG').value),
        Number(document.getElementById('sliderB').value),
        null,
        true
      );
    };
    document.getElementById('sliderR').addEventListener('input', onRgbInput);
    document.getElementById('sliderG').addEventListener('input', onRgbInput);
    document.getElementById('sliderB').addEventListener('input', onRgbInput);

    document.querySelectorAll('.order-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.colorOrder = btn.dataset.order;
        document.querySelectorAll('.order-btn').forEach(b => {
          const act = b.dataset.order === state.colorOrder;
          b.className = act
            ? 'order-btn px-2 py-1.5 rounded-lg text-[11px] font-mono font-semibold transition bg-pink-600 text-white'
            : 'order-btn px-2 py-1.5 rounded-lg text-[11px] font-mono font-semibold transition bg-slate-900 text-slate-300 hover:text-white border border-slate-800';
        });
        Sim.updateCodeSnippet();
        showToast(`Sketch color order set to ${state.colorOrder}`);
      });
    });

    document.getElementById('btnCopyCode').addEventListener('click', () => {
      const codeText = document.getElementById('codeSnippet').textContent;
      const okMsg = `Copied ${state.density}-LED ATtiny85 sketch (${state.colorOrder})!`;
      const fallbackCopy = () => {
        const helper = document.getElementById('copyHelper');
        helper.value = codeText;
        helper.select();
        helper.setSelectionRange(0, 99999);
        try {
          const ok = document.execCommand('copy');
          showToast(ok ? okMsg : 'Select the sketch block to copy manually.');
        } catch (err) {
          showToast('Select the sketch block to copy manually.');
        }
      };
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        navigator.clipboard.writeText(codeText).then(() => showToast(okMsg)).catch(fallbackCopy);
      } else {
        fallbackCopy();
      }
    });
  }

  function boot() {
    bindEvents();
    Sim.initInspectorEvents();
    Sim.initTutorial();

    document.getElementById('powerSourceSpecs').innerHTML = Sim.POWER_PROFILES[Sim.state.powerSource].specsHtml;
    syncModeCapBadges();
    renderPresetButtons();
    syncBrightnessReadout();
    Sim.updateCodeSnippet();
    Sim.renderBoard();
    Sim.startAnimationLoop();
  }

  Object.assign(Sim, {
    renderPresetButtons,
    setColor,
    syncBrightnessReadout,
    syncModeCapBadges,
    togglePower,
    setPattern,
    cyclePattern,
    cycleColor,
    formatPatternName,
    showToast,
    setViewMode,
    setLayerStates,
    boot,
  });

  boot();
})(window.HeartSim = window.HeartSim || {});
