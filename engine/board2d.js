(function (HWLab) {
  'use strict';

  // =========================================================================
  // PROJECT-AGNOSTIC 2D INTERACTIVE PERFBOARD SVG RENDERER
  // Renders ANY cols x rows perfboard from project.json with exact Front/Back
  // mirroring, silkscreen conventions, plated pads, component library parts,
  // dynamic net-filtered wires, clearance overlays, and Build Studio hooks.
  // =========================================================================
  function clearGroup(id) {
    const node = document.getElementById(id);
    if (!node) return null;
    while (node.firstChild) node.removeChild(node.firstChild);
    return node;
  }

  function renderKeychainRing(gKeychain, board, metrics, isBack) {
    if (!board.keychainRing) return;
    const el = HWLab.el;
    const kr = board.keychainRing;
    const ringX = isBack ? (metrics.x + metrics.w - 27.5) : (metrics.x + 27.5);
    const ringY = metrics.y + 27.5;

    el('rect', {
      x: ringX - 5.5, y: ringY - 40, width: 11, height: 34, rx: 5,
      fill: 'none', stroke: 'url(#silverMetal)', 'stroke-width': 4.5,
    }, gKeychain);
    el('circle', {
      cx: ringX, cy: ringY - 66, r: 30,
      fill: 'none', stroke: 'url(#silverMetal)', 'stroke-width': 6.5,
    }, gKeychain);
    el('circle', {
      cx: ringX, cy: ringY - 66, r: 26,
      fill: 'none', stroke: '#94a3b8', 'stroke-width': 1.2, 'stroke-dasharray': '12 4',
    }, gKeychain);

    const lbl = el('text', {
      x: isBack ? (ringX - 42) : (ringX + 42),
      y: ringY - 62,
      'text-anchor': isBack ? 'end' : 'start',
      fill: '#94a3b8',
      'font-family': 'JetBrains Mono, monospace',
      'font-size': 10,
      'font-weight': 600,
    }, gKeychain);
    lbl.textContent = kr.label || 'Keyring Split Ring (Top Corner)';
  }

  function renderSubstrate(gPcb, board, metrics, isBack) {
    const el = HWLab.el;
    const m = metrics;
    const maskFill = board.maskColor || 'url(#pcbBaseGrad)';

    el('rect', {
      x: m.x, y: m.y, width: m.w, height: m.h, rx: 10,
      fill: maskFill.startsWith('#') ? 'url(#pcbBaseGrad)' : maskFill,
      stroke: '#10b981', 'stroke-opacity': 0.38, 'stroke-width': 1.8,
    }, gPcb);
    el('rect', { x: m.x + 2, y: m.y + 2, width: m.w - 4, height: m.h - 4, rx: 8, fill: 'url(#pcbWeave)' }, gPcb);
    el('rect', {
      x: m.x + 6, y: m.y + 6, width: m.w - 12, height: m.h - 12, rx: 5,
      fill: 'none', stroke: '#d1fae5', 'stroke-opacity': 0.16, 'stroke-width': 1,
    }, gPcb);

    // Optional solid oval edge pads (e.g. PY-4cm*6cm board)
    const silk = board.silkscreen || {};
    if (silk.ovalEdgePads) {
      for (let col = 2; col <= board.cols - 1; col++) {
        const x = HWLab.holePos2D(board, col, 1, isBack ? 'back' : 'front').x;
        [m.y + 27.5, m.y + m.h - 27.5].forEach((py) => {
          el('ellipse', { cx: x, cy: py, rx: 8.5, ry: 14.5, fill: 'url(#solderGrad)', stroke: '#64748b', 'stroke-width': 0.9 }, gPcb);
        });
      }
    }

    // Mounting holes (either explicit col/row or corner offset)
    const mounts = board.mountingHoles || [];
    mounts.forEach((mh) => {
      let mx, my;
      if (mh.col !== undefined && mh.row !== undefined) {
        const pt = HWLab.holePos2D(board, mh.col, mh.row, isBack ? 'back' : 'front');
        mx = pt.x; my = pt.y;
      } else if (mh.corner) {
        const ox = (mh.offsetMm || 2.5) * m.pxPerMm;
        const oy = (mh.offsetMm || 2.5) * m.pxPerMm;
        const isLeft = mh.corner.includes('L');
        const isTop = mh.corner.includes('T');
        const effLeft = isBack ? !isLeft : isLeft;
        mx = effLeft ? (m.x + ox) : (m.x + m.w - ox);
        my = isTop ? (m.y + oy) : (m.y + m.h - oy);
      } else {
        return;
      }
      const rDrill = Math.max(4.5, ((mh.drillMm || 2.2) / 2) * m.pxPerMm);
      const rRing = Math.max(rDrill + 2.0, ((mh.odMm || 3.4) / 2) * m.pxPerMm);
      el('circle', { cx: mx, cy: my, r: rRing, fill: 'none', stroke: '#94a3b8', 'stroke-opacity': 0.45, 'stroke-width': 1.2 }, gPcb);
      el('circle', { cx: mx, cy: my, r: rDrill, fill: '#05080f', stroke: '#475569', 'stroke-width': 1.5 }, gPcb);
    });
  }

  function renderHolesAndSilkscreen(gHoles, board, metrics, viewMode, padLookup) {
    const el = HWLab.el;
    const m = metrics;
    const isBack = viewMode === 'back';
    const silk = board.silkscreen || {};
    const fontSz = Math.max(6.2, Math.min(8.6, m.svgPitch * 0.31));
    const padR = Math.max(4.2, Math.min(8.6, m.svgPitch * 0.30));
    const holeR = Math.max(2.0, Math.min(4.4, m.svgPitch * 0.155));

    // Column headers along top & bottom edges (thin out labels on very wide boards if dense, keep every col legible)
    const colStep = board.cols > 24 ? 2 : 1;
    for (let col = 1; col <= board.cols; col++) {
      if (colStep > 1 && col !== 1 && col !== board.cols && col % colStep !== 0) continue;
      const pTop = HWLab.holePos2D(board, col, 1, viewMode);
      const colStr = HWLab.fmtCol(board, col, isBack ? 'back' : 'front');
      const colLabel = silk.style === 'grid-cr' ? `${silk.colPrefix || 'C'}${colStr}` : colStr;
      const yTop = silk.ovalEdgePads ? (m.y + m.marginY - 17) : (m.y + Math.max(10, m.marginY * 0.45));
      const yBot = silk.ovalEdgePads ? (m.y + m.h - m.marginY + 23) : (m.y + m.h - Math.max(4, m.marginY * 0.25));
      [yTop, yBot].forEach((ty) => {
        const t = el('text', {
          x: pTop.x, y: ty, 'text-anchor': 'middle',
          fill: '#dcfce7', 'fill-opacity': 0.85,
          'font-family': 'JetBrains Mono, monospace', 'font-size': fontSz, 'font-weight': 600,
        }, gHoles);
        t.textContent = colLabel;
      });
    }

    // Row labels along left & right edges
    const rowStep = board.rows > 30 ? 2 : 1;
    const reversedBack = HWLab.hasReversedBackRows(board);
    for (let row = 1; row <= board.rows; row++) {
      if (rowStep > 1 && row !== 1 && row !== board.rows && row % rowStep !== 0) continue;
      const y = HWLab.holePos2D(board, 1, row, viewMode).y + fontSz * 0.35;
      const frontR = silk.style === 'grid-cr'
        ? `${silk.rowPrefix || 'R'}${HWLab.fmtRow(board, row, 'front')}`
        : HWLab.fmtRow(board, row, 'front');
      const backR = silk.style === 'grid-cr'
        ? `${silk.rowPrefix || 'R'}${HWLab.fmtRow(board, row, 'back')}`
        : HWLab.fmtRow(board, row, 'back');

      if (!isBack) {
        const xL = m.x + Math.max(12, m.marginX * 0.42);
        const xR = m.x + m.w - Math.max(12, m.marginX * 0.42);
        [xL, xR].forEach((tx) => {
          const t = el('text', {
            x: tx, y, 'text-anchor': 'middle',
            fill: '#dcfce7', 'fill-opacity': 0.85,
            'font-family': 'JetBrains Mono, monospace', 'font-size': fontSz, 'font-weight': 600,
          }, gHoles);
          t.textContent = frontR;
        });
      } else if (reversedBack) {
        // Left board edge: printed reversed Back letter (e.g. T->A)
        const tPrint = el('text', {
          x: m.x + Math.max(12, m.marginX * 0.42), y, 'text-anchor': 'middle',
          fill: '#fef08a', 'fill-opacity': 0.92,
          'font-family': 'JetBrains Mono, monospace', 'font-size': fontSz, 'font-weight': 700,
        }, gHoles);
        tPrint.textContent = backR;

        // Cyan REF column outside left edge showing Front reference row
        const tRef = el('text', {
          x: m.x - 14, y, 'text-anchor': 'middle',
          fill: '#38bdf8', 'fill-opacity': 0.9,
          'font-family': 'JetBrains Mono, monospace', 'font-size': fontSz * 0.95, 'font-weight': 700,
        }, gHoles);
        tRef.textContent = frontR;
      } else {
        const xL = m.x + Math.max(12, m.marginX * 0.42);
        const xR = m.x + m.w - Math.max(12, m.marginX * 0.42);
        [xL, xR].forEach((tx) => {
          const t = el('text', {
            x: tx, y, 'text-anchor': 'middle',
            fill: '#fef08a', 'fill-opacity': 0.85,
            'font-family': 'JetBrains Mono, monospace', 'font-size': fontSz, 'font-weight': 600,
          }, gHoles);
          t.textContent = frontR;
        });
      }
    }

    if (isBack && reversedBack) {
      const tRefHdr = el('text', {
        x: m.x - 14, y: m.y + m.marginY - 17, 'text-anchor': 'middle',
        fill: '#38bdf8', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.0, 'font-weight': 700,
      }, gHoles);
      tRefHdr.textContent = 'REF';

      if (silk.backFactoryText) {
        const tx = m.x + m.w - 15;
        const ty = m.y + m.h / 2;
        const tModel = el('text', {
          x: tx, y: ty, 'text-anchor': 'middle',
          transform: `rotate(90 ${tx} ${ty})`,
          fill: '#bbf7d0', 'fill-opacity': 0.66,
          'font-family': 'JetBrains Mono, monospace', 'font-size': 8.2, 'font-weight': 700,
        }, gHoles);
        tModel.textContent = silk.backFactoryText;
      }
    }

    // All through-hole plated copper/HASL pads (interactive hover coordinate readout!)
    const coordEl = document.getElementById('coordReadout');
    for (let row = 1; row <= board.rows; row++) {
      for (let col = 1; col <= board.cols; col++) {
        const { x, y } = HWLab.holePos2D(board, col, row, viewMode);
        const key = `${col},${row}`;
        const padInfo = padLookup.get(key);
        const gPad = el('g', { class: padInfo ? 'svg-interactive' : '' }, gHoles);
        el('circle', { cx: x, cy: y, r: padR, fill: 'url(#padRingGrad)', opacity: 0.92 }, gPad);
        el('circle', { cx: x, cy: y, r: holeR, fill: '#04070d' }, gPad);
        el('circle', { cx: x, cy: y, r: Math.max(padR + 2.2, m.svgPitch * 0.46), fill: 'transparent' }, gPad);

        gPad.addEventListener('mouseenter', () => {
          if (!coordEl) return;
          const holeTxt = HWLab.fmtHoleDual(board, col, row, isBack);
          coordEl.textContent = padInfo
            ? `${holeTxt} · ${padInfo.entries[0].part.shortName || padInfo.entries[0].part.id} ${padInfo.entries[0].pin.label}`
            : `Pad ${holeTxt}`;
        });
        if (padInfo) {
          gPad.addEventListener('click', (e) => {
            e.stopPropagation();
            if (HWLab.Inspector) HWLab.Inspector.pinItem(padInfo.entries[0].part);
          });
        }
      }
    }
  }

  function renderFrontBridges(gLayer, board, bridges, viewMode, isFront, isXray, stepId) {
    if (!bridges || !bridges.length) return;
    const el = HWLab.el;
    bridges.forEach((br) => {
      if (stepId < (br.stepInstalled || 1)) return;
      const p1 = HWLab.holePos2D(board, br.from[0], br.from[1], viewMode);
      const p2 = HWLab.holePos2D(board, br.to[0], br.to[1], viewMode);
      if (isFront) {
        el('line', { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: '#475569', 'stroke-width': 6.0, 'stroke-linecap': 'round', opacity: 0.9 }, gLayer);
        el('line', { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: 'url(#solderGrad)', 'stroke-width': 4.0, 'stroke-linecap': 'round', opacity: 0.98 }, gLayer);
        el('circle', { cx: p2.x, cy: p2.y, r: 4.8, fill: 'url(#solderGrad)', stroke: '#475569', 'stroke-width': 0.7, opacity: 0.94 }, gLayer);
      } else {
        el('line', {
          x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
          stroke: br.color || '#38bdf8', 'stroke-width': 2.2, 'stroke-dasharray': '3 2', opacity: isXray ? 0.85 : 0.55,
        }, gLayer);
      }
    });
  }

  function renderWires(gTraces, project, wires, viewMode, isBack, isXray, metrics, stepId) {
    const el = HWLab.el;
    const state = HWLab.state;
    const board = project.board;
    const alpha = isBack ? 0.96 : (isXray ? 0.88 : 0.22);
    const width = isBack ? Math.max(2.6, Math.min(4.2, metrics.svgPitch * 0.16)) : (isXray ? 2.8 : 1.8);
    const coordEl = document.getElementById('coordReadout');

    wires.forEach((w) => {
      if (state.layers[w.net] === false) return;
      if (state.tutorialMode && stepId < (w.stepInstalled || 1)) return;
      if (!w.points || w.points.length < 2) return;

      const d = w.points.map(([c, r], idx) => {
        const p = HWLab.holePos2D(board, c, r, viewMode);
        return `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
      }).join(' ');

      const wireColor = w.color || (HWLab.getNetMeta(project, w.net)?.color) || '#94a3b8';
      const isDarkWire = wireColor.toLowerCase() === '#111827' || wireColor.toLowerCase() === '#0f172a' || wireColor.toLowerCase() === '#1e293b';
      const outlineCol = isDarkWire ? '#94a3b8' : '#020617';

      const gWire = el('g', { class: (isBack || isXray) ? 'svg-interactive' : '' }, gTraces);
      if (isBack || isXray) {
        el('path', {
          d, fill: 'none', stroke: outlineCol, 'stroke-width': width + 2.0,
          'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: alpha * 0.72,
        }, gWire);
      }
      const attrs = {
        d, fill: 'none', stroke: wireColor, 'stroke-width': width,
        'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: alpha,
      };
      if (w.dash) attrs['stroke-dasharray'] = w.dash;
      if ((isBack || isXray) && !isDarkWire) attrs.filter = 'url(#traceGlow)';
      el('path', attrs, gWire);

      // Invisible wider hit path for effortless wire inspection in 2D!
      if (isBack || isXray) {
        const hit = el('path', { d, fill: 'none', stroke: 'transparent', 'stroke-width': Math.max(10, width + 8) }, gWire);
        hit.addEventListener('mouseenter', (evt) => {
          if (coordEl) coordEl.textContent = `${w.id || w.net}: ${w.fromLabel || ''} → ${w.toLabel || ''}`;
          if (HWLab.Inspector) HWLab.Inspector.showWireTooltip(w, evt);
        });
        hit.addEventListener('mousemove', (evt) => {
          if (HWLab.Inspector) HWLab.Inspector.positionTooltip(evt);
        });
        hit.addEventListener('mouseleave', () => {
          if (HWLab.Inspector) HWLab.Inspector.hideHoverTooltip();
        });
        hit.addEventListener('click', (e) => {
          e.stopPropagation();
          if (HWLab.Inspector) HWLab.Inspector.pinWire(w);
        });
      }
    });

    // Solder joints on Back view for all installed part pins
    if (isBack) {
      const parts = HWLab.getActiveParts();
      const jointR = Math.max(3.6, Math.min(6.8, metrics.svgPitch * 0.25));
      parts.forEach((part) => {
        if (state.tutorialMode && stepId < (part.stepInstalled || 1)) return;
        if (part.type === 'battery-cr2032-pack' || part.type === 'battery-aa-pack' || part.type === 'acrylic-armor') return;
        (part.pins || []).forEach((pin) => {
          if (pin.forbidden || !pin.coord) return;
          const pt = HWLab.holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
          const gS = el('g', { class: 'svg-interactive' }, gTraces);
          el('circle', { cx: pt.x, cy: pt.y, r: jointR, fill: 'url(#solderGrad)', stroke: '#334155', 'stroke-width': 0.8 }, gS);
          el('circle', { cx: pt.x - jointR * 0.24, cy: pt.y - jointR * 0.24, r: jointR * 0.27, fill: '#ffffff', opacity: 0.78 }, gS);
          el('circle', { cx: pt.x, cy: pt.y, r: jointR * 0.18, fill: '#64748b' }, gS);
          if (HWLab.Inspector) HWLab.Inspector.bindPartEvents(gS, part);
        });
      });
    }
  }

  function renderGenericClearance(gClear, project, metrics, viewMode) {
    const el = HWLab.el;
    const board = project.board;
    const m = metrics;
    // Outer board dimension brackets
    const dimTop = el('text', {
      x: m.x + m.w / 2, y: m.y - 8, 'text-anchor': 'middle',
      fill: '#34d399', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10, 'font-weight': 700,
    }, gClear);
    dimTop.textContent = `${board.widthMm.toFixed(2)} mm (${board.cols} cols × ${board.pitchMm} mm)`;

    // If enclosure & Z-stackup zones exist (e.g. ESP32-S3 Handheld), show Upper/Lower rear split line!
    if (board.enclosure && board.enclosure.rearZones) {
      const uy1 = board.enclosure.rearZones.upper_zone?.y_range_cm?.[1];
      const ly0 = board.enclosure.rearZones.lower_zone?.y_range_cm?.[0];
      if (uy1 && ly0) {
        const splitRow = 1 + ((uy1 * 10 - (board.enclosure.holeC01R01Mm?.[1] || 4.85)) / board.pitchMm);
        const ySplit = HWLab.holePos2D(board, 1, splitRow, viewMode).y;
        el('line', {
          x1: m.x + 6, y1: ySplit, x2: m.x + m.w - 6, y2: ySplit,
          stroke: '#fbbf24', 'stroke-width': 1.8, 'stroke-dasharray': '7 4',
        }, gClear);
        const lbl = el('text', {
          x: m.x + m.w / 2, y: ySplit - 5, 'text-anchor': 'middle',
          fill: '#fde68a', 'font-family': 'JetBrains Mono, monospace', 'font-size': 8.5, 'font-weight': 700,
        }, gClear);
        lbl.textContent = `REAR XY SPLIT · Upper Y ≤ ${uy1.toFixed(2)} cm (MCU/SD) | Lower Y ≥ ${ly0.toFixed(2)} cm (Battery Bay)`;
      }
    }
  }

  function renderBoard() {
    const state = HWLab.state;
    const project = state.project;
    if (!project) return;
    const board = project.board;
    const metrics = HWLab.getBoardMetrics(board);

    const svg = document.getElementById('perfboardSvg');
    if (svg) {
      svg.setAttribute('viewBox', `0 0 ${metrics.viewBoxW} ${metrics.viewBoxH}`);
      svg.setAttribute('aria-label', `${board.cols}x${board.rows} Interactive Perfboard Renderer`);
    }

    const viewMode = state.viewMode === 'world' ? 'front' : state.viewMode;
    const isFront = viewMode === 'front';
    const isBack = viewMode === 'back';
    const isXray = viewMode === 'xray';
    const stepId = state.tutorialMode ? (state.tutorialStepId || 1) : 99;

    const orientBadge = document.getElementById('viewOrientationBadge');
    if (orientBadge) {
      if (state.viewMode === 'world') {
        orientBadge.textContent = `3D CAD · ${board.widthMm.toFixed(1)}×${board.heightMm.toFixed(1)}×${board.thicknessMm} mm`;
      } else if (isFront) {
        orientBadge.textContent = `Front Face · ${board.cols}×${board.rows} (${HWLab.fmtHole(board, 1, 1, 'front')} → ${HWLab.fmtHole(board, board.cols, board.rows, 'front')})`;
      } else if (isBack) {
        orientBadge.textContent = HWLab.hasReversedBackRows(board)
          ? `Back Face · Mirrored (Print ${HWLab.fmtRow(board, 1, 'back')}→${HWLab.fmtRow(board, board.rows, 'back')})`
          : `Back Face · Mirrored (${HWLab.fmtCol(board, board.cols)} → ${HWLab.fmtCol(board, 1)})`;
      } else {
        orientBadge.textContent = `X-Ray · Both Sides (${board.cols}×${board.rows})`;
      }
    }

    const gKeychain = clearGroup('layerKeychain');
    const gPcb = clearGroup('layerPcbSubstrate');
    const gHoles = clearGroup('layerHolesAndSilkscreen');
    const gBackPower = clearGroup('layerBackPowerStage');
    const gTraces = clearGroup('layerTracesBack');
    const gBackComps = clearGroup('layerBackComponents');
    const gFrontComps = clearGroup('layerComponentsFront');
    const gClear = clearGroup('layerClearanceOverlay');
    const gGlows = clearGroup('layerLedGlows');

    HWLab.ledDomNodes = [];
    const padLookup = HWLab.buildPadLookup();

    renderKeychainRing(gKeychain, board, metrics, isBack);
    renderSubstrate(gPcb, board, metrics, isBack);
    renderHolesAndSilkscreen(gHoles, board, metrics, viewMode, padLookup);

    const activeBridges = HWLab.getActiveBridges();
    renderFrontBridges(gBackComps, board, activeBridges, viewMode, isFront, isXray, stepId);

    const activeParts = HWLab.getActiveParts();
    const activeWires = HWLab.getActiveWires();

    const bindPartEvents = (grp, part, skipClickPin = false) => {
      if (HWLab.Inspector) HWLab.Inspector.bindPartEvents(grp, part, skipClickPin);
      if (part.props && part.props.clickAction && state.plugin && typeof state.plugin.onPartClick === 'function') {
        grp.addEventListener('click', (e) => {
          e.stopPropagation();
          state.plugin.onPartClick(part, part.props.clickAction);
        });
      }
    };

    const registerLedNode = (idx, node) => {
      if (idx !== undefined && idx >= 0) HWLab.ledDomNodes[idx] = node;
    };

    const baseCtx = {
      gGlow: gGlows,
      gPower: gBackPower,
      board,
      metrics,
      viewMode,
      isFront,
      isBack,
      isXray,
      stepId,
      el: HWLab.el,
      holePos2D: HWLab.holePos2D,
      bindPartEvents,
      registerLedNode,
      state,
      toggles3d: state.toggles3d,
      plugin: state.plugin,
    };

    // Draw back power / mechanical enclosures first
    activeParts.forEach((part) => {
      if (state.tutorialMode && stepId < (part.stepInstalled || 1)) return;
      if (part.type === 'battery-cr2032-pack' || part.type === 'battery-aa-pack' || part.type === 'acrylic-armor') {
        const compDef = HWLab.Components.get(part.type);
        compDef.render2D(Object.assign({}, baseCtx, { g: gBackPower }), part);
      }
    });

    // Draw wires
    renderWires(gTraces, project, activeWires, viewMode, isBack, isXray, metrics, stepId);

    // Draw back components
    activeParts.forEach((part) => {
      if (state.tutorialMode && stepId < (part.stepInstalled || 1)) return;
      if (part.side !== 'back') return;
      if (part.type === 'battery-cr2032-pack' || part.type === 'battery-aa-pack' || part.type === 'acrylic-armor') return;
      const compDef = HWLab.Components.get(part.type);
      compDef.render2D(Object.assign({}, baseCtx, { g: gBackComps }), part);
    });

    // Draw front components (in Back view, ghost/solder indicators still render cleanly)
    activeParts.forEach((part) => {
      if (state.tutorialMode && stepId < (part.stepInstalled || 1)) return;
      if (part.side !== 'front') return;
      const compDef = HWLab.Components.get(part.type);
      compDef.render2D(Object.assign({}, baseCtx, { g: gFrontComps }), part);
    });

    // Clearance overlay (generic + optional plugin-specific calipers like LED-to-LED mm)
    if (state.layers.clearance) {
      renderGenericClearance(gClear, project, metrics, viewMode);
      if (state.plugin && typeof state.plugin.renderClearance2D === 'function') {
        state.plugin.renderClearance2D(gClear, baseCtx);
      }
    }

    if (state.plugin && typeof state.plugin.afterRender2D === 'function') {
      state.plugin.afterRender2D(baseCtx);
    }

    if (HWLab.Inspector) HWLab.Inspector.renderSelectionHighlights();
    if (HWLab.Tutorial) HWLab.Tutorial.renderTutorialOverlay();
    if (HWLab.World3D) HWLab.World3D.markDirty();
  }

  HWLab.Board2D = {
    renderBoard,
  };
  HWLab.renderBoard = renderBoard;
})(window.HWLab);
