(function (Sim) {
  'use strict';

  // =========================================================================
  // 9. 60 FPS SYMMETRIC ANIMATION ENGINE & VOLTAGE-SAG TELEMETRY
  // =========================================================================
  function hslToRgb(h, s, l) {
    h = ((h % 360) + 360) % 360;
    const c = (1 - Math.abs(2 * l - 1)) * s;
    const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
    const m = l - c / 2;
    let r = 0, g = 0, b = 0;
    if (h < 60)      { r = c; g = x; b = 0; }
    else if (h < 120){ r = x; g = c; b = 0; }
    else if (h < 180){ r = 0; g = c; b = x; }
    else if (h < 240){ r = 0; g = x; b = c; }
    else if (h < 300){ r = x; g = 0; b = c; }
    else             { r = c; g = 0; b = x; }
    return { r: Math.round((r + m) * 255), g: Math.round((g + m) * 255), b: Math.round((b + m) * 255) };
  }

  let smoothedTotalMa = 24;
  let smoothedActiveMa = 8.5;
  let smoothedVRail = 4.56;
  let lastMeterUpdate = 0;

  function animate(ts) {
    const state = Sim.state;
    const t = ts * 0.001;
    const n = state.density;
    const half = n / 2;
    const brightFactor = state.brightnessPct / 100;
    const prof = Sim.POWER_PROFILES[state.powerSource];

    let baseR = state.r, baseG = state.g, baseB = state.b;
    if (state.autoColorCycle && state.powerOn) {
      const hue = (325 + Math.sin(t * 0.45) * 45 + t * 18) % 360;
      const c = hslToRgb(hue, 0.94, 0.53);
      baseR = c.r; baseG = c.g; baseB = c.b;
    }

    let activeRgbMa = 0;

    for (let i = 0; i < n; i++) {
      let r = baseR, g = baseG, b = baseB;
      let level = 0;
      const symDist = Math.min(i, n - i);

      if (!state.powerOn) {
        level = 0;
      } else if (state.pattern === 'heartbeat') {
        const cyc = (t % 1.35) / 1.35;
        const beat1 = Math.exp(-Math.pow((cyc - 0.14) / 0.055, 2));
        const beat2 = 0.78 * Math.exp(-Math.pow((cyc - 0.30) / 0.065, 2));
        level = Math.min(1, 0.16 + 0.84 * Math.max(beat1, beat2));
      } else if (state.pattern === 'symfill') {
        const cyc = (t * 0.42) % 1;
        if (cyc < 0.62) {
          const progress = (cyc / 0.62) * (half + 1.2);
          level = Math.max(0, Math.min(1, (progress - symDist) * 1.15));
        } else if (cyc < 0.78) {
          level = 0.85 + 0.15 * Math.sin((cyc - 0.62) * Math.PI * 12);
        } else {
          const drain = (cyc - 0.78) / 0.22;
          level = Math.max(0, (1 - drain) * 0.9);
        }
      } else if (state.pattern === 'twincomets') {
        const h1 = (t * 8.5) % n;
        const h2 = (h1 + half) % n;
        const d1 = (h1 - i + n) % n;
        const d2 = (h2 - i + n) % n;
        const tail = 3.2;
        const l1 = d1 < tail ? Math.pow(1 - d1 / tail, 1.8) : 0;
        const l2 = d2 < tail ? Math.pow(1 - d2 / tail, 1.8) : 0;
        level = Math.max(0.03, Math.max(l1, l2));
      } else if (state.pattern === 'sparkle') {
        const seed = state.sparkleSeeds[i];
        const glint = Math.pow(Math.max(0, Math.sin(t * seed.speed + seed.phase)), 8);
        const shimmer = Math.pow(Math.max(0, Math.sin(t * (seed.speed * 1.43) + seed.phase * 1.7)), 10);
        level = 0.06 + 0.94 * Math.max(glint, shimmer);
        const boost = Math.max(glint, shimmer);
        r = Math.min(255, Math.round(r + boost * 35));
        g = Math.min(255, Math.round(g + boost * 70));
        b = Math.min(255, Math.round(b + boost * 65));
      } else if (state.pattern === 'chase') {
        const head = (t * 9.0) % n;
        const dist = (head - i + n) % n;
        level = dist < 3.4 ? Math.pow(1 - dist / 3.4, 1.65) : 0.02;
      } else if (state.pattern === 'solid') {
        level = 1.0;
      }

      const effLevel = level * brightFactor;
      state.ledLiveColors[i] = { r, g, b, a: effLevel };

      if (state.powerOn) {
        activeRgbMa += ((r + g + b) / 255) * 20 * effLevel;
      }
    }

    const idleMa = state.powerOn ? (n * 1.0 + 3.5) : 0;
    const instantTotalMa = idleMa + activeRgbMa;
    const instantVRail = state.powerOn
      ? Math.max(0, prof.voc - (instantTotalMa / 1000) * prof.rInt - prof.vDiode)
      : 0;

    state.liveVRail = instantVRail;
    smoothedActiveMa = smoothedActiveMa * 0.88 + activeRgbMa * 0.12;
    smoothedTotalMa  = smoothedTotalMa * 0.88 + instantTotalMa * 0.12;
    smoothedVRail    = smoothedVRail * 0.85 + instantVRail * 0.15;

    applyLedVisuals();
    if (typeof Sim.renderWorldFrame === 'function') {
      Sim.renderWorldFrame();
    }

    if (ts - lastMeterUpdate > 95) {
      lastMeterUpdate = ts;
      updateCurrentGauge(smoothedTotalMa, idleMa, smoothedActiveMa, smoothedVRail);
    }

    requestAnimationFrame(animate);
  }

  function applyLedVisuals() {
    const ledDomNodes = Sim.ledDomNodes || [];
    if (!ledDomNodes.length) return;
    const state = Sim.state;
    const isXray = state.viewMode === 'xray';
    const vRail = state.liveVRail;
    const unlitForPlacement = state.tutorialMode && ((state.tutorialStepId || 1) < 20);

    const brownout = state.powerOn && vRail < 2.7;
    let gFactor = 1.0;
    let bFactor = 1.0;
    if (state.powerOn && vRail < 3.7) {
      bFactor = Math.max(0.05, (vRail - 3.0) / 0.7);
      gFactor = Math.max(0.15, (vRail - 2.9) / 0.8);
    }

    for (let i = 0; i < ledDomNodes.length; i++) {
      const node = ledDomNodes[i];
      const col = state.ledLiveColors[i];

      if (!state.powerOn || unlitForPlacement || brownout || col.a <= 0.004) {
        node.glowCore.setAttribute('opacity', '0');
        node.halo.setAttribute('opacity', '0');
        node.hotSpot.setAttribute('opacity', '0');
        node.flange.setAttribute('stroke', brownout ? '#ef4444' : '#94a3b8');
        if (node.numLabel) node.numLabel.setAttribute('fill', '#0f172a');
        continue;
      }

      const vis = Math.min(1, Math.pow(col.a, 0.50));
      const rOut = col.r;
      const gOut = Math.round(col.g * gFactor);
      const bOut = Math.round(col.b * bFactor);
      const rgb = `rgb(${rOut}, ${gOut}, ${bOut})`;

      node.glowCore.setAttribute('fill', rgb);
      node.glowCore.setAttribute('opacity', (vis * (isXray ? 0.76 : 0.95)).toFixed(3));
      node.halo.setAttribute('fill', rgb);
      node.halo.setAttribute('opacity', (vis * (isXray ? 0.52 : 0.86)).toFixed(3));
      node.hotSpot.setAttribute('opacity', (vis * 0.65).toFixed(3));
      node.flange.setAttribute('stroke', rgb);
      if (node.numLabel) node.numLabel.setAttribute('fill', vis > 0.42 ? '#ffffff' : '#0f172a');
    }
  }

  function updateCurrentGauge(totalMa, idleMa, activeMa, vRail) {
    const state = Sim.state;
    const prof = Sim.POWER_PROFILES[state.powerSource];
    const n = state.density;
    const brightFactor = state.brightnessPct / 100;
    const peakMa = state.powerOn
      ? (n * 1.0 + 3.5 + n * ((state.r + state.g + state.b) / 255) * 20 * brightFactor)
      : 0;

    document.getElementById('currentReadout').textContent = `${totalMa.toFixed(1)} mA`;
    document.getElementById('idleMaReadout').textContent = idleMa.toFixed(1);
    document.getElementById('activeMaReadout').textContent = activeMa.toFixed(1);
    document.getElementById('peakCurrentReadout').textContent = `${Math.round(peakMa)} mA`;

    const vEl = document.getElementById('railVoltReadout');
    const rtEl = document.getElementById('runtimeReadout');
    if (!state.powerOn) {
      vEl.textContent = '0.00 V';
      vEl.className = 'font-bold text-slate-400';
      rtEl.textContent = '∞ (OFF)';
    } else {
      vEl.textContent = `${vRail.toFixed(2)} V`;
      vEl.className = vRail < 2.7
        ? 'font-bold text-red-400'
        : (vRail < 3.7 ? 'font-bold text-amber-300' : 'font-bold text-emerald-300');
      const hrs = prof.capMah / Math.max(1, totalMa);
      rtEl.textContent = hrs >= 100 ? `${Math.round(hrs)} hrs` : `${hrs.toFixed(1)} hrs`;
    }

    const pct = Math.min(100, (totalMa / prof.gaugeMaxMa) * 100);
    const bar = document.getElementById('currentBar');
    const badge = document.getElementById('batterySafetyBadge');

    bar.style.width = `${pct.toFixed(1)}%`;
    document.getElementById('safeLineMarker').style.left = `${Math.min(96, (prof.safeMa / prof.gaugeMaxMa) * 100)}%`;
    document.getElementById('burstLineMarker').style.left = `${Math.min(98, (prof.burstMa / prof.gaugeMaxMa) * 100)}%`;
    document.getElementById('limitLabels').textContent = `Safe ≤${prof.safeMa} mA · Sag ≥${prof.burstMa} mA`;

    if (!state.powerOn) {
      bar.className = 'h-full rounded-full transition-all duration-100 bg-slate-600';
      badge.className = 'text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700';
      badge.textContent = 'Standby (0 µA)';
    } else if (vRail < 2.7) {
      bar.className = 'h-full rounded-full transition-all duration-100 bg-red-500';
      badge.className = 'text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-red-500/15 text-red-300 border border-red-500/45';
      badge.textContent = 'Brown-Out Reset (<2.7V)';
    } else if (vRail < 3.7) {
      bar.className = 'h-full rounded-full transition-all duration-100 bg-orange-400';
      badge.className = 'text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-orange-500/15 text-orange-300 border border-orange-500/45';
      badge.textContent = 'Blue Fade (<3.7V)';
    } else if (totalMa <= prof.safeMa) {
      bar.className = 'h-full rounded-full transition-all duration-100 bg-emerald-400';
      badge.className = 'text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/40';
      badge.textContent = 'Safe';
    } else {
      bar.className = 'h-full rounded-full transition-all duration-100 bg-amber-400';
      badge.className = 'text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/40';
      badge.textContent = 'Borderline';
    }
  }

  function applyAutoSafeBrightness() {
    const state = Sim.state;
    const prof = Sim.POWER_PROFILES[state.powerSource];
    const n = state.density;
    const idleMa = n * 1.0 + 3.5;
    const dutyMap = {
      solid: 1.0,
      heartbeat: 0.38,
      symfill: 0.56,
      twincomets: 0.28,
      chase: 0.16,
      sparkle: 0.22,
    };
    const duty = dutyMap[state.pattern] || 0.5;
    const maxRgbAt100 = Math.max(1, n * ((state.r + state.g + state.b) / 255) * 20 * duty);

    const maxMaForVolt = ((prof.voc - prof.vDiode - 3.85) / Math.max(0.1, prof.rInt)) * 1000;
    const targetTotalMa = Math.min(prof.safeMa * 0.90, maxMaForVolt);
    const budgetMa = Math.max(2, targetTotalMa - idleMa);
    let safePct = Math.max(5, Math.min(100, Math.floor((budgetMa / maxRgbAt100) * 100)));
    if (state.safeModeCap) {
      safePct = Math.min(safePct, Sim.currentSafeCap());
    }

    state.brightnessPct = safePct;
    document.getElementById('sliderBright').value = safePct;
    Sim.syncBrightnessReadout();
    Sim.updateCodeSnippet();
    Sim.showToast(`Auto-Safe Brightness set to ${safePct}% (V_rail ≥ 3.85V)`);
  }

  function startAnimationLoop() {
    requestAnimationFrame(animate);
  }

  Object.assign(Sim, {
    hslToRgb,
    applyLedVisuals,
    updateCurrentGauge,
    applyAutoSafeBrightness,
    startAnimationLoop,
  });
})(window.HeartSim = window.HeartSim || {});
