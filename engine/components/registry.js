(function (HWLab) {
  'use strict';

  // =========================================================================
  // PLUGGABLE COMPONENT LIBRARY REGISTRY (2D SVG + 3D WEBGL FOOTPRINTS)
  // Any hardware project references components by `part.type`.
  // New component footprints can be added here OR registered dynamically by
  // a project plugin via HWLab.Components.register('my-sensor', { ... }).
  // =========================================================================
  const registry = new Map();

  function register(type, def) {
    if (!type || !def) throw new Error('Component registration requires (type, def)');
    registry.set(type, {
      type,
      category: def.category || 'generic',
      label: def.label || type,
      render2D: def.render2D || defaultRender2D,
      render3D: def.render3D || defaultRender3D,
    });
  }

  function get(type) {
    return registry.get(type) || {
      type: type || 'unknown',
      category: 'generic',
      label: type || 'Generic Part',
      render2D: defaultRender2D,
      render3D: defaultRender3D,
    };
  }

  function list() {
    return Array.from(registry.values()).map((c) => ({
      type: c.type,
      category: c.category,
      label: c.label,
    }));
  }

  // Fallback 2D renderer so ANY unknown custom component still draws cleanly from its pins/bounds!
  function defaultRender2D(ctx2d, part) {
    const { g, board, viewMode, el, holePos2D, bindPartEvents } = ctx2d;
    const pins = part.pins || [];
    if (!pins.length) return;

    const pts = pins.map((p) => holePos2D(board, p.coord[0], p.coord[1], viewMode));
    const xs = pts.map((p) => p.x);
    const ys = pts.map((p) => p.y);
    const pad = Math.max(8, ctx2d.metrics.svgPitch * 0.42);
    const minX = Math.min(...xs) - pad;
    const maxX = Math.max(...xs) + pad;
    const minY = Math.min(...ys) - pad;
    const maxY = Math.max(...ys) + pad;

    const grp = el('g', { class: 'svg-interactive hw-part-group', 'data-part-id': part.id }, g);
    el('rect', {
      x: minX,
      y: minY,
      width: Math.max(16, maxX - minX),
      height: Math.max(16, maxY - minY),
      rx: 5,
      fill: part.props?.fill || '#1e293b',
      stroke: part.props?.stroke || '#64748b',
      'stroke-width': 1.4,
      filter: 'url(#compShadow)',
    }, grp);

    pts.forEach((pt) => {
      el('circle', { cx: pt.x, cy: pt.y, r: Math.max(2.5, ctx2d.metrics.svgPitch * 0.14), fill: '#e2e8f0', stroke: '#475569', 'stroke-width': 0.8 }, grp);
    });

    const lbl = el('text', {
      x: (minX + maxX) / 2,
      y: (minY + maxY) / 2 + 3,
      'text-anchor': 'middle',
      fill: '#e2e8f0',
      'font-family': 'JetBrains Mono, monospace',
      'font-size': Math.max(6.5, Math.min(9.5, ctx2d.metrics.svgPitch * 0.34)),
      'font-weight': 700,
    }, grp);
    lbl.textContent = part.shortName || part.id;
    bindPartEvents(grp, part);
  }

  // Fallback 3D renderer so ANY unknown custom component still renders cleanly in 3D CAD!
  function defaultRender3D(ctx3d, part) {
    const { board, mmX, mmY, halfT, addBox, addSolderFillet, registerHit, explodeOffset } = ctx3d;
    const pins = part.pins || [];
    if (!pins.length) return;
    const dir = part.side === 'back' ? -1 : 1;
    const zEx = explodeOffset(part);
    const xs = pins.map((p) => mmX(board, p.coord[0]));
    const ys = pins.map((p) => mmY(board, p.coord[1]));
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2;
    const cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    const w = Math.max(4.5, Math.max(...xs) - Math.min(...xs) + 3.0);
    const h = Math.max(4.5, Math.max(...ys) - Math.min(...ys) + 3.0);
    const depth = (part.props && part.props.depthMm) || 4.0;
    const col = HWLab.hexToRgb01((part.props && part.props.fill) || '#334155');
    const zBase = dir * halfT + zEx;

    addBox(cx, cy, zBase + dir * (depth / 2), w, h, depth, col, { metal: 0.12 });
    pins.forEach((p) => {
      const px = mmX(board, p.coord[0]);
      const py = mmY(board, p.coord[1]);
      addSolderFillet(px, py, -dir * halfT, -dir, 0.72, 0.62, p.coord);
    });
    registerHit(cx, cy, zBase + dir * (depth / 2), Math.max(w, h) * 0.55, part);
  }

  HWLab.Components = {
    register,
    get,
    list,
  };
})(window.HWLab);
