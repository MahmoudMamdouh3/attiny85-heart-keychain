(function (Sim) {
  'use strict';

  // =========================================================================
  // 7. SVG RENDERER (CLEAN FRONT vs BACK HARDWARE vs X-RAY)
  // =========================================================================
  Sim.ledDomNodes = [];

  function renderBoard() {
    const state = Sim.state;
    const el = Sim.el;
    const holePos = Sim.holePos;
    const COMPONENTS = Sim.COMPONENTS;
    const BOARD = Sim.BOARD;
    const COLS = Sim.COLS;
    const ROWS = Sim.ROWS;

    const gKeychain   = document.getElementById('layerKeychain');
    const gSubstrate  = document.getElementById('layerPcbSubstrate');
    const gHoles      = document.getElementById('layerHolesAndSilkscreen');
    const gTraces     = document.getElementById('layerTracesBack');
    const gBackPower  = document.getElementById('layerBackPowerStage');
    const gBackComps  = document.getElementById('layerBackComponents');
    const gComponents = document.getElementById('layerComponentsFront');
    const gClearance  = document.getElementById('layerClearanceOverlay');
    const gLedGlows   = document.getElementById('layerLedGlows');
    const gHighlights = document.getElementById('layerSelectionHighlights');
    const gTutorial   = document.getElementById('layerTutorialHighlights');

    const isFront = state.viewMode === 'front';
    const isBack  = state.viewMode === 'back';
    const isXray  = state.viewMode === 'xray';
    const leds = Sim.activeLeds();

    [gKeychain, gSubstrate, gHoles, gTraces, gBackPower, gBackComps, gComponents, gClearance, gLedGlows, gHighlights, gTutorial].forEach(g => {
      if (g) while (g.firstChild) g.removeChild(g.firstChild);
    });
    Sim.ledDomNodes = [];

    document.getElementById('dataRangeLabel').textContent = `0 → ${leds.length - 1}`;
    const badge = document.getElementById('viewOrientationBadge');
    if (isFront) badge.textContent = 'Front · Clean Face (01 → 14)';
    else if (isBack) badge.textContent = 'Back · Mirrored Hardware (14 → 01)';
    else badge.textContent = 'X-Ray · Both Layers (01 → 14)';

    if (state.density === 12) {
      document.getElementById('clearanceSpanBadge').textContent = '7.18–10.78 mm (Zero Flange Contact)';
      document.getElementById('clearanceMinNote').textContent = '≥7.18 mm';
      document.getElementById('clearanceGapNote').textContent = '≥+1.38 mm';
    } else {
      document.getElementById('clearanceSpanBadge').textContent = '9.16–11.36 mm (Zero Flange Contact)';
      document.getElementById('clearanceMinNote').textContent = '≥9.16 mm';
      document.getElementById('clearanceGapNote').textContent = '≥+3.36 mm';
    }

    // --- A. KEYCHAIN RING ---
    const mLeftX  = BOARD.x + 22;
    const mRightX = BOARD.x + BOARD.w - 22;
    const mTopY   = BOARD.y + 22;
    const mBotY   = BOARD.y + BOARD.h - 22;
    const ringX   = isBack ? mLeftX : mRightX;

    el('circle', {
      cx: ringX + (isBack ? 10 : -10), cy: 27, r: 22,
      fill: 'none', stroke: 'url(#silverMetal)', 'stroke-width': 4.6
    }, gKeychain);
    el('circle', {
      cx: ringX + (isBack ? 10 : -10), cy: 27, r: 19.3,
      fill: 'none', stroke: '#475569', 'stroke-width': 0.9, 'stroke-opacity': 0.65
    }, gKeychain);

    for (let i = 0; i < 6; i++) {
      el('rect', {
        x: ringX - 11, y: 55 + i * 7.5, width: 22, height: 6, rx: 3,
        fill: 'url(#silverMetal)', stroke: '#334155', 'stroke-width': 0.9
      }, gKeychain);
    }
    el('path', {
      d: `M ${ringX - 4} 97 C ${ringX - 6} 113, ${ringX - 6} 125, ${ringX} ${mTopY + 3}`,
      fill: 'none', stroke: 'url(#silverMetal)', 'stroke-width': 3.5, 'stroke-linecap': 'round'
    }, gKeychain);
    el('path', {
      d: `M ${ringX + 4} 97 C ${ringX + 6} 113, ${ringX + 6} 125, ${ringX} ${mTopY + 3}`,
      fill: 'none', stroke: '#94a3b8', 'stroke-width': 2.1, 'stroke-linecap': 'round'
    }, gKeychain);

    // --- B. FR4 PERFBOARD SUBSTRATE ---
    el('rect', {
      x: BOARD.x, y: BOARD.y, width: BOARD.w, height: BOARD.h, rx: 10,
      fill: 'url(#pcbBaseGrad)', 'fill-opacity': isXray ? 0.62 : 0.98,
      stroke: '#166534', 'stroke-width': 2.5
    }, gSubstrate);
    el('rect', {
      x: BOARD.x + 1, y: BOARD.y + 1, width: BOARD.w - 2, height: BOARD.h - 2, rx: 9,
      fill: 'url(#pcbWeave)', 'pointer-events': 'none'
    }, gSubstrate);
    el('rect', {
      x: BOARD.x + 5, y: BOARD.y + 5, width: BOARD.w - 10, height: BOARD.h - 10, rx: 7,
      fill: 'none', stroke: '#34d399', 'stroke-opacity': 0.16, 'stroke-width': 1
    }, gSubstrate);

    // --- C. CORNER HOLES, OVAL EDGE PADS, SILKSCREEN & 280 PADS ---
    [[mLeftX, mTopY], [mRightX, mTopY], [mLeftX, mBotY], [mRightX, mBotY]].forEach(([cx, cy]) => {
      el('circle', { cx, cy, r: 10.5, fill: 'url(#padRingGrad)' }, gHoles);
      el('circle', { cx, cy, r: 6.2, fill: '#070a10', stroke: '#334155', 'stroke-width': 0.8 }, gHoles);
    });

    for (let c = 1; c <= COLS; c++) {
      const pTop = holePos(c, 1);
      const pBot = holePos(c, ROWS);
      const x = pTop.x;

      if (c >= 2 && c <= 13) {
        el('rect', {
          x: x - 7.5, y: BOARD.y + 12, width: 15, height: 22, rx: 7.5,
          fill: 'url(#padRingGrad)', stroke: '#785f2c', 'stroke-width': 0.65
        }, gHoles);
        el('ellipse', { cx: x, cy: BOARD.y + 23, rx: 3.1, ry: 6, fill: '#070a10' }, gHoles);

        el('rect', {
          x: x - 7.5, y: BOARD.y + BOARD.h - 34, width: 15, height: 22, rx: 7.5,
          fill: 'url(#padRingGrad)', stroke: '#785f2c', 'stroke-width': 0.65
        }, gHoles);
        el('ellipse', { cx: x, cy: BOARD.y + BOARD.h - 23, rx: 3.1, ry: 6, fill: '#070a10' }, gHoles);
      }

      const tTop = el('text', {
        x, y: pTop.y - 16, 'text-anchor': 'middle',
        fill: '#d1fae5', 'fill-opacity': 0.88,
        'font-family': 'JetBrains Mono, monospace', 'font-size': 9.5, 'font-weight': 600
      }, gHoles);
      tTop.textContent = Sim.fmtCol(c);

      const tBot = el('text', {
        x, y: pBot.y + 23, 'text-anchor': 'middle',
        fill: '#d1fae5', 'fill-opacity': 0.88,
        'font-family': 'JetBrains Mono, monospace', 'font-size': 9.5, 'font-weight': 600
      }, gHoles);
      tBot.textContent = Sim.fmtCol(c);
    }

    for (let r = 1; r <= ROWS; r++) {
      const py = holePos(1, r).y;
      [BOARD.x + 21, BOARD.x + BOARD.w - 21].forEach(lx => {
        const t = el('text', {
          x: lx, y: py + 3.5, 'text-anchor': 'middle',
          fill: '#d1fae5', 'fill-opacity': 0.88,
          'font-family': 'JetBrains Mono, monospace', 'font-size': 10, 'font-weight': 600
        }, gHoles);
        t.textContent = Sim.fmtRow(r);
      });
    }

    for (let r = 1; r <= ROWS; r++) {
      for (let c = 1; c <= COLS; c++) {
        const { x, y } = holePos(c, r);
        const gPad = el('g', {}, gHoles);
        el('circle', { cx: x, cy: y, r: 8.1, fill: 'url(#padRingGrad)' }, gPad);
        el('circle', { cx: x, cy: y, r: 4.1, fill: '#090d14' }, gPad);
        const hit = el('circle', { cx: x, cy: y, r: 12, fill: 'transparent' }, gPad);
        hit.addEventListener('mouseenter', () => {
          document.getElementById('coordReadout').textContent = `Pad: Col ${Sim.fmtCol(c)} · Row ${Sim.fmtRow(r)}`;
        });
      }
    }

    // --- D. BACK-SIDE 30 AWG INSULATED WIRES & SOLDER JOINTS ---
    renderTraces(gTraces, isBack, isXray, leds);

    // --- E. REAR CR2032 HOLDERS & SPLIT KAPTON ZONES (BACK / X-RAY) ---
    if (isBack || isXray) {
      renderBackBatteryPack(gBackPower, isBack, isXray);
    }

    // --- F. BACK-MOUNTED HARDWARE (DIP-8 SOCKET, 0.1uF, 330R, 1N4007, 470uF) ---
    renderBackComponents(gBackComps, isFront, isBack, isXray);

    // --- G. CLEAN FRONT-SIDE COMPONENTS (ONLY LEDs + 3 CONTROLS!) ---
    renderFrontComponents(gComponents, gLedGlows, isBack, isXray, leds);

    // --- H. CLEARANCE OVERLAY ---
    if (state.layers.clearance) {
      renderClearanceOverlay(gClearance, leds);
    }

    // --- I. SELECTION HIGHLIGHTS, TUTORIAL HIGHLIGHTS & LIVE LED VISUALS ---
    Sim.renderSelectionHighlights();
    if (typeof Sim.renderTutorialOverlay === 'function') {
      Sim.renderTutorialOverlay();
    }
    Sim.applyLedVisuals();
  }

  function renderBackBatteryPack(gBackPower, isBack, isXray) {
    const el = Sim.el;
    const holePos = Sim.holePos;
    const gP = el('g', { opacity: isBack ? 0.85 : 0.28, 'pointer-events': 'none' }, gBackPower);
    const gHit = el('g', { class: 'svg-interactive', opacity: isBack ? 0.92 : 0.35 }, gBackPower);

    const pLeft  = holePos(1, 1);
    const pRight = holePos(14, 1);
    const kx = Math.min(pLeft.x, pRight.x) - 10;
    const kw = Math.abs(pRight.x - pLeft.x) + 20;

    const topZoneY1 = holePos(1, 1).y - 16;
    const topZoneY2 = holePos(1, 8).y + 10;
    const botZoneY1 = holePos(1, 13).y - 10;
    const botZoneY2 = holePos(1, 19).y + 14;

    [[topZoneY1, topZoneY2, 'TOP KAPTON ZONE (Rows A–H)'], [botZoneY1, botZoneY2, 'BOT KAPTON ZONE (Rows M–T)']].forEach(([y1, y2, txt]) => {
      el('rect', {
        x: kx, y: y1, width: kw, height: y2 - y1, rx: 9,
        fill: '#d97706', 'fill-opacity': isBack ? 0.12 : 0.06,
        stroke: '#f59e0b', 'stroke-opacity': 0.40, 'stroke-width': 1.1, 'stroke-dasharray': '5 3'
      }, gP);
      const lbl = el('text', {
        x: kx + 10, y: y1 + 12, 'text-anchor': 'start',
        fill: '#fbbf24', 'fill-opacity': 0.8,
        'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 700
      }, gP);
      lbl.textContent = txt;
    });

    const pGapTop = holePos(7.5, 8.6).y;
    const gapLbl = el('text', {
      x: holePos(7.5, 8.5).x, y: pGapTop + 2, 'text-anchor': 'middle',
      fill: '#34d399', 'fill-opacity': 0.85,
      'font-family': 'JetBrains Mono, monospace', 'font-size': 7.2, 'font-weight': 700
    }, gP);
    gapLbl.textContent = 'OPEN CENTER SOCKET BAY (11.5 mm)';

    if (Sim.state.powerSource === 'usb_lipo') {
      const pMid = holePos(7.5, 16.5);
      el('rect', {
        x: pMid.x - 95, y: pMid.y - 54, width: 190, height: 108, rx: 12,
        fill: '#1e293b', 'fill-opacity': 0.62, stroke: '#94a3b8', 'stroke-width': 2, 'stroke-dasharray': isXray ? '6 4' : ''
      }, gP);
      el('rect', {
        x: pMid.x - 95, y: pMid.y - 54, width: 190, height: 108, rx: 12,
        fill: 'none', stroke: 'transparent', 'stroke-width': 10, 'pointer-events': 'stroke'
      }, gHit);
      const t1 = el('text', {
        x: pMid.x, y: pMid.y - 4, 'text-anchor': 'middle',
        fill: '#f8fafc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10, 'font-weight': 700
      }, gHit);
      t1.textContent = '5V USB / Protected LiPo';
      const t2 = el('text', {
        x: pMid.x, y: pMid.y + 12, 'text-anchor': 'middle',
        fill: '#cbd5e1', 'font-family': 'JetBrains Mono, monospace', 'font-size': 8
      }, gHit);
      t2.textContent = '(Hard case only; bypass 1N4007 for 3.7V)';
    } else {
      const holders = [
        { row: 3.8,  title: 'TOP CR2032 HOLDER #1 (3.0V)', sub: '23 mm Flat · Rows A–H' },
        { row: 17.4, title: 'BOT CR2032 HOLDER #2 (3.0V)', sub: '23 mm Flat · Rows M–T' },
      ];
      const pH1 = holePos(7.5, holders[0].row);
      const pH2 = holePos(7.5, holders[1].row);
      const rHolder = 126;

      el('path', {
        d: `M ${pH1.x + rHolder - 6} ${pH1.y + 20} C ${pH1.x + rHolder + 18} ${pH1.y + 130}, ${pH2.x + rHolder + 18} ${pH2.y - 130}, ${pH2.x + rHolder - 6} ${pH2.y - 20}`,
        fill: 'none', stroke: '#f59e0b', 'stroke-width': 2.8, 'stroke-dasharray': '5 3'
      }, gP);

      holders.forEach((h, hi) => {
        const pC = holePos(7.5, h.row);
        const lblY = hi === 0 ? (pC.y + 42) : (pC.y - 42);
        el('circle', {
          cx: pC.x, cy: pC.y, r: rHolder,
          fill: '#0f172a', 'fill-opacity': isBack ? 0.44 : 0.18,
          stroke: '#64748b', 'stroke-width': 2, 'stroke-dasharray': isXray ? '5 4' : ''
        }, gP);
        el('circle', {
          cx: pC.x, cy: pC.y, r: 108,
          fill: 'url(#coinCellGrad)', 'fill-opacity': isBack ? 0.26 : 0.12,
          stroke: '#cbd5e1', 'stroke-width': 1.4
        }, gP);
        // Only rim & center label pill intercept clicks so all pads & solder joints stay inspectable
        el('circle', {
          cx: pC.x, cy: pC.y, r: rHolder,
          fill: 'none', stroke: 'transparent', 'stroke-width': 10, 'pointer-events': 'stroke'
        }, gHit);
        el('rect', {
          x: pC.x - 92, y: lblY - 16, width: 184, height: 32, rx: 7,
          fill: '#020617', 'fill-opacity': isBack ? 0.68 : 0.34,
          stroke: '#475569', 'stroke-opacity': 0.55, 'stroke-width': 0.8
        }, gHit);
        const t1 = el('text', {
          x: pC.x, y: lblY - 3, 'text-anchor': 'middle',
          fill: '#f8fafc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 9.2, 'font-weight': 700
        }, gHit);
        t1.textContent = h.title;
        const t2 = el('text', {
          x: pC.x, y: lblY + 10, 'text-anchor': 'middle',
          fill: '#cbd5e1', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.8
        }, gHit);
        t2.textContent = h.sub;
      });

      const pBPos = holePos(7, 20);
      const pBNeg = holePos(10, 20);
      el('path', {
        d: `M ${pH2.x - 45} ${pH2.y + 92} L ${pBPos.x} ${pBPos.y}`,
        fill: 'none', stroke: '#ef4444', 'stroke-width': 3.0, 'stroke-linecap': 'round'
      }, gP);
      el('path', {
        d: `M ${pH1.x - 115} ${pH1.y + 52} C ${pH1.x - 135} ${pH1.y + 220}, ${pBNeg.x - 20} ${pBNeg.y - 100}, ${pBNeg.x} ${pBNeg.y}`,
        fill: 'none', stroke: '#38bdf8', 'stroke-width': 2.8, 'stroke-linecap': 'round', 'stroke-dasharray': '6 3'
      }, gP);
    }

    Sim.bindInspectorEvents(gHit, Sim.COMPONENTS.backBatteryPack);
  }

  function renderBackComponents(gBackComps, isFront, isBack, isXray) {
    const el = Sim.el;
    const holePos = Sim.holePos;
    const COMPONENTS = Sim.COMPONENTS;

    if (isFront) {
      ['attiny85', 'cap100nf', 'resistor', 'diode', 'cap470uf', 'battPads'].forEach(key => {
        const comp = COMPONENTS[key];
        comp.pins.forEach(pin => {
          const p = holePos(pin.coord[0], pin.coord[1]);
          const gDot = el('g', { class: 'svg-interactive' }, gBackComps);
          el('circle', { cx: p.x, cy: p.y, r: 4.8, fill: 'url(#solderGrad)', stroke: '#475569', 'stroke-width': 0.7, opacity: 0.92 }, gDot);
          Sim.bindInspectorEvents(gDot, comp);
        });
      });
      return;
    }

    const alpha = isBack ? 0.96 : 0.44;

    // 1. 8-Pin DIP Socket + ATtiny85-20PU
    {
      const comp = COMPONENTS.attiny85;
      const p6Top = holePos(6, 9);
      const p9Bot = holePos(9, 12);
      const p6Mid = holePos(6, 10.5);
      const xMin = Math.min(p6Top.x, p9Bot.x);
      const xMax = Math.max(p6Top.x, p9Bot.x);
      const yMin = Math.min(p6Top.y, p9Bot.y);
      const yMax = Math.max(p6Top.y, p9Bot.y);

      const gIc = el('g', { class: 'svg-interactive', opacity: alpha, filter: isBack ? 'url(#compShadow)' : '' }, gBackComps);

      [6, 7, 8, 9].forEach(c => {
        const pT = holePos(c, 9);
        const pB = holePos(c, 12);
        el('rect', { x: pT.x - 3, y: pT.y - 3, width: 6, height: 12, rx: 1.5, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 0.7 }, gIc);
        el('rect', { x: pB.x - 3, y: pB.y - 9, width: 6, height: 12, rx: 1.5, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 0.7 }, gIc);
      });

      const bx = xMin - 11;
      const by = yMin + 6;
      const bw = (xMax - xMin) + 22;
      const bh = (yMax - yMin) - 12;
      el('rect', { x: bx - 3, y: by - 3, width: bw + 6, height: bh + 6, rx: 4, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.2 }, gIc);
      el('rect', { x: bx, y: by, width: bw, height: bh, rx: 3.5, fill: 'url(#icBodyGrad)', stroke: '#334155', 'stroke-width': 1.1 }, gIc);

      const notchOnRight = p6Mid.x > holePos(9, 10.5).x;
      const nx = notchOnRight ? (bx + bw) : bx;
      const ny = by + bh / 2;
      el('path', {
        d: notchOnRight
          ? `M ${nx} ${ny - 9} A 9 9 0 0 0 ${nx} ${ny + 9}`
          : `M ${nx} ${ny - 9} A 9 9 0 0 1 ${nx} ${ny + 9}`,
        fill: '#070a10', stroke: '#475569', 'stroke-width': 1
      }, gIc);
      el('circle', { cx: notchOnRight ? (nx - 11) : (nx + 11), cy: by + 11, r: 2.6, fill: '#94a3b8' }, gIc);

      const t1 = el('text', {
        x: bx + bw / 2, y: by + bh / 2 - 2, 'text-anchor': 'middle',
        fill: '#e2e8f0', 'font-family': 'JetBrains Mono, monospace', 'font-size': 9.5, 'font-weight': 700
      }, gIc);
      t1.textContent = 'ATtiny85';
      const t2 = el('text', {
        x: bx + bw / 2, y: by + bh / 2 + 10, 'text-anchor': 'middle',
        fill: '#34d399', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.2, 'font-weight': 600
      }, gIc);
      t2.textContent = 'DIP-8 SOCKET';

      Sim.bindInspectorEvents(gIc, comp);
    }

    // 2. 0.1uF (104) Ceramic Cap
    {
      const comp = COMPONENTS.cap100nf;
      const pT = holePos(5, 10);
      const pB = holePos(5, 12);
      const cx = pT.x;
      const cy = (pT.y + pB.y) / 2;
      const gC = el('g', { class: 'svg-interactive', opacity: alpha, filter: isBack ? 'url(#compShadow)' : '' }, gBackComps);

      el('line', { x1: cx, y1: pT.y, x2: cx, y2: pB.y, stroke: '#cbd5e1', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, gC);
      el('rect', { x: cx - 7, y: cy - 20, width: 14, height: 40, rx: 6, fill: '#d97706', stroke: '#92400e', 'stroke-width': 1 }, gC);
      const t = el('text', {
        x: cx, y: cy + 3, 'text-anchor': 'middle',
        transform: `rotate(-90 ${cx} ${cy})`,
        fill: '#fef3c7', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7, 'font-weight': 700
      }, gC);
      t.textContent = '104';
      Sim.bindInspectorEvents(gC, comp);
    }

    // 3. 330R Resistor
    {
      const comp = COMPONENTS.resistor;
      const pT = holePos(10, 9);
      const pB = holePos(10, 12);
      const cx = pT.x;
      const cy = (pT.y + pB.y) / 2;
      const gR = el('g', { class: 'svg-interactive', opacity: alpha, filter: isBack ? 'url(#compShadow)' : '' }, gBackComps);

      el('line', { x1: cx, y1: pT.y, x2: cx, y2: pB.y, stroke: '#cbd5e1', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, gR);
      el('rect', { x: cx - 7.5, y: cy - 22, width: 15, height: 44, rx: 5.5, fill: '#e6c28b', stroke: '#926c3a', 'stroke-width': 1 }, gR);
      [[-13, '#f97316'], [-4, '#f97316'], [5, '#78350f'], [14, '#eab308']].forEach(([dy, col]) => {
        el('rect', { x: cx - 7.1, y: cy + dy - 2, width: 14.2, height: 4, fill: col }, gR);
      });
      const rl = el('text', {
        x: cx, y: cy + 3, 'text-anchor': 'middle',
        transform: `rotate(-90 ${cx} ${cy})`,
        fill: '#1e293b', 'font-family': 'JetBrains Mono, monospace', 'font-size': 6.8, 'font-weight': 800
      }, gR);
      rl.textContent = '330Ω';
      Sim.bindInspectorEvents(gR, comp);
    }

    // 4. 1N4007 Diode
    {
      const comp = COMPONENTS.diode;
      const pK = holePos(2, 14);
      const pA = holePos(2, 17);
      const cx = pK.x;
      const cy = (pK.y + pA.y) / 2;
      const gD = el('g', { class: 'svg-interactive', opacity: alpha, filter: isBack ? 'url(#compShadow)' : '' }, gBackComps);

      el('line', { x1: cx, y1: pK.y, x2: cx, y2: pA.y, stroke: '#cbd5e1', 'stroke-width': 3.0, 'stroke-linecap': 'round' }, gD);
      el('rect', { x: cx - 10, y: cy - 25, width: 20, height: 50, rx: 4, fill: '#18181b', stroke: '#52525b', 'stroke-width': 1.2 }, gD);
      el('rect', { x: cx - 9.5, y: cy - 20, width: 19, height: 6, fill: '#e2e8f0' }, gD);
      const td = el('text', {
        x: cx, y: cy + 5, 'text-anchor': 'middle',
        transform: `rotate(-90 ${cx} ${cy + 4})`,
        fill: '#e4e4e7', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 700
      }, gD);
      td.textContent = '1N4007';
      Sim.bindInspectorEvents(gD, comp);
    }

    // 5. 470uF 10V Cap Bent Flat
    {
      const comp = COMPONENTS.cap470uf;
      const pPos = holePos(14, 15);
      const pNeg = holePos(14, 16);
      const cx = pPos.x;
      const cy = (pPos.y + pNeg.y) / 2;
      const gCap = el('g', { class: 'svg-interactive', opacity: alpha, filter: isBack ? 'url(#compShadow)' : '' }, gBackComps);

      el('rect', { x: cx - 19, y: cy - 38, width: 38, height: 76, rx: 8, fill: '#0c4a6e', stroke: '#38bdf8', 'stroke-width': 1.4 }, gCap);
      el('rect', { x: cx - 18.5, y: cy + 14, width: 37, height: 21, rx: 4, fill: '#cbd5e1', opacity: 0.88 }, gCap);
      const t1 = el('text', {
        x: cx, y: cy - 10, 'text-anchor': 'middle',
        fill: '#e0f2fe', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.8, 'font-weight': 700
      }, gCap);
      t1.textContent = '470µF';
      const t2 = el('text', {
        x: cx, y: cy + 2, 'text-anchor': 'middle',
        fill: '#7dd3fc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 6.6
      }, gCap);
      t2.textContent = '+ 14O';
      const t3 = el('text', {
        x: cx, y: cy + 27, 'text-anchor': 'middle',
        fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 800
      }, gCap);
      t3.textContent = '− 14P';
      Sim.bindInspectorEvents(gCap, comp);
    }

    // 6. BATT+ & BATT- Pads
    {
      const comp = COMPONENTS.battPads;
      const pP = holePos(7, 20);
      const pN = holePos(10, 20);
      const gBp = el('g', { class: 'svg-interactive', opacity: alpha }, gBackComps);

      el('circle', { cx: pP.x, cy: pP.y, r: 9.5, fill: '#ef4444', 'fill-opacity': 0.28, stroke: '#ef4444', 'stroke-width': 1.8 }, gBp);
      el('circle', { cx: pN.x, cy: pN.y, r: 9.5, fill: '#38bdf8', 'fill-opacity': 0.28, stroke: '#38bdf8', 'stroke-width': 1.8 }, gBp);

      const tp = el('text', {
        x: pP.x, y: pP.y + 15, 'text-anchor': 'middle',
        fill: '#fca5a5', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 700
      }, gBp);
      tp.textContent = 'BATT+';
      const tn = el('text', {
        x: pN.x, y: pN.y + 15, 'text-anchor': 'middle',
        fill: '#7dd3fc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 700
      }, gBp);
      tn.textContent = 'BATT−';
      Sim.bindInspectorEvents(gBp, comp);
    }
  }

  function renderTraces(gTraces, isBack, isXray, leds) {
    const el = Sim.el;
    const holePos = Sim.holePos;
    const state = Sim.state;
    const sets = Sim.getTraceSets();
    const alpha = isBack ? 0.96 : (isXray ? 0.88 : 0.22);
    const width = isBack ? 4.2 : (isXray ? 3.5 : 2.0);

    const drawGroup = (polylines, color, dash = null) => {
      polylines.forEach(pts => {
        const d = pts.map(([c, r], idx) => {
          const p = holePos(c, r);
          return `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
        }).join(' ');

        if (isBack || isXray) {
          el('path', {
            d, fill: 'none', stroke: '#020617', 'stroke-width': width + 2.2,
            'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: alpha * 0.55
          }, gTraces);
        }
        const attrs = {
          d, fill: 'none', stroke: color, 'stroke-width': width,
          'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: alpha
        };
        if (dash) attrs['stroke-dasharray'] = dash;
        if (isBack || isXray) attrs.filter = 'url(#traceGlow)';
        el('path', attrs, gTraces);
      });
    };

    if (state.layers.gnd)  drawGroup(sets.gnd,  '#38bdf8');
    if (state.layers.vcc)  drawGroup(sets.vcc,  '#ef4444');
    if (state.layers.data) drawGroup(sets.data, '#f59e0b');
    if (state.layers.ctrl) drawGroup(sets.ctrl, '#c084fc', '7 4');

    if (isBack) {
      const drawJoint = (c, r, parentItem) => {
        const { x, y } = holePos(c, r);
        const gS = el('g', { class: 'svg-interactive' }, gTraces);
        el('circle', { cx: x, cy: y, r: 7.0, fill: 'url(#solderGrad)', stroke: '#334155', 'stroke-width': 0.8 }, gS);
        el('circle', { cx: x - 1.6, cy: y - 1.6, r: 1.9, fill: '#ffffff', opacity: 0.78 }, gS);
        el('circle', { cx: x, cy: y, r: 1.3, fill: '#64748b' }, gS);
        Sim.bindInspectorEvents(gS, parentItem);
      };

      leds.forEach(led => {
        Object.values(led.pins).forEach(([c, r]) => drawJoint(c, r, led));
      });
      Object.keys(Sim.COMPONENTS).forEach(key => {
        if (key === 'backBatteryPack') return;
        const comp = Sim.COMPONENTS[key];
        comp.pins.forEach(p => drawJoint(p.coord[0], p.coord[1], comp));
      });

      const gGhost = el('g', { opacity: 0.36, 'pointer-events': 'none' }, gTraces);
      leds.forEach(led => {
        const p1 = holePos(led.col, led.row);
        const p2 = holePos(led.col + 1, led.row + 1);
        const cx = (p1.x + p2.x) / 2;
        const cy = (p1.y + p2.y) / 2;
        el('circle', { cx, cy, r: 18, fill: 'none', stroke: '#f8fafc', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, gGhost);
        if (state.showLedNumbers) {
          const t = el('text', {
            x: cx, y: cy + 3.5, 'text-anchor': 'middle',
            fill: '#f8fafc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 9.5, 'font-weight': 700
          }, gGhost);
          t.textContent = String(led.idx);
        }
      });
    }
  }

  function drawTactileButton(gComponents, comp, tlCoord, brCoord, labelText, labelColor, onClickFn, compAlpha, isXray) {
    const el = Sim.el;
    const holePos = Sim.holePos;
    const pTL = holePos(...tlCoord);
    const pBR = holePos(...brCoord);
    const cx = (pTL.x + pBR.x) / 2;
    const cy = (pTL.y + pBR.y) / 2;
    const gBtn = el('g', { class: 'svg-interactive', opacity: compAlpha, filter: isXray ? '' : 'url(#compShadow)' }, gComponents);

    comp.pins.forEach(pin => {
      const p = holePos(...pin.coord);
      el('circle', { cx: p.x, cy: p.y, r: 4.5, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 0.8 }, gBtn);
    });

    el('rect', { x: cx - 25, y: cy - 25, width: 50, height: 50, rx: 5, fill: '#cbd5e1', stroke: '#334155', 'stroke-width': 1.3 }, gBtn);
    [[-18, -18], [18, -18], [-18, 18], [18, 18]].forEach(([dx, dy]) => {
      el('circle', { cx: cx + dx, cy: cy + dy, r: 2.6, fill: '#1e293b' }, gBtn);
    });
    el('circle', { cx, cy, r: 14.5, fill: '#1e293b', stroke: '#0f172a', 'stroke-width': 1.8 }, gBtn);
    el('circle', { cx: cx - 3, cy: cy - 3, r: 4.8, fill: '#475569', opacity: 0.5 }, gBtn);

    const bLbl = el('text', {
      x: cx, y: cy - 29, 'text-anchor': 'middle',
      fill: labelColor, 'font-family': 'JetBrains Mono, monospace', 'font-size': 8.5, 'font-weight': 700
    }, gBtn);
    bLbl.textContent = labelText;

    Sim.bindInspectorEvents(gBtn, comp, true);
    gBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      onClickFn();
    });
  }

  function renderFrontComponents(gComponents, gLedGlows, isBack, isXray, leds) {
    if (isBack) return;
    const el = Sim.el;
    const holePos = Sim.holePos;
    const state = Sim.state;
    const COMPONENTS = Sim.COMPONENTS;
    const compAlpha = isXray ? 0.62 : 1.0;

    drawTactileButton(
      gComponents, COMPONENTS.modeButton, [1, 18], [3, 20], 'MODE BTN', '#c084fc',
      () => {
        Sim.cyclePattern();
        Sim.showToast(`MODE → ${Sim.formatPatternName(state.pattern)}`);
      },
      compAlpha, isXray
    );

    {
      const comp = COMPONENTS.powerSwitch;
      const p1 = holePos(6, 19);
      const p3 = holePos(8, 19);
      const cx = (p1.x + p3.x) / 2;
      const cy = p1.y;
      const gSw = el('g', { class: 'svg-interactive', opacity: compAlpha, filter: isXray ? '' : 'url(#compShadow)' }, gComponents);

      el('rect', { x: p1.x - 10, y: cy - 13, width: (p3.x - p1.x) + 20, height: 26, rx: 4, fill: '#94a3b8', stroke: '#334155', 'stroke-width': 1.2 }, gSw);
      el('rect', { x: cx - 22, y: cy - 6.5, width: 44, height: 13, rx: 2.5, fill: '#0f172a' }, gSw);

      const nubX = state.powerOn ? (cx + 2) : (cx - 19);
      el('rect', {
        x: nubX, y: cy - 8.5, width: 17, height: 17, rx: 2.5,
        fill: state.powerOn ? '#10b981' : '#475569', stroke: '#f8fafc', 'stroke-width': 1
      }, gSw);
      el('line', { x1: nubX + 6, y1: cy - 5, x2: nubX + 6, y2: cy + 5, stroke: '#0f172a', 'stroke-width': 1.2 }, gSw);
      el('line', { x1: nubX + 11, y1: cy - 5, x2: nubX + 11, y2: cy + 5, stroke: '#0f172a', 'stroke-width': 1.2 }, gSw);

      const swLbl = el('text', {
        x: cx, y: cy - 16, 'text-anchor': 'middle',
        fill: state.powerOn ? '#34d399' : '#94a3b8',
        'font-family': 'JetBrains Mono, monospace', 'font-size': 8.5, 'font-weight': 700
      }, gSw);
      swLbl.textContent = state.powerOn ? 'PWR: ON' : 'PWR: OFF';

      Sim.bindInspectorEvents(gSw, comp, true);
      gSw.addEventListener('click', (e) => {
        e.stopPropagation();
        Sim.togglePower();
      });
    }

    drawTactileButton(
      gComponents, COMPONENTS.colorButton, [12, 18], [14, 20], 'COLOR BTN', '#f472b6',
      () => {
        Sim.cycleColor();
        Sim.showToast(`COLOR → ${Sim.ALL_CYCLE_COLORS[state.colorIdx].name}`);
      },
      compAlpha, isXray
    );

    leds.forEach((led) => {
      const pTL = holePos(led.col, led.row);
      const pBR = holePos(led.col + 1, led.row + 1);
      const cx = (pTL.x + pBR.x) / 2;
      const cy = (pTL.y + pBR.y) / 2;
      const flangeR = 28.5;
      const domeR   = 23.5;

      const gLed = el('g', { class: 'svg-interactive front-led-group' }, gComponents);

      Object.entries(led.pins).forEach(([pinName, [pc, pr]]) => {
        const pp = holePos(pc, pr);
        el('line', { x1: cx, y1: cy, x2: pp.x, y2: pp.y, stroke: '#cbd5e1', 'stroke-width': 2.0, opacity: isXray ? 0.92 : 0.72 }, gLed);
        const pinColor = pinName === 'VDD' ? '#ef4444' : (pinName === 'GND' ? '#38bdf8' : '#f59e0b');
        el('circle', { cx: pp.x, cy: pp.y, r: 3.3, fill: pinColor, stroke: '#090d14', 'stroke-width': 0.8, opacity: isXray ? 0.95 : 0.88 }, gLed);
      });

      const flange = el('circle', {
        cx, cy, r: flangeR,
        fill: '#e2e8f0', 'fill-opacity': isXray ? 0.34 : 0.78,
        stroke: '#94a3b8', 'stroke-width': 1.25,
        filter: isXray ? '' : 'url(#compShadow)'
      }, gLed);

      const dome = el('circle', {
        cx, cy, r: domeR,
        fill: 'url(#ledOffDome)', 'fill-opacity': isXray ? 0.56 : 0.95
      }, gLed);

      const glowCore = el('circle', {
        cx, cy, r: domeR - 0.5,
        fill: 'rgb(255,15,115)', opacity: 0
      }, gLed);

      el('ellipse', {
        cx: cx - 7, cy: cy - 7.5, rx: 6.2, ry: 3.6,
        transform: `rotate(-35 ${cx - 7} ${cy - 7.5})`,
        fill: '#ffffff', opacity: 0.62, 'pointer-events': 'none'
      }, gLed);

      let numLabel = null;
      if (state.showLedNumbers) {
        numLabel = el('text', {
          x: cx, y: cy + 3.8, 'text-anchor': 'middle',
          fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace',
          'font-size': 10.5, 'font-weight': 800, 'pointer-events': 'none'
        }, gLed);
        numLabel.textContent = String(led.idx);
      }

      const halo = el('circle', {
        cx, cy, r: 34, fill: 'rgb(255,15,115)', opacity: 0, filter: 'url(#ledHaloFilter)'
      }, gLedGlows);
      const hotSpot = el('circle', {
        cx, cy, r: 9.5, fill: '#ffffff', opacity: 0, filter: 'url(#traceGlow)'
      }, gLedGlows);

      Sim.ledDomNodes.push({ idx: led.idx, flange, dome, glowCore, halo, hotSpot, numLabel });
      Sim.bindInspectorEvents(gLed, led, true);
      gLed.addEventListener('click', (e) => {
        e.stopPropagation();
        if (typeof Sim.onBoardLedClick === 'function' && Sim.onBoardLedClick(led)) {
          return;
        }
        Sim.state.pinnedItem = led;
        Sim.updateInspectorPanel(led, true);
        Sim.renderSelectionHighlights();
      });
    });
  }

  function renderClearanceOverlay(gClearance, leds) {
    const el = Sim.el;
    const holePos = Sim.holePos;
    const n = leds.length;
    for (let i = 0; i < n; i++) {
      const a = leds[i];
      const b = leds[(i + 1) % n];
      const distMm = Sim.ledSpacingMm(a, b);

      const pa = holePos(a.col + 0.5, a.row + 0.5);
      const pb = holePos(b.col + 0.5, b.row + 0.5);
      const mx = (pa.x + pb.x) / 2;
      const my = (pa.y + pb.y) / 2;

      el('line', {
        x1: pa.x, y1: pa.y, x2: pb.x, y2: pb.y,
        stroke: '#34d399', 'stroke-width': 2.0,
        'stroke-dasharray': '3.5 3',
        opacity: 0.92
      }, gClearance);

      el('rect', {
        x: mx - 18, y: my - 7.5, width: 36, height: 14, rx: 4,
        fill: '#020617', stroke: '#34d399', 'stroke-width': 1
      }, gClearance);
      const t = el('text', {
        x: mx, y: my + 2.5, 'text-anchor': 'middle',
        fill: '#34d399', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 700
      }, gClearance);
      t.textContent = `${distMm.toFixed(2)}`;
    }

    leds.forEach(led => {
      const p = holePos(led.col + 0.5, led.row + 0.5);
      el('rect', {
        x: p.x - 16, y: p.y + 13, width: 32, height: 12, rx: 3,
        fill: '#020617', 'fill-opacity': 0.9, stroke: '#38bdf8', 'stroke-width': 0.9
      }, gClearance);
      const t = el('text', {
        x: p.x, y: p.y + 21.5, 'text-anchor': 'middle',
        fill: '#7dd3fc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7, 'font-weight': 700
      }, gClearance);
      t.textContent = '+3mm';
    });
  }

  Sim.renderBoard = renderBoard;
})(window.HeartSim = window.HeartSim || {});
