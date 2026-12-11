(function (HWLab) {
  'use strict';

  const C = HWLab.Components;

  // =========================================================================
  // 1. MCU DEVKIT CARRIER BOARD (e.g. ESP32-S3-DevKitC-1-N16R8, 2x22 Headers)
  // Supports arbitrary colsSpan / rowsSpan, WROOM RF shield, dual USB-C ports,
  // and live Forbidden-Pin hazard markers (strapping / SPI Flash / Octal PSRAM)!
  // =========================================================================
  C.register('devkit-carrier', {
    category: 'module',
    label: 'MCU DevKit Carrier Board (ESP32-S3-DevKitC-1)',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isFront, isBack, isXray, toggles3d, el, holePos2D, bindPartEvents } = ctx;
      const props = part.props || {};
      const cSpan = props.colsSpan || [3, 13];
      const rSpan = props.rowsSpan || [4, 29];
      const pTL = holePos2D(board, cSpan[0], rSpan[0], viewMode);
      const pBR = holePos2D(board, cSpan[1], rSpan[1], viewMode);
      const x0 = Math.min(pTL.x, pBR.x) - metrics.svgPitch * 0.5;
      const x1 = Math.max(pTL.x, pBR.x) + metrics.svgPitch * 0.5;
      const y0 = Math.min(pTL.y, pBR.y) - metrics.svgPitch * 0.5;
      const y1 = Math.max(pTL.y, pBR.y) + metrics.svgPitch * 0.5;
      const w = x1 - x0;
      const h = y1 - y0;
      const cx = (x0 + x1) / 2;
      const cy = (y0 + y1) / 2;

      const isSameSide = (part.side === 'back' && (isBack || isXray)) || (part.side === 'front' && (isFront || isXray));
      if (!isSameSide) {
        // Show clean solder header strips on opposite side
        const gPins = el('g', { class: 'svg-interactive', opacity: 0.85 }, g);
        (part.pins || []).forEach((pin) => {
          const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
          el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.6, metrics.svgPitch * 0.18), fill: 'url(#solderGrad)', stroke: '#475569', 'stroke-width': 0.7 }, gPins);
        });
        bindPartEvents(gPins, part);
        return;
      }

      const grp = el('g', {
        class: 'svg-interactive hw-part-group',
        'data-part-id': part.id,
        opacity: isXray ? 0.50 : 0.96,
        filter: isXray ? '' : 'url(#compShadow)',
      }, g);

      // Matte black DevKitC-1 carrier PCB
      el('rect', { x: x0, y: y0, width: w, height: h, rx: 6, fill: '#111827', stroke: '#475569', 'stroke-width': 1.6 }, grp);
      // PCB meander antenna + brushed metal WROOM-1 RF shield can
      const rfW = w * 0.66;
      const rfH = h * 0.28;
      el('rect', { x: cx - rfW / 2, y: y0 + 8, width: rfW, height: h * 0.10, rx: 2, fill: '#0b0f17', stroke: '#eab308', 'stroke-width': 0.8, 'stroke-opacity': 0.65 }, grp);
      el('rect', { x: cx - rfW / 2, y: y0 + 8 + h * 0.10, width: rfW, height: rfH, rx: 3, fill: 'url(#silverMetal)', stroke: '#64748b', 'stroke-width': 1.1 }, grp);
      const rfTxt = el('text', {
        x: cx, y: y0 + 8 + h * 0.10 + rfH / 2 + 3, 'text-anchor': 'middle',
        fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': Math.max(7, w * 0.085), 'font-weight': 800,
      }, grp);
      rfTxt.textContent = props.rfLabel || 'ESP32-S3';

      // Dual bottom USB-C receptacles (UART + Native USB OTG)
      const usbW = w * 0.28;
      const usbH = Math.max(10, h * 0.085);
      [-w * 0.22, w * 0.22].forEach((dx) => {
        el('rect', { x: cx + dx - usbW / 2, y: y1 - usbH + 2, width: usbW, height: usbH, rx: 2.5, fill: 'url(#silverMetal)', stroke: '#334155', 'stroke-width': 1 }, grp);
      });

      // Active gold pin pads along left & right headers
      const colLeft = cSpan[0];
      const colRight = cSpan[1];
      for (let r = rSpan[0] + 1; r <= rSpan[1] - 1; r++) {
        [colLeft, colRight].forEach((c) => {
          const pp = holePos2D(board, c, r, viewMode);
          el('circle', { cx: pp.x, cy: pp.y, r: Math.max(2.0, metrics.svgPitch * 0.16), fill: '#eab308', stroke: '#713f12', 'stroke-width': 0.6 }, grp);
        });
      }

      // Highlight wired pins + optional Forbidden Pin hazard markers
      const showForbidden = toggles3d.forbidden !== false;
      (part.pins || []).forEach((pin) => {
        const pp = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
        const isForbidden = Boolean(pin.forbidden);
        if (isForbidden && !showForbidden) return;
        el('circle', {
          cx: pp.x, cy: pp.y, r: isForbidden ? Math.max(4.4, metrics.svgPitch * 0.30) : Math.max(3.0, metrics.svgPitch * 0.22),
          fill: isForbidden ? '#ef4444' : '#38bdf8',
          'fill-opacity': isForbidden ? 0.38 : 0.25,
          stroke: isForbidden ? '#f87171' : '#e2e8f0',
          'stroke-width': isForbidden ? 1.6 : 0.9,
        }, grp);
      });

      const title = el('text', {
        x: cx, y: cy + h * 0.18, 'text-anchor': 'middle',
        fill: '#94a3b8', 'font-family': 'JetBrains Mono, monospace', 'font-size': Math.max(6.8, w * 0.068), 'font-weight': 700,
      }, grp);
      title.textContent = props.boardLabel || 'DevKitC-1 N16R8';
      const sub = el('text', {
        x: cx, y: cy + h * 0.24, 'text-anchor': 'middle',
        fill: '#2dd4bf', 'font-family': 'JetBrains Mono, monospace', 'font-size': Math.max(5.8, w * 0.056), 'font-weight': 600,
      }, grp);
      sub.textContent = '16M QIO · 8M OPI PSRAM';

      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const {
        board, halfT, mmX, mmY, explodeOffset, toggles3d, addBox, addCylinder, addSphere,
        addSolderFillet, registerHit, registerHudLabel, METAL_GOLD, METAL_STEEL,
      } = ctx;
      const props = part.props || {};
      const cSpan = props.colsSpan || [3, 13];
      const rSpan = props.rowsSpan || [4, 29];
      const dir = part.side === 'back' ? -1 : 1;
      const zEx = explodeOffset(part);
      const bz = dir * halfT + zEx;

      const xL = mmX(board, cSpan[0]);
      const xR = mmX(board, cSpan[1]);
      const yT = mmY(board, rSpan[0]);
      const yB = mmY(board, rSpan[1]);
      const cx = (xL + xR) / 2;
      const cy = (yT + yB) / 2;
      const w = props.widthMm || Math.abs(xR - xL) + 2.54;
      const h = props.heightMm || Math.abs(yT - yB) + 2.54;
      const headerStand = props.headerHeightMm || 4.8; // low-profile socket / header standoff
      const zPcb = bz + dir * headerStand;

      // 44 Gold 2.54 mm Header Pins connecting carrier PCB down into perfboard holes
      for (let r = rSpan[0] + 1; r <= rSpan[1] - 1; r++) {
        const py = mmY(board, r);
        [cSpan[0], cSpan[1]].forEach((c) => {
          const px = mmX(board, c);
          addCylinder(px, py, -dir * (halfT + 0.25), px, py, zPcb, 0.32, 0.32, 6, METAL_GOLD, { metal: 0.90 });
        });
      }
      // Plastic pin header strips
      [xL, xR].forEach((hx) => {
        addBox(hx, cy, bz + dir * 1.4, 2.54, Math.abs(yT - yB) - 1.5, 2.5, [0.09, 0.11, 0.15]);
      });

      // Solder fillets on active wired pins
      (part.pins || []).forEach((pin) => {
        if (pin.forbidden) return;
        const px = mmX(board, pin.coord[0]);
        const py = mmY(board, pin.coord[1]);
        addSolderFillet(px, py, -dir * halfT, -dir, 0.70, 0.56, null);
        addSolderFillet(px, py, dir * halfT, dir, 0.74, 0.64, pin.coord);
      });

      // Matte dark DevKitC-1 PCB substrate
      addBox(cx, cy, zPcb + dir * 0.8, w, h, 1.6, [0.09, 0.11, 0.15]);
      // WROOM-1 RF shield can + PCB antenna
      addBox(cx, yT - 2.0, zPcb + dir * 2.2, 18.0, 6.0, 0.8, [0.12, 0.14, 0.18]);
      addBox(cx, yT - 1.5, zPcb + dir * 2.7, 14.0, 0.7, 0.2, METAL_GOLD, { metal: 0.92 });
      addBox(cx, yT - 14.5, zPcb + dir * 3.1, 18.0, 19.0, 3.0, METAL_STEEL, { metal: 0.86 });
      // CP2102N UART bridge, AMS1117 regulator, onboard RGB LED
      addBox(cx - 4.2, cy - 11.0, zPcb + dir * 2.1, 5.0, 5.0, 1.0, [0.11, 0.13, 0.17]);
      addBox(cx + 4.5, cy - 3.5, zPcb + dir * 2.3, 6.5, 4.5, 1.5, [0.11, 0.13, 0.17]);
      addBox(cx + 1.5, cy + 2.0, zPcb + dir * 2.1, 3.5, 3.5, 1.0, [0.28, 0.85, 0.72], { em: 0.45 });
      // Dual bottom USB-C metallic shells
      [-6.2, 6.2].forEach((ux) => {
        addBox(cx + ux, yB + 2.0, zPcb + dir * 3.2, 9.0, 7.4, 3.2, METAL_STEEL, { metal: 0.92 });
      });

      // Glowing RED Forbidden Pin hazard spheres (GPIO 0, 3, 26-37, 45, 46)
      if (toggles3d.forbidden !== false) {
        (part.pins || []).forEach((pin) => {
          if (!pin.forbidden) return;
          const px = mmX(board, pin.coord[0]);
          const py = mmY(board, pin.coord[1]);
          addSphere(px, py, zPcb + dir * 2.4, 1.15, 1.15, 1.15, 8, 12, [0.98, 0.18, 0.26], { em: 0.88 });
        });
      }

      registerHudLabel({
        x: cx, y: yT - 14.5, z: zPcb + dir * 5.0, side: part.side, minScale: 2.2,
        text: props.rfLabel || 'ESP32-S3 WROOM-1', subText: 'N16R8 (16M/8M)',
        color: 'rgba(226, 232, 240, 0.92)',
      });
      registerHit(cx, cy, zPcb + dir * 2.8, Math.max(12, w * 0.55), part, 'comp');
    },
  });

  // =========================================================================
  // 2. 2.4" ST7789 SPI TFT DISPLAY MODULE (Front Side + 8-Pin Header)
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
        const gPins = el('g', { class: 'svg-interactive', opacity: 0.88 }, g);
        pins.forEach((pin) => {
          const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
          el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.6, metrics.svgPitch * 0.18), fill: 'url(#solderGrad)', stroke: '#ef4444', 'stroke-width': 0.8 }, gPins);
        });
        bindPartEvents(gPins, part);
        return;
      }

      const pxMm = metrics.pxPerMm;
      const pcbW = (props.pcbWidthMm || 67.0) * pxMm;
      const pcbH = (props.pcbHeightMm || 43.0) * pxMm;
      const actW = (props.activeWidthMm || 49.0) * pxMm;
      const actH = (props.activeHeightMm || 36.7) * pxMm;

      const centerCoord = props.centerCoord || [16, 13.5];
      const pC = holePos2D(board, centerCoord[0], centerCoord[1], viewMode);
      const grp = el('g', {
        class: 'svg-interactive hw-part-group',
        'data-part-id': part.id,
        opacity: isXray ? 0.52 : 0.96,
        filter: isXray ? '' : 'url(#compShadow)',
      }, g);

      // Red ST7789 carrier PCB
      el('rect', { x: pC.x - pcbW / 2, y: pC.y - pcbH / 2, width: pcbW, height: pcbH, rx: 5, fill: '#991b1b', stroke: '#f87171', 'stroke-width': 1.5 }, grp);
      // Brushed metal LCD bezel + dark active TFT glass (BMO mint-teal face tint!)
      el('rect', { x: pC.x - (actW + 14) / 2, y: pC.y - (actH + 10) / 2, width: actW + 14, height: actH + 10, rx: 4, fill: '#cbd5e1', stroke: '#475569', 'stroke-width': 1.0 }, grp);
      el('rect', { x: pC.x - actW / 2, y: pC.y - actH / 2, width: actW, height: actH, rx: 3, fill: '#0f2f2b', stroke: '#5eead4', 'stroke-width': 1.2 }, grp);

      // Cute BMO face preview on the 2.4" TFT screen!
      const eyeY = pC.y - actH * 0.14;
      el('circle', { cx: pC.x - actW * 0.18, cy: eyeY, r: Math.max(2.5, actW * 0.025), fill: '#99f6e4' }, grp);
      el('circle', { cx: pC.x + actW * 0.18, cy: eyeY, r: Math.max(2.5, actW * 0.025), fill: '#99f6e4' }, grp);
      el('path', {
        d: `M ${pC.x - actW * 0.12} ${pC.y + actH * 0.06} Q ${pC.x} ${pC.y + actH * 0.22} ${pC.x + actW * 0.12} ${pC.y + actH * 0.06}`,
        fill: 'none', stroke: '#99f6e4', 'stroke-width': 2.2, 'stroke-linecap': 'round',
      }, grp);

      const lbl = el('text', {
        x: pC.x, y: pC.y + actH * 0.40, 'text-anchor': 'middle',
        fill: '#5eead4', 'font-family': 'JetBrains Mono, monospace', 'font-size': Math.max(7, actW * 0.045), 'font-weight': 700,
      }, grp);
      lbl.textContent = props.screenLabel || '2.4" ST7789 · 320×240 · 80 MHz FSPI';

      // Soldered header pins at top strip
      pins.forEach((pin) => {
        const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
        el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.6, metrics.svgPitch * 0.20), fill: '#eab308', stroke: '#020617', 'stroke-width': 0.9 }, grp);
      });

      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, explodeOffset, addBox, addCylinder, addSolderFillet, registerHit, registerHudLabel, METAL_GOLD, METAL_STEEL } = ctx;
      const props = part.props || {};
      const pins = part.pins || [];
      const zEx = explodeOffset(part);
      const bz = halfT + zEx;
      const cCoord = props.centerCoord || [16, 13.5];
      const cx = mmX(board, cCoord[0]);
      const cy = mmY(board, cCoord[1]);
      const pcbW = props.pcbWidthMm || 67.0;
      const pcbH = props.pcbHeightMm || 43.0;
      const actW = props.activeWidthMm || 49.0;
      const actH = props.activeHeightMm || 36.7;
      const standZ = bz + 3.2;

      // Header pins into perfboard
      pins.forEach((pin) => {
        const px = mmX(board, pin.coord[0]);
        const py = mmY(board, pin.coord[1]);
        addCylinder(px, py, -halfT - 0.25, px, py, standZ, 0.32, 0.32, 8, METAL_GOLD, { metal: 0.90 });
        addSolderFillet(px, py, -halfT, -1, 0.74, 0.66, pin.coord);
      });
      if (pins.length >= 2) {
        const px0 = mmX(board, pins[0].coord[0]), px1 = mmX(board, pins[pins.length - 1].coord[0]);
        const py0 = mmY(board, pins[0].coord[1]);
        addBox((px0 + px1) / 2, py0, bz + 1.4, Math.abs(px1 - px0) + 2.54, 2.54, 2.4, [0.09, 0.11, 0.15]);
      }

      // Red carrier PCB + steel LCD cage + glossy TFT active screen + orange FPC
      addBox(cx, cy, standZ + 0.8, pcbW, pcbH, 1.6, [0.68, 0.11, 0.14]);
      addBox(cx, cy, standZ + 2.6, actW + 9.0, actH + 5.0, 2.0, METAL_STEEL, { metal: 0.82 });
      addBox(cx, cy, standZ + 3.7, actW + 5.0, actH + 3.0, 0.4, [0.04, 0.06, 0.09]);
      addBox(cx, cy, standZ + 3.95, actW, actH, 0.15, [0.09, 0.30, 0.27], { em: 0.25 });
      addBox(cx, cy + pcbH / 2 - 4.0, standZ + 2.0, 24.0, 5.5, 0.4, [0.80, 0.44, 0.08]);

      registerHudLabel({
        x: cx, y: cy, z: standZ + 4.8, side: 'front', minScale: 1.8,
        text: '2.4" ST7789 SPI TFT', subText: '320×240 · 3.3V',
        color: 'rgba(153, 246, 228, 0.95)',
      });
      registerHit(cx, cy, standZ + 2.5, Math.max(16, pcbW * 0.35), part, 'comp');
    },
  });

  // =========================================================================
  // 3. 6-PIN SPI MICROSD BREAKOUT MODULE
  // =========================================================================
  C.register('microsd-breakout', {
    category: 'module',
    label: '6-Pin SPI MicroSD Breakout Module',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isFront, isBack, isXray, el, holePos2D, bindPartEvents } = ctx;
      const props = part.props || {};
      const cSpan = props.colsSpan || [16, 25];
      const rSpan = props.rowsSpan || [5, 21];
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
      const x0 = Math.min(pTL.x, pBR.x) - metrics.svgPitch * 0.4;
      const x1 = Math.max(pTL.x, pBR.x) + metrics.svgPitch * 0.4;
      const y0 = Math.min(pTL.y, pBR.y) - metrics.svgPitch * 0.4;
      const y1 = Math.max(pTL.y, pBR.y) + metrics.svgPitch * 0.4;
      const w = x1 - x0;
      const h = y1 - y0;
      const cx = (x0 + x1) / 2;
      const cy = (y0 + y1) / 2;

      const grp = el('g', { class: 'svg-interactive hw-part-group', 'data-part-id': part.id, opacity: isXray ? 0.50 : 0.96, filter: isXray ? '' : 'url(#compShadow)' }, g);
      el('rect', { x: x0, y: y0, width: w, height: h, rx: 5, fill: '#1e3a8a', stroke: '#60a5fa', 'stroke-width': 1.5 }, grp);
      // Brushed metal MicroSD spring cage
      el('rect', { x: cx - w * 0.34, y: cy - h * 0.24, width: w * 0.68, height: h * 0.48, rx: 3, fill: 'url(#silverMetal)', stroke: '#475569', 'stroke-width': 1.1 }, grp);
      const t = el('text', {
        x: cx, y: cy + 3, 'text-anchor': 'middle',
        fill: '#0f172a', 'font-family': 'JetBrains Mono, monospace', 'font-size': Math.max(6.8, w * 0.09), 'font-weight': 800,
      }, grp);
      t.textContent = 'MicroSD';

      (part.pins || []).forEach((pin) => {
        const pt = holePos2D(board, pin.coord[0], pin.coord[1], viewMode);
        el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.6, metrics.svgPitch * 0.19), fill: '#eab308', stroke: '#020617', 'stroke-width': 0.8 }, grp);
      });
      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, explodeOffset, addBox, addCylinder, addSolderFillet, registerHit, registerHudLabel, METAL_GOLD, METAL_STEEL } = ctx;
      const props = part.props || {};
      const cSpan = props.colsSpan || [16, 25];
      const rSpan = props.rowsSpan || [5, 21];
      const dir = part.side === 'back' ? -1 : 1;
      const bz = dir * halfT + explodeOffset(part);
      const xL = mmX(board, cSpan[0]), xR = mmX(board, cSpan[1]);
      const yT = mmY(board, rSpan[0]), yB = mmY(board, rSpan[1]);
      const cx = (xL + xR) / 2, cy = (yT + yB) / 2;
      const w = props.widthMm || 24.0;
      const h = props.heightMm || 42.0;
      const zPcb = bz + dir * 2.4;

      (part.pins || []).forEach((pin) => {
        const px = mmX(board, pin.coord[0]);
        const py = mmY(board, pin.coord[1]);
        addCylinder(px, py, -dir * (halfT + 0.25), px, py, zPcb, 0.32, 0.32, 6, METAL_GOLD, { metal: 0.90 });
        addSolderFillet(px, py, -dir * halfT, -dir, 0.68, 0.54, null);
        addSolderFillet(px, py, dir * halfT, dir, 0.74, 0.64, pin.coord);
      });

      addBox(cx, cy, zPcb + dir * 0.8, w, h, 1.6, [0.11, 0.28, 0.58]);
      addBox(cx + 1.5, cy, zPcb + dir * 2.5, 14.5, 15.0, 2.2, METAL_STEEL, { metal: 0.88 });
      addBox(cx + 9.2, cy, zPcb + dir * 2.5, 3.5, 11.2, 1.2, [0.10, 0.12, 0.15]);

      registerHudLabel({
        x: cx, y: cy, z: zPcb + dir * 4.2, side: part.side, minScale: 2.2,
        text: 'MicroSD SPI', subText: '3.3V · Shared FSPI',
        color: 'rgba(147, 197, 253, 0.95)',
      });
      registerHit(cx, cy, zPcb + dir * 2.2, 12.0, part, 'comp');
    },
  });

  // =========================================================================
  // 4. 5V STEP-UP BOOST CONVERTER MODULE (PowerBoost 1000 / Pololu slot)
  // =========================================================================
  C.register('boost-module', {
    category: 'power',
    label: '5V Step-Up Boost Converter Module',
    render2D(ctx, part) {
      const { g, board, metrics, viewMode, isFront, isBack, isXray, el, holePos2D, bindPartEvents } = ctx;
      const props = part.props || {};
      const cSpan = props.colsSpan || [18, 26];
      const rSpan = props.rowsSpan || [22, 28];
      const isSameSide = (part.side === 'back' && (isBack || isXray)) || (part.side === 'front' && (isFront || isXray));
      if (!isSameSide) return;

      const pTL = holePos2D(board, cSpan[0], rSpan[0], viewMode);
      const pBR = holePos2D(board, cSpan[1], rSpan[1], viewMode);
      const x0 = Math.min(pTL.x, pBR.x) - metrics.svgPitch * 0.3;
      const x1 = Math.max(pTL.x, pBR.x) + metrics.svgPitch * 0.3;
      const y0 = Math.min(pTL.y, pBR.y) - metrics.svgPitch * 0.3;
      const y1 = Math.max(pTL.y, pBR.y) + metrics.svgPitch * 0.3;
      const w = x1 - x0;
      const h = y1 - y0;
      const cx = (x0 + x1) / 2;
      const cy = (y0 + y1) / 2;

      const grp = el('g', { class: 'svg-interactive hw-part-group', 'data-part-id': part.id, opacity: isXray ? 0.50 : 0.95, filter: isXray ? '' : 'url(#compShadow)' }, g);
      el('rect', { x: x0, y: y0, width: w, height: h, rx: 4, fill: '#065f46', stroke: '#34d399', 'stroke-width': 1.4 }, grp);
      el('rect', { x: cx - w * 0.32, y: cy - h * 0.28, width: w * 0.28, height: h * 0.56, rx: 2, fill: '#334155', stroke: '#94a3b8', 'stroke-width': 0.9 }, grp);
      const t = el('text', {
        x: cx + w * 0.14, y: cy + 3, 'text-anchor': 'middle',
        fill: '#d1fae5', 'font-family': 'JetBrains Mono, monospace', 'font-size': Math.max(6.2, w * 0.085), 'font-weight': 700,
      }, grp);
      t.textContent = '5V BOOST';
      bindPartEvents(grp, part);
    },

    render3D(ctx, part) {
      const { board, halfT, mmX, mmY, explodeOffset, addBox, registerHit, registerHudLabel } = ctx;
      const props = part.props || {};
      const cSpan = props.colsSpan || [18, 26];
      const rSpan = props.rowsSpan || [22, 28];
      const dir = part.side === 'back' ? -1 : 1;
      const bz = dir * halfT + explodeOffset(part);
      const xL = mmX(board, cSpan[0]), xR = mmX(board, cSpan[1]);
      const yT = mmY(board, rSpan[0]), yB = mmY(board, rSpan[1]);
      const cx = (xL + xR) / 2, cy = (yT + yB) / 2;
      const w = props.widthMm || 20.3;
      const h = props.heightMm || 15.2;
      const zPcb = bz + dir * 2.2;

      addBox(cx, cy, zPcb + dir * 0.8, w, h, 1.6, [0.05, 0.38, 0.26]);
      addBox(cx - 4.0, cy, zPcb + dir * 3.0, 6.2, 6.2, 3.0, [0.18, 0.21, 0.25]);
      addBox(cx + 3.8, cy + 2.0, zPcb + dir * 2.1, 4.0, 4.0, 1.2, [0.08, 0.10, 0.13]);

      registerHudLabel({
        x: cx, y: cy, z: zPcb + dir * 4.8, side: part.side, minScale: 2.5,
        text: '5V Boost', color: 'rgba(110, 231, 183, 0.95)',
      });
      registerHit(cx, cy, zPcb + dir * 2.4, 8.5, part, 'comp');
    },
  });

  // =========================================================================
  // 5. AA BATTERY HOLDER PACK (2xAA Safe Lower Bay OR 3xAA Collision Preview!)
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
      const cCoord = props.centerCoord || [16, cells === 3 ? 35.5 : 37.5];
      const pC = holePos2D(board, cCoord[0], cCoord[1], viewMode);

      const grp = el('g', { class: 'svg-interactive hw-part-group', 'data-part-id': part.id, opacity: isBack ? 0.82 : 0.34 }, gPower);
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
        fill: hasCollision ? '#f87171' : '#cbd5e1', 'font-family': 'JetBrains Mono, monospace', 'font-size': 7.5,
      }, grp);
      t2.textContent = hasCollision
        ? 'Overlaps DevKitC-1 by 2.77 mm Y / 12.6 mm Z in 3.20 cm shell'
        : '58.0 × 32.0 × 16.5 mm · Lower Y Zone behind buttons';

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
      const bz = dir * (halfT + 2.0) + zEx;
      const cCoord = props.centerCoord || [16, cells === 3 ? 35.5 : 37.5];
      const cx = mmX(board, cCoord[0]);
      const cy = mmY(board, cCoord[1]);
      const w = props.widthMm || 58.0;
      const h = props.heightMm || (cells === 3 ? 48.0 : 32.0);
      const d = props.depthMm || 16.5;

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
        // Highlight exact overlap clash volume in translucent red
        addBox(cx - 10.0, cy + h / 2 - 1.4, bz + dir * 7.5, 26.0, 3.2, 13.5, [0.98, 0.16, 0.22], { alpha: 0.42, em: 0.45 });
      }

      registerHudLabel({
        x: cx, y: cy, z: bz + dir * (d + 1.2), side: part.side, minScale: 1.6,
        text: hasCollision ? '3×AA CLASH (+12.6 mm Z)' : '2×AA NiMH (SAFE)',
        color: hasCollision ? 'rgba(252, 165, 165, 0.96)' : 'rgba(253, 230, 138, 0.92)',
      });
      registerHit(cx, cy, bz + dir * (d / 2), 18.0, part, 'comp');
    },
  });
})(window.HWLab);
