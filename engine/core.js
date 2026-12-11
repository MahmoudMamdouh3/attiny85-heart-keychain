(function (global) {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const ALPHA_ROWS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

  const projects = new Map();
  const projectOrder = [];
  const plugins = new Map();

  const state = {
    projectId: null,
    project: null,
    plugin: null,
    variantId: null,
    viewMode: 'front', // 'front' | 'back' | 'xray' | 'world'
    layers: { clearance: false },
    toggles3d: {},
    showPartIndices: true,
    tutorialMode: false,
    tutorialStepId: 99,
    pinnedItem: null,
    hoveredItem: null,
    pluginState: {},
  };

  function registerProject(manifest) {
    if (!manifest || !manifest.id) {
      throw new Error('HWLab.registerProject requires a manifest with an id');
    }
    if (!projects.has(manifest.id)) {
      projectOrder.push(manifest.id);
    }
    projects.set(manifest.id, manifest);
    return manifest;
  }

  function registerPlugin(projectId, pluginObj) {
    plugins.set(projectId, pluginObj);
    return pluginObj;
  }

  function getProject(id) {
    return projects.get(id) || null;
  }

  function getPlugin(id) {
    return plugins.get(id) || null;
  }

  function listProjects() {
    return projectOrder.map((id) => projects.get(id));
  }

  // -------------------------------------------------------------------------
  // COLOR & DOM HELPERS
  // -------------------------------------------------------------------------
  function el(tag, attrs = {}, parent = null) {
    const node = document.createElementNS(SVG_NS, tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v !== undefined && v !== null) node.setAttribute(k, String(v));
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hexToRgb01(hex) {
    if (Array.isArray(hex)) return hex;
    const clean = String(hex || '#94a3b8').replace('#', '').trim();
    const full = clean.length === 3
      ? clean.split('').map((c) => c + c).join('')
      : clean.padEnd(6, '0').slice(0, 6);
    const n = parseInt(full, 16);
    if (Number.isNaN(n)) return [0.58, 0.64, 0.72];
    return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
  }

  // -------------------------------------------------------------------------
  // GENERIC BOARD METRICS & COORDINATE CONVERTERS (ANY COLS x ROWS)
  // -------------------------------------------------------------------------
  function getBoardMetrics(board) {
    const cols = board.cols;
    const rows = board.rows;
    const pitchMm = board.pitchMm || 2.54;
    const widthMm = board.widthMm || cols * pitchMm;
    const heightMm = board.heightMm || rows * pitchMm;
    const thicknessMm = board.thicknessMm || 1.6;
    const halfT = thicknessMm / 2;

    // 2D SVG pitch scaled cleanly to fit any board size inside a legible viewport
    // Small boards (<=16 cols) use 28 px/hole; medium/large boards (e.g. 31x46) scale smoothly
    const svgPitch = cols <= 16 ? 28 : Math.max(15, Math.min(24, Math.round(520 / (cols + 3))));
    const pxPerMm = svgPitch / pitchMm;
    const boardW = Math.round(widthMm * pxPerMm);
    const boardH = Math.round(heightMm * pxPerMm);
    const gridW = (cols - 1) * svgPitch;
    const gridH = (rows - 1) * svgPitch;
    const marginX = (boardW - gridW) / 2;
    const marginY = (boardH - gridH) / 2;
    const padLeft = Math.max(36, Math.round(svgPitch * 1.45));
    const padRight = Math.max(36, Math.round(svgPitch * 1.45));
    const padTop = board.keychainRing ? 108 : Math.max(36, Math.round(svgPitch * 1.6));
    const padBottom = Math.max(26, Math.round(svgPitch * 1.1));

    const viewBoxW = Math.round(padLeft + boardW + padRight);
    const viewBoxH = Math.round(padTop + boardH + padBottom);

    return {
      cols,
      rows,
      pitchMm,
      widthMm,
      heightMm,
      thicknessMm,
      halfT,
      padOdMm: board.padOdMm || 1.70,
      padIdMm: board.padIdMm || 1.00,
      svgPitch,
      pxPerMm,
      x: padLeft,
      y: padTop,
      marginX,
      marginY,
      w: boardW,
      h: boardH,
      viewBoxW,
      viewBoxH,
    };
  }

  function holePos2D(board, col, row, viewMode = state.viewMode) {
    const m = getBoardMetrics(board);
    const mCol = viewMode === 'back' ? (m.cols + 1 - col) : col;
    return {
      x: m.x + m.marginX + (mCol - 1) * m.svgPitch,
      y: m.y + m.marginY + (row - 1) * m.svgPitch,
    };
  }

  function holePos3D(board, col, row) {
    const pitch = board.pitchMm || 2.54;
    const cx = (board.cols + 1) / 2;
    const cy = (board.rows + 1) / 2;
    return {
      x: (col - cx) * pitch,
      y: (cy - row) * pitch,
    };
  }

  function mmX(board, col) {
    return (col - (board.cols + 1) / 2) * (board.pitchMm || 2.54);
  }

  function mmY(board, row) {
    return ((board.rows + 1) / 2 - row) * (board.pitchMm || 2.54);
  }

  function distMm(board, a, b) {
    const pitch = board.pitchMm || 2.54;
    const ac = Array.isArray(a) ? a[0] : a.col;
    const ar = Array.isArray(a) ? a[1] : a.row;
    const bc = Array.isArray(b) ? b[0] : b.col;
    const br = Array.isArray(b) ? b[1] : b.row;
    return Math.hypot((ac - bc) * pitch, (ar - br) * pitch);
  }

  // -------------------------------------------------------------------------
  // GENERIC SILKSCREEN COORDINATE FORMATTERS
  // -------------------------------------------------------------------------
  function fmtCol(board, col, side = 'front') {
    const silk = board.silkscreen || {};
    const cInt = Math.round(col);
    if (side === 'back' && silk.backColQuirks && silk.backColQuirks[String(cInt)]) {
      return silk.backColQuirks[String(cInt)];
    }
    if (Array.isArray(silk.colLabels) && silk.colLabels[cInt - 1] !== undefined) {
      return silk.colLabels[cInt - 1];
    }
    const digits = silk.padDigits || 2;
    return String(cInt).padStart(digits, '0');
  }

  function fmtRow(board, row, side = 'front') {
    const silk = board.silkscreen || {};
    const rInt = Math.round(row);
    if (side === 'back' && Array.isArray(silk.backRowLabels) && silk.backRowLabels[rInt - 1] !== undefined) {
      return silk.backRowLabels[rInt - 1];
    }
    if (Array.isArray(silk.frontRowLabels) && silk.frontRowLabels[rInt - 1] !== undefined) {
      return silk.frontRowLabels[rInt - 1];
    }
    if (silk.style === 'py-alpha-num') {
      const idx = side === 'back' ? (board.rows - rInt) : (rInt - 1);
      return ALPHA_ROWS[idx] || String(rInt).padStart(2, '0');
    }
    const digits = silk.padDigits || 2;
    return String(rInt).padStart(digits, '0');
  }

  function hasReversedBackRows(board) {
    const silk = board.silkscreen || {};
    if (silk.style === 'py-alpha-num') return true;
    if (Array.isArray(silk.backRowLabels) && Array.isArray(silk.frontRowLabels)) {
      return silk.backRowLabels[0] !== silk.frontRowLabels[0];
    }
    return Boolean(silk.hasRefColumnOnBack);
  }

  function fmtHole(board, col, row, side = 'front') {
    const silk = board.silkscreen || {};
    const cStr = fmtCol(board, col, 'front'); // logical col number
    const rStr = fmtRow(board, row, side);
    if (silk.style === 'py-alpha-num') {
      return `${cStr}${rStr}`;
    }
    const cPref = silk.colPrefix !== undefined ? silk.colPrefix : 'C';
    const rPref = silk.rowPrefix !== undefined ? silk.rowPrefix : 'R';
    return `${cPref}${cStr},${rPref}${rStr}`;
  }

  function fmtHoleDual(board, col, row, isBackView = false) {
    const frontTxt = fmtHole(board, col, row, 'front');
    if (isBackView && hasReversedBackRows(board)) {
      const backTxt = fmtHole(board, col, row, 'back');
      return `${frontTxt} (Back ${backTxt})`;
    }
    return frontTxt;
  }

  function fmtHoleDualHtml(board, col, row, isBackView = false) {
    const frontTxt = fmtHole(board, col, row, 'front');
    if (isBackView && hasReversedBackRows(board)) {
      const backTxt = fmtHole(board, col, row, 'back');
      return `${frontTxt} <span class="text-amber-300/90">[Back ${backTxt}]</span>`;
    }
    return frontTxt;
  }

  // -------------------------------------------------------------------------
  // VARIANT / VISIBILITY / PAD OCCUPANCY RESOLVERS
  // -------------------------------------------------------------------------
  function matchesVariant(itemVariant, activeVariantId) {
    if (!itemVariant) return true;
    if (Array.isArray(itemVariant)) return itemVariant.includes(activeVariantId);
    return itemVariant === activeVariantId;
  }

  function matchesOptionalGroup(itemGroup, toggles3d, layers) {
    if (!itemGroup) return true;
    if (toggles3d && Object.prototype.hasOwnProperty.call(toggles3d, itemGroup)) {
      return Boolean(toggles3d[itemGroup]);
    }
    if (layers && Object.prototype.hasOwnProperty.call(layers, itemGroup)) {
      return Boolean(layers[itemGroup]);
    }
    return true;
  }

  function getActiveParts(project = state.project, variantId = state.variantId, toggles3d = state.toggles3d, layers = state.layers) {
    if (!project || !Array.isArray(project.parts)) return [];
    return project.parts.filter((p) =>
      matchesVariant(p.variant, variantId) && matchesOptionalGroup(p.optionalGroup, toggles3d, layers)
    );
  }

  function getActiveBridges(project = state.project, variantId = state.variantId) {
    if (!project || !Array.isArray(project.frontBridges)) return [];
    return project.frontBridges.filter((b) => matchesVariant(b.variant, variantId));
  }

  function getActiveWires(project = state.project, variantId = state.variantId, toggles3d = state.toggles3d, layers = state.layers) {
    if (!project || !Array.isArray(project.wires)) return [];
    return project.wires.filter((w) =>
      matchesVariant(w.variant, variantId) && matchesOptionalGroup(w.optionalGroup, toggles3d, layers)
    );
  }

  function buildPadLookup(project = state.project, variantId = state.variantId, toggles3d = state.toggles3d, layers = state.layers) {
    const map = new Map();
    if (!project) return map;
    const parts = getActiveParts(project, variantId, toggles3d, layers);
    for (const part of parts) {
      const shortName = part.shortName || part.name || part.id;
      for (const pin of (part.pins || [])) {
        if (!pin.coord || pin.coord.length < 2) continue;
        const key = `${Math.round(pin.coord[0])},${Math.round(pin.coord[1])}`;
        const label = `${shortName} ${pin.label} (${fmtHole(project.board, pin.coord[0], pin.coord[1], 'front')})`;
        if (!map.has(key)) {
          map.set(key, {
            key,
            coord: [Math.round(pin.coord[0]), Math.round(pin.coord[1])],
            label,
            entries: [],
          });
        }
        map.get(key).entries.push({ part, pin });
      }
    }
    return map;
  }

  function getNetMeta(project, netId) {
    if (!project || !Array.isArray(project.nets)) return null;
    return project.nets.find((n) => n.id === netId) || null;
  }

  function getDefaultVariantId(project) {
    if (!project || !Array.isArray(project.variants) || !project.variants.length) return null;
    const def = project.variants.find((v) => v.default);
    return (def || project.variants[0]).id;
  }

  const HWLab = {
    SVG_NS,
    state,
    registerProject,
    registerPlugin,
    getProject,
    getPlugin,
    listProjects,
    el,
    escapeHtml,
    hexToRgb01,
    getBoardMetrics,
    holePos2D,
    holePos3D,
    mmX,
    mmY,
    distMm,
    fmtCol,
    fmtRow,
    hasReversedBackRows,
    fmtHole,
    fmtHoleDual,
    fmtHoleDualHtml,
    matchesVariant,
    matchesOptionalGroup,
    getActiveParts,
    getActiveBridges,
    getActiveWires,
    buildPadLookup,
    getNetMeta,
    getDefaultVariantId,
  };

  global.HWLab = HWLab;
})(typeof window !== 'undefined' ? window : globalThis);
