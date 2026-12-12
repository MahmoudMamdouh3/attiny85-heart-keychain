(function (HWLab) {
  'use strict';

  const C = HWLab.Components;

  // =========================================================================
  // 1. TACTILE PUSH BUTTON (6x6 mm / 12x12 mm / right-angle through-hole)
  // Works for 4-pin wide-span buttons (01R-04T) AND compact 2-pin/4-pin grids (BMO D-Pad/ABXY)
  // =========================================================================
  C.register('tactile-switch', {
    category: 'control',
    label: 'Tactile Push Button (6×6 / 12×12 mm)',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isBack, isXray, el, holePos2D, bindPartEvents } = ctx;
      const pins = part.pins || [];
      if (!pins.length) return;
      const props = part.props || {};
      const pxMm = metrics.pxPerMm;
      const bodyMm = props.bodyMm || 6.0;
      const bw = bodyMm * pxMm;
      const pts = pins.map((p) => holePos2D(board, p.coord[0], p.coord[1], viewMode));
      const cx = props.centerCoord
        ? holePos2D(board, props.centerCoord[0], props.centerCoord[1], viewMode).x
        : (Math.min(...pts.map((p) => p.x)) + Math.max(...pts.map((p) => p.x))) / 2;
      const cy = props.centerCoord
        ? holePos2D(board, props.centerCoord[0], props.centerCoord[1], viewMode).y
        : (Math.min(...pts.map((p) => p.y)) + Math.max(...pts.map((p) => p.y))) / 2;

      const alpha = part.side === 'front' ? (isBack ? 0.28 : (isXray ? 0.62 : 1.0)) : (isBack ? 0.96 : 0.35);
      const grp = el('g', {
        class: 'svg-interactive hw-part-group',
        'data-part-id': part.id,
        opacity: alpha,
        filter: isXray ? '' : 'url(#compShadow)',
      }, g);

      const accent = props.accentColor || '#c084fc';
      const isOptional = part.optionalGroup === 'expansion';

      if (props.rightAngle) {
        // Right-angle edge-actuated 6x6 mm tactile switch (e.g. Omron B3F-3100 shoulder L/R)
        const bh = 4.6 * pxMm;
        pts.forEach((pt) => {
          el('line', { x1: pt.x, y1: cy, x2: pt.x, y2: pt.y, stroke: '#94a3b8', 'stroke-width': Math.max(1.8, pxMm * 0.25) }, grp);
          el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.2, pxMm * 0.36), fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 0.8 }, grp);
        });
        // Actuator plunger protruding UP off the top board edge
        const actW = bw * 0.44;
        const actH = 2.8 * pxMm;
        el('rect', {
          x: cx - actW / 2, y: cy - bh / 2 - actH, width: actW, height: actH + 2, rx: 2,
          fill: accent, stroke: '#0f172a', 'stroke-width': 1.1,
        }, grp);
        el('rect', {
          x: cx - bw / 2, y: cy - bh / 2, width: bw, height: bh, rx: 2.2,
          fill: 'url(#silverMetal)', stroke: isOptional ? '#fb923c' : '#475569',
          'stroke-width': isOptional ? 1.5 : 1.2,
          'stroke-dasharray': isOptional ? '3 2' : '',
        }, grp);
        if (props.capLabel) {
          const fs = Math.max(6.2, Math.min(8.5, bw * 0.20));
          const t = el('text', {
            x: cx, y: cy + fs * 0.36, 'text-anchor': 'middle',
            fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': fs, 'font-weight': 800,
          }, grp);
          t.textContent = props.capLabel;
        }
        bindPartEvents(grp, part, Boolean(props.clickAction));
        return;
      }

      pts.forEach((pt) => {
        el('line', { x1: cx, y1: cy, x2: pt.x, y2: pt.y, stroke: '#94a3b8', 'stroke-width': Math.max(1.8, pxMm * 0.25), 'stroke-linecap': 'round' }, grp);
        el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.2, pxMm * 0.36), fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 0.8 }, grp);
      });

      el('rect', {
        x: cx - bw / 2, y: cy - bw / 2, width: bw, height: bw, rx: Math.max(2.5, bw * 0.11),
        fill: '#1e293b', stroke: isOptional ? '#fb923c' : '#64748b',
        'stroke-width': isOptional ? 1.5 : 1.3,
        'stroke-dasharray': isOptional ? '3 2' : '',
      }, grp);
      el('rect', {
        x: cx - bw / 2 + bw * 0.08, y: cy - bw / 2 + bw * 0.08,
        width: bw * 0.84, height: bw * 0.84, rx: Math.max(1.8, bw * 0.07),
        fill: 'url(#silverMetal)', opacity: 0.9,
      }, grp);

      const bossOff = bw * 0.36;
      const bossR = Math.max(1.2, bw * 0.055);
      [[-bossOff, -bossOff], [bossOff, -bossOff], [-bossOff, bossOff], [bossOff, bossOff]].forEach(([dx, dy]) => {
        el('circle', { cx: cx + dx, cy: cy + dy, r: bossR, fill: '#0f172a' }, grp);
      });

      const plungerR = Math.max(4, bw * 0.28);
      el('circle', { cx, cy, r: plungerR + 1.4, fill: '#0f172a', stroke: accent, 'stroke-width': 1.5 }, grp);
      el('circle', { cx, cy, r: plungerR * 0.72, fill: '#1e293b', stroke: '#475569', 'stroke-width': 0.8 }, grp);

      if (props.capLabel) {
        const fs = Math.max(6.2, Math.min(9.2, bw * 0.20));
        const t = el('text', {
          x: cx, y: cy + fs * 0.36, 'text-anchor': 'middle',
          fill: accent, 'font-family': 'JetBrains Mono, monospace', 'font-size': fs, 'font-weight': 800,
        }, grp);
        t.textContent = props.capLabel;
      }

      bindPartEvents(grp, part, Boolean(props.clickAction));
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, explodeOffset, addBox, addCylinder, addBentLead, addSolderFillet, registerHit, METAL_TIN, METAL_STEEL } = ctx;
      const pins = part.pins || [];
      if (!pins.length) return;
      const props = part.props || {};
      const dir = part.side === 'back' ? -1 : 1;
      const zEx = explodeOffset(part);
      const bz = dir * halfT + zEx;

      const xs = pins.map((p) => mmX(board, p.coord[0]));
      const ys = pins.map((p) => mmY(board, p.coord[1]));
      const cx = props.centerCoord ? mmX(board, props.centerCoord[0]) : (Math.min(...xs) + Math.max(...xs)) / 2;
      const cy = props.centerCoord ? mmY(board, props.centerCoord[1]) : (Math.min(...ys) + Math.max(...ys)) / 2;

      const bodyW = props.bodyMm || 6.0;
      const baseH = props.baseH || 3.0;
      const capH = 0.45;
      const totalH = props.totalH || 5.5;
      const plungerD = Math.min(bodyW * 0.58, props.plungerD || 3.5);
      const accentRgb = HWLab.hexToRgb01(props.accentColor || '#c084fc');

      if (props.rightAngle) {
        // Right-angle edge-actuated shoulder switch (Omron B3F-3100 style, plunger pointing +Y)
        const bodyD = 4.2;
        const bodyH = 6.2;
        pins.forEach((p) => {
          const px = mmX(board, p.coord[0]);
          const py = mmY(board, p.coord[1]);
          addCylinder(px, py, -dir * (halfT + 0.25), px, py, bz + dir * 0.8, 0.26, 0.26, 6, METAL_TIN, { metal: 0.90 });
          addSolderFillet(px, py, -dir * halfT, -dir, 0.74, 0.68, p.coord);
        });
        addBox(cx, cy, bz + dir * (bodyH / 2), bodyW, bodyD, bodyH, [0.11, 0.13, 0.17]);
        addBox(cx, cy + bodyD / 2 + 0.2, bz + dir * (bodyH / 2), bodyW + 0.2, 0.45, bodyH + 0.1, METAL_STEEL, { metal: 0.88 });
        // Side-actuated plunger protruding toward +Y (top edge of handheld)
        addCylinder(cx, cy + bodyD / 2, bz + dir * (bodyH * 0.52), cx, cy + bodyD / 2 + 2.8, bz + dir * (bodyH * 0.52), 1.55, 1.45, 14, accentRgb);
        registerHit(cx, cy, bz + dir * (bodyH * 0.5), Math.max(4.0, bodyW * 0.72), part, props.clickAction || 'comp');
        return;
      }

      pins.forEach((p) => {
        const px = mmX(board, p.coord[0]);
        const py = mmY(board, p.coord[1]);
        const sx = Math.abs(px - cx) > 0.2 ? (cx + Math.sign(px - cx) * (bodyW * 0.45)) : px;
        const sy = py;
        addBentLead(sx, sy, bz + dir * 0.65, px, py, -dir * (halfT + 0.25), 0.24, METAL_TIN);
        addSolderFillet(px, py, -dir * halfT, -dir, 0.74, 0.68, p.coord);
      });

      addBox(cx, cy, bz + dir * (baseH / 2), bodyW, bodyW, baseH, [0.11, 0.13, 0.17]);
      addBox(cx, cy, bz + dir * (baseH + capH / 2), bodyW, bodyW, capH, METAL_STEEL, { metal: 0.88 });
      const bo = bodyW * 0.36;
      [[-bo, -bo], [bo, -bo], [-bo, bo], [bo, bo]].forEach(([dx, dy]) => {
        addCylinder(cx + dx, cy + dy, bz + dir * (baseH + capH - 0.05), cx + dx, cy + dy, bz + dir * (baseH + capH + 0.28), 0.42, 0.35, 10, [0.09, 0.11, 0.15]);
      });
      addCylinder(cx, cy, bz + dir * (baseH + capH), cx, cy, bz + dir * (baseH + capH + 0.40), plungerD / 2 + 0.18, plungerD / 2 + 0.12, 18, accentRgb);
      addCylinder(cx, cy, bz + dir * (baseH + capH), cx, cy, bz + dir * totalH, plungerD / 2, plungerD / 2 - 0.08, 20, [0.13, 0.15, 0.20]);

      registerHit(cx, cy, bz + dir * (totalH * 0.55), Math.max(3.8, bodyW * 0.72), part, props.clickAction || 'comp');
    },
  });

  // =========================================================================
  // 2. SPDT SLIDE SWITCH (SS12D00G3)
  // =========================================================================
  C.register('slide-switch', {
    category: 'control',
    label: 'SPDT Slide Switch (SS12D00G3)',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isBack, isXray, el, holePos2D, bindPartEvents, state } = ctx;
      const pins = part.pins || [];
      if (pins.length < 3) return;
      const pxMm = metrics.pxPerMm;
      const pMid = holePos2D(board, pins[1].coord[0], pins[1].coord[1], viewMode);
      const isOn = state.pluginState.powerOn !== undefined ? Boolean(state.pluginState.powerOn) : true;
      const alpha = isBack ? 0.28 : (isXray ? 0.62 : 1.0);

      const grp = el('g', {
        class: 'svg-interactive hw-part-group',
        'data-part-id': part.id,
        opacity: alpha,
        filter: isXray ? '' : 'url(#compShadow)',
      }, g);

      const swW = 8.6 * pxMm;
      const swH = 4.3 * pxMm;
      el('rect', {
        x: pMid.x - swW / 2, y: pMid.y - swH / 2, width: swW, height: swH, rx: 5,
        fill: 'url(#silverMetal)', stroke: '#475569', 'stroke-width': 1.3,
      }, grp);
      el('rect', {
        x: pMid.x - swW * 0.34, y: pMid.y - swH * 0.24, width: swW * 0.68, height: swH * 0.48, rx: 3,
        fill: '#0f172a', stroke: '#334155', 'stroke-width': 0.8,
      }, grp);

      const knobW = swW * 0.26;
      const travel = (isOn ? 1 : -1) * swW * 0.18 * (isBack ? -1 : 1);
      el('rect', {
        x: pMid.x + travel - knobW / 2, y: pMid.y - swH * 0.34, width: knobW, height: swH * 0.68, rx: 3,
        fill: isOn ? '#10b981' : '#64748b', stroke: '#020617', 'stroke-width': 1.2,
      }, grp);

      const lbl = el('text', {
        x: pMid.x, y: pMid.y - swH / 2 - 5, 'text-anchor': 'middle',
        fill: isOn ? '#34d399' : '#94a3b8', 'font-family': 'JetBrains Mono, monospace', 'font-size': 8.2, 'font-weight': 700,
      }, grp);
      lbl.textContent = isOn ? 'PWR: ON' : 'PWR: OFF';

      bindPartEvents(grp, part, Boolean(part.props?.clickAction));
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, explodeOffset, addBox, addSolderFillet, registerHit, state, METAL_TIN, METAL_STEEL } = ctx;
      const pins = part.pins || [];
      if (pins.length < 3) return;
      const zEx = explodeOffset(part);
      const bz = halfT + zEx;
      const cx = mmX(board, pins[1].coord[0]);
      const cy = mmY(board, pins[1].coord[1]);
      const isOn = state.pluginState.powerOn !== undefined ? Boolean(state.pluginState.powerOn) : true;

      pins.forEach((p) => {
        const px = mmX(board, p.coord[0]);
        const py = mmY(board, p.coord[1]);
        const zTop = bz + 0.50;
        const zBot = -halfT - 0.30;
        addBox(px, py, (zTop + zBot) / 2, 0.60, 0.30, zTop - zBot, METAL_TIN, { metal: 0.90 });
        addSolderFillet(px, py, -halfT, -1, 0.76, 0.72, p.coord);
      });

      addBox(cx, cy, bz + 0.5, 8.2, 4.0, 1.0, [0.12, 0.11, 0.10]);
      addBox(cx, cy, bz + 2.0, 8.6, 4.3, 3.6, METAL_STEEL, { metal: 0.86 });
      addBox(cx, cy, bz + 3.82, 5.8, 1.7, 0.25, [0.05, 0.07, 0.11]);
      const nubX = isOn ? (cx + 1.50) : (cx - 1.50);
      const nubCol = isOn ? [0.06, 0.74, 0.50] : [0.34, 0.40, 0.48];
      addBox(nubX, cy, bz + 5.30, 2.0, 1.5, 3.0, nubCol);
      [-0.55, 0, 0.55].forEach((rx) => {
        addBox(nubX + rx, cy, bz + 6.88, 0.22, 1.4, 0.18, [0.05, 0.08, 0.12]);
      });

      registerHit(cx, cy, bz + 3.5, 5.2, part, part.props?.clickAction || 'powerSwitch');
    },
  });

  // =========================================================================
  // 3. 5 mm DIFFUSED ADDRESSABLE RGB LED (WS2812D-F5 on +3.0 mm standoff)
  // =========================================================================
  C.register('led-5mm-rgb', {
    category: 'optos',
    label: '5 mm RGB LED (WS2812D-F5 / PL9823)',
    render2D(ctx, part) {
      const { g, gGlow, board, metrics, viewMode, isBack, isXray, el, holePos2D, bindPartEvents, registerLedNode, state } = ctx;
      const props = part.props || {};
      const col = props.blockCol;
      const row = props.blockRow;
      const pTL = holePos2D(board, col, row, viewMode);
      const pBR = holePos2D(board, col + 1, row + 1, viewMode);
      const cx = (pTL.x + pBR.x) / 2;
      const cy = (pTL.y + pBR.y) / 2;
      const pxMm = metrics.pxPerMm;
      const rFlange = 2.90 * pxMm;
      const rDome = 2.50 * pxMm;

      if (isBack) {
        // Subtle ghost footprint circle on Back view so builder sees where front LEDs sit
        const gGhost = el('g', { opacity: 0.36, 'pointer-events': 'none' }, g);
        el('circle', { cx, cy, r: Math.min(rDome * 0.7, 18), fill: 'none', stroke: '#f8fafc', 'stroke-width': 1, 'stroke-dasharray': '3 3' }, gGhost);
        if (state.showPartIndices && props.ledIndex !== undefined) {
          const t = el('text', {
            x: cx, y: cy + 3.5, 'text-anchor': 'middle',
            fill: '#f8fafc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 9.5, 'font-weight': 700,
          }, gGhost);
          t.textContent = String(props.ledIndex);
        }
        return;
      }

      const grp = el('g', {
        class: 'svg-interactive front-led-group hw-part-group',
        'data-part-id': part.id,
        opacity: isXray ? 0.65 : 1.0,
      }, g);

      const pinColMap = { red: '#ef4444', sky: '#38bdf8', amber: '#f59e0b', yellow: '#fbbf24' };
      (part.pins || []).forEach((pin) => {
        const pp = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
        el('line', { x1: cx, y1: cy, x2: pp.x, y2: pp.y, stroke: '#cbd5e1', 'stroke-width': 2.0, opacity: 0.8 }, grp);
        el('circle', { cx: pp.x, cy: pp.y, r: 4.4, fill: pinColMap[pin.color] || '#f59e0b', stroke: '#020617', 'stroke-width': 1 }, grp);
      });

      const flange = el('circle', {
        cx, cy, r: rFlange,
        fill: '#e2e8f0', 'fill-opacity': isXray ? 0.25 : 0.85,
        stroke: '#94a3b8', 'stroke-width': 1.6,
        filter: isXray ? '' : 'url(#compShadow)',
      }, grp);
      el('circle', { cx, cy, r: rDome, fill: 'url(#ledOffDome)', stroke: '#cbd5e1', 'stroke-width': 0.9 }, grp);

      const glowCore = el('circle', { cx, cy, r: rDome, fill: '#ff0f73', opacity: 0 }, grp);
      const hotSpot = el('circle', { cx: cx - rDome * 0.22, cy: cy - rDome * 0.24, r: rDome * 0.34, fill: '#ffffff', opacity: 0 }, grp);

      let numLabel = null;
      if (state.showPartIndices && props.ledIndex !== undefined) {
        numLabel = el('text', {
          x: cx, y: cy + 3.5, 'text-anchor': 'middle',
          fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10, 'font-weight': 800,
          'pointer-events': 'none',
        }, grp);
        numLabel.textContent = String(props.ledIndex);
      }

      const halo = el('circle', {
        cx, cy, r: rFlange * 1.45,
        fill: '#ff0f73', opacity: 0, filter: 'url(#ledHaloFilter)',
      }, gGlow);

      registerLedNode(props.ledIndex, { glowCore, halo, hotSpot, flange, numLabel, part });
      bindPartEvents(grp, part, false);
    },

    render3D(ctx, part) {
      const {
        board, halfT, mmX, mmY, explodeOffset, addBox, addCylinder, addDome, addDiscZ, addTubePath,
        addSolderFillet, registerHit, registerLedAnchor, norm3, METAL_TIN,
      } = ctx;
      const props = part.props || {};
      const col = props.blockCol;
      const row = props.blockRow;
      const standoff = props.standoffMm !== undefined ? props.standoffMm : 3.0;
      const zEx = explodeOffset(part);
      const baseZ = halfT + standoff + zEx;

      const cx = (mmX(board, col) + mmX(board, col + 1)) / 2;
      const cy = (mmY(board, row) + mmY(board, row + 1)) / 2;

      const pinByRole = {};
      (part.pins || []).forEach((p) => { pinByRole[p.label] = p.coord; });
      const pinOrder = ['DOUT', 'VDD', 'GND', 'DIN'];
      const pDout = pinByRole.DOUT || part.pins[0].coord;
      const pVdd = pinByRole.VDD || part.pins[1].coord;
      const pGnd = pinByRole.GND || part.pins[2].coord;
      const pDin = pinByRole.DIN || part.pins[3].coord;

      const midLeftX = (mmX(board, pDout[0]) + mmX(board, pVdd[0])) / 2;
      const midLeftY = (mmY(board, pDout[1]) + mmY(board, pVdd[1])) / 2;
      const midRightX = (mmX(board, pGnd[0]) + mmX(board, pDin[0])) / 2;
      const midRightY = (mmY(board, pGnd[1]) + mmY(board, pDin[1])) / 2;
      const [ux, uy] = norm3(midRightX - midLeftX, midRightY - midLeftY, 0);

      const pinColMap = {
        VDD: [0.94, 0.27, 0.27],
        GND: [0.22, 0.74, 0.97],
        DIN: [0.96, 0.62, 0.04],
        DOUT: [0.98, 0.75, 0.14],
      };

      pinOrder.forEach((pName, idx) => {
        const coord = pinByRole[pName];
        if (!coord) return;
        const [pc, pr] = coord;
        const hx = mmX(board, pc);
        const hy = mmY(board, pr);
        const inlineOff = (idx - 1.5) * 1.27;
        const sx = cx + ux * inlineOff;
        const sy = cy + uy * inlineOff;

        const pts = [
          [sx, sy, baseZ + 0.15],
          [sx + (hx - sx) * 0.28, sy + (hy - sy) * 0.28, halfT + (baseZ - halfT) * 0.68],
          [sx + (hx - sx) * 0.76, sy + (hy - sy) * 0.76, halfT + (baseZ - halfT) * 0.30],
          [hx, hy, halfT],
          [hx, hy, -halfT - 0.15],
        ];
        addTubePath(pts, 0.25, METAL_TIN, 6, { metal: 0.90 });
        addDiscZ(hx, hy, halfT + 0.06, 0.62, 1, 10, pinColMap[pName] || [0.9, 0.9, 0.9]);
        addSolderFillet(hx, hy, -halfT, -1, 0.78, 0.76, coord);
      });

      const milky = [0.89, 0.92, 0.95];
      const zFlangeTop = baseZ + 1.00;
      const zCylTop = zFlangeTop + 5.20;
      const ledIdx = props.ledIndex !== undefined ? props.ledIndex : -1;

      addBox(cx, cy, baseZ + 0.35, 1.30, 1.30, 0.35, [0.22, 0.25, 0.30]);
      addCylinder(cx, cy, baseZ, cx, cy, zFlangeTop, 2.90, 2.90, 22, milky, {
        flatChord: 2.55, flatAngle: Math.atan2(uy, ux), ledIdx,
      });
      addCylinder(cx, cy, zFlangeTop, cx, cy, zCylTop, 2.50, 2.46, 22, milky, {
        cap0: false, cap1: false, ledIdx,
      });
      addDome(cx, cy, zCylTop, 2.46, 8, 22, milky, { ledIdx });

      registerLedAnchor({
        idx: ledIdx,
        x: cx,
        y: cy,
        z: zCylTop + 2.50 * 0.55,
        topZ: zCylTop + 2.50,
        baseZ,
        part,
      });
      registerHit(cx, cy, baseZ + 4.4, 3.4, part, 'led');
    },
  });

  // =========================================================================
  // 4. DIP IC SOCKET + REMOVABLE CHIP (e.g. DIP-8 ATtiny85-20PU)
  // =========================================================================
  C.register('dip-ic', {
    category: 'ic',
    label: 'DIP IC Socket + Removable Chip',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isFront, isBack, isXray, stepId, el, holePos2D, bindPartEvents } = ctx;
      const props = part.props || {};
      const pins = part.pins || [];
      if (!pins.length) return;

      const isSameSide = (part.side === 'back' && (isBack || isXray)) || (part.side === 'front' && (isFront || isXray));
      if (!isSameSide) {
        // Opposite side shows flush solder joints
        pins.forEach((pin) => {
          const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
          const gDot = el('g', { class: 'svg-interactive' }, g);
          el('circle', { cx: pt.x, cy: pt.y, r: Math.max(3.2, metrics.svgPitch * 0.17), fill: 'url(#solderGrad)', stroke: '#475569', 'stroke-width': 0.7, opacity: 0.94 }, gDot);
          bindPartEvents(gDot, part);
        });
        return;
      }

      const alpha = isXray ? 0.44 : 0.96;
      const pxMm = metrics.pxPerMm;
      const pts = pins.map((p) => holePos2D(board, p.coord[0], p.coord[1], viewMode));
      const cx = (Math.min(...pts.map((p) => p.x)) + Math.max(...pts.map((p) => p.x))) / 2;
      const cy = (Math.min(...pts.map((p) => p.y)) + Math.max(...pts.map((p) => p.y))) / 2;
      const chipStep = props.chipInsertStep || 1;
      const chipInserted = stepId >= chipStep;

      const sw = (props.socketLengthMm || 10.16) * pxMm;
      const sh = (props.socketWidthMm || 10.16) * pxMm;
      const bx = cx - sw / 2;
      const by = cy - sh / 2;

      const gIc = el('g', {
        class: 'svg-interactive hw-part-group',
        'data-part-id': part.id,
        opacity: alpha,
        filter: isXray ? '' : 'url(#compShadow)',
      }, g);

      el('rect', { x: bx, y: by, width: sw, height: sh, rx: 4, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.3 }, gIc);

      pts.forEach((pp) => {
        el('rect', { x: pp.x - 4.2, y: pp.y - 4.2, width: 8.4, height: 8.4, rx: 1.4, fill: '#1e293b', stroke: '#475569', 'stroke-width': 0.7 }, gIc);
        el('rect', { x: pp.x - 2.0, y: pp.y - 2.0, width: 4.0, height: 4.0, rx: 0.6, fill: chipInserted ? '#cbd5e1' : '#a16207' }, gIc);
      });

      const mw = (props.chipLengthMm || 9.27) * pxMm;
      const mh = (props.chipWidthMm || 6.35) * pxMm;
      const mx = cx - mw / 2;
      const my = cy - mh / 2;
      if (chipInserted) {
        el('rect', { x: mx, y: my, width: mw, height: mh, rx: 3.5, fill: 'url(#icBodyGrad)', stroke: '#334155', 'stroke-width': 1.1 }, gIc);
      } else {
        el('rect', { x: mx + 10, y: my + 8, width: mw - 20, height: mh - 16, rx: 2, fill: '#064e3b', 'fill-opacity': 0.55, stroke: '#334155', 'stroke-width': 1, 'stroke-dasharray': '3 2' }, gIc);
      }

      // Orientation notch at Pin 1 column
      const p1 = holePos2D(board, pins[0].coord[0], pins[0].coord[1], viewMode);
      const notchOnRight = p1.x > cx;
      const nx = notchOnRight ? (bx + sw) : bx;
      el('path', {
        d: notchOnRight
          ? `M ${nx} ${cy - 9} A 9 9 0 0 0 ${nx} ${cy + 9}`
          : `M ${nx} ${cy - 9} A 9 9 0 0 1 ${nx} ${cy + 9}`,
        fill: '#070a10', stroke: '#94a3b8', 'stroke-width': 1.3,
      }, gIc);
      if (chipInserted) {
        el('circle', { cx: notchOnRight ? (mx + mw - 10) : (mx + 10), cy: my + 10, r: 2.6, fill: '#94a3b8' }, gIc);
      }

      const t1 = el('text', {
        x: cx, y: cy - 2, 'text-anchor': 'middle',
        fill: chipInserted ? '#e2e8f0' : '#fbbf24', 'font-family': 'JetBrains Mono, monospace', 'font-size': chipInserted ? 9.5 : 8.2, 'font-weight': 700,
      }, gIc);
      t1.textContent = chipInserted ? (props.chipLabel || part.shortName || 'IC') : 'EMPTY SOCKET';

      const t2 = el('text', {
        x: cx, y: cy + 10, 'text-anchor': 'middle',
        fill: '#34d399', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.2, 'font-weight': 600,
      }, gIc);
      t2.textContent = chipInserted ? (props.subLabel || 'DIP SOCKET') : (notchOnRight ? 'NOTCH → RIGHT' : 'NOTCH → LEFT');

      bindPartEvents(gIc, part);
    },

    render3D(ctx, part) {
      const {
        board, halfT, mmX, mmY, explodeOffset, stepId, addBox, addBevelBox, addCylinder, addDiscZ,
        addSolderFillet, registerHit, registerHudLabel, METAL_TIN,
      } = ctx;
      const props = part.props || {};
      const pins = part.pins || [];
      if (!pins.length) return;

      const dir = part.side === 'back' ? -1 : 1;
      const zEx = explodeOffset(part);
      const bz = dir * halfT + zEx;
      const chipStep = props.chipInsertStep || 1;
      const chipInserted = stepId >= chipStep;

      const xs = pins.map((p) => mmX(board, p.coord[0]));
      const ys = pins.map((p) => mmY(board, p.coord[1]));
      const xMin = Math.min(...xs);
      const xMax = Math.max(...xs);
      const yTop = Math.max(...ys);
      const yBot = Math.min(...ys);
      const cx = (xMin + xMax) / 2;
      const cy = (yTop + yBot) / 2;

      const sockL = props.socketLengthMm || (xMax - xMin + 2.54);
      const sockH = props.socketHeightMm || 4.50;
      const mcuL = props.chipLengthMm || 9.27;
      const mcuW = props.chipWidthMm || 6.35;
      const mcuH = props.chipHeightMm || 3.30;
      const zSockMid = bz + dir * (sockH / 2);
      const sockCol = [0.14, 0.17, 0.23];

      addBox(cx, yTop, zSockMid, sockL, 2.54, sockH, sockCol);
      addBox(cx, yBot, zSockMid, sockL, 2.54, sockH, sockCol);
      addBox(xMin - 0.57, cy + 1.85, zSockMid, 1.40, 1.40, sockH - 0.35, sockCol);
      addBox(xMin - 0.57, cy - 1.85, zSockMid, 1.40, 1.40, sockH - 0.35, sockCol);
      addCylinder(xMin - 0.88, cy, bz + dir * (sockH + 0.02), xMin - 0.88, cy, bz + dir * 0.4, 0.90, 0.90, 14, [0.30, 0.36, 0.46]);
      addBox(xMax + 0.57, cy, zSockMid, 1.40, Math.max(2.5, yTop - yBot - 2.5), sockH - 0.35, sockCol);

      const chipEx = explodeOffset({ explodeLayer: props.chipExplodeLayer || 'backChip', side: part.side });
      const icZ = dir * halfT + chipEx;

      pins.forEach((p) => {
        const px = mmX(board, p.coord[0]);
        const py = mmY(board, p.coord[1]);
        const zA = -dir * (halfT + 0.25);
        const zB = bz + dir * (sockH - 0.05);
        addBox(px, py, (zA + zB) / 2, 0.50, 0.28, Math.abs(zA - zB), METAL_TIN, { metal: 0.88 });
        addBox(px, py, bz + dir * (sockH + 0.04), 0.95, 0.95, 0.14, [0.76, 0.68, 0.42], { metal: 0.85 });
        addSolderFillet(px, py, -dir * halfT, -dir, 0.68, 0.46, null);

        if (chipInserted) {
          const yBodyEdge = py > cy ? (cy + mcuW / 2 - 0.1) : (cy - mcuW / 2 + 0.1);
          addBox(px, (yBodyEdge + py) / 2, icZ + dir * 5.80, 1.32, Math.abs(py - yBodyEdge) + 0.3, 0.32, METAL_TIN, { metal: 0.92 });
          addBox(px, py, icZ + dir * 4.95, 1.15, 0.30, 1.55, METAL_TIN, { metal: 0.92 });
          addBox(px, py, icZ + dir * 3.25, 0.48, 0.26, 2.00, METAL_TIN, { metal: 0.92 });
        }
      });

      const zMcuCenter = icZ + dir * (4.20 + mcuH / 2);
      if (chipInserted) {
        addBevelBox(cx, cy, zMcuCenter, mcuL, mcuW, mcuH, 0.35, [0.09, 0.11, 0.14]);
        addCylinder(xMin - 0.85, cy, icZ + dir * 7.52, xMin - 0.85, cy, icZ + dir * 7.20, 0.85, 0.85, 14, [0.22, 0.26, 0.33]);
        addDiscZ(xMin - 0.05, yTop - 1.55, icZ + dir * 7.53, 0.55, dir, 14, [0.76, 0.82, 0.90], { metal: 0.4 });
      }

      registerHudLabel({
        x: cx,
        y: cy,
        z: chipInserted ? (icZ + dir * 7.55) : (bz + dir * (sockH + 0.05)),
        side: part.side,
        minScale: 4.2,
        text: chipInserted ? (props.chipLabel || part.shortName || 'IC') : 'EMPTY SOCKET',
        subText: chipInserted ? (props.subLabel3d || 'DIP SOCKET') : 'CHECK NOTCH',
        color: chipInserted ? 'rgba(226, 232, 240, 0.88)' : 'rgba(251, 191, 36, 0.90)',
      });

      registerHit(cx, cy, chipInserted ? zMcuCenter : zSockMid, Math.max(5.5, sockL * 0.62), part, 'comp');
    },
  });

  // =========================================================================
  // 5. CERAMIC DISC CAPACITOR (STANDING UPRIGHT, e.g. 0.1 µF 104)
  // =========================================================================
  C.register('cap-ceramic', {
    category: 'passive',
    label: 'Ceramic Disc Capacitor (100 nF / 104)',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isFront, isBack, isXray, el, holePos2D, bindPartEvents } = ctx;
      const pins = part.pins || [];
      if (pins.length < 2) return;
      const isSameSide = (part.side === 'back' && (isBack || isXray)) || (part.side === 'front' && (isFront || isXray));
      if (!isSameSide) {
        pins.forEach((pin) => {
          const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
          const gDot = el('g', { class: 'svg-interactive' }, g);
          el('circle', { cx: pt.x, cy: pt.y, r: 4.8, fill: 'url(#solderGrad)', stroke: '#475569', 'stroke-width': 0.7, opacity: 0.94 }, gDot);
          bindPartEvents(gDot, part);
        });
        return;
      }

      const pxMm = metrics.pxPerMm;
      const p1 = holePos2D(board, pins[0].coord[0], pins[0].coord[1], viewMode);
      const p2 = holePos2D(board, pins[1].coord[0], pins[1].coord[1], viewMode);
      const cx = (p1.x + p2.x) / 2;
      const cy = (p1.y + p2.y) / 2;
      const horiz = Math.abs(p2.x - p1.x) > Math.abs(p2.y - p1.y);
      const grp = el('g', { class: 'svg-interactive hw-part-group', 'data-part-id': part.id, opacity: isXray ? 0.44 : 0.96, filter: isXray ? '' : 'url(#compShadow)' }, g);

      el('line', { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: '#cbd5e1', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, grp);
      const cw = (horiz ? 4.8 : 2.5) * pxMm;
      const ch = (horiz ? 2.5 : 4.8) * pxMm;
      el('rect', { x: cx - cw / 2, y: cy - ch / 2, width: cw, height: ch, rx: 11, fill: '#d97706', stroke: '#92400e', 'stroke-width': 1.1 }, grp);
      const tAttrs = {
        x: cx, y: cy + (horiz ? 2.5 : 3), 'text-anchor': 'middle',
        fill: '#fef3c7', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.0, 'font-weight': 700,
      };
      if (!horiz) tAttrs.transform = `rotate(-90 ${cx} ${cy})`;
      const t = el('text', tAttrs, grp);
      t.textContent = part.props?.codeLabel || '104 ↑';
      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, explodeOffset, addSphere, addBentLead, addSolderFillet, registerHit, METAL_TIN } = ctx;
      const pins = part.pins || [];
      if (pins.length < 2) return;
      const dir = part.side === 'back' ? -1 : 1;
      const bz = dir * halfT + explodeOffset(part);
      const x1 = mmX(board, pins[0].coord[0]), y1 = mmY(board, pins[0].coord[1]);
      const x2 = mmX(board, pins[1].coord[0]), y2 = mmY(board, pins[1].coord[1]);
      const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
      const horiz = Math.abs(x2 - x1) > Math.abs(y2 - y1);

      pins.forEach((pin) => {
        const px = mmX(board, pin.coord[0]), py = mmY(board, pin.coord[1]);
        addBentLead(cx + (px - cx) * 0.42, cy + (py - cy) * 0.42, bz + dir * 1.50, px, py, -dir * (halfT + 0.20), 0.25, METAL_TIN);
        addSolderFillet(px, py, -dir * halfT, -dir, 0.66, 0.45, null);
        addSolderFillet(px, py, dir * halfT, dir, 0.72, 0.60, pin.coord);
      });

      addSphere(cx, cy, bz + dir * 3.10, horiz ? 2.40 : 1.25, horiz ? 1.25 : 2.40, 2.40, 10, 18, [0.87, 0.53, 0.09]);
      registerHit(cx, cy, bz + dir * 3.10, 3.1, part, 'comp');
    },
  });

  // =========================================================================
  // 6. AXIAL 1/4W RESISTOR (5-Band Blue Metal Film or Carbon Film)
  // =========================================================================
  C.register('resistor-axial', {
    category: 'passive',
    label: 'Axial 1/4W Resistor',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isFront, isBack, isXray, el, holePos2D, bindPartEvents } = ctx;
      const pins = part.pins || [];
      if (pins.length < 2) return;
      const isSameSide = (part.side === 'back' && (isBack || isXray)) || (part.side === 'front' && (isFront || isXray));
      if (!isSameSide) {
        pins.forEach((pin) => {
          const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
          const gDot = el('g', { class: 'svg-interactive' }, g);
          el('circle', { cx: pt.x, cy: pt.y, r: 4.8, fill: 'url(#solderGrad)', stroke: '#475569', 'stroke-width': 0.7, opacity: 0.94 }, gDot);
          bindPartEvents(gDot, part);
        });
        return;
      }

      const props = part.props || {};
      const pxMm = metrics.pxPerMm;
      const p1 = holePos2D(board, pins[0].coord[0], pins[0].coord[1], viewMode);
      const p2 = holePos2D(board, pins[1].coord[0], pins[1].coord[1], viewMode);
      const cx = (p1.x + p2.x) / 2;
      const cy = (p1.y + p2.y) / 2;
      const horiz = Math.abs(p2.x - p1.x) > Math.abs(p2.y - p1.y);
      const rw = 2.3 * pxMm;
      const rh = 6.3 * pxMm;

      const grp = el('g', { class: 'svg-interactive hw-part-group', 'data-part-id': part.id, opacity: isXray ? 0.44 : 0.96, filter: isXray ? '' : 'url(#compShadow)' }, g);
      el('line', { x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y, stroke: '#cbd5e1', 'stroke-width': 2.8, 'stroke-linecap': 'round' }, grp);

      const bands = props.bandColors || ['#f97316', '#f97316', '#0f172a', '#0f172a', '#78350f'];
      if (!horiz) {
        el('rect', { x: cx - rw / 2, y: cy - rh / 2, width: rw, height: rh, rx: 7, fill: props.bodyColor || '#38bdf8', stroke: '#0369a1', 'stroke-width': 1.1 }, grp);
        bands.forEach((col, bi) => {
          const dy = (-0.34 + (bi / Math.max(1, bands.length - 1)) * 0.68) * rh;
          el('rect', { x: cx - rw / 2 + 0.6, y: cy + dy - 2.0, width: rw - 1.2, height: 4.0, fill: col }, grp);
        });
        const rl = el('text', {
          x: cx, y: cy + 3, 'text-anchor': 'middle', transform: `rotate(-90 ${cx} ${cy})`,
          fill: '#f8fafc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.0, 'font-weight': 800,
        }, grp);
        rl.textContent = part.value || '330Ω';
      } else {
        el('rect', { x: cx - rh / 2, y: cy - rw / 2, width: rh, height: rw, rx: 7, fill: props.bodyColor || '#38bdf8', stroke: '#0369a1', 'stroke-width': 1.1 }, grp);
        bands.forEach((col, bi) => {
          const dx = (-0.34 + (bi / Math.max(1, bands.length - 1)) * 0.68) * rh;
          el('rect', { x: cx + dx - 2.0, y: cy - rw / 2 + 0.6, width: 4.0, height: rw - 1.2, fill: col }, grp);
        });
        const rl = el('text', {
          x: cx, y: cy + 2.5, 'text-anchor': 'middle',
          fill: '#f8fafc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.0, 'font-weight': 800,
        }, grp);
        rl.textContent = part.value || '330Ω';
      }
      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, explodeOffset, addCylinder, addBentLead, addSolderFillet, addPassiveObstacle, registerHit, METAL_TIN } = ctx;
      const pins = part.pins || [];
      if (pins.length < 2) return;
      const props = part.props || {};
      const dir = part.side === 'back' ? -1 : 1;
      const bz = dir * halfT + explodeOffset(part);
      const x1 = mmX(board, pins[0].coord[0]), y1 = mmY(board, pins[0].coord[1]);
      const x2 = mmX(board, pins[1].coord[0]), y2 = mmY(board, pins[1].coord[1]);
      const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
      const zR = bz + dir * 1.75;
      const rBody = HWLab.hexToRgb01(props.bodyColor || '#38a6e6');
      const hl = 3.15;
      const rEnd = 1.15;
      const rMid = 1.04;

      // Support arbitrary orientation (vertical OR horizontal axial mounting)
      const axisLen = Math.hypot(x1 - x2, y1 - y2) || 1;
      const ux = (x1 - x2) / axisLen;
      const uy = (y1 - y2) / axisLen;
      const ptAt = (s) => [cx + ux * s, cy + uy * s];

      const [lx1, ly1] = ptAt(hl - 0.25);
      const [lx2, ly2] = ptAt(-(hl - 0.25));
      addBentLead(lx1, ly1, zR, x1, y1, -dir * (halfT + 0.20), 0.275, METAL_TIN);
      addBentLead(lx2, ly2, zR, x2, y2, -dir * (halfT + 0.20), 0.275, METAL_TIN);
      addSolderFillet(x1, y1, -dir * halfT, -dir, 0.66, 0.45, null);
      addSolderFillet(x2, y2, -dir * halfT, -dir, 0.66, 0.45, null);
      addSolderFillet(x1, y1, dir * halfT, dir, 0.72, 0.60, pins[0].coord);
      addSolderFillet(x2, y2, dir * halfT, dir, 0.60, 0.36, pins[1].coord);
      if (part.side === 'back' && Math.abs(uy) > 0.7) {
        addPassiveObstacle({ cx, cz: zR, y0: cy - hl, y1: cy + hl, r: rEnd });
      }

      const segCyl = (s0, s1, ra, rb, col, opts = {}) => {
        const [ax, ay] = ptAt(s0);
        const [bx, by] = ptAt(s1);
        addCylinder(ax, ay, zR, bx, by, zR, ra, rb, 18, col, opts);
      };
      segCyl(-hl, -hl + 1.05, rEnd, rEnd, rBody);
      segCyl(-hl + 1.05, -hl + 1.55, rEnd, rMid, rBody, { cap0: false, cap1: false });
      segCyl(-hl + 1.55, hl - 1.55, rMid, rMid, rBody, { cap0: false, cap1: false });
      segCyl(hl - 1.55, hl - 1.05, rMid, rEnd, rBody, { cap0: false, cap1: false });
      segCyl(hl - 1.05, hl, rEnd, rEnd, rBody);

      const bandCols = (props.bandColors || ['#f97316', '#f97316', '#0f172a', '#0f172a', '#78350f']).map(HWLab.hexToRgb01);
      const bandDs = [2.15, 1.15, 0.15, -0.85, -2.05];
      bandCols.forEach((col, i) => {
        const d = bandDs[i] !== undefined ? bandDs[i] : 0;
        const rb = (i === 0 || i === bandCols.length - 1 ? rEnd : rMid) + 0.04;
        segCyl(d - 0.28, d + 0.28, rb, rb, col, { cap0: false, cap1: false });
      });

      registerHit(cx, cy, zR, 3.6, part, 'comp');
    },
  });

  // =========================================================================
  // 7. AXIAL SILICON DIODE (DO-41, e.g. 1N4007)
  // =========================================================================
  C.register('diode-axial', {
    category: 'passive',
    label: 'Axial Diode (DO-41 / 1N4007)',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isFront, isBack, isXray, el, holePos2D, bindPartEvents } = ctx;
      const pins = part.pins || [];
      if (pins.length < 2) return;
      const isSameSide = (part.side === 'back' && (isBack || isXray)) || (part.side === 'front' && (isFront || isXray));
      if (!isSameSide) {
        pins.forEach((pin) => {
          const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
          const gDot = el('g', { class: 'svg-interactive' }, g);
          el('circle', { cx: pt.x, cy: pt.y, r: 4.8, fill: 'url(#solderGrad)', stroke: '#475569', 'stroke-width': 0.7, opacity: 0.94 }, gDot);
          bindPartEvents(gDot, part);
        });
        return;
      }

      const pxMm = metrics.pxPerMm;
      const pK = holePos2D(board, pins[0].coord[0], pins[0].coord[1], viewMode);
      const pA = holePos2D(board, pins[1].coord[0], pins[1].coord[1], viewMode);
      const cx = (pK.x + pA.x) / 2;
      const cy = (pK.y + pA.y) / 2;
      const dw = 2.6 * pxMm;
      const dh = 4.8 * pxMm;

      const grp = el('g', { class: 'svg-interactive hw-part-group', 'data-part-id': part.id, opacity: isXray ? 0.44 : 0.96, filter: isXray ? '' : 'url(#compShadow)' }, g);
      el('line', { x1: pK.x, y1: pK.y, x2: pA.x, y2: pA.y, stroke: '#cbd5e1', 'stroke-width': 3.0, 'stroke-linecap': 'round' }, grp);
      el('rect', { x: cx - dw / 2, y: cy - dh / 2, width: dw, height: dh, rx: 4.5, fill: '#18181b', stroke: '#52525b', 'stroke-width': 1.2 }, grp);
      el('rect', { x: cx - dw / 2 + 0.6, y: cy - dh / 2 + 5, width: dw - 1.2, height: 7.5, fill: '#e2e8f0' }, grp);
      const td = el('text', {
        x: cx, y: cy + 5, 'text-anchor': 'middle', transform: `rotate(-90 ${cx} ${cy + 4})`,
        fill: '#e4e4e7', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 700,
      }, grp);
      td.textContent = part.value || '1N4007';
      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, explodeOffset, addCylinder, addBentLead, addSolderFillet, addPassiveObstacle, registerHit, METAL_TIN } = ctx;
      const pins = part.pins || [];
      if (pins.length < 2) return;
      const dir = part.side === 'back' ? -1 : 1;
      const bz = dir * halfT + explodeOffset(part);
      const xK = mmX(board, pins[0].coord[0]), yK = mmY(board, pins[0].coord[1]);
      const xA = mmX(board, pins[1].coord[0]), yA = mmY(board, pins[1].coord[1]);
      const cx = (xK + xA) / 2, cy = (yK + yA) / 2;
      const zD = bz + dir * 1.65;

      addBentLead(cx, cy + 2.15, zD, xK, yK, -dir * (halfT + 0.20), 0.40, METAL_TIN);
      addBentLead(cx, cy - 2.15, zD, xA, yA, -dir * (halfT + 0.20), 0.40, METAL_TIN);
      addSolderFillet(xK, yK, -dir * halfT, -dir, 0.72, 0.48, null);
      addSolderFillet(xA, yA, -dir * halfT, -dir, 0.72, 0.48, null);
      addSolderFillet(xK, yK, dir * halfT, dir, 0.76, 0.66, pins[0].coord);
      addSolderFillet(xA, yA, dir * halfT, dir, 0.76, 0.66, pins[1].coord);
      if (part.side === 'back') addPassiveObstacle({ cx, cz: zD, y0: cy - 2.40, y1: cy + 2.40, r: 1.30 });

      addCylinder(cx, cy - 2.40, zD, cx, cy + 2.40, zD, 1.30, 1.30, 20, [0.10, 0.11, 0.13]);
      addCylinder(cx, cy + 1.05, zD, cx, cy + 2.05, zD, 1.34, 1.34, 20, [0.88, 0.91, 0.95], { cap0: false, cap1: false, metal: 0.70 });
      registerHit(cx, cy, zD, 3.8, part, 'comp');
    },
  });

  // =========================================================================
  // 8. RADIAL ELECTROLYTIC CAPACITOR (Upright or Step-Gated 90-deg Folded)
  // =========================================================================
  C.register('cap-electrolytic', {
    category: 'passive',
    label: 'Radial Electrolytic Capacitor (e.g. 470 µF 10V)',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isFront, isBack, isXray, stepId, el, holePos2D, bindPartEvents } = ctx;
      const pins = part.pins || [];
      if (pins.length < 2) return;
      const isSameSide = (part.side === 'back' && (isBack || isXray)) || (part.side === 'front' && (isFront || isXray));
      if (!isSameSide) {
        pins.forEach((pin) => {
          const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
          const gDot = el('g', { class: 'svg-interactive' }, g);
          el('circle', { cx: pt.x, cy: pt.y, r: 4.8, fill: 'url(#solderGrad)', stroke: '#475569', 'stroke-width': 0.7, opacity: 0.94 }, gDot);
          bindPartEvents(gDot, part);
        });
        return;
      }

      const props = part.props || {};
      const pxMm = metrics.pxPerMm;
      const pPos = holePos2D(board, pins[0].coord[0], pins[0].coord[1], viewMode);
      const pNeg = holePos2D(board, pins[1].coord[0], pins[1].coord[1], viewMode);
      const cx = pPos.x;
      const capDiam = (props.diameterMm || 6.0) * pxMm;
      const capLen = (props.lengthMm || 11.0) * pxMm;
      const foldedUp = props.foldStep ? (stepId >= props.foldStep) : Boolean(props.foldedUp);

      const grp = el('g', { class: 'svg-interactive hw-part-group', 'data-part-id': part.id, opacity: isXray ? 0.44 : 0.96, filter: isXray ? '' : 'url(#compShadow)' }, g);

      if (!foldedUp) {
        const cy = (pPos.y + pNeg.y) / 2;
        el('circle', { cx, cy, r: capDiam / 2, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.5 }, grp);
        el('circle', { cx, cy, r: capDiam / 2 - 4, fill: 'url(#silverMetal)', stroke: '#475569', 'stroke-width': 1.0 }, grp);
        el('line', { x1: cx - 14, y1: cy - 14, x2: cx + 14, y2: cy + 14, stroke: '#64748b', 'stroke-width': 1.1 }, grp);
        el('line', { x1: cx + 14, y1: cy - 14, x2: cx - 14, y2: cy + 14, stroke: '#64748b', 'stroke-width': 1.1 }, grp);
        const t1 = el('text', { x: cx, y: cy - 2, 'text-anchor': 'middle', fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 800 }, grp);
        t1.textContent = part.value || '470µF';
        const t2 = el('text', { x: cx, y: cy + 9, 'text-anchor': 'middle', fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': 6.4, 'font-weight': 700 }, grp);
        t2.textContent = 'UPRIGHT';
      } else {
        el('line', { x1: cx, y1: pPos.y, x2: cx - 6, y2: pPos.y - 13, stroke: '#cbd5e1', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, grp);
        el('line', { x1: cx, y1: pNeg.y, x2: cx + 6, y2: pPos.y - 13, stroke: '#cbd5e1', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, grp);
        const bodyBotY = pPos.y - 12;
        const bodyTopY = bodyBotY - capLen;
        el('rect', { x: cx - capDiam / 2, y: bodyTopY, width: capDiam, height: capLen, rx: 8, fill: '#0f172a', stroke: '#64748b', 'stroke-width': 1.4 }, grp);
        el('rect', { x: cx + capDiam / 2 - 14, y: bodyTopY + 5, width: 11, height: capLen - 10, rx: 3, fill: '#cbd5e1', opacity: 0.88 }, grp);
        const t1 = el('text', {
          x: cx - 5, y: bodyTopY + capLen * 0.44, 'text-anchor': 'middle',
          transform: `rotate(-90 ${cx - 5} ${bodyTopY + capLen * 0.44})`,
          fill: '#f8fafc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 8.5, 'font-weight': 700,
        }, grp);
        t1.textContent = part.value || '470µF 10V';
        const t2 = el('text', { x: cx - 6, y: bodyBotY - 12, 'text-anchor': 'middle', fill: '#fca5a5', 'font-family': 'JetBrains Mono, monospace', 'font-size': 6.8, 'font-weight': 700 }, grp);
        t2.textContent = '↑ FOLDED';
        const t3 = el('text', { x: cx + capDiam / 2 - 8.5, y: bodyTopY + capLen / 2, 'text-anchor': 'middle', fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': 8.5, 'font-weight': 800 }, grp);
        t3.textContent = '−';
      }
      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, explodeOffset, stepId, addBox, addCylinder, addBentLead, addSolderFillet, registerHit, METAL_TIN } = ctx;
      const pins = part.pins || [];
      if (pins.length < 2) return;
      const props = part.props || {};
      const dir = part.side === 'back' ? -1 : 1;
      const bz = dir * halfT + explodeOffset(part);
      const xP = mmX(board, pins[0].coord[0]);
      const xN = mmX(board, pins[1].coord[0]);
      const yP = mmY(board, pins[0].coord[1]);
      const yN = mmY(board, pins[1].coord[1]);
      const cx = (xP + xN) / 2;
      const rCap = (props.diameterMm || 6.0) / 2;
      const len = props.lengthMm || 11.0;
      const foldedUp = props.foldStep ? (stepId >= props.foldStep) : Boolean(props.foldedUp);
      const capBlk = [0.09, 0.10, 0.13];

      addSolderFillet(xP, yP, -dir * halfT, -dir, 0.68, 0.46, null);
      addSolderFillet(xN, yN, -dir * halfT, -dir, 0.68, 0.46, null);
      addSolderFillet(xP, yP, dir * halfT, dir, 0.72, 0.60, pins[0].coord);
      addSolderFillet(xN, yN, dir * halfT, dir, 0.72, 0.60, pins[1].coord);

      if (!foldedUp) {
        const cy = (yP + yN) / 2;
        const zBase = bz + dir * 2.00;
        const zTop = zBase + dir * len;
        addCylinder(xP, yP, -dir * (halfT + 0.20), xP, yP, zBase + dir * 0.30, 0.25, 0.25, 10, METAL_TIN, { metal: 0.90 });
        addCylinder(xN, yN, -dir * (halfT + 0.20), xN, yN, zBase + dir * 0.30, 0.25, 0.25, 10, METAL_TIN, { metal: 0.90 });
        addCylinder(cx, cy, zBase, cx, cy, zTop - dir * 0.30, rCap, rCap, 24, capBlk, { metal: 0.20 });
        addCylinder(cx, cy, zTop - dir * 0.30, cx, cy, zTop, rCap - 0.10, rCap - 0.25, 24, [0.84, 0.88, 0.92], { metal: 0.94 });
        // Negative polarity stripe on cathode (pin[1]) side
        const dNeg = Math.hypot(xN - cx, yN - cy) || 1;
        const sxN = cx + ((xN - cx) / dNeg) * (rCap - 0.15);
        const syN = cy + ((yN - cy) / dNeg) * (rCap - 0.15);
        addBox(sxN, syN, (zBase + zTop) / 2, Math.abs(xN - cx) > 0.2 ? 0.45 : 1.55, Math.abs(xN - cx) > 0.2 ? 1.55 : 0.45, len - 1.2, [0.80, 0.85, 0.90]);
        registerHit(cx, cy, (zBase + zTop) / 2, Math.max(3.6, rCap + 1.8), part, 'comp');
      } else {
        const x = xP;
        const zC = bz + dir * (rCap + 0.95);
        const yBotCan = yP + 1.35;
        const yTopCan = yBotCan + len;
        const cy = (yBotCan + yTopCan) / 2;
        addBentLead(x - 0.70, yBotCan + 0.50, zC - dir * 0.65, x, yP, -dir * (halfT + 0.20), 0.25, METAL_TIN);
        addBentLead(x + 0.70, yBotCan + 0.50, zC + dir * 0.65, x, yN, -dir * (halfT + 0.20), 0.25, METAL_TIN);
        addCylinder(x, yBotCan, zC, x, yBotCan + 1.10, zC, rCap - 0.12, rCap, 24, [0.14, 0.15, 0.18]);
        addCylinder(x, yBotCan + 1.10, zC, x, yBotCan + 1.55, zC, rCap, rCap - 0.22, 24, capBlk, { cap0: false, cap1: false });
        addCylinder(x, yBotCan + 1.55, zC, x, yBotCan + 2.00, zC, rCap - 0.22, rCap, 24, capBlk, { cap0: false, cap1: false });
        addCylinder(x, yBotCan + 2.00, zC, x, yTopCan - 0.30, zC, rCap, rCap, 24, capBlk, { cap0: false, cap1: false, metal: 0.20 });
        addCylinder(x, yTopCan - 0.30, zC, x, yTopCan, zC, rCap - 0.10, rCap - 0.25, 24, [0.84, 0.88, 0.92], { metal: 0.94 });
        addBox(x + 0.35, cy + 0.4, zC + dir * (rCap - 0.12), 1.85, len - 2.2, 0.38, [0.80, 0.85, 0.90]);
        registerHit(x, cy, zC, 4.8, part, 'comp');
      }
    },
  });

  // =========================================================================
  // 9. POWER / WIRE PAD PAIR (e.g. BATT+ / BATT-)
  // =========================================================================
  C.register('wire-pad-pair', {
    category: 'power',
    label: 'Solder Power Pad Pair',
    render2D(ctx, part) {
      const { g, board, viewMode, isFront, isBack, isXray, el, holePos2D, bindPartEvents } = ctx;
      const pins = part.pins || [];
      if (pins.length < 2) return;
      if (isFront) {
        pins.forEach((pin) => {
          const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
          const gDot = el('g', { class: 'svg-interactive' }, g);
          el('circle', { cx: pt.x, cy: pt.y, r: 4.8, fill: 'url(#solderGrad)', stroke: '#475569', 'stroke-width': 0.7, opacity: 0.94 }, gDot);
          bindPartEvents(gDot, part);
        });
        return;
      }
      const p1 = holePos2D(board, pins[0].coord[0], pins[0].coord[1], viewMode);
      const p2 = holePos2D(board, pins[1].coord[0], pins[1].coord[1], viewMode);
      const grp = el('g', { class: 'svg-interactive hw-part-group', 'data-part-id': part.id, opacity: isXray ? 0.55 : 0.96 }, g);
      el('circle', { cx: p1.x, cy: p1.y, r: 9.5, fill: '#ef4444', 'fill-opacity': 0.28, stroke: '#ef4444', 'stroke-width': 1.8 }, grp);
      el('circle', { cx: p2.x, cy: p2.y, r: 9.5, fill: '#38bdf8', 'fill-opacity': 0.28, stroke: '#38bdf8', 'stroke-width': 1.8 }, grp);
      const t1 = el('text', { x: p1.x, y: p1.y + 15, 'text-anchor': 'middle', fill: '#fca5a5', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 700 }, grp);
      t1.textContent = part.props?.posLabel || 'BATT+';
      const t2 = el('text', { x: p2.x, y: p2.y + 15, 'text-anchor': 'middle', fill: '#7dd3fc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5, 'font-weight': 700 }, grp);
      t2.textContent = part.props?.negLabel || 'BATT−';
      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, stepId, explodeOffset, addDiscZ, addSolderFillet, addInsulatedLead, registerHit } = ctx;
      const pins = part.pins || [];
      if (pins.length < 2) return;
      const p1x = mmX(board, pins[0].coord[0]), p1y = mmY(board, pins[0].coord[1]);
      const p2x = mmX(board, pins[1].coord[0]), p2y = mmY(board, pins[1].coord[1]);
      addDiscZ(p1x, p1y, -halfT - 0.09, 1.10, -1, 14, [0.94, 0.27, 0.27]);
      addDiscZ(p2x, p2y, -halfT - 0.09, 1.10, -1, 14, [0.22, 0.74, 0.97]);
      addSolderFillet(p1x, p1y, -halfT, -1, 0.76, 0.70, pins[0].coord);
      addSolderFillet(p2x, p2y, -halfT, -1, 0.76, 0.70, pins[1].coord);

      // Step-gated flying pigtails during pre-battery test window (e.g. Heart Keychain Steps 17–19)
      const pigRange = part.props?.flyingPigtailSteps;
      if (pigRange && stepId >= pigRange[0] && stepId < pigRange[1]) {
        const zTr = explodeOffset({ explodeLayer: 'backWires', side: 'back' });
        addInsulatedLead([
          [p1x, p1y, -halfT - 0.22 + zTr],
          [p1x + 1.5, p1y - 0.8, -halfT - 0.78 + zTr],
          [14.0, p1y - 1.2, -halfT - 0.95 + zTr],
          [23.5, p1y + 2.0, -halfT - 1.40 + zTr],
        ], [0.94, 0.96, 0.98], 0.75, 1.35);
        addInsulatedLead([
          [p2x, p2y, -halfT - 0.22 + zTr],
          [p2x + 1.5, p2y + 0.6, -halfT - 0.78 + zTr],
          [14.5, p2y + 2.5, -halfT - 0.95 + zTr],
          [23.5, p2y + 6.3, -halfT - 1.40 + zTr],
        ], [0.11, 0.13, 0.17], 0.75, 1.35);
      }
      registerHit((p1x + p2x) / 2, p1y, -halfT - 0.5, 3.6, part, 'comp');
    },
  });

  // =========================================================================
  // 10. TWIN CR2032 COIN-CELL HOLDER PACK + KAPTON SHIELD (OR USB BENCH PACK)
  // =========================================================================
  C.register('battery-cr2032-pack', {
    category: 'power',
    label: 'Twin 23 mm CR2032 Series Pack',
    render2D(ctx, part) {
      const { gPower, board, metrics, viewMode, isBack, isXray, stepId, el, holePos2D, bindPartEvents, state } = ctx;
      if (!isBack && !isXray) return;
      const gP = gPower;
      const gHit = el('g', { class: 'svg-interactive' }, gP);
      const pxMm = metrics.pxPerMm;
      const isUsb = state.pluginState.powerSource === 'usb_lipo';

      // Split Kapton Tape zones (Step 19+)
      if (stepId >= 19) {
        const kTopY = metrics.y + metrics.marginY - 12;
        const kBotY = holePos2D(board, 7.5, 12.6, viewMode).y;
        const pL = holePos2D(board, 13.5, 14, viewMode);
        const pR = holePos2D(board, 2.5, 14, viewMode);
        const xBotMin = Math.min(pL.x, pR.x);
        const xBotW = Math.abs(pR.x - pL.x);
        el('rect', {
          x: metrics.x + 22, y: kTopY, width: metrics.w - 44, height: 220, rx: 8,
          fill: '#f59e0b', 'fill-opacity': isBack ? 0.14 : 0.08,
          stroke: '#f59e0b', 'stroke-opacity': 0.52, 'stroke-width': 1.3, 'stroke-dasharray': '5 3',
        }, gP);
        el('rect', {
          x: xBotMin, y: kBotY, width: xBotW, height: 214, rx: 8,
          fill: '#f59e0b', 'fill-opacity': isBack ? 0.14 : 0.08,
          stroke: '#f59e0b', 'stroke-opacity': 0.52, 'stroke-width': 1.3, 'stroke-dasharray': '5 3',
        }, gP);
      }

      if (stepId < 20) return;

      if (isUsb) {
        const pC = holePos2D(board, 7.5, 16.5, viewMode);
        el('rect', {
          x: pC.x - 115, y: pC.y - 78, width: 230, height: 156, rx: 12,
          fill: '#0f172a', 'fill-opacity': isBack ? 0.65 : 0.25,
          stroke: '#34d399', 'stroke-width': 2,
        }, gHit);
        const t1 = el('text', { x: pC.x, y: pC.y - 6, 'text-anchor': 'middle', fill: '#a7f3d0', 'font-family': 'JetBrains Mono, monospace', 'font-size': 10, 'font-weight': 700 }, gHit);
        t1.textContent = '5V USB BENCH SUPPLY';
        const t2 = el('text', { x: pC.x, y: pC.y + 12, 'text-anchor': 'middle', fill: '#cbd5e1', 'font-family': 'JetBrains Mono, monospace', 'font-size': 8.2 }, gHit);
        t2.textContent = '(Or 3.7V LiPo bypassing 1N4007)';
      } else {
        const holders = [
          { row: 3.41, tabSide: isBack ? 1 : -1, title: 'TOP CR2032 HOLDER #1 (3.0V)', sub: '23 mm OD × 8 mm · ~0.5 mm to Top Edge' },
          { row: 17.59, tabSide: isBack ? -1 : 1, title: 'BOT CR2032 HOLDER #2 (3.0V)', sub: '23 mm OD × 8 mm · ~0.5 mm to Bot Edge' },
        ];
        const pH1 = holePos2D(board, 7.5, holders[0].row, viewMode);
        const pH2 = holePos2D(board, 7.5, holders[1].row, viewMode);
        const rHolder = 11.5 * pxMm;

        const serSide = isBack ? 1 : -1;
        el('path', {
          d: `M ${pH1.x + serSide * (rHolder + 20)} ${pH1.y} C ${pH1.x + serSide * (rHolder + 36)} ${pH1.y + 120}, ${pH2.x + serSide * (rHolder + 36)} ${pH2.y - 120}, ${pH2.x + serSide * (rHolder + 4)} ${pH2.y}`,
          fill: 'none', stroke: '#22c55e', 'stroke-width': 3.0, 'stroke-dasharray': '5 3',
        }, gP);

        holders.forEach((h, hi) => {
          const pC = holePos2D(board, 7.5, h.row, viewMode);
          const lblY = hi === 0 ? (pC.y + 42) : (pC.y - 42);
          const tabX = h.tabSide > 0 ? (pC.x + rHolder - 6) : (pC.x - rHolder - 22);
          el('rect', { x: tabX, y: pC.y - 28, width: 28, height: 56, rx: 5, fill: '#0f172a', 'fill-opacity': isBack ? 0.62 : 0.24, stroke: '#64748b', 'stroke-width': 1.6 }, gP);
          const tabPlus = el('text', { x: tabX + 14, y: pC.y + 4, 'text-anchor': 'middle', fill: '#fca5a5', 'font-family': 'JetBrains Mono, monospace', 'font-size': 11, 'font-weight': 800 }, gP);
          tabPlus.textContent = '+';

          el('circle', { cx: pC.x, cy: pC.y, r: rHolder, fill: '#0f172a', 'fill-opacity': isBack ? 0.44 : 0.18, stroke: '#64748b', 'stroke-width': 2, 'stroke-dasharray': isXray ? '5 4' : '' }, gP);
          el('circle', { cx: pC.x, cy: pC.y, r: 10.0 * pxMm, fill: 'url(#coinCellGrad)', 'fill-opacity': isBack ? 0.26 : 0.12, stroke: '#cbd5e1', 'stroke-width': 1.4 }, gP);
          el('circle', { cx: pC.x, cy: pC.y, r: rHolder, fill: 'none', stroke: 'transparent', 'stroke-width': 10, 'pointer-events': 'stroke' }, gHit);
          el('rect', { x: pC.x - 104, y: lblY - 16, width: 208, height: 32, rx: 7, fill: '#020617', 'fill-opacity': isBack ? 0.72 : 0.34, stroke: '#475569', 'stroke-opacity': 0.55, 'stroke-width': 0.8 }, gHit);
          const t1 = el('text', { x: pC.x, y: lblY - 3, 'text-anchor': 'middle', fill: '#f8fafc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 9.0, 'font-weight': 700 }, gHit);
          t1.textContent = h.title;
          const t2 = el('text', { x: pC.x, y: lblY + 10, 'text-anchor': 'middle', fill: '#cbd5e1', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.3 }, gHit);
          t2.textContent = h.sub;
        });

        const pBPos = holePos2D(board, 7, 20, viewMode);
        const pBNeg = holePos2D(board, 10, 20, viewMode);
        const leftSide = isBack ? -1 : 1;
        el('path', {
          d: `M ${pH2.x + leftSide * (rHolder + 18)} ${pH2.y} C ${pH2.x + leftSide * (rHolder + 16)} ${pBPos.y + 4}, ${pBPos.x + leftSide * 40} ${pBPos.y}, ${pBPos.x} ${pBPos.y}`,
          fill: 'none', stroke: '#f8fafc', 'stroke-width': 3.0, 'stroke-linecap': 'round',
        }, gP);
        el('path', {
          d: `M ${pH1.x + leftSide * (rHolder + 2)} ${pH1.y} C ${pH1.x + leftSide * (rHolder + 14)} ${pH1.y + 180}, ${pBNeg.x + leftSide * 46} ${pBNeg.y - 100}, ${pBNeg.x} ${pBNeg.y}`,
          fill: 'none', stroke: '#94a3b8', 'stroke-width': 4.2, 'stroke-linecap': 'round', 'stroke-opacity': 0.5,
        }, gP);
        el('path', {
          d: `M ${pH1.x + leftSide * (rHolder + 2)} ${pH1.y} C ${pH1.x + leftSide * (rHolder + 14)} ${pH1.y + 180}, ${pBNeg.x + leftSide * 46} ${pBNeg.y - 100}, ${pBNeg.x} ${pBNeg.y}`,
          fill: 'none', stroke: '#0f172a', 'stroke-width': 2.6, 'stroke-linecap': 'round',
        }, gP);
      }

      bindPartEvents(gHit, part);
    },

    render3D(ctx, part) {
      const {
        board, halfT, mmX, mmY, explodeOffset, stepId, toggles3d, state,
        addBox, addCylinder, addSphere, addInsulatedLead, registerHit, registerHudLabel, METAL_TIN,
      } = ctx;

      const zKapton = explodeOffset({ explodeLayer: 'backKapton', side: 'back' });
      const zHolders = explodeOffset(part);
      const showHolders = toggles3d.holders !== false && stepId >= (part.stepInstalled || 20);
      const showKapton = stepId >= (part.props?.kaptonStep || 19);

      if (showKapton) {
        const zKaptonTop = -halfT - 0.92 + zKapton;
        const zPlasticMid = -halfT - 1.14 + zKapton * 1.1;
        addBox(0, 16.8, zKaptonTop, 36.0, 20.0, 0.14, [0.94, 0.58, 0.06], { alpha: 0.42 });
        addBox(0.5, -15.75, zKaptonTop, 25.0, 19.5, 0.14, [0.94, 0.58, 0.06], { alpha: 0.42 });
        addBox(0, 17.4, zPlasticMid, 23.0, 18.5, 0.30, [0.22, 0.26, 0.34], { alpha: 0.85 });
        addBox(0.5, -16.2, zPlasticMid, 22.5, 17.5, 0.30, [0.22, 0.26, 0.34], { alpha: 0.85 });
      }

      if (!showHolders) return;

      const hz = -halfT - 1.59 + zHolders;
      const zTapeTop = hz + 0.30;
      const isUsb = state.pluginState.powerSource === 'usb_lipo';

      if (isUsb) {
        const ly = mmY(board, 16.5);
        addBox(0, ly, (zTapeTop + hz) / 2, 18.0, 12.0, 0.30, [0.85, 0.87, 0.90]);
        addBox(0, ly, hz - 2.2, 21.0, 14.5, 4.4, [0.18, 0.22, 0.30], { metal: 0.55 });
        addBox(0, ly + 6.5, hz - 2.2, 18.0, 2.0, 4.6, [0.90, 0.62, 0.08], { alpha: 0.72 });
        addInsulatedLead([
          [-2.0, ly - 7.0, hz - 2.2],
          [mmX(board, 7), mmY(board, 20), hz - 1.2],
          [mmX(board, 7), mmY(board, 20), -halfT - 0.22 + zHolders],
        ], [0.94, 0.96, 0.98], 0, 0.75);
        addInsulatedLead([
          [2.0, ly - 7.0, hz - 2.2],
          [mmX(board, 10), mmY(board, 20), hz - 1.2],
          [mmX(board, 10), mmY(board, 20), -halfT - 0.22 + zHolders],
        ], [0.11, 0.13, 0.17], 0, 0.75);
        registerHit(0, ly, hz - 2.2, 9.0, part, 'comp');
        return;
      }

      const rHold = 11.50;
      const rCell = 10.00;
      const yH1 = 18.0;
      const yH2 = -18.0;

      [yH1, yH2].forEach((cy, hi) => {
        addCylinder(0, cy, zTapeTop, 0, cy, hz, 8.8, 8.8, 24, [0.84, 0.86, 0.90]);
        addBox(0, cy, hz + 0.06, 20.0, 20.0, 0.07, [0.94, 0.58, 0.06], { alpha: 0.45 });
        addCylinder(0, cy, hz, 0, cy, hz - 1.40, rHold, rHold, 30, [0.09, 0.11, 0.15]);
        addCylinder(0, cy, hz - 1.40, 0, cy, hz - 7.60, rHold, rHold, 30, [0.10, 0.12, 0.16], { cap0: false, cap1: false });
        const tabDir = hi === 0 ? -1 : 1;
        addBox(tabDir * (rHold + 1.0), cy, hz - 4.0, 2.8, 6.2, 7.6, [0.09, 0.11, 0.15]);
        addCylinder(0, cy, hz - 2.60, 0, cy, hz - 5.80, rCell, rCell, 32, [0.80, 0.84, 0.90], { metal: 0.94 });
        addCylinder(0, cy, hz - 5.80, 0, cy, hz - 6.00, rCell, rCell - 0.45, 32, [0.86, 0.90, 0.95], { metal: 0.96 });

        const zPin = hz + 0.16;
        const zStemIn = hz - 0.50;
        const posStartX = tabDir * (rHold + 0.6);
        const posEndX = tabDir * (rHold + 2.8);
        const negStartX = -tabDir * (rHold - 2.6);
        const negEndX = -tabDir * (rHold + 1.1);
        addBox(posStartX, cy, (zStemIn + zPin) / 2, 0.36, 1.0, Math.abs(zPin - zStemIn), METAL_TIN, { metal: 0.92 });
        addBox(negStartX, cy, (zStemIn + zPin) / 2, 0.36, 1.0, Math.abs(zPin - zStemIn), METAL_TIN, { metal: 0.92 });
        addBox((posStartX + posEndX) / 2, cy, zPin, Math.abs(posEndX - posStartX), 1.0, 0.24, METAL_TIN, { metal: 0.92 });
        addBox((negStartX + negEndX) / 2, cy, zPin, Math.abs(negEndX - negStartX), 1.0, 0.24, METAL_TIN, { metal: 0.92 });
        addSphere(posEndX - tabDir * 0.45, cy, zPin + 0.06, 0.56, 0.56, 0.34, 5, 10, METAL_TIN, { metal: 0.95 });
        addSphere(negEndX + tabDir * 0.45, cy, zPin + 0.06, 0.56, 0.56, 0.34, 5, 10, METAL_TIN, { metal: 0.95 });

        registerHudLabel({
          x: 0, y: cy + 4.0, z: hz - 6.10, side: 'back', minScale: 4.5,
          text: '+ CR2032 3V', color: 'rgba(15, 23, 42, 0.78)',
        });
        registerHit(0, cy, hz - 4.0, 9.8, part, 'comp');
      });

      const zPin = hz + 0.20;
      const zFrontOfH2 = -halfT - 0.82 + zHolders;
      const posBlob = rHold + 2.35;
      const negBlob = rHold + 0.65;

      addInsulatedLead([
        [-posBlob, yH1, zPin],
        [-(rHold + 3.4), yH1 - 2.6, hz - 0.25],
        [-(rHold + 3.4), 0, hz - 0.25],
        [-(rHold + 2.8), yH2 + 2.6, zPin],
        [-negBlob, yH2, zPin],
      ], [0.12, 0.78, 0.34], 0.68, 0.68);

      addInsulatedLead([
        [posBlob, yH2, zPin],
        [rHold + 3.0, yH2 - 4.2, zFrontOfH2],
        [8.0, mmY(board, 20) - 0.4, zFrontOfH2],
        [mmX(board, 7) + 1.4, mmY(board, 20), -halfT - 0.52 + zHolders],
        [mmX(board, 7), mmY(board, 20), -halfT - 0.22 + zHolders],
      ], [0.94, 0.96, 0.98], 0.68, 0.75);

      addInsulatedLead([
        [negBlob, yH1, zPin],
        [12.55, yH1 - 2.4, zPin],
        [12.55, -10.5, zPin],
        [12.55, -14.2, zFrontOfH2],
        [10.2, mmY(board, 19.5), zFrontOfH2],
        [mmX(board, 10) + 1.4, mmY(board, 20), -halfT - 0.52 + zHolders],
        [mmX(board, 10), mmY(board, 20), -halfT - 0.22 + zHolders],
      ], [0.11, 0.13, 0.17], 0.68, 0.75);

      addBox(mmX(board, 7), mmY(board, 20), -halfT - 0.95 + zKapton, 3.0, 3.0, 0.08, [0.94, 0.58, 0.06], { alpha: 0.36 });
      addBox(mmX(board, 10), mmY(board, 20), -halfT - 0.95 + zKapton, 3.0, 3.0, 0.08, [0.94, 0.58, 0.06], { alpha: 0.36 });
    },
  });

  // =========================================================================
  // 11. CLEAR ACRYLIC BACK ARMOR + M2 STANDOFF HARDWARE
  // =========================================================================
  C.register('acrylic-armor', {
    category: 'mechanical',
    label: 'Clear Acrylic Back Armor + M2 Standoffs',
    render2D(ctx, part) {
      const { gPower, metrics, isBack, stepId, el } = ctx;
      if (!isBack || stepId < (part.stepInstalled || 21)) return;
      const m = metrics;
      const mLeftX = m.x + 27.5;
      const mRightX = m.x + m.w - 27.5;
      const mTopY = m.y + 27.5;
      const mBotY = m.y + m.h - 27.5;
      el('rect', {
        x: m.x - 2, y: m.y - 2, width: m.w + 4, height: m.h + 4, rx: 11,
        fill: '#bae6fd', 'fill-opacity': 0.08,
        stroke: '#38bdf8', 'stroke-opacity': 0.65, 'stroke-width': 2.0, 'stroke-dasharray': '8 4',
      }, gPower);
      [[mLeftX, mTopY], [mLeftX, mBotY], [mRightX, mBotY]].forEach(([sx, sy]) => {
        el('circle', { cx: sx, cy: sy, r: 12.5, fill: 'url(#silverMetal)', stroke: '#0284c7', 'stroke-width': 1.5 }, gPower);
        el('circle', { cx: sx, cy: sy, r: 5.5, fill: '#475569', stroke: '#e2e8f0', 'stroke-width': 0.9 }, gPower);
      });
      const aLbl = el('text', {
        x: m.x + m.w / 2, y: m.y + m.h - 6, 'text-anchor': 'middle',
        fill: '#7dd3fc', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.8, 'font-weight': 700,
      }, gPower);
      aLbl.textContent = part.props?.label2d || 'CLEAR 2 mm ACRYLIC · 3× M2×20 (OR THIN M2×16) + 9× NUTS (KEYRING FREE)';
    },

    render3D(ctx, part) {
      const { board, halfT, explodeOffset, stepId, toggles3d, addBox, addCylinder, addHexNutZ, METAL_STEEL } = ctx;
      if (toggles3d.armor === false || stepId < (part.stepInstalled || 21)) return;
      const props = part.props || {};
      const gap = props.gapMm || 10.40;
      const thick = props.thicknessMm || 2.00;
      const zEx = explodeOffset(part);
      const zPlateFront = -halfT - gap + zEx;
      const zPlateBack = zPlateFront - thick;
      const hw = board.widthMm / 2;
      const hh = board.heightMm / 2;
      const mx = props.mountXMm || 17.50;
      const my = props.mountYMm || 27.50;

      [[mx, my], [-mx, -my], [mx, -my]].forEach(([sx, sy]) => {
        addCylinder(sx, sy, halfT, sx, sy, halfT + 1.60, 1.90, 1.65, 16, METAL_STEEL, { metal: 0.94 });
        addBox(sx, sy, halfT + 1.63, 2.0, 0.38, 0.14, [0.16, 0.20, 0.26]);
        addBox(sx, sy, halfT + 1.63, 0.38, 2.0, 0.14, [0.16, 0.20, 0.26]);
        addCylinder(sx, sy, halfT, sx, sy, halfT - 16.0, 1.00, 1.00, 14, [0.74, 0.78, 0.84], { metal: 0.92 });
        addHexNutZ(sx, sy, -halfT - 1.60, -halfT, 4.00, 0, METAL_STEEL, { metal: 0.92 });
        addHexNutZ(sx, sy, zPlateFront, zPlateFront + 1.60, 4.00, 0, METAL_STEEL, { metal: 0.92 });
        addHexNutZ(sx, sy, zPlateBack - 1.60, zPlateBack, 4.00, 0, METAL_STEEL, { metal: 0.92 });
      });

      addBox(0, 0, (zPlateFront + zPlateBack) / 2, board.widthMm, board.heightMm, thick, [0.76, 0.89, 0.98], { alpha: 0.22, metal: 0.45 });
      const aEdge = [0.68, 0.88, 0.99];
      addBox(0, hh - 0.15, (zPlateFront + zPlateBack) / 2, board.widthMm, 0.30, thick, aEdge, { alpha: 0.52 });
      addBox(0, -hh + 0.15, (zPlateFront + zPlateBack) / 2, board.widthMm, 0.30, thick, aEdge, { alpha: 0.52 });
      addBox(hw - 0.15, 0, (zPlateFront + zPlateBack) / 2, 0.30, board.heightMm, thick, aEdge, { alpha: 0.52 });
      addBox(-hw + 0.15, 0, (zPlateFront + zPlateBack) / 2, 0.30, board.heightMm, thick, aEdge, { alpha: 0.52 });
    },
  });
})(window.HWLab);
