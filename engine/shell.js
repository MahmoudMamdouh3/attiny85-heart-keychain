(function (HWLab) {
  'use strict';

  // =========================================================================
  // HARDWARE LAB — WORKSPACE SHELL, PROJECT SWITCHER & PLUGIN HOST
  // Coordinates switching seamlessly between ANY registered project.json,
  // dynamically rebuilding variant controls, wire net checkboxes, 3D layers,
  // inspector summary, Build Studio, and optional right-hand plugin panels.
  // =========================================================================
  let toastTimer = null;
  let zoom2dPct = 100;
  let loopStarted = false;

  function showToast(msg) {
    const box = document.getElementById('toastBox');
    const txt = document.getElementById('toastText');
    if (!box || !txt) return;
    txt.textContent = msg;
    box.classList.remove('opacity-0', 'translate-y-2');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.add('opacity-0', 'translate-y-2'), 2400);
  }

  function apply2dZoom(pct) {
    zoom2dPct = Math.max(100, Math.min(260, pct));
    const svg = document.getElementById('perfboardSvg');
    const valEl = document.getElementById('val2dZoom');
    if (svg) svg.style.width = `${zoom2dPct}%`;
    if (valEl) valEl.textContent = `${zoom2dPct}%`;
  }

  function setViewMode(view) {
    HWLab.state.viewMode = view;
    if (HWLab.Inspector) HWLab.Inspector.hideHoverTooltip();
    document.querySelectorAll('.view-btn').forEach((b) => {
      const act = b.dataset.view === view;
      const isWorld = b.dataset.view === 'world';
      b.className = act
        ? (isWorld
            ? 'view-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all bg-cyan-600 text-white shadow-sm'
            : 'view-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all bg-emerald-600 text-white shadow-sm')
        : (isWorld
            ? 'view-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all text-cyan-300 hover:text-white hover:bg-slate-800'
            : 'view-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all text-slate-300 hover:text-white hover:bg-slate-800');
    });
    const zoomBar = document.getElementById('stage2dZoomBar');
    if (zoomBar) zoomBar.classList.toggle('hidden', view === 'world');
    if (HWLab.World3D) HWLab.World3D.setActive(view === 'world');
    if (HWLab.Tutorial) HWLab.Tutorial.syncTutorial3dBtn();
    if (HWLab.state.pinnedItem && HWLab.Inspector) {
      HWLab.Inspector.updateInspectorPanel(HWLab.state.pinnedItem, true);
    }
    HWLab.renderBoard();
  }

  function setNetLayerStates(map, skipRender = false) {
    Object.entries(map || {}).forEach(([netId, val]) => {
      if (typeof val !== 'boolean') return;
      HWLab.state.layers[netId] = val;
      const cb = document.querySelector(`.net-layer-cb[data-net-id="${netId}"]`);
      if (cb) cb.checked = val;
      // Keep matching optionalGroup 3D toggle (e.g. "expansion") cleanly in sync!
      if (Object.prototype.hasOwnProperty.call(HWLab.state.toggles3d, netId)) {
        HWLab.state.toggles3d[netId] = val;
        const cb3 = document.querySelector(`.world-layer-toggle[data-layer-id="${netId}"]`);
        if (cb3) cb3.checked = val;
      }
    });
    if (HWLab.state.plugin && typeof HWLab.state.plugin.onStateChanged === 'function') {
      HWLab.state.plugin.onStateChanged(HWLab.state);
    }
    if (!skipRender) HWLab.renderBoard();
  }

  function setVariant(variantId) {
    const project = HWLab.state.project;
    if (!project) return;
    HWLab.state.variantId = variantId;

    document.querySelectorAll('.variant-btn').forEach((b) => {
      const act = b.dataset.variant === variantId;
      b.className = act
        ? 'variant-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all bg-pink-600 text-white shadow-sm'
        : 'variant-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all text-slate-300 hover:text-white hover:bg-slate-800';
    });

    if (HWLab.Inspector) HWLab.Inspector.clearPinnedSelection(true);
    if (HWLab.state.plugin && typeof HWLab.state.plugin.onVariantChanged === 'function') {
      HWLab.state.plugin.onVariantChanged(variantId, project);
    }
    if (HWLab.state.tutorialMode && HWLab.Tutorial) {
      HWLab.Tutorial.refreshStep();
    } else {
      HWLab.renderBoard();
    }
    const vObj = (project.variants || []).find((v) => v.id === variantId);
    if (vObj) showToast(`Variant → ${vObj.label}`);
  }

  function renderDefaultSidebar(mountEl, project) {
    const parts = HWLab.getActiveParts();
    const wires = HWLab.getActiveWires();
    const bom = project.bom || [];
    const ev = project.meta?.evidenceLevel || 'NOT_TESTED';
    const evCls = ev === 'HARDWARE_TESTED'
      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
      : 'bg-amber-500/15 text-amber-300 border-amber-500/40';

    mountEl.innerHTML = `
      <div class="rounded-2xl bg-slate-900/95 border border-slate-800 p-4 shadow-lg space-y-3">
        <div class="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-800">
          <div>
            <h2 class="text-sm font-bold text-white">${HWLab.escapeHtml(project.meta?.title || project.id)}</h2>
            <p class="text-[11px] text-slate-400">Pure Declarative Project · Zero Custom JS Needed</p>
          </div>
          <span class="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${evCls}">${HWLab.escapeHtml(ev)}</span>
        </div>
        <div class="grid grid-cols-3 gap-2 text-center font-mono text-xs">
          <div class="p-2 rounded-xl bg-slate-950/85 border border-slate-800">
            <div class="text-[10px] text-slate-400">Grid</div>
            <div class="font-bold text-emerald-300">${project.board.cols}×${project.board.rows}</div>
          </div>
          <div class="p-2 rounded-xl bg-slate-950/85 border border-slate-800">
            <div class="text-[10px] text-slate-400">Parts</div>
            <div class="font-bold text-cyan-300">${parts.length}</div>
          </div>
          <div class="p-2 rounded-xl bg-slate-950/85 border border-slate-800">
            <div class="text-[10px] text-slate-400">Wires</div>
            <div class="font-bold text-amber-300">${wires.length}</div>
          </div>
        </div>
        <div class="space-y-1.5">
          <div class="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">Bill of Materials (${bom.length} items)</div>
          <div class="max-h-[260px] overflow-y-auto space-y-1 pr-1">
            ${bom.length ? bom.map((b) => `
              <div class="p-2 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2 text-[11px]">
                <span class="font-medium text-slate-200">${HWLab.escapeHtml(b.part)}</span>
                <span class="font-mono text-slate-400 shrink-0">×${b.qty} · ${HWLab.escapeHtml(b.spec || '')}</span>
              </div>
            `).join('') : '<p class="text-[11px] text-slate-400">Add a <code>bom[]</code> array in <code>project.json</code> to list components here.</p>'}
          </div>
        </div>
        <div class="space-y-1.5">
          <div class="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">Point-to-Point Wire List</div>
          <div class="max-h-[240px] overflow-y-auto space-y-1 pr-1 font-mono text-[10.5px]">
            ${wires.map((w) => `
              <div class="p-1.5 rounded-lg bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-2">
                <span class="flex items-center gap-1.5 min-w-0">
                  <span class="w-2 h-2 rounded-full shrink-0" style="background:${HWLab.escapeHtml(w.color || '#94a3b8')}"></span>
                  <span class="text-slate-200 truncate">${HWLab.escapeHtml(w.id || w.net)}</span>
                </span>
                <span class="text-slate-400 truncate">${HWLab.escapeHtml(w.fromLabel || '')} → ${HWLab.escapeHtml(w.toLabel || '')}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function rebuildNetCheckboxes(project) {
    const wrap = document.getElementById('netLayersGrid');
    if (!wrap) return;
    wrap.innerHTML = '';

    const nets = project.nets || [];
    nets.forEach((net) => {
      const lbl = document.createElement('label');
      lbl.className = 'flex items-center gap-2 px-2.5 py-2 rounded-xl bg-slate-950/75 border border-slate-800 hover:border-slate-600 cursor-pointer select-none transition';
      const cb = document.createElement('input');
      cb.type = 'checkbox';
      cb.className = 'net-layer-cb w-3.5 h-3.5 cursor-pointer shrink-0';
      cb.dataset.netId = net.id;
      cb.checked = Boolean(HWLab.state.layers[net.id]);
      cb.style.accentColor = net.color || '#38bdf8';
      cb.addEventListener('change', (e) => {
        const checked = e.target.checked;
        HWLab.state.layers[net.id] = checked;
        if (Object.prototype.hasOwnProperty.call(HWLab.state.toggles3d, net.id)) {
          HWLab.state.toggles3d[net.id] = checked;
          const cb3 = document.querySelector(`.world-layer-toggle[data-layer-id="${net.id}"]`);
          if (cb3) cb3.checked = checked;
        }
        if (HWLab.state.plugin && typeof HWLab.state.plugin.onStateChanged === 'function') {
          HWLab.state.plugin.onStateChanged(HWLab.state);
        }
        HWLab.renderBoard();
      });

      const dot = document.createElement('span');
      dot.className = 'w-2.5 h-2.5 rounded-full shrink-0 border border-white/20';
      dot.style.background = net.color || '#94a3b8';

      const txt = document.createElement('span');
      txt.className = 'text-[11px] font-medium text-slate-200 leading-tight min-w-0 truncate';
      txt.innerHTML = `${HWLab.escapeHtml(net.label)}<span class="block text-[10px] text-slate-400 font-mono truncate">${HWLab.escapeHtml(net.sublabel || '')}</span>`;

      lbl.appendChild(cb);
      lbl.appendChild(dot);
      lbl.appendChild(txt);
      wrap.appendChild(lbl);
    });

    // Always append universal Mechanical Clearance & Calipers toggle
    const clrLbl = document.createElement('label');
    clrLbl.className = 'flex items-center gap-2 px-2.5 py-2 rounded-xl bg-slate-950/75 border border-slate-800 hover:border-emerald-400/50 cursor-pointer select-none transition';
    const clrCb = document.createElement('input');
    clrCb.id = 'layerClearance';
    clrCb.type = 'checkbox';
    clrCb.checked = Boolean(HWLab.state.layers.clearance);
    clrCb.className = 'accent-emerald-400 w-3.5 h-3.5 cursor-pointer shrink-0';
    clrCb.addEventListener('change', (e) => {
      HWLab.state.layers.clearance = e.target.checked;
      const banner = document.getElementById('clearanceBanner');
      if (banner) banner.classList.toggle('hidden', !e.target.checked);
      HWLab.renderBoard();
    });
    clrLbl.appendChild(clrCb);
    const clrDot = document.createElement('span');
    clrDot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-400 shrink-0';
    clrLbl.appendChild(clrDot);
    const clrTxt = document.createElement('span');
    clrTxt.className = 'text-[11px] font-medium text-slate-200 leading-tight';
    clrTxt.innerHTML = 'Clearance<span class="block text-[10px] text-slate-400 font-mono">Calipers / Zones</span>';
    clrLbl.appendChild(clrTxt);
    wrap.appendChild(clrLbl);
  }

  function rebuildVariantButtons(project) {
    const wrap = document.getElementById('variantSwitcherWrap');
    if (!wrap) return;
    const variants = project.variants || [];
    if (variants.length <= 1) {
      wrap.classList.add('hidden');
      wrap.innerHTML = '';
      return;
    }
    wrap.classList.remove('hidden');
    wrap.innerHTML = '';
    variants.forEach((v) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.variant = v.id;
      const act = v.id === HWLab.state.variantId;
      btn.className = act
        ? 'variant-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all bg-pink-600 text-white shadow-sm'
        : 'variant-btn px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all text-slate-300 hover:text-white hover:bg-slate-800';
      btn.textContent = v.label;
      btn.addEventListener('click', () => setVariant(v.id));
      wrap.appendChild(btn);
    });
  }

  function loadProject(projectId) {
    const project = HWLab.getProject(projectId) || HWLab.listProjects()[0];
    if (!project) return;

    // Cleanly unmount previous plugin
    if (HWLab.state.plugin && typeof HWLab.state.plugin.unmount === 'function') {
      try { HWLab.state.plugin.unmount(); } catch (_) {}
    }

    if (HWLab.Tutorial) HWLab.Tutorial.onProjectChanged();
    if (HWLab.Inspector) HWLab.Inspector.clearPinnedSelection(false);

    HWLab.state.projectId = project.id;
    HWLab.state.project = project;
    HWLab.state.plugin = HWLab.getPlugin(project.id);
    HWLab.state.variantId = HWLab.getDefaultVariantId(project);
    HWLab.state.pluginState = {};
    HWLab.state.layers = { clearance: false };
    (project.nets || []).forEach((n) => {
      HWLab.state.layers[n.id] = n.defaultVisible !== false;
    });
    HWLab.state.toggles3d = {};
    (project.layerToggles3d || []).forEach((t) => {
      HWLab.state.toggles3d[t.id] = t.default !== false;
    });

    // Update header metadata
    document.title = `${project.meta?.title || project.id} — Hardware Lab`;
    const titleEl = document.getElementById('projectTitle');
    const badgeEl = document.getElementById('projectBadge');
    const subEl = document.getElementById('projectSubtitle');
    const hintEl = document.getElementById('stageHintText');
    const wireBarTitle = document.getElementById('wireBarTitle');
    const clearBanner = document.getElementById('clearanceBanner');
    const idxLbl = document.getElementById('toggleIndicesLabel');

    if (titleEl) titleEl.textContent = project.meta?.title || project.id;
    if (badgeEl) badgeEl.textContent = project.meta?.badge || `${project.board.cols}×${project.board.rows} Perfboard`;
    if (subEl) subEl.textContent = project.meta?.subtitle || '';
    if (hintEl) hintEl.innerHTML = project.meta?.stageHintHtml || 'Hover any pad, part, or wire to inspect · Click to pin';
    if (wireBarTitle) wireBarTitle.textContent = project.meta?.wireBarTitle || 'Point-to-Point Wire Nets & Clearance';
    if (idxLbl) idxLbl.textContent = project.meta?.indexToggleLabel || 'Show Indices';
    if (clearBanner) {
      clearBanner.classList.add('hidden');
      clearBanner.innerHTML = project.meta?.clearanceBannerHtml || `
        <div class="font-bold text-emerald-300 mb-1">Mechanical &amp; Perfboard Clearance Overlay Active</div>
        <p class="text-[11px] text-slate-300">Outer dimensions: <span class="font-mono text-white">${project.board.widthMm.toFixed(2)} × ${project.board.heightMm.toFixed(2)} × ${project.board.thicknessMm} mm</span> (${project.board.cols}×${project.board.rows} @ ${project.board.pitchMm} mm pitch).</p>
      `;
    }

    // Update Project Switcher dropdown value
    const switcher = document.getElementById('projectSwitcher');
    if (switcher && switcher.value !== project.id) switcher.value = project.id;

    rebuildVariantButtons(project);
    rebuildNetCheckboxes(project);
    apply2dZoom(100);

    // Update URL query string cleanly (best-effort; never throws on file://)
    try {
      if (window.location.protocol !== 'file:' && window.history && window.history.replaceState) {
        const url = new URL(window.location.href);
        url.searchParams.set('project', project.id);
        window.history.replaceState({}, '', url.toString());
      }
    } catch (_) {}

    // Mount right-hand plugin panel (or built-in default BOM/Wire overview!)
    const mountEl = document.getElementById('pluginSidebarMount');
    if (mountEl) {
      mountEl.innerHTML = '';
      if (HWLab.state.plugin && typeof HWLab.state.plugin.mount === 'function') {
        HWLab.state.plugin.mount(mountEl, {
          project,
          state: HWLab.state,
          setVariant,
          setViewMode,
          setNetLayerStates,
          showToast,
          renderBoard: HWLab.renderBoard,
        });
      } else {
        renderDefaultSidebar(mountEl, project);
      }
    }

    if (HWLab.Inspector) HWLab.Inspector.resetToProjectSummary();
    if (HWLab.World3D) HWLab.World3D.configureForProject(project);

    // Refresh Build Guide toggle availability
    const tutBtn = document.getElementById('btnTutorialToggle');
    if (tutBtn) {
      const hasSteps = (project.steps && project.steps.length > 0)
        || (HWLab.state.plugin && typeof HWLab.state.plugin.getTutorialSteps === 'function');
      tutBtn.disabled = !hasSteps;
      tutBtn.classList.toggle('opacity-40', !hasSteps);
    }

    HWLab.renderBoard();
    if (HWLab.state.viewMode === 'world' && HWLab.World3D) {
      HWLab.World3D.renderFrame();
    }
  }

  function animateLoop(ts) {
    const plugin = HWLab.state.plugin;
    if (plugin && typeof plugin.onFrame === 'function') {
      plugin.onFrame(ts);
    }
    if (HWLab.World3D) {
      HWLab.World3D.renderFrame();
    }
    requestAnimationFrame(animateLoop);
  }

  function boot() {
    const switcher = document.getElementById('projectSwitcher');
    const list = HWLab.listProjects();
    if (switcher) {
      switcher.innerHTML = list.map((p) =>
        `<option value="${HWLab.escapeHtml(p.id)}">${HWLab.escapeHtml(p.meta?.switcherLabel || p.meta?.title || p.id)}</option>`
      ).join('');
      switcher.addEventListener('change', (e) => {
        loadProject(e.target.value);
        const p = HWLab.state.project;
        if (p) showToast(`Switched project → ${p.meta?.title || p.id}`);
      });
    }

    document.querySelectorAll('.view-btn').forEach((btn) => {
      btn.addEventListener('click', () => setViewMode(btn.dataset.view));
    });

    const btnZIn = document.getElementById('btn2dZoomIn');
    const btnZOut = document.getElementById('btn2dZoomOut');
    const btnZReset = document.getElementById('btn2dZoomReset');
    if (btnZIn) btnZIn.addEventListener('click', () => apply2dZoom(zoom2dPct + 30));
    if (btnZOut) btnZOut.addEventListener('click', () => apply2dZoom(zoom2dPct - 30));
    if (btnZReset) btnZReset.addEventListener('click', () => apply2dZoom(100));

    const idxCb = document.getElementById('togglePartIndices');
    if (idxCb) {
      idxCb.addEventListener('change', (e) => {
        HWLab.state.showPartIndices = e.target.checked;
        HWLab.renderBoard();
      });
    }

    if (HWLab.Inspector) HWLab.Inspector.init();
    if (HWLab.Tutorial) HWLab.Tutorial.init();

    // Respect ?project=<id> query parameter if provided
    let initialId = list[0]?.id;
    try {
      const params = new URLSearchParams(window.location.search);
      const q = params.get('project');
      if (q && HWLab.getProject(q)) initialId = q;
    } catch (_) {}

    if (initialId) loadProject(initialId);

    if (!loopStarted) {
      loopStarted = true;
      requestAnimationFrame(animateLoop);
    }
  }

  HWLab.Shell = {
    boot,
    loadProject,
    setVariant,
    setViewMode,
    setNetLayerStates,
    showToast,
  };
})(window.HWLab);
