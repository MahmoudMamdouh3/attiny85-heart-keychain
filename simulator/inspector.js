(function (Sim) {
  'use strict';

  // =========================================================================
  // 8. LIVE HOVER TOOLTIP & CLICK-TO-PIN INSPECTOR
  // =========================================================================
  function getTooltipEl() {
    return document.getElementById('hoverTooltip');
  }

  function positionTooltip(evt) {
    const tooltipEl = getTooltipEl();
    if (!tooltipEl || tooltipEl.classList.contains('hidden')) return;
    const pad = 16;
    let x = evt.clientX + pad;
    let y = evt.clientY + pad;
    const rect = tooltipEl.getBoundingClientRect();
    if (x + rect.width > window.innerWidth - 12) x = evt.clientX - rect.width - pad;
    if (y + rect.height > window.innerHeight - 12) y = evt.clientY - rect.height - pad;
    tooltipEl.style.left = `${Math.max(8, x)}px`;
    tooltipEl.style.top  = `${Math.max(8, y)}px`;
  }

  function showHoverTooltip(item, evt) {
    const tooltipEl = getTooltipEl();
    const titleEl = document.getElementById('ttTitle');
    const coordEl = document.getElementById('ttCoord');
    const bodyEl  = document.getElementById('ttBody');

    if (item.idx !== undefined) {
      const leds = Sim.activeLeds();
      const n = leds.length;
      const prev = leds[(item.idx - 1 + n) % n];
      const next = leds[(item.idx + 1) % n];
      const dPrev = Sim.ledSpacingMm(item, prev);
      const dNext = Sim.ledSpacingMm(item, next);

      const isBackView = Sim.state.viewMode === 'back'
        || (Sim.state.viewMode === 'world' && typeof Sim.isWorldViewingBack === 'function' && Sim.isWorldViewingBack());
      const fmtPinTt = (c, r) => isBackView
        ? `${Sim.fmtCoord(c, r)} <span class="text-amber-300/90">[${Sim.fmtBackCoord(c, r)}]</span>`
        : Sim.fmtCoord(c, r);

      titleEl.textContent = item.label;
      coordEl.textContent = isBackView
        ? `${Sim.fmtCoord(item.col, item.row)}–${Sim.fmtCoord(item.col + 1, item.row + 1)} (Back ${Sim.fmtBackCoord(item.col, item.row)}–${Sim.fmtBackCoord(item.col + 1, item.row + 1)})`
        : `${Sim.fmtCoord(item.col, item.row)}–${Sim.fmtCoord(item.col + 1, item.row + 1)}`;
      bodyEl.innerHTML = `
        <div class="grid grid-cols-2 gap-1 font-mono text-[10px]">
          <span class="text-amber-300">DIN: ${fmtPinTt(...item.pins.DIN)}</span>
          <span class="text-red-400">VCC: ${fmtPinTt(...item.pins.VDD)}</span>
          <span class="text-sky-400">GND: ${fmtPinTt(...item.pins.GND)}</span>
          <span class="text-amber-200">DOUT: ${fmtPinTt(...item.pins.DOUT)}</span>
        </div>
        <div class="pt-1 border-t border-slate-800 text-[10px] font-mono flex justify-between">
          <span>Prev #${prev.idx}: <strong class="text-emerald-300">${dPrev.toFixed(2)} mm</strong></span>
          <span>Next #${next.idx}: <strong class="text-emerald-300">${dNext.toFixed(2)} mm</strong></span>
        </div>
        <div class="text-[10px] text-slate-400">Splay Standoff: <strong class="text-sky-300">+3.0 mm spacer</strong> (0 flange contact)</div>
      `;
    } else {
      titleEl.textContent = item.name;
      coordEl.textContent = item.side === 'back' ? 'BACK SIDE' : 'FRONT FACE';
      const snip = item.summary.length > 145 ? `${item.summary.slice(0, 145)}…` : item.summary;
      bodyEl.innerHTML = `<p class="text-[10.5px] text-slate-300 leading-snug">${snip}</p>`;
    }

    tooltipEl.classList.remove('hidden');
    if (evt) positionTooltip(evt);
  }

  function hideHoverTooltip() {
    const tooltipEl = getTooltipEl();
    if (tooltipEl) tooltipEl.classList.add('hidden');
  }

  function bindInspectorEvents(svgGroup, item, skipClickPin = false) {
    svgGroup.addEventListener('mouseenter', (evt) => {
      Sim.state.hoveredItem = item;
      showHoverTooltip(item, evt);
      if (!Sim.state.pinnedItem) {
        updateInspectorPanel(item, false);
        renderSelectionHighlights();
      }
    });
    svgGroup.addEventListener('mousemove', positionTooltip);
    svgGroup.addEventListener('mouseleave', () => {
      Sim.state.hoveredItem = null;
      hideHoverTooltip();
      if (!Sim.state.pinnedItem) renderSelectionHighlights();
    });
    if (!skipClickPin) {
      svgGroup.addEventListener('click', (e) => {
        e.stopPropagation();
        Sim.state.pinnedItem = item;
        updateInspectorPanel(item, true);
        renderSelectionHighlights();
      });
    }
  }

  function updateInspectorPanel(item, isPinned) {
    const titleEl = document.getElementById('inspTitle');
    const badgeEl = document.getElementById('inspCoordBadge');
    const sumEl   = document.getElementById('inspSummary');
    const gridEl  = document.getElementById('inspPinGrid');
    document.getElementById('btnClearPin').classList.toggle('hidden', !isPinned);

    if (item.idx !== undefined) {
      const leds = Sim.activeLeds();
      const n = leds.length;
      const prev = leds[(item.idx - 1 + n) % n];
      const next = leds[(item.idx + 1) % n];
      const dPrev = Sim.ledSpacingMm(item, prev);
      const dNext = Sim.ledSpacingMm(item, next);
      const mirrorIdx = (n - item.idx) % n;

      titleEl.textContent = item.label;
      badgeEl.textContent = `2×2 Block ${Sim.fmtCoord(item.col, item.row)}–${Sim.fmtCoord(item.col + 1, item.row + 1)}`;
      sumEl.innerHTML = `Center <span class="font-mono text-white">(${item.col + 0.5}, ${item.row + 0.5})</span> · Mirror partner: <strong class="text-pink-300">LED ${mirrorIdx}</strong> · Uniform <strong class="text-sky-300">~3.0 mm standoff</strong> (cardboard shim) for gentle 2×2 leg splay. Spacing: Prev (#${prev.idx}) = <span class="font-mono text-emerald-300">${dPrev.toFixed(2)} mm</span>, Next (#${next.idx}) = <span class="font-mono text-emerald-300">${dNext.toFixed(2)} mm</span>.`;

      const isBackView = Sim.state.viewMode === 'back'
        || (Sim.state.viewMode === 'world' && typeof Sim.isWorldViewingBack === 'function' && Sim.isWorldViewingBack());
      const fmtPin = (c, r) => isBackView
        ? `${Sim.fmtCoord(c, r)} (Back ${Sim.fmtBackCoord(c, r)})`
        : Sim.fmtCoord(c, r);
      const pinInfo = [
        { k: 'DIN',  cls: 'bg-amber-500/20 text-amber-300 border-amber-500/40', desc: item.idx === 0 ? 'Receives data from back 330Ω Resistor OUT (10I / Back 10L)' : `Data IN from LED ${item.idx - 1} DOUT (${fmtPin(...prev.pins.DOUT)})` },
        { k: 'VDD',  cls: 'bg-red-500/20 text-red-300 border-red-500/40',       desc: 'Inner VCC (+5.3V) 30 AWG Red Insulated Bus' },
        { k: 'GND',  cls: 'bg-sky-500/20 text-sky-300 border-sky-500/40',       desc: 'Outer GND (0V) 30 AWG Black (4-color kit: Blue) Bus' },
        { k: 'DOUT', cls: 'bg-amber-500/20 text-amber-200 border-amber-500/40', desc: item.idx === n - 1 ? 'End of daisy-chain (NC — leave unsoldered)' : `Data OUT to LED ${item.idx + 1} DIN (${fmtPin(...next.pins.DIN)})` },
      ];

      gridEl.innerHTML = pinInfo.map(pi => `
        <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col gap-0.5">
          <div class="flex items-center justify-between">
            <span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border ${pi.cls}">${pi.k}</span>
            <span class="font-mono text-xs font-bold text-white">Hole ${fmtPin(...item.pins[pi.k])}</span>
          </div>
          <p class="text-[11px] text-slate-400 leading-snug">${pi.desc}</p>
        </div>
      `).join('');
    } else {
      titleEl.textContent = item.name;
      badgeEl.textContent = item.coords;
      sumEl.textContent = item.summary;
      const colorMap = {
        red:    'bg-red-500/20 text-red-300 border-red-500/40',
        sky:    'bg-sky-500/20 text-sky-300 border-sky-500/40',
        amber:  'bg-amber-500/20 text-amber-300 border-amber-500/40',
        purple: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
        slate:  'bg-slate-700/40 text-slate-300 border-slate-600/50',
      };
      const isBackView = Sim.state.viewMode === 'back'
        || (Sim.state.viewMode === 'world' && typeof Sim.isWorldViewingBack === 'function' && Sim.isWorldViewingBack());
      gridEl.innerHTML = item.pins.map(p => {
        const coordTxt = isBackView
          ? `${Sim.fmtCoord(...p.coord)} (Back ${Sim.fmtBackCoord(...p.coord)})`
          : Sim.fmtCoord(...p.coord);
        return `
        <div class="p-2 rounded-xl bg-slate-950/80 border border-slate-800 flex flex-col gap-0.5">
          <div class="flex items-center justify-between gap-1">
            <span class="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold border ${colorMap[p.color] || colorMap.slate}">${p.label}</span>
            <span class="font-mono text-[11px] font-bold text-white">${coordTxt}</span>
          </div>
          <p class="text-[11px] text-slate-400 leading-snug">${p.role}</p>
        </div>
      `;
      }).join('');
    }
  }

  function renderSelectionHighlights() {
    const gHighlights = document.getElementById('layerSelectionHighlights');
    if (!gHighlights) return;
    while (gHighlights.firstChild) gHighlights.removeChild(gHighlights.firstChild);
    const active = Sim.state.pinnedItem || Sim.state.hoveredItem;
    if (!active) return;

    if (active.idx !== undefined) {
      const colMap = { DIN: '#f59e0b', VDD: '#ef4444', GND: '#38bdf8', DOUT: '#fbbf24' };
      const pTL = Sim.holePos(active.col, active.row);
      const pBR = Sim.holePos(active.col + 1, active.row + 1);
      const centerX = (pTL.x + pBR.x) / 2;
      const centerY = (pTL.y + pBR.y) / 2;

      Object.entries(active.pins).forEach(([pinName, [c, r]]) => {
        const p = Sim.holePos(c, r);
        const isTop = p.y < centerY;
        const isLeft = p.x < centerX;
        const lx = Math.max(24, Math.min(496, p.x + (isLeft ? -11 : 11)));
        const ly = isTop ? (p.y - 25) : (p.y + 12);

        Sim.el('circle', { cx: p.x, cy: p.y, r: 11.5, fill: 'none', stroke: colMap[pinName], 'stroke-width': 2.5, class: 'pad-highlight' }, gHighlights);
        Sim.el('line', {
          x1: p.x, y1: isTop ? (p.y - 11.5) : (p.y + 11.5),
          x2: lx, y2: isTop ? (ly + 13) : ly,
          stroke: colMap[pinName], 'stroke-width': 1, 'stroke-opacity': 0.8
        }, gHighlights);
        Sim.el('rect', { x: lx - 16, y: ly, width: 32, height: 13, rx: 3.5, fill: '#020617', stroke: colMap[pinName], 'stroke-width': 1 }, gHighlights);
        const t = Sim.el('text', {
          x: lx, y: ly + 9.5, 'text-anchor': 'middle',
          fill: colMap[pinName], 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 700
        }, gHighlights);
        t.textContent = pinName;
      });
    } else {
      const colMap = { red: '#ef4444', sky: '#38bdf8', amber: '#f59e0b', purple: '#c084fc', slate: '#94a3b8' };
      active.pins.forEach(pin => {
        const p = Sim.holePos(...pin.coord);
        Sim.el('circle', { cx: p.x, cy: p.y, r: 10.5, fill: 'none', stroke: colMap[pin.color] || '#34d399', 'stroke-width': 2.2, class: 'pad-highlight' }, gHighlights);
      });
    }
  }

  let defaultInspectorHtml = null;

  function clearPinnedSelection(resetPanel = false) {
    Sim.state.pinnedItem = null;
    const clearBtn = document.getElementById('btnClearPin');
    if (clearBtn) clearBtn.classList.add('hidden');
    const badgeEl = document.getElementById('inspCoordBadge');
    if (badgeEl) badgeEl.textContent = 'Hover or click any LED / part';
    if (resetPanel && defaultInspectorHtml) {
      const titleEl = document.getElementById('inspTitle');
      const sumEl   = document.getElementById('inspSummary');
      const gridEl  = document.getElementById('inspPinGrid');
      if (titleEl) titleEl.textContent = defaultInspectorHtml.title;
      if (sumEl)   sumEl.innerHTML     = defaultInspectorHtml.summary;
      if (gridEl)  gridEl.innerHTML    = defaultInspectorHtml.grid;
    }
    renderSelectionHighlights();
  }

  function initInspectorEvents() {
    const titleEl = document.getElementById('inspTitle');
    const sumEl   = document.getElementById('inspSummary');
    const gridEl  = document.getElementById('inspPinGrid');
    if (titleEl && sumEl && gridEl) {
      defaultInspectorHtml = {
        title: titleEl.textContent,
        summary: sumEl.innerHTML,
        grid: gridEl.innerHTML,
      };
    }
    document.getElementById('perfboardSvg').addEventListener('click', () => {
      if (Sim.state.pinnedItem) clearPinnedSelection();
    });
    document.getElementById('btnClearPin').addEventListener('click', () => clearPinnedSelection(false));
  }

  Object.assign(Sim, {
    showHoverTooltip,
    hideHoverTooltip,
    bindInspectorEvents,
    updateInspectorPanel,
    renderSelectionHighlights,
    clearPinnedSelection,
    initInspectorEvents,
  });
})(window.HeartSim = window.HeartSim || {});
