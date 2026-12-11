(function (HWLab) {
  'use strict';

  // =========================================================================
  // GENERIC LIVE HOVER TOOLTIP & CLICK-TO-PIN PART / WIRE / PAD INSPECTOR
  // Works out-of-the-box on ANY project.json! Optional plugin hooks can
  // supply extra rich metadata (e.g. LED neighbor distances or SPI bus notes).
  // =========================================================================
  const BADGE_CLASSES = {
    red: 'bg-red-500/20 text-red-300 border-red-500/40',
    sky: 'bg-sky-500/20 text-sky-300 border-sky-500/40',
    amber: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    yellow: 'bg-amber-500/20 text-amber-200 border-amber-500/40',
    purple: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    emerald: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    orange: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
    slate: 'bg-slate-700/40 text-slate-300 border-slate-600/50',
  };

  const RING_HEX = {
    red: '#ef4444',
    sky: '#38bdf8',
    amber: '#f59e0b',
    yellow: '#fbbf24',
    purple: '#c084fc',
    emerald: '#34d399',
    orange: '#fb923c',
    slate: '#94a3b8',
  };

  function getTooltipEl() {
    return document.getElementById('hoverTooltip');
  }

  function isViewingBack() {
    const st = HWLab.state;
    return st.viewMode === 'back'
      || (st.viewMode === 'world' && HWLab.World3D && HWLab.World3D.isViewingBack());
  }

  function positionTooltip(evt) {
    const tooltipEl = getTooltipEl();
    if (!tooltipEl || tooltipEl.classList.contains('hidden') || !evt) return;
    const pad = 16;
    let x = evt.clientX + pad;
    let y = evt.clientY + pad;
    const rect = tooltipEl.getBoundingClientRect();
    if (x + rect.width > window.innerWidth - 12) x = evt.clientX - rect.width - pad;
    if (y + rect.height > window.innerHeight - 12) y = evt.clientY - rect.height - pad;
    tooltipEl.style.left = `${Math.max(8, x)}px`;
    tooltipEl.style.top = `${Math.max(8, y)}px`;
  }

  function showHoverTooltip(item, evt) {
    const tooltipEl = getTooltipEl();
    const titleEl = document.getElementById('ttTitle');
    const coordEl = document.getElementById('ttCoord');
    const bodyEl = document.getElementById('ttBody');
    if (!tooltipEl || !item) return;

    const project = HWLab.state.project;
    const plugin = HWLab.state.plugin;
    const backView = isViewingBack();

    if (plugin && typeof plugin.formatTooltip === 'function') {
      const custom = plugin.formatTooltip(item, { project, isBackView: backView });
      if (custom) {
        titleEl.textContent = custom.title;
        coordEl.textContent = custom.coord;
        bodyEl.innerHTML = custom.bodyHtml;
        tooltipEl.classList.remove('hidden');
        if (evt) positionTooltip(evt);
        return;
      }
    }

    titleEl.textContent = item.name || item.label || item.id;
    coordEl.textContent = item.side === 'back' ? 'BACK SIDE' : (item.side === 'front' ? 'FRONT FACE' : 'PART');
    const summary = item.summary || '';
    const snip = summary.length > 155 ? `${summary.slice(0, 155)}…` : summary;
    bodyEl.innerHTML = `<p class="text-[10.5px] text-slate-300 leading-snug">${HWLab.escapeHtml(snip)}</p>`;
    tooltipEl.classList.remove('hidden');
    if (evt) positionTooltip(evt);
  }

  function showWireTooltip(wire, evt) {
    const tooltipEl = getTooltipEl();
    const titleEl = document.getElementById('ttTitle');
    const coordEl = document.getElementById('ttCoord');
    const bodyEl = document.getElementById('ttBody');
    if (!tooltipEl || !wire) return;

    titleEl.textContent = `${wire.id || 'Wire'} · ${wire.colorName || wire.net}`;
    coordEl.textContent = `${wire.awg || 30} AWG`;
    bodyEl.innerHTML = `
      <div class="font-mono text-[10px] text-emerald-300">${HWLab.escapeHtml(wire.fromLabel || '')} → ${HWLab.escapeHtml(wire.toLabel || '')}</div>
      ${wire.notes ? `<p class="text-[10px] text-slate-300 leading-snug mt-0.5">${HWLab.escapeHtml(wire.notes)}</p>` : ''}
    `;
    tooltipEl.classList.remove('hidden');
    if (evt) positionTooltip(evt);
  }

  function hideHoverTooltip() {
    const tooltipEl = getTooltipEl();
    if (tooltipEl) tooltipEl.classList.add('hidden');
  }

  function updateInspectorPanel(item, isPinned) {
    const titleEl = document.getElementById('inspTitle');
    const badgeEl = document.getElementById('inspCoordBadge');
    const sumEl = document.getElementById('inspSummary');
    const gridEl = document.getElementById('inspPinGrid');
    const clearBtn = document.getElementById('btnClearPin');
    if (!titleEl || !item) return;
    if (clearBtn) clearBtn.classList.toggle('hidden', !isPinned);

    const project = HWLab.state.project;
    const plugin = HWLab.state.plugin;
    const backView = isViewingBack();

    if (item._isWire) {
      titleEl.textContent = `Wire ${item.id || ''} (${item.colorName || item.net})`;
      badgeEl.textContent = `${item.awg || 30} AWG · Net: ${item.net}`;
      sumEl.innerHTML = `<strong>${HWLab.escapeHtml(item.fromLabel || 'Start')}</strong> → <strong>${HWLab.escapeHtml(item.toLabel || 'End')}</strong>${item.notes ? ` · ${HWLab.escapeHtml(item.notes)}` : ''}`;
      const pts = item.points || [];
      const board = project.board;
      const startPt = pts[0];
      const endPt = pts[pts.length - 1];
      let lenMm = 0;
      for (let i = 1; i < pts.length; i++) {
        lenMm += HWLab.distMm(board, pts[i - 1], pts[i]);
      }
      gridEl.innerHTML = `
        <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
          <div class="text-[10px] font-mono text-emerald-400 font-semibold">From Hole</div>
          <div class="font-mono text-xs font-bold text-white">${startPt ? HWLab.fmtHoleDual(board, startPt[0], startPt[1], backView) : '—'}</div>
        </div>
        <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
          <div class="text-[10px] font-mono text-sky-400 font-semibold">To Hole · Est. Length</div>
          <div class="font-mono text-xs font-bold text-white">${endPt ? HWLab.fmtHoleDual(board, endPt[0], endPt[1], backView) : '—'} · ~${(lenMm + 2.0).toFixed(1)} mm</div>
        </div>
      `;
      return;
    }

    if (plugin && typeof plugin.formatInspector === 'function') {
      const custom = plugin.formatInspector(item, { project, isBackView: backView });
      if (custom) {
        titleEl.textContent = custom.title;
        badgeEl.textContent = custom.badge;
        sumEl.innerHTML = custom.summaryHtml;
        gridEl.innerHTML = custom.pinGridHtml;
        return;
      }
    }

    titleEl.textContent = item.name || item.id;
    badgeEl.textContent = item.coords || (item.side === 'back' ? 'BACK SIDE' : 'FRONT FACE');
    sumEl.textContent = item.summary || '';

    const board = project.board;
    const pins = item.pins || [];
    if (!pins.length) {
      gridEl.innerHTML = `<div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-[11px] text-slate-400">Mechanical / non-pinned assembly (${HWLab.escapeHtml(item.value || item.type)}).</div>`;
      return;
    }

    gridEl.innerHTML = pins.map((p) => {
      const coordTxt = p.coord ? HWLab.fmtHoleDual(board, p.coord[0], p.coord[1], backView) : '—';
      const cls = p.forbidden
        ? 'bg-red-500/25 text-red-200 border-red-500/60'
        : (BADGE_CLASSES[p.color] || BADGE_CLASSES.slate);
      return `
        <div class="p-2 rounded-xl bg-slate-950/80 border ${p.forbidden ? 'border-red-500/45' : 'border-slate-800'} flex flex-col gap-0.5">
          <div class="flex items-center justify-between gap-1">
            <span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border ${cls}">${HWLab.escapeHtml(p.label)}</span>
            <span class="font-mono text-[11px] font-bold text-white">${HWLab.escapeHtml(coordTxt)}</span>
          </div>
          <p class="text-[11px] text-slate-400 leading-snug">${HWLab.escapeHtml(p.role || '')}</p>
        </div>
      `;
    }).join('');
  }

  function renderSelectionHighlights() {
    const gHighlights = document.getElementById('layerSelectionHighlights');
    if (!gHighlights) return;
    while (gHighlights.firstChild) gHighlights.removeChild(gHighlights.firstChild);

    const active = HWLab.state.pinnedItem || HWLab.state.hoveredItem;
    const project = HWLab.state.project;
    if (!active || !project) return;
    const board = project.board;
    const viewMode = HWLab.state.viewMode === 'world' ? 'front' : HWLab.state.viewMode;
    const metrics = HWLab.getBoardMetrics(board);

    if (active._isWire && active.points && active.points.length >= 2) {
      const d = active.points.map(([c, r], idx) => {
        const p = HWLab.holePos2D(board, c, r, viewMode);
        return `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      }).join(' ');
      HWLab.el('path', { d, fill: 'none', stroke: '#ffffff', 'stroke-width': 6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: 0.75 }, gHighlights);
      HWLab.el('path', { d, fill: 'none', stroke: active.color || '#22d3ee', 'stroke-width': 3.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, gHighlights);
      return;
    }

    const pins = active.pins || [];
    const ringR = Math.max(6.5, Math.min(11.5, metrics.svgPitch * 0.40));
    pins.forEach((pin) => {
      if (!pin.coord) return;
      const p = HWLab.holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
      const col = pin.forbidden ? '#ef4444' : (RING_HEX[pin.color] || '#34d399');
      HWLab.el('circle', { cx: p.x, cy: p.y, r: ringR, fill: 'none', stroke: col, 'stroke-width': 2.2, class: 'pad-highlight' }, gHighlights);
    });
  }

  function resetToProjectSummary() {
    const project = HWLab.state.project;
    if (!project) return;
    const titleEl = document.getElementById('inspTitle');
    const badgeEl = document.getElementById('inspCoordBadge');
    const sumEl = document.getElementById('inspSummary');
    const gridEl = document.getElementById('inspPinGrid');
    const clearBtn = document.getElementById('btnClearPin');
    if (clearBtn) clearBtn.classList.add('hidden');
    if (titleEl) titleEl.textContent = 'Component & Pinout Inspector';
    if (badgeEl) badgeEl.textContent = 'Hover or click any part / wire';
    if (sumEl) sumEl.innerHTML = project.meta?.inspectorIntroHtml || HWLab.escapeHtml(project.meta?.description || '');
    if (gridEl) {
      const cards = project.meta?.inspectorCards || [];
      if (cards.length) {
        gridEl.innerHTML = cards.map((c) => `
          <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
            <div class="text-[11px] font-mono ${c.titleClass || 'text-emerald-400'} font-semibold mb-0.5">${HWLab.escapeHtml(c.title)}</div>
            <p class="text-[11px] text-slate-400 leading-snug">${c.bodyHtml || HWLab.escapeHtml(c.body || '')}</p>
          </div>
        `).join('');
      } else {
        const parts = HWLab.getActiveParts();
        const wires = HWLab.getActiveWires();
        gridEl.innerHTML = `
          <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
            <div class="text-[11px] font-mono text-emerald-400 font-semibold mb-0.5">Board Geometry</div>
            <p class="text-[11px] text-slate-400 leading-snug">${project.board.cols}×${project.board.rows} grid (${project.board.widthMm.toFixed(1)}×${project.board.heightMm.toFixed(1)} mm @ ${project.board.pitchMm} mm pitch)</p>
          </div>
          <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800">
            <div class="text-[11px] font-mono text-cyan-400 font-semibold mb-0.5">Active Design Elements</div>
            <p class="text-[11px] text-slate-400 leading-snug">${parts.length} components · ${wires.length} routed point-to-point wires · ${(project.steps || []).length} build steps</p>
          </div>
        `;
      }
    }
  }

  function pinItem(item) {
    HWLab.state.pinnedItem = item;
    updateInspectorPanel(item, true);
    renderSelectionHighlights();
  }

  function pinWire(wire) {
    const wrapped = Object.assign({ _isWire: true }, wire);
    HWLab.state.pinnedItem = wrapped;
    updateInspectorPanel(wrapped, true);
    renderSelectionHighlights();
  }

  function clearPinnedSelection(resetPanel = false) {
    HWLab.state.pinnedItem = null;
    const clearBtn = document.getElementById('btnClearPin');
    if (clearBtn) clearBtn.classList.add('hidden');
    if (resetPanel) {
      resetToProjectSummary();
    } else {
      const badgeEl = document.getElementById('inspCoordBadge');
      if (badgeEl) badgeEl.textContent = 'Hover or click any part / wire';
    }
    renderSelectionHighlights();
  }

  function bindPartEvents(svgGroup, part, skipClickPin = false) {
    svgGroup.addEventListener('mouseenter', (evt) => {
      HWLab.state.hoveredItem = part;
      showHoverTooltip(part, evt);
      if (!HWLab.state.pinnedItem) {
        updateInspectorPanel(part, false);
        renderSelectionHighlights();
      }
    });
    svgGroup.addEventListener('mousemove', positionTooltip);
    svgGroup.addEventListener('mouseleave', () => {
      HWLab.state.hoveredItem = null;
      hideHoverTooltip();
      if (!HWLab.state.pinnedItem) renderSelectionHighlights();
    });
    if (!skipClickPin) {
      svgGroup.addEventListener('click', (e) => {
        e.stopPropagation();
        if (HWLab.Tutorial && HWLab.Tutorial.onBoardPartClick(part)) return;
        pinItem(part);
      });
    }
  }

  function init() {
    const svg = document.getElementById('perfboardSvg');
    if (svg) {
      svg.addEventListener('click', () => {
        if (HWLab.state.pinnedItem) clearPinnedSelection(false);
      });
    }
    const clearBtn = document.getElementById('btnClearPin');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => clearPinnedSelection(true));
    }
  }

  HWLab.Inspector = {
    init,
    positionTooltip,
    showHoverTooltip,
    showWireTooltip,
    hideHoverTooltip,
    updateInspectorPanel,
    renderSelectionHighlights,
    resetToProjectSummary,
    pinItem,
    pinWire,
    clearPinnedSelection,
    bindPartEvents,
  };
})(window.HWLab);
