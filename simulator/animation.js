(function (Sim) {
  'use strict';

  // =========================================================================
  // 9. 60 FPS SYMMETRIC ANIMATION ENGINE & VOLTAGE-SAG TELEMETRY
  // =========================================================================
  const SIN16 = [0, 50, 98, 142, 180, 212, 236, 250, 255, 250, 236, 212, 180, 142, 98, 50];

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

  // Exact worst-case single-frame sum of normalized LED levels (0..n) matching firmware!
  function getPatternPeakSum(pattern, n) {
    if (pattern === 'solid' || pattern === 'heartbeat' || pattern === 'symfill') return n;
    if (pattern === 'chase') return (255 + 170 + 85 + (n - 3) * 10) / 255;
    if (pattern === 'twincomets') return (2 * (255 + 170 + 85) + (n - 6) * 14) / 255;
    if (pattern === 'sparkle') {
      // Exact max over all 64 phases of the firmware 64-step twinkle ((phase + i*19) & 0x3F)
      let maxSum = 0;
      for (let ph = 0; ph < 64; ph++) {
        let s = 0;
        for (let i = 0; i < n; i++) {
          const idx = (ph + i * 19) & 63;
          if (idx < 16) {
            const w = SIN16[idx];
            const sq = (w * w) >> 8;
            s += (10 + ((((sq * sq) >> 8) * 245) >> 8)) / 255;
          } else {
            s += 10 / 255;
          }
        }
        if (s > maxSum) maxSum = s;
      }
      return maxSum;
    }
    return n;
  }

  // Exact cycle-average sum of normalized LED levels (0..n) matching firmware!
  function getPatternAvgSum(pattern, n) {
    if (pattern === 'solid') return n;
    if (pattern === 'heartbeat') {
      let total = 0;
      for (let p = 0; p < 1350; p++) {
        let lvl = 32;
        if (p < 180) lvl = 32 + ((SIN16[Math.floor((p * 16) / 180)] * 223) >> 8);
        else if (p >= 260 && p < 460) lvl = 32 + ((SIN16[Math.floor(((p - 260) * 16) / 200)] * 170) >> 8);
        total += lvl / 255;
      }
      return n * (total / 1350);
    }
    if (pattern === 'symfill') {
      const half = n / 2;
      const steps = half + 6;
      let total = 0;
      for (let st = 0; st < steps; st++) {
        for (let i = 0; i < n; i++) {
          const sym = Math.min(i, n - i);
          total += (sym <= st && st <= half + 3) ? 1.0 : (20 / 255);
        }
      }
      return total / steps;
    }
    if (pattern === 'chase') return (255 + 170 + 85 + (n - 3) * 10) / 255;
    if (pattern === 'twincomets') return (2 * (255 + 170 + 85) + (n - 6) * 14) / 255;
    if (pattern === 'sparkle') {
      let total = 0;
      for (let ph = 0; ph < 64; ph++) {
        for (let i = 0; i < n; i++) {
          const idx = (ph + i * 19) & 63;
          if (idx < 16) {
            const w = SIN16[idx];
            const sq = (w * w) >> 8;
            total += (10 + ((((sq * sq) >> 8) * 245) >> 8)) / 255;
          } else {
            total += 10 / 255;
          }
        }
      }
      return total / 64;
    }
    return n * 0.5;
  }

  let smoothedTotalMa = 23.8;
  let smoothedActiveMa = 7.3;
  let smoothedVRail = 4.57;
  let lastMeterUpdate = 0;

  function animate(ts) {
    const state = Sim.state;
    const ms = Math.floor(ts);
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
        const p = ms % 1350;
        if (p < 180) {
          level = (32 + Math.sin((p / 180) * Math.PI) * 223) / 255;
        } else if (p >= 260 && p < 460) {
          level = (32 + Math.sin(((p - 260) / 200) * Math.PI) * 170) / 255;
        } else {
          level = 32 / 255;
        }
      } else if (state.pattern === 'symfill') {
        const step = Math.floor(ms / 130) % (half + 6);
        level = (symDist <= step && step <= half + 3) ? 1.0 : (20 / 255);
      } else if (state.pattern === 'twincomets') {
        const h1 = (ms / 95) % n;
        const h2 = (h1 + half) % n;
        const d1 = (h1 - i + n) % n;
        const d2 = (h2 - i + n) % n;
        const l1 = d1 < 3.0 ? (1 - d1 / 3.0) : (14 / 255);
        const l2 = d2 < 3.0 ? (1 - d2 / 3.0) : (14 / 255);
        level = Math.max(l1, l2);
      } else if (state.pattern === 'sparkle') {
        // Exact 64-step low-duty twinkle matching firmware ((ms/45 + i*19) & 0x3F)
        const phase = ((ms / 45) + i * 19) % 64;
        if (phase < 16) {
          const w = Math.sin((phase / 16) * Math.PI);
          const glint = Math.pow(Math.max(0, w), 4);
          level = (10 + glint * 245) / 255;
        } else {
          level = 10 / 255;
        }
      } else if (state.pattern === 'chase') {
        const head = (ms / 90) % n;
        const dist = (head - i + n) % n;
        level = dist < 3.0 ? (1 - dist / 3.0) : (10 / 255);
      } else if (state.pattern === 'solid') {
        level = 1.0;
      }

      const effLevel = level * brightFactor;
      state.ledLiveColors[i] = { r, g, b, a: effLevel };

      if (state.powerOn) {
        activeRgbMa += ((r + g + b) / 255) * 20 * effLevel;
      }
    }

    const idleMa = state.powerOn ? (n * Sim.LED_IDLE_MA + Sim.MCU_IDLE_MA) : 0;
    const instantTotalMa = idleMa + activeRgbMa;
    const instantVRail = state.powerOn
      ? Math.max(0, prof.voc - (instantTotalMa / 1000) * prof.rInt - prof.vDiode)
      : 0;

    state.liveVRail = instantVRail;
    if (!state.powerOn) {
      smoothedActiveMa = 0;
      smoothedTotalMa  = 0;
      smoothedVRail    = 0;
    } else {
      smoothedActiveMa = smoothedActiveMa * 0.88 + activeRgbMa * 0.12;
      smoothedTotalMa  = smoothedTotalMa * 0.88 + instantTotalMa * 0.12;
      smoothedVRail    = smoothedVRail * 0.85 + instantVRail * 0.15;
    }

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

      if (!state.powerOn || unlitForPlacement || brownout || col.a <= 0.002) {
        node.glowCore.setAttribute('opacity', '0');
        node.halo.setAttribute('opacity', '0');
        node.hotSpot.setAttribute('opacity', '0');
        node.flange.setAttribute('stroke', brownout ? '#ef4444' : '#94a3b8');
        if (node.numLabel) node.numLabel.setAttribute('fill', '#0f172a');
        continue;
      }

      // Perceptual gamma lift so CR2032-safe 4-30% modes remain clearly readable on-screen
      const vis = Math.min(1, Math.pow(col.a, 0.42));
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
    const peakSum = getPatternPeakSum(state.pattern, n);
    const peakMa = state.powerOn
      ? (n * Sim.LED_IDLE_MA + Sim.MCU_IDLE_MA + peakSum * ((state.r + state.g + state.b) / 255) * 20 * brightFactor)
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
    const idleMa = n * Sim.LED_IDLE_MA + Sim.MCU_IDLE_MA;
    const rgbUnitMa = Math.max(0.1, ((state.r + state.g + state.b) / 255) * 20);
    const avgRgbAt100 = getPatternAvgSum(state.pattern, n) * rgbUnitMa;
    const peakRgbAt100 = getPatternPeakSum(state.pattern, n) * rgbUnitMa;

    // Require BOTH: avg current <= safeMa AND avg V_rail >= 3.85 V AND peak V_rail >= 3.70 V
    const maxMaAvgV  = ((prof.voc - prof.vDiode - 3.85) / Math.max(0.1, prof.rInt)) * 1000;
    const maxMaPeakV = ((prof.voc - prof.vDiode - 3.70) / Math.max(0.1, prof.rInt)) * 1000;
    const avgBudget  = Math.max(0, Math.min(prof.safeMa, maxMaAvgV) - idleMa);
    const peakBudget = Math.max(0, maxMaPeakV - idleMa);

    const pctFromAvg  = Math.floor((avgBudget / Math.max(0.1, avgRgbAt100)) * 100);
    const pctFromPeak = Math.floor((peakBudget / Math.max(0.1, peakRgbAt100)) * 100);
    let safePct = Math.max(1, Math.min(100, pctFromAvg, pctFromPeak));
    if (state.safeModeCap) {
      safePct = Math.min(safePct, Sim.currentSafeCap());
    }

    state.brightnessPct = safePct;
    state.customModeCaps[n][state.pattern] = safePct;
    document.getElementById('sliderBright').value = safePct;
    Sim.syncBrightnessReadout();
    Sim.updateCodeSnippet();

    const estAvgMa = idleMa + avgRgbAt100 * (safePct / 100);
    const estVRail = Math.max(0, prof.voc - prof.vDiode - (estAvgMa / 1000) * prof.rInt);
    Sim.showToast(`Auto-Safe set to ${safePct}% (est. ${estAvgMa.toFixed(1)} mA · V_rail ≈ ${estVRail.toFixed(2)} V)`);
  }

  function startAnimationLoop() {
    requestAnimationFrame(animate);
  }

  Object.assign(Sim, {
    hslToRgb,
    getPatternPeakSum,
    getPatternAvgSum,
    applyLedVisuals,
    updateCurrentGauge,
    applyAutoSafeBrightness,
    startAnimationLoop,
  });
})(window.HeartSim = window.HeartSim || {});
