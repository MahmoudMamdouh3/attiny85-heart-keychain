(function (HWLab) {
  'use strict';

  // =========================================================================
  // HARDWARE LAB — PROJECT-AGNOSTIC 0.01 mm 3D PERFBOARD CAD ENGINE
  // Zero-dependency WebGL 1.0 (smooth-normal PBR/Blinn-Phong + point lights +
  // Z-buffered silkscreen) + Canvas 2D software 3D fallback.
  // Drives ANY project.json board, component library footprints, zero-gap
  // parametric wire routing, dynamic explode layers, Ghost PCB & picking!
  // =========================================================================
  const AWG_SPECS = {
    26: { od: 0.78, core: 0.405, strip: 0.95 },
    28: { od: 0.66, core: 0.321, strip: 0.90 },
    30: { od: 0.55, core: 0.255, strip: 0.85 },
  };

  const worldState = {
    active: false,
    initialized: false,
    backend: 'canvas2d',
    yaw: 0.44,
    pitch: 0.26,
    dist: 124,
    baseDist: 124,
    minDist: 10,
    maxDist: 220,
    targetX: 0,
    targetY: 0,
    targetZ: 0,
    goalYaw: 0.44,
    goalPitch: 0.26,
    goalDist: 124,
    goalTx: 0,
    goalTy: 0,
    goalTz: 0,
    explode: 0,
    ambientLight: 0.55,
    godRays: true,
    ghostPcb: false,
    autoSpin: false,
    dragging: false,
    dragMode: 'orbit',
    dragMoved: false,
    lastX: 0,
    lastY: 0,
    hoveredHit: null,
    hoveredWire: null,
    pinnedWire: null,
    sceneDirty: true,
    silkDirty: true,
    activePreset: 'iso',
    autoHidLayers: {},
  };

  let opaqueTris = [];
  let transTris = [];
  let ledAnchors = [];
  let hitTargets = [];
  let wireTargets = [];
  let hudLabels = [];

  // WebGL resources
  let gl = null;
  let glProg = null;
  let glSilkProg = null;
  let glBufOpaque = null;
  let glBufTrans = null;
  let glBufLed = null;
  let glBufSilkFront = null;
  let glBufSilkBack = null;
  let glTexSilkFront = null;
  let glTexSilkBack = null;
  let glCountOpaque = 0;
  let glCountTrans = 0;
  let glDynamicLeds = [];
  let glLedData = null;

  let mainCanvas = null;
  let ctx2d = null;
  let hudCanvas = null;
  let hudCtx = null;

  let viewMat = new Float32Array(16);
  let projMat = new Float32Array(16);
  let mvpMat = new Float32Array(16);
  let camPos = [0, 0, 124];
  let vpW = 640;
  let vpH = 580;

  // -------------------------------------------------------------------------
  // MATRIX & VECTOR MATH
  // -------------------------------------------------------------------------
  function cross3(ax, ay, az, bx, by, bz) {
    return [ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx];
  }

  function norm3(x, y, z) {
    const l = Math.hypot(x, y, z) || 1;
    return [x / l, y / l, z / l];
  }

  function makePerspective(out, fovRad, aspect, near, far) {
    const f = 1.0 / Math.tan(fovRad / 2);
    const nf = 1 / (near - far);
    out.fill(0);
    out[0] = f / aspect;
    out[5] = f;
    out[10] = (far + near) * nf;
    out[11] = -1;
    out[14] = (2 * far * near) * nf;
  }

  function makeLookAt(out, ex, ey, ez, tx, ty, tz, ux, uy, uz) {
    let [zx, zy, zz] = norm3(ex - tx, ey - ty, ez - tz);
    let [xx, xy, xz] = cross3(ux, uy, uz, zx, zy, zz);
    [xx, xy, xz] = norm3(xx, xy, xz);
    const [yx, yy, yz] = cross3(zx, zy, zz, xx, xy, xz);
    out[0] = xx; out[4] = xy; out[8] = xz; out[12] = -(xx * ex + xy * ey + xz * ez);
    out[1] = yx; out[5] = yy; out[9] = yz; out[13] = -(yx * ex + yy * ey + yz * ez);
    out[2] = zx; out[6] = zy; out[10] = zz; out[14] = -(zx * ex + zy * ey + zz * ez);
    out[3] = 0;  out[7] = 0;  out[11] = 0;  out[15] = 1;
  }

  function mulMat4(out, a, b) {
    for (let c = 0; c < 4; c++) {
      const c4 = c * 4;
      const b0 = b[c4], b1 = b[c4 + 1], b2 = b[c4 + 2], b3 = b[c4 + 3];
      out[c4]     = a[0] * b0 + a[4] * b1 + a[8]  * b2 + a[12] * b3;
      out[c4 + 1] = a[1] * b0 + a[5] * b1 + a[9]  * b2 + a[13] * b3;
      out[c4 + 2] = a[2] * b0 + a[6] * b1 + a[10] * b2 + a[14] * b3;
      out[c4 + 3] = a[3] * b0 + a[7] * b1 + a[11] * b2 + a[15] * b3;
    }
  }

  function updateCameraMatrices() {
    const cp = Math.cos(worldState.pitch);
    const sp = Math.sin(worldState.pitch);
    const cy = Math.cos(worldState.yaw);
    const sy = Math.sin(worldState.yaw);
    const ex = worldState.targetX + worldState.dist * cp * sy;
    const ey = worldState.targetY + worldState.dist * sp;
    const ez = worldState.targetZ + worldState.dist * cp * cy;
    camPos = [ex, ey, ez];
    makeLookAt(viewMat, ex, ey, ez, worldState.targetX, worldState.targetY, worldState.targetZ, 0, 1, 0);
    makePerspective(projMat, (36 * Math.PI) / 180, Math.max(0.4, vpW / Math.max(1, vpH)), 0.8, 1200);
    mulMat4(mvpMat, projMat, viewMat);
  }

  function projectPoint(x, y, z) {
    const cx = mvpMat[0] * x + mvpMat[4] * y + mvpMat[8] * z + mvpMat[12];
    const cy = mvpMat[1] * x + mvpMat[5] * y + mvpMat[9] * z + mvpMat[13];
    const cz = mvpMat[2] * x + mvpMat[6] * y + mvpMat[10] * z + mvpMat[14];
    const cw = mvpMat[3] * x + mvpMat[7] * y + mvpMat[11] * z + mvpMat[15];
    if (cw <= 0.1) return { sx: -9999, sy: -9999, ndcZ: 2, depth: -1, scale: 0, visible: false };
    const invW = 1 / cw;
    const ndcX = cx * invW;
    const ndcY = cy * invW;
    const ndcZ = cz * invW;
    return {
      sx: (ndcX * 0.5 + 0.5) * vpW,
      sy: (0.5 - ndcY * 0.5) * vpH,
      ndcZ,
      depth: cw,
      scale: (projMat[5] * vpH * 0.5) * invW,
      visible: ndcZ >= -1 && ndcZ <= 1,
    };
  }

  // -------------------------------------------------------------------------
  // HIGH-PRECISION 3D MESH PRIMITIVES
  // -------------------------------------------------------------------------
  function targetList(opts) {
    return (opts && opts.alpha !== undefined && opts.alpha < 0.99) ? transTris : opaqueTris;
  }

  function pushTriSmooth(list, a, b, c, na, nb, nc, col, opts = {}) {
    const fn = norm3(na[0] + nb[0] + nc[0], na[1] + nb[1] + nc[1], na[2] + nb[2] + nc[2]);
    list.push({
      ax: a[0], ay: a[1], az: a[2],
      bx: b[0], by: b[1], bz: b[2],
      cx: c[0], cy: c[1], cz: c[2],
      nax: na[0], nay: na[1], naz: na[2],
      nbx: nb[0], nby: nb[1], nbz: nb[2],
      ncx: nc[0], ncy: nc[1], ncz: nc[2],
      nx: fn[0], ny: fn[1], nz: fn[2],
      r: col[0], g: col[1], b: col[2],
      a: opts.alpha !== undefined ? opts.alpha : 1.0,
      em: opts.emissive || opts.em || 0,
      metal: opts.metal || 0,
      ledIdx: opts.ledIdx !== undefined ? opts.ledIdx : -1,
    });
  }

  function pushTri(list, ax, ay, az, bx, by, bz, cx, cy, cz, col, opts = {}) {
    const ux = bx - ax, uy = by - ay, uz = bz - az;
    const vx = cx - ax, vy = cy - ay, vz = cz - az;
    const n = norm3(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx);
    pushTriSmooth(list, [ax, ay, az], [bx, by, bz], [cx, cy, cz], n, n, n, col, opts);
  }

  function addQuad(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, col, opts = {}) {
    const list = targetList(opts);
    pushTri(list, ax, ay, az, bx, by, bz, cx, cy, cz, col, opts);
    pushTri(list, ax, ay, az, cx, cy, cz, dx, dy, dz, col, opts);
  }

  function addBox(cx, cy, cz, sx, sy, sz, col, opts = {}) {
    const hx = sx / 2, hy = sy / 2, hz = sz / 2;
    const x0 = cx - hx, x1 = cx + hx;
    const y0 = cy - hy, y1 = cy + hy;
    const z0 = cz - hz, z1 = cz + hz;
    addQuad(x0, y0, z1, x1, y0, z1, x1, y1, z1, x0, y1, z1, col, opts);
    addQuad(x1, y0, z0, x0, y0, z0, x0, y1, z0, x1, y1, z0, col, opts);
    addQuad(x0, y1, z1, x1, y1, z1, x1, y1, z0, x0, y1, z0, col, opts);
    addQuad(x0, y0, z0, x1, y0, z0, x1, y0, z1, x0, y0, z1, col, opts);
    addQuad(x1, y0, z1, x1, y0, z0, x1, y1, z0, x1, y1, z1, col, opts);
    addQuad(x0, y0, z0, x0, y0, z1, x0, y1, z1, x0, y1, z0, col, opts);
  }

  function addBevelBox(cx, cy, cz, sx, sy, sz, bevel, col, opts = {}) {
    const b = Math.min(bevel, sx * 0.2, sy * 0.2, sz * 0.35);
    const ix = sx - 2 * b, iy = sy - 2 * b;
    const hz = sz / 2, hzm = hz - b;
    addBox(cx, cy, cz, sx, sy, sz - 2 * b, col, opts);
    const addCap = (zInner, zOuter, flip) => {
      const ox0 = cx - sx / 2, ox1 = cx + sx / 2, oy0 = cy - sy / 2, oy1 = cy + sy / 2;
      const ix0 = cx - ix / 2, ix1 = cx + ix / 2, iy0 = cy - iy / 2, iy1 = cy + iy / 2;
      if (!flip) {
        addQuad(ix0, iy0, zOuter, ix1, iy0, zOuter, ix1, iy1, zOuter, ix0, iy1, zOuter, col, opts);
        addQuad(ox0, oy0, zInner, ox1, oy0, zInner, ix1, iy0, zOuter, ix0, iy0, zOuter, col, opts);
        addQuad(ox1, oy0, zInner, ox1, oy1, zInner, ix1, iy1, zOuter, ix1, iy0, zOuter, col, opts);
        addQuad(ox1, oy1, zInner, ox0, oy1, zInner, ix0, iy1, zOuter, ix1, iy1, zOuter, col, opts);
        addQuad(ox0, oy1, zInner, ox0, oy0, zInner, ix0, iy0, zOuter, ix0, iy1, zOuter, col, opts);
      } else {
        addQuad(ix1, iy0, zOuter, ix0, iy0, zOuter, ix0, iy1, zOuter, ix1, iy1, zOuter, col, opts);
        addQuad(ox1, oy0, zInner, ox0, oy0, zInner, ix0, iy0, zOuter, ix1, iy0, zOuter, col, opts);
        addQuad(ox1, oy1, zInner, ox1, oy0, zInner, ix1, iy0, zOuter, ix1, iy1, zOuter, col, opts);
        addQuad(ox0, oy1, zInner, ox1, oy1, zInner, ix1, iy1, zOuter, ix0, iy1, zOuter, col, opts);
        addQuad(ox0, oy0, zInner, ox0, oy1, zInner, ix0, iy1, zOuter, ix0, iy0, zOuter, col, opts);
      }
    };
    addCap(cz + hzm, cz + hz, false);
    addCap(cz - hzm, cz - hz, true);
  }

  function addCylinder(x0, y0, z0, x1, y1, z1, r0, r1, segs, col, opts = {}) {
    const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0;
    const len = Math.hypot(dx, dy, dz);
    if (len < 1e-4) return;
    const [ax, ay, az] = [dx / len, dy / len, dz / len];
    const up = Math.abs(az) < 0.9 ? [0, 0, 1] : [1, 0, 0];
    let [ux, uy, uz] = cross3(up[0], up[1], up[2], ax, ay, az);
    [ux, uy, uz] = norm3(ux, uy, uz);
    const [vx, vy, vz] = cross3(ax, ay, az, ux, uy, uz);

    const list = targetList(opts);
    const cap0 = opts.cap0 !== false;
    const cap1 = opts.cap1 !== false;
    const flatX = opts.flatChord !== undefined ? opts.flatChord : null;
    const flatAng = opts.flatAngle || 0;
    const cfa = Math.cos(flatAng), sfa = Math.sin(flatAng);
    const ring0 = [], ring1 = [], rNorms = [];
    const slope = (r0 - r1) / len;
    for (let i = 0; i < segs; i++) {
      const ang = (i / segs) * Math.PI * 2;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      let rx0 = ca * r0, ry0 = sa * r0;
      let rx1 = ca * r1, ry1 = sa * r1;
      if (flatX !== null) {
        const proj0 = rx0 * cfa + ry0 * sfa;
        if (proj0 > flatX) { rx0 -= (proj0 - flatX) * cfa; ry0 -= (proj0 - flatX) * sfa; }
        const proj1 = rx1 * cfa + ry1 * sfa;
        if (proj1 > flatX) { rx1 -= (proj1 - flatX) * cfa; ry1 -= (proj1 - flatX) * sfa; }
      }
      ring0.push([x0 + ux * rx0 + vx * ry0, y0 + uy * rx0 + vy * ry0, z0 + uz * rx0 + vz * ry0]);
      ring1.push([x1 + ux * rx1 + vx * ry1, y1 + uy * rx1 + vy * ry1, z1 + uz * rx1 + vz * ry1]);
      rNorms.push(norm3(ux * ca + vx * sa + ax * slope, uy * ca + vy * sa + ay * slope, uz * ca + vz * sa + az * slope));
    }
    const nCap0 = [-ax, -ay, -az];
    const nCap1 = [ax, ay, az];
    for (let i = 0; i < segs; i++) {
      const j = (i + 1) % segs;
      pushTriSmooth(list, ring0[i], ring0[j], ring1[j], rNorms[i], rNorms[j], rNorms[j], col, opts);
      pushTriSmooth(list, ring0[i], ring1[j], ring1[i], rNorms[i], rNorms[j], rNorms[i], col, opts);
      if (cap0 && r0 > 0.01) pushTriSmooth(list, [x0, y0, z0], ring0[j], ring0[i], nCap0, nCap0, nCap0, col, opts);
      if (cap1 && r1 > 0.01) pushTriSmooth(list, [x1, y1, z1], ring1[i], ring1[j], nCap1, nCap1, nCap1, col, opts);
    }
  }

  function addDiscZ(cx, cy, cz, r, normalSign, segs, col, opts = {}) {
    const list = targetList(opts);
    const n = [0, 0, normalSign >= 0 ? 1 : -1];
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      const p0 = [cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, cz];
      const p1 = [cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, cz];
      if (normalSign >= 0) pushTriSmooth(list, [cx, cy, cz], p0, p1, n, n, n, col, opts);
      else pushTriSmooth(list, [cx, cy, cz], p1, p0, n, n, n, col, opts);
    }
  }

  function addOvalPadZ(cx, cy, cz, rx, ry, normalSign, segs, col, opts = {}) {
    const list = targetList(opts);
    const n = [0, 0, normalSign >= 0 ? 1 : -1];
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      const p0 = [cx + Math.cos(a0) * rx, cy + Math.sin(a0) * ry, cz];
      const p1 = [cx + Math.cos(a1) * rx, cy + Math.sin(a1) * ry, cz];
      if (normalSign >= 0) pushTriSmooth(list, [cx, cy, cz], p0, p1, n, n, n, col, opts);
      else pushTriSmooth(list, [cx, cy, cz], p1, p0, n, n, n, col, opts);
    }
  }

  function addHexNutZ(cx, cy, z0, z1, acrossFlats, holeR, col, opts = {}) {
    const outerR = acrossFlats / Math.sqrt(3);
    addCylinder(cx, cy, z0, cx, cy, z1, outerR, outerR, 6, col, opts);
    if (holeR > 0) {
      addDiscZ(cx, cy, z0 - 0.02, holeR, -1, 10, [0.06, 0.08, 0.12]);
      addDiscZ(cx, cy, z1 + 0.02, holeR, 1, 10, [0.06, 0.08, 0.12]);
    }
  }

  function addDome(cx, cy, cz, r, stacks, slices, col, opts = {}) {
    const list = targetList(opts);
    for (let st = 0; st < stacks; st++) {
      const phi0 = (st / stacks) * (Math.PI / 2);
      const phi1 = ((st + 1) / stacks) * (Math.PI / 2);
      const sp0 = Math.sin(phi0), cp0 = Math.cos(phi0);
      const sp1 = Math.sin(phi1), cp1 = Math.cos(phi1);
      for (let sl = 0; sl < slices; sl++) {
        const t0 = (sl / slices) * Math.PI * 2;
        const t1 = ((sl + 1) / slices) * Math.PI * 2;
        const ct0 = Math.cos(t0), st0 = Math.sin(t0);
        const ct1 = Math.cos(t1), st1 = Math.sin(t1);
        const na = [ct0 * cp0, st0 * cp0, sp0], nb = [ct1 * cp0, st1 * cp0, sp0];
        const nc = [ct1 * cp1, st1 * cp1, sp1], nd = [ct0 * cp1, st0 * cp1, sp1];
        const a = [cx + na[0] * r, cy + na[1] * r, cz + na[2] * r];
        const b = [cx + nb[0] * r, cy + nb[1] * r, cz + nb[2] * r];
        const c = [cx + nc[0] * r, cy + nc[1] * r, cz + nc[2] * r];
        const d = [cx + nd[0] * r, cy + nd[1] * r, cz + nd[2] * r];
        pushTriSmooth(list, a, b, c, na, nb, nc, col, opts);
        if (st < stacks - 1) pushTriSmooth(list, a, c, d, na, nc, nd, col, opts);
      }
    }
  }

  function addSphere(cx, cy, cz, rx, ry, rz, stacks, slices, col, opts = {}) {
    const list = targetList(opts);
    for (let st = 0; st < stacks; st++) {
      const phi0 = -Math.PI / 2 + (st / stacks) * Math.PI;
      const phi1 = -Math.PI / 2 + ((st + 1) / stacks) * Math.PI;
      const sp0 = Math.sin(phi0), cp0 = Math.cos(phi0);
      const sp1 = Math.sin(phi1), cp1 = Math.cos(phi1);
      for (let sl = 0; sl < slices; sl++) {
        const t0 = (sl / slices) * Math.PI * 2;
        const t1 = ((sl + 1) / slices) * Math.PI * 2;
        const ct0 = Math.cos(t0), st0 = Math.sin(t0);
        const ct1 = Math.cos(t1), st1 = Math.sin(t1);
        const na = norm3(ct0 * cp0 / rx, st0 * cp0 / ry, sp0 / rz);
        const nb = norm3(ct1 * cp0 / rx, st1 * cp0 / ry, sp0 / rz);
        const nc = norm3(ct1 * cp1 / rx, st1 * cp1 / ry, sp1 / rz);
        const nd = norm3(ct0 * cp1 / rx, st0 * cp1 / ry, sp1 / rz);
        const a = [cx + ct0 * cp0 * rx, cy + st0 * cp0 * ry, cz + sp0 * rz];
        const b = [cx + ct1 * cp0 * rx, cy + st1 * cp0 * ry, cz + sp0 * rz];
        const c = [cx + ct1 * cp1 * rx, cy + st1 * cp1 * ry, cz + sp1 * rz];
        const d = [cx + ct0 * cp1 * rx, cy + st0 * cp1 * ry, cz + sp1 * rz];
        if (st > 0) pushTriSmooth(list, a, b, c, na, nb, nc, col, opts);
        if (st < stacks - 1) pushTriSmooth(list, a, c, d, na, nc, nd, col, opts);
      }
    }
  }

  function addTorus(cx, cy, cz, majorR, minorR, majorSegs, minorSegs, axis, col, opts = {}) {
    const list = targetList(opts);
    const pts = [], norms = [];
    for (let i = 0; i < majorSegs; i++) {
      const u = (i / majorSegs) * Math.PI * 2;
      const cu = Math.cos(u), su = Math.sin(u);
      const ring = [], nr = [];
      for (let j = 0; j < minorSegs; j++) {
        const v = (j / minorSegs) * Math.PI * 2;
        const cv = Math.cos(v), sv = Math.sin(v);
        const rr = majorR + minorR * cv;
        let px = rr * cu, py = rr * su, pz = minorR * sv;
        let nx = cv * cu, ny = cv * su, nz = sv;
        if (axis === 'yz') { [px, py, pz] = [pz, px, py]; [nx, ny, nz] = [nz, nx, ny]; }
        else if (axis === 'xz') { [px, py, pz] = [px, pz, py]; [nx, ny, nz] = [nx, nz, ny]; }
        ring.push([cx + px, cy + py, cz + pz]);
        nr.push([nx, ny, nz]);
      }
      pts.push(ring); norms.push(nr);
    }
    for (let i = 0; i < majorSegs; i++) {
      const i2 = (i + 1) % majorSegs;
      for (let j = 0; j < minorSegs; j++) {
        const j2 = (j + 1) % minorSegs;
        pushTriSmooth(list, pts[i][j], pts[i2][j], pts[i2][j2], norms[i][j], norms[i2][j], norms[i2][j2], col, opts);
        pushTriSmooth(list, pts[i][j], pts[i2][j2], pts[i][j2], norms[i][j], norms[i2][j2], norms[i][j2], col, opts);
      }
    }
  }

  function addSolderFilletRaw(px, py, zBoard, dirZ, rBase, height) {
    const solderCol = [0.85, 0.89, 0.94];
    const zMid = zBoard + dirZ * height * 0.48;
    const zTip = zBoard + dirZ * height;
    addCylinder(px, py, zBoard, px, py, zMid, rBase, rBase * 0.56, 10, solderCol, { metal: 0.92, cap0: false });
    addCylinder(px, py, zMid, px, py, zTip, rBase * 0.56, 0.24, 10, solderCol, { metal: 0.95, cap0: false });
  }

  function addTubePath(pts, radius, col, segs = 8, opts = {}) {
    if (!pts || pts.length < 2) return;
    const clean = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const prev = clean[clean.length - 1], cur = pts[i];
      if (Math.hypot(cur[0] - prev[0], cur[1] - prev[1], cur[2] - prev[2]) > 1e-4) clean.push(cur);
    }
    if (clean.length < 2) return;
    const baseCap0 = opts.cap0 !== false;
    const baseCap1 = opts.cap1 !== false;
    for (let i = 0; i < clean.length - 1; i++) {
      const a = clean[i], b = clean[i + 1];
      addCylinder(a[0], a[1], a[2], b[0], b[1], b[2], radius, radius, segs, col, {
        ...opts,
        cap0: i === 0 ? baseCap0 : false,
        cap1: i === clean.length - 2 ? baseCap1 : false,
      });
      if (i > 0) {
        const pPrev = clean[i - 1];
        const v1 = norm3(a[0] - pPrev[0], a[1] - pPrev[1], a[2] - pPrev[2]);
        const v2 = norm3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
        if (v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2] < 0.9995) {
          addSphere(a[0], a[1], a[2], radius * 1.003, radius * 1.003, radius * 1.003, 5, segs, col, opts);
        }
      }
    }
  }

  function computeCumDist3D(pts3) {
    const cumD = [0];
    for (let i = 1; i < pts3.length; i++) {
      cumD.push(cumD[i - 1] + Math.hypot(pts3[i][0] - pts3[i - 1][0], pts3[i][1] - pts3[i - 1][1], pts3[i][2] - pts3[i - 1][2]));
    }
    return cumD;
  }

  function samplePolyline3D(pts3, cumD, dTarget) {
    const n = pts3.length;
    if (dTarget <= 0) return pts3[0].slice();
    const total = cumD[n - 1];
    if (dTarget >= total) return pts3[n - 1].slice();
    for (let i = 0; i < n - 1; i++) {
      if (dTarget <= cumD[i + 1] + 1e-9) {
        const segL = cumD[i + 1] - cumD[i];
        const t = segL > 1e-6 ? Math.max(0, Math.min(1, (dTarget - cumD[i]) / segL)) : 0;
        const a = pts3[i], b = pts3[i + 1];
        return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
      }
    }
    return pts3[n - 1].slice();
  }

  function slicePolyline3D(pts3, cumD, dStart, dEnd) {
    const total = cumD[cumD.length - 1];
    const s = Math.max(0, Math.min(total, dStart));
    const e = Math.max(s, Math.min(total, dEnd));
    const out = [samplePolyline3D(pts3, cumD, s)];
    for (let i = 1; i < pts3.length - 1; i++) {
      if (cumD[i] > s + 1e-4 && cumD[i] < e - 1e-4) out.push(pts3[i].slice());
    }
    const pEnd = samplePolyline3D(pts3, cumD, e);
    const last = out[out.length - 1];
    if (Math.hypot(pEnd[0] - last[0], pEnd[1] - last[1], pEnd[2] - last[2]) > 1e-4) out.push(pEnd);
    return out;
  }

  function roundPolyline3D(pts3, bendR) {
    if (pts3.length <= 2) return pts3.slice();
    const out = [pts3[0].slice()];
    for (let i = 1; i < pts3.length - 1; i++) {
      const p0 = pts3[i - 1], p1 = pts3[i], p2 = pts3[i + 1];
      const v1 = [p0[0] - p1[0], p0[1] - p1[1], p0[2] - p1[2]];
      const v2 = [p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]];
      const l1 = Math.hypot(v1[0], v1[1], v1[2]), l2 = Math.hypot(v2[0], v2[1], v2[2]);
      if (l1 < 0.05 || l2 < 0.05) { out.push(p1.slice()); continue; }
      const r = Math.min(bendR, l1 * 0.42, l2 * 0.42);
      const q0 = [p1[0] + (v1[0] / l1) * r, p1[1] + (v1[1] / l1) * r, p1[2] + (v1[2] / l1) * r];
      const q2 = [p1[0] + (v2[0] / l2) * r, p1[1] + (v2[1] / l2) * r, p1[2] + (v2[2] / l2) * r];
      for (let s = 0; s <= 4; s++) {
        const t = s / 4, mt = 1 - t;
        out.push([
          mt * mt * q0[0] + 2 * mt * t * p1[0] + t * t * q2[0],
          mt * mt * q0[1] + 2 * mt * t * p1[1] + t * t * q2[1],
          mt * mt * q0[2] + 2 * mt * t * p1[2] + t * t * q2[2],
        ]);
      }
    }
    out.push(pts3[pts3.length - 1].slice());
    return out;
  }

  function addInsulatedLead(pts3Raw, jacketCol, stripStart, stripEnd, awg = 30) {
    const spec = AWG_SPECS[awg] || AWG_SPECS[30];
    const smooth = roundPolyline3D(pts3Raw, 1.35);
    const cumD = computeCumDist3D(smooth);
    const totalLen = cumD[cumD.length - 1];
    if (totalLen < 0.1) return;
    const rIns = spec.od / 2;
    const rCore = spec.core / 2;
    const metalCol = [0.87, 0.91, 0.96];
    const s0 = Math.min(stripStart, totalLen * 0.30);
    const s1 = Math.min(stripEnd, totalLen * 0.30);
    const overlap = 0.18;
    const jacketPts = slicePolyline3D(smooth, cumD, s0, totalLen - s1);
    if (jacketPts.length >= 2) addTubePath(jacketPts, rIns, jacketCol, 8, { metal: 0.12 });
    if (s0 > 0.02) {
      const bare0 = slicePolyline3D(smooth, cumD, 0, Math.min(totalLen, s0 + overlap));
      if (bare0.length >= 2) addTubePath(bare0, rCore * 1.05, metalCol, 6, { metal: 0.95 });
    }
    if (s1 > 0.02) {
      const bare1 = slicePolyline3D(smooth, cumD, Math.max(0, totalLen - s1 - overlap), totalLen);
      if (bare1.length >= 2) addTubePath(bare1, rCore * 1.05, metalCol, 6, { metal: 0.95 });
    }
  }

  function addBentLead(xBody, yBody, zBody, xHole, yHole, zHole, radius, metalCol) {
    const dx = xHole - xBody, dy = yHole - yBody;
    const lenXY = Math.hypot(dx, dy);
    const dz = zHole - zBody, lenZ = Math.abs(dz);
    const zDir = dz >= 0 ? 1 : -1;
    const rBend = Math.min(0.65, lenXY * 0.85, lenZ * 0.42);
    const pts = [[xBody, yBody, zBody]];
    if (lenXY > 0.05 && rBend > 0.05) {
      const ux = dx / lenXY, uy = dy / lenXY;
      const cxArc = xHole - ux * rBend, cyArc = yHole - uy * rBend, czArc = zBody + zDir * rBend;
      if (lenXY > rBend + 0.02) pts.push([cxArc, cyArc, zBody]);
      for (let k = 1; k <= 5; k++) {
        const ang = (k / 5) * (Math.PI / 2);
        pts.push([cxArc + ux * Math.sin(ang) * rBend, cyArc + uy * Math.sin(ang) * rBend, czArc - zDir * Math.cos(ang) * rBend]);
      }
    }
    pts.push([xHole, yHole, zHole]);
    addTubePath(pts, radius, metalCol, 10, { metal: 0.90 });
  }

  // -------------------------------------------------------------------------
  // ZERO-GAP PHYSICAL WIRE ROUTER (26 / 28 / 30 AWG + CROSSING ARCHES)
  // -------------------------------------------------------------------------
  function roundPolyline2D(pts2, bendR) {
    if (pts2.length <= 2) return pts2.slice();
    const out = [pts2[0]];
    for (let i = 1; i < pts2.length - 1; i++) {
      const p0 = pts2[i - 1], p1 = pts2[i], p2 = pts2[i + 1];
      const v1x = p0[0] - p1[0], v1y = p0[1] - p1[1];
      const v2x = p2[0] - p1[0], v2y = p2[1] - p1[1];
      const l1 = Math.hypot(v1x, v1y), l2 = Math.hypot(v2x, v2y);
      if (l1 < 0.05 || l2 < 0.05) { out.push(p1); continue; }
      const r = Math.min(bendR, l1 * 0.42, l2 * 0.42);
      const q0 = [p1[0] + (v1x / l1) * r, p1[1] + (v1y / l1) * r];
      const q2 = [p1[0] + (v2x / l2) * r, p1[1] + (v2y / l2) * r];
      for (let s = 0; s <= 4; s++) {
        const t = s / 4, mt = 1 - t;
        out.push([mt * mt * q0[0] + 2 * mt * t * p1[0] + t * t * q2[0], mt * mt * q0[1] + 2 * mt * t * p1[1] + t * t * q2[1]]);
      }
    }
    out.push(pts2[pts2.length - 1]);
    return out;
  }

  function resamplePolyline2D(pts2, stepMm) {
    const out = [pts2[0]];
    let totalLen = 0;
    for (let i = 0; i < pts2.length - 1; i++) {
      const a = pts2[i], b = pts2[i + 1];
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
      totalLen += d;
      const n = Math.max(1, Math.ceil(d / stepMm));
      for (let k = 1; k <= n; k++) {
        const t = k / n;
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
      }
    }
    return { pts: out, totalLen };
  }

  function distPointToSeg2D(px, py, ax, ay, bx, by) {
    const dx = bx - ax, dy = by - ay;
    const l2 = dx * dx + dy * dy;
    if (l2 < 1e-6) return Math.hypot(px - ax, py - ay);
    const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / l2));
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
  }

  function splitPolylineAtPads(poly, padLookup) {
    const segs = [];
    let cur = [poly[0]];
    for (let i = 1; i < poly.length; i++) {
      const pt = poly[i];
      cur.push(pt);
      const isInt = Math.abs(pt[0] - Math.round(pt[0])) < 0.01 && Math.abs(pt[1] - Math.round(pt[1])) < 0.01;
      const key = `${Math.round(pt[0])},${Math.round(pt[1])}`;
      if (i < poly.length - 1 && isInt && padLookup.has(key)) {
        segs.push(cur);
        cur = [pt];
      }
    }
    if (cur.length >= 2) segs.push(cur);
    return segs;
  }

  function routePhysicalWire(pts2Raw, meta, placedSegs2D, zBoardSurface, zExplodeOff, padLookup, passiveObstacles, backFilletKeys, board) {
    const spec = AWG_SPECS[meta.awg] || AWG_SPECS[30];
    const stepRes = board.cols > 22 ? 0.90 : 0.55;
    const rounded = roundPolyline2D(pts2Raw, 0.90);
    const { pts, totalLen } = resamplePolyline2D(rounded, stepRes);
    if (pts.length < 2 || totalLen < 0.1) return;

    const rIns = spec.od / 2;
    const rCore = spec.core / 2;
    const zFlat = zBoardSurface - rIns - 0.03 + zExplodeOff;
    const zSolder = zBoardSurface - 0.20 + zExplodeOff;

    const cumD = [0];
    for (let i = 1; i < pts.length; i++) {
      cumD.push(cumD[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    }

    const stripLen = Math.min(spec.strip, totalLen * 0.26);
    const smoothstep01 = (v) => { const t = Math.max(0, Math.min(1, v)); return t * t * (3 - 2 * t); };
    const startKey = `${Math.round(meta.c0)},${Math.round(meta.r0)}`;
    const endKey = `${Math.round(meta.c1)},${Math.round(meta.r1)}`;

    // Pass 1: crossing-arch lift
    const rawLifts = new Array(pts.length).fill(0);
    const crossOuter = spec.od + 0.33;
    const crossInner = spec.od * 0.50;
    const maxTotalLift = (spec.od + 0.04) * 2.5;
    const pStart2 = pts[0], pEnd2 = pts[pts.length - 1];
    for (let i = 0; i < pts.length; i++) {
      const [px, py] = pts[i];
      const dEdge = Math.min(cumD[i], totalLen - cumD[i]);
      const edgeFade = smoothstep01((dEdge - stripLen * 0.65) / 1.15);
      if (edgeFade <= 0.001) continue;
      let maxStack = 0;
      for (let s = 0; s < placedSegs2D.length; s++) {
        const seg = placedSegs2D[s];
        if (Math.hypot(px - pStart2[0], py - pStart2[1]) < 1.65 && (seg.startKey === startKey || seg.endKey === startKey)) continue;
        if (Math.hypot(px - pEnd2[0], py - pEnd2[1]) < 1.65 && (seg.startKey === endKey || seg.endKey === endKey)) continue;
        const dCross = distPointToSeg2D(px, py, seg.ax, seg.ay, seg.bx, seg.by);
        if (dCross < crossOuter) {
          const u = dCross <= crossInner ? 1.0 : (1.0 - (dCross - crossInner) / (crossOuter - crossInner));
          const neededZ = seg.z - (spec.od + 0.04) * smoothstep01(u);
          const lift = Math.min(maxTotalLift, Math.max(0, zFlat - neededZ)) * edgeFade;
          if (lift > maxStack) maxStack = lift;
        }
      }
      rawLifts[i] = maxStack;
    }

    // Pass 2: slope-limited relaxation
    let lifts = rawLifts.slice();
    const maxRisePerMm = 0.62;
    for (let i = 1; i < lifts.length; i++) lifts[i] = Math.max(lifts[i], lifts[i - 1] - maxRisePerMm * (cumD[i] - cumD[i - 1]));
    for (let i = lifts.length - 2; i >= 0; i--) lifts[i] = Math.max(lifts[i], lifts[i + 1] - maxRisePerMm * (cumD[i + 1] - cumD[i]));
    for (let i = 0; i < lifts.length; i++) {
      const dEdge = Math.min(cumD[i], totalLen - cumD[i]);
      lifts[i] *= smoothstep01((dEdge - stripLen * 0.50) / 1.05);
    }
    for (let pass = 0; pass < 2; pass++) {
      const next = lifts.slice();
      for (let i = 1; i < lifts.length - 1; i++) next[i] = lifts[i - 1] * 0.25 + lifts[i] * 0.50 + lifts[i + 1] * 0.25;
      lifts = next;
    }

    // Pass 3: 3D centerline + passive body clearance
    const pts3 = [];
    for (let i = 0; i < pts.length; i++) {
      let [px, py] = pts[i];
      const dEdge = Math.min(cumD[i], totalLen - cumD[i]);
      let z = zFlat - lifts[i];
      if (dEdge < stripLen) {
        z = zSolder + (z - zSolder) * smoothstep01(dEdge / Math.max(0.01, stripLen));
      }
      if (passiveObstacles && dEdge > stripLen + 0.25) {
        const bodyFade = smoothstep01((dEdge - stripLen - 0.25) / 0.80);
        for (let oi = 0; oi < passiveObstacles.length; oi++) {
          const ob = passiveObstacles[oi];
          if (py >= ob.y0 - rIns && py <= ob.y1 + rIns) {
            const dx = px - ob.cx, dz = z - ob.cz;
            const dist = Math.hypot(dx, dz), minClear = ob.r + rIns + 0.05;
            if (dist < minClear && Math.abs(dx) > 0.05) {
              const reqDx = Math.sqrt(Math.max(0, minClear * minClear - dz * dz));
              px += (ob.cx + Math.sign(dx) * reqDx - px) * bodyFade;
            }
          }
        }
      }
      pts3.push([px, py, z]);
    }

    const cumD3 = computeCumDist3D(pts3);
    const totalLen3 = cumD3[cumD3.length - 1];
    const stripLen3 = Math.min(spec.strip, totalLen3 * 0.26);

    for (let i = 0; i < pts3.length - 1; i++) {
      const a = pts3[i], b = pts3[i + 1];
      if (cumD3[i] >= stripLen3 * 0.85 && totalLen3 - cumD3[i + 1] >= stripLen3 * 0.85) {
        placedSegs2D.push({ ax: a[0], ay: a[1], bx: b[0], by: b[1], z: (a[2] + b[2]) / 2, startKey, endKey });
      }
    }

    // Zero-gap parametric split with +0.16 mm bare-copper overlap inside PVC sleeve!
    const metalCol = [0.87, 0.91, 0.96];
    const bareOverlap = Math.min(0.16, Math.max(0.06, (totalLen3 - 2 * stripLen3) * 0.25));
    const bareStartPts = slicePolyline3D(pts3, cumD3, 0, Math.min(totalLen3, stripLen3 + bareOverlap));
    const jacketPts = slicePolyline3D(pts3, cumD3, stripLen3, totalLen3 - stripLen3);
    const bareEndPts = slicePolyline3D(pts3, cumD3, Math.max(0, totalLen3 - stripLen3 - bareOverlap), totalLen3);

    const segs = board.cols > 22 ? 6 : 8;
    if (bareStartPts.length >= 2) addTubePath(bareStartPts, rCore, metalCol, 6, { metal: 0.95 });
    if (jacketPts.length >= 2) addTubePath(jacketPts, rIns, meta.col, segs, { metal: 0.12 });
    if (bareEndPts.length >= 2) addTubePath(bareEndPts, rCore, metalCol, 6, { metal: 0.95 });

    if (backFilletKeys) {
      if (!backFilletKeys.has(startKey)) {
        addSolderFilletRaw(pts3[0][0], pts3[0][1], zBoardSurface, -1, 0.74, 0.64);
        backFilletKeys.add(startKey);
      }
      if (!backFilletKeys.has(endKey)) {
        const last = pts3[pts3.length - 1];
        addSolderFilletRaw(last[0], last[1], zBoardSurface, -1, 0.74, 0.64);
        backFilletKeys.add(endKey);
      }
    }

    wireTargets.push({
      id: meta.id,
      net: meta.net,
      awg: meta.awg || 30,
      colorName: meta.colorName,
      colorHex: meta.colorHex,
      fromLabel: meta.fromLabel || padLookup.get(startKey)?.label || HWLab.fmtHole(board, meta.c0, meta.r0, 'front'),
      toLabel: meta.toLabel || padLookup.get(endKey)?.label || HWLab.fmtHole(board, meta.c1, meta.r1, 'front'),
      fromCoord: [meta.c0, meta.r0],
      toCoord: [meta.c1, meta.r1],
      lengthMm: totalLen3 + 2.0,
      notes: meta.notes || '',
      pts3,
    });
  }

  // -------------------------------------------------------------------------
  // GENERIC DATA-DRIVEN 3D SCENE BUILDER (WORKS ON ANY PROJECT.JSON!)
  // -------------------------------------------------------------------------
  function rebuildScene() {
    opaqueTris = [];
    transTris = [];
    ledAnchors = [];
    hitTargets = [];
    wireTargets = [];
    hudLabels = [];

    const state = HWLab.state;
    const project = state.project;
    if (!project) return;
    const board = project.board;
    const halfT = (board.thicknessMm || 1.6) / 2;
    const stepId = state.tutorialMode ? (state.tutorialStepId || 1) : 99;
    const ex = worldState.explode;

    const METAL_TIN = [0.82, 0.86, 0.91];
    const METAL_STEEL = [0.76, 0.80, 0.86];
    const METAL_GOLD = [0.86, 0.72, 0.36];

    const explodeMap = project.explodeLayers || {
      frontDisplay: 22.0,
      frontControls: 10.0,
      frontLeds: 15.5,
      backWires: -5.5,
      backParts: -10.5,
      backModules: -16.5,
      backChip: -19.0,
      backKapton: -22.0,
      backPower: -29.0,
      backArmor: -38.0,
    };

    const explodeOffset = (part) => {
      const layer = part.explodeLayer || (part.side === 'back' ? 'backParts' : 'frontControls');
      const val = explodeMap[layer] !== undefined ? explodeMap[layer] : (part.side === 'back' ? -10.5 : 10.0);
      return ex * val;
    };

    const backFilletKeys = new Set();
    const passiveObstacles = [];
    const addSolderFillet = (px, py, zBoard, dirZ, rBase, height, coord) => {
      addSolderFilletRaw(px, py, zBoard, dirZ, rBase, height);
      if (dirZ < 0 && coord) {
        backFilletKeys.add(`${Math.round(coord[0])},${Math.round(coord[1])}`);
      }
    };

    // --- 1. DOUBLE-SIDED FR-4 PERFBOARD SUBSTRATE ---
    const pcbAlpha = worldState.ghostPcb ? 0.28 : 1.0;
    const maskCol = HWLab.hexToRgb01(board.maskColor || '#08522d');
    const fr4CoreCol = [0.58, 0.54, 0.35];
    const hw = board.widthMm / 2;
    const hh = board.heightMm / 2;
    const nxSub = board.cols > 22 ? 8 : 10;
    const nySub = board.rows > 30 ? 12 : 14;
    const dxSub = board.widthMm / nxSub;
    const dySub = board.heightMm / nySub;

    for (let ix = 0; ix < nxSub; ix++) {
      const x0 = -hw + ix * dxSub, x1 = x0 + dxSub;
      for (let iy = 0; iy < nySub; iy++) {
        const y0 = -hh + iy * dySub, y1 = y0 + dySub;
        addQuad(x0, y0, halfT, x1, y0, halfT, x1, y1, halfT, x0, y1, halfT, maskCol, { alpha: pcbAlpha });
        addQuad(x1, y0, -halfT, x0, y0, -halfT, x0, y1, -halfT, x1, y1, -halfT, maskCol, { alpha: pcbAlpha });
      }
    }
    addQuad(-hw, hh, halfT, hw, hh, halfT, hw, hh, -halfT, -hw, hh, -halfT, fr4CoreCol, { alpha: pcbAlpha });
    addQuad(-hw, -hh, -halfT, hw, -hh, -halfT, hw, -hh, halfT, -hw, -hh, halfT, fr4CoreCol, { alpha: pcbAlpha });
    addQuad(hw, -hh, halfT, hw, -hh, -halfT, hw, hh, -halfT, hw, hh, halfT, fr4CoreCol, { alpha: pcbAlpha });
    addQuad(-hw, -hh, -halfT, -hw, -hh, halfT, -hw, hh, halfT, -hw, hh, -halfT, fr4CoreCol, { alpha: pcbAlpha });

    // Mounting holes
    (board.mountingHoles || []).forEach((mh) => {
      let mx, my;
      if (mh.col !== undefined && mh.row !== undefined) {
        mx = HWLab.mmX(board, mh.col);
        my = HWLab.mmY(board, mh.row);
      } else if (mh.corner) {
        const ox = hw - (mh.offsetMm || 2.5);
        const oy = hh - (mh.offsetMm || 2.5);
        mx = mh.corner.includes('L') ? -ox : ox;
        my = mh.corner.includes('T') ? oy : -oy;
      } else return;
      const rDrill = (mh.drillMm || 2.2) / 2;
      addDiscZ(mx, my, halfT + 0.04, rDrill, 1, 14, [0.02, 0.03, 0.06], { alpha: pcbAlpha });
      addDiscZ(mx, my, -halfT - 0.04, rDrill, -1, 14, [0.02, 0.03, 0.06], { alpha: pcbAlpha });
    });

    // Optional solid oval edge pads (e.g. PY-4cm*6cm board)
    if (board.silkscreen && board.silkscreen.ovalEdgePads) {
      for (let c = 2; c <= board.cols - 1; c++) {
        const px = HWLab.mmX(board, c);
        const my = hh - 2.5;
        [my, -my].forEach((py) => {
          addOvalPadZ(px, py, halfT + 0.03, 0.85, 1.45, 1, 12, METAL_TIN, { metal: 0.85, alpha: pcbAlpha });
          addOvalPadZ(px, py, -halfT - 0.03, 0.85, 1.45, -1, 12, METAL_TIN, { metal: 0.85, alpha: pcbAlpha });
        });
      }
    }

    // Plated HASL / Gold Through-Hole Pads
    const padLookup = HWLab.buildPadLookup();
    const totalHoles = board.cols * board.rows;
    const padSegs = totalHoles > 500 ? 8 : 10;
    const padR = (board.padOdMm || 1.70) / 2;
    const holeR = (board.padIdMm || 1.00) / 2;
    const padCol = board.padColor ? HWLab.hexToRgb01(board.padColor) : METAL_TIN;

    // On WebGL draw ALL plated pads; on software Canvas2D fallback for >500 holes, draw occupied pads in 3D + rest on silkscreen
    const drawAllPads3D = Boolean(gl) || totalHoles <= 500;
    for (let r = 1; r <= board.rows; r++) {
      const py = HWLab.mmY(board, r);
      for (let c = 1; c <= board.cols; c++) {
        if (!drawAllPads3D && !padLookup.has(`${c},${r}`)) continue;
        const px = HWLab.mmX(board, c);
        addDiscZ(px, py, halfT + 0.025, padR, 1, padSegs, padCol, { metal: 0.82, alpha: pcbAlpha });
        addDiscZ(px, py, halfT + 0.04, holeR, 1, padSegs, [0.04, 0.06, 0.09], { alpha: pcbAlpha });
        addDiscZ(px, py, -halfT - 0.025, padR, -1, padSegs, padCol, { metal: 0.82, alpha: pcbAlpha });
        addDiscZ(px, py, -halfT - 0.04, holeR, -1, padSegs, [0.04, 0.06, 0.09], { alpha: pcbAlpha });
      }
    }

    // Optional Keychain Ring
    if (board.keychainRing) {
      const kx = -(hw - 2.5);
      const ky = hh - 2.5;
      addTorus(kx, ky + 2.0, 0, 2.2, 0.44, 18, 8, 'yz', METAL_STEEL, { metal: 0.92 });
      for (let i = 0; i < 8; i++) addTorus(kx, ky + 5.0 + i * 1.45, 0, 2.75, 0.44, 20, 8, 'xz', METAL_STEEL, { metal: 0.94 });
      addTorus(kx + 1.2, ky + 25.5, 0.42, 9.2, 0.72, 32, 10, 'xy', [0.84, 0.88, 0.94], { metal: 0.96 });
      addTorus(kx + 1.2, ky + 25.5, -0.42, 9.2, 0.72, 32, 10, 'xy', [0.78, 0.82, 0.88], { metal: 0.94 });
    }

    // --- 2. FRONT BRIDGES ---
    HWLab.getActiveBridges().forEach((br) => {
      if (state.tutorialMode && stepId < (br.stepInstalled || 1)) return;
      const x1 = HWLab.mmX(board, br.from[0]), y1 = HWLab.mmY(board, br.from[1]);
      const x2 = HWLab.mmX(board, br.to[0]), y2 = HWLab.mmY(board, br.to[1]);
      addTubePath([[x1, y1, halfT + 0.22], [x2, y2, halfT + 0.22]], 0.28, METAL_TIN, 8, { metal: 0.94 });
      if (br.throughPost) {
        addSphere(x2, y2, halfT + 0.22, 0.28, 0.28, 0.28, 5, 8, METAL_TIN, { metal: 0.94 });
        addCylinder(x2, y2, halfT + 0.22, x2, y2, -halfT - 0.35, 0.25, 0.25, 8, METAL_TIN, { metal: 0.92 });
        addSolderFilletRaw(x2, y2, halfT, 1, 0.64, 0.42);
        addSolderFillet(x2, y2, -halfT, -1, 0.72, 0.60, br.to);
      }
    });

    // --- 3. RENDER ALL ACTIVE COMPONENTS FROM COMPONENT LIBRARY ---
    const ctx3d = {
      board,
      halfT,
      mmX: HWLab.mmX,
      mmY: HWLab.mmY,
      norm3,
      explodeOffset,
      stepId,
      toggles3d: state.toggles3d,
      state,
      plugin: state.plugin,
      addBox,
      addBevelBox,
      addCylinder,
      addSphere,
      addDome,
      addDiscZ,
      addOvalPadZ,
      addTorus,
      addHexNutZ,
      addTubePath,
      addBentLead,
      addSolderFillet,
      addInsulatedLead,
      addPassiveObstacle: (ob) => passiveObstacles.push(ob),
      registerHit: (x, y, z, r, item, action = 'comp') => hitTargets.push({ x, y, z, r, item, action }),
      registerLedAnchor: (anchor) => ledAnchors.push(anchor),
      registerHudLabel: (lbl) => hudLabels.push(lbl),
      METAL_TIN,
      METAL_STEEL,
      METAL_GOLD,
    };

    const activeParts = HWLab.getActiveParts();
    // Render electronic components first (registers fillets & passive obstacles) before power packs/enclosures
    const deferredTypes = new Set(['battery-cr2032-pack', 'battery-aa-pack', 'acrylic-armor']);
    activeParts.forEach((part) => {
      if (deferredTypes.has(part.type)) return;
      if (state.tutorialMode && stepId < (part.stepInstalled || 1)) return;
      HWLab.Components.get(part.type).render3D(ctx3d, part);
    });

    // --- 4. ZERO-GAP PHYSICAL POINT-TO-POINT WIRING ---
    const zWires = explodeOffset({ explodeLayer: 'backWires', side: 'back' });
    const placedSegs2D = [];
    const activeWires = HWLab.getActiveWires();
    activeWires.forEach((w) => {
      if (state.layers[w.net] === false) return;
      if (state.tutorialMode && stepId < (w.stepInstalled || 1)) return;
      if (!w.points || w.points.length < 2) return;

      const colorHex = w.color || HWLab.getNetMeta(project, w.net)?.color || '#94a3b8';
      const colRgb = HWLab.hexToRgb01(colorHex);
      const discreteSegs = w.splitAtPads === false ? [w.points] : splitPolylineAtPads(w.points, padLookup);
      discreteSegs.forEach((seg) => {
        const pts2 = seg.map(([c, r]) => [HWLab.mmX(board, c), HWLab.mmY(board, r)]);
        const first = seg[0], last = seg[seg.length - 1];
        routePhysicalWire(
          pts2,
          {
            id: w.id,
            net: w.net,
            awg: w.awg || 30,
            colorName: w.colorName || `${w.awg || 30}AWG`,
            colorHex,
            col: colRgb,
            fromLabel: discreteSegs.length === 1 ? w.fromLabel : null,
            toLabel: discreteSegs.length === 1 ? w.toLabel : null,
            notes: w.notes || '',
            c0: first[0], r0: first[1],
            c1: last[0], r1: last[1],
          },
          placedSegs2D,
          -halfT,
          zWires,
          padLookup,
          passiveObstacles,
          backFilletKeys,
          board
        );
      });
    });

    // --- 5. DEFERRED POWER PACKS & MECHANICAL ARMOR ---
    activeParts.forEach((part) => {
      if (!deferredTypes.has(part.type)) return;
      if (state.tutorialMode && stepId < (part.stepInstalled || 1) && part.type !== 'battery-cr2032-pack') return;
      HWLab.Components.get(part.type).render3D(ctx3d, part);
    });

    // Optional plugin 3D hook
    if (state.plugin && typeof state.plugin.afterBuildScene3D === 'function') {
      state.plugin.afterBuildScene3D(ctx3d);
    }

    // Re-sync pinned wire reference
    worldState.hoveredWire = null;
    if (worldState.pinnedWire) {
      const pw = worldState.pinnedWire;
      const matched = wireTargets.find((w) =>
        w.net === pw.net &&
        w.fromCoord[0] === pw.fromCoord?.[0] && w.fromCoord[1] === pw.fromCoord?.[1] &&
        w.toCoord[0] === pw.toCoord?.[0] && w.toCoord[1] === pw.toCoord?.[1]
      );
      worldState.pinnedWire = matched || null;
      updateWireReadout(worldState.pinnedWire);
    }

    if (gl) {
      if (worldState.silkDirty) {
        initSilkscreenTextures();
        worldState.silkDirty = false;
      }
      uploadWebGLBuffers();
    }
    worldState.sceneDirty = false;
  }

  // -------------------------------------------------------------------------
  // WEBGL 1.0 BACKEND + DYNAMIC SILKSCREEN TEXTURE GENERATOR
  // -------------------------------------------------------------------------
  function initWebGL(canvas) {
    const ctx = canvas.getContext('webgl', { antialias: true, alpha: true, preserveDrawingBuffer: false })
      || canvas.getContext('experimental-webgl', { antialias: true, alpha: true });
    if (!ctx) return false;
    gl = ctx;

    const vsSrc = `
      attribute vec3 aPos;
      attribute vec3 aNorm;
      attribute vec4 aCol;
      attribute vec2 aMat;
      uniform mat4 uMvp;
      varying vec3 vNorm;
      varying vec3 vWorldPos;
      varying vec4 vCol;
      varying vec2 vMat;
      void main() {
        gl_Position = uMvp * vec4(aPos, 1.0);
        vWorldPos = aPos;
        vNorm = aNorm;
        vCol = aCol;
        vMat = aMat;
      }
    `;
    const fsSrc = `
      precision mediump float;
      uniform vec3 uCamPos;
      uniform float uAmbient;
      uniform vec3 uLedPos[12];
      uniform vec3 uLedCol[12];
      varying vec3 vNorm;
      varying vec3 vWorldPos;
      varying vec4 vCol;
      varying vec2 vMat;
      void main() {
        vec3 N = normalize(vNorm);
        vec3 V = normalize(uCamPos - vWorldPos);
        if (dot(N, V) < 0.0) N = -N;

        float env = mix(0.05, 1.06, uAmbient);
        float metal = vMat.y;
        float shininess = mix(22.0, 68.0, metal);
        float specStrength = mix(0.18, 0.78, metal);

        vec3 L1 = normalize(vec3(0.48, 0.68, 0.82));
        vec3 L2 = normalize(vec3(-0.62, -0.32, -0.78));
        vec3 L3 = normalize(vec3(0.10, -0.80, 0.45));
        float d1 = max(dot(N, L1), 0.0);
        float d2 = max(dot(N, L2), 0.0);
        float d3 = max(dot(N, L3), 0.0);
        vec3 H1 = normalize(L1 + V);
        vec3 H2 = normalize(L2 + V);
        float s1 = pow(max(dot(N, H1), 0.0), shininess) * specStrength;
        float s2 = pow(max(dot(N, H2), 0.0), shininess * 0.8) * specStrength * 0.55;
        float rim = pow(1.0 - max(dot(N, V), 0.0), 2.8) * mix(0.14, 0.34, metal) * mix(0.22, 1.0, uAmbient);
        vec3 specCol = mix(vec3(1.0), vCol.rgb * 1.15, metal * 0.65);

        vec3 studioLit = vCol.rgb * (0.24 + d1 * 0.64 + d2 * 0.38 + d3 * 0.14) * env
                       + specCol * (s1 + s2) * env
                       + vec3(0.45, 0.70, 0.98) * rim;

        vec3 ledBounce = vec3(0.0);
        float darkGain = mix(1.55, 0.75, uAmbient);
        for (int i = 0; i < 12; i++) {
          vec3 lc = uLedCol[i];
          if (lc.r + lc.g + lc.b > 0.005) {
            vec3 toL = uLedPos[i] - vWorldPos;
            float dist = length(toL);
            vec3 lDir = toL / max(dist, 0.25);
            float att = 1.0 / (1.0 + 0.055 * dist + 0.015 * dist * dist);
            float wrapDiff = max((dot(N, lDir) + 0.30) / 1.30, 0.0);
            vec3 H = normalize(lDir + V);
            float ledSpec = pow(max(dot(N, H), 0.0), mix(16.0, 64.0, metal)) * mix(0.22, 1.35, metal);
            ledBounce += lc * att * (vCol.rgb * wrapDiff * 1.15 + specCol * ledSpec * 0.95) * darkGain;
          }
        }

        vec3 lit = studioLit + ledBounce;
        float em = clamp(vMat.x, 0.0, 1.0);
        if (em > 0.005) {
          float core = pow(max(dot(N, V), 0.0), 1.35);
          float domeGain = mix(1.65, 1.05, uAmbient);
          vec3 hotCore = mix(vCol.rgb * 1.25, vec3(1.0, 0.93, 0.97) * 1.35, core * 0.52 * em);
          vec3 domeGlow = mix(vCol.rgb * 1.15, hotCore, 0.75) * domeGain;
          lit = mix(lit, domeGlow, em);
        }

        vec3 mapped = lit / (vec3(1.0) + lit * 0.28) * 1.24;
        gl_FragColor = vec4(clamp(mapped, 0.0, 1.0), vCol.a);
      }
    `;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      return gl.getShaderParameter(sh, gl.COMPILE_STATUS) ? sh : null;
    };
    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return false;

    glProg = gl.createProgram();
    gl.attachShader(glProg, vs);
    gl.attachShader(glProg, fs);
    gl.linkProgram(glProg);
    if (!gl.getProgramParameter(glProg, gl.LINK_STATUS)) return false;

    glBufOpaque = gl.createBuffer();
    glBufTrans = gl.createBuffer();
    glBufLed = gl.createBuffer();

    const sVs = compile(gl.VERTEX_SHADER, `
      attribute vec3 aPos; attribute vec2 aUv; uniform mat4 uMvp; varying vec2 vUv;
      void main() { gl_Position = uMvp * vec4(aPos, 1.0); vUv = aUv; }
    `);
    const sFs = compile(gl.FRAGMENT_SHADER, `
      precision mediump float; uniform sampler2D uTex; uniform float uAlpha; varying vec2 vUv;
      void main() { vec4 c = texture2D(uTex, vUv); if (c.a < 0.04) discard; gl_FragColor = vec4(c.rgb, c.a * uAlpha); }
    `);
    if (sVs && sFs) {
      glSilkProg = gl.createProgram();
      gl.attachShader(glSilkProg, sVs);
      gl.attachShader(glSilkProg, sFs);
      gl.linkProgram(glSilkProg);
      if (!gl.getProgramParameter(glSilkProg, gl.LINK_STATUS)) glSilkProg = null;
    }
    return true;
  }

  function makeSilkscreenCanvas(board, isBackFace) {
    const W = 1024;
    const H = 2048;
    const yAspect = (H / board.heightMm) / (W / board.widthMm);
    const cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const c = cv.getContext('2d');
    c.clearRect(0, 0, W, H);

    const toPxX = (xMm) => isBackFace
      ? ((board.widthMm / 2 - xMm) / board.widthMm) * W
      : ((xMm + board.widthMm / 2) / board.widthMm) * W;
    const toPxY = (yMm) => ((board.heightMm / 2 - yMm) / board.heightMm) * H;

    c.strokeStyle = 'rgba(52, 211, 153, 0.07)';
    c.lineWidth = 1.5;
    for (let x = 0; x < W; x += 24) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); }
    for (let y = 0; y < H; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    c.strokeStyle = 'rgba(209, 250, 229, 0.22)';
    c.lineWidth = 3;
    c.strokeRect(10, 14, W - 20, H - 28);

    const drawText = (txt, xMm, yMm, sizeMm, color, rotRad = 0) => {
      const px = toPxX(xMm);
      const py = toPxY(yMm);
      const fontPx = sizeMm * (W / board.widthMm);
      c.save();
      c.translate(px, py);
      c.scale(1, yAspect);
      if (rotRad) c.rotate(rotRad);
      c.font = `700 ${fontPx.toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
      c.fillStyle = color;
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(txt, 0, 0);
      c.restore();
    };

    const silk = board.silkscreen || {};
    const silkWhite = 'rgba(236, 253, 245, 0.94)';
    const silkBackPrint = 'rgba(254, 240, 138, 0.94)';
    const hh = board.heightMm / 2;
    const hw = board.widthMm / 2;
    const yEdgeTop = Math.min(hh - 1.2, HWLab.mmY(board, 1) + 1.55);
    const yEdgeBot = Math.max(-hh + 1.2, HWLab.mmY(board, board.rows) - 1.55);
    const xEdgeL = Math.max(-hw + 1.1, HWLab.mmX(board, 1) - 1.85);
    const xEdgeR = Math.min(hw - 1.1, HWLab.mmX(board, board.cols) + 1.85);

    const colStep = board.cols > 24 ? 2 : 1;
    const colFontMm = board.cols > 24 ? 1.15 : 1.15;
    for (let col = 1; col <= board.cols; col++) {
      if (colStep > 1 && col !== 1 && col !== board.cols && col % colStep !== 0) continue;
      const xMm = HWLab.mmX(board, col);
      const label = silk.style === 'grid-cr'
        ? `${silk.colPrefix || 'C'}${HWLab.fmtCol(board, col, 'front')}`
        : HWLab.fmtCol(board, col, isBackFace ? 'back' : 'front');
      drawText(label, xMm, yEdgeTop, colFontMm, silkWhite);
      drawText(label, xMm, yEdgeBot, colFontMm, silkWhite);
    }

    const rowStep = board.rows > 30 ? 2 : 1;
    const reversedBack = HWLab.hasReversedBackRows(board);
    for (let row = 1; row <= board.rows; row++) {
      if (rowStep > 1 && row !== 1 && row !== board.rows && row % rowStep !== 0) continue;
      const yMm = HWLab.mmY(board, row);
      if (!isBackFace) {
        const ch = silk.style === 'grid-cr'
          ? `${silk.rowPrefix || 'R'}${HWLab.fmtRow(board, row, 'front')}`
          : HWLab.fmtRow(board, row, 'front');
        drawText(ch, xEdgeL, yMm, 1.2, silkWhite);
        drawText(ch, xEdgeR, yMm, 1.2, silkWhite);
      } else if (reversedBack) {
        drawText(HWLab.fmtRow(board, row, 'back'), xEdgeR, yMm, 1.25, silkBackPrint);
      } else {
        const ch = `${silk.rowPrefix || 'R'}${HWLab.fmtRow(board, row, 'front')}`;
        drawText(ch, xEdgeL, yMm, 1.2, silkBackPrint);
        drawText(ch, xEdgeR, yMm, 1.2, silkBackPrint);
      }
    }

    if (isBackFace && silk.backFactoryText) {
      drawText(silk.backFactoryText, xEdgeL, 0, 1.38, 'rgba(220, 252, 231, 0.84)', -Math.PI / 2);
    }
    return cv;
  }

  function createWebGLTex(canvasEl) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, canvasEl);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  }

  function initSilkscreenTextures() {
    if (!gl || !glSilkProg || !HWLab.state.project) return;
    const board = HWLab.state.project.board;
    if (glTexSilkFront) gl.deleteTexture(glTexSilkFront);
    if (glTexSilkBack) gl.deleteTexture(glTexSilkBack);
    glTexSilkFront = createWebGLTex(makeSilkscreenCanvas(board, false));
    glTexSilkBack = createWebGLTex(makeSilkscreenCanvas(board, true));

    const hw = board.widthMm / 2, hh = board.heightMm / 2;
    const halfT = (board.thicknessMm || 1.6) / 2;
    const zF = halfT + 0.014, zB = -halfT - 0.014;

    const frontVerts = new Float32Array([
      -hw, hh, zF, 0, 0,  hw, hh, zF, 1, 0,  hw, -hh, zF, 1, 1,
      -hw, hh, zF, 0, 0,  hw, -hh, zF, 1, 1, -hw, -hh, zF, 0, 1,
    ]);
    const backVerts = new Float32Array([
      hw, hh, zB, 0, 0, -hw, hh, zB, 1, 0, -hw, -hh, zB, 1, 1,
      hw, hh, zB, 0, 0, -hw, -hh, zB, 1, 1,  hw, -hh, zB, 0, 1,
    ]);

    if (!glBufSilkFront) glBufSilkFront = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, glBufSilkFront);
    gl.bufferData(gl.ARRAY_BUFFER, frontVerts, gl.STATIC_DRAW);

    if (!glBufSilkBack) glBufSilkBack = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, glBufSilkBack);
    gl.bufferData(gl.ARRAY_BUFFER, backVerts, gl.STATIC_DRAW);
  }

  function drawSilkscreenQuad(buf, tex, alpha) {
    if (!glSilkProg || !buf || !tex) return;
    gl.useProgram(glSilkProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(glSilkProg, 'uMvp'), false, mvpMat);
    gl.uniform1f(gl.getUniformLocation(glSilkProg, 'uAlpha'), alpha);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(gl.getUniformLocation(glSilkProg, 'uTex'), 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    const aPos = gl.getAttribLocation(glSilkProg, 'aPos');
    const aUv = gl.getAttribLocation(glSilkProg, 'aUv');
    gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 5 * 4, 0);
    gl.enableVertexAttribArray(aUv);  gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 5 * 4, 3 * 4);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.disableVertexAttribArray(aPos);
    gl.disableVertexAttribArray(aUv);
  }

  function packTriangles(tris) {
    const arr = new Float32Array(tris.length * 3 * 12);
    let o = 0;
    for (let i = 0; i < tris.length; i++) {
      const t = tris[i];
      const verts = [
        [t.ax, t.ay, t.az, t.nax, t.nay, t.naz],
        [t.bx, t.by, t.bz, t.nbx, t.nby, t.nbz],
        [t.cx, t.cy, t.cz, t.ncx, t.ncy, t.ncz],
      ];
      for (let v = 0; v < 3; v++) {
        arr[o++] = verts[v][0]; arr[o++] = verts[v][1]; arr[o++] = verts[v][2];
        arr[o++] = verts[v][3]; arr[o++] = verts[v][4]; arr[o++] = verts[v][5];
        arr[o++] = t.r; arr[o++] = t.g; arr[o++] = t.b; arr[o++] = t.a;
        arr[o++] = t.em; arr[o++] = t.metal;
      }
    }
    return arr;
  }

  function uploadWebGLBuffers() {
    const staticOpaque = [];
    glDynamicLeds = [];
    for (let i = 0; i < opaqueTris.length; i++) {
      const t = opaqueTris[i];
      if (t.ledIdx >= 0) glDynamicLeds.push(t);
      else staticOpaque.push(t);
    }
    gl.bindBuffer(gl.ARRAY_BUFFER, glBufOpaque);
    gl.bufferData(gl.ARRAY_BUFFER, packTriangles(staticOpaque), gl.STATIC_DRAW);
    glCountOpaque = staticOpaque.length * 3;

    gl.bindBuffer(gl.ARRAY_BUFFER, glBufTrans);
    gl.bufferData(gl.ARRAY_BUFFER, packTriangles(transTris), gl.STATIC_DRAW);
    glCountTrans = transTris.length * 3;

    glLedData = packTriangles(glDynamicLeds);
    gl.bindBuffer(gl.ARRAY_BUFFER, glBufLed);
    gl.bufferData(gl.ARRAY_BUFFER, glLedData, gl.DYNAMIC_DRAW);
  }

  function getLiveLedColor(ledIdx) {
    const plugin = HWLab.state.plugin;
    if (plugin && typeof plugin.getLiveLedRgb3D === 'function') {
      return plugin.getLiveLedRgb3D(ledIdx, worldState.ambientLight);
    }
    return { r: 0.89, g: 0.92, b: 0.95, rawR: 220, rawG: 230, rawB: 240, vis: 0, brownout: false };
  }

  const glLedPosUniform = new Float32Array(12 * 3);
  const glLedColUniform = new Float32Array(12 * 3);

  function computeActiveLedLights() {
    glLedPosUniform.fill(0);
    glLedColUniform.fill(0);
    const activeLights = [];
    if (!ledAnchors.length) return activeLights;

    for (let i = 0; i < ledAnchors.length && i < 12; i++) {
      const a = ledAnchors[i];
      const lc = getLiveLedColor(a.idx);
      if (!lc || lc.vis <= 0.015 || lc.brownout) continue;
      const o = i * 3;
      glLedPosUniform[o] = a.x; glLedPosUniform[o + 1] = a.y; glLedPosUniform[o + 2] = a.z;
      const pwr = lc.vis * 1.45;
      glLedColUniform[o] = (lc.rawR / 255) * pwr;
      glLedColUniform[o + 1] = (lc.rawG / 255) * pwr;
      glLedColUniform[o + 2] = (lc.rawB / 255) * pwr;
      activeLights.push({
        x: a.x, y: a.y, z: a.z, topZ: a.topZ,
        r: (lc.rawR / 255) * pwr, g: (lc.rawG / 255) * pwr, b: (lc.rawB / 255) * pwr,
        rawR: lc.rawR, rawG: lc.rawG, rawB: lc.rawB, vis: lc.vis,
      });
    }
    return activeLights;
  }

  function drawWebGLBuffer(buf, count) {
    if (!count) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    const stride = 12 * 4;
    const aPos = gl.getAttribLocation(glProg, 'aPos');
    const aNorm = gl.getAttribLocation(glProg, 'aNorm');
    const aCol = gl.getAttribLocation(glProg, 'aCol');
    const aMat = gl.getAttribLocation(glProg, 'aMat');
    gl.enableVertexAttribArray(aPos); gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(aNorm); gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, stride, 3 * 4);
    gl.enableVertexAttribArray(aCol); gl.vertexAttribPointer(aCol, 4, gl.FLOAT, false, stride, 6 * 4);
    gl.enableVertexAttribArray(aMat); gl.vertexAttribPointer(aMat, 2, gl.FLOAT, false, stride, 10 * 4);
    gl.drawArrays(gl.TRIANGLES, 0, count);
  }

  function renderWebGL() {
    const amb = worldState.ambientLight;
    gl.viewport(0, 0, mainCanvas.width, mainCanvas.height);
    gl.clearColor(0.004 + amb * 0.045, 0.006 + amb * 0.068, 0.014 + amb * 0.115, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.depthFunc(gl.LEQUAL);
    gl.useProgram(glProg);
    gl.uniformMatrix4fv(gl.getUniformLocation(glProg, 'uMvp'), false, mvpMat);
    gl.uniform3fv(gl.getUniformLocation(glProg, 'uCamPos'), camPos);
    gl.uniform1f(gl.getUniformLocation(glProg, 'uAmbient'), amb);
    gl.uniform3fv(gl.getUniformLocation(glProg, 'uLedPos'), glLedPosUniform);
    gl.uniform3fv(gl.getUniformLocation(glProg, 'uLedCol'), glLedColUniform);

    if (glDynamicLeds.length > 0 && glLedData) {
      let o = 0;
      for (let i = 0; i < glDynamicLeds.length; i++) {
        const t = glDynamicLeds[i];
        const c = getLiveLedColor(t.ledIdx);
        for (let v = 0; v < 3; v++) {
          glLedData[o + 6] = c.r; glLedData[o + 7] = c.g; glLedData[o + 8] = c.b;
          glLedData[o + 10] = c.vis * 0.96;
          o += 12;
        }
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, glBufLed);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, glLedData);
    }

    gl.disable(gl.BLEND);
    gl.depthMask(true);
    drawWebGLBuffer(glBufOpaque, glCountOpaque);
    drawWebGLBuffer(glBufLed, glDynamicLeds.length * 3);

    if (glSilkProg && glTexSilkFront && glTexSilkBack) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      const silkAlpha = (worldState.ghostPcb ? 0.45 : 1.0) * (0.24 + 0.76 * amb);
      if (camPos[2] >= -2 || worldState.ghostPcb) drawSilkscreenQuad(glBufSilkFront, glTexSilkFront, silkAlpha);
      if (camPos[2] <= 2 || worldState.ghostPcb) drawSilkscreenQuad(glBufSilkBack, glTexSilkBack, silkAlpha);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
      gl.useProgram(glProg);
    }

    if (glCountTrans > 0) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      drawWebGLBuffer(glBufTrans, glCountTrans);
      gl.depthMask(true);
      gl.disable(gl.BLEND);
    }
  }

  function renderCanvas2D(activeLights) {
    const ctx = ctx2d;
    const dpr = mainCanvas.width / Math.max(1, vpW);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const amb = worldState.ambientLight;
    const env = 0.06 + amb * 0.98;
    const darkGain = 1.45 - amb * 0.65;
    const bgC0 = `rgb(${Math.round(3 + amb * 24)},${Math.round(5 + amb * 36)},${Math.round(12 + amb * 62)})`;
    const bgC1 = `rgb(${Math.round(1 + amb * 10)},${Math.round(2 + amb * 16)},${Math.round(5 + amb * 28)})`;
    const bg = ctx.createRadialGradient(vpW * 0.5, vpH * 0.45, 20, vpW * 0.5, vpH * 0.5, Math.max(vpW, vpH) * 0.72);
    bg.addColorStop(0, bgC0);
    bg.addColorStop(1, bgC1);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, vpW, vpH);

    const L1 = norm3(0.48, 0.68, 0.82);
    const L2 = norm3(-0.62, -0.32, -0.78);
    const all = [];
    const nLights = activeLights ? activeLights.length : 0;

    const collect = (tris) => {
      for (let i = 0; i < tris.length; i++) {
        const t = tris[i];
        const pa = projectPoint(t.ax, t.ay, t.az);
        const pb = projectPoint(t.bx, t.by, t.bz);
        const pc = projectPoint(t.cx, t.cy, t.cz);
        if (!pa.visible || !pb.visible || !pc.visible) continue;
        const area = (pb.sx - pa.sx) * (pc.sy - pa.sy) - (pb.sy - pa.sy) * (pc.sx - pa.sx);
        if (t.a >= 0.99 && area > 0.1) continue;

        let r = t.r, g = t.g, b = t.b, em = t.em;
        if (t.ledIdx >= 0) {
          const lc = getLiveLedColor(t.ledIdx);
          r = lc.r; g = lc.g; b = lc.b; em = lc.vis * 0.96;
        }
        const mx = (t.ax + t.bx + t.cx) / 3, my = (t.ay + t.by + t.cy) / 3, mz = (t.az + t.bz + t.cz) / 3;
        let nx = t.nx, ny = t.ny, nz = t.nz;
        const [vx, vy, vz] = norm3(camPos[0] - mx, camPos[1] - my, camPos[2] - mz);
        const ndotv = nx * vx + ny * vy + nz * vz;
        if (ndotv < 0) { nx = -nx; ny = -ny; nz = -nz; }
        const d1 = Math.max(0, nx * L1[0] + ny * L1[1] + nz * L1[2]);
        const d2 = Math.max(0, nx * L2[0] + ny * L2[1] + nz * L2[2]);
        const [hx, hy, hz] = norm3(L1[0] + vx, L1[1] + vy, L1[2] + vz);
        const spec = Math.pow(Math.max(0, nx * hx + ny * hy + nz * hz), 18 + t.metal * 36) * (0.15 + t.metal * 0.55) * env;
        const shade = (0.26 + d1 * 0.62 + d2 * 0.38) * env;
        let lr = r * shade + spec, lg = g * shade + spec, lb = b * shade + spec;

        if (nLights > 0 && em < 0.5 && mz > -1.0) {
          for (let li = 0; li < nLights; li++) {
            const lt = activeLights[li];
            const d2sq = (lt.x - mx) ** 2 + (lt.y - my) ** 2 + (lt.z - mz) ** 2;
            if (d2sq > 340) continue;
            const bounce = (0.55 + t.metal * 0.75) * (1.0 / (1.0 + 0.022 * d2sq)) * darkGain;
            lr += lt.r * (r * 0.75 + 0.28) * bounce;
            lg += lt.g * (g * 0.75 + 0.28) * bounce;
            lb += lt.b * (b * 0.75 + 0.28) * bounce;
          }
        }
        const mixEm = Math.min(1, Math.max(0, em));
        if (mixEm > 0.01) {
          const core = Math.pow(Math.abs(ndotv), 1.35) * 0.45 * mixEm;
          const gain = 1.48 - amb * 0.35;
          lr = lr * (1 - mixEm) + (r * (1 - core) + core) * gain * mixEm;
          lg = lg * (1 - mixEm) + (g * (1 - core) + 0.94 * core) * gain * mixEm;
          lb = lb * (1 - mixEm) + (b * (1 - core) + 0.98 * core) * gain * mixEm;
        }
        const fr = Math.min(255, Math.round((lr / (1 + lr * 0.26) * 1.22) * 255));
        const fg = Math.min(255, Math.round((lg / (1 + lg * 0.26) * 1.22) * 255));
        const fb = Math.min(255, Math.round((lb / (1 + lb * 0.26) * 1.22) * 255));
        all.push({
          ax: pa.sx, ay: pa.sy, bx: pb.sx, by: pb.sy, cx: pc.sx, cy: pc.sy,
          depth: (pa.depth + pb.depth + pc.depth) / 3 + (t.a < 0.99 ? -0.45 : 0),
          fill: t.a < 0.99 ? `rgba(${fr},${fg},${fb},${t.a.toFixed(2)})` : `rgb(${fr},${fg},${fb})`,
        });
      }
    };

    collect(opaqueTris);
    collect(transTris);
    all.sort((u, v) => v.depth - u.depth);
    for (let i = 0; i < all.length; i++) {
      const q = all[i];
      ctx.beginPath();
      ctx.moveTo(q.ax, q.ay); ctx.lineTo(q.bx, q.by); ctx.lineTo(q.cx, q.cy); ctx.closePath();
      ctx.fillStyle = q.fill;
      ctx.fill();
    }
  }

  // -------------------------------------------------------------------------
  // 2D HUD OVERLAY: BLOOM, GOD RAYS, LABELS, CALIPERS, SELECTION & TUTORIAL
  // -------------------------------------------------------------------------
  function renderHud(activeLights) {
    const ctx = hudCtx;
    const dpr = hudCanvas.width / Math.max(1, vpW);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vpW, vpH);

    const state = HWLab.state;
    const project = state.project;
    if (!project) return;
    const board = project.board;
    const halfT = (board.thicknessMm || 1.6) / 2;
    const frontFacing = camPos[2] >= -4 || worldState.ghostPcb || worldState.explode > 0.12;
    const backFacing = camPos[2] <= 4 || worldState.ghostPcb || worldState.explode > 0.12;

    // 1. Dynamic LED Bloom & Volumetric God Rays (whenever project has active lit LEDs)
    if (ledAnchors.length && activeLights && activeLights.length && frontFacing) {
      const darkness = 1.0 - worldState.ambientLight;
      const bloomGain = 0.30 + darkness * 1.05;
      const rayGain = worldState.godRays ? (0.16 + darkness * 0.95) : 0;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < activeLights.length; i++) {
        const lt = activeLights[i];
        const p = projectPoint(lt.x, lt.y, lt.z);
        if (!p.visible) continue;
        const v = lt.vis;
        const rgbStr = `${lt.rawR},${lt.rawG},${lt.rawB}`;

        if (rayGain > 0.02 && v > 0.08) {
          const radLen = Math.hypot(lt.x, lt.y - 2.5) || 1;
          const pTip = projectPoint(lt.x + (lt.x / radLen) * 10.5, lt.y + ((lt.y - 2.5) / radLen) * 10.5, lt.topZ + 22.0);
          if (pTip.visible) {
            const dx = pTip.sx - p.sx, dy = pTip.sy - p.sy, screenLen = Math.hypot(dx, dy);
            if (screenLen > 8) {
              const nx = -dy / screenLen, ny = dx / screenLen;
              const wBase = Math.max(3.5, p.scale * 2.1), wTip = Math.max(18, p.scale * 9.5);
              const shaftG = ctx.createLinearGradient(p.sx, p.sy, pTip.sx, pTip.sy);
              shaftG.addColorStop(0, `rgba(255,240,248,${(v * rayGain * 0.24).toFixed(3)})`);
              shaftG.addColorStop(0.18, `rgba(${rgbStr},${(v * rayGain * 0.22).toFixed(3)})`);
              shaftG.addColorStop(0.62, `rgba(${rgbStr},${(v * rayGain * 0.075).toFixed(3)})`);
              shaftG.addColorStop(1, 'rgba(0,0,0,0)');
              ctx.fillStyle = shaftG;
              ctx.beginPath();
              ctx.moveTo(p.sx - nx * wBase, p.sy - ny * wBase);
              ctx.lineTo(p.sx + nx * wBase, p.sy + ny * wBase);
              ctx.lineTo(pTip.sx + nx * wTip, pTip.sy + ny * wTip);
              ctx.lineTo(pTip.sx - nx * wTip, pTip.sy - ny * wTip);
              ctx.closePath();
              ctx.fill();
            }
          }
        }
        const rWide = Math.max(18, Math.min(180, p.scale * (7.5 + darkness * 6.5)));
        const gWide = ctx.createRadialGradient(p.sx, p.sy, 1, p.sx, p.sy, rWide);
        gWide.addColorStop(0, `rgba(${rgbStr},${Math.min(0.68, v * bloomGain * 0.42).toFixed(3)})`);
        gWide.addColorStop(0.38, `rgba(${rgbStr},${Math.min(0.34, v * bloomGain * 0.18).toFixed(3)})`);
        gWide.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gWide;
        ctx.beginPath(); ctx.arc(p.sx, p.sy, rWide, 0, Math.PI * 2); ctx.fill();

        const rCore = Math.max(6, Math.min(54, p.scale * 3.1));
        const gCore = ctx.createRadialGradient(p.sx, p.sy, 0.5, p.sx, p.sy, rCore);
        gCore.addColorStop(0, `rgba(255,246,252,${Math.min(0.88, v * bloomGain * 0.62).toFixed(3)})`);
        gCore.addColorStop(0.35, `rgba(${rgbStr},${Math.min(0.75, v * bloomGain * 0.52).toFixed(3)})`);
        gCore.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = gCore;
        ctx.beginPath(); ctx.arc(p.sx, p.sy, rCore, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // 2. Back REF row column (for boards with reversed Back silkscreen like PY-4cm*6cm)
    if (HWLab.hasReversedBackRows(board) && camPos[2] < -2) {
      ctx.save();
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let r = 1; r <= board.rows; r++) {
        const pRef = projectPoint(board.widthMm / 2 + 1.85, HWLab.mmY(board, r), -halfT);
        if (!pRef.visible || pRef.scale < 2.2) continue;
        const fs = Math.max(7, Math.min(13, pRef.scale * 1.15));
        ctx.font = `700 ${fs.toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillStyle = 'rgba(56, 189, 248, 0.92)';
        ctx.fillText(HWLab.fmtRow(board, r, 'front'), pRef.sx, pRef.sy);
      }
      ctx.restore();
    }

    // 3. LED Index Badges
    if (ledAnchors.length && state.showPartIndices) {
      ctx.font = '700 10px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (let i = 0; i < ledAnchors.length; i++) {
        const a = ledAnchors[i];
        const p = projectPoint(a.x, a.y, frontFacing ? (a.topZ + 1.2) : (-halfT - 0.6));
        if (!p.visible) continue;
        ctx.fillStyle = frontFacing ? 'rgba(2, 6, 23, 0.72)' : 'rgba(2, 6, 23, 0.40)';
        ctx.beginPath(); ctx.arc(p.sx, p.sy, 7.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = frontFacing ? '#f8fafc' : 'rgba(248, 250, 252, 0.55)';
        ctx.fillText(String(a.idx), p.sx, p.sy + 0.5);
      }
    }

    // 4. Component Silkscreen / Etched HUD Labels
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    hudLabels.forEach((lbl) => {
      if (lbl.side === 'back' && !backFacing) return;
      if (lbl.side === 'front' && !frontFacing) return;
      const p = projectPoint(lbl.x, lbl.y, lbl.z);
      if (!p.visible || p.scale < (lbl.minScale || 2.5)) return;
      ctx.font = `700 ${Math.min(12, Math.max(8, Math.round(p.scale * 1.1)))}px "JetBrains Mono", ui-monospace, monospace`;
      ctx.fillStyle = lbl.color || 'rgba(226, 232, 240, 0.9)';
      ctx.fillText(lbl.text, p.sx, p.sy - (lbl.subText ? 4 : 0));
      if (lbl.subText && p.scale > (lbl.minScale || 2.5) * 1.4) {
        ctx.font = '600 8px "JetBrains Mono", ui-monospace, monospace';
        ctx.fillStyle = 'rgba(148, 163, 184, 0.9)';
        ctx.fillText(lbl.subText, p.sx, p.sy + 8);
      }
    });

    // 5. Real-mm Caliper Overlay
    if (state.layers.clearance) {
      const drawCaliper = (p1, p2, label, color, ox = 0, oy = 0) => {
        const a = projectPoint(p1[0], p1[1], p1[2]);
        const b = projectPoint(p2[0], p2[1], p2[2]);
        if (!a.visible || !b.visible) return;
        ctx.save();
        ctx.strokeStyle = color; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
        const mx = (a.sx + b.sx) / 2 + ox, my = (a.sy + b.sy) / 2 + oy;
        ctx.font = '700 9px "JetBrains Mono", ui-monospace, monospace';
        const tw = Math.max(36, ctx.measureText(label).width + 8);
        ctx.fillStyle = 'rgba(2, 6, 23, 0.92)';
        ctx.fillRect(mx - tw / 2, my - 7.5, tw, 15);
        ctx.strokeRect(mx - tw / 2, my - 7.5, tw, 15);
        ctx.fillStyle = color; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(label, mx, my + 0.5);
        ctx.restore();
      };
      const hw = board.widthMm / 2, hh = board.heightMm / 2;
      drawCaliper([-hw, hh + 2.5, 0], [hw, hh + 2.5, 0], `${board.widthMm.toFixed(2)} mm`, '#94a3b8');
      drawCaliper([-hw - 3.0, -hh, 0], [-hw - 3.0, hh, 0], `${board.heightMm.toFixed(2)} mm`, '#94a3b8');
      if (state.plugin && typeof state.plugin.renderCalipers3D === 'function') {
        state.plugin.renderCalipers3D(drawCaliper, { board, halfT, ledAnchors, backFacing });
      }
    }

    // 6. Active Part Pin Rings
    const activeItem = state.pinnedItem || (worldState.hoveredHit ? worldState.hoveredHit.item : null);
    if (activeItem && !activeItem._isWire && activeItem.pins) {
      const colMap = { red: '#ef4444', sky: '#38bdf8', amber: '#f59e0b', yellow: '#fbbf24', purple: '#c084fc', emerald: '#34d399', slate: '#94a3b8' };
      const viewingBack = camPos[2] < 0;
      const zSide = viewingBack ? (-halfT - 0.5) : (halfT + 0.5);
      activeItem.pins.forEach((pin) => {
        if (!pin.coord) return;
        const p = projectPoint(HWLab.mmX(board, pin.coord[0]), HWLab.mmY(board, pin.coord[1]), zSide);
        if (!p.visible) return;
        ctx.strokeStyle = pin.forbidden ? '#ef4444' : (colMap[pin.color] || '#22d3ee');
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(p.sx, p.sy, Math.max(5.5, p.scale * 1.0), 0, Math.PI * 2); ctx.stroke();
      });
    }

    // 7. Hovered / Pinned Wire Highlight + Start/End Callouts
    const activeWire = backFacing ? (worldState.pinnedWire || worldState.hoveredWire) : null;
    if (activeWire && activeWire.pts3.length >= 2) {
      ctx.save();
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)'; ctx.lineWidth = 5.5;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < activeWire.pts3.length; i++) {
        const p = projectPoint(activeWire.pts3[i][0], activeWire.pts3[i][1], activeWire.pts3[i][2]);
        if (!p.visible) continue;
        if (!started) { ctx.moveTo(p.sx, p.sy); started = true; } else ctx.lineTo(p.sx, p.sy);
      }
      ctx.stroke();
      ctx.strokeStyle = activeWire.colorHex; ctx.lineWidth = 2.8; ctx.stroke();

      const p0 = activeWire.pts3[0], p1 = activeWire.pts3[activeWire.pts3.length - 1];
      [[p0, activeWire.fromLabel, -16], [p1, activeWire.toLabel, 18]].forEach(([pt, lbl, dy]) => {
        const pr = projectPoint(pt[0], pt[1], pt[2]);
        if (!pr.visible) return;
        ctx.fillStyle = '#020617'; ctx.strokeStyle = activeWire.colorHex; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(pr.sx, pr.sy, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.font = '700 9.5px "JetBrains Mono", ui-monospace, monospace';
        const tw = Math.max(46, ctx.measureText(lbl).width + 10);
        const bx = Math.max(4, Math.min(vpW - tw - 4, pr.sx - tw / 2));
        const by = Math.max(28, Math.min(vpH - 22, pr.sy + dy - 8));
        ctx.fillStyle = 'rgba(2, 6, 23, 0.94)'; ctx.lineWidth = 1.2;
        ctx.fillRect(bx, by, tw, 16); ctx.strokeRect(bx, by, tw, 16);
        ctx.fillStyle = '#f8fafc'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(lbl, bx + tw / 2, by + 8.5);
      });
      ctx.restore();
    }

    // 8. Build Studio 3D Target Pad Rings + Collision-Free Labels
    if (state.tutorialMode && HWLab.Tutorial) {
      const pins = HWLab.Tutorial.getActiveHighlightPins();
      const pulse = 1 + Math.sin(performance.now() * 0.006) * 0.16;
      const zPad = (camPos[2] < 0) ? (-halfT - 0.35) : (halfT + 0.35);
      const placed = [];
      const compact = pins.length > 12;
      pins.forEach((pin) => {
        const p = projectPoint(HWLab.mmX(board, pin.coord[0]), HWLab.mmY(board, pin.coord[1]), zPad);
        if (!p.visible) return;
        const col = pin.hex || '#22d3ee';
        ctx.strokeStyle = col; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(p.sx, p.sy, Math.max(6.5, p.scale * 1.15) * pulse, 0, Math.PI * 2); ctx.stroke();
        if (pin.label) {
          const fontSize = compact ? 7.5 : 8.5;
          const bh = compact ? 12 : 14;
          const lbl = compact ? pin.label.split(' ')[0] : pin.label;
          ctx.font = `700 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
          const tw = Math.max(24, ctx.measureText(lbl).width + 6);
          const candidates = [[0, -18], [0, 14], [tw * 0.6, -12], [-tw * 0.6, -12], [0, -32], [0, 28]];
          let chosen = null;
          for (const [ox, oy] of candidates) {
            const bx = Math.max(4, Math.min(vpW - tw - 4, p.sx + ox - tw / 2));
            const by = Math.max(28, Math.min(vpH - 22, p.sy + oy - bh / 2));
            if (!placed.some((r) => !(bx + tw + 2 < r.x || r.x + r.w + 2 < bx || by + bh + 2 < r.y || r.y + r.h + 2 < by))) {
              chosen = { x: bx, y: by, w: tw, h: bh };
              break;
            }
          }
          if (!chosen) chosen = { x: Math.max(4, Math.min(vpW - tw - 4, p.sx - tw / 2)), y: Math.max(28, Math.min(vpH - 22, p.sy - 18)), w: tw, h: bh };
          placed.push(chosen);
          ctx.fillStyle = 'rgba(2, 6, 23, 0.92)'; ctx.lineWidth = 1.0;
          ctx.fillRect(chosen.x, chosen.y, chosen.w, chosen.h);
          ctx.strokeRect(chosen.x, chosen.y, chosen.w, chosen.h);
          ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(lbl, chosen.x + chosen.w / 2, chosen.y + chosen.h / 2 + 0.4);
        }
      });
    }
  }

  // -------------------------------------------------------------------------
  // PICKING, CAMERA PRESETS, PROJECT SWITCHING & INPUT EVENTS
  // -------------------------------------------------------------------------
  function pickHitTarget(clientX, clientY) {
    const rect = mainCanvas.getBoundingClientRect();
    const mx = clientX - rect.left, my = clientY - rect.top;
    let best = null, bestDepth = Infinity;
    for (let i = 0; i < hitTargets.length; i++) {
      const h = hitTargets[i];
      const p = projectPoint(h.x, h.y, h.z);
      if (!p.visible) continue;
      const radPx = Math.max(12, Math.min(60, h.r * p.scale));
      if (Math.hypot(mx - p.sx, my - p.sy) <= radPx && p.depth < bestDepth) {
        bestDepth = p.depth; best = h;
      }
    }
    return best;
  }

  function pickWireTarget(clientX, clientY) {
    if (!wireTargets.length || (camPos[2] > 18 && !worldState.ghostPcb && worldState.explode < 0.1)) return null;
    const rect = mainCanvas.getBoundingClientRect();
    const mx = clientX - rect.left, my = clientY - rect.top;
    let best = null, bestDist = 9.0;
    for (let i = 0; i < wireTargets.length; i++) {
      const w = wireTargets[i];
      for (let k = 0; k < w.pts3.length - 1; k++) {
        const pa = projectPoint(w.pts3[k][0], w.pts3[k][1], w.pts3[k][2]);
        const pb = projectPoint(w.pts3[k + 1][0], w.pts3[k + 1][1], w.pts3[k + 1][2]);
        if (!pa.visible || !pb.visible) continue;
        const d = distPointToSeg2D(mx, my, pa.sx, pa.sy, pb.sx, pb.sy);
        if (d < bestDist) { bestDist = d; best = w; }
      }
    }
    return best;
  }

  function defaultWireLegend() {
    const project = HWLab.state.project;
    if (!project) return '';
    if (project.meta?.wireLegend3d) return project.meta.wireLegend3d;
    return (project.nets || []).map((n) => `${n.label}`).join(' · ');
  }

  function updateWireReadout(wire) {
    const el = document.getElementById('world3dWireReadout');
    if (!el) return;
    if (!wire) {
      el.textContent = defaultWireLegend();
      return;
    }
    const idTag = wire.id ? `${wire.id} · ` : '';
    el.textContent = `${idTag}${wire.colorName} (${wire.net}): ${wire.fromLabel} → ${wire.toLabel} · ~${wire.lengthMm.toFixed(1)} mm`;
  }

  function getCameraPresets(project) {
    if (project && Array.isArray(project.cameraPresets3d) && project.cameraPresets3d.length) {
      return project.cameraPresets3d;
    }
    const board = project ? project.board : { widthMm: 50, heightMm: 70 };
    const fitD = Math.round(Math.max(board.widthMm, board.heightMm) * 2.05);
    return [
      { id: 'iso', label: 'Iso', yaw: 0.44, pitch: 0.26, dist: fitD, tx: 0, ty: 0, tz: 0 },
      { id: 'front', label: 'Front', yaw: 0.0, pitch: 0.03, dist: fitD, tx: 0, ty: 0, tz: 0 },
      { id: 'back', label: 'Back', yaw: Math.PI, pitch: 0.04, dist: fitD, tx: 0, ty: 0, tz: 0 },
      { id: 'side', label: 'Side', yaw: Math.PI * 0.48, pitch: 0.06, dist: Math.round(fitD * 0.8), tx: 0, ty: 0, tz: 0 },
      { id: 'wires', label: 'Wire Macro', yaw: Math.PI + 0.2, pitch: 0.22, dist: Math.round(fitD * 0.48), tx: 0, ty: 0, tz: 0, hideLayers: ['holders', 'armor'] },
    ];
  }

  function setPreset(name) {
    const project = HWLab.state.project;
    const presets = getCameraPresets(project);
    const pr = presets.find((p) => p.id === name) || presets[0];
    worldState.activePreset = pr.id;
    worldState.hoveredWire = null;
    worldState.hoveredHit = null;
    updateWireReadout(worldState.pinnedWire);
    worldState.goalYaw = pr.yaw;
    worldState.goalPitch = pr.pitch;
    worldState.goalDist = pr.dist;
    worldState.goalTx = pr.tx || 0;
    worldState.goalTy = pr.ty || 0;
    worldState.goalTz = pr.tz || 0;

    // Auto-hide obstructing rear layers on Wire Macro presets, and cleanly restore when leaving!
    const hideList = pr.hideLayers || [];
    if (hideList.length) {
      hideList.forEach((lid) => {
        if (HWLab.state.toggles3d[lid]) {
          HWLab.state.toggles3d[lid] = false;
          worldState.autoHidLayers[lid] = true;
          const cb = document.querySelector(`.world-layer-toggle[data-layer-id="${lid}"]`);
          if (cb) cb.checked = false;
          worldState.sceneDirty = true;
        }
      });
    } else {
      Object.keys(worldState.autoHidLayers).forEach((lid) => {
        if (worldState.autoHidLayers[lid]) {
          HWLab.state.toggles3d[lid] = true;
          const cb = document.querySelector(`.world-layer-toggle[data-layer-id="${lid}"]`);
          if (cb) cb.checked = true;
          worldState.autoHidLayers[lid] = false;
          worldState.sceneDirty = true;
        }
      });
    }

    document.querySelectorAll('.world-cam-btn').forEach((b) => {
      const act = b.dataset.cam === pr.id;
      b.className = act
        ? 'world-cam-btn px-2 py-1 rounded-lg text-[11px] font-mono font-semibold bg-cyan-500/20 text-cyan-200 border border-cyan-400/50 transition'
        : 'world-cam-btn px-2 py-1 rounded-lg text-[11px] font-mono font-semibold bg-slate-950/80 text-slate-300 hover:text-white border border-slate-800 transition';
    });
  }

  function configureForProject(project) {
    const board = project.board;
    const maxDim = Math.max(board.widthMm, board.heightMm);
    const presets = getCameraPresets(project);
    const iso = presets[0];

    worldState.baseDist = iso.dist || Math.round(maxDim * 2.05);
    worldState.minDist = Math.max(10, Math.round(maxDim * 0.14));
    worldState.maxDist = Math.round(maxDim * 3.1);
    worldState.explode = 0;
    worldState.pinnedWire = null;
    worldState.hoveredWire = null;
    worldState.hoveredHit = null;
    worldState.autoHidLayers = {};
    worldState.ambientLight = project.meta?.defaultAmbientLight !== undefined ? project.meta.defaultAmbientLight : 0.55;
    worldState.silkDirty = true;
    worldState.sceneDirty = true;

    const exSlider = document.getElementById('sliderWorldExplode');
    const exVal = document.getElementById('valWorldExplode');
    if (exSlider) exSlider.value = '0';
    if (exVal) exVal.textContent = '0%';

    const ambPct = Math.round(worldState.ambientLight * 100);
    const ambSlider = document.getElementById('sliderWorldAmbient');
    const ambVal = document.getElementById('valWorldAmbient');
    if (ambSlider) ambSlider.value = String(ambPct);
    if (ambVal) ambVal.textContent = fmtAmbientLabel(ambPct);

    // Rebuild dynamic 3D Camera Preset buttons
    const camGroup = document.getElementById('worldCamPresets');
    if (camGroup) {
      camGroup.innerHTML = '';
      presets.forEach((pr, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.dataset.cam = pr.id;
        btn.className = idx === 0
          ? 'world-cam-btn px-2 py-1 rounded-lg text-[11px] font-mono font-semibold bg-cyan-500/20 text-cyan-200 border border-cyan-400/50 transition'
          : 'world-cam-btn px-2 py-1 rounded-lg text-[11px] font-mono font-semibold bg-slate-950/80 text-slate-300 hover:text-white border border-slate-800 transition';
        btn.textContent = pr.label;
        btn.addEventListener('click', () => setPreset(pr.id));
        camGroup.appendChild(btn);
      });
    }

    // Rebuild dynamic project-defined 3D layer toggle checkboxes
    const togglesWrap = document.getElementById('worldDynamicToggles');
    if (togglesWrap) {
      togglesWrap.innerHTML = '';
      const accentMap = { amber: 'accent-amber-400', sky: 'accent-sky-400', red: 'accent-red-500', orange: 'accent-orange-400', emerald: 'accent-emerald-400', pink: 'accent-pink-500' };
      (project.layerToggles3d || []).forEach((t) => {
        const lbl = document.createElement('label');
        lbl.className = 'inline-flex items-center gap-1.5 text-slate-200 cursor-pointer select-none';
        const cb = document.createElement('input');
        cb.type = 'checkbox';
        cb.className = `world-layer-toggle ${accentMap[t.accent] || 'accent-cyan-400'} rounded cursor-pointer`;
        cb.dataset.layerId = t.id;
        cb.checked = Boolean(HWLab.state.toggles3d[t.id]);
        cb.addEventListener('change', (e) => {
          const checked = e.target.checked;
          HWLab.state.toggles3d[t.id] = checked;
          worldState.autoHidLayers[t.id] = false;
          // If a matching wire net exists (e.g. optionalGroup "expansion"), keep it synced!
          if (Object.prototype.hasOwnProperty.call(HWLab.state.layers, t.id)) {
            HWLab.state.layers[t.id] = checked;
            const netCb = document.querySelector(`.net-layer-cb[data-net-id="${t.id}"]`);
            if (netCb) netCb.checked = checked;
          }
          if (HWLab.state.plugin && typeof HWLab.state.plugin.onStateChanged === 'function') {
            HWLab.state.plugin.onStateChanged(HWLab.state);
          }
          worldState.sceneDirty = true;
          HWLab.renderBoard();
        });
        const span = document.createElement('span');
        span.textContent = t.label;
        lbl.appendChild(cb);
        lbl.appendChild(span);
        togglesWrap.appendChild(lbl);
      });
    }

    // Toggle God Rays checkbox visibility depending on whether project has LEDs
    const godRayWrap = document.getElementById('worldGodRaysWrap');
    if (godRayWrap) {
      const hasLeds = (project.parts || []).some((p) => p.type === 'led-5mm-rgb');
      godRayWrap.classList.toggle('hidden', !hasLeds);
    }

    setPreset(iso.id);
    worldState.yaw = worldState.goalYaw;
    worldState.pitch = worldState.goalPitch;
    worldState.dist = worldState.goalDist;
    worldState.targetX = worldState.goalTx;
    worldState.targetY = worldState.goalTy;
    worldState.targetZ = worldState.goalTz;
    updateWireReadout(null);
  }

  function fmtAmbientLabel(pct) {
    if (pct <= 5) return `${pct}% · Pitch Dark`;
    if (pct <= 22) return `${pct}% · Night`;
    if (pct <= 45) return `${pct}% · Dim`;
    if (pct <= 75) return `${pct}% · Indoor`;
    return `${pct}% · Daylight`;
  }

  function resizeCanvases() {
    if (!mainCanvas || !hudCanvas) return;
    const wrap = document.getElementById('world3dViewport');
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const nw = Math.round(rect.width), nh = Math.round(rect.height);
    const cw = Math.round(nw * dpr), ch = Math.round(nh * dpr);
    if (vpW === nw && vpH === nh && mainCanvas.width === cw && mainCanvas.height === ch) return;
    vpW = nw; vpH = nh;
    mainCanvas.width = cw; mainCanvas.height = ch;
    hudCanvas.width = cw; hudCanvas.height = ch;
  }

  function init() {
    if (worldState.initialized) return;
    mainCanvas = document.getElementById('world3dCanvas');
    hudCanvas = document.getElementById('world3dHud');
    if (!mainCanvas || !hudCanvas) return;

    hudCtx = hudCanvas.getContext('2d');
    if (initWebGL(mainCanvas)) {
      worldState.backend = 'webgl';
      const badge = document.getElementById('world3dEngineBadge');
      if (badge) badge.textContent = '3D World · WebGL · 0.01 mm CAD';
    } else {
      worldState.backend = 'canvas2d';
      ctx2d = mainCanvas.getContext('2d');
      const badge = document.getElementById('world3dEngineBadge');
      if (badge) badge.textContent = '3D World · Software 3D CAD';
    }

    mainCanvas.addEventListener('contextmenu', (e) => e.preventDefault());
    mainCanvas.addEventListener('pointerdown', (e) => {
      mainCanvas.setPointerCapture(e.pointerId);
      worldState.dragging = true;
      worldState.dragMoved = false;
      worldState.dragMode = (e.button === 2 || e.shiftKey) ? 'pan' : 'orbit';
      worldState.lastX = e.clientX;
      worldState.lastY = e.clientY;
    });

    mainCanvas.addEventListener('pointermove', (e) => {
      if (worldState.dragging) {
        const dx = e.clientX - worldState.lastX;
        const dy = e.clientY - worldState.lastY;
        if (Math.hypot(dx, dy) > 3) worldState.dragMoved = true;
        worldState.lastX = e.clientX;
        worldState.lastY = e.clientY;
        if (worldState.dragMode === 'orbit') {
          worldState.goalYaw -= dx * 0.0085;
          worldState.goalPitch = Math.max(-1.48, Math.min(1.48, worldState.goalPitch + dy * 0.0085));
          worldState.yaw = worldState.goalYaw;
          worldState.pitch = worldState.goalPitch;
        } else {
          const panScale = worldState.dist * 0.0015;
          const cy = Math.cos(worldState.yaw), sy = Math.sin(worldState.yaw);
          const board = HWLab.state.project?.board || { widthMm: 60, heightMm: 80 };
          const maxX = board.widthMm * 0.8, maxY = board.heightMm * 0.8;
          worldState.goalTx = Math.max(-maxX, Math.min(maxX, worldState.goalTx - dx * panScale * cy));
          worldState.goalTz = Math.max(-maxX, Math.min(maxX, worldState.goalTz + dx * panScale * sy));
          worldState.goalTy = Math.max(-maxY, Math.min(maxY, worldState.goalTy + dy * panScale));
          worldState.targetX = worldState.goalTx; worldState.targetY = worldState.goalTy; worldState.targetZ = worldState.goalTz;
        }
        if (HWLab.Inspector) HWLab.Inspector.hideHoverTooltip();
        return;
      }

      const hit = pickHitTarget(e.clientX, e.clientY);
      const wHit = hit ? null : pickWireTarget(e.clientX, e.clientY);
      worldState.hoveredHit = hit;
      worldState.hoveredWire = wHit;
      mainCanvas.style.cursor = (hit || wHit) ? 'pointer' : 'grab';
      const coordEl = document.getElementById('coordReadout');
      if (hit) {
        if (HWLab.Inspector) HWLab.Inspector.showHoverTooltip(hit.item, e);
        if (coordEl) coordEl.textContent = hit.item.name || hit.item.id;
        if (!HWLab.state.pinnedItem && HWLab.Inspector) HWLab.Inspector.updateInspectorPanel(hit.item, false);
        updateWireReadout(worldState.pinnedWire);
      } else if (wHit) {
        if (HWLab.Inspector) HWLab.Inspector.hideHoverTooltip();
        if (coordEl) coordEl.textContent = `${wHit.id || wHit.colorName} (${wHit.net}): ${wHit.fromLabel} → ${wHit.toLabel}`;
        updateWireReadout(wHit);
      } else {
        if (HWLab.Inspector) HWLab.Inspector.hideHoverTooltip();
        updateWireReadout(worldState.pinnedWire);
      }
    });

    mainCanvas.addEventListener('pointerup', (e) => {
      const wasMoved = worldState.dragMoved;
      worldState.dragging = false;
      try { mainCanvas.releasePointerCapture(e.pointerId); } catch (_) {}
      if (wasMoved) return;

      const hit = pickHitTarget(e.clientX, e.clientY);
      if (!hit) {
        const wHit = pickWireTarget(e.clientX, e.clientY);
        if (wHit) {
          worldState.pinnedWire = worldState.pinnedWire === wHit ? null : wHit;
          updateWireReadout(worldState.pinnedWire);
          return;
        }
        worldState.pinnedWire = null;
        updateWireReadout(null);
        if (HWLab.state.pinnedItem && HWLab.Inspector) HWLab.Inspector.clearPinnedSelection(false);
        return;
      }
      worldState.pinnedWire = null;
      updateWireReadout(null);
      if (hit.action && hit.action !== 'comp' && hit.action !== 'led' && HWLab.state.plugin && typeof HWLab.state.plugin.onPartClick === 'function') {
        HWLab.state.plugin.onPartClick(hit.item, hit.action);
        return;
      }
      if (HWLab.Tutorial && HWLab.Tutorial.onBoardPartClick(hit.item)) return;
      if (HWLab.Inspector) HWLab.Inspector.pinItem(hit.item);
    });

    mainCanvas.addEventListener('pointerleave', () => {
      worldState.hoveredHit = null;
      worldState.hoveredWire = null;
      if (HWLab.Inspector) HWLab.Inspector.hideHoverTooltip();
      updateWireReadout(worldState.pinnedWire);
    });

    mainCanvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1.12 : 0.89;
      worldState.goalDist = Math.max(worldState.minDist, Math.min(worldState.maxDist, worldState.goalDist * factor));
    }, { passive: false });

    const btnIn = document.getElementById('btnWorldZoomIn');
    const btnOut = document.getElementById('btnWorldZoomOut');
    const btnReset = document.getElementById('btnWorldReset');
    if (btnIn) btnIn.addEventListener('click', () => { worldState.goalDist = Math.max(worldState.minDist, worldState.goalDist * 0.76); });
    if (btnOut) btnOut.addEventListener('click', () => { worldState.goalDist = Math.min(worldState.maxDist, worldState.goalDist * 1.28); });

    const ambSlider = document.getElementById('sliderWorldAmbient');
    if (ambSlider) {
      ambSlider.addEventListener('input', (e) => {
        const v = Number(e.target.value);
        worldState.ambientLight = v / 100;
        const lbl = document.getElementById('valWorldAmbient');
        if (lbl) lbl.textContent = fmtAmbientLabel(v);
      });
    }
    const exSlider = document.getElementById('sliderWorldExplode');
    if (exSlider) {
      exSlider.addEventListener('input', (e) => {
        const v = Number(e.target.value);
        worldState.explode = v / 100;
        const lbl = document.getElementById('valWorldExplode');
        if (lbl) lbl.textContent = `${v}%`;
        worldState.sceneDirty = true;
      });
    }
    const godRayCb = document.getElementById('toggleWorldGodRays');
    if (godRayCb) godRayCb.addEventListener('change', (e) => { worldState.godRays = e.target.checked; });

    const ghostCb = document.getElementById('toggleWorldGhostPcb');
    if (ghostCb) ghostCb.addEventListener('change', (e) => { worldState.ghostPcb = e.target.checked; worldState.sceneDirty = true; });

    const spinCb = document.getElementById('toggleWorldSpin');
    if (spinCb) spinCb.addEventListener('change', (e) => { worldState.autoSpin = e.target.checked; });

    if (btnReset) {
      btnReset.addEventListener('click', () => {
        if (!HWLab.state.project) return;
        // Restore project defaults for all 3D toggles (and synced optionalGroup wire nets!)
        (HWLab.state.project.layerToggles3d || []).forEach((t) => {
          const defVal = t.default !== false;
          HWLab.state.toggles3d[t.id] = defVal;
          if (Object.prototype.hasOwnProperty.call(HWLab.state.layers, t.id)) {
            HWLab.state.layers[t.id] = defVal;
            const netCb = document.querySelector(`.net-layer-cb[data-net-id="${t.id}"]`);
            if (netCb) netCb.checked = defVal;
          }
        });
        if (HWLab.state.plugin && typeof HWLab.state.plugin.onStateChanged === 'function') {
          HWLab.state.plugin.onStateChanged(HWLab.state);
        }
        worldState.ghostPcb = false;
        if (ghostCb) ghostCb.checked = false;
        worldState.autoSpin = false;
        if (spinCb) spinCb.checked = false;
        worldState.godRays = true;
        if (godRayCb) godRayCb.checked = true;
        configureForProject(HWLab.state.project);
        HWLab.renderBoard();
      });
    }

    window.addEventListener('resize', () => { if (worldState.active) resizeCanvases(); });
    if (typeof ResizeObserver === 'function') {
      const wrap = document.getElementById('world3dViewport');
      if (wrap) new ResizeObserver(() => { if (worldState.active) resizeCanvases(); }).observe(wrap);
    }

    worldState.initialized = true;
    if (HWLab.state.project) configureForProject(HWLab.state.project);
    resizeCanvases();
    rebuildScene();
  }

  function setActive(active) {
    worldState.active = active;
    const wrap2d = document.getElementById('stage2dWrap');
    const wrap3d = document.getElementById('world3dStage');
    if (wrap2d) wrap2d.classList.toggle('hidden', active);
    if (wrap3d) {
      wrap3d.classList.toggle('hidden', !active);
      wrap3d.classList.toggle('flex', active);
    }
    if (active) {
      init();
      resizeCanvases();
      worldState.sceneDirty = true;
      renderFrame();
    } else {
      worldState.hoveredHit = null;
      worldState.hoveredWire = null;
      if (HWLab.Inspector) HWLab.Inspector.hideHoverTooltip();
    }
  }

  function renderFrame() {
    if (!worldState.active || !worldState.initialized || !HWLab.state.project) return;
    if (vpW < 10 || vpH < 10) resizeCanvases();
    if (worldState.autoSpin && !worldState.dragging) worldState.goalYaw += 0.008;

    const ease = 0.16;
    worldState.yaw += (worldState.goalYaw - worldState.yaw) * ease;
    worldState.pitch += (worldState.goalPitch - worldState.pitch) * ease;
    worldState.dist += (worldState.goalDist - worldState.dist) * ease;
    worldState.targetX += (worldState.goalTx - worldState.targetX) * ease;
    worldState.targetY += (worldState.goalTy - worldState.targetY) * ease;
    worldState.targetZ += (worldState.goalTz - worldState.targetZ) * ease;

    const zoomEl = document.getElementById('world3dZoomReadout');
    if (zoomEl) zoomEl.textContent = `Zoom: ${(worldState.baseDist / Math.max(1, worldState.dist)).toFixed(1)}×`;

    if (worldState.sceneDirty) rebuildScene();
    updateCameraMatrices();

    const activeLights = computeActiveLedLights();
    if (gl) renderWebGL();
    else if (ctx2d) renderCanvas2D(activeLights);
    renderHud(activeLights);
  }

  HWLab.World3D = {
    state: worldState,
    init,
    setActive,
    setPreset,
    configureForProject,
    markDirty: () => { worldState.sceneDirty = true; },
    markSilkDirty: () => { worldState.silkDirty = true; worldState.sceneDirty = true; },
    renderFrame,
    isViewingBack: () => camPos[2] < 0,
    getWireTargets: () => wireTargets,
    getTriangles: () => ({ opaqueTris, transTris }),
  };
})(window.HWLab);
