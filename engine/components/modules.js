(function (HWLab) {
  'use strict';

  const C = HWLab.Components;

  // =========================================================================
  // 1. MCU DEVKIT CARRIER BOARD (Official Espressif ESP32-S3-DevKitC-1, 2x22)
  // Exact 44-pin layout (22 pins/side, 22.86 mm / 9-pitch row spacing,
  // 25.40 x 62.74 mm PCB), J1/J3 silkscreen labels, WROOM-1 RF shield + PCB
  // antenna, BOOT/RST micro-buttons, dual bottom USB-C, and Forbidden Beacons!
  // =========================================================================
  C.register('devkit-carrier', {
    category: 'module',
    label: 'MCU DevKit Carrier Board (ESP32-S3-DevKitC-1)',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isFront, isBack, isXray, toggles3d, el, holePos2D, bindPartEvents } = ctx;
      const props = part.props || {};
      const cSpan = props.colsSpan || [3, 12];
      const rSpan = props.rowsSpan || [6, 27]; // Exact 22 pins: rSpan[0]..rSpan[1] inclusive!
      const pxMm = metrics.pxPerMm;
      const pTL = holePos2D(board, cSpan[0], rSpan[0], viewMode);
      const pBR = holePos2D(board, cSpan[1], rSpan[1], viewMode);
      const cx = (pTL.x + pBR.x) / 2;
      const cy = (pTL.y + pBR.y) / 2;
      const w = (props.widthMm || 25.40) * pxMm;
      const h = (props.heightMm || 62.74) * pxMm;
      const x0 = cx - w / 2;
      const y0 = cy - h / 2;
      const y1 = cy + h / 2;

      const isSameSide = (part.side === 'back' && (isBack || isXray)) || (part.side === 'front' && (isFront || isXray));
      if (!isSameSide) {
        // Show clean through-hole header solder pads on opposite side
        const gPins = el('g', { class: 'svg-interactive', opacity: 0.85 }, g);
        for (let r = rSpan[0]; r <= rSpan[1]; r++) {
          [cSpan[0], cSpan[1]].forEach((c) => {
            const pt = holePos2D(board, c, r, viewMode);
            el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.2, metrics.svgPitch * 0.16), fill: 'url(#solderGrad)', stroke: '#475569', 'stroke-width': 0.6 }, gPins);
          });
        }
        bindPartEvents(gPins, part);
        return;
      }

      const grp = el('g', {
        class: 'svg-interactive hw-part-group',
        'data-part-id': part.id,
        opacity: isXray ? 0.48 : 0.94,
        filter: isXray ? '' : 'url(#compShadow)',
      }, g);

      // Matte black DevKitC-1 carrier PCB (25.40 x 62.74 mm)
      el('rect', { x: x0, y: y0, width: w, height: h, rx: 5, fill: '#111827', stroke: '#475569', 'stroke-width': 1.5 }, grp);

      // WROOM-1 PCB meander antenna (flush at top edge) + brushed metal RF shield can
      const rfW = 18.0 * pxMm;
      const antH = 6.8 * pxMm;
      const rfH = 18.5 * pxMm;
      el('rect', { x: cx - rfW / 2, y: y0 + 1, width: rfW, height: antH, rx: 1.5, fill: '#0b0f17', stroke: '#eab308', 'stroke-width': 0.8, 'stroke-opacity': 0.65 }, grp);
      el('rect', { x: cx - rfW / 2, y: y0 + 1 + antH, width: rfW, height: rfH, rx: 2.5, fill: 'url(#silverMetal)', stroke: '#64748b', 'stroke-width': 1.1 }, grp);
      const rfTxt = el('text', {
        x: cx, y: y0 + 1 + antH + rfH / 2 + 2.5, 'text-anchor': 'middle',
        fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': Math.max(6.8, w * 0.082), 'font-weight': 800,
      }, grp);
      rfTxt.textContent = props.rfLabel || 'ESP32-S3';

      // BOOT & RST micro-switches near bottom
      const swY = y1 - 11.5 * pxMm;
      [-w * 0.19, w * 0.19].forEach((dx) => {
        el('rect', { x: cx + dx - 3.5, y: swY - 2.5, width: 7, height: 5, rx: 1, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 0.7 }, grp);
      });

      // Dual bottom USB-C receptacles (UART/COM + Native USB OTG)
      const usbW = 8.9 * pxMm;
      const usbH = 7.2 * pxMm;
      [-6.2 * pxMm, 6.2 * pxMm].forEach((dx) => {
        el('rect', { x: cx + dx - usbW / 2, y: y1 - usbH + 2, width: usbW, height: usbH, rx: 2, fill: 'url(#silverMetal)', stroke: '#334155', 'stroke-width': 1 }, grp);
      });

      // Exact 22 gold header pads per side (44 total) along cSpan[0] and cSpan[1]
      for (let r = rSpan[0]; r <= rSpan[1]; r++) {
        [cSpan[0], cSpan[1]].forEach((c) => {
          const pp = holePos2D(board, c, r, viewMode);
          el('circle', { cx: pp.x, cy: pp.y, r: Math.max(1.9, metrics.svgPitch * 0.15), fill: '#eab308', stroke: '#713f12', 'stroke-width': 0.55 }, grp);
        });
      }

      // Header orientation tags (J1 / J3) so builder immediately sees mirrored Back columns!
      const pJ1 = holePos2D(board, props.j1Col || cSpan[1], rSpan[0], viewMode);
      const pJ3 = holePos2D(board, props.j3Col || cSpan[0], rSpan[0], viewMode);
      [[pJ1, 'J1#1'], [pJ3, 'J3#1']].forEach(([pt, tag]) => {
        const t = el('text', {
          x: pt.x, y: pt.y - Math.max(7, metrics.svgPitch * 0.45), 'text-anchor': 'middle',
          fill: '#fde68a', 'font-family': 'JetBrains Mono, monospace', 'font-size': 6.4, 'font-weight': 800,
        }, grp);
        t.textContent = tag;
      });

      // Highlight wired pins + optional Forbidden Pin hazard markers
      const showForbidden = toggles3d.forbidden !== false;
      (part.pins || []).forEach((pin) => {
        const pp = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
        const isForbidden = Boolean(pin.forbidden);
        if (isForbidden && !showForbidden) return;
        el('circle', {
          cx: pp.x, cy: pp.y, r: isForbidden ? Math.max(4.4, metrics.svgPitch * 0.30) : Math.max(2.9, metrics.svgPitch * 0.21),
          fill: isForbidden ? '#ef4444' : '#38bdf8',
          'fill-opacity': isForbidden ? 0.42 : 0.24,
          stroke: isForbidden ? '#f87171' : '#e2e8f0',
          'stroke-width': isForbidden ? 1.6 : 0.9,
        }, grp);
      });

      const title = el('text', {
        x: cx, y: cy + h * 0.10, 'text-anchor': 'middle',
        fill: '#cbd5e1', 'font-family': 'JetBrains Mono, monospace', 'font-size': Math.max(6.4, w * 0.068), 'font-weight': 700,
      }, grp);
      title.textContent = props.boardLabel || 'DevKitC-1 N16R8';
      const sub = el('text', {
        x: cx, y: cy + h * 0.16, 'text-anchor': 'middle',
        fill: '#2dd4bf', 'font-family': 'JetBrains Mono, monospace', 'font-size': Math.max(5.6, w * 0.056), 'font-weight': 600,
      }, grp);
      sub.textContent = '44-Pin · 22.86 mm Pitch';

      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const {
        board, halfT, mmX, mmY, explodeOffset, toggles3d, addBox, addCylinder, addSphere,
        addSolderFillet, registerHit, registerHudLabel, METAL_GOLD, METAL_STEEL,
      } = ctx;
      const props = part.props || {};
      const cSpan = props.colsSpan || [3, 12];
      const rSpan = props.rowsSpan || [6, 27]; // Exact 22 pins per header (44 total)
      const dir = part.side === 'back' ? -1 : 1;
      const zEx = explodeOffset(part);
      const bz = dir * halfT + zEx;

      const xL = mmX(board, cSpan[0]);
      const xR = mmX(board, cSpan[1]);
      const yPin1 = mmY(board, rSpan[0]);  // Top pin #1 (+Y)
      const yPin22 = mmY(board, rSpan[1]); // Bottom pin #22 (-Y)
      const cx = (xL + xR) / 2;
      const cy = (yPin1 + yPin22) / 2;
      const w = props.widthMm || 25.40;
      const h = props.heightMm || 62.74;
      const yTopPcb = cy + h / 2;
      const yBotPcb = cy - h / 2;
      const headerStand = props.headerHeightMm || 4.8; // low-profile female header / standoff
      const zPcb = bz + dir * headerStand;

      // Exact 44 (2x22) Gold 2.54 mm Header Pins connecting carrier PCB into perfboard holes
      for (let r = rSpan[0]; r <= rSpan[1]; r++) {
        const py = mmY(board, r);
        [cSpan[0], cSpan[1]].forEach((c) => {
          const px = mmX(board, c);
          addCylinder(px, py, -dir * (halfT + 0.25), px, py, zPcb + dir * 1.4, 0.32, 0.32, 6, METAL_GOLD, { metal: 0.90 });
        });
      }
      // Black 22-pin low-profile plastic header strips (length = 22 * 2.54 = 55.88 mm)
      const stripLen = (rSpan[1] - rSpan[0] + 1) * (board.pitchMm || 2.54);
      [xL, xR].forEach((hx) => {
        addBox(hx, cy, bz + dir * (headerStand * 0.5), 2.54, stripLen, headerStand, [0.09, 0.11, 0.15]);
      });

      // Solder fillets on all active wired pins
      (part.pins || []).forEach((pin) => {
        if (pin.forbidden) return;
        const px = mmX(board, pin.coord[0]);
        const py = mmY(board, pin.coord[1]);
        addSolderFillet(px, py, -dir * halfT, -dir, 0.70, 0.56, null);
        addSolderFillet(px, py, dir * halfT, dir, 0.74, 0.64, pin.coord);
      });

      // Matte black DevKitC-1 PCB substrate (25.40 x 62.74 x 1.60 mm)
      addBox(cx, cy, zPcb + dir * 0.8, w, h, 1.6, [0.09, 0.11, 0.15]);
      // WROOM-1 PCB meander antenna (flush at top edge yTopPcb) + brushed metal RF shield can
      addBox(cx, yTopPcb - 3.5, zPcb + dir * 2.1, 18.0, 6.8, 0.9, [0.12, 0.14, 0.18]);
      addBox(cx, yTopPcb - 2.6, zPcb + dir * 2.65, 13.5, 0.8, 0.2, METAL_GOLD, { metal: 0.92 });
      addBox(cx, yTopPcb - 16.1, zPcb + dir * 3.1, 18.0, 18.5, 3.0, METAL_STEEL, { metal: 0.86 });
      // CP2102N UART bridge, AMS1117-3.3 LDO regulator, WS2812 onboard RGB LED
      addBox(cx - 4.2, cy - 12.0, zPcb + dir * 2.1, 5.0, 5.0, 1.0, [0.11, 0.13, 0.17]);
      addBox(cx + 4.4, cy - 5.0, zPcb + dir * 2.3, 6.5, 4.5, 1.5, [0.11, 0.13, 0.17]);
      addBox(cx + 1.0, cy - 11.5, zPcb + dir * 2.1, 3.5, 3.5, 1.0, [0.28, 0.85, 0.72], { em: 0.45 });
      // BOOT & RST tactile micro-switches
      [-4.8, 4.8].forEach((bx) => {
        addBox(cx + bx, yBotPcb + 11.2, zPcb + dir * 2.3, 3.8, 2.8, 1.5, METAL_STEEL, { metal: 0.85 });
        addCylinder(cx + bx, yBotPcb + 11.2, zPcb + dir * 2.9, cx + bx, yBotPcb + 11.2, zPcb + dir * 3.6, 0.85, 0.80, 10, [0.12, 0.14, 0.18]);
      });
      // Dual bottom USB-C receptacles (flush with bottom edge, protruding 0.6 mm)
      [-6.2, 6.2].forEach((ux) => {
        addBox(cx + ux, yBotPcb + 3.0, zPcb + dir * 3.2, 8.9, 7.2, 3.2, METAL_STEEL, { metal: 0.92 });
      });

      // Glowing RED Forbidden Pin hazard spheres (exact Espressif J1 #13/14 + J3 #11..#15)
      if (toggles3d.forbidden !== false) {
        (part.pins || []).forEach((pin) => {
          if (!pin.forbidden) return;
          const px = mmX(board, pin.coord[0]);
          const py = mmY(board, pin.coord[1]);
          addSphere(px, py, zPcb + dir * 2.4, 1.15, 1.15, 1.15, 8, 12, [0.98, 0.18, 0.26], { em: 0.88 });
        });
      }

      registerHudLabel({
        x: cx, y: yTopPcb - 16.1, z: zPcb + dir * 5.0, side: part.side, minScale: 2.2,
        text: props.rfLabel || 'ESP32-S3 WROOM-1', subText: 'N16R8 · J1(C12) / J3(C03)',
        color: 'rgba(226, 232, 240, 0.92)',
      });
      registerHit(cx, cy, zPcb + dir * 2.8, Math.max(12, w * 0.55), part, 'comp');
    },
  });

  // =========================================================================
  // 2. 2.4" ST7789 SPI TFT DISPLAY MODULE (Front Side + Zero-Gap 8-Pin Header)
  // Header pins (GND..BLK) pass directly THROUGH the top edge of the red PCB!
  // =========================================================================
  C.register('tft-module', {
    category: 'display',
    label: '2.4" ST7789 SPI TFT Display (320×240)',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isFront, isBack, isXray, el, holePos2D, bindPartEvents } = ctx;
      const props = part.props || {};
      const pins = part.pins || [];
      if (!pins.length) return;

      if (isBack) {
        // Show 8-pin header joints on Back view
        const gPins = el('g', { class: 'svg-interactive', opacity: 0.90 }, g);
        pins.forEach((pin) => {
          const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
          el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.6, metrics.svgPitch * 0.18), fill: 'url(#solderGrad)', stroke: '#ef4444', 'stroke-width': 0.8 }, gPins);
        });
        bindPartEvents(gPins, part);
        return;
      }

      const pxMm = metrics.pxPerMm;
      const pcbW = (props.pcbWidthMm || 65.0) * pxMm;
      const pcbH = (props.pcbHeightMm || 46.8) * pxMm;
      const actW = (props.activeWidthMm || 48.96) * pxMm;
      const actH = (props.activeHeightMm || 36.72) * pxMm;

      const centerCoord = props.centerCoord || [16, 11.5];
      const pC = holePos2D(board, centerCoord[0], centerCoord[1], viewMode);
      // Offset active TFT glass slightly downward (+1.8 mm) to leave clean silkscreen strip for top 8-pin header
      const glassCy = pC.y + 1.8 * pxMm;
      const grp = el('g', {
        class: 'svg-interactive hw-part-group',
        'data-part-id': part.id,
        opacity: isXray ? 0.50 : 0.96,
        filter: isXray ? '' : 'url(#compShadow)',
      }, g);

      // Red ST7789 carrier PCB
      el('rect', { x: pC.x - pcbW / 2, y: pC.y - pcbH / 2, width: pcbW, height: pcbH, rx: 5, fill: '#991b1b', stroke: '#f87171', 'stroke-width': 1.5 }, grp);
      // Brushed metal LCD bezel + dark active TFT glass (BMO mint-teal face tint!)
      el('rect', { x: pC.x - (actW + 12) / 2, y: glassCy - (actH + 8) / 2, width: actW + 12, height: actH + 8, rx: 4, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.0 }, grp);
      el('rect', { x: pC.x - actW / 2, y: glassCy - actH / 2, width: actW, height: actH, rx: 3, fill: '#0f2f2b', stroke: '#5eead4', 'stroke-width': 1.2 }, grp);

      // Cute BMO face preview on the 2.4" TFT screen
      const eyeY = glassCy - actH * 0.14;
      el('circle', { cx: pC.x - actW * 0.18, cy: eyeY, r: Math.max(2.5, actW * 0.025), fill: '#99f6e4' }, grp);
      el('circle', { cx: pC.x + actW * 0.18, cy: eyeY, r: Math.max(2.5, actW * 0.025), fill: '#99f6e4' }, grp);
      el('path', {
        d: `M ${pC.x - actW * 0.12} ${glassCy + actH * 0.06} Q ${pC.x} ${glassCy + actH * 0.22} ${pC.x + actW * 0.12} ${glassCy + actH * 0.06}`,
        fill: 'none', stroke: '#99f6e4', 'stroke-width': 2.2, 'stroke-linecap': 'round',
      }, grp);

      const lbl = el('text', {
        x: pC.x, y: glassCy + actH * 0.40, 'text-anchor': 'middle',
        fill: '#5eead4', 'font-family': 'JetBrains Mono, monospace', 'font-size': Math.max(6.8, actW * 0.044), 'font-weight': 700,
      }, grp);
      lbl.textContent = props.screenLabel || '2.4" ST7789 · 320×240 · 40/80 MHz';

      // Soldered 8-pin header strip INSIDE the top edge of the red carrier PCB
      pins.forEach((pin) => {
        const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
        el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.4, metrics.svgPitch * 0.18), fill: '#eab308', stroke: '#020617', 'stroke-width': 0.85 }, grp);
      });

      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, explodeOffset, addBox, addCylinder, addSolderFillet, registerHit, registerHudLabel, METAL_GOLD, METAL_STEEL } = ctx;
      const props = part.props || {};
      const pins = part.pins || [];
      const zEx = explodeOffset(part);
      const bz = halfT + zEx;
      const cCoord = props.centerCoord || [16, 11.5];
      const cx = mmX(board, cCoord[0]);
      const cy = mmY(board, cCoord[1]);
      const pcbW = props.pcbWidthMm || 65.0;
      const pcbH = props.pcbHeightMm || 46.8;
      const actW = props.activeWidthMm || 48.96;
      const actH = props.activeHeightMm || 36.72;
      const standZ = bz + 2.8;
      const glassCy = cy - 1.8; // Offset active screen slightly downward (-Y) below the top 8-pin header!

      // 8-pin gold header passing cleanly THROUGH the perfboard AND into the red carrier PCB (ZERO air gap!)
      pins.forEach((pin) => {
        const px = mmX(board, pin.coord[0]);
        const py = mmY(board, pin.coord[1]);
        addCylinder(px, py, -halfT - 0.25, px, py, standZ + 1.85, 0.32, 0.32, 8, METAL_GOLD, { metal: 0.90 });
        addSolderFillet(px, py, -halfT, -1, 0.74, 0.66, pin.coord);
        // Top-side solder dome on the red TFT carrier PCB
        addCylinder(px, py, standZ + 1.55, px, py, standZ + 2.05, 0.68, 0.34, 8, METAL_STEEL, { metal: 0.92 });
      });
      if (pins.length >= 2) {
        const xs = pins.map((p) => mmX(board, p.coord[0]));
        const py0 = mmY(board, pins[0].coord[1]);
        const xMin = Math.min(...xs), xMax = Math.max(...xs);
        addBox((xMin + xMax) / 2, py0, bz + 1.4, (xMax - xMin) + 2.54, 2.54, 2.8, [0.09, 0.11, 0.15]);
      }

      // Red carrier PCB + steel LCD cage + glossy TFT active screen + orange FPC ribbon
      addBox(cx, cy, standZ + 0.8, pcbW, pcbH, 1.6, [0.68, 0.11, 0.14]);
      addBox(cx, glassCy, standZ + 2.5, actW + 7.5, actH + 4.5, 1.8, METAL_STEEL, { metal: 0.82 });
      addBox(cx, glassCy, standZ + 3.55, actW + 4.2, actH + 2.4, 0.35, [0.04, 0.06, 0.09]);
      addBox(cx, glassCy, standZ + 3.78, actW, actH, 0.14, [0.09, 0.30, 0.27], { em: 0.25 });
      addBox(cx, cy - pcbH / 2 + 2.4, standZ + 1.9, 24.0, 3.8, 0.35, [0.80, 0.44, 0.08]);

      registerHudLabel({
        x: cx, y: glassCy, z: standZ + 4.6, side: 'front', minScale: 1.8,
        text: '2.4" ST7789 SPI TFT', subText: '320×240 · 8-Pin (incl. BLK)',
        color: 'rgba(153, 246, 228, 0.95)',
      });
      registerHit(cx, cy, standZ + 2.5, Math.max(16, pcbW * 0.35), part, 'comp');
    },
  });

  // =========================================================================
  // 3. 6-PIN SPI MICROSD BREAKOUT MODULE (Header seated cleanly inside PCB)
  // =========================================================================
  C.register('microsd-breakout', {
    category: 'module',
    label: '6-Pin SPI MicroSD Breakout Module',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isFront, isBack, isXray, el, holePos2D, bindPartEvents } = ctx;
      const props = part.props || {};
      const cSpan = props.colsSpan || [18, 27];
      const rSpan = props.rowsSpan || [6, 20];
      const pxMm = metrics.pxPerMm;
      const isSameSide = (part.side === 'back' && (isBack || isXray)) || (part.side === 'front' && (isFront || isXray));
      if (!isSameSide) {
        const gPins = el('g', { class: 'svg-interactive', opacity: 0.85 }, g);
        (part.pins || []).forEach((pin) => {
          const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
          el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.6, metrics.svgPitch * 0.18), fill: 'url(#solderGrad)', stroke: '#38bdf8', 'stroke-width': 0.8 }, gPins);
        });
        bindPartEvents(gPins, part);
        return;
      }

      const pTL = holePos2D(board, cSpan[0], rSpan[0], viewMode);
      const pBR = holePos2D(board, cSpan[1], rSpan[1], viewMode);
      const cx = (pTL.x + pBR.x) / 2;
      const cy = (pTL.y + pBR.y) / 2;
      const w = (props.widthMm || 24.0) * pxMm;
      const h = (props.heightMm || 38.0) * pxMm;
      const x0 = cx - w / 2;
      const y0 = cy - h / 2;

      const grp = el('g', { class: 'svg-interactive hw-part-group', 'data-part-id': part.id, opacity: isXray ? 0.50 : 0.94, filter: isXray ? '' : 'url(#compShadow)' }, g);
      el('rect', { x: x0, y: y0, width: w, height: h, rx: 5, fill: '#1e3a8a', stroke: '#60a5fa', 'stroke-width': 1.5 }, grp);
      // Brushed metal MicroSD spring cage
      el('rect', { x: cx - w * 0.34, y: cy - h * 0.22, width: w * 0.68, height: h * 0.44, rx: 3, fill: 'url(#silverMetal)', stroke: '#475569', 'stroke-width': 1.1 }, grp);
      const t = el('text', {
        x: cx, y: cy + 3, 'text-anchor': 'middle',
        fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': Math.max(6.4, w * 0.09), 'font-weight': 800,
      }, grp);
      t.textContent = 'MicroSD';

      (part.pins || []).forEach((pin) => {
        const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
        el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.4, metrics.svgPitch * 0.18), fill: '#eab308', stroke: '#020617', 'stroke-width': 0.8 }, grp);
      });
      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, explodeOffset, addBox, addCylinder, addSolderFillet, registerHit, registerHudLabel, METAL_GOLD, METAL_STEEL } = ctx;
      const props = part.props || {};
      const cSpan = props.colsSpan || [18, 27];
      const rSpan = props.rowsSpan || [6, 20];
      const dir = part.side === 'back' ? -1 : 1;
      const bz = dir * halfT + explodeOffset(part);
      const xL = mmX(board, cSpan[0]), xR = mmX(board, cSpan[1]);
      const yT = mmY(board, rSpan[0]), yB = mmY(board, rSpan[1]);
      // Offset PCB slightly left so header column cSpan[0] sits ~1.72 mm cleanly inside left PCB edge!
      const w = props.widthMm || 24.0;
      const h = props.heightMm || 38.0;
      const cx = (xL + xR) / 2 - 1.15;
      const cy = (yT + yB) / 2;
      const zPcb = bz + dir * 2.5;
      const pins = part.pins || [];

      pins.forEach((pin) => {
        const px = mmX(board, pin.coord[0]);
        const py = mmY(board, pin.coord[1]);
        addCylinder(px, py, -dir * (halfT + 0.25), px, py, zPcb + dir * 1.65, 0.32, 0.32, 6, METAL_GOLD, { metal: 0.90 });
        addSolderFillet(px, py, -dir * halfT, -dir, 0.68, 0.54, null);
        addSolderFillet(px, py, dir * halfT, dir, 0.74, 0.64, pin.coord);
      });
      if (pins.length >= 2) {
        const ys = pins.map((p) => mmY(board, p.coord[1]));
        const px0 = mmX(board, pins[0].coord[0]);
        const yMin = Math.min(...ys), yMax = Math.max(...ys);
        addBox(px0, (yMin + yMax) / 2, bz + dir * 1.25, 2.54, (yMax - yMin) + 2.54, 2.5, [0.09, 0.11, 0.15]);
      }

      addBox(cx, cy, zPcb + dir * 0.8, w, h, 1.6, [0.11, 0.28, 0.58]);
      // MicroSD stainless spring socket + inserted card lip facing right outer edge (+X)
      addBox(cx + 2.2, cy, zPcb + dir * 2.5, 14.5, 15.0, 2.2, METAL_STEEL, { metal: 0.88 });
      addBox(cx + 9.8, cy, zPcb + dir * 2.5, 3.2, 11.2, 1.1, [0.10, 0.12, 0.15]);

      registerHudLabel({
        x: cx, y: cy, z: zPcb + dir * 4.2, side: part.side, minScale: 2.2,
        text: 'MicroSD SPI', subText: 'Check MISO <= 3.35V!',
        color: 'rgba(147, 197, 253, 0.95)',
      });
      registerHit(cx, cy, zPcb + dir * 2.2, 12.0, part, 'comp');
    },
  });

  // =========================================================================
  // 4. 5V STEP-UP BOOST CONVERTER MODULE (Adafruit PowerBoost 1000 Basic #2030)
  // Real 5-pin soldered header (BAT, GND, 5V, EN, LBO) — zero mid-air float!
  // =========================================================================
  C.register('boost-module', {
    category: 'power',
    label: '5V Step-Up Boost Converter Module',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isFront, isBack, isXray, el, holePos2D, bindPartEvents } = ctx;
      const props = part.props || {};
      const cSpan = props.colsSpan || [18, 28];
      const rSpan = props.rowsSpan || [22, 29];
      const pxMm = metrics.pxPerMm;
      const isSameSide = (part.side === 'back' && (isBack || isXray)) || (part.side === 'front' && (isFront || isXray));
      if (!isSameSide) {
        const gPins = el('g', { class: 'svg-interactive', opacity: 0.82 }, g);
        (part.pins || []).forEach((pin) => {
          const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
          el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.4, metrics.svgPitch * 0.17), fill: 'url(#solderGrad)', stroke: '#34d399', 'stroke-width': 0.8 }, gPins);
        });
        bindPartEvents(gPins, part);
        return;
      }

      const pTL = holePos2D(board, cSpan[0], rSpan[0], viewMode);
      const pBR = holePos2D(board, cSpan[1], rSpan[1], viewMode);
      const cx = (pTL.x + pBR.x) / 2;
      const cy = (pTL.y + pBR.y) / 2;
      const w = (props.widthMm || 29.0) * pxMm;
      const h = (props.heightMm || 21.0) * pxMm;
      const x0 = cx - w / 2;
      const y0 = cy - h / 2;

      const grp = el('g', { class: 'svg-interactive hw-part-group', 'data-part-id': part.id, opacity: isXray ? 0.50 : 0.94, filter: isXray ? '' : 'url(#compShadow)' }, g);
      el('rect', { x: x0, y: y0, width: w, height: h, rx: 4, fill: '#065f46', stroke: '#34d399', 'stroke-width': 1.4 }, grp);
      // Power inductor + TPS61030 IC + 2-pin JST-PH battery header outline
      el('rect', { x: cx - w * 0.16, y: cy - h * 0.28, width: w * 0.24, height: h * 0.56, rx: 2, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 0.9 }, grp);
      el('rect', { x: x0 + w - 7 * pxMm, y: cy - 4 * pxMm, width: 6 * pxMm, height: 8 * pxMm, rx: 1.5, fill: '#f8fafc', stroke: '#475569', 'stroke-width': 0.8 }, grp);

      (part.pins || []).forEach((pin) => {
        const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
        el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.3, metrics.svgPitch * 0.17), fill: '#eab308', stroke: '#020617', 'stroke-width': 0.8 }, grp);
      });

      const t = el('text', {
        x: cx + w * 0.04, y: cy + h * 0.42, 'text-anchor': 'middle',
        fill: '#d1fae5', 'font-family': 'JetBrains Mono, monospace', 'font-size': Math.max(5.8, w * 0.068), 'font-weight': 700,
      }, grp);
      t.textContent = '5V BOOST (STAGE 2)';
      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, explodeOffset, addBox, addCylinder, addSolderFillet, registerHit, registerHudLabel, METAL_GOLD } = ctx;
      const props = part.props || {};
      const cSpan = props.colsSpan || [18, 28];
      const rSpan = props.rowsSpan || [22, 29];
      const dir = part.side === 'back' ? -1 : 1;
      const bz = dir * halfT + explodeOffset(part);
      const xL = mmX(board, cSpan[0]), xR = mmX(board, cSpan[1]);
      const yT = mmY(board, rSpan[0]), yB = mmY(board, rSpan[1]);
      const cx = (xL + xR) / 2, cy = (yT + yB) / 2;
      const w = props.widthMm || 29.0;
      const h = props.heightMm || 21.0;
      const zPcb = bz + dir * 2.5;
      const pins = part.pins || [];

      // Real 5-pin soldered header connecting PowerBoost PCB cleanly down into perfboard!
      pins.forEach((pin) => {
        const px = mmX(board, pin.coord[0]);
        const py = mmY(board, pin.coord[1]);
        addCylinder(px, py, -dir * (halfT + 0.25), px, py, zPcb + dir * 1.65, 0.32, 0.32, 6, METAL_GOLD, { metal: 0.90 });
        addSolderFillet(px, py, -dir * halfT, -dir, 0.66, 0.52, null);
        addSolderFillet(px, py, dir * halfT, dir, 0.72, 0.62, pin.coord);
      });
      if (pins.length >= 2) {
        const ys = pins.map((p) => mmY(board, p.coord[1]));
        const px0 = mmX(board, pins[0].coord[0]);
        const yMin = Math.min(...ys), yMax = Math.max(...ys);
        addBox(px0, (yMin + yMax) / 2, bz + dir * 1.25, 2.54, (yMax - yMin) + 2.54, 2.5, [0.09, 0.11, 0.15]);
      }

      // PowerBoost PCB + shielded 6.8uH inductor + TPS61030 IC + white 2-pin JST-PH jack
      addBox(cx, cy, zPcb + dir * 0.8, w, h, 1.6, [0.05, 0.38, 0.26]);
      addBox(cx - 2.2, cy, zPcb + dir * 3.1, 6.8, 6.8, 3.2, [0.18, 0.21, 0.25]);
      addBox(cx + 4.5, cy + 2.4, zPcb + dir * 2.1, 4.2, 4.2, 1.2, [0.08, 0.10, 0.13]);
      addBox(cx + w / 2 - 3.6, cy - 1.5, zPcb + dir * 3.8, 6.0, 7.6, 5.2, [0.92, 0.94, 0.96]);

      registerHudLabel({
        x: cx, y: cy, z: zPcb + dir * 6.6, side: part.side, minScale: 2.3,
        text: '5V Boost (Stage 2)', subText: 'PowerBoost 1000 / TPS61022',
        color: 'rgba(110, 231, 183, 0.95)',
      });
      registerHit(cx, cy, zPcb + dir * 2.6, 10.5, part, 'comp');
    },
  });

  // =========================================================================
  // 5. AA BATTERY HOLDER PACK (2xAA Safe Lower Bay OR 3xAA Collision Preview!)
  // Includes the mandatory 0.5 mm Kapton/fishpaper insulating barrier (ADR-0006)
  // over Back button joints and mathematically exact 3xAA DevKitC-1 clash box!
  // =========================================================================
  C.register('battery-aa-pack', {
    category: 'power',
    label: '2×AA / 3×AA NiMH Battery Pack',
    render2D(ctx, part) {
      const { gPower, board, metrics, viewMode, isBack, isXray, el, holePos2D, bindPartEvents } = ctx;
      if (!isBack && !isXray) return;
      const props = part.props || {};
      const cells = props.cellCount || 2;
      const hasCollision = Boolean(props.collisionWarning);
      const pxMm = metrics.pxPerMm;
      const wPx = (props.widthMm || 58.0) * pxMm;
      const hPx = (props.heightMm || (cells === 3 ? 48.0 : 32.0)) * pxMm;
      const cCoord = props.centerCoord || [16, 37.28];
      const pC = holePos2D(board, cCoord[0], cCoord[1], viewMode);

      const grp = el('g', { class: 'svg-interactive hw-part-group', 'data-part-id': part.id, opacity: isBack ? 0.82 : 0.34 }, gPower);
      // 0.5 mm Kapton/fishpaper insulation sheet footprint directly behind button pins
      el('rect', {
        x: pC.x - wPx / 2 - 4, y: pC.y - hPx / 2 - 4, width: wPx + 8, height: hPx + 8, rx: 8,
        fill: '#f59e0b', 'fill-opacity': isBack ? 0.10 : 0.05,
        stroke: '#f59e0b', 'stroke-opacity': 0.45, 'stroke-width': 1.1, 'stroke-dasharray': '4 3',
      }, grp);
      el('rect', {
        x: pC.x - wPx / 2, y: pC.y - hPx / 2, width: wPx, height: hPx, rx: 7,
        fill: hasCollision ? '#450a0a' : '#0f172a', 'fill-opacity': isBack ? 0.52 : 0.24,
        stroke: hasCollision ? '#ef4444' : '#fbbf24', 'stroke-width': 2.0, 'stroke-dasharray': hasCollision ? '6 3' : '5 3',
      }, grp);

      for (let i = 0; i < cells; i++) {
        const cellH = (hPx - 12) / cells;
        const cyCell = (pC.y - hPx / 2 + 6) + (i + 0.5) * cellH;
        el('rect', {
          x: pC.x - wPx * 0.43, y: cyCell - cellH * 0.40, width: wPx * 0.86, height: cellH * 0.80, rx: 5,
          fill: '#1e293b', 'fill-opacity': 0.55, stroke: '#94a3b8', 'stroke-width': 1.0,
        }, grp);
      }

      const t1 = el('text', {
        x: pC.x, y: pC.y - 2, 'text-anchor': 'middle',
        fill: hasCollision ? '#fca5a5' : '#fde68a', 'font-family': 'JetBrains Mono, monospace', 'font-size': 9.2, 'font-weight': 800,
      }, grp);
      t1.textContent = hasCollision ? '3×AA PACK — Z/Y COLLISION!' : '2×AA NiMH BAY (SAFE · +0.9 mm Z)';
      const t2 = el('text', {
        x: pC.x, y: pC.y + 11, 'text-anchor': 'middle',
        fill: hasCollision ? '#f87171' : '#cbd5e1', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.4,
      }, grp);
      t2.textContent = hasCollision
        ? 'Overlaps DevKitC-1 by ~2.6 mm Y / 12.6 mm Z in 3.20 cm shell'
        : '58.0×32.0×16.5 mm + 0.5 mm Insulator Sheet · Stage 2';

      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, explodeOffset, toggles3d, addBox, addCylinder, registerHit, registerHudLabel } = ctx;
      if (toggles3d.holders === false) return;
      const props = part.props || {};
      const cells = props.cellCount || 2;
      const hasCollision = Boolean(props.collisionWarning);
      const dir = part.side === 'back' ? -1 : 1;
      const zEx = explodeOffset(part);
      const bz = dir * (halfT + 2.2) + zEx;
      const cCoord = props.centerCoord || [16, 37.28];
      const cx = mmX(board, cCoord[0]);
      const cy = mmY(board, cCoord[1]);
      const w = props.widthMm || 58.0;
      const h = props.heightMm || (cells === 3 ? 48.0 : 32.0);
      const d = props.depthMm || 16.5;

      // Mandatory 0.5 mm Kapton / fishpaper insulating sheet between Back button pins and battery bay (ADR-0006 §3.5)
      const zIns = dir * (halfT + 1.65) + zEx * 0.72;
      addBox(cx, cy, zIns, w + 3.0, h + 2.0, 0.45, [0.88, 0.56, 0.08], { alpha: 0.44 });

      // Black ABS battery holder shell
      addBox(cx, cy, bz + dir * 0.9, w, h, 1.8, hasCollision ? [0.45, 0.08, 0.10] : [0.09, 0.11, 0.14], { alpha: hasCollision ? 0.72 : 1.0 });
      addBox(cx, cy + h / 2 - 0.8, bz + dir * (d / 2), w, 1.6, d, [0.10, 0.12, 0.16], { alpha: hasCollision ? 0.65 : 1.0 });
      addBox(cx, cy - h / 2 + 0.8, bz + dir * (d / 2), w, 1.6, d, [0.10, 0.12, 0.16], { alpha: hasCollision ? 0.65 : 1.0 });

      // Cylindrical AA NiMH cells (14.5 mm dia x 50.5 mm long)
      const cellR = 7.1;
      const stepY = (h - 4.0) / cells;
      for (let i = 0; i < cells; i++) {
        const yCell = (cy - (h - 4.0) / 2) + (i + 0.5) * stepY;
        const zCell = bz + dir * (1.8 + cellR);
        addCylinder(cx - 25.0, yCell, zCell, cx + 25.0, yCell, zCell, cellR, cellR, 18, hasCollision ? [0.85, 0.22, 0.22] : [0.16, 0.52, 0.45], { metal: 0.45, alpha: hasCollision ? 0.78 : 1.0 });
        addCylinder(cx + 25.0, yCell, zCell, cx + 26.2, yCell, zCell, 2.4, 2.4, 12, [0.82, 0.86, 0.90], { metal: 0.92 });
      }

      if (hasCollision) {
        // Highlight exact overlap clash volume against DevKitC-1 bottom (x=[-29..-8.9], y=[-13.6..-11.0])
        addBox(-19.0, cy + h / 2 - 1.35, bz + dir * 7.2, 20.4, 2.7, 13.5, [0.98, 0.16, 0.22], { alpha: 0.48, em: 0.50 });
      }

      registerHudLabel({
        x: cx, y: cy, z: bz + dir * (d + 1.2), side: part.side, minScale: 1.6,
        text: hasCollision ? '3×AA CLASH (+12.6 mm Z)' : '2×AA NiMH (STAGE 2 · SAFE)',
        color: hasCollision ? 'rgba(252, 165, 165, 0.96)' : 'rgba(253, 230, 138, 0.92)',
      });
      registerHit(cx, cy, bz + dir * (d / 2), 18.0, part, 'comp');
    },
  });
})(window.HWLab);
