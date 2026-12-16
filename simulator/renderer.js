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

    const gKeychain      = document.getElementById('layerKeychain');
    const gKeychainFront = document.getElementById('layerKeychainFront');
    const gSubstrate     = document.getElementById('layerPcbSubstrate');
    const gHoles         = document.getElementById('layerHolesAndSilkscreen');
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
    const isWorld = state.viewMode === 'world';
    const leds = Sim.activeLeds();

    document.getElementById('dataRangeLabel').textContent = `Yellow 0 → ${leds.length - 1}`;
    const badge = document.getElementById('viewOrientationBadge');
    if (isFront) badge.textContent = 'Front · 01→14, A→T';
    else if (isBack) badge.textContent = 'Back · 14→01 · PRT T→A';
    else if (isWorld) badge.textContent = '3D World · Real mm';
    else badge.textContent = 'X-Ray · Both Layers';

    if (state.density === 12) {
      document.getElementById('clearanceSpanBadge').textContent = '7.18–10.78 mm (Zero Flange Contact)';
      document.getElementById('clearanceMinNote').textContent = '≥7.18 mm';
      document.getElementById('clearanceGapNote').textContent = '≥+1.38 mm';
    } else {
      document.getElementById('clearanceSpanBadge').textContent = '9.16–11.36 mm (Zero Flange Contact)';
      document.getElementById('clearanceMinNote').textContent = '≥9.16 mm';
      document.getElementById('clearanceGapNote').textContent = '≥+3.36 mm';
    }

    if (typeof Sim.markWorldDirty === 'function') {
      Sim.markWorldDirty();
    }
    if (isWorld) return;

    [gKeychain, gKeychainFront, gSubstrate, gHoles, gTraces, gBackPower, gBackComps, gComponents, gClearance, gLedGlows, gHighlights, gTutorial].forEach(g => {
      if (g) while (g.firstChild) g.removeChild(g.firstChild);
    });
    Sim.ledDomNodes = [];

    // --- A. KEYCHAIN COIL & SPLIT RING (TOP-LEFT ON FRONT / TOP-RIGHT ON BACK!) ---
    const mLeftX  = BOARD.x + 27.5;
    const mRightX = BOARD.x + BOARD.w - 27.5;
    const mTopY   = BOARD.y + 27.5;
    const mBotY   = BOARD.y + BOARD.h - 27.5;
    const ringX   = isBack ? mRightX : mLeftX;

    el('circle', {
      cx: ringX + (isBack ? -10 : 10), cy: 27, r: 22,
      fill: 'none', stroke: 'url(#silverMetal)', 'stroke-width': 4.6
    }, gKeychain);
    el('circle', {
      cx: ringX + (isBack ? -10 : 10), cy: 27, r: 19.3,
      fill: 'none', stroke: '#475569', 'stroke-width': 0.9, 'stroke-opacity': 0.65
    }, gKeychain);

    // Tight steel spring coil barrel matching real keychain hardware
    for (let i = 0; i < 8; i++) {
      el('rect', {
        x: ringX - 11, y: 53 + i * 5.6, width: 22, height: 4.8, rx: 2.4,
        fill: 'url(#silverMetal)', stroke: '#334155', 'stroke-width': 0.85
      }, gKeychain);
    }
    el('path', {
      d: `M ${ringX + 4} 97 C ${ringX + 6} 113, ${ringX + 6} 125, ${ringX} ${mTopY + 3}`,
      fill: 'none', stroke: '#94a3b8', 'stroke-width': 2.2, 'stroke-linecap': 'round'
    }, gKeychain);
    if (gKeychainFront) {
      el('path', {
        d: `M ${ringX - 4} 97 C ${ringX - 6} 112, ${ringX - 5} 124, ${ringX - 0.5} ${mTopY + 3.5}`,
        fill: 'none', stroke: 'url(#silverMetal)', 'stroke-width': 3.6, 'stroke-linecap': 'round'
      }, gKeychainFront);
      el('path', {
        d: `M ${ringX - 3.6} 99 C ${ringX - 5.2} 112, ${ringX - 4.4} 122, ${ringX - 0.8} ${mTopY + 1.5}`,
        fill: 'none', stroke: '#f8fafc', 'stroke-opacity': 0.72, 'stroke-width': 1.1, 'stroke-linecap': 'round'
      }, gKeychainFront);
    }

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

    // --- C. EXACT PY-4cm*6cm 22402A-18 CORNER HOLES, SOLID OVAL PADS, SILKSCREEN & 280 HASL PADS ---
    // 4 unplated circular corner mounting holes (matching real board photos)
    [[mLeftX, mTopY], [mRightX, mTopY], [mLeftX, mBotY], [mRightX, mBotY]].forEach(([cx, cy]) => {
      el('circle', { cx, cy, r: 7.4, fill: '#070a10', stroke: '#15803d', 'stroke-width': 1.1 }, gHoles);
    });

    for (let c = 1; c <= COLS; c++) {
      const pTop = holePos(c, 1);
      const pBot = holePos(c, ROWS);
      const x = pTop.x;

      // 12 solid silver-tinned oval edge pads on top & bottom (Cols 02..13, no center drill)
      if (c >= 2 && c <= 13) {
        el('rect', {
          x: x - 7.5, y: BOARD.y + 11, width: 15, height: 24, rx: 6.5,
          fill: 'url(#solderGrad)', stroke: '#64748b', 'stroke-width': 0.65, opacity: 0.92
        }, gHoles);
        el('rect', {
          x: x - 7.5, y: BOARD.y + BOARD.h - 35, width: 15, height: 24, rx: 6.5,
          fill: 'url(#solderGrad)', stroke: '#64748b', 'stroke-width': 0.65, opacity: 0.92
        }, gHoles);
      }

      const tTop = el('text', {
        x, y: pTop.y - 16, 'text-anchor': 'middle',
        fill: '#d1fae5', 'fill-opacity': 0.92,
        'font-family': 'JetBrains Mono, monospace', 'font-size': 9.2, 'font-weight': 700
      }, gHoles);
      tTop.textContent = Sim.fmtCol(c);

      const tBot = el('text', {
        x, y: pBot.y + 23, 'text-anchor': 'middle',
        fill: '#d1fae5', 'fill-opacity': 0.92,
        'font-family': 'JetBrains Mono, monospace', 'font-size': 9.2, 'font-weight': 700
      }, gHoles);
      tBot.textContent = Sim.fmtCol(c);
    }

    if (isBack) {
      // REAL BACK SILKSCREEN: Left edge prints T(top)->A(bottom); Right edge prints "PY-4cm*6cm 2.54MM 22402A-18 dx"
      // Plus subtle cyan logical-row reference (A->T) just outside left border so you NEVER get lost!
      for (let r = 1; r <= ROWS; r++) {
        const py = holePos(1, r).y;
        // Outside left margin: logical Front coordinate row (A->T)
        const tRef = el('text', {
          x: BOARD.x - 14, y: py + 3.5, 'text-anchor': 'middle',
          fill: '#38bdf8', 'fill-opacity': 0.92,
          'font-family': 'JetBrains Mono, monospace', 'font-size': 9.5, 'font-weight': 700
        }, gHoles);
        tRef.textContent = Sim.fmtRow(r);
        // Inside PCB left border: actual board printed silkscreen (T->A!)
        const tPrint = el('text', {
          x: BOARD.x + 16.5, y: py + 3.5, 'text-anchor': 'middle',
          fill: '#fef08a', 'fill-opacity': 0.85,
          'font-family': 'JetBrains Mono, monospace', 'font-size': 9.5, 'font-weight': 700
        }, gHoles);
        tPrint.textContent = Sim.fmtBackRow(r);
      }
      // Small column headers explaining Front Ref vs Back Print
      const hRef = el('text', {
        x: BOARD.x - 14, y: holePos(1, 1).y - 16, 'text-anchor': 'middle',
        fill: '#38bdf8', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7, 'font-weight': 700
      }, gHoles);
      hRef.textContent = 'REF';
      const hPrt = el('text', {
        x: BOARD.x + 16.5, y: holePos(1, 1).y - 16, 'text-anchor': 'middle',
        fill: '#fef08a', 'font-family': 'JetBrains Mono, monospace', 'font-size': 6.5, 'font-weight': 700
      }, gHoles);
      hPrt.textContent = 'PRT';

      // Exact factory silkscreen text on Back right edge (matching photo 8.25.06 PM (1).jpeg)
      const midY = BOARD.y + BOARD.h / 2;
      const rx = BOARD.x + BOARD.w - 15;
      const tBoardId = el('text', {
        x: rx, y: midY, 'text-anchor': 'middle',
        transform: `rotate(-90 ${rx} ${midY})`,
        fill: '#d1fae5', 'fill-opacity': 0.65,
        'font-family': 'JetBrains Mono, monospace', 'font-size': 10.5, 'font-weight': 600, 'letter-spacing': '1.2px'
      }, gHoles);
      tBoardId.textContent = 'PY-4cm*6cm  2.54MM  22402A-18  dx';
    } else {
      for (let r = 1; r <= ROWS; r++) {
        const py = holePos(1, r).y;
        [BOARD.x + 16.5, BOARD.x + BOARD.w - 16.5].forEach(lx => {
          const t = el('text', {
            x: lx, y: py + 3.5, 'text-anchor': 'middle',
            fill: '#d1fae5', 'fill-opacity': 0.90,
            'font-family': 'JetBrains Mono, monospace', 'font-size': 10, 'font-weight': 700
          }, gHoles);
          t.textContent = Sim.fmtRow(r);
        });
      }
    }

    for (let r = 1; r <= ROWS; r++) {
      for (let c = 1; c <= COLS; c++) {
        const { x, y } = holePos(c, r);
        const gPad = el('g', {}, gHoles);
        el('circle', { cx: x, cy: y, r: 8.1, fill: 'url(#solderGrad)', stroke: '#64748b', 'stroke-width': 0.55 }, gPad);
        el('circle', { cx: x, cy: y, r: 4.1, fill: '#090d14' }, gPad);
        const hit = el('circle', { cx: x, cy: y, r: 12, fill: 'transparent' }, gPad);
        hit.addEventListener('mouseenter', () => {
          const readout = document.getElementById('coordReadout');
          if (isBack) {
            readout.textContent = `Pad: ${Sim.fmtCoord(c, r)} (Back print: ${Sim.fmtBackCoord(c, r)})`;
          } else {
            readout.textContent = `Pad: Col ${Sim.fmtCol(c)} · Row ${Sim.fmtRow(r)} (${Sim.fmtCoord(c, r)})`;
          }
        });
      }
    }

    // --- D. BACK-SIDE 30 AWG INSULATED WIRES ---
    renderTraces(gTraces, isBack, isXray, leds);

    // --- E. REAR CR2032 HOLDERS, PIGTAILS & SPLIT KAPTON ZONES (BACK / X-RAY) ---
    if (isBack || isXray) {
      renderBackBatteryPack(gBackPower, isBack, isXray);
    }

    // --- F. BACK-MOUNTED HARDWARE (DIP-8 SOCKET, 0.1uF, 330R, 1N4007, 470uF) & BACK JOINTS ---
    renderBackComponents(gBackComps, isFront, isBack, isXray, leds);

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
    const stepId = getTutStep();
    const gP = el('g', { opacity: isBack ? 0.88 : 0.28, 'pointer-events': 'none' }, gBackPower);
    const gHit = el('g', { class: 'svg-interactive', opacity: isBack ? 0.92 : 0.35 }, gBackPower);

    // Top Kapton: full width Cols 01..14, Rows A..H (clears DIP-8 socket!)
    const pTopL = holePos(1, 1);
    const pTopR = holePos(14, 1);
    const topX = Math.min(pTopL.x, pTopR.x) - 10;
    const topW = Math.abs(pTopR.x - pTopL.x) + 20;
    const topZoneY1 = holePos(1, 1).y - 16;
    const topZoneY2 = holePos(1, 8).y + 8;

    // Bottom Kapton: trimmed to Cols 03..13 between 1N4007 (Col 02) and 470uF (Col 14), covering Rows M..T!
    const pBotA = holePos(3, 13);
    const pBotB = holePos(13, 13);
    const botX = Math.min(pBotA.x, pBotB.x) - 6;
    const botW = Math.abs(pBotB.x - pBotA.x) + 12;
    const botZoneY1 = holePos(1, 13).y - 4;
    const botZoneY2 = holePos(1, 20).y + 12;

    if (stepId >= 19) {
      [
        [topX, topW, topZoneY1, topZoneY2, 'TOP KAPTON ZONE (Rows A–H)', topZoneY1 + 10],
        [botX, botW, botZoneY1, botZoneY2, 'BOT KAPTON (Cols 03–13 · Rows M–T)', botZoneY2 - 5],
      ].forEach(([zx, zw, y1, y2, txt, lblY]) => {
        el('rect', {
          x: zx, y: y1, width: zw, height: y2 - y1, rx: 9,
          fill: '#d97706', 'fill-opacity': isBack ? 0.14 : 0.06,
          stroke: '#f59e0b', 'stroke-opacity': 0.45, 'stroke-width': 1.1, 'stroke-dasharray': '5 3'
        }, gP);
        const pillW = Math.round(txt.length * 4.6 + 10);
        el('rect', {
          x: zx + 6, y: lblY - 8.5, width: pillW, height: 11.5, rx: 3,
          fill: '#020617', 'fill-opacity': isBack ? 0.78 : 0.45
        }, gP);
        const lbl = el('text', {
          x: zx + 11, y: lblY, 'text-anchor': 'start',
          fill: '#fbbf24', 'fill-opacity': 0.92,
          'font-family': 'JetBrains Mono, monospace', 'font-size': 7.0, 'font-weight': 700
        }, gP);
        lbl.textContent = txt;
      });

      const pGap = holePos(7.5, 8.38);
      el('rect', {
        x: pGap.x - 86, y: pGap.y - 6.5, width: 172, height: 11.5, rx: 3,
        fill: '#020617', 'fill-opacity': isBack ? 0.80 : 0.45
      }, gP);
      const gapLbl = el('text', {
        x: pGap.x, y: pGap.y + 1.8, 'text-anchor': 'middle',
        fill: '#34d399', 'fill-opacity': 0.94,
        'font-family': 'JetBrains Mono, monospace', 'font-size': 7.0, 'font-weight': 700
      }, gP);
      gapLbl.textContent = 'OPEN CENTER SOCKET BAY (~13.0 mm)';
    }

    // Steps 16–19: Draw visible ~6 cm flying battery pigtails soldered to 07T & 10T exiting LEFT edge (Col 14 in Back view)!
    if (stepId >= 16 && stepId < 20) {
      const pBPos = holePos(7, 20);
      const pBNeg = holePos(10, 20);
      const exitX = isBack ? (Sim.BOARD.x - 16) : (Sim.BOARD.x + Sim.BOARD.w + 16);
      const dir = isBack ? -1 : 1;
      el('path', {
        d: `M ${pBPos.x} ${pBPos.y} C ${pBPos.x + dir * 20} ${pBPos.y + 18}, ${exitX - dir * 30} ${pBPos.y + 14}, ${exitX} ${pBPos.y - 4}`,
        fill: 'none', stroke: '#f8fafc', 'stroke-width': 3.2, 'stroke-linecap': 'round'
      }, gP);
      el('path', {
        d: `M ${pBNeg.x} ${pBNeg.y} C ${pBNeg.x + dir * 18} ${pBNeg.y + 12}, ${exitX - dir * 24} ${pBNeg.y - 4}, ${exitX} ${pBNeg.y - 28}`,
        fill: 'none', stroke: '#94a3b8', 'stroke-width': 4.4, 'stroke-linecap': 'round', 'stroke-opacity': 0.55
      }, gP);
      el('path', {
        d: `M ${pBNeg.x} ${pBNeg.y} C ${pBNeg.x + dir * 18} ${pBNeg.y + 12}, ${exitX - dir * 24} ${pBNeg.y - 4}, ${exitX} ${pBNeg.y - 28}`,
        fill: 'none', stroke: '#0f172a', 'stroke-width': 2.6, 'stroke-linecap': 'round'
      }, gP);
      // Crisp non-overlapping pigtail badges positioned clear of yellow/cyan row silkscreen!
      const drawPigBadge = (tx, ty, txt, col) => {
        const bw = 60, bh = 12;
        const bx = isBack ? Math.max(2, tx - bw + 2) : Math.min(518 - bw, tx - 2);
        const by = ty - bh / 2;
        el('rect', { x: bx, y: by, width: bw, height: bh, rx: 3, fill: '#020617', 'fill-opacity': 0.92, stroke: col, 'stroke-width': 0.9 }, gP);
        const t = el('text', {
          x: bx + bw / 2, y: by + 8.6, 'text-anchor': 'middle',
          fill: col, 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.0, 'font-weight': 700
        }, gP);
        t.textContent = txt;
      };
      drawPigBadge(isBack ? (Sim.BOARD.x + 22) : (exitX - 18), pBPos.y + 18, 'BATT+ (~6cm)', '#f8fafc');
      drawPigBadge(isBack ? (Sim.BOARD.x + 22) : (exitX - 18), pBNeg.y - 36, 'BATT− (~6cm)', '#7dd3fc');
    }

    // In Steps 17–19, stop before drawing the mounted CR2032 holders!
    if (stepId < 20) return;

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
      t1.textContent = '5V USB Bench Supply';
      const t2 = el('text', {
        x: pMid.x, y: pMid.y + 12, 'text-anchor': 'middle',
        fill: '#cbd5e1', 'font-family': 'JetBrains Mono, monospace', 'font-size': 8
      }, gHit);
      t2.textContent = '(Or 3.7V LiPo bypassing 1N4007)';
    } else {
      // Exact 23.0 mm OD holders pushed ~0.5 mm from Top & Bottom PCB edges (y = ±18.0 mm -> rows 3.41 & 17.59!)
      const holders = [
        { row: 3.41,  tabSide: isBack ?  1 : -1, title: 'TOP CR2032 HOLDER #1 (3.0V)', sub: '23 mm OD × 8 mm · ~0.5 mm to Top Edge' },
        { row: 17.59, tabSide: isBack ? -1 :  1, title: 'BOT CR2032 HOLDER #2 (3.0V)', sub: '23 mm OD × 8 mm · ~0.5 mm to Bot Edge' },
      ];
      const pH1 = holePos(7.5, holders[0].row);
      const pH2 = holePos(7.5, holders[1].row);
      const rHolder = 126.8; // Exact 23.0 mm OD at 11.0236 px/mm

      // Green series jumper on the RIGHT side in Back view: Top (+) -> Bottom (-)
      const serSide = isBack ? 1 : -1;
      el('path', {
        d: `M ${pH1.x + serSide * (rHolder + 20)} ${pH1.y} C ${pH1.x + serSide * (rHolder + 36)} ${pH1.y + 120}, ${pH2.x + serSide * (rHolder + 36)} ${pH2.y - 120}, ${pH2.x + serSide * (rHolder + 4)} ${pH2.y}`,
        fill: 'none', stroke: '#22c55e', 'stroke-width': 3.0, 'stroke-dasharray': '5 3'
      }, gP);

      holders.forEach((h, hi) => {
        const pC = holePos(7.5, h.row);
        const lblY = hi === 0 ? (pC.y + 42) : (pC.y - 42);
        // Rectangular (+) terminal spring-clip housing (total 25.0 mm with tab)
        const tabX = h.tabSide > 0 ? (pC.x + rHolder - 6) : (pC.x - rHolder - 22);
        el('rect', {
          x: tabX, y: pC.y - 28, width: 28, height: 56, rx: 5,
          fill: '#1e293b', 'fill-opacity': isBack ? 0.80 : 0.30,
          stroke: '#cbd5e1', 'stroke-width': 1.8
        }, gP);
        const tabPlus = el('text', {
          x: tabX + 14, y: pC.y + 4.5, 'text-anchor': 'middle',
          fill: '#fca5a5', 'font-family': 'JetBrains Mono, monospace', 'font-size': 12, 'font-weight': 800
        }, gP);
        tabPlus.textContent = '+';

        el('circle', {
          cx: pC.x, cy: pC.y, r: rHolder,
          fill: '#0f172a', 'fill-opacity': isBack ? 0.30 : 0.14,
          stroke: '#94a3b8', 'stroke-width': 2.2, 'stroke-dasharray': isXray ? '5 4' : ''
        }, gP);
        el('circle', {
          cx: pC.x, cy: pC.y, r: 110.2, // Exact 20.0 mm IEC CR2032 cell
          fill: 'url(#coinCellGrad)', 'fill-opacity': isBack ? 0.22 : 0.10,
          stroke: '#cbd5e1', 'stroke-width': 1.5
        }, gP);
        el('circle', {
          cx: pC.x, cy: pC.y, r: rHolder,
          fill: 'none', stroke: 'transparent', 'stroke-width': 10, 'pointer-events': 'stroke'
        }, gHit);
        el('rect', {
          x: pC.x - 104, y: lblY - 16, width: 208, height: 32, rx: 7,
          fill: '#020617', 'fill-opacity': isBack ? 0.88 : 0.38,
          stroke: '#64748b', 'stroke-opacity': 0.72, 'stroke-width': 0.9
        }, gHit);
        const t1 = el('text', {
          x: pC.x, y: lblY - 3, 'text-anchor': 'middle',
          fill: '#f8fafc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 9.0, 'font-weight': 700
        }, gHit);
        t1.textContent = h.title;
        const t2 = el('text', {
          x: pC.x, y: lblY + 10, 'text-anchor': 'middle',
          fill: '#cbd5e1', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.3
        }, gHit);
        t2.textContent = h.sub;
      });

      const pBPos = holePos(7, 20);
      const pBNeg = holePos(10, 20);
      const leftSide = isBack ? -1 : 1;
      // White (4-col Red) BATT+ lead from Bottom (+) tab -> 07T
      el('path', {
        d: `M ${pH2.x + leftSide * (rHolder + 18)} ${pH2.y} C ${pH2.x + leftSide * (rHolder + 16)} ${pBPos.y + 4}, ${pBPos.x + leftSide * 40} ${pBPos.y}, ${pBPos.x} ${pBPos.y}`,
        fill: 'none', stroke: '#f8fafc', 'stroke-width': 3.0, 'stroke-linecap': 'round'
      }, gP);
      // Black (4-col Blue) BATT- lead from Top (-) -> routed cleanly INSIDE 470uF cap -> 10T
      el('path', {
        d: `M ${pH1.x + leftSide * (rHolder + 2)} ${pH1.y} C ${pH1.x + leftSide * (rHolder + 14)} ${pH1.y + 180}, ${pBNeg.x + leftSide * 46} ${pBNeg.y - 100}, ${pBNeg.x} ${pBNeg.y}`,
        fill: 'none', stroke: '#94a3b8', 'stroke-width': 4.2, 'stroke-linecap': 'round', 'stroke-opacity': 0.5
      }, gP);
      el('path', {
        d: `M ${pH1.x + leftSide * (rHolder + 2)} ${pH1.y} C ${pH1.x + leftSide * (rHolder + 14)} ${pH1.y + 180}, ${pBNeg.x + leftSide * 46} ${pBNeg.y - 100}, ${pBNeg.x} ${pBNeg.y}`,
        fill: 'none', stroke: '#0f172a', 'stroke-width': 2.6, 'stroke-linecap': 'round'
      }, gP);
    }

    // Step 21 (and full Back View): Optional 4x6 cm x 2 mm Clear Acrylic Back Armor + 3x M2 corner hex nuts
    if (stepId >= 21 && isBack) {
      const B = Sim.BOARD;
      const mLeftX  = B.x + 27.5;
      const mRightX = B.x + B.w - 27.5;
      const mTopY   = B.y + 27.5;
      const mBotY   = B.y + B.h - 27.5;
      el('rect', {
        x: B.x - 2, y: B.y - 2, width: B.w + 4, height: B.h + 4, rx: 11,
        fill: '#bae6fd', 'fill-opacity': 0.08,
        stroke: '#38bdf8', 'stroke-opacity': 0.65, 'stroke-width': 2.0, 'stroke-dasharray': '8 4'
      }, gP);
      // 3 non-keyring corners on Back View: Top-Left, Bottom-Left, Bottom-Right (Top-Right is keyring!)
      [[mLeftX, mTopY], [mLeftX, mBotY], [mRightX, mBotY]].forEach(([sx, sy]) => {
        el('circle', { cx: sx, cy: sy, r: 12.5, fill: 'url(#silverMetal)', stroke: '#0284c7', 'stroke-width': 1.5 }, gP);
        el('circle', { cx: sx, cy: sy, r: 5.5, fill: '#475569', stroke: '#e2e8f0', 'stroke-width': 0.9 }, gP);
      });
      const aLbl = el('text', {
        x: B.x + B.w / 2, y: B.y + B.h - 6, 'text-anchor': 'middle',
        fill: '#7dd3fc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.8, 'font-weight': 700
      }, gP);
      aLbl.textContent = 'CLEAR 2 mm ACRYLIC · 3× M2×20 (OR THIN M2×16) + 9× NUTS (KEYRING FREE)';
    }

    Sim.bindInspectorEvents(gHit, Sim.COMPONENTS.backBatteryPack);
  }

  function getTutStep() {
    return Sim.state.tutorialMode ? (Sim.state.tutorialStepId || 1) : 99;
  }

  function renderBackComponents(gBackComps, isFront, isBack, isXray, leds) {
    const el = Sim.el;
    const holePos = Sim.holePos;
    const COMPONENTS = Sim.COMPONENTS;
    const stepId = getTutStep();

    if (isFront) {
      // Flush Front-side DIP-8 breakout lead bridges (06L↔05L, 09L↔10L, 07I↔07H, 08I↔08H, 09I↔09H)
      (Sim.FRONT_BRIDGES || []).forEach(br => {
        if (stepId < br.minStep) return;
        const p1 = holePos(br.from[0], br.from[1]);
        const p2 = holePos(br.to[0], br.to[1]);
        el('line', {
          x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
          stroke: '#475569', 'stroke-width': 6.0, 'stroke-linecap': 'round', opacity: 0.9
        }, gBackComps);
        el('line', {
          x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
          stroke: 'url(#solderGrad)', 'stroke-width': 4.0, 'stroke-linecap': 'round', opacity: 0.98
        }, gBackComps);
        el('circle', { cx: p2.x, cy: p2.y, r: 4.8, fill: 'url(#solderGrad)', stroke: '#475569', 'stroke-width': 0.7, opacity: 0.94 }, gBackComps);
      });

      const frontDotRules = [
        ['attiny85', 3],
        ['cap100nf', 4],
        ['resistor', 5],
        ['diode',    6],
        ['cap470uf', 7],
      ];
      frontDotRules.forEach(([key, minStep]) => {
        if (stepId < minStep) return;
        const comp = COMPONENTS[key];
        comp.pins.forEach(pin => {
          const p = holePos(pin.coord[0], pin.coord[1]);
          const gDot = el('g', { class: 'svg-interactive' }, gBackComps);
          el('circle', { cx: p.x, cy: p.y, r: 4.8, fill: 'url(#solderGrad)', stroke: '#475569', 'stroke-width': 0.7, opacity: 0.94 }, gDot);
          Sim.bindInspectorEvents(gDot, comp);
        });
      });
      // Step 15 wires 10T (BATT-), Step 16 wires 07T (BATT+)
      if (stepId >= 15) {
        const comp = COMPONENTS.battPads;
        [[10, 20, 15], [7, 20, 16]].forEach(([c, r, minS]) => {
          if (stepId < minS) return;
          const p = holePos(c, r);
          const gDot = el('g', { class: 'svg-interactive' }, gBackComps);
          el('circle', { cx: p.x, cy: p.y, r: 4.8, fill: 'url(#solderGrad)', stroke: '#475569', 'stroke-width': 0.7, opacity: 0.94 }, gDot);
          Sim.bindInspectorEvents(gDot, comp);
        });
      }
      return;
    }

    // Back-side solder joints & LED ghost footprints (always visible on Back View from Step 4+, never hidden with traces on Steps 4-12!)
    if (isBack) {
      const drawJoint = (c, r, parentItem) => {
        const { x, y } = holePos(c, r);
        const gS = el('g', { class: 'svg-interactive' }, gBackComps);
        el('circle', { cx: x, cy: y, r: 7.0, fill: 'url(#solderGrad)', stroke: '#334155', 'stroke-width': 0.8 }, gS);
        el('circle', { cx: x - 1.6, cy: y - 1.6, r: 1.9, fill: '#ffffff', opacity: 0.78 }, gS);
        el('circle', { cx: x, cy: y, r: 1.3, fill: '#64748b' }, gS);
        Sim.bindInspectorEvents(gS, parentItem);
      };

      if (stepId >= 12) {
        (leds || []).forEach(led => {
          Object.values(led.pins).forEach(([c, r]) => drawJoint(c, r, led));
        });
      }
      const compMinSteps = {
        modeButton: 9,
        powerSwitch: 10,
        colorButton: 11,
        cap100nf: 4,
        resistor: 5,
        diode: 6,
        cap470uf: 7,
      };
      Object.entries(compMinSteps).forEach(([key, minS]) => {
        if (stepId < minS) return;
        const comp = Sim.COMPONENTS[key];
        comp.pins.forEach(p => drawJoint(p.coord[0], p.coord[1], comp));
      });
      if (stepId >= 15) drawJoint(10, 20, Sim.COMPONENTS.battPads);
      if (stepId >= 16) drawJoint(7,  20, Sim.COMPONENTS.battPads);
      if (stepId >= 8) {
        [[7, 8], [8, 8], [9, 8]].forEach(([c, r]) => drawJoint(c, r, Sim.COMPONENTS.attiny85));
      }

      if (stepId >= 12) {
        const gGhost = el('g', { opacity: 0.36, 'pointer-events': 'none' }, gBackComps);
        (leds || []).forEach(led => {
          const p1 = holePos(led.col, led.row);
          const p2 = holePos(led.col + 1, led.row + 1);
          const cx = (p1.x + p2.x) / 2;
          const cy = (p1.y + p2.y) / 2;
          el('circle', { cx, cy, r: 18, fill: 'none', stroke: '#f8fafc', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, gGhost);
          if (Sim.state.showLedNumbers) {
            const t = el('text', {
              x: cx, y: cy + 3.5, 'text-anchor': 'middle',
              fill: '#f8fafc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 9.5, 'font-weight': 700
            }, gGhost);
            t.textContent = String(led.idx);
          }
        });
      }
    }

    const alpha = isBack ? 0.96 : 0.44;
    const PX_MM = Sim.PITCH / Sim.PITCH_MM; // 11.0236 px/mm exact

    // 1. True-to-scale 8-Pin DIP Socket (10.16 x 10.16 mm = 112 x 112 px — accurately covers Back pads 06I-09L!)
    if (stepId >= 3) {
      const comp = COMPONENTS.attiny85;
      const chipInserted = stepId >= 18;
      const p6Top = holePos(6, 9);
      const p9Bot = holePos(9, 12);
      const p6Mid = holePos(6, 10.5);
      const cx = (p6Top.x + p9Bot.x) / 2;
      const cy = (p6Top.y + p9Bot.y) / 2;

      const gIc = el('g', { class: 'svg-interactive', opacity: alpha, filter: isBack ? 'url(#compShadow)' : '' }, gBackComps);

      // Exact 10.16 x 10.16 mm black socket housing (covers all 8 Back pads by +0.42 mm!)
      const sw = 10.16 * PX_MM; // 112.0 px
      const sh = 10.16 * PX_MM; // 112.0 px
      const bx = cx - sw / 2;
      const by = cy - sh / 2;
      el('rect', { x: bx, y: by, width: sw, height: sh, rx: 4, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.3 }, gIc);

      // 8 recessed socket contact slots directly over 06I..09L
      [6, 7, 8, 9].forEach(c => {
        [9, 12].forEach(r => {
          const pp = holePos(c, r);
          el('rect', { x: pp.x - 4.2, y: pp.y - 4.2, width: 8.4, height: 8.4, rx: 1.4, fill: '#1e293b', stroke: '#475569', 'stroke-width': 0.7 }, gIc);
          el('rect', { x: pp.x - 2.0, y: pp.y - 2.0, width: 4.0, height: 4.0, rx: 0.6, fill: chipInserted ? '#cbd5e1' : '#a16207' }, gIc);
        });
      });

      // Center bay or molded ATtiny85-20U body (9.27 x 6.35 mm)
      const mw = 9.27 * PX_MM;
      const mh = 6.35 * PX_MM;
      const mx = cx - mw / 2;
      const my = cy - mh / 2;
      if (chipInserted) {
        el('rect', { x: mx, y: my, width: mw, height: mh, rx: 3.5, fill: 'url(#icBodyGrad)', stroke: '#334155', 'stroke-width': 1.1 }, gIc);
      } else {
        el('rect', { x: mx + 10, y: my + 8, width: mw - 20, height: mh - 16, rx: 2, fill: '#064e3b', 'fill-opacity': 0.55, stroke: '#334155', 'stroke-width': 1, 'stroke-dasharray': '3 2' }, gIc);
      }

      const notchOnRight = p6Mid.x > holePos(9, 10.5).x;
      const nx = notchOnRight ? (bx + sw) : bx;
      const ny = cy;
      el('path', {
        d: notchOnRight
          ? `M ${nx} ${ny - 9} A 9 9 0 0 0 ${nx} ${ny + 9}`
          : `M ${nx} ${ny - 9} A 9 9 0 0 1 ${nx} ${ny + 9}`,
        fill: '#070a10', stroke: '#94a3b8', 'stroke-width': 1.3
      }, gIc);
      if (chipInserted) {
        el('circle', { cx: notchOnRight ? (mx + mw - 10) : (mx + 10), cy: my + 10, r: 2.6, fill: '#94a3b8' }, gIc);
      }

      const t1 = el('text', {
        x: cx, y: cy - 2, 'text-anchor': 'middle',
        fill: chipInserted ? '#e2e8f0' : '#fbbf24', 'font-family': 'JetBrains Mono, monospace', 'font-size': chipInserted ? 9.5 : 8.2, 'font-weight': 700
      }, gIc);
      t1.textContent = chipInserted ? 'ATtiny85' : 'EMPTY SOCKET';
      const t2 = el('text', {
        x: cx, y: cy + 10, 'text-anchor': 'middle',
        fill: '#34d399', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.2, 'font-weight': 600
      }, gIc);
      t2.textContent = chipInserted ? 'DIP-8 SOCKET' : (notchOnRight ? 'NOTCH → RIGHT' : 'NOTCH → LEFT');

      // Show Front breakout bridge dashed ghosts on X-Ray & Back view as soon as each bridge is soldered (Step 4+!)
      if (isXray || stepId >= 4) {
        (Sim.FRONT_BRIDGES || []).forEach(br => {
          if (stepId < br.minStep) return;
          const p1 = holePos(br.from[0], br.from[1]);
          const p2 = holePos(br.to[0], br.to[1]);
          el('line', {
            x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
            stroke: br.color, 'stroke-width': 2.2, 'stroke-dasharray': '3 2', opacity: isXray ? 0.85 : 0.55
          }, gBackComps);
        });
      }

      Sim.bindInspectorEvents(gIc, comp);
    }

    // 2. 0.1uF (104) Ceramic Cap — STANDING UPRIGHT (2.5 x 4.8 mm = 27.6 x 52.9 px, clears DIP-8 & LED 2!)
    if (stepId >= 4) {
      const comp = COMPONENTS.cap100nf;
      const pT = holePos(5, 10);
      const pB = holePos(5, 12);
      const cx = pT.x;
      const cy = (pT.y + pB.y) / 2;
      const gC = el('g', { class: 'svg-interactive', opacity: alpha, filter: isBack ? 'url(#compShadow)' : '' }, gBackComps);

      el('line', { x1: cx, y1: pT.y, x2: cx, y2: pB.y, stroke: '#cbd5e1', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, gC);
      const cw = 2.5 * PX_MM;  // 27.6 px (true upright disc thickness!)
      const ch = 4.8 * PX_MM;  // 52.9 px (true ceramic diameter!)
      el('rect', { x: cx - cw / 2, y: cy - ch / 2, width: cw, height: ch, rx: 11, fill: '#d97706', stroke: '#92400e', 'stroke-width': 1.1 }, gC);
      const t = el('text', {
        x: cx, y: cy + 3, 'text-anchor': 'middle',
        transform: `rotate(-90 ${cx} ${cy})`,
        fill: '#fef3c7', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.4, 'font-weight': 700
      }, gC);
      t.textContent = '104 ↑';
      Sim.bindInspectorEvents(gC, comp);
    }

    // 3. 330R Resistor (true 2.3 x 6.3 mm = 25.4 x 69.4 px — Blue 5-band metal film)
    if (stepId >= 5) {
      const comp = COMPONENTS.resistor;
      const pT = holePos(10, 9);
      const pB = holePos(10, 12);
      const cx = pT.x;
      const cy = (pT.y + pB.y) / 2;
      const gR = el('g', { class: 'svg-interactive', opacity: alpha, filter: isBack ? 'url(#compShadow)' : '' }, gBackComps);

      el('line', { x1: cx, y1: pT.y, x2: cx, y2: pB.y, stroke: '#cbd5e1', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, gR);
      const rw = 2.3 * PX_MM; // 25.4 px
      const rh = 6.3 * PX_MM; // 69.4 px
      el('rect', { x: cx - rw / 2, y: cy - rh / 2, width: rw, height: rh, rx: 7, fill: '#38bdf8', stroke: '#0369a1', 'stroke-width': 1.1 }, gR);
      // 5-band 330 Ohm 1%: Orange, Orange, Black, Black, Brown
      [[-22, '#f97316'], [-11, '#f97316'], [0, '#0f172a'], [11, '#0f172a'], [22, '#78350f']].forEach(([dy, col]) => {
        el('rect', { x: cx - rw / 2 + 0.6, y: cy + dy - 2.0, width: rw - 1.2, height: 4.0, fill: col }, gR);
      });
      const rl = el('text', {
        x: cx, y: cy + 3, 'text-anchor': 'middle',
        transform: `rotate(-90 ${cx} ${cy})`,
        fill: '#f8fafc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.0, 'font-weight': 800
      }, gR);
      rl.textContent = '330Ω';
      Sim.bindInspectorEvents(gR, comp);
    }

    // 4. 1N4007 Diode (true 2.6 x 4.8 mm = 28.7 x 52.9 px DO-41)
    if (stepId >= 6) {
      const comp = COMPONENTS.diode;
      const pK = holePos(2, 14);
      const pA = holePos(2, 17);
      const cx = pK.x;
      const cy = (pK.y + pA.y) / 2;
      const gD = el('g', { class: 'svg-interactive', opacity: alpha, filter: isBack ? 'url(#compShadow)' : '' }, gBackComps);

      el('line', { x1: cx, y1: pK.y, x2: cx, y2: pA.y, stroke: '#cbd5e1', 'stroke-width': 3.0, 'stroke-linecap': 'round' }, gD);
      const dw = 2.6 * PX_MM; // 28.7 px
      const dh = 4.8 * PX_MM; // 52.9 px
      el('rect', { x: cx - dw / 2, y: cy - dh / 2, width: dw, height: dh, rx: 4.5, fill: '#18181b', stroke: '#52525b', 'stroke-width': 1.2 }, gD);
      el('rect', { x: cx - dw / 2 + 0.6, y: cy - dh / 2 + 5, width: dw - 1.2, height: 7.5, fill: '#e2e8f0' }, gD);
      const td = el('text', {
        x: cx, y: cy + 5, 'text-anchor': 'middle',
        transform: `rotate(-90 ${cx} ${cy + 4})`,
        fill: '#e4e4e7', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 700
      }, gD);
      td.textContent = '1N4007';
      Sim.bindInspectorEvents(gD, comp);
    }

    // 5. 470uF 10V Cap (true 6.0 x 11.0 mm = 66.1 x 121.3 px):
    //    - Steps 7–18: STANDING UPRIGHT so Col 13 & Phase 3 wiring stay 100% unobstructed!
    //    - Step 19+: FOLDED 90 deg FLAT UPWARD along Col 14 (Rows O->K, clearing 14R-14T)!
    if (stepId >= 7) {
      const comp = COMPONENTS.cap470uf;
      const pPos = holePos(14, 15);
      const pNeg = holePos(14, 16);
      const cx = pPos.x;
      const gCap = el('g', { class: 'svg-interactive', opacity: alpha, filter: isBack ? 'url(#compShadow)' : '' }, gBackComps);
      const capDiam = 6.0 * PX_MM;  // 66.1 px
      const capLen  = 11.0 * PX_MM; // 121.3 px
      const foldedUp = stepId >= 19;

      if (!foldedUp) {
        const cy = (pPos.y + pNeg.y) / 2;
        const rCap = capDiam / 2;
        el('circle', { cx, cy, r: rCap, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.5 }, gCap);
        // Pale-grey (-) polarity stripe crescent on the 14P (lower) half of the black sleeve
        const sx1 = cx - rCap * 0.72, sx2 = cx + rCap * 0.72;
        const sy1 = cy + rCap * 0.54;
        el('path', {
          d: `M ${sx1.toFixed(1)} ${sy1.toFixed(1)} A ${rCap.toFixed(1)} ${rCap.toFixed(1)} 0 0 0 ${sx2.toFixed(1)} ${sy1.toFixed(1)} L ${(cx + rCap * 0.48).toFixed(1)} ${(cy + 14).toFixed(1)} L ${(cx - rCap * 0.48).toFixed(1)} ${(cy + 14).toFixed(1)} Z`,
          fill: '#cbd5e1', opacity: 0.92
        }, gCap);
        el('circle', { cx, cy, r: rCap - 5, fill: 'url(#silverMetal)', stroke: '#475569', 'stroke-width': 1.0 }, gCap);
        el('line', { x1: cx - 13, y1: cy - 13, x2: cx + 13, y2: cy + 13, stroke: '#64748b', 'stroke-width': 1.1 }, gCap);
        el('line', { x1: cx + 13, y1: cy - 13, x2: cx - 13, y2: cy + 13, stroke: '#64748b', 'stroke-width': 1.1 }, gCap);
        const tPlus = el('text', {
          x: cx, y: cy - 18, 'text-anchor': 'middle',
          fill: '#fca5a5', 'font-family': 'JetBrains Mono, monospace', 'font-size': 8.0, 'font-weight': 800
        }, gCap);
        tPlus.textContent = '+';
        const tMinus = el('text', {
          x: cx, y: cy + 25.5, 'text-anchor': 'middle',
          fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': 8.5, 'font-weight': 900
        }, gCap);
        tMinus.textContent = '−';
        const t1 = el('text', {
          x: cx, y: cy - 2, 'text-anchor': 'middle',
          fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 800
        }, gCap);
        t1.textContent = '470µF';
        const t2 = el('text', {
          x: cx, y: cy + 8.5, 'text-anchor': 'middle',
          fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': 6.2, 'font-weight': 700
        }, gCap);
        t2.textContent = 'UPRIGHT';
        if (isBack) {
          [[pPos.y, 'F'], [pNeg.y, 'E']].forEach(([ry, ch]) => {
            const tr = el('text', {
              x: Sim.BOARD.x + 6.2, y: ry + 3, 'text-anchor': 'middle',
              fill: '#fef08a', 'fill-opacity': 0.92,
              'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 700
            }, gBackComps);
            tr.textContent = ch;
          });
        }
      } else {
        el('line', { x1: cx, y1: pPos.y, x2: cx - 6, y2: pPos.y - 13, stroke: '#cbd5e1', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, gCap);
        el('line', { x1: cx, y1: pNeg.y, x2: cx + 6, y2: pPos.y - 13, stroke: '#cbd5e1', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, gCap);
        const bodyBotY = pPos.y - 12;
        const bodyTopY = bodyBotY - capLen;
        el('rect', { x: cx - capDiam / 2, y: bodyTopY, width: capDiam, height: capLen, rx: 8, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.4 }, gCap);
        // Pale grey (-) polarity stripe along one side of black sleeve
        el('rect', { x: cx + capDiam / 2 - 14, y: bodyTopY + 5, width: 11, height: capLen - 10, rx: 3, fill: '#cbd5e1', opacity: 0.88 }, gCap);
        const t1 = el('text', {
          x: cx - 5, y: bodyTopY + capLen * 0.44, 'text-anchor': 'middle',
          transform: `rotate(-90 ${cx - 5} ${bodyTopY + capLen * 0.44})`,
          fill: '#f8fafc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 8.5, 'font-weight': 700
        }, gCap);
        t1.textContent = '470µF 10V';
        const t2 = el('text', {
          x: cx - 6, y: bodyBotY - 12, 'text-anchor': 'middle',
          fill: '#fca5a5', 'font-family': 'JetBrains Mono, monospace', 'font-size': 6.8, 'font-weight': 700
        }, gCap);
        t2.textContent = '↑ FOLDED';
        const t3 = el('text', {
          x: cx + capDiam / 2 - 8.5, y: bodyTopY + capLen / 2, 'text-anchor': 'middle',
          fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': 8.5, 'font-weight': 800
        }, gCap);
        t3.textContent = '−';
      }
      Sim.bindInspectorEvents(gCap, comp);
    }

    // 6. BATT- Pad (Step 15+) & BATT+ Pad (Step 16+)
    if (stepId >= 15) {
      const comp = COMPONENTS.battPads;
      const gBp = el('g', { class: 'svg-interactive', opacity: alpha }, gBackComps);

      const pN = holePos(10, 20);
      el('circle', { cx: pN.x, cy: pN.y, r: 9.5, fill: '#38bdf8', 'fill-opacity': 0.28, stroke: '#38bdf8', 'stroke-width': 1.8 }, gBp);
      const tn = el('text', {
        x: pN.x, y: pN.y + 15, 'text-anchor': 'middle',
        fill: '#7dd3fc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 700
      }, gBp);
      tn.textContent = 'BATT−';

      if (stepId >= 16) {
        const pP = holePos(7, 20);
        el('circle', { cx: pP.x, cy: pP.y, r: 9.5, fill: '#ef4444', 'fill-opacity': 0.28, stroke: '#ef4444', 'stroke-width': 1.8 }, gBp);
        const tp = el('text', {
          x: pP.x, y: pP.y + 15, 'text-anchor': 'middle',
          fill: '#fca5a5', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 700
        }, gBp);
        tp.textContent = 'BATT+';
      }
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

    const drawGroup = (polylines, color, dash = null, outlineCol = '#020617') => {
      polylines.forEach(pts => {
        const d = pts.map(([c, r], idx) => {
          const p = holePos(c, r);
          return `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
        }).join(' ');

        if (isBack || isXray) {
          el('path', {
            d, fill: 'none', stroke: outlineCol, 'stroke-width': width + 2.2,
            'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: alpha * 0.72
          }, gTraces);
        }
        const attrs = {
          d, fill: 'none', stroke: color, 'stroke-width': width,
          'stroke-linecap': 'round', 'stroke-linejoin': 'round', opacity: alpha
        };
        if (dash) attrs['stroke-dasharray'] = dash;
        if ((isBack || isXray) && color !== '#111827') attrs.filter = 'url(#traceGlow)';
        el('path', attrs, gTraces);
      });
    };

    if (state.layers.gnd)  drawGroup(sets.gnd,  '#111827', null, '#94a3b8');
    if (state.layers.vcc)  drawGroup(sets.vcc,  '#ef4444');
    if (state.layers.data) drawGroup(sets.data, '#facc15');
    if (state.layers.ctrl && sets.ctrl.length >= 4) {
      drawGroup([sets.ctrl[0], sets.ctrl[1]], '#f8fafc', '6 3', '#020617');
      drawGroup([sets.ctrl[2]], '#c084fc', '7 4');
      drawGroup([sets.ctrl[3]], '#38bdf8', '7 4');
    }
  }

  function drawTactileButton(gComponents, comp, tlCoord, brCoord, labelText, labelColor, onClickFn, compAlpha, isXray) {
    const el = Sim.el;
    const holePos = Sim.holePos;
    const PX_MM = Sim.PITCH / Sim.PITCH_MM;
    const pTL = holePos(...tlCoord);
    const pBR = holePos(...brCoord);
    const cx = (pTL.x + pBR.x) / 2;
    const cy = (pTL.y + pBR.y) / 2;
    const gBtn = el('g', { class: 'svg-interactive', opacity: compAlpha, filter: isXray ? '' : 'url(#compShadow)' }, gComponents);

    const bw = 6.0 * PX_MM; // 66.1 px (true 6.0 x 6.0 mm body!)
    comp.pins.forEach(pin => {
      const p = holePos(...pin.coord);
      el('line', { x1: cx + Math.sign(p.x - cx) * (bw / 2 - 4), y1: p.y, x2: p.x, y2: p.y, stroke: '#cbd5e1', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, gBtn);
      el('circle', { cx: p.x, cy: p.y, r: 4.5, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 0.8 }, gBtn);
    });

    el('rect', { x: cx - bw / 2, y: cy - bw / 2, width: bw, height: bw, rx: 5.5, fill: '#cbd5e1', stroke: '#334155', 'stroke-width': 1.3 }, gBtn);
    [[-23, -23], [23, -23], [-23, 23], [23, 23]].forEach(([dx, dy]) => {
      el('circle', { cx: cx + dx, cy: cy + dy, r: 3.2, fill: '#1e293b' }, gBtn);
    });
    el('circle', { cx, cy, r: 19.3, fill: '#1e293b', stroke: '#0f172a', 'stroke-width': 1.8 }, gBtn);
    el('circle', { cx: cx - 4, cy: cy - 4, r: 5.6, fill: '#475569', opacity: 0.5 }, gBtn);

    const bLbl = el('text', {
      x: cx, y: cy - bw / 2 - 5, 'text-anchor': 'middle',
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
    const stepId = getTutStep();
    const PX_MM = Sim.PITCH / Sim.PITCH_MM;

    if (stepId >= 9) drawTactileButton(
      gComponents, COMPONENTS.modeButton, [1, 18], [4, 20], 'MODE BTN', '#c084fc',
      () => {
        Sim.cyclePattern();
        Sim.showToast(`MODE → ${Sim.formatPatternName(state.pattern)}`);
      },
      compAlpha, isXray
    );

    if (stepId >= 10) {
      const comp = COMPONENTS.powerSwitch;
      const p1 = holePos(6, 19);
      const p3 = holePos(8, 19);
      const cx = (p1.x + p3.x) / 2;
      const cy = p1.y;
      const swW = 8.6 * PX_MM; // 94.8 px (true SS12D00G3 8.6 x 4.3 mm shell!)
      const swH = 4.3 * PX_MM; // 47.4 px
      const gSw = el('g', { class: 'svg-interactive', opacity: compAlpha, filter: isXray ? '' : 'url(#compShadow)' }, gComponents);

      el('rect', { x: cx - swW / 2, y: cy - swH / 2, width: swW, height: swH, rx: 4.5, fill: '#94a3b8', stroke: '#334155', 'stroke-width': 1.2 }, gSw);
      el('rect', { x: cx - 30, y: cy - 9, width: 60, height: 18, rx: 3, fill: '#0f172a' }, gSw);

      const nubX = state.powerOn ? (cx + 4) : (cx - 26);
      el('rect', {
        x: nubX, y: cy - 11, width: 22, height: 22, rx: 3,
        fill: state.powerOn ? '#10b981' : '#475569', stroke: '#f8fafc', 'stroke-width': 1
      }, gSw);
      el('line', { x1: nubX + 6,  y1: cy - 6, x2: nubX + 6,  y2: cy + 6, stroke: '#0f172a', 'stroke-width': 1.2 }, gSw);
      el('line', { x1: nubX + 11, y1: cy - 6, x2: nubX + 11, y2: cy + 6, stroke: '#0f172a', 'stroke-width': 1.2 }, gSw);
      el('line', { x1: nubX + 16, y1: cy - 6, x2: nubX + 16, y2: cy + 6, stroke: '#0f172a', 'stroke-width': 1.2 }, gSw);

      const swLbl = el('text', {
        x: cx, y: cy - swH / 2 - 5, 'text-anchor': 'middle',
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

    if (stepId >= 11) drawTactileButton(
      gComponents, COMPONENTS.colorButton, [11, 18], [14, 20], 'COLOR BTN', '#f472b6',
      () => {
        const res = Sim.cycleColor();
        Sim.showToast(`COLOR (${res.idx + 1}/${res.total}) → ${res.color.name}`);
      },
      compAlpha, isXray
    );

    if (stepId < 12) return;
    leds.forEach((led) => {
      const pTL = holePos(led.col, led.row);
      const pBR = holePos(led.col + 1, led.row + 1);
      const cx = (pTL.x + pBR.x) / 2;
      const cy = (pTL.y + pBR.y) / 2;
      const flangeR = (5.8 / 2) * PX_MM; // 32.0 px (true 5.80 mm WS2812D-F5 flange!)
      const domeR   = (5.0 / 2) * PX_MM; // 27.6 px (true 5.00 mm milky dome!)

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

    // Step 21: 3× M2 pan-head Phillips screws on the 3 non-keyring Front corners (Top-Left keyring hole stays OPEN!)
    if (stepId >= 21) {
      const B = Sim.BOARD;
      const mLeftX  = B.x + 27.5;
      const mRightX = B.x + B.w - 27.5;
      const mTopY   = B.y + 27.5;
      const mBotY   = B.y + B.h - 27.5;
      const gScrews = el('g', { opacity: compAlpha, filter: isXray ? '' : 'url(#compShadow)', 'pointer-events': 'none' }, gComponents);
      [[mRightX, mTopY], [mLeftX, mBotY], [mRightX, mBotY]].forEach(([sx, sy]) => {
        el('circle', { cx: sx, cy: sy, r: 11.2, fill: 'url(#silverMetal)', stroke: '#475569', 'stroke-width': 1.4 }, gScrews);
        el('line', { x1: sx - 5.0, y1: sy, x2: sx + 5.0, y2: sy, stroke: '#1e293b', 'stroke-width': 2.0, 'stroke-linecap': 'round' }, gScrews);
        el('line', { x1: sx, y1: sy - 5.0, x2: sx, y2: sy + 5.0, stroke: '#1e293b', 'stroke-width': 2.0, 'stroke-linecap': 'round' }, gScrews);
      });
    }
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
