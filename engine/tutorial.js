(function (HWLab) {
  'use strict';

  // =========================================================================
  // GENERIC INTERACTIVE BUILD STUDIO ENGINE
  // Drives ANY project.json `steps[]` array (or optional `plugin.buildSteps`)
  // with collision-free hole pills, skippable practice drills, checklists
  // isolated per (projectId, variantId), wire layer isolation, and 2D/3D sync!
  // =========================================================================
  const COLOR_HEX = {
    red: '#ef4444',
    sky: '#38bdf8',
    amber: '#f59e0b',
    yellow: '#facc15',
    purple: '#c084fc',
    cyan: '#22d3ee',
    emerald: '#34d399',
    orange: '#fb923c',
    slate: '#cbd5e1',
  };

  const CHIP_CLASSES = {
    red: 'bg-red-500/15 text-red-300 border-red-500/35',
    sky: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
    amber: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
    yellow: 'bg-yellow-500/15 text-yellow-200 border-yellow-500/35',
    purple: 'bg-purple-500/20 text-purple-300 border-purple-500/35',
    cyan: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/35',
    emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35',
    orange: 'bg-orange-500/15 text-orange-300 border-orange-500/35',
    slate: 'bg-slate-800 text-slate-200 border-slate-700',
  };

  const TONE_CLASSES = {
    red: 'bg-red-500/15 text-red-300 border-red-500/40',
    amber: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
    emerald: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
    purple: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    cyan: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40',
    slate: 'bg-slate-800 text-slate-200 border-slate-600/50',
  };

  const tutState = {
    open: false,
    minimized: false,
    stepIdx: 0,
    focusedPartIdx: null,
    skippedPractice: {},
    checkedByKey: {},
    savedLayers: null,
    inWireStep: false,
  };

  function getSteps() {
    const project = HWLab.state.project;
    if (!project) return [];
    const plugin = HWLab.state.plugin;
    if (plugin && typeof plugin.getTutorialSteps === 'function') {
      return plugin.getTutorialSteps(project, HWLab.state.variantId) || [];
    }
    return (project.steps || []).filter((s) => HWLab.matchesVariant(s.variant, HWLab.state.variantId));
  }

  function storageKey(step) {
    return `${HWLab.state.projectId || 'p'}::${HWLab.state.variantId || 'def'}::${step.id}`;
  }

  function getChecks(step) {
    const key = storageKey(step);
    const len = (step.checkItems || []).length;
    if (!tutState.checkedByKey[key] || tutState.checkedByKey[key].length !== len) {
      tutState.checkedByKey[key] = new Array(len).fill(false);
    }
    return tutState.checkedByKey[key];
  }

  function isPracticeSkipped(step) {
    return Boolean(tutState.skippedPractice[storageKey(step)]);
  }

  function getFocusParts(step) {
    if (!step || !step.focusPartType) return [];
    return HWLab.getActiveParts().filter((p) => p.type === step.focusPartType);
  }

  function getActiveHighlightPins() {
    if (!tutState.open || !HWLab.state.project) return [];
    const steps = getSteps();
    const step = steps[tutState.stepIdx];
    if (!step) return [];
    const board = HWLab.state.project.board;
    const isBack = step.side === 'back';

    let items = step.holes || [];
    if (step.focusPartType) {
      const fParts = getFocusParts(step);
      if (tutState.focusedPartIdx !== null && fParts[tutState.focusedPartIdx]) {
        const fp = fParts[tutState.focusedPartIdx];
        items = (fp.pins || []).map((pin) => ({
          coord: pin.coord,
          label: `${pin.label} ${HWLab.fmtHole(board, pin.coord[0], pin.coord[1], 'front')}`,
          color: pin.color || 'cyan',
        }));
      } else {
        items = fParts.map((fp, i) => {
          const c = fp.props?.blockCol !== undefined
            ? [fp.props.blockCol + 0.5, fp.props.blockRow + 0.5]
            : (fp.pins?.[0]?.coord || [1, 1]);
          return { coord: c, label: fp.shortName || `P${i}`, color: 'cyan' };
        });
      }
    }

    const dense = items.length > 10;
    return items.map((it) => {
      const c = it.coord[0], r = it.coord[1];
      let lbl = it.label || HWLab.fmtHole(board, c, r, isBack ? 'back' : 'front');
      if (isBack && HWLab.hasReversedBackRows(board) && Math.abs(c - Math.round(c)) < 0.01 && Math.abs(r - Math.round(r)) < 0.01) {
        const backC = HWLab.fmtHole(board, c, r, 'back');
        lbl = dense ? backC : `${lbl} [${backC}]`;
      }
      return { coord: it.coord, label: lbl, hex: COLOR_HEX[it.color] || '#22d3ee' };
    });
  }

  function renderTutorialOverlay() {
    const gTut = document.getElementById('layerTutorialHighlights');
    if (!gTut) return;
    while (gTut.firstChild) gTut.removeChild(gTut.firstChild);
    if (!tutState.open || !HWLab.state.project) return;

    const board = HWLab.state.project.board;
    const metrics = HWLab.getBoardMetrics(board);
    const viewMode = HWLab.state.viewMode === 'world' ? 'front' : HWLab.state.viewMode;
    const pins = getActiveHighlightPins();
    const placed = [];
    const compact = pins.length > 12;
    const ringR = Math.max(7.5, Math.min(12, metrics.svgPitch * 0.42));

    pins.forEach((pin) => {
      const pt = HWLab.holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
      HWLab.el('circle', { cx: pt.x, cy: pt.y, r: ringR, stroke: pin.hex, 'stroke-width': 2.5, class: 'tut-hole-ring' }, gTut);
      if (!pin.label) return;
      const lbl = compact ? pin.label.split(' ')[0] : pin.label;
      const fontSize = compact ? 7.2 : 8.4;
      const pillH = compact ? 12 : 14;
      const pillW = Math.max(24, lbl.length * (compact ? 4.8 : 5.4) + 8);
      const candidates = [[0, -18], [0, 16], [pillW * 0.55, -12], [-pillW * 0.55, -12], [0, -32], [0, 30]];
      let box = null;
      for (const [ox, oy] of candidates) {
        const bx = Math.max(4, Math.min(metrics.viewBoxW - pillW - 4, pt.x + ox - pillW / 2));
        const by = Math.max(6, Math.min(metrics.viewBoxH - pillH - 4, pt.y + oy - pillH / 2));
        if (!placed.some((r) => !(bx + pillW + 2 < r.x || r.x + r.w + 2 < bx || by + pillH + 2 < r.y || r.y + r.h + 2 < by))) {
          box = { x: bx, y: by, w: pillW, h: pillH };
          break;
        }
      }
      if (!box) {
        box = {
          x: Math.max(4, Math.min(metrics.viewBoxW - pillW - 4, pt.x - pillW / 2)),
          y: Math.max(6, Math.min(metrics.viewBoxH - pillH - 4, pt.y - 18)),
          w: pillW, h: pillH,
        };
      }
      placed.push(box);
      HWLab.el('rect', { x: box.x, y: box.y, width: box.w, height: box.h, rx: 3.5, fill: '#020617', 'fill-opacity': 0.92, stroke: pin.hex, 'stroke-width': 1.0 }, gTut);
      const t = HWLab.el('text', {
        x: box.x + box.w / 2, y: box.y + box.h * 0.72, fill: pin.hex,
        class: 'tut-hole-label', 'font-size': fontSize,
      }, gTut);
      t.textContent = lbl;
    });
  }

  function renderSubControls(step) {
    const wrap = document.getElementById('tutSubControls');
    if (!wrap) return;
    wrap.innerHTML = '';

    // 1. Optional Skippable Practice Drill (e.g. 20-Minute Confidence Ramp!)
    if (step.optionalPractice) {
      wrap.classList.remove('hidden');
      const skipped = isPracticeSkipped(step);
      const pr = step.optionalPractice;
      const box = document.createElement('div');
      box.className = 'p-3 rounded-xl bg-cyan-950/35 border border-cyan-500/35 space-y-2';
      box.innerHTML = `
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-1.5">
            <span class="px-1.5 py-0.5 rounded text-[9.5px] font-mono font-bold uppercase bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">Optional</span>
            <span class="text-xs font-bold text-cyan-200">${HWLab.escapeHtml(pr.title || 'Practice Warm-Up')}</span>
          </div>
          <button id="btnTogglePracticeSkip" type="button" class="px-2.5 py-1 rounded-lg text-[10.5px] font-mono font-semibold border transition ${
            skipped
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/45 hover:bg-emerald-500/30'
              : 'bg-slate-900 text-slate-300 border-slate-700 hover:border-cyan-400/50 hover:text-white'
          }">
            ${skipped ? 'Show Optional Practice' : 'Skip Practice →'}
          </button>
        </div>
        ${skipped
          ? `<p class="text-[11px] text-slate-400 italic">Optional warm-up skipped — proceed straight to the build checklist below whenever ready.</p>`
          : `<div class="text-[11.5px] text-slate-200 leading-relaxed space-y-1.5">${pr.bodyHtml}</div>`
        }
      `;
      wrap.appendChild(box);
      const btn = box.querySelector('#btnTogglePracticeSkip');
      if (btn) {
        btn.addEventListener('click', () => {
          tutState.skippedPractice[storageKey(step)] = !skipped;
          renderSubControls(step);
        });
      }
      return;
    }

    // 2. Optional Multi-Part Focus Bar (e.g. Step 12 L0..L11 LED focus)
    if (step.focusPartType) {
      const fParts = getFocusParts(step);
      if (fParts.length) {
        wrap.classList.remove('hidden');
        const row = document.createElement('div');
        row.className = 'p-2.5 rounded-xl bg-slate-950/90 border border-slate-800 space-y-2';
        row.innerHTML = `<div class="text-[10px] font-mono uppercase tracking-wider text-cyan-300 font-semibold">Focus Individual Part (Click Here or on Board)</div>`;
        const grid = document.createElement('div');
        grid.className = 'flex flex-wrap gap-1';

        const makeBtn = (label, idx) => {
          const active = tutState.focusedPartIdx === idx;
          const b = document.createElement('button');
          b.type = 'button';
          b.className = active
            ? 'px-2 py-1 rounded-lg text-[10.5px] font-mono font-bold bg-pink-600 text-white'
            : 'px-2 py-1 rounded-lg text-[10.5px] font-mono font-semibold bg-slate-900 text-slate-300 hover:text-white border border-slate-800';
          b.textContent = label;
          b.addEventListener('click', () => {
            tutState.focusedPartIdx = idx;
            renderSubControls(step);
            renderTutorialOverlay();
            if (HWLab.World3D) HWLab.World3D.markDirty();
          });
          return b;
        };
        grid.appendChild(makeBtn('All', null));
        fParts.forEach((fp, i) => grid.appendChild(makeBtn(fp.shortName || `#${i}`, i)));
        row.appendChild(grid);
        wrap.appendChild(row);
        return;
      }
    }

    wrap.classList.add('hidden');
  }

  function updateChecklistProgress(step) {
    const checks = getChecks(step);
    const done = checks.filter(Boolean).length;
    const total = checks.length;
    const statusEl = document.getElementById('tutCheckStatus');
    if (statusEl) {
      statusEl.textContent = `${done}/${total} checked`;
      statusEl.className = done === total && total > 0
        ? 'shrink-0 text-[10.5px] font-mono font-semibold px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/45 whitespace-nowrap'
        : 'shrink-0 text-[10.5px] font-mono font-semibold px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 whitespace-nowrap';
    }
    const nextBtn = document.getElementById('tutNextBtn');
    const steps = getSteps();
    if (nextBtn) {
      nextBtn.textContent = tutState.stepIdx >= steps.length - 1 ? 'Finish Guide ✓' : 'Next Step →';
    }
  }

  function syncTutorial3dBtn() {
    const btn = document.getElementById('tutToggle3dBtn');
    if (!btn) return;
    const is3d = HWLab.state.viewMode === 'world';
    btn.textContent = is3d ? '2D Board' : '3D World';
    btn.className = is3d
      ? 'px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/45 transition'
      : 'px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-500/40 transition';
  }

  function renderStep() {
    const steps = getSteps();
    if (!steps.length) return;
    if (tutState.stepIdx >= steps.length) tutState.stepIdx = steps.length - 1;
    const step = steps[tutState.stepIdx];
    const project = HWLab.state.project;
    const board = project.board;
    HWLab.state.tutorialStepId = step.id;

    const counterEl = document.getElementById('tutStepCounter');
    if (counterEl) counterEl.textContent = `Step ${tutState.stepIdx + 1} / ${steps.length}`;
    const phaseEl = document.getElementById('tutPhaseBadge');
    if (phaseEl) phaseEl.textContent = step.phase || 'Build Step';
    const progEl = document.getElementById('tutProgressBar');
    if (progEl) progEl.style.width = `${Math.round(((tutState.stepIdx + 1) / steps.length) * 100)}%`;

    const titleEl = document.getElementById('tutStepTitle');
    if (titleEl) titleEl.textContent = (step.title || '').replace(/^Step \d+\s*[—–-]\s*/, '');

    const toolsBanner = step.tools
      ? `<div class="p-2 rounded-lg bg-slate-950/90 border border-slate-800 text-[10.5px] text-slate-300 leading-snug"><span class="font-mono font-bold text-cyan-300 uppercase tracking-wider">Tools Needed:</span> ${step.tools}</div>`
      : '';
    const instrEl = document.getElementById('tutStepInstr');
    if (instrEl) instrEl.innerHTML = toolsBanner + (step.instr || '');

    const jumpEl = document.getElementById('tutStepJump');
    if (jumpEl) {
      jumpEl.innerHTML = steps.map((s, idx) =>
        `<option value="${idx}" ${idx === tutState.stepIdx ? 'selected' : ''}>${idx + 1}. ${HWLab.escapeHtml((s.title || '').replace(/^Step \d+\s*[—–-]\s*/, ''))}</option>`
      ).join('');
    }

    const metaStrip = document.getElementById('tutMetaStrip');
    if (metaStrip) {
      const sideBadge = step.side === 'back'
        ? `<span class="px-2 py-0.5 rounded-md text-[10.5px] font-mono font-semibold bg-sky-500/15 text-sky-300 border border-sky-500/35">BACK FACE (${board.cols}×${board.rows} Mirrored)</span>`
        : `<span class="px-2 py-0.5 rounded-md text-[10.5px] font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35">FRONT FACE (${board.cols}×${board.rows})</span>`;
      const pol = step.polarityBadge;
      const polBadge = pol
        ? `<span class="px-2 py-0.5 rounded-md text-[10.5px] font-mono font-semibold border ${TONE_CLASSES[pol.tone] || TONE_CLASSES.slate}">${HWLab.escapeHtml(pol.label)}</span>`
        : '';
      metaStrip.innerHTML = sideBadge + polBadge;
    }

    const tipBox = document.getElementById('tutTipBox');
    if (tipBox) {
      if (step.tip) {
        tipBox.classList.remove('hidden');
        document.getElementById('tutTipText').textContent = step.tip;
      } else {
        tipBox.classList.add('hidden');
      }
    }
    const expectEl = document.getElementById('tutExpectText');
    if (expectEl) expectEl.textContent = step.expect || '';

    renderSubControls(step);

    const holeBadge = document.getElementById('tutHoleBadge');
    const holeList = document.getElementById('tutHoleList');
    if (holeBadge && holeList) {
      if (step.focusPartType) {
        holeBadge.classList.remove('hidden');
        holeList.innerHTML = `<span class="text-sky-200">Select an item above or click directly on the board to isolate its exact pin holes.</span>`;
      } else if (step.holes && step.holes.length) {
        holeBadge.classList.remove('hidden');
        holeList.innerHTML = step.holes.map((h) => {
          const backTag = (step.side === 'back' && HWLab.hasReversedBackRows(board))
            ? ` <span class="text-amber-300/90">[Back ${HWLab.fmtHole(board, h.coord[0], h.coord[1], 'back')}]</span>`
            : '';
          return `<span class="px-2 py-0.5 rounded-md border ${CHIP_CLASSES[h.color] || CHIP_CLASSES.slate}">${HWLab.escapeHtml(h.label)}${backTag}</span>`;
        }).join('');
      } else {
        holeBadge.classList.add('hidden');
      }
    }

    const checklistEl = document.getElementById('tutChecklist');
    const checks = getChecks(step);
    if (checklistEl) {
      checklistEl.innerHTML = '';
      (step.checkItems || []).forEach((text, ci) => {
        const wrapper = document.createElement('label');
        wrapper.className = 'tut-check-item flex items-start gap-2.5 cursor-pointer select-none group';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.checked = checks[ci];
        cb.className = 'accent-pink-500 w-3.5 h-3.5 mt-0.5 cursor-pointer shrink-0';
        cb.addEventListener('change', () => {
          checks[ci] = cb.checked;
          updateChecklistProgress(step);
        });
        const lbl = document.createElement('span');
        lbl.className = 'text-xs text-slate-200 leading-snug group-hover:text-white transition';
        lbl.textContent = text;
        wrapper.appendChild(cb);
        wrapper.appendChild(lbl);
        checklistEl.appendChild(wrapper);
      });
    }

    const prevBtn = document.getElementById('tutPrevBtn');
    if (prevBtn) prevBtn.disabled = tutState.stepIdx === 0;
    updateChecklistProgress(step);

    const bodyEl = document.getElementById('tutPanel-body');
    if (bodyEl) bodyEl.scrollTop = 0;

    // Auto-isolate wire net during wiring steps, restoring user toggles cleanly afterwards
    const nets = (project.nets || []).map((n) => n.id);
    if (step.wireNet) {
      if (!tutState.inWireStep) {
        tutState.savedLayers = {};
        nets.forEach((nid) => { tutState.savedLayers[nid] = HWLab.state.layers[nid]; });
      }
      tutState.inWireStep = true;
      const isolateMap = {};
      nets.forEach((nid) => { isolateMap[nid] = (nid === step.wireNet); });
      if (HWLab.Shell) HWLab.Shell.setNetLayerStates(isolateMap, true);
    } else if (tutState.inWireStep) {
      tutState.inWireStep = false;
      if (tutState.savedLayers && HWLab.Shell) {
        HWLab.Shell.setNetLayerStates(tutState.savedLayers, true);
      }
    }

    // Sync view mode / 3D camera
    if (HWLab.state.viewMode === 'world') {
      if (HWLab.World3D) {
        HWLab.World3D.setPreset(step.camera3d || (step.side === 'back' ? 'back' : 'front'));
        HWLab.World3D.markDirty();
      }
      HWLab.renderBoard();
    } else if (HWLab.Shell) {
      HWLab.Shell.setViewMode(step.side || 'front');
    }
    syncTutorial3dBtn();
  }

  function open() {
    if (HWLab.Inspector) {
      HWLab.Inspector.clearPinnedSelection(false);
      HWLab.Inspector.hideHoverTooltip();
    }
    const project = HWLab.state.project;
    tutState.savedLayers = {};
    (project?.nets || []).forEach((n) => { tutState.savedLayers[n.id] = HWLab.state.layers[n.id]; });
    tutState.inWireStep = false;
    tutState.open = true;
    HWLab.state.tutorialMode = true;

    const panel = document.getElementById('tutorialPanel');
    if (panel) {
      panel.classList.add('tut-open');
      panel.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add('tutorial-active');

    const btnToggle = document.getElementById('btnTutorialToggle');
    const lblToggle = document.getElementById('btnTutorialLabel');
    if (lblToggle) lblToggle.textContent = 'Exit Guide';
    if (btnToggle) {
      btnToggle.classList.add('bg-pink-600/20', 'border-pink-500/50', 'text-pink-300');
      btnToggle.classList.remove('bg-slate-900', 'border-slate-700', 'text-slate-300');
    }
    renderStep();
  }

  function close() {
    tutState.open = false;
    tutState.inWireStep = false;
    tutState.focusedPartIdx = null;
    HWLab.state.tutorialMode = false;
    HWLab.state.tutorialStepId = 99;

    const panel = document.getElementById('tutorialPanel');
    if (panel) {
      panel.classList.remove('tut-open', 'tut-minimized');
      panel.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('tutorial-active', 'tutorial-minimized');

    const btnToggle = document.getElementById('btnTutorialToggle');
    const lblToggle = document.getElementById('btnTutorialLabel');
    if (lblToggle) lblToggle.textContent = 'Build Guide';
    if (btnToggle) {
      btnToggle.classList.remove('bg-pink-600/20', 'border-pink-500/50', 'text-pink-300');
      btnToggle.classList.add('bg-slate-900', 'border-slate-700', 'text-slate-300');
    }

    if (tutState.savedLayers && HWLab.Shell) {
      HWLab.Shell.setNetLayerStates(tutState.savedLayers, true);
      tutState.savedLayers = null;
    }
    const gTut = document.getElementById('layerTutorialHighlights');
    if (gTut) while (gTut.firstChild) gTut.removeChild(gTut.firstChild);
    HWLab.renderBoard();
  }

  function onProjectChanged() {
    if (tutState.open) close();
    tutState.stepIdx = 0;
    tutState.focusedPartIdx = null;
  }

  function onBoardPartClick(part) {
    if (!tutState.open) return false;
    const steps = getSteps();
    const step = steps[tutState.stepIdx];
    if (!step || !step.focusPartType || part.type !== step.focusPartType) return false;
    const fParts = getFocusParts(step);
    const idx = fParts.findIndex((p) => p.id === part.id);
    if (idx < 0) return false;
    tutState.focusedPartIdx = tutState.focusedPartIdx === idx ? null : idx;
    renderSubControls(step);
    renderTutorialOverlay();
    if (HWLab.World3D) HWLab.World3D.markDirty();
    return true;
  }

  function init() {
    const btnToggle = document.getElementById('btnTutorialToggle');
    const btnClose = document.getElementById('tutCloseBtn');
    const btnMin = document.getElementById('tutMinimizeBtn');
    const btn3d = document.getElementById('tutToggle3dBtn');
    const btnPrev = document.getElementById('tutPrevBtn');
    const btnNext = document.getElementById('tutNextBtn');
    const jumpEl = document.getElementById('tutStepJump');

    if (btnToggle) btnToggle.addEventListener('click', () => (tutState.open ? close() : open()));
    if (btnClose) btnClose.addEventListener('click', close);
    if (btnMin) {
      btnMin.addEventListener('click', () => {
        tutState.minimized = !tutState.minimized;
        const panel = document.getElementById('tutorialPanel');
        if (panel) panel.classList.toggle('tut-minimized', tutState.minimized);
        document.body.classList.toggle('tutorial-minimized', tutState.minimized);
        btnMin.textContent = tutState.minimized ? 'Expand' : 'Minimize';
      });
    }
    if (btn3d) {
      btn3d.addEventListener('click', () => {
        const steps = getSteps();
        const step = steps[tutState.stepIdx];
        if (HWLab.state.viewMode === 'world') {
          if (HWLab.Shell) HWLab.Shell.setViewMode(step ? step.side : 'front');
        } else {
          if (HWLab.Shell) HWLab.Shell.setViewMode('world');
          if (HWLab.World3D) HWLab.World3D.setPreset(step?.camera3d || (step?.side === 'back' ? 'back' : 'front'));
        }
        syncTutorial3dBtn();
      });
    }
    if (btnPrev) btnPrev.addEventListener('click', () => { if (tutState.stepIdx > 0) { tutState.stepIdx--; renderStep(); } });
    if (btnNext) {
      btnNext.addEventListener('click', () => {
        const steps = getSteps();
        if (tutState.stepIdx < steps.length - 1) {
          tutState.stepIdx++;
          renderStep();
        } else {
          tutState.stepIdx = 0;
          close();
          if (HWLab.Shell) HWLab.Shell.showToast('Assembly walkthrough complete!');
        }
      });
    }
    if (jumpEl) jumpEl.addEventListener('change', () => { tutState.stepIdx = Number(jumpEl.value); renderStep(); });

    document.addEventListener('keydown', (e) => {
      if (!tutState.open) return;
      if (e.target && ['INPUT', 'SELECT', 'TEXTAREA'].includes(e.target.tagName)) {
        if (e.key === 'Escape') close();
        return;
      }
      if (e.key === 'ArrowRight' && btnNext) btnNext.click();
      if (e.key === 'ArrowLeft' && btnPrev && !btnPrev.disabled) btnPrev.click();
      if (e.key === 'Escape') close();
    });
  }

  HWLab.Tutorial = {
    state: tutState,
    init,
    open,
    close,
    renderStep,
    renderTutorialOverlay,
    getActiveHighlightPins,
    syncTutorial3dBtn,
    onProjectChanged,
    onBoardPartClick,
    refreshStep: () => { if (tutState.open) renderStep(); },
  };
})(window.HWLab);
