(function (Sim) {
  'use strict';

  // =========================================================================
  // TRUE-TO-SCALE 3D WORLD MODE (EXACT 0.01 mm DATASHEET HARDWARE ENGINE)
  // Dual backend: WebGL 1.0 (smooth-normal PBR/Blinn-Phong + Z-buffer)
  //               + High-precision Canvas 2D 3D software fallback
  // =========================================================================

  // Verified Physical Datasheet Dimensions (all units in exact millimeters)
  const SPECS = {
    PITCH:           2.54,   // Standard 0.100 in perfboard grid
    BOARD_W:        40.00,   // 4 x 6 cm double-sided FR-4 perfboard
    BOARD_H:        60.00,
    BOARD_T:         1.60,   // Standard 1.60 mm FR-4 thickness
    PAD_OD:          1.70,   // Plated copper annular ring OD
    PAD_ID:          1.00,   // Through-hole drill ID
    MOUNT_X:        17.50,   // 4 corner M2 mounting hole centers
    MOUNT_Y:        27.50,
    MOUNT_OD:        3.40,
    MOUNT_ID:        2.20,   // M2 clearance hole

    // WS2812D-F5 5 mm Diffused RGB LED (Worldsemi datasheet)
    LED_STANDOFF:    3.00,   // Uniform +3.00 mm cardboard spacer leg-splay gap
    LED_FLANGE_D:    5.80,
    LED_FLANGE_H:    1.00,
    LED_BODY_D:      5.00,
    LED_CYL_H:       5.20,   // 1.00 + 5.20 + 2.50 dome = 8.70 mm exact body height
    LED_DOME_R:      2.50,
    LED_LEAD_W:      0.50,   // 0.50 x 0.50 mm inline alloy leads @ 1.27 mm pitch
    LED_INLINE_P:    1.27,

    // Tactile Push Button 6 x 6 x 5.5 mm (SW_MODE, SW_COLOR)
    BTN_W:           6.00,
    BTN_BASE_H:      3.00,
    BTN_CAP_H:       0.45,
    BTN_TOTAL_H:     5.50,   // Plunger top at +5.50 mm above PCB
    BTN_PLUNGER_D:   3.50,

    // SPDT Slide Switch SS12D00G3 (SW_PWR)
    SW_W:            8.60,
    SW_D:            4.30,
    SW_H:            3.80,
    SW_KNOB_W:       2.00,
    SW_KNOB_D:       1.50,
    SW_KNOB_H:       3.00,   // G3 = 3.00 mm actuator handle
    SW_TRAVEL:       1.50,

    // 8-Pin DIP IC Socket (0.300 in / 7.62 mm row spacing) + ATtiny85-20PU
    SOCK_L:         10.16,
    SOCK_W:         10.16,
    SOCK_H:          4.50,
    MCU_L:           9.27,   // Microchip PDIP-8 spec (9.02–9.53 mm)
    MCU_W:           6.35,   // Microchip PDIP-8 spec (6.10–6.60 mm)
    MCU_H:           3.30,

    // Passives (Back-mounted)
    RES_D_END:       2.30,   // 1/4 W axial resistor
    RES_D_MID:       2.08,
    RES_L:           6.30,
    RES_LEAD_D:      0.55,
    DIODE_D:         2.60,   // 1N4007 DO-41 package
    DIODE_L:         4.80,
    DIODE_LEAD_D:    0.80,
    CAP470_D:        6.00,   // 470 uF 10 V 6 x 11 mm radial bent 90 deg flat
    CAP470_L:       11.00,
    CAP470_LEAD_D:   0.50,
    CAP104_D:        4.80,   // 100 nF (104) 50 V ceramic disc
    CAP104_T:        2.50,

    // 30 AWG B-30-1000 PVC Insulated Wire (Real physical specs)
    WIRE_OD:         0.55,   // 0.255 mm solid tinned copper core + PVC jacket = 0.55 mm OD
    WIRE_CORE_D:     0.255,  // Bare stripped 30 AWG conductor diameter
    WIRE_STRIP_LEN:  0.85,   // Exposed bare tinned end before insulation jacket
    WIRE_BEND_R:     0.90,   // Natural hand-bent corner fillet radius
    BATT_WIRE_OD:    0.55,   // Matching 30 AWG B-30-1000 PVC battery leads (strain-relieved w/ Kapton)

    // Split Kapton Tape (20 mm width) + Twin 23.0 mm PCB-Mount CR2032 Holders (8.0 mm tall) + ECR2032 Cells
    KAPTON_W:       36.00,
    KAPTON_H:       20.00,
    KAPTON_T:        0.14,   // 2 overlapping layers (~0.07 mm each)
    HOLDER_D:       23.00,   // Measured physical holder circle OD (~22.5–23.0 mm; 25.0 mm w/ + tab)
    HOLDER_H:        8.00,   // Measured physical holder height (base to rim, excluding bent pins)
    CELL_D:         20.00,   // IEC CR2032 exact: 20.00 x 3.20 mm
    CELL_H:          3.20,

    // Optional Back Armor (MECH1): 40 x 60 x 2 mm clear acrylic + 3x M2x16 + 9x M2 nuts
    ACRYLIC_T:       2.00,
    ACRYLIC_GAP:    10.40,   // Rear gap behind back PCB face (-0.80 to -11.20 mm)
    M2_SHAFT_D:      2.00,
    M2_LEN:         16.00,
    M2_HEAD_D:       3.80,
    M2_HEAD_H:       1.60,
    M2_NUT_AF:       4.00,   // ISO 4032 M2 hex nut: 4.00 mm across flats x 1.60 mm thick
    M2_NUT_H:        1.60,
  };

  const HALF_T = SPECS.BOARD_T / 2; // 0.80 mm
  const mmX = (col) => (col - 7.5) * SPECS.PITCH;
  const mmY = (row) => (10.5 - row) * SPECS.PITCH;

  // -------------------------------------------------------------------------
  // WORLD STATE & CAMERA PRESETS
  // -------------------------------------------------------------------------
  const worldState = {
    active: false,
    initialized: false,
    backend: 'canvas2d',
    yaw: 0.44,
    pitch: 0.26,
    dist: 156,
    targetX: 0,
    targetY: 13.5,
    targetZ: 0,
    goalYaw: 0.44,
    goalPitch: 0.26,
    goalDist: 156,
    goalTx: 0,
    goalTy: 13.5,
    goalTz: 0,
    explode: 0,
    ambientLight: 0.30, // 0.00 = Pitch Black -> 1.00 = Bright Daylight (default 30% Dim Room)
    godRays: true,
    showHolders: true,
    showArmor: true,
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
    activePreset: 'iso',
    autoHidHolders: false,
    autoHidArmor: false,
  };

  const CAM_PRESETS = {
    iso:    { yaw: 0.44,  pitch: 0.26, dist: 158, tx: 0,    ty: 13.5,  tz: 0 },
    front:  { yaw: 0.0,   pitch: 0.03, dist: 156, tx: 0,    ty: 13.5,  tz: 0 },
    back:   { yaw: Math.PI, pitch: 0.04, dist: 156, tx: 0,  ty: 13.5,  tz: 0 },
    side:   { yaw: Math.PI * 0.48, pitch: 0.06, dist: 94, tx: 0, ty: -1.5, tz: 1.0 },
    ledleg: { yaw: 1.08,  pitch: 0.14, dist: 26,  tx: 0,    ty: -15.2, tz: 4.0 },
    socket: { yaw: Math.PI - 0.28, pitch: 0.18, dist: 38, tx: 0, ty: -1.3, tz: -3.2 },
    wires:  { yaw: Math.PI + 0.24, pitch: 0.22, dist: 40, tx: -1.5, ty: -11.0, tz: -1.5 },
  };

  // Triangle format: per-vertex pos & smooth normals + RGBA + emissive + metalness + ledIdx
  let opaqueTris = [];
  let transTris = [];
  let ledAnchors = [];
  let hitTargets = [];
  let wireTargets = [];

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

  // Canvas 2D contexts
  let mainCanvas = null;
  let ctx2d = null;
  let hudCanvas = null;
  let hudCtx = null;

  // Cached camera matrices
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
    out[0] = xx; out[4] = xy; out[8]  = xz; out[12] = -(xx * ex + xy * ey + xz * ez);
    out[1] = yx; out[5] = yy; out[9]  = yz; out[13] = -(yx * ex + yy * ey + yz * ez);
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
    makePerspective(projMat, (36 * Math.PI) / 180, Math.max(0.4, vpW / Math.max(1, vpH)), 1.8, 420);
    mulMat4(mvpMat, projMat, viewMat);
  }

  function projectPoint(x, y, z) {
    const cx = mvpMat[0] * x + mvpMat[4] * y + mvpMat[8]  * z + mvpMat[12];
    const cy = mvpMat[1] * x + mvpMat[5] * y + mvpMat[9]  * z + mvpMat[13];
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
  // HIGH-PRECISION 3D MESH PRIMITIVES (SMOOTH NORMALS + PBR MATERIALS)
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
      em: opts.emissive || 0,
      metal: opts.metal || 0,
      ledIdx: opts.ledIdx !== undefined ? opts.ledIdx : -1,
      depthBias: opts.depthBias || 0,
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

  // Chamfered box (for molded IC epoxy bodies like ATtiny85-20PU)
  function addBevelBox(cx, cy, cz, sx, sy, sz, bevel, col, opts = {}) {
    const b = Math.min(bevel, sx * 0.2, sy * 0.2, sz * 0.35);
    const ix = sx - 2 * b, iy = sy - 2 * b;
    const hz = sz / 2, hzm = hz - b;
    // Center straight band
    addBox(cx, cy, cz, sx, sy, sz - 2 * b, col, opts);
    // Top (+Z) and Bottom (-Z) beveled frustum caps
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
      // Optional shaved flat rim notch rotated to match actual LED DIN/DOUT axis!
      if (flatX !== null) {
        const proj0 = rx0 * cfa + ry0 * sfa;
        if (proj0 > flatX) {
          const excess = proj0 - flatX;
          rx0 -= excess * cfa;
          ry0 -= excess * sfa;
        }
        const proj1 = rx1 * cfa + ry1 * sfa;
        if (proj1 > flatX) {
          const excess = proj1 - flatX;
          rx1 -= excess * cfa;
          ry1 -= excess * sfa;
        }
      }
      ring0.push([x0 + ux * rx0 + vx * ry0, y0 + uy * rx0 + vy * ry0, z0 + uz * rx0 + vz * ry0]);
      ring1.push([x1 + ux * rx1 + vx * ry1, y1 + uy * rx1 + vy * ry1, z1 + uz * rx1 + vz * ry1]);
      rNorms.push(norm3(ux * ca + vx * sa + ax * slope, uy * ca + vy * sa + ay * slope, uz * ca + vz * sa + az * slope));
    }
    const nCap0 = [-ax, -ay, -az];
    const nCap1 = [ax, ay, az];
    for (let i = 0; i < segs; i++) {
      const j = (i + 1) % segs;
      const a = ring0[i], b = ring0[j], c = ring1[j], d = ring1[i];
      const ni = rNorms[i], nj = rNorms[j];
      pushTriSmooth(list, a, b, c, ni, nj, nj, col, opts);
      pushTriSmooth(list, a, c, d, ni, nj, ni, col, opts);
      if (cap0 && r0 > 0.01) {
        pushTriSmooth(list, [x0, y0, z0], b, a, nCap0, nCap0, nCap0, col, opts);
      }
      if (cap1 && r1 > 0.01) {
        pushTriSmooth(list, [x1, y1, z1], d, c, nCap1, nCap1, nCap1, col, opts);
      }
    }
  }

  function addHexNutZ(cx, cy, z0, z1, acrossFlats, holeR, col, opts = {}) {
    // True 6-sided ISO M2 hex nut (radius to vertex = AF / sqrt(3))
    const outerR = acrossFlats / Math.sqrt(3);
    addCylinder(cx, cy, z0, cx, cy, z1, outerR, outerR, 6, col, opts);
    if (holeR > 0) {
      addDiscZ(cx, cy, z0 - 0.02, holeR, -1, 10, [0.06, 0.08, 0.12]);
      addDiscZ(cx, cy, z1 + 0.02, holeR,  1, 10, [0.06, 0.08, 0.12]);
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
        const na = [ct0 * cp0, st0 * cp0, sp0];
        const nb = [ct1 * cp0, st1 * cp0, sp0];
        const nc = [ct1 * cp1, st1 * cp1, sp1];
        const nd = [ct0 * cp1, st0 * cp1, sp1];
        const a = [cx + na[0] * r, cy + na[1] * r, cz + na[2] * r];
        const b = [cx + nb[0] * r, cy + nb[1] * r, cz + nb[2] * r];
        const c = [cx + nc[0] * r, cy + nc[1] * r, cz + nc[2] * r];
        const d = [cx + nd[0] * r, cy + nd[1] * r, cz + nd[2] * r];
        pushTriSmooth(list, a, b, c, na, nb, nc, col, opts);
        if (st < stacks - 1) {
          pushTriSmooth(list, a, c, d, na, nc, nd, col, opts);
        }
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
        if (axis === 'yz') {
          [px, py, pz] = [pz, px, py];
          [nx, ny, nz] = [nz, nx, ny];
        } else if (axis === 'xz') {
          [px, py, pz] = [px, pz, py];
          [nx, ny, nz] = [nx, nz, ny];
        }
        ring.push([cx + px, cy + py, cz + pz]);
        nr.push([nx, ny, nz]);
      }
      pts.push(ring);
      norms.push(nr);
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

  // Smooth concave 60/40 leaded solder fillet cone around a trimmed component pin
  function addSolderFillet(px, py, zBoard, dirZ, rBase, height) {
    const solderCol = [0.89, 0.92, 0.96];
    const z0   = zBoard + dirZ * 0.055;
    const zMid = z0 + dirZ * height * 0.48;
    const zTip = z0 + dirZ * height;
    addCylinder(px, py, z0, px, py, zMid, rBase, rBase * 0.56, 10, solderCol, { metal: 0.68, cap0: false });
    addCylinder(px, py, zMid, px, py, zTip, rBase * 0.56, 0.25, 10, solderCol, { metal: 0.72, cap0: false });
    addSphere(px, py, zTip, 0.26, 0.26, 0.16, 4, 8, [0.92, 0.95, 0.98], { metal: 0.72 });
  }

  function addTubePath(pts, radius, col, segs = 8, opts = {}) {
    if (!pts || pts.length < 2) return;
    // Drop degenerate duplicate points so cylinder axes stay well-defined
    const clean = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const prev = clean[clean.length - 1];
      const cur = pts[i];
      if (Math.hypot(cur[0] - prev[0], cur[1] - prev[1], cur[2] - prev[2]) > 1e-4) {
        clean.push(cur);
      }
    }
    if (clean.length < 2) return;
    const baseCap0 = opts.cap0 !== false;
    const baseCap1 = opts.cap1 !== false;
    for (let i = 0; i < clean.length - 1; i++) {
      const a = clean[i], b = clean[i + 1];
      const segOpts = {
        ...opts,
        cap0: i === 0 ? baseCap0 : false,
        cap1: i === clean.length - 2 ? baseCap1 : false,
      };
      addCylinder(a[0], a[1], a[2], b[0], b[1], b[2], radius, radius, segs, col, segOpts);
      if (i > 0) {
        // Rounded knuckle at bends so tube joints stay completely seamless under 12x macro zoom
        const pPrev = clean[i - 1];
        const v1 = norm3(a[0] - pPrev[0], a[1] - pPrev[1], a[2] - pPrev[2]);
        const v2 = norm3(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
        const dot = v1[0] * v2[0] + v1[1] * v2[1] + v1[2] * v2[2];
        if (dot < 0.9995) {
          addSphere(a[0], a[1], a[2], radius * 1.003, radius * 1.003, radius * 1.003, 5, segs, col, opts);
        }
      }
    }
  }

  // Exact parametric 3D polyline sampling & slicing (0.000 mm seam guarantee!)
  function computeCumDist3D(pts3) {
    const cumD = [0];
    for (let i = 1; i < pts3.length; i++) {
      cumD.push(cumD[i - 1] + Math.hypot(
        pts3[i][0] - pts3[i - 1][0],
        pts3[i][1] - pts3[i - 1][1],
        pts3[i][2] - pts3[i - 1][2]
      ));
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
        return [
          a[0] + (b[0] - a[0]) * t,
          a[1] + (b[1] - a[1]) * t,
          a[2] + (b[2] - a[2]) * t,
        ];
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
      if (cumD[i] > s + 1e-4 && cumD[i] < e - 1e-4) {
        out.push(pts3[i].slice());
      }
    }
    const pEnd = samplePolyline3D(pts3, cumD, e);
    const last = out[out.length - 1];
    if (Math.hypot(pEnd[0] - last[0], pEnd[1] - last[1], pEnd[2] - last[2]) > 1e-4) {
      out.push(pEnd);
    }
    return out;
  }

  // Smooth corner rounding in 3D for battery & pigtail leads
  function roundPolyline3D(pts3, bendR) {
    if (pts3.length <= 2) return pts3.slice();
    const out = [pts3[0].slice()];
    for (let i = 1; i < pts3.length - 1; i++) {
      const p0 = pts3[i - 1], p1 = pts3[i], p2 = pts3[i + 1];
      const v1 = [p0[0] - p1[0], p0[1] - p1[1], p0[2] - p1[2]];
      const v2 = [p2[0] - p1[0], p2[1] - p1[1], p2[2] - p1[2]];
      const l1 = Math.hypot(v1[0], v1[1], v1[2]);
      const l2 = Math.hypot(v2[0], v2[1], v2[2]);
      if (l1 < 0.05 || l2 < 0.05) {
        out.push(p1.slice());
        continue;
      }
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

  // Insulated battery/pigtail lead with exact overlapped stripped tinned copper ends (0.000 mm gap!)
  function addInsulatedBatteryLead(pts3Raw, jacketCol, stripStart, stripEnd) {
    const smooth = roundPolyline3D(pts3Raw, 1.35);
    const cumD = computeCumDist3D(smooth);
    const totalLen = cumD[cumD.length - 1];
    if (totalLen < 0.1) return;
    const rIns = SPECS.BATT_WIRE_OD / 2;
    const rCore = SPECS.WIRE_CORE_D / 2;
    const metalCol = [0.87, 0.91, 0.96];
    const s0 = Math.min(stripStart, totalLen * 0.30);
    const s1 = Math.min(stripEnd, totalLen * 0.30);
    const overlap = 0.18;
    const jacketPts = slicePolyline3D(smooth, cumD, s0, totalLen - s1);
    if (jacketPts.length >= 2) {
      addTubePath(jacketPts, rIns, jacketCol, 8, { metal: 0.12 });
    }
    if (s0 > 0.02) {
      const bare0 = slicePolyline3D(smooth, cumD, 0, Math.min(totalLen, s0 + overlap));
      if (bare0.length >= 2) addTubePath(bare0, rCore * 1.05, metalCol, 6, { metal: 0.95 });
    }
    if (s1 > 0.02) {
      const bare1 = slicePolyline3D(smooth, cumD, Math.max(0, totalLen - s1 - overlap), totalLen);
      if (bare1.length >= 2) addTubePath(bare1, rCore * 1.05, metalCol, 6, { metal: 0.95 });
    }
  }

  // Smooth quarter-circle 90-degree bent metallic component lead from body into PCB hole
  function addBentLead(xBody, yBody, zBody, xHole, yHole, zHole, radius, metalCol) {
    const dx = xHole - xBody, dy = yHole - yBody;
    const lenXY = Math.hypot(dx, dy);
    const dz = zHole - zBody;
    const lenZ = Math.abs(dz);
    const zDir = dz >= 0 ? 1 : -1;
    const rBend = Math.min(0.65, lenXY * 0.85, lenZ * 0.42);
    const pts = [[xBody, yBody, zBody]];
    if (lenXY > 0.05 && rBend > 0.05) {
      const ux = dx / lenXY, uy = dy / lenXY;
      const cxArc = xHole - ux * rBend;
      const cyArc = yHole - uy * rBend;
      const czArc = zBody + zDir * rBend;
      if (lenXY > rBend + 0.02) {
        pts.push([cxArc, cyArc, zBody]);
      }
      const arcSteps = 5;
      for (let k = 1; k <= arcSteps; k++) {
        const ang = (k / arcSteps) * (Math.PI / 2);
        pts.push([
          cxArc + ux * Math.sin(ang) * rBend,
          cyArc + uy * Math.sin(ang) * rBend,
          czArc - zDir * Math.cos(ang) * rBend,
        ]);
      }
    }
    pts.push([xHole, yHole, zHole]);
    addTubePath(pts, radius, metalCol, 10, { metal: 0.90 });
  }

  // -------------------------------------------------------------------------
  // TUTORIAL STAGE VISIBILITY IN 3D
  // -------------------------------------------------------------------------
  function getStageVisibility() {
    if (!Sim.state.tutorialMode) {
      return {
        stepId: 99,
        frontControls: true,
        frontLeds: true,
        backParts: true,
        traces: true,
        kapton: worldState.showHolders,
        holders: worldState.showHolders,
        armor: worldState.showArmor,
        unlitLeds: false,
      };
    }
    const stepId = Sim.state.tutorialStepId || 1;
    return {
      stepId,
      frontControls: stepId >= 9,
      frontLeds: stepId >= 12,
      backParts: stepId >= 3,
      traces: stepId >= 13,
      kapton: stepId === 19 || (stepId >= 20 && worldState.showHolders),
      holders: stepId >= 20 ? worldState.showHolders : false,
      armor: stepId >= 21 ? worldState.showArmor : false,
      unlitLeds: stepId < 20,
    };
  }

  // -------------------------------------------------------------------------
  // PHYSICAL 30 AWG B-30-1000 PVC WIRE ROUTER (STRIPPED ENDS, BENDS & ARCHES)
  // -------------------------------------------------------------------------
  function buildOccupiedPadMap(leds) {
    const map = new Map();
    leds.forEach(led => {
      Object.entries(led.pins).forEach(([pName, [c, r]]) => {
        map.set(`${c},${r}`, `LED ${led.idx} ${pName} (${Sim.fmtCoord(c, r)})`);
      });
    });
    const compNames = {
      modeButton: 'MODE',
      powerSwitch: 'PWR',
      colorButton: 'COLOR',
      attiny85: 'ATtiny85',
      cap100nf: '0.1µF',
      resistor: '330Ω',
      diode: '1N4007',
      cap470uf: '470µF',
      battPads: 'BATT',
    };
    Object.entries(compNames).forEach(([key, short]) => {
      const comp = Sim.COMPONENTS[key];
      if (!comp || !comp.pins) return;
      comp.pins.forEach(p => {
        const [c, r] = p.coord;
        const tag = p.label.replace(/\s*\(.*?\)/g, '');
        map.set(`${c},${r}`, `${short} ${tag} (${Sim.fmtCoord(c, r)} / Back ${Sim.fmtBackCoord(c, r)})`);
      });
    });
    // Add DIP-8 Front-bridged breakout posts on Row H (Back Row M)
    map.set('7,8', 'DIP-8 P2 PB3 Breakout (07H / Back 07M)');
    map.set('8,8', 'DIP-8 P3 PB4 Breakout (08H / Back 08M)');
    map.set('9,8', 'DIP-8 P4 GND Breakout (09H / Back 09M)');
    return map;
  }

  function splitPolylineAtPads(poly, padMap) {
    const segs = [];
    let cur = [poly[0]];
    for (let i = 1; i < poly.length; i++) {
      const pt = poly[i];
      cur.push(pt);
      const key = `${pt[0]},${pt[1]}`;
      if (i < poly.length - 1 && padMap.has(key)) {
        segs.push(cur);
        cur = [pt];
      }
    }
    if (cur.length >= 2) segs.push(cur);
    return segs;
  }

  function roundPolyline2D(pts2, bendR) {
    if (pts2.length <= 2) return pts2.slice();
    const out = [pts2[0]];
    for (let i = 1; i < pts2.length - 1; i++) {
      const p0 = pts2[i - 1], p1 = pts2[i], p2 = pts2[i + 1];
      const v1x = p0[0] - p1[0], v1y = p0[1] - p1[1];
      const v2x = p2[0] - p1[0], v2y = p2[1] - p1[1];
      const l1 = Math.hypot(v1x, v1y), l2 = Math.hypot(v2x, v2y);
      if (l1 < 0.05 || l2 < 0.05) {
        out.push(p1);
        continue;
      }
      const r = Math.min(bendR, l1 * 0.42, l2 * 0.42);
      const q0 = [p1[0] + (v1x / l1) * r, p1[1] + (v1y / l1) * r];
      const q2 = [p1[0] + (v2x / l2) * r, p1[1] + (v2y / l2) * r];
      // 4-step quadratic Bezier fillet around corner p1
      for (let s = 0; s <= 4; s++) {
        const t = s / 4;
        const mt = 1 - t;
        out.push([
          mt * mt * q0[0] + 2 * mt * t * p1[0] + t * t * q2[0],
          mt * mt * q0[1] + 2 * mt * t * p1[1] + t * t * q2[1],
        ]);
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

  function routePhysicalKynarWire(pts2Raw, meta, placedSegs2D, zBoardSurface, zExplodeOff, padMap, passiveObstacles, backFilletKeys) {
    const rounded = roundPolyline2D(pts2Raw, SPECS.WIRE_BEND_R);
    const { pts, totalLen } = resamplePolyline2D(rounded, 0.55);
    if (pts.length < 2 || totalLen < 0.1) return;

    const rIns = SPECS.WIRE_OD / 2;      // 0.275 mm exact 30 AWG B-30-1000 PVC jacket (0.55 mm OD)
    const rCore = SPECS.WIRE_CORE_D / 2; // 0.128 mm exact 30 AWG bare tinned copper
    const zFlat = zBoardSurface - rIns - 0.03 + zExplodeOff;
    const zSolder = zBoardSurface - 0.20 + zExplodeOff;

    const cumD = [0];
    for (let i = 1; i < pts.length; i++) {
      cumD.push(cumD[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    }

    // Exposed stripped copper length: crisp ~0.35 mm bare lead emerging out of the solder fillet
    // into the PVC sleeve, clamped so even 2.54 mm 1-hole jumps always keep a full colored jacket!
    const stripLen = Math.min(SPECS.WIRE_STRIP_LEN, totalLen * 0.26);
    const smoothstep01 = (v) => {
      const t = Math.max(0, Math.min(1, v));
      return t * t * (3 - 2 * t);
    };

    const startKey = `${Math.round(meta.c0)},${Math.round(meta.r0)}`;
    const endKey = `${Math.round(meta.c1)},${Math.round(meta.r1)}`;

    // Pass 1: Compute continuous crossing arch lift (ignoring wires converging into a shared endpoint pad)
    const rawLifts = new Array(pts.length).fill(0);
    const crossOuter = 0.88;
    const crossInner = 0.28;
    const maxTotalLift = (SPECS.WIRE_OD + 0.04) * 2; // max 2-wire stack (~1.18 mm) keeps wires under rear holders!
    const pStart2 = pts[0];
    const pEnd2 = pts[pts.length - 1];
    for (let i = 0; i < pts.length; i++) {
      const [px, py] = pts[i];
      const dEdge = Math.min(cumD[i], totalLen - cumD[i]);
      const edgeFade = smoothstep01((dEdge - stripLen * 0.65) / 1.15);
      if (edgeFade <= 0.001) continue;

      let maxStack = 0;
      for (let s = 0; s < placedSegs2D.length; s++) {
        const seg = placedSegs2D[s];
        // Two wires converging into the same solder pad meet at the fillet rather than jumping vertically
        if (Math.hypot(px - pStart2[0], py - pStart2[1]) < 1.65 && (seg.startKey === startKey || seg.endKey === startKey)) continue;
        if (Math.hypot(px - pEnd2[0], py - pEnd2[1]) < 1.65 && (seg.startKey === endKey || seg.endKey === endKey)) continue;
        const dCross = distPointToSeg2D(px, py, seg.ax, seg.ay, seg.bx, seg.by);
        if (dCross < crossOuter) {
          const u = dCross <= crossInner ? 1.0 : (1.0 - (dCross - crossInner) / (crossOuter - crossInner));
          const hump = smoothstep01(u);
          const neededZ = seg.z - (SPECS.WIRE_OD + 0.04) * hump;
          const lift = Math.min(maxTotalLift, Math.max(0, zFlat - neededZ)) * edgeFade;
          if (lift > maxStack) maxStack = lift;
        }
      }
      rawLifts[i] = maxStack;
    }

    // Pass 2: Slope-limiting relaxation + smoothing so every crossing arch bends gently without steep cliffs
    let lifts = rawLifts.slice();
    const maxRisePerMm = 0.62;
    for (let i = 1; i < lifts.length; i++) {
      const ds = cumD[i] - cumD[i - 1];
      lifts[i] = Math.max(lifts[i], lifts[i - 1] - maxRisePerMm * ds);
    }
    for (let i = lifts.length - 2; i >= 0; i--) {
      const ds = cumD[i + 1] - cumD[i];
      lifts[i] = Math.max(lifts[i], lifts[i + 1] - maxRisePerMm * ds);
    }
    for (let i = 0; i < lifts.length; i++) {
      const dEdge = Math.min(cumD[i], totalLen - cumD[i]);
      lifts[i] *= smoothstep01((dEdge - stripLen * 0.50) / 1.05);
    }
    for (let pass = 0; pass < 2; pass++) {
      const next = lifts.slice();
      for (let i = 1; i < lifts.length - 1; i++) {
        next[i] = lifts[i - 1] * 0.25 + lifts[i] * 0.50 + lifts[i + 1] * 0.25;
      }
      lifts = next;
    }

    // Pass 3: Assemble 3D wire centerline and gently deflect around any adjacent Back passive cylinder
    const pts3 = [];
    for (let i = 0; i < pts.length; i++) {
      let [px, py] = pts[i];
      const dEdge = Math.min(cumD[i], totalLen - cumD[i]);
      let z = zFlat - lifts[i];
      if (dEdge < stripLen) {
        const s = smoothstep01(dEdge / Math.max(0.01, stripLen));
        z = zSolder + (z - zSolder) * s;
      }
      // Physical lateral clearance around Back axial passive bodies (e.g. 330R resistor at Col 10)
      if (passiveObstacles && dEdge > stripLen + 0.25) {
        const bodyFade = smoothstep01((dEdge - stripLen - 0.25) / 0.80);
        for (let oi = 0; oi < passiveObstacles.length; oi++) {
          const ob = passiveObstacles[oi];
          if (py >= ob.y0 - rIns && py <= ob.y1 + rIns) {
            const dx = px - ob.cx;
            const dz = z - ob.cz;
            const dist = Math.hypot(dx, dz);
            const minClear = ob.r + rIns + 0.05;
            if (dist < minClear && Math.abs(dx) > 0.05) {
              const reqDx = Math.sqrt(Math.max(0, minClear * minClear - dz * dz));
              const targetX = ob.cx + Math.sign(dx) * reqDx;
              px = px + (targetX - px) * bodyFade;
            }
          }
        }
      }
      pts3.push([px, py, z]);
    }

    // Recompute exact 3D arc-length along pts3 for zero-gap parametric slicing
    const cumD3 = computeCumDist3D(pts3);
    const totalLen3 = cumD3[cumD3.length - 1];
    const stripLen3 = Math.min(SPECS.WIRE_STRIP_LEN, totalLen3 * 0.26);

    // Record this wire's jacket footprint so later crossing wires arch smoothly over it
    for (let i = 0; i < pts3.length - 1; i++) {
      const a = pts3[i], b = pts3[i + 1];
      if (cumD3[i] >= stripLen3 * 0.85 && totalLen3 - cumD3[i + 1] >= stripLen3 * 0.85) {
        placedSegs2D.push({ ax: a[0], ay: a[1], bx: b[0], by: b[1], z: (a[2] + b[2]) / 2, startKey, endKey });
      }
    }

    // Exact parametric split with +0.16 mm bare-copper overlap INSIDE each cut PVC sleeve end:
    // Guarantees 0.000 mm air gap and 100% intact insulation on every wire of every length!
    const metalCol = [0.87, 0.91, 0.96];
    const bareOverlap = Math.min(0.16, Math.max(0.06, (totalLen3 - 2 * stripLen3) * 0.25));
    const bareStartPts = slicePolyline3D(pts3, cumD3, 0, Math.min(totalLen3, stripLen3 + bareOverlap));
    const jacketPts    = slicePolyline3D(pts3, cumD3, stripLen3, totalLen3 - stripLen3);
    const bareEndPts   = slicePolyline3D(pts3, cumD3, Math.max(0, totalLen3 - stripLen3 - bareOverlap), totalLen3);

    if (bareStartPts.length >= 2) {
      addTubePath(bareStartPts, rCore, metalCol, 6, { metal: 0.95 });
    }
    if (jacketPts.length >= 2) {
      addTubePath(jacketPts, rIns, meta.col, 8, { metal: 0.12 });
    }
    if (bareEndPts.length >= 2) {
      addTubePath(bareEndPts, rCore, metalCol, 6, { metal: 0.95 });
    }

    // Guarantee every wire endpoint lands inside a real Back solder fillet (never over an open dark hole!)
    if (backFilletKeys) {
      if (!backFilletKeys.has(startKey)) {
        addSolderFillet(pts3[0][0], pts3[0][1], zBoardSurface, -1, 0.74, 0.64);
        backFilletKeys.add(startKey);
      }
      if (!backFilletKeys.has(endKey)) {
        const last = pts3[pts3.length - 1];
        addSolderFillet(last[0], last[1], zBoardSurface, -1, 0.74, 0.64);
        backFilletKeys.add(endKey);
      }
    }

    wireTargets.push({
      net: meta.net,
      colorName: meta.colorName,
      colorHex: meta.colorHex,
      fromLabel: padMap.get(startKey) || Sim.fmtCoord(Math.round(meta.c0), Math.round(meta.r0)),
      toLabel: padMap.get(endKey) || Sim.fmtCoord(Math.round(meta.c1), Math.round(meta.r1)),
      fromCoord: [meta.c0, meta.r0],
      toCoord: [meta.c1, meta.r1],
      lengthMm: totalLen3 + 2.0, // includes stripped lead wrap allowance
      pts3,
    });
  }

  // -------------------------------------------------------------------------
  // BUILD EXACT 0.01 mm DATASHEET 3D HARDWARE SCENE
  // -------------------------------------------------------------------------
  function rebuildScene() {
    opaqueTris = [];
    transTris = [];
    ledAnchors = [];
    hitTargets = [];
    wireTargets = [];

    const state = Sim.state;
    const leds = Sim.activeLeds();
    const COMPS = Sim.COMPONENTS;
    const vis = getStageVisibility();
    const ex = worldState.explode;

    const zFrontCtrl = ex * 9.5;
    const zFrontLed  = ex * 15.5;
    const zTraces    = -ex * 5.5;
    const zBackParts = -ex * 10.5;
    const zAttinyEx  = -ex * 19.0;
    const zKapton    = -ex * 22.0;
    const zHolders   = -ex * 29.0;
    const zArmorEx   = -ex * 38.0;

    const METAL_TIN   = [0.82, 0.86, 0.91];
    const METAL_STEEL = [0.76, 0.80, 0.86];
    const METAL_GOLD  = [0.86, 0.72, 0.36];

    // Track every Back-side solder fillet & Back axial passive body so every wire lands in
    // a real solder joint and clears every component body cleanly!
    const backFilletKeys = new Set();
    const passiveObstacles = [];
    const addBackFillet = (c, r, rBase, height) => {
      addSolderFillet(mmX(c), mmY(r), -HALF_T, -1, rBase, height);
      backFilletKeys.add(`${c},${r}`);
    };

    // --- 1. 40.00 x 60.00 x 1.60 mm DOUBLE-SIDED FR-4 PERFBOARD ---
    const pcbAlpha = worldState.ghostPcb ? 0.28 : 1.0;
    const maskCol = [0.032, 0.32, 0.175];
    const fr4CoreCol = [0.58, 0.54, 0.35]; // Authentic yellowish-olive fiberglass FR-4 cut edge!
    const nxSub = 10, nySub = 14;
    const dxSub = SPECS.BOARD_W / nxSub, dySub = SPECS.BOARD_H / nySub;
    const hw = SPECS.BOARD_W / 2, hh = SPECS.BOARD_H / 2;
    const cCut = 1.05; // Subtle chamfered outer corners matching 2D rx=10 silhouette!
    for (let ix = 0; ix < nxSub; ix++) {
      const x0 = -hw + ix * dxSub, x1 = x0 + dxSub;
      for (let iy = 0; iy < nySub; iy++) {
        const y0 = -hh + iy * dySub, y1 = y0 + dySub;
        const isL = ix === 0, isR = ix === nxSub - 1;
        const isB = iy === 0, isT = iy === nySub - 1;
        if ((isL || isR) && (isB || isT)) {
          const sx = isR ? 1 : -1;
          const sy = isT ? 1 : -1;
          const cxOut = sx * hw, cyOut = sy * hh;
          const cxCut = sx * (hw - cCut), cyCut = sy * (hh - cCut);
          const cxIn  = isL ? x1 : x0;
          const cyIn  = isB ? y1 : y0;
          [HALF_T, -HALF_T].forEach((zf, fi) => {
            const tri = (ax, ay, bx, by, px, py) => {
              if (fi === 0) pushTri(targetList({ alpha: pcbAlpha }), ax, ay, zf, bx, by, zf, px, py, zf, maskCol, { alpha: pcbAlpha, depthBias: 0.85 });
              else pushTri(targetList({ alpha: pcbAlpha }), ax, ay, zf, px, py, zf, bx, by, zf, maskCol, { alpha: pcbAlpha, depthBias: 0.85 });
            };
            // Fan 3 outward-wound triangles from inner cell corner around the chamfered perimeter
            const ptsPerim = [
              [cxIn, cyOut],
              [cxCut, cyOut],
              [cxOut, cyCut],
              [cxOut, cyIn],
            ];
            if (sx * sy > 0) ptsPerim.reverse();
            for (let k = 0; k < ptsPerim.length - 1; k++) {
              tri(cxIn, cyIn, ptsPerim[k][0], ptsPerim[k][1], ptsPerim[k + 1][0], ptsPerim[k + 1][1]);
            }
          });
        } else {
          addQuad(x0, y0,  HALF_T, x1, y0,  HALF_T, x1, y1,  HALF_T, x0, y1,  HALF_T, maskCol, { alpha: pcbAlpha, depthBias: 0.85 });
          addQuad(x1, y0, -HALF_T, x0, y0, -HALF_T, x0, y1, -HALF_T, x1, y1, -HALF_T, maskCol, { alpha: pcbAlpha, depthBias: 0.85 });
        }
      }
    }
    // FR-4 fiberglass core edge (including 4 corner chamfers)
    addQuad(-hw + cCut,  hh,  HALF_T,  hw - cCut,  hh,  HALF_T,  hw - cCut,  hh, -HALF_T, -hw + cCut,  hh, -HALF_T, fr4CoreCol, { alpha: pcbAlpha });
    addQuad(-hw + cCut, -hh, -HALF_T,  hw - cCut, -hh, -HALF_T,  hw - cCut, -hh,  HALF_T, -hw + cCut, -hh,  HALF_T, fr4CoreCol, { alpha: pcbAlpha });
    addQuad( hw, -hh + cCut,  HALF_T,  hw, -hh + cCut, -HALF_T,  hw,  hh - cCut, -HALF_T,  hw,  hh - cCut,  HALF_T, fr4CoreCol, { alpha: pcbAlpha });
    addQuad(-hw, -hh + cCut, -HALF_T, -hw, -hh + cCut,  HALF_T, -hw,  hh - cCut,  HALF_T, -hw,  hh - cCut, -HALF_T, fr4CoreCol, { alpha: pcbAlpha });
    // 4 Corner chamfer walls
    addQuad(-hw + cCut,  hh,  HALF_T, -hw + cCut,  hh, -HALF_T, -hw,  hh - cCut, -HALF_T, -hw,  hh - cCut,  HALF_T, fr4CoreCol, { alpha: pcbAlpha });
    addQuad( hw,  hh - cCut,  HALF_T,  hw,  hh - cCut, -HALF_T,  hw - cCut,  hh, -HALF_T,  hw - cCut,  hh,  HALF_T, fr4CoreCol, { alpha: pcbAlpha });
    addQuad( hw - cCut, -hh,  HALF_T,  hw - cCut, -hh, -HALF_T,  hw, -hh + cCut, -HALF_T,  hw, -hh + cCut,  HALF_T, fr4CoreCol, { alpha: pcbAlpha });
    addQuad(-hw, -hh + cCut,  HALF_T, -hw, -hh + cCut, -HALF_T, -hw + cCut, -hh, -HALF_T, -hw + cCut, -hh,  HALF_T, fr4CoreCol, { alpha: pcbAlpha });

    // 4 Corner Unplated M2 Mounting Holes (±17.50, ±27.50 mm; ID 2.20 mm, matching PY-4cm*6cm board)
    [[-SPECS.MOUNT_X, SPECS.MOUNT_Y], [SPECS.MOUNT_X, SPECS.MOUNT_Y], [-SPECS.MOUNT_X, -SPECS.MOUNT_Y], [SPECS.MOUNT_X, -SPECS.MOUNT_Y]].forEach(([mx, my]) => {
      addDiscZ(mx, my,  HALF_T + 0.060, SPECS.MOUNT_ID / 2 + 0.18,  1, 16, [0.06, 0.16, 0.10], { alpha: pcbAlpha, depthBias: -0.25 });
      addDiscZ(mx, my,  HALF_T + 0.082, SPECS.MOUNT_ID / 2,         1, 16, [0.02, 0.03, 0.06], { alpha: pcbAlpha, depthBias: -0.45 });
      addDiscZ(mx, my, -HALF_T - 0.060, SPECS.MOUNT_ID / 2 + 0.18, -1, 16, [0.06, 0.16, 0.10], { alpha: pcbAlpha, depthBias: -0.25 });
      addDiscZ(mx, my, -HALF_T - 0.082, SPECS.MOUNT_ID / 2,        -1, 16, [0.02, 0.03, 0.06], { alpha: pcbAlpha, depthBias: -0.45 });
      addCylinder(mx, my, -HALF_T, mx, my, HALF_T, SPECS.MOUNT_ID / 2, SPECS.MOUNT_ID / 2, 14, [0.16, 0.17, 0.12], { cap0: false, cap1: false, alpha: pcbAlpha });
    });

    // 24 Solid Silver-Tinned Top & Bottom Oval Edge Pads (Cols 02..13 @ y = ±27.50 mm, no center hole)
    for (let c = 2; c <= 13; c++) {
      const px = mmX(c);
      [SPECS.MOUNT_Y, -SPECS.MOUNT_Y].forEach(py => {
        addOvalPadZ(px, py,  HALF_T + 0.055, 0.85, 1.45,  1, 12, METAL_TIN, { metal: 0.85, alpha: pcbAlpha, depthBias: -0.25 });
        addOvalPadZ(px, py, -HALF_T - 0.055, 0.85, 1.45, -1, 12, METAL_TIN, { metal: 0.85, alpha: pcbAlpha, depthBias: -0.25 });
      });
    }

    // 280 Plated Silver HASL Through-Hole Pads (14x20 @ 2.54 mm pitch, OD 1.70 mm, ID 1.00 mm)
    const padR = SPECS.PAD_OD / 2;
    const holeR = SPECS.PAD_ID / 2;
    for (let r = 1; r <= 20; r++) {
      const py = mmY(r);
      for (let c = 1; c <= 14; c++) {
        const px = mmX(c);
        addDiscZ(px, py,  HALF_T + 0.055, padR,   1, 10, METAL_TIN, { metal: 0.82, alpha: pcbAlpha, depthBias: -0.25 });
        addDiscZ(px, py,  HALF_T + 0.080, holeR,  1, 10, [0.04, 0.06, 0.09], { alpha: pcbAlpha, depthBias: -0.45 });
        addDiscZ(px, py, -HALF_T - 0.055, padR,  -1, 10, METAL_TIN, { metal: 0.82, alpha: pcbAlpha, depthBias: -0.25 });
        addDiscZ(px, py, -HALF_T - 0.080, holeR, -1, 10, [0.04, 0.06, 0.09], { alpha: pcbAlpha, depthBias: -0.45 });
      }
    }

    // --- 2. KEYCHAIN DOUBLE-COIL SPLIT RING & SPRING BARREL (TOP-LEFT HOLE: -17.5, +27.5 mm!) ---
    {
      const kx = -SPECS.MOUNT_X, ky = SPECS.MOUNT_Y;
      // Jump ring passing cleanly through Top-Left 2.20 mm hole (01A corner on Front / 01T on Back)
      addTorus(kx, ky + 2.0, 0, 2.2, 0.44, 18, 8, 'yz', METAL_STEEL, { metal: 0.92 });
      // Tight steel spring coil barrel (matching user's real keychain photos!)
      for (let i = 0; i < 8; i++) {
        const ly = ky + 5.0 + i * 1.45;
        addTorus(kx, ly, 0, 2.75, 0.44, 20, 8, 'xz', METAL_STEEL, { metal: 0.94 });
      }
      // Double-coil steel split ring (22.0 mm OD)
      addTorus(kx + 1.2, ky + 25.5,  0.42, 9.2, 0.72, 32, 10, 'xy', [0.84, 0.88, 0.94], { metal: 0.96 });
      addTorus(kx + 1.2, ky + 25.5, -0.42, 9.2, 0.72, 32, 10, 'xy', [0.78, 0.82, 0.88], { metal: 0.94 });
    }

    // --- 3. FRONT CONTROLS (+Z): 6x6x5.5 mm TACTILE BUTTONS & SS12D00G3 SLIDE SWITCH ---
    if (vis.frontControls) {
      const drawTactile3D = (comp, c1, r1, c2, r2, accentCol) => {
        const cx = (mmX(c1) + mmX(c2)) / 2;
        const cy = (mmY(r1) + mmY(r2)) / 2;
        const bz = HALF_T + zFrontCtrl;
        // 4 flat stamped-metal bent legs extending from housing sides into the 4 pads
        comp.pins.forEach(p => {
          const px = mmX(p.coord[0]), py = mmY(p.coord[1]);
          const sx = cx + Math.sign(px - cx) * 2.75;
          const sy = py;
          addBentLead(sx, sy, bz + 0.65, px, py, -HALF_T - 0.25, 0.24, METAL_TIN);
          addBackFillet(p.coord[0], p.coord[1], 0.76, 0.72);
        });
        // Black thermoplastic base (6.00 x 6.00 x 3.00 mm)
        addBox(cx, cy, bz + SPECS.BTN_BASE_H / 2, SPECS.BTN_W, SPECS.BTN_W, SPECS.BTN_BASE_H, [0.11, 0.13, 0.17]);
        // Brushed stainless steel cover plate (6.00 x 6.00 x 0.45 mm)
        addBox(cx, cy, bz + SPECS.BTN_BASE_H + SPECS.BTN_CAP_H / 2, SPECS.BTN_W, SPECS.BTN_W, SPECS.BTN_CAP_H, METAL_STEEL, { metal: 0.88 });
        // 4 Corner melted plastic retaining bosses (Ø 0.85 mm)
        [[-2.20, -2.20], [2.20, -2.20], [-2.20, 2.20], [2.20, 2.20]].forEach(([dx, dy]) => {
          addCylinder(cx + dx, cy + dy, bz + 3.40, cx + dx, cy + dy, bz + 3.72, 0.44, 0.36, 10, [0.09, 0.11, 0.15]);
        });
        // Accent collar ring + exact Ø 3.50 mm plunger rising to +5.50 mm total height
        addCylinder(cx, cy, bz + 3.45, cx, cy, bz + 3.85, 1.92, 1.85, 20, accentCol);
        addCylinder(cx, cy, bz + 3.45, cx, cy, bz + SPECS.BTN_TOTAL_H, SPECS.BTN_PLUNGER_D / 2, SPECS.BTN_PLUNGER_D / 2 - 0.08, 22, [0.13, 0.15, 0.20]);
        hitTargets.push({ x: cx, y: cy, z: bz + 3.0, r: 4.6, item: comp, action: comp.id });
      };

      if (vis.stepId >= 9) drawTactile3D(COMPS.modeButton,  1, 18, 4, 20, [0.62, 0.32, 0.90]);
      if (vis.stepId >= 11) drawTactile3D(COMPS.colorButton, 11, 18, 14, 20, [0.92, 0.24, 0.58]);

      // PWR SPDT Slide Switch SS12D00G3 (8.60 x 4.30 x 3.80 mm shell + 3.00 mm G3 handle)
      if (vis.stepId >= 10) {
        const comp = COMPS.powerSwitch;
        const cx = mmX(7);
        const cy = mmY(19);
        const bz = HALF_T + zFrontCtrl;
        comp.pins.forEach(p => {
          const px = mmX(p.coord[0]), py = mmY(p.coord[1]);
          const zPinTop = bz + 0.50;
          const zPinBot = -HALF_T - 0.30;
          addBox(px, py, (zPinTop + zPinBot) / 2, 0.60, 0.30, zPinTop - zPinBot, METAL_TIN, { metal: 0.90 });
          addBackFillet(p.coord[0], p.coord[1], 0.76, 0.72);
        });
        // Inner dark phenolic base + brushed sheet-metal shell
        addBox(cx, cy, bz + 0.5, SPECS.SW_W - 0.4, SPECS.SW_D - 0.3, 1.0, [0.12, 0.11, 0.10]);
        addBox(cx, cy, bz + SPECS.SW_H / 2 + 0.1, SPECS.SW_W, SPECS.SW_D, SPECS.SW_H - 0.2, METAL_STEEL, { metal: 0.86 });
        // Recessed track slot
        addBox(cx, cy, bz + SPECS.SW_H + 0.02, 5.80, 1.70, 0.25, [0.05, 0.07, 0.11]);
        // Ribbed G3 slider knob (2.00 x 1.50 x 3.00 mm, sliding ±1.50 mm)
        const nubX = state.powerOn ? (cx + SPECS.SW_TRAVEL) : (cx - SPECS.SW_TRAVEL);
        const nubCol = state.powerOn ? [0.06, 0.74, 0.50] : [0.34, 0.40, 0.48];
        addBox(nubX, cy, bz + SPECS.SW_H + SPECS.SW_KNOB_H / 2, SPECS.SW_KNOB_W, SPECS.SW_KNOB_D, SPECS.SW_KNOB_H, nubCol);
        // Grip ridges on top of handle
        [-0.55, 0, 0.55].forEach(rx => {
          addBox(nubX + rx, cy, bz + SPECS.SW_H + SPECS.SW_KNOB_H + 0.08, 0.22, SPECS.SW_KNOB_D - 0.1, 0.18, [0.05, 0.08, 0.12]);
        });
        hitTargets.push({ x: cx, y: cy, z: bz + 3.5, r: 5.2, item: comp, action: 'powerSwitch' });
      }
    }

    // --- 4. WS2812D-F5 5 mm DIFFUSED LEDs (+3.00 mm STANDOFF + 4 SPLAYED LEGS) ---
    if (vis.frontLeds) {
      const baseZ = HALF_T + SPECS.LED_STANDOFF + zFrontLed;
      const pinColMap = {
        VDD:  [0.94, 0.27, 0.27],
        GND:  [0.22, 0.74, 0.97],
        DIN:  [0.96, 0.62, 0.04],
        DOUT: [0.98, 0.75, 0.14],
      };

      leds.forEach((led) => {
        const cx = (mmX(led.col) + mmX(led.col + 1)) / 2;
        const cy = (mmY(led.row) + mmY(led.row + 1)) / 2;

        // Determine true horizontal/vertical inline lead axis: from (DOUT,VDD) side -> (GND,DIN) side
        const pinOrder = ['DOUT', 'VDD', 'GND', 'DIN'];
        const midLeftX  = (mmX(led.pins.DOUT[0]) + mmX(led.pins.VDD[0])) / 2;
        const midLeftY  = (mmY(led.pins.DOUT[1]) + mmY(led.pins.VDD[1])) / 2;
        const midRightX = (mmX(led.pins.GND[0])  + mmX(led.pins.DIN[0])) / 2;
        const midRightY = (mmY(led.pins.GND[1])  + mmY(led.pins.DIN[1])) / 2;
        const [ux, uy] = norm3(midRightX - midLeftX, midRightY - midLeftY, 0);

        // 4 real 0.50 mm splayed leads emerging inline at 1.27 mm pitch from underside of LED flange
        pinOrder.forEach((pName, idx) => {
          const [pc, pr] = led.pins[pName];
          const hx = mmX(pc), hy = mmY(pr);
          const inlineOff = (idx - 1.5) * SPECS.LED_INLINE_P; // -1.905, -0.635, +0.635, +1.905 mm
          const sx = cx + ux * inlineOff;
          const sy = cy + uy * inlineOff;

          // Smooth 4-point S-splay curve from z = baseZ down into exact hole (hx, hy, HALF_T)
          const pts = [
            [sx, sy, baseZ + 0.15],
            [sx + (hx - sx) * 0.28, sy + (hy - sy) * 0.28, HALF_T + (baseZ - HALF_T) * 0.68],
            [sx + (hx - sx) * 0.76, sy + (hy - sy) * 0.76, HALF_T + (baseZ - HALF_T) * 0.30],
            [hx, hy, HALF_T],
            [hx, hy, -HALF_T - 0.15],
          ];
          addTubePath(pts, SPECS.LED_LEAD_W / 2, METAL_TIN, 6, { metal: 0.90 });

          // Color-coded pin ring on front pad + authentic back 60/40 solder fillet cone
          addDiscZ(hx, hy, HALF_T + 0.06, 0.62, 1, 10, pinColMap[pName]);
          addBackFillet(pc, pr, 0.78, 0.76);
        });

        // Exact Worldsemi WS2812D-F5 milky diffused epoxy body:
        // Flange (Ø 5.80 x 1.00 mm with flat index notch) + Cylinder (Ø 5.00 x 5.20 mm) + Dome (r = 2.50 mm) = 8.70 mm
        const milky = [0.89, 0.92, 0.95];
        const zFlangeTop = baseZ + SPECS.LED_FLANGE_H;
        const zCylTop    = zFlangeTop + SPECS.LED_CYL_H;

        // Subtle internal dark silicon WS2812 die + reflective silver cup at base (visible at flange bottom)
        addBox(cx, cy, baseZ + 0.35, 1.30, 1.30, 0.35, [0.22, 0.25, 0.30]);

        addCylinder(cx, cy, baseZ, cx, cy, zFlangeTop, SPECS.LED_FLANGE_D / 2, SPECS.LED_FLANGE_D / 2, 22, milky, {
          flatChord: 2.55, flatAngle: Math.atan2(uy, ux), ledIdx: led.idx,
        });
        addCylinder(cx, cy, zFlangeTop, cx, cy, zCylTop, SPECS.LED_BODY_D / 2, SPECS.LED_BODY_D / 2 - 0.04, 22, milky, {
          cap0: false, cap1: false, ledIdx: led.idx,
        });
        addDome(cx, cy, zCylTop, SPECS.LED_DOME_R - 0.04, 8, 22, milky, { ledIdx: led.idx });

        ledAnchors.push({ idx: led.idx, x: cx, y: cy, z: zCylTop + SPECS.LED_DOME_R * 0.55, topZ: zCylTop + SPECS.LED_DOME_R, baseZ, led });
        hitTargets.push({ x: cx, y: cy, z: baseZ + 4.4, r: 3.4, item: led, action: 'led' });
      });
    }

    // --- 5. BACK-MOUNTED SUPPORT HARDWARE (-Z) ---
    if (vis.backParts) {
      const bz = -HALF_T + zBackParts;

      // 5a. 8-Pin DIP IC Socket (Step 3+) + Removable ATtiny85-20PU (inserted at Step 18!)
      if (vis.stepId >= 3) {
        const comp = COMPS.attiny85;
        const chipInserted = vis.stepId >= 18;
        const xMin = mmX(6), xMax = mmX(9);
        const yTop = mmY(9), yBot = mmY(12);
        const cx = (xMin + xMax) / 2;
        const cy = (yTop + yBot) / 2;
        const icZ = -HALF_T + zAttinyEx;

        // Exact 10.16 x 10.16 mm socket perimeter frame walls (covers all 8 Back pads by +0.42 mm!)
        const sh = SPECS.SOCK_H;
        const zSockMid = bz - sh / 2;
        const sockCol = [0.14, 0.17, 0.23];
        addBox(cx, yTop, zSockMid, SPECS.SOCK_L, 2.54, sh, sockCol);
        addBox(cx, yBot, zSockMid, SPECS.SOCK_L, 2.54, sh, sockCol);
        // Right end wall (Col 06 side = xMin): split around visible carved half-moon orientation notch!
        addBox(xMin - 0.57, cy + 1.85, zSockMid, 1.40, 1.40, sh - 0.35, sockCol);
        addBox(xMin - 0.57, cy - 1.85, zSockMid, 1.40, 1.40, sh - 0.35, sockCol);
        // Flush recessed U-notch cutout bay inside socket perimeter (zero protrusion into Col 05!)
        addBox(xMin - 0.15, cy, zSockMid + 0.15, 0.68, 2.30, sh - 0.55, [0.09, 0.11, 0.16]);
        addBox(xMin - 0.49, cy, zSockMid + 0.25, 0.16, 2.26, sh - 0.75, [0.28, 0.34, 0.44]);
        // Left end wall (Col 09 side = xMax)
        addBox(xMax + 0.57, cy, zSockMid, 1.40, 5.10, sh - 0.35, sockCol);

        comp.pins.forEach(p => {
          const px = mmX(p.coord[0]), py = mmY(p.coord[1]);
          const zPinTop = HALF_T + 0.25;
          const zPinBot = bz - sh + 0.05;
          addBox(px, py, (zPinTop + zPinBot) / 2, 0.50, 0.28, zPinTop - zPinBot, METAL_TIN, { metal: 0.88 });
          addBox(px, py, bz - sh - 0.04, 0.95, 0.95, 0.14, [0.76, 0.68, 0.42], { metal: 0.85 });
          addSolderFillet(px, py, HALF_T, 1, 0.68, 0.46);

          if (chipInserted) {
            const yBodyEdge = py > cy ? (cy + SPECS.MCU_W / 2 - 0.1) : (cy - SPECS.MCU_W / 2 + 0.1);
            addBox(px, (yBodyEdge + py) / 2, icZ - 5.80, 1.32, Math.abs(py - yBodyEdge) + 0.3, 0.32, METAL_TIN, { metal: 0.92 });
            addBox(px, py, icZ - 4.95, 1.15, 0.30, 1.55, METAL_TIN, { metal: 0.92 });
            addBox(px, py, icZ - 3.25, 0.48, 0.26, 2.00, METAL_TIN, { metal: 0.92 });
          }
        });

        // Flush Front-side lead breakout bridges (06L↔05L, 09L↔10L, 07I↔07H, 08I↔08H, 09I↔09H)
        (Sim.FRONT_BRIDGES || []).forEach(br => {
          if (vis.stepId < br.minStep) return;
          const x1 = mmX(br.from[0]), y1 = mmY(br.from[1]);
          const x2 = mmX(br.to[0]),   y2 = mmY(br.to[1]);
          addTubePath([[x1, y1, HALF_T + 0.22], [x2, y2, HALF_T + 0.22]], 0.28, METAL_TIN, 8, { metal: 0.94 });
          if (br.to[1] === 8) {
            // Bare clipped-lead breakout post passing through Row H (07H/08H/09H) to Back face
            addSphere(x2, y2, HALF_T + 0.22, 0.28, 0.28, 0.28, 5, 8, METAL_TIN, { metal: 0.94 });
            addCylinder(x2, y2, HALF_T + 0.22, x2, y2, -HALF_T - 0.35, 0.25, 0.25, 8, METAL_TIN, { metal: 0.92 });
            addSolderFillet(x2, y2, HALF_T, 1, 0.64, 0.42);
            addBackFillet(br.to[0], br.to[1], 0.78, 0.68);
          }
        });

        const zMcuCenter = icZ - 4.20 - SPECS.MCU_H / 2;
        if (chipInserted) {
          addBevelBox(cx, cy, zMcuCenter, SPECS.MCU_L, SPECS.MCU_W, SPECS.MCU_H, 0.35, [0.09, 0.11, 0.14]);
          addDiscZ(cx - SPECS.MCU_L / 2 + 0.68, cy, icZ - 7.52, 0.58, -1, 14, [0.22, 0.27, 0.35]);
          addDiscZ(xMin - 0.05, yTop - 1.55, icZ - 7.53, 0.55, -1, 14, [0.76, 0.82, 0.90], { metal: 0.4 });
        }

        hitTargets.push({ x: cx, y: cy, z: chipInserted ? zMcuCenter : zSockMid, r: 6.4, item: comp, action: 'comp' });
      }

      // 5b. 100 nF (0.1 uF, marked 104) 50 V Ceramic Disc Cap — STANDING UPRIGHT (Step 4+, clears DIP-8 & LED 2!)
      if (vis.stepId >= 4) {
        const comp = COMPS.cap100nf;
        const x = mmX(5), y1 = mmY(10), y2 = mmY(12);
        const cy = (y1 + y2) / 2;
        [[10, y1], [12, y2]].forEach(([row, py]) => {
          addBentLead(x, cy + (py - cy) * 0.42, bz - 1.50, x, py, HALF_T + 0.20, 0.25, METAL_TIN);
          addSolderFillet(x, py, HALF_T, 1, 0.66, 0.45);
          // Through-hole solder wick before wiring; full Back fillet once Phase 3 wires attach
          addBackFillet(5, row, vis.traces ? 0.74 : 0.58, vis.traces ? 0.64 : 0.34);
        });
        // Standing upright lenticular ceramic disc (2.5 mm thick along X, 4.8 mm diameter in Y-Z plane!)
        addSphere(x, cy, bz - 3.10, SPECS.CAP104_T / 2, SPECS.CAP104_D / 2, SPECS.CAP104_D / 2, 10, 18, [0.87, 0.53, 0.09]);
        hitTargets.push({ x, y: cy, z: bz - 3.10, r: 3.1, item: comp, action: 'comp' });
      }

      // 5c. 330 Ohm 1/4 W Blue 5-Band Metal-Film Axial Resistor (Step 5+, matching real stock)
      if (vis.stepId >= 5) {
        const comp = COMPS.resistor;
        const x = mmX(10), y1 = mmY(9), y2 = mmY(12);
        const cy = (y1 + y2) / 2;
        const zR = bz - 1.75; // +0.60 mm clearance under body so 30 AWG wires route cleanly beneath/beside
        const rBody = [0.22, 0.65, 0.90];
        const hl = SPECS.RES_L / 2;
        addBentLead(x, cy + hl - 0.25, zR, x, y1, HALF_T + 0.20, SPECS.RES_LEAD_D / 2, METAL_TIN);
        addBentLead(x, cy - hl + 0.25, zR, x, y2, HALF_T + 0.20, SPECS.RES_LEAD_D / 2, METAL_TIN);
        addSolderFillet(x, y1, HALF_T, 1, 0.66, 0.45);
        addSolderFillet(x, y2, HALF_T, 1, 0.66, 0.45);
        addBackFillet(10, 9,  vis.traces ? 0.74 : 0.58, vis.traces ? 0.64 : 0.34);
        addBackFillet(10, 12, 0.58, 0.34);
        passiveObstacles.push({ cx: x, cz: zR, y0: cy - hl, y1: cy + hl, r: SPECS.RES_D_END / 2 });

        // End bulbous caps + tapered waist (exact 6.30 mm total length)
        addCylinder(x, cy - hl,        zR, x, cy - hl + 1.05, zR, SPECS.RES_D_END / 2, SPECS.RES_D_END / 2, 18, rBody);
        addCylinder(x, cy - hl + 1.05, zR, x, cy - hl + 1.55, zR, SPECS.RES_D_END / 2, SPECS.RES_D_MID / 2, 18, rBody, { cap0: false, cap1: false });
        addCylinder(x, cy - hl + 1.55, zR, x, cy + hl - 1.55, zR, SPECS.RES_D_MID / 2, SPECS.RES_D_MID / 2, 18, rBody, { cap0: false, cap1: false });
        addCylinder(x, cy + hl - 1.55, zR, x, cy + hl - 1.05, zR, SPECS.RES_D_MID / 2, SPECS.RES_D_END / 2, 18, rBody, { cap0: false, cap1: false });
        addCylinder(x, cy + hl - 1.05, zR, x, cy + hl,        zR, SPECS.RES_D_END / 2, SPECS.RES_D_END / 2, 18, rBody);

        // Exact 5 Color Bands: Orange (3), Orange (3), Black (0), Black (x1), Brown (±1%)
        [
          [ 2.15, SPECS.RES_D_END / 2 + 0.04, [0.97, 0.44, 0.08], 0.0],
          [ 1.15, SPECS.RES_D_MID / 2 + 0.04, [0.97, 0.44, 0.08], 0.0],
          [ 0.15, SPECS.RES_D_MID / 2 + 0.04, [0.08, 0.09, 0.12], 0.0],
          [-0.85, SPECS.RES_D_MID / 2 + 0.04, [0.08, 0.09, 0.12], 0.0],
          [-2.05, SPECS.RES_D_END / 2 + 0.04, [0.46, 0.21, 0.06], 0.0],
        ].forEach(([dy, rb, col, met]) => {
          addCylinder(x, cy + dy - 0.28, zR, x, cy + dy + 0.28, zR, rb, rb, 18, col, { cap0: false, cap1: false, metal: met });
        });
        hitTargets.push({ x, y: cy, z: zR, r: 3.6, item: comp, action: 'comp' });
      }

      // 5d. 1N4007 DO-41 Silicon Diode (Step 6+)
      if (vis.stepId >= 6) {
        const comp = COMPS.diode;
        const x = mmX(2), yK = mmY(14), yA = mmY(17);
        const cy = (yK + yA) / 2;
        const zD = bz - 1.65;
        addBentLead(x, cy + SPECS.DIODE_L / 2 - 0.25, zD, x, yK, HALF_T + 0.20, SPECS.DIODE_LEAD_D / 2, METAL_TIN);
        addBentLead(x, cy - SPECS.DIODE_L / 2 + 0.25, zD, x, yA, HALF_T + 0.20, SPECS.DIODE_LEAD_D / 2, METAL_TIN);
        addSolderFillet(x, yK, HALF_T, 1, 0.72, 0.48);
        addSolderFillet(x, yA, HALF_T, 1, 0.72, 0.48);
        addBackFillet(2, 14, vis.traces ? 0.78 : 0.62, vis.traces ? 0.68 : 0.38);
        addBackFillet(2, 17, vis.traces ? 0.78 : 0.62, vis.traces ? 0.68 : 0.38);
        passiveObstacles.push({ cx: x, cz: zD, y0: cy - SPECS.DIODE_L / 2, y1: cy + SPECS.DIODE_L / 2, r: SPECS.DIODE_D / 2 });

        addCylinder(x, cy - SPECS.DIODE_L / 2, zD, x, cy + SPECS.DIODE_L / 2, zD, SPECS.DIODE_D / 2, SPECS.DIODE_D / 2, 20, [0.10, 0.11, 0.13]);
        // Silver-grey Cathode band (1.00 mm wide) at upper 02N end
        addCylinder(x, cy + 1.05, zD, x, cy + 2.05, zD, SPECS.DIODE_D / 2 + 0.04, SPECS.DIODE_D / 2 + 0.04, 20, [0.88, 0.91, 0.95], { cap0: false, cap1: false, metal: 0.70 });
        hitTargets.push({ x, y: cy, z: zD, r: 3.8, item: comp, action: 'comp' });
      }

      // 5e. 470 uF 10 V Black Electrolytic Cap (Step 7–18 upright so Phase 3 wiring stays clear; Step 19+ folded 90 deg UPWARD!)
      if (vis.stepId >= 7) {
        const comp = COMPS.cap470uf;
        const x = mmX(14), yP = mmY(15), yN = mmY(16);
        const capBlk = [0.09, 0.10, 0.13];
        const rCap = SPECS.CAP470_D / 2;
        const foldedUp = vis.stepId >= 19;

        addSolderFillet(x, yP, HALF_T, 1, 0.68, 0.46);
        addSolderFillet(x, yN, HALF_T, 1, 0.68, 0.46);
        addBackFillet(14, 15, vis.traces ? 0.74 : 0.60, vis.traces ? 0.64 : 0.36);
        addBackFillet(14, 16, vis.traces ? 0.74 : 0.60, vis.traces ? 0.64 : 0.36);

        if (!foldedUp) {
          const cy = (yP + yN) / 2;
          const zBase = bz - 2.00;
          const zTop = zBase - SPECS.CAP470_L;
          addCylinder(x, yP, HALF_T + 0.20, x, yP, zBase - 0.30, SPECS.CAP470_LEAD_D / 2, SPECS.CAP470_LEAD_D / 2, 10, METAL_TIN, { metal: 0.90 });
          addCylinder(x, yN, HALF_T + 0.20, x, yN, zBase - 0.30, SPECS.CAP470_LEAD_D / 2, SPECS.CAP470_LEAD_D / 2, 10, METAL_TIN, { metal: 0.90 });
          addCylinder(x, cy, zBase, x, cy, zTop + 0.30, rCap, rCap, 24, capBlk, { metal: 0.20 });
          addCylinder(x, cy, zTop + 0.30, x, cy, zTop, rCap - 0.10, rCap - 0.25, 24, [0.84, 0.88, 0.92], { metal: 0.94 });
          // Vertical (-) side stripe panel along negative (yN = -Y) side of sleeve
          addBox(x, cy - rCap + 0.15, (zBase + zTop) / 2, 1.85, 0.45, SPECS.CAP470_L - 1.2, [0.80, 0.85, 0.90]);
          hitTargets.push({ x, y: cy, z: (zBase + zTop) / 2, r: 4.8, item: comp, action: 'comp' });
        } else {
          // Folded 90 deg UPWARD with +0.95 mm underside clearance so 30 AWG Red/Black wires pass cleanly underneath!
          const zC = bz - rCap - 0.95;
          const yBotCan = yP + 1.35;
          const yTopCan = yBotCan + SPECS.CAP470_L;
          const cy = (yBotCan + yTopCan) / 2;

          addBentLead(x - 0.70, yBotCan + 0.50, zC + 0.65, x, yP, HALF_T + 0.20, SPECS.CAP470_LEAD_D / 2, METAL_TIN);
          addBentLead(x + 0.70, yBotCan + 0.50, zC - 0.65, x, yN, HALF_T + 0.20, SPECS.CAP470_LEAD_D / 2, METAL_TIN);

          addCylinder(x, yBotCan,        zC, x, yBotCan + 1.10, zC, rCap - 0.12, rCap, 24, [0.14, 0.15, 0.18]);
          addCylinder(x, yBotCan + 1.10, zC, x, yBotCan + 1.55, zC, rCap, rCap - 0.22, 24, capBlk, { cap0: false, cap1: false });
          addCylinder(x, yBotCan + 1.55, zC, x, yBotCan + 2.00, zC, rCap - 0.22, rCap, 24, capBlk, { cap0: false, cap1: false });
          addCylinder(x, yBotCan + 2.00, zC, x, yTopCan - 0.30, zC, rCap, rCap, 24, capBlk, { cap0: false, cap1: false, metal: 0.20 });
          addCylinder(x, yTopCan - 0.30, zC, x, yTopCan, zC, rCap - 0.10, rCap - 0.25, 24, [0.84, 0.88, 0.92], { metal: 0.94 });
          // Authentic side-facing pale grey (-) polarity stripe along outer (-Z / side) flank, NOT a 360 deg ring!
          addBox(x + 0.35, cy + 0.4, zC - rCap + 0.12, 1.85, SPECS.CAP470_L - 2.2, 0.38, [0.80, 0.85, 0.90]);
          hitTargets.push({ x, y: cy, z: zC, r: 4.8, item: comp, action: 'comp' });
        }
      }

      // 5f. Rear Battery Lead Pads (10T BATT- at Step 15+, 07T BATT+ at Step 16+)
      if (vis.stepId >= 15) {
        const comp = COMPS.battPads;
        const p1x = mmX(7), p2x = mmX(10), py = mmY(20);
        addDiscZ(p2x, py, -HALF_T - 0.09, 1.10, -1, 14, [0.22, 0.74, 0.97]);
        addBackFillet(10, 20, 0.76, 0.70);
        if (vis.stepId >= 16) {
          addDiscZ(p1x, py, -HALF_T - 0.09, 1.10, -1, 14, [0.94, 0.27, 0.27]);
          addBackFillet(7,  20, 0.76, 0.70);
        }
        hitTargets.push({ x: vis.stepId >= 16 ? (p1x + p2x) / 2 : p2x, y: py, z: -HALF_T - 0.5, r: 3.6, item: comp, action: 'comp' });
      }
    }

    // --- 6. REAL PHYSICAL 30 AWG B-30-1000 PVC POINT-TO-POINT WIRING (7-COLOR ZERO-CONFUSION SCHEME) ---
    // Red=Regulated 5.3V VCC · Black=0V GND · Yellow=DATA · White=Pre-diode 6V · Purple=MODE · Blue=COLOR · Green=Series Link
    if (vis.traces) {
      const sets = Sim.getTraceSets();
      const padMap = buildOccupiedPadMap(leds);
      const placedSegs2D = [];

      const routeNetPolys = (polylines, net, colorName, colorHex, col) => {
        polylines.forEach(poly => {
          const discreteSegs = splitPolylineAtPads(poly, padMap);
          discreteSegs.forEach(seg => {
            const pts2 = seg.map(([c, r]) => [mmX(c), mmY(r)]);
            const first = seg[0], last = seg[seg.length - 1];
            routePhysicalKynarWire(
              pts2,
              {
                net,
                colorName,
                colorHex,
                col,
                c0: first[0], r0: first[1],
                c1: last[0],  r1: last[1],
              },
              placedSegs2D,
              -HALF_T,
              zTraces,
              padMap,
              passiveObstacles,
              backFilletKeys
            );
          });
        });
      };

      // Phase 3 build order: 1. Yellow DATA -> 2. Red VCC -> 3. Black GND -> 4. White/Purple/Blue Controls
      if (state.layers.data) {
        routeNetPolys(sets.data, 'DATA', 'Yellow 30AWG', '#facc15', [0.96, 0.78, 0.08]);
      }
      if (state.layers.vcc) {
        routeNetPolys(sets.vcc, 'VCC 5.3V', 'Red 30AWG', '#ef4444', [0.92, 0.16, 0.16]);
      }
      if (state.layers.gnd) {
        routeNetPolys(sets.gnd, 'GND 0V', 'Black 30AWG', '#94a3b8', [0.11, 0.13, 0.17]);
      }
      if (state.layers.ctrl && sets.ctrl.length >= 4) {
        routeNetPolys([sets.ctrl[0]], 'RAW 6V',    'White 30AWG',  '#f8fafc', [0.94, 0.96, 0.98]);
        routeNetPolys([sets.ctrl[1]], 'SW 6V→D1',  'White 30AWG',  '#f8fafc', [0.94, 0.96, 0.98]);
        routeNetPolys([sets.ctrl[2]], 'MODE PB3',  'Purple 30AWG', '#c084fc', [0.66, 0.34, 0.96]);
        routeNetPolys([sets.ctrl[3]], 'COLOR PB4', 'Blue 30AWG',   '#38bdf8', [0.14, 0.52, 0.96]);
      }
    }

    // --- 7. SPLIT 20 mm KAPTON TAPE + RIGID PLASTIC SHIELD (CLEARS DIP-8, 1N4007 & 470uF!) ---
    // Physical Z stack behind Back PCB (-0.80 mm):
    //   -0.80 to -1.65 mm: solder fillets & 30 AWG PVC wires
    //   -1.65 to -1.79 mm: 2 layers Kapton polyimide tape (0.14 mm)
    //   -1.79 to -2.09 mm: thin rigid plastic sheet (0.30 mm — fits M2x16 mm thin stack; use M2x20 for thick gift card + foam!)
    const zKaptonTop  = -HALF_T - 0.92 + zKapton;       // -1.72 mm
    const zPlasticMid = -HALF_T - 1.14 + zKapton * 1.1; // -1.94 mm (0.30 mm thin plastic sheet)
    if (vis.kapton) {
      // Top Zone: X in [-18.0, +18.0], Y in [+5.65, +25.00] (covers Rows A-H, clears DIP-8 +5.08 & M2 Nut 1 +25.19!)
      addBox(0, 15.325, zKaptonTop, SPECS.KAPTON_W, 19.35, SPECS.KAPTON_T, [0.94, 0.58, 0.06], { alpha: 0.30 });
      // Bottom Zone: trimmed narrower (Cols 03..13 -> X in [-12.0, +13.0], Y in [-25.50, -5.60]) covering Rows M-T & clearing DIP-8, 1N4007 & 470uF!
      addBox(0.5, -15.55, zKaptonTop, 25.0, 19.9, SPECS.KAPTON_T, [0.94, 0.58, 0.06], { alpha: 0.30 });
      // Clear ~0.30 mm rigid plastic shields (translucent blister-pack sheet + crisp edge trim so wires, Row M & 07T/10T stay 100% covered & visible!)
      const pFill = [0.62, 0.78, 0.92];
      const pEdge = [0.56, 0.80, 0.96];
      [
        [0,   15.65, 23.0, 18.7],
        [0.5, -15.40, 22.5, 19.4],
      ].forEach(([px, py, pw, ph]) => {
        addBox(px, py, zPlasticMid, pw, ph, 0.30, pFill, { alpha: 0.22 });
        addBox(px, py + ph / 2 - 0.14, zPlasticMid, pw, 0.28, 0.30, pEdge, { alpha: 0.50 });
        addBox(px, py - ph / 2 + 0.14, zPlasticMid, pw, 0.28, 0.30, pEdge, { alpha: 0.50 });
        addBox(px + pw / 2 - 0.14, py, zPlasticMid, 0.28, ph, 0.30, pEdge, { alpha: 0.50 });
        addBox(px - pw / 2 + 0.14, py, zPlasticMid, 0.28, ph, 0.30, pEdge, { alpha: 0.50 });
      });
    }

    // Steps 16–19 ONLY (matching 2D renderer.js & Step 16 instructions): Visible ~6 cm flying battery pigtails emerging from 07T & 10T
    // cleanly UNDER the Kapton (-1.72 mm) & clear plastic (-1.94 mm) out the LEFT edge (+X in 3D / Col 14 in Back view)!
    if (vis.stepId >= 16 && vis.stepId < 20) {
      addInsulatedBatteryLead([
        [mmX(7), mmY(20), -HALF_T - 0.22 + zTraces],
        [mmX(7) + 1.6, mmY(20) - 0.7, -HALF_T - 0.50 + zTraces],
        [13.5, mmY(20) - 1.1, -HALF_T - 0.52 + zTraces],
        [23.5, mmY(19.2), -HALF_T - 0.68 + zTraces],
      ], [0.94, 0.96, 0.98], 0.75, 1.35);
      addInsulatedBatteryLead([
        [mmX(10), mmY(20), -HALF_T - 0.22 + zTraces],
        [mmX(10) + 1.6, mmY(20) + 0.6, -HALF_T - 0.50 + zTraces],
        [14.0, mmY(19.0), -HALF_T - 0.52 + zTraces],
        [23.5, mmY(17.5), -HALF_T - 0.68 + zTraces],
      ], [0.11, 0.13, 0.17], 0.75, 1.35);
    }

    // --- 8. REAR POWER STAGE: THIN ADHESIVE + TWIN 23.0 mm x 8.0 mm CR2032 HOLDERS (PUSHED ~0.5 mm TO EDGES!) ---
    if (vis.holders) {
      const hz       = -HALF_T - 1.59 + zHolders; // -2.39 mm (0.30 mm tape -> holder top at -10.39 mm, clears M2x16 acrylic at -11.20 mm!)
      const zTapeTop = hz + 0.30;                 // -2.09 mm (true 0.30 mm rigid tape moving cleanly with holders!)
      if (state.powerSource === 'usb_lipo') {
        const ly = mmY(16.5);
        addBox(0, ly, (zTapeTop + hz) / 2, 18.0, 12.0, 0.30, [0.85, 0.87, 0.90]);
        addBox(0, ly, hz - 2.2, 21.0, 14.5, 4.4, [0.18, 0.22, 0.30], { metal: 0.55 });
        addBox(0, ly + 6.5, hz - 2.2, 18.0, 2.0, 4.6, [0.90, 0.62, 0.08], { alpha: 0.72 });
        addInsulatedBatteryLead([
          [-2.0, ly - 7.0, hz - 2.2],
          [mmX(7), mmY(20), hz - 1.2],
          [mmX(7), mmY(20), -HALF_T - 0.22 + zHolders],
        ], [0.94, 0.96, 0.98], 0, 0.75);
        addInsulatedBatteryLead([
          [ 2.0, ly - 7.0, hz - 2.2],
          [mmX(10), mmY(20), hz - 1.2],
          [mmX(10), mmY(20), -HALF_T - 0.22 + zHolders],
        ], [0.11, 0.13, 0.17], 0, 0.75);
        hitTargets.push({ x: 0, y: ly, z: hz - 2.2, r: 9.0, item: COMPS.backBatteryPack, action: 'comp' });
      } else {
        // Pushed ~0.5 mm from Top (+30) & Bottom (-30) PCB edges -> 13.00 mm open center bay!
        const rHold = SPECS.HOLDER_D / 2; // 11.50 mm exact
        const rCell = SPECS.CELL_D / 2;   // 10.00 mm exact
        const yH1 =  30.0 - 0.5 - rHold;  // +18.00 mm
        const yH2 = -30.0 + 0.5 + rHold;  // -18.00 mm

        [yH1, yH2].forEach((cy, hi) => {
          const tabDir = hi === 0 ? -1 : 1;
          // Thin double-sided adhesive pad + mandatory full-underside Kapton insulating BOTH bent pins & flush (-) clinch dots!
          addCylinder(0, cy, zTapeTop, 0, cy, hz, 8.8, 8.8, 24, [0.84, 0.86, 0.90]);
          addBox(0, cy, hz + 0.06, 20.0, 20.0, 0.07, [0.94, 0.58, 0.06], { alpha: 0.45 });
          addBox(tabDir * 0.85, cy, hz + 0.27, 29.6, 4.4, 0.06, [0.94, 0.58, 0.06], { alpha: 0.48 });
          // Real closed-wall 23.0 mm OD x 8.0 mm tall black PPS CR2032 holder + rectangular (+) spring housing (25.0 mm total)
          addCylinder(0, cy, hz, 0, cy, hz - 1.40, rHold, rHold, 30, [0.09, 0.11, 0.15]);
          addCylinder(0, cy, hz - 1.40, 0, cy, hz - SPECS.HOLDER_H + 0.4, rHold, rHold, 30, [0.10, 0.12, 0.16], { cap0: false, cap1: false });
          addBox(tabDir * (rHold + 1.0), cy, hz - SPECS.HOLDER_H / 2, 2.8, 6.2, SPECS.HOLDER_H - 0.4, [0.09, 0.11, 0.15]);
          // Exact IEC 20.00 x 3.20 mm brushed stainless Energizer ECR2032 cell seated inside rim
          addCylinder(0, cy, hz - 2.60, 0, cy, hz - 2.60 - SPECS.CELL_H, rCell, rCell, 32, [0.80, 0.84, 0.90], { metal: 0.94 });
          addCylinder(0, cy, hz - 5.80, 0, cy, hz - 6.00, rCell, rCell - 0.45, 32, [0.86, 0.90, 0.95], { metal: 0.96 });
          // Bent-flat underside PCB pins (bent 90 deg radially outward past circular rim ONCE ONLY) + vertical stems into holder!
          const zPin = hz + 0.16;
          const zStemIn = hz - 0.50;
          const posStartX = tabDir * (rHold + 0.6);
          const posEndX   = tabDir * (rHold + 2.8);
          const negStartX = -tabDir * (rHold - 2.6);
          const negEndX   = -tabDir * (rHold + 1.1);
          addBox(posStartX, cy, (zStemIn + zPin) / 2, 0.36, 1.0, Math.abs(zPin - zStemIn), METAL_TIN, { metal: 0.92 });
          addBox(negStartX, cy, (zStemIn + zPin) / 2, 0.36, 1.0, Math.abs(zPin - zStemIn), METAL_TIN, { metal: 0.92 });
          addBox((posStartX + posEndX) / 2, cy, zPin, Math.abs(posEndX - posStartX), 1.0, 0.24, METAL_TIN, { metal: 0.92 });
          addBox((negStartX + negEndX) / 2, cy, zPin, Math.abs(negEndX - negStartX), 1.0, 0.24, METAL_TIN, { metal: 0.92 });
          addSphere(posEndX - tabDir * 0.45, cy, zPin + 0.06, 0.56, 0.56, 0.34, 5, 10, METAL_TIN, { metal: 0.95 });
          addSphere(negEndX + tabDir * 0.45, cy, zPin + 0.06, 0.56, 0.56, 0.34, 5, 10, METAL_TIN, { metal: 0.95 });

          hitTargets.push({ x: 0, y: cy, z: hz - 4.0, r: 9.8, item: COMPS.backBatteryPack, action: 'comp' });
        });

        // Physical insulated series & power leads (ZERO 1N4007 / Kapton / Plastic / 470uF penetration & moves cleanly with zHolders!)
        const zPin = hz + 0.20;
        const zUnderKap = -HALF_T - 0.50 + zHolders; // cleanly UNDER Bottom Kapton (-1.65..-1.79) & Plastic without clipping!
        const posBlob = rHold + 2.35; // 13.85 mm (exact center of + solder blob)
        const negBlob = rHold + 0.65; // 12.15 mm (exact center of - solder blob, outside circular rim!)

        // 1. Series link (Green): Top Holder (+) (-X) -> routes outboard at x=-16.65 clearing 1N4007 (-15.27..-12.67) -> Bottom Holder (-) (-X)
        addInsulatedBatteryLead([
          [-posBlob, yH1, zPin],
          [-16.65, yH1 - 0.8, zPin],
          [-16.65, 0, hz - 0.25],
          [-16.65, yH2 + 0.6, hz - 0.25],
          [-14.8, yH2, zPin],
          [-negBlob, yH2, zPin],
        ], [0.12, 0.78, 0.34], 0.68, 0.68);

        // 2. BATT+ White (4-col Red) lead: Bottom Holder (+) (+X) -> steps down OUTSIDE Bottom Kapton (+14.55 > +13.0) -> runs UNDER Kapton to 07T!
        addInsulatedBatteryLead([
          [posBlob, yH2, zPin],
          [14.55, yH2 - 2.6, zPin],
          [14.55, mmY(20) - 0.4, zUnderKap],
          [8.0, mmY(20) - 0.4, zUnderKap],
          [mmX(7) + 1.4, mmY(20), zUnderKap],
          [mmX(7), mmY(20), -HALF_T - 0.22 + zHolders],
        ], [0.94, 0.96, 0.98], 0.68, 0.75);

        // 3. BATT- Black (4-col Blue) lead: Top Holder (-) (+X) -> x=+12.50 clearing H1 & 470uF -> swings outside Kapton (x=+13.85) -> UNDER Kapton to 10T!
        addInsulatedBatteryLead([
          [negBlob, yH1, zPin],
          [12.50, yH1 - 2.6, zPin],
          [12.50, -10.8, zPin],
          [13.85, -12.6, zPin],
          [13.85, -14.2, zUnderKap],
          [11.0, mmY(19.3), zUnderKap],
          [mmX(10) + 1.4, mmY(20), zUnderKap],
          [mmX(10), mmY(20), -HALF_T - 0.22 + zHolders],
        ], [0.11, 0.13, 0.17], 0.68, 0.75);

        // Translucent amber Kapton strain-relief patches over 07T & 10T (moves with Kapton layer)
        addBox(mmX(7),  mmY(20), -HALF_T - 0.95 + zKapton, 3.0, 3.0, 0.08, [0.94, 0.58, 0.06], { alpha: 0.36 });
        addBox(mmX(10), mmY(20), -HALF_T - 0.95 + zKapton, 3.0, 3.0, 0.08, [0.94, 0.58, 0.06], { alpha: 0.36 });
      }
    }

    // --- 9. OPTIONAL BACK ARMOR (MECH1): 40x60x2 mm CLEAR ACRYLIC + 3x M2 + 9x M2 NUTS ---
    if (vis.armor) {
      const zPlateFront = -HALF_T - SPECS.ACRYLIC_GAP + zArmorEx; // -11.20 mm (10.40 mm rear gap)
      const zPlateBack  = zPlateFront - SPECS.ACRYLIC_T;          // -13.20 mm (exact 2.00 mm plate)

      const screwCorners = [
        [ SPECS.MOUNT_X,  SPECS.MOUNT_Y],
        [-SPECS.MOUNT_X, -SPECS.MOUNT_Y],
        [ SPECS.MOUNT_X, -SPECS.MOUNT_Y],
      ];
      screwCorners.forEach(([sx, sy]) => {
        // Fixed rigid M2 x 16.00 mm stainless screw (does NOT stretch when exploding!)
        addCylinder(sx, sy, HALF_T, sx, sy, HALF_T + SPECS.M2_HEAD_H, SPECS.M2_HEAD_D / 2, SPECS.M2_HEAD_D / 2 - 0.25, 16, METAL_STEEL, { metal: 0.94 });
        addBox(sx, sy, HALF_T + SPECS.M2_HEAD_H + 0.03, 2.0, 0.38, 0.14, [0.16, 0.20, 0.26]);
        addBox(sx, sy, HALF_T + SPECS.M2_HEAD_H + 0.03, 0.38, 2.0, 0.14, [0.16, 0.20, 0.26]);
        addCylinder(sx, sy, HALF_T, sx, sy, HALF_T - SPECS.M2_LEN, SPECS.M2_SHAFT_D / 2, SPECS.M2_SHAFT_D / 2, 14, [0.74, 0.78, 0.84], { metal: 0.92 });

        // 3x ISO M2 Hex Nuts per corner (4.00 mm AF x 1.60 mm thick)
        // Nut 1: locked directly behind perfboard (-0.80 to -2.40 mm)
        addHexNutZ(sx, sy, -HALF_T - SPECS.M2_NUT_H, -HALF_T, SPECS.M2_NUT_AF, 0, METAL_STEEL, { metal: 0.92 });
        // Nut 2: spacer nut directly in front of acrylic plate
        addHexNutZ(sx, sy, zPlateFront, zPlateFront + SPECS.M2_NUT_H, SPECS.M2_NUT_AF, 0, METAL_STEEL, { metal: 0.92 });
        // Nut 3: retaining nut behind the 2.00 mm acrylic plate
        addHexNutZ(sx, sy, zPlateBack - SPECS.M2_NUT_H, zPlateBack, SPECS.M2_NUT_AF, 0, METAL_STEEL, { metal: 0.92 });
      });

      // 40.00 x 60.00 x 2.00 mm optically clear laser-cut acrylic armor plate
      addBox(0, 0, (zPlateFront + zPlateBack) / 2, SPECS.BOARD_W, SPECS.BOARD_H, SPECS.ACRYLIC_T, [0.76, 0.89, 0.98], { alpha: 0.22, metal: 0.45 });
      // Crisp frosted/polished glass perimeter edge highlight
      const aEdge = [0.68, 0.88, 0.99];
      addBox(0,  hh - 0.15, (zPlateFront + zPlateBack) / 2, SPECS.BOARD_W, 0.30, SPECS.ACRYLIC_T, aEdge, { alpha: 0.52 });
      addBox(0, -hh + 0.15, (zPlateFront + zPlateBack) / 2, SPECS.BOARD_W, 0.30, SPECS.ACRYLIC_T, aEdge, { alpha: 0.52 });
      addBox( hw - 0.15, 0, (zPlateFront + zPlateBack) / 2, 0.30, SPECS.BOARD_H, SPECS.ACRYLIC_T, aEdge, { alpha: 0.52 });
      addBox(-hw + 0.15, 0, (zPlateFront + zPlateBack) / 2, 0.30, SPECS.BOARD_H, SPECS.ACRYLIC_T, aEdge, { alpha: 0.52 });
    }

    // Re-sync or clear pinned/hovered wire references after scene rebuild (prevents stale ghost wires on layer toggle/explode/density!)
    worldState.hoveredWire = null;
    if (worldState.pinnedWire) {
      const pw = worldState.pinnedWire;
      const matched = wireTargets.find(w =>
        w.net === pw.net &&
        w.fromCoord[0] === pw.fromCoord?.[0] && w.fromCoord[1] === pw.fromCoord?.[1] &&
        w.toCoord[0] === pw.toCoord?.[0] && w.toCoord[1] === pw.toCoord?.[1]
      );
      worldState.pinnedWire = matched || null;
      updateWireReadout(worldState.pinnedWire);
    }

    if (gl) uploadWebGLBuffers();
    worldState.sceneDirty = false;
  }

  // -------------------------------------------------------------------------
  // WEBGL 1.0 BACKEND (SMOOTH-NORMAL PBR/BLINN-PHONG + HARDWARE Z-BUFFER)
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
      attribute vec2 aMat; // x = emissive, y = metalness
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

        // Environment studio lighting scaled smoothly by Room Light slider (0.04 moonlight -> 1.0 daylight)
        float env = mix(0.045, 1.05, uAmbient);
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

        // Real-time 12-LED dynamic point-light illumination (diffuse bounce + metallic specular glints!)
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

        // Subsurface-scattered diffused LED dome shader (incandescent hot core + rich neon rim!)
        float em = clamp(vMat.x, 0.0, 1.0);
        if (em > 0.005) {
          float core = pow(max(dot(N, V), 0.0), 1.35);
          float domeGain = mix(1.65, 1.05, uAmbient);
          vec3 hotCore = mix(vCol.rgb * 1.25, vec3(1.0, 0.93, 0.97) * 1.35, core * 0.52 * em);
          vec3 domeGlow = mix(vCol.rgb * 1.15, hotCore, 0.75) * domeGain;
          lit = mix(lit, domeGlow, em);
        }

        // Smooth cinema filmic highlight roll-off (preserves vivid neon saturation without harsh clipping)
        vec3 mapped = lit / (vec3(1.0) + lit * 0.28) * 1.24;
        gl_FragColor = vec4(clamp(mapped, 0.0, 1.0), vCol.a);
      }
    `;

    const compile = (type, src) => {
      const sh = gl.createShader(type);
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) return null;
      return sh;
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
    glBufTrans  = gl.createBuffer();
    glBufLed    = gl.createBuffer();

    // Dedicated textured-quad shader for razor-sharp, Z-buffered PCB silkscreen (Front & Back!)
    const silkVsSrc = `
      attribute vec3 aPos;
      attribute vec2 aUv;
      uniform mat4 uMvp;
      varying vec2 vUv;
      void main() {
        gl_Position = uMvp * vec4(aPos, 1.0);
        vUv = aUv;
      }
    `;
    const silkFsSrc = `
      precision mediump float;
      uniform sampler2D uTex;
      uniform float uAlpha;
      varying vec2 vUv;
      void main() {
        vec4 c = texture2D(uTex, vUv);
        if (c.a < 0.04) discard;
        gl_FragColor = vec4(c.rgb, c.a * uAlpha);
      }
    `;
    const sVs = compile(gl.VERTEX_SHADER, silkVsSrc);
    const sFs = compile(gl.FRAGMENT_SHADER, silkFsSrc);
    if (sVs && sFs) {
      glSilkProg = gl.createProgram();
      gl.attachShader(glSilkProg, sVs);
      gl.attachShader(glSilkProg, sFs);
      gl.linkProgram(glSilkProg);
      if (!gl.getProgramParameter(glSilkProg, gl.LINK_STATUS)) {
        glSilkProg = null;
      } else {
        initSilkscreenTextures();
      }
    }
    return true;
  }

  function makeSilkscreenCanvas(isBackFace) {
    const W = 1024;
    const H = 2048; // Power-of-two for WebGL 1.0 mipmaps!
    const yAspect = (H / SPECS.BOARD_H) / (W / SPECS.BOARD_W); // 4/3 -> keeps text 1:1 undistorted on 40x60 mm!
    const cv = document.createElement('canvas');
    cv.width = W;
    cv.height = H;
    const c = cv.getContext('2d');
    c.clearRect(0, 0, W, H);

    const toPxX = (xMm) => isBackFace
      ? ((SPECS.BOARD_W / 2 - xMm) / SPECS.BOARD_W) * W
      : ((xMm + SPECS.BOARD_W / 2) / SPECS.BOARD_W) * W;
    const toPxY = (yMm) => ((SPECS.BOARD_H / 2 - yMm) / SPECS.BOARD_H) * H;

    // Subtle FR-4 woven fiberglass texture lines on the solder mask
    c.strokeStyle = 'rgba(52, 211, 153, 0.07)';
    c.lineWidth = 1.5;
    for (let x = 0; x < W; x += 24) {
      c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke();
    }
    for (let y = 0; y < H; y += 32) {
      c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke();
    }
    // Crisp factory silkscreen perimeter frame (inset inside 1.05 mm corner chamfers!)
    c.strokeStyle = 'rgba(209, 250, 229, 0.22)';
    c.lineWidth = 3;
    const chPx = Math.round(1.4 * (W / SPECS.BOARD_W));
    c.beginPath();
    c.moveTo(10 + chPx, 14);
    c.lineTo(W - 10 - chPx, 14);
    c.lineTo(W - 10, 14 + chPx);
    c.lineTo(W - 10, H - 14 - chPx);
    c.lineTo(W - 10 - chPx, H - 14);
    c.lineTo(10 + chPx, H - 14);
    c.lineTo(10, H - 14 - chPx);
    c.lineTo(10, 14 + chPx);
    c.closePath();
    c.stroke();

    const drawText = (txt, xMm, yMm, sizeMm, color, rotRad = 0) => {
      const px = toPxX(xMm);
      const py = toPxY(yMm);
      const fontPx = sizeMm * (W / SPECS.BOARD_W);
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

    const silkWhite = 'rgba(236, 253, 245, 0.94)';
    const silkBackPrint = 'rgba(254, 240, 138, 0.94)';

    // Column numbers 01..14 along top & bottom edges (just inside oval edge pads, matching photos!)
    for (let col = 1; col <= 14; col++) {
      const xMm = mmX(col);
      const label = Sim.fmtCol(col);
      drawText(label, xMm,  25.62, 1.15, silkWhite);
      drawText(label, xMm, -25.68, 1.15, silkWhite);
    }

    if (!isBackFace) {
      // FRONT FACE: A->T top-to-bottom along both left & right edges
      for (let row = 1; row <= 20; row++) {
        const yMm = mmY(row);
        const ch = Sim.fmtRow(row);
        drawText(ch, -18.42, yMm, 1.25, silkWhite);
        drawText(ch,  18.42, yMm, 1.25, silkWhite);
      }
    } else {
      // BACK FACE (exact PY-4cm*6cm 2.54MM 22402A-18 dx):
      // Left edge (+X side in Back view): printed rows T(top) -> A(bottom)!
      for (let row = 1; row <= 20; row++) {
        const yMm = mmY(row);
        const ch = Sim.fmtBackRow(row);
        drawText(ch, 18.42, yMm, 1.25, silkBackPrint);
      }
      drawText('PRT', 18.42, 25.62, 0.85, silkBackPrint);
      // Right edge (-X side in Back view): exact factory model text!
      drawText('PY-4cm*6cm  2.54MM  22402A-18  dx', -18.45, 0, 1.38, 'rgba(220, 252, 231, 0.84)', -Math.PI / 2);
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
    glTexSilkFront = createWebGLTex(makeSilkscreenCanvas(false));
    glTexSilkBack  = createWebGLTex(makeSilkscreenCanvas(true));

    const hw = SPECS.BOARD_W / 2, hh = SPECS.BOARD_H / 2;
    const zF = HALF_T + 0.028;
    const zB = -HALF_T - 0.028;

    // Front quad: (-hw,+hh)->(0,0), (+hw,+hh)->(1,0), (+hw,-hh)->(1,1), (-hw,-hh)->(0,1)
    const frontVerts = new Float32Array([
      -hw,  hh, zF, 0, 0,
       hw,  hh, zF, 1, 0,
       hw, -hh, zF, 1, 1,
      -hw,  hh, zF, 0, 0,
       hw, -hh, zF, 1, 1,
      -hw, -hh, zF, 0, 1,
    ]);
    // Back quad (viewed from -Z: +hw is LEFT -> u=0, -hw is RIGHT -> u=1):
    const backVerts = new Float32Array([
       hw,  hh, zB, 0, 0,
      -hw,  hh, zB, 1, 0,
      -hw, -hh, zB, 1, 1,
       hw,  hh, zB, 0, 0,
      -hw, -hh, zB, 1, 1,
       hw, -hh, zB, 0, 1,
    ]);

    glBufSilkFront = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, glBufSilkFront);
    gl.bufferData(gl.ARRAY_BUFFER, frontVerts, gl.STATIC_DRAW);

    glBufSilkBack = gl.createBuffer();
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
    const aUv  = gl.getAttribLocation(glSilkProg, 'aUv');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 3, gl.FLOAT, false, 5 * 4, 0);
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv,  2, gl.FLOAT, false, 5 * 4, 3 * 4);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
    gl.disableVertexAttribArray(aPos);
    gl.disableVertexAttribArray(aUv);
  }

  function packTriangles(tris) {
    // 12 floats per vertex: pos(3), smoothNorm(3), col(4), mat(em, metal)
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
        arr[o++] = t.r;         arr[o++] = t.g;         arr[o++] = t.b; arr[o++] = t.a;
        arr[o++] = t.em;        arr[o++] = t.metal;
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

  function computeLiveLedRgb(ledIdx, unlit) {
    const state = Sim.state;
    const col = state.ledLiveColors[ledIdx];
    const vRail = state.liveVRail;
    const brownout = state.powerOn && vRail < 2.7;
    if (unlit || !state.powerOn || brownout || !col || col.a <= 0.004) {
      return { r: 0.89, g: 0.92, b: 0.95, vis: 0, brownout };
    }
    let gF = 1.0, bF = 1.0;
    if (vRail < 3.7) {
      bF = Math.max(0.05, (vRail - 3.0) / 0.7);
      gF = Math.max(0.15, (vRail - 2.9) / 0.8);
    }
    // Logarithmic human-eye response + realistic dark-room eye adaptation!
    const darkness = 1.0 - worldState.ambientLight;
    const perceptual = Math.pow(col.a, 0.38);
    const vis = Math.min(1, perceptual * (0.76 + darkness * 0.54));
    const lr = col.r / 255;
    const lg = (col.g * gF) / 255;
    const lb = (col.b * bF) / 255;
    return {
      r: 0.89 * (1 - vis) + lr * vis,
      g: 0.92 * (1 - vis) + lg * vis,
      b: 0.95 * (1 - vis) + lb * vis,
      rawR: Math.round(col.r),
      rawG: Math.round(col.g * gF),
      rawB: Math.round(col.b * bF),
      vis,
      brownout: false,
    };
  }

  // Pack all active 3D LED point lights for real-time PBR bounce & volumetric god rays
  const glLedPosUniform = new Float32Array(12 * 3);
  const glLedColUniform = new Float32Array(12 * 3);

  function computeActiveLedLights(unlit) {
    glLedPosUniform.fill(0);
    glLedColUniform.fill(0);
    const activeLights = [];
    const visStage = getStageVisibility();
    if (!visStage.frontLeds || unlit || !Sim.state.powerOn) return activeLights;

    for (let i = 0; i < ledAnchors.length && i < 12; i++) {
      const a = ledAnchors[i];
      const lc = computeLiveLedRgb(a.idx, unlit);
      if (lc.vis <= 0.015 || lc.brownout) continue;
      const o = i * 3;
      glLedPosUniform[o]     = a.x;
      glLedPosUniform[o + 1] = a.y;
      glLedPosUniform[o + 2] = a.z;
      const pwr = lc.vis * 1.45;
      glLedColUniform[o]     = (lc.rawR / 255) * pwr;
      glLedColUniform[o + 1] = (lc.rawG / 255) * pwr;
      glLedColUniform[o + 2] = (lc.rawB / 255) * pwr;
      activeLights.push({
        x: a.x, y: a.y, z: a.z, topZ: a.topZ,
        r: (lc.rawR / 255) * pwr,
        g: (lc.rawG / 255) * pwr,
        b: (lc.rawB / 255) * pwr,
        rawR: lc.rawR, rawG: lc.rawG, rawB: lc.rawB,
        vis: lc.vis,
      });
    }
    return activeLights;
  }

  function drawWebGLBuffer(buf, count) {
    if (!count) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    const stride = 12 * 4;
    const aPos  = gl.getAttribLocation(glProg, 'aPos');
    const aNorm = gl.getAttribLocation(glProg, 'aNorm');
    const aCol  = gl.getAttribLocation(glProg, 'aCol');
    const aMat  = gl.getAttribLocation(glProg, 'aMat');
    gl.enableVertexAttribArray(aPos);  gl.vertexAttribPointer(aPos,  3, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(aNorm); gl.vertexAttribPointer(aNorm, 3, gl.FLOAT, false, stride, 3 * 4);
    gl.enableVertexAttribArray(aCol);  gl.vertexAttribPointer(aCol,  4, gl.FLOAT, false, stride, 6 * 4);
    gl.enableVertexAttribArray(aMat);  gl.vertexAttribPointer(aMat,  2, gl.FLOAT, false, stride, 10 * 4);
    gl.drawArrays(gl.TRIANGLES, 0, count);
  }

  function renderWebGL(unlit, activeLights) {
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
        const c = computeLiveLedRgb(t.ledIdx, unlit);
        for (let v = 0; v < 3; v++) {
          glLedData[o + 6] = c.r;
          glLedData[o + 7] = c.g;
          glLedData[o + 8] = c.b;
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

    // Draw razor-sharp Z-buffered PCB silkscreen directly onto Front & Back faces!
    if (glSilkProg) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      gl.depthMask(false);
      const silkAlpha = (worldState.ghostPcb ? 0.45 : 1.0) * (0.24 + 0.76 * amb);
      if (camPos[2] >= -2 || worldState.ghostPcb) {
        drawSilkscreenQuad(glBufSilkFront, glTexSilkFront, silkAlpha);
      }
      if (camPos[2] <= 2 || worldState.ghostPcb) {
        drawSilkscreenQuad(glBufSilkBack, glTexSilkBack, silkAlpha);
      }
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

  // -------------------------------------------------------------------------
  // CANVAS 2D SOFTWARE 3D FALLBACK (PBR + REAL-TIME LED BOUNCE LIGHTING)
  // -------------------------------------------------------------------------
  function renderCanvas2D(unlit, activeLights) {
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

    // Subtle 10 mm workbench floor reference grid
    ctx.strokeStyle = `rgba(56, 189, 248, ${(0.025 + amb * 0.08).toFixed(3)})`;
    ctx.lineWidth = 1;
    const gy = -36;
    for (let g = -40; g <= 40; g += 10) {
      const a = projectPoint(g, gy, -40), b = projectPoint(g, gy, 40);
      if (a.visible && b.visible) {
        ctx.beginPath(); ctx.moveTo(a.sx, a.sy); ctx.lineTo(b.sx, b.sy); ctx.stroke();
      }
      const c = projectPoint(-40, gy, g), d = projectPoint(40, gy, g);
      if (c.visible && d.visible) {
        ctx.beginPath(); ctx.moveTo(c.sx, c.sy); ctx.lineTo(d.sx, d.sy); ctx.stroke();
      }
    }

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
          const lc = computeLiveLedRgb(t.ledIdx, unlit);
          r = lc.r; g = lc.g; b = lc.b; em = lc.vis * 0.96;
        }
        const mx = (t.ax + t.bx + t.cx) / 3;
        const my = (t.ay + t.by + t.cy) / 3;
        const mz = (t.az + t.bz + t.cz) / 3;
        let nx = t.nx, ny = t.ny, nz = t.nz;
        const [vx, vy, vz] = norm3(camPos[0] - mx, camPos[1] - my, camPos[2] - mz);
        const ndotv = nx * vx + ny * vy + nz * vz;
        if (ndotv < 0) { nx = -nx; ny = -ny; nz = -nz; }
        const d1 = Math.max(0, nx * L1[0] + ny * L1[1] + nz * L1[2]);
        const d2 = Math.max(0, nx * L2[0] + ny * L2[1] + nz * L2[2]);
        const [hx, hy, hz] = norm3(L1[0] + vx, L1[1] + vy, L1[2] + vz);
        const ndoth = Math.max(0, nx * hx + ny * hy + nz * hz);
        const spec = Math.pow(ndoth, 18 + t.metal * 36) * (0.15 + t.metal * 0.55) * env;
        const shade = (0.26 + d1 * 0.62 + d2 * 0.38) * env;

        let lr = r * shade + spec;
        let lg = g * shade + spec;
        let lb = b * shade + spec;

        // Real-time bounce light from active LEDs onto nearby PCB, silver pads & legs!
        if (nLights > 0 && em < 0.5 && mz > -1.0) {
          for (let li = 0; li < nLights; li++) {
            const lt = activeLights[li];
            const dx = lt.x - mx, dy = lt.y - my, dz = lt.z - mz;
            const d2sq = dx * dx + dy * dy + dz * dz;
            if (d2sq > 340) continue;
            const att = (1.0 / (1.0 + 0.022 * d2sq)) * darkGain;
            const bounce = (0.55 + t.metal * 0.75) * att;
            lr += lt.r * (r * 0.75 + 0.28) * bounce;
            lg += lt.g * (g * 0.75 + 0.28) * bounce;
            lb += lt.b * (b * 0.75 + 0.28) * bounce;
          }
        }

        const mixEm = Math.min(1, Math.max(0, em));
        if (mixEm > 0.01) {
          const core = Math.pow(Math.abs(ndotv), 1.35) * 0.45 * mixEm;
          const gain = 1.48 - amb * 0.35;
          const er = (r * (1 - core) + 1.0 * core) * gain;
          const eg = (g * (1 - core) + 0.94 * core) * gain;
          const eb = (b * (1 - core) + 0.98 * core) * gain;
          lr = lr * (1 - mixEm) + er * mixEm;
          lg = lg * (1 - mixEm) + eg * mixEm;
          lb = lb * (1 - mixEm) + eb * mixEm;
        }

        const fr = Math.min(255, Math.round((lr / (1 + lr * 0.26) * 1.22) * 255));
        const fg = Math.min(255, Math.round((lg / (1 + lg * 0.26) * 1.22) * 255));
        const fb = Math.min(255, Math.round((lb / (1 + lb * 0.26) * 1.22) * 255));

        all.push({
          ax: pa.sx, ay: pa.sy, bx: pb.sx, by: pb.sy, cx: pc.sx, cy: pc.sy,
          depth: (pa.depth + pb.depth + pc.depth) / 3 + (t.a < 0.99 ? -0.45 : 0) + (t.depthBias || 0),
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
      ctx.moveTo(q.ax, q.ay);
      ctx.lineTo(q.bx, q.by);
      ctx.lineTo(q.cx, q.cy);
      ctx.closePath();
      ctx.fillStyle = q.fill;
      ctx.fill();
    }
  }

  // -------------------------------------------------------------------------
  // 2D HUD OVERLAY: BLOOM, SILKSCREEN, REAL-MM CALIPERS, SELECTION & TUTORIAL
  // -------------------------------------------------------------------------
  function renderHud(unlit) {
    const ctx = hudCtx;
    const dpr = hudCanvas.width / Math.max(1, vpW);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vpW, vpH);

    const state = Sim.state;
    const vis = getStageVisibility();
    const frontFacing = camPos[2] >= -4 || worldState.ghostPcb || worldState.explode > 0.12;
    const backFacing  = camPos[2] <= 4  || worldState.ghostPcb || worldState.explode > 0.12;

    // 1. CINEMA MULTI-STAGE OPTICAL BLOOM + VOLUMETRIC 3D GOD RAYS!
    if (vis.frontLeds && frontFacing && !unlit && state.powerOn) {
      const darkness = 1.0 - worldState.ambientLight;
      const bloomGain = 0.30 + darkness * 1.05; // Crisp in Daylight, breathtaking atmospheric bloom in Dark!
      const rayGain   = worldState.godRays ? (0.16 + darkness * 0.95) : 0;
      const pHeartC   = projectPoint(0, 2.5, HALF_T + 5.0);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      // Stage 1A: Wide atmospheric heart aura cloud in dim/dark rooms
      if (pHeartC.visible && darkness > 0.12) {
        let sumR = 0, sumG = 0, sumB = 0, sumV = 0;
        for (let i = 0; i < ledAnchors.length; i++) {
          const lc = computeLiveLedRgb(ledAnchors[i].idx, unlit);
          if (lc.vis > 0.02 && !lc.brownout) {
            sumR += lc.rawR * lc.vis; sumG += lc.rawG * lc.vis; sumB += lc.rawB * lc.vis; sumV += lc.vis;
          }
        }
        if (sumV > 0.05) {
          const ar = Math.round(sumR / sumV), ag = Math.round(sumG / sumV), ab = Math.round(sumB / sumV);
          const avgV = Math.min(1, sumV / Math.max(1, ledAnchors.length));
          const mistR = Math.max(70, Math.min(vpW * 0.62, pHeartC.scale * 34.0));
          const mistG = ctx.createRadialGradient(pHeartC.sx, pHeartC.sy, mistR * 0.06, pHeartC.sx, pHeartC.sy, mistR);
          mistG.addColorStop(0,   `rgba(${ar},${ag},${ab},${(avgV * darkness * 0.24).toFixed(3)})`);
          mistG.addColorStop(0.5, `rgba(${ar},${ag},${ab},${(avgV * darkness * 0.09).toFixed(3)})`);
          mistG.addColorStop(1,   'rgba(0,0,0,0)');
          ctx.fillStyle = mistG;
          ctx.beginPath();
          ctx.arc(pHeartC.sx, pHeartC.sy, mistR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Stage 1B: Per-LED Volumetric 3D God-Ray Cones + 6-Point Optical Starbursts + 3-Layer Bloom
      for (let i = 0; i < ledAnchors.length; i++) {
        const a = ledAnchors[i];
        const lc = computeLiveLedRgb(a.idx, unlit);
        if (lc.vis <= 0.02 || lc.brownout) continue;
        const p = projectPoint(a.x, a.y, a.z);
        if (!p.visible) continue;

        const v = lc.vis;
        const rgbStr = `${lc.rawR},${lc.rawG},${lc.rawB}`;

        // Volumetric 3D God-Ray Shaft projecting forward (+Z) & radially outward from each LED dome!
        if (rayGain > 0.02 && v > 0.08) {
          const radLen = Math.hypot(a.x, a.y - 2.5) || 1;
          const dirX = (a.x / radLen) * 10.5;
          const dirY = ((a.y - 2.5) / radLen) * 10.5;
          const pTip = projectPoint(a.x + dirX, a.y + dirY, a.topZ + 22.0);
          if (pTip.visible) {
            const dx = pTip.sx - p.sx;
            const dy = pTip.sy - p.sy;
            const screenLen = Math.hypot(dx, dy);
            if (screenLen > 8) {
              const nx = -dy / screenLen;
              const ny =  dx / screenLen;
              const wBase = Math.max(3.5, p.scale * 2.1);
              const wTip  = Math.max(18,  p.scale * 9.5);
              const shaftG = ctx.createLinearGradient(p.sx, p.sy, pTip.sx, pTip.sy);
              shaftG.addColorStop(0,    `rgba(255,240,248,${(v * rayGain * 0.24).toFixed(3)})`);
              shaftG.addColorStop(0.18, `rgba(${rgbStr},${(v * rayGain * 0.22).toFixed(3)})`);
              shaftG.addColorStop(0.62, `rgba(${rgbStr},${(v * rayGain * 0.075).toFixed(3)})`);
              shaftG.addColorStop(1,    'rgba(0,0,0,0)');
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

          // Subtle 6-point cinema lens diffraction spikes on bright LEDs
          if (v > 0.22) {
            const spikeLen = Math.max(14, Math.min(95, p.scale * (5.2 + v * 5.8) * (0.45 + darkness * 0.75)));
            for (let sp = 0; sp < 3; sp++) {
              const ang = (sp * Math.PI) / 3 + 0.26;
              const ca = Math.cos(ang) * spikeLen;
              const sa = Math.sin(ang) * spikeLen;
              const sg = ctx.createLinearGradient(p.sx - ca, p.sy - sa, p.sx + ca, p.sy + sa);
              sg.addColorStop(0,   'rgba(0,0,0,0)');
              sg.addColorStop(0.42, `rgba(${rgbStr},${(v * rayGain * 0.24).toFixed(3)})`);
              sg.addColorStop(0.50, `rgba(255,245,252,${(v * rayGain * 0.34).toFixed(3)})`);
              sg.addColorStop(0.58, `rgba(${rgbStr},${(v * rayGain * 0.24).toFixed(3)})`);
              sg.addColorStop(1,   'rgba(0,0,0,0)');
              ctx.strokeStyle = sg;
              ctx.lineWidth = Math.max(1.0, Math.min(2.6, p.scale * 0.24));
              ctx.beginPath();
              ctx.moveTo(p.sx - ca, p.sy - sa);
              ctx.lineTo(p.sx + ca, p.sy + sa);
              ctx.stroke();
            }
          }
        }

        // Layer 1: Wide diffused atmospheric halo
        const rWide = Math.max(18, Math.min(180, p.scale * (7.5 + darkness * 6.5)));
        const gWide = ctx.createRadialGradient(p.sx, p.sy, 1, p.sx, p.sy, rWide);
        gWide.addColorStop(0,    `rgba(${rgbStr},${Math.min(0.68, v * bloomGain * 0.42).toFixed(3)})`);
        gWide.addColorStop(0.38, `rgba(${rgbStr},${Math.min(0.34, v * bloomGain * 0.18).toFixed(3)})`);
        gWide.addColorStop(1,    'rgba(0,0,0,0)');
        ctx.fillStyle = gWide;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, rWide, 0, Math.PI * 2);
        ctx.fill();

        // Layer 2: Tight intense corona + incandescent white-pink die core
        const rCore = Math.max(6, Math.min(54, p.scale * 3.1));
        const gCore = ctx.createRadialGradient(p.sx, p.sy, 0.5, p.sx, p.sy, rCore);
        gCore.addColorStop(0,    `rgba(255,246,252,${Math.min(0.88, v * bloomGain * 0.62).toFixed(3)})`);
        gCore.addColorStop(0.35, `rgba(${rgbStr},${Math.min(0.75, v * bloomGain * 0.52).toFixed(3)})`);
        gCore.addColorStop(1,    'rgba(0,0,0,0)');
        ctx.fillStyle = gCore;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, rCore, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 1b. Perfboard Silkscreen Helper:
    // - On Back view (always, WebGL + Canvas2D): cyan REF (A->T) column outside left edge matching 2D Back view!
    // - On Canvas2D fallback (!gl): also draw projected silkscreen numbers (01..14, A..T / T..A, PY-4cm*6cm)!
    {
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      if (camPos[2] < -2) {
        for (let r = 1; r <= 20; r++) {
          const pRef = projectPoint(SPECS.BOARD_W / 2 + 1.85, mmY(r), -HALF_T);
          if (!pRef.visible || pRef.scale < 2.2) continue;
          const fs = Math.max(7, Math.min(13, pRef.scale * 1.15));
          ctx.font = `700 ${fs.toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
          ctx.fillStyle = 'rgba(56, 189, 248, 0.92)';
          ctx.fillText(Sim.fmtRow(r), pRef.sx, pRef.sy);
        }
        const pHdr = projectPoint(SPECS.BOARD_W / 2 + 1.85, 25.8, -HALF_T);
        if (pHdr.visible && pHdr.scale >= 2.2) {
          ctx.font = `700 ${Math.max(6.5, Math.min(10, pHdr.scale * 0.85)).toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
          ctx.fillStyle = 'rgba(56, 189, 248, 0.88)';
          ctx.fillText('REF', pHdr.sx, pHdr.sy);
        }
      }
      if (!gl) {
        const showBack = camPos[2] < 0;
        const zSilk = showBack ? (-HALF_T - 0.05) : (HALF_T + 0.05);
        for (let c = 1; c <= 14; c++) {
          [25.62, -25.68].forEach(yPos => {
            const p = projectPoint(mmX(c), yPos, zSilk);
            if (!p.visible || p.scale < 2.2) return;
            const fs = Math.max(6.5, Math.min(12, p.scale * 1.0));
            ctx.font = `700 ${fs.toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
            ctx.fillStyle = 'rgba(236, 253, 245, 0.90)';
            ctx.fillText(Sim.fmtCol(c), p.sx, p.sy);
          });
        }
        for (let r = 1; r <= 20; r++) {
          const yPos = mmY(r);
          if (!showBack) {
            [-18.42, 18.42].forEach(xPos => {
              const p = projectPoint(xPos, yPos, zSilk);
              if (!p.visible || p.scale < 2.2) return;
              ctx.font = `700 ${Math.max(6.5, Math.min(12, p.scale * 1.05)).toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
              ctx.fillStyle = 'rgba(236, 253, 245, 0.90)';
              ctx.fillText(Sim.fmtRow(r), p.sx, p.sy);
            });
          } else {
            const p = projectPoint(18.42, yPos, zSilk);
            if (p.visible && p.scale >= 2.2) {
              ctx.font = `700 ${Math.max(6.5, Math.min(12, p.scale * 1.05)).toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
              ctx.fillStyle = 'rgba(254, 240, 138, 0.92)';
              ctx.fillText(Sim.fmtBackRow(r), p.sx, p.sy);
            }
          }
        }
        if (showBack) {
          const pPrt = projectPoint(18.42, 25.62, zSilk);
          if (pPrt.visible && pPrt.scale >= 2.2) {
            ctx.font = `700 ${Math.max(6.5, Math.min(10, pPrt.scale * 0.85)).toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
            ctx.fillStyle = 'rgba(254, 240, 138, 0.90)';
            ctx.fillText('PRT', pPrt.sx, pPrt.sy);
          }
        }
        if (showBack) {
          const pTop = projectPoint(-18.45, 10, zSilk);
          const pBot = projectPoint(-18.45, -10, zSilk);
          if (pTop.visible && pBot.visible && pTop.scale >= 2.5) {
            const mx = (pTop.sx + pBot.sx) / 2;
            const my = (pTop.sy + pBot.sy) / 2;
            const ang = Math.atan2(pTop.sy - pBot.sy, pTop.sx - pBot.sx);
            ctx.save();
            ctx.translate(mx, my);
            ctx.rotate(ang);
            ctx.font = `700 ${Math.max(7, Math.min(12, pTop.scale * 1.05)).toFixed(1)}px "JetBrains Mono", ui-monospace, monospace`;
            ctx.fillStyle = 'rgba(220, 252, 231, 0.80)';
            ctx.fillText('PY-4cm*6cm  2.54MM  22402A-18  dx', 0, 0);
            ctx.restore();
          }
        }
      }
      ctx.restore();
    }

    // 2. Floating LED Indices
    if (vis.frontLeds && state.showLedNumbers) {
      ctx.font = '700 10px "JetBrains Mono", ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (let i = 0; i < ledAnchors.length; i++) {
        const a = ledAnchors[i];
        const p = projectPoint(a.x, a.y, frontFacing ? (a.topZ + 1.2) : (-HALF_T - 0.6));
        if (!p.visible) continue;
        ctx.fillStyle = frontFacing ? 'rgba(2, 6, 23, 0.72)' : 'rgba(2, 6, 23, 0.40)';
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 7.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = frontFacing ? '#f8fafc' : 'rgba(248, 250, 252, 0.55)';
        ctx.fillText(String(a.idx), p.sx, p.sy + 0.5);
      }
    }

    // 2b. Front breakout bridge dashed ghosts on 3D Back view (parity with 2D Back!)
    if (backFacing && vis.backParts && vis.stepId >= 4 && Array.isArray(Sim.FRONT_BRIDGES)) {
      ctx.save();
      ctx.setLineDash([4, 3]);
      ctx.lineWidth = 2.2;
      ctx.globalAlpha = 0.72;
      const zBr = -HALF_T - 0.14 - worldState.explode * 5.5;
      Sim.FRONT_BRIDGES.forEach(br => {
        if (vis.stepId < br.minStep) return;
        const p1 = projectPoint(mmX(br.from[0]), mmY(br.from[1]), zBr);
        const p2 = projectPoint(mmX(br.to[0]), mmY(br.to[1]), zBr);
        if (!p1.visible || !p2.visible) return;
        ctx.strokeStyle = br.color;
        ctx.beginPath();
        ctx.moveTo(p1.sx, p1.sy);
        ctx.lineTo(p2.sx, p2.sy);
        ctx.stroke();
      });
      ctx.restore();
    }

    // 3. Component Silkscreen / Etched Markings when zoomed in (strictly Back-hemisphere gated to avoid side-view bleed!)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const clearlyBack = camPos[2] < -worldState.dist * 0.28 || worldState.ghostPcb;
    if (vis.backParts && backFacing) {
      const chipInserted = vis.stepId >= 18;
      const icZ = chipInserted ? (-HALF_T - worldState.explode * 19.0 - 7.55) : (-HALF_T - worldState.explode * 10.5 - 4.55);
      const pIc = projectPoint((mmX(6) + mmX(9)) / 2, (mmY(9) + mmY(12)) / 2, icZ);
      if (clearlyBack && pIc.visible && pIc.scale > 4.2) {
        const pCol6 = projectPoint(mmX(6), 0, icZ);
        const pCol9 = projectPoint(mmX(9), 0, icZ);
        const notchScreenRight = pCol6.sx >= pCol9.sx;
        ctx.font = `700 ${Math.min(13, Math.max(8, Math.round(pIc.scale * (chipInserted ? 1.1 : 0.85))))}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillStyle = chipInserted ? 'rgba(226, 232, 240, 0.88)' : 'rgba(251, 191, 36, 0.90)';
        ctx.fillText(chipInserted ? 'ATtiny85' : 'EMPTY SOCKET', pIc.sx, pIc.sy - 4);
        if (pIc.scale > 8.5) {
          ctx.font = '600 8px "JetBrains Mono", ui-monospace, monospace';
          ctx.fillStyle = chipInserted ? 'rgba(148, 163, 184, 0.85)' : 'rgba(52, 211, 153, 0.88)';
          ctx.fillText(chipInserted ? '20U · DIP-8' : (notchScreenRight ? 'NOTCH → RIGHT' : 'NOTCH → LEFT'), pIc.sx, pIc.sy + 8);
        }
      }
      // Steps 16–19: Label the two intentional ~6 cm flying test/battery pigtails so they're unmistakable in 3D!
      if (vis.stepId >= 16 && vis.stepId < 20) {
        const zPig = -HALF_T - 0.68 - worldState.explode * 5.5;
        [
          [23.5, mmY(19.2), 'BATT+ (~6cm)', '#f8fafc'],
          [23.5, mmY(17.5), 'BATT− (~6cm)', '#7dd3fc'],
        ].forEach(([lx, ly, txt, col]) => {
          const p = projectPoint(lx, ly, zPig);
          if (!p.visible) return;
          if (p.sx < -40 || p.sx > vpW + 40 || p.sy < 54 || p.sy > vpH - 42) return;
          ctx.save();
          ctx.font = '700 8.5px "JetBrains Mono", ui-monospace, monospace';
          const tw = ctx.measureText(txt).width + 8;
          const bx = Math.max(4, Math.min(vpW - tw - 4, p.sx - tw - 4));
          const by = Math.max(58, Math.min(vpH - 44, p.sy - 7));
          ctx.fillStyle = 'rgba(2, 6, 23, 0.88)';
          ctx.strokeStyle = col;
          ctx.lineWidth = 1.0;
          ctx.fillRect(bx, by, tw, 14);
          ctx.strokeRect(bx, by, tw, 14);
          ctx.fillStyle = col;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(txt, bx + tw / 2, by + 7.5);
          ctx.restore();
        });
      }

      if (clearlyBack && vis.holders && state.powerSource !== 'usb_lipo') {
        const hz = -HALF_T - 1.59 - worldState.explode * 29.0 - 6.10;
        [18.0, -18.0].forEach(cy => {
          const pc = projectPoint(0, cy + 4.0, hz);
          if (pc.visible && pc.scale > 4.5) {
            ctx.font = '700 8.5px "JetBrains Mono", ui-monospace, monospace';
            ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
            ctx.fillText('+ CR2032 3V', pc.sx, pc.sy);
          }
        });
      }
    }

    // 4. Precision Real-mm Caliper & Clearance Overlay
    if (state.layers.clearance) {
      const faceOn = Math.abs(camPos[2]) > worldState.dist * 0.35;
      const drawCaliper = (p1, p2, label, color, offsetX = 0, offsetY = 0) => {
        const a = projectPoint(p1[0], p1[1], p1[2]);
        const b = projectPoint(p2[0], p2[1], p2[2]);
        if (!a.visible || !b.visible) return;
        ctx.save();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
        const mx = (a.sx + b.sx) / 2 + offsetX;
        const my = (a.sy + b.sy) / 2 + offsetY;
        ctx.font = '700 9px "JetBrains Mono", ui-monospace, monospace';
        const tw = Math.max(36, ctx.measureText(label).width + 8);
        ctx.fillStyle = 'rgba(2, 6, 23, 0.92)';
        ctx.fillRect(mx - tw / 2, my - 7.5, tw, 15);
        ctx.strokeRect(mx - tw / 2, my - 7.5, tw, 15);
        ctx.fillStyle = color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(label, mx, my + 0.5);
        ctx.restore();
      };

      // Board outer dimensions (40.00 x 60.00 x 1.60 mm)
      if (faceOn) drawCaliper([-20, 31.8, 0], [20, 31.8, 0], '40.00 mm', '#94a3b8');
      drawCaliper([-22.2, -30, 0], [-22.2, 30, 0], '60.00 mm', '#94a3b8');

      // LED-to-LED center distances (planar face-on) + +3.00 mm standoff gauge
      if (vis.frontLeds && ledAnchors.length > 1) {
        if (faceOn) {
          const n = ledAnchors.length;
          for (let i = 0; i < n; i++) {
            const a = ledAnchors[i], b = ledAnchors[(i + 1) % n];
            drawCaliper([a.x, a.y, a.baseZ + 1.0], [b.x, b.y, b.baseZ + 1.0], `${Sim.ledSpacingMm(a.led, b.led).toFixed(2)} mm`, '#34d399');
          }
        }
        const l0 = ledAnchors[0];
        drawCaliper([l0.x + 3.6, l0.y, HALF_T], [l0.x + 3.6, l0.y, l0.baseZ], '+3.00 mm', '#38bdf8', 26, 0);
        drawCaliper([l0.x - 3.6, l0.y, l0.baseZ], [l0.x - 3.6, l0.y, l0.topZ], '8.70 mm LED', '#f472b6', -32, 0);
      }

      // ~13.00 mm open center socket bay caliper on Back (pushed-out 23.0 mm holders!)
      if (clearlyBack) {
        drawCaliper([-14, 6.50, -HALF_T - 2.5], [-14, -6.50, -HALF_T - 2.5], '13.00 mm Bay', '#fbbf24', -34, 0);
      }
    }

    // 5. Selection / Hover 3D Pin Ring + Coordinate Badges
    const activeItem = Sim.state.pinnedItem || (worldState.hoveredHit ? worldState.hoveredHit.item : null);
    if (activeItem) {
      const drawBadge = (px, py, txt, stroke) => {
        ctx.font = '700 9.5px "JetBrains Mono", ui-monospace, monospace';
        const tw = Math.max(30, ctx.measureText(txt).width + 10);
        ctx.fillStyle = 'rgba(2, 6, 23, 0.92)';
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1.2;
        ctx.fillRect(px - tw / 2, py - 8, tw, 16);
        ctx.strokeRect(px - tw / 2, py - 8, tw, 16);
        ctx.fillStyle = stroke;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(txt, px, py + 0.5);
      };

      if (activeItem.idx !== undefined) {
        const colMap = { DIN: '#f59e0b', VDD: '#ef4444', GND: '#38bdf8', DOUT: '#fbbf24' };
        const viewingBack = camPos[2] < 0;
        const zPin = viewingBack ? (-HALF_T - 0.4) : (HALF_T + 0.4);
        Object.entries(activeItem.pins).forEach(([pName, [c, r]]) => {
          const p = projectPoint(mmX(c), mmY(r), zPin);
          if (!p.visible) return;
          ctx.strokeStyle = colMap[pName];
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(6, p.scale * 1.1), 0, Math.PI * 2);
          ctx.stroke();
          const pinTxt = viewingBack
            ? `${pName} ${Sim.fmtCoord(c, r)}[${Sim.fmtBackCoord(c, r)}]`
            : `${pName} ${Sim.fmtCoord(c, r)}`;
          drawBadge(p.sx, p.sy - 15, pinTxt, colMap[pName]);
        });
      } else if (activeItem.pins) {
        const colMap = { red: '#ef4444', sky: '#38bdf8', amber: '#f59e0b', purple: '#c084fc', slate: '#94a3b8' };
        const zSide = activeItem.side === 'back' ? (-HALF_T - 0.5) : (HALF_T + 0.5);
        activeItem.pins.forEach(pin => {
          const p = projectPoint(mmX(pin.coord[0]), mmY(pin.coord[1]), zSide);
          if (!p.visible) return;
          ctx.strokeStyle = colMap[pin.color] || '#22d3ee';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, Math.max(5.5, p.scale * 1.0), 0, Math.PI * 2);
          ctx.stroke();
        });
      }
    }

    // 5b. Active Hovered / Pinned Physical 30 AWG Wire Highlight + Endpoint Callouts (only when viewing Back / Ghost / Exploded!)
    const activeWire = backFacing ? (worldState.pinnedWire || worldState.hoveredWire) : null;
    if (activeWire && activeWire.pts3.length >= 2) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      // Outer bright halo along the exact 3D wire curve
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 5.5;
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < activeWire.pts3.length; i++) {
        const pt = activeWire.pts3[i];
        const p = projectPoint(pt[0], pt[1], pt[2]);
        if (!p.visible) continue;
        if (!started) { ctx.moveTo(p.sx, p.sy); started = true; }
        else ctx.lineTo(p.sx, p.sy);
      }
      ctx.stroke();

      ctx.strokeStyle = activeWire.colorHex;
      ctx.lineWidth = 2.8;
      ctx.stroke();

      // Start & End Pad endpoint rings + labels
      const p0 = activeWire.pts3[0];
      const p1 = activeWire.pts3[activeWire.pts3.length - 1];
      [[p0, activeWire.fromLabel, -16], [p1, activeWire.toLabel, 18]].forEach(([pt, lbl, dy]) => {
        const pr = projectPoint(pt[0], pt[1], pt[2]);
        if (!pr.visible) return;
        ctx.fillStyle = '#020617';
        ctx.strokeStyle = activeWire.colorHex;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(pr.sx, pr.sy, 6.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.font = '700 9.5px "JetBrains Mono", ui-monospace, monospace';
        const tw = Math.max(46, ctx.measureText(lbl).width + 10);
        const bx = Math.max(4, Math.min(vpW - tw - 4, pr.sx - tw / 2));
        const by = Math.max(28, Math.min(vpH - 22, pr.sy + dy - 8));
        ctx.fillStyle = 'rgba(2, 6, 23, 0.94)';
        ctx.lineWidth = 1.2;
        ctx.fillRect(bx, by, tw, 16);
        ctx.strokeRect(bx, by, tw, 16);
        ctx.fillStyle = '#f8fafc';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(lbl, bx + tw / 2, by + 8.5);
      });
      ctx.restore();
    }

    // 6. Build Guide Tutorial 3D Target Pad Rings + Collision-Free Viewport-Culled Labels (face-culled!)
    const showAllTut = worldState.ghostPcb || worldState.explode > 0.12;
    const edgeOnView = Math.abs(camPos[2]) < worldState.dist * 0.18 && !showAllTut;
    if (!edgeOnView && Sim.state.tutorialMode && typeof Sim.getActiveTutorialHighlightPins === 'function') {
      const viewingBack = camPos[2] < 0;
      const pins = Sim.getActiveTutorialHighlightPins(viewingBack, showAllTut);
      const pulse = 1 + Math.sin(performance.now() * 0.006) * 0.16;
      const zPad = viewingBack ? (-HALF_T - 0.18) : (HALF_T + 0.18);
      const compact = pins.length > 12;
      const TOP_SAFE = vis.traces ? 56 : 34;
      const BOT_SAFE = vpH - 42;

      // Project & cull strictly to pins currently visible inside the 3D viewport (zero off-screen pileup on top HUD!)
      const visiblePins = [];
      pins.forEach(pin => {
        const p = projectPoint(mmX(pin.coord[0]), mmY(pin.coord[1]), zPad);
        if (!p.visible) return;
        if (p.sx < -8 || p.sx > vpW + 8 || p.sy < TOP_SAFE - 10 || p.sy > BOT_SAFE + 8) return;
        const rad = Math.max(6.5, p.scale * 1.15) * pulse;
        visiblePins.push({ pin, p, rad, col: pin.hex || '#22d3ee' });
      });

      // Draw contrasting dark halo + pulsing ring first (underneath labels)
      visiblePins.forEach(({ p, rad, col }) => {
        ctx.strokeStyle = 'rgba(2, 6, 23, 0.85)';
        ctx.lineWidth = 4.6;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, rad, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = col;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, rad, 0, Math.PI * 2);
        ctx.stroke();
      });

      const placed = [];
      const boxHitsRing = (bx, by, bw, bh, cx, cy, cr) => {
        const nx = Math.max(bx, Math.min(cx, bx + bw));
        const ny = Math.max(by, Math.min(cy, by + bh));
        return Math.hypot(cx - nx, cy - ny) < cr;
      };

      visiblePins.forEach(({ pin, p, rad, col }) => {
        if (!pin.label) return;
        const fontSize = compact ? 7.5 : 8.5;
        const bh = compact ? 12 : 14;
        const lbl = compact ? pin.label.split(' ')[0] : pin.label;
        ctx.font = `700 ${fontSize}px "JetBrains Mono", ui-monospace, monospace`;
        const tw = Math.max(24, ctx.measureText(lbl).width + 7);
        const candidates = [
          [0, -(rad + bh / 2 + 5)],
          [0,  (rad + bh / 2 + 5)],
          [ tw * 0.62 + rad, 0],
          [-(tw * 0.62 + rad), 0],
          [ tw * 0.55, -(rad + bh / 2 + 6)],
          [-tw * 0.55, -(rad + bh / 2 + 6)],
          [ tw * 0.55,  (rad + bh / 2 + 6)],
          [-tw * 0.55,  (rad + bh / 2 + 6)],
          [0, -(rad + bh * 1.6 + 9)],
          [0,  (rad + bh * 1.6 + 9)],
          [ tw * 0.9, -(rad + bh * 1.4 + 8)],
          [-tw * 0.9, -(rad + bh * 1.4 + 8)],
          [ tw * 0.9,  (rad + bh * 1.4 + 8)],
          [-tw * 0.9,  (rad + bh * 1.4 + 8)],
          [0, -(rad + bh * 2.7 + 12)],
          [0,  (rad + bh * 2.7 + 12)],
        ];
        let best = null;
        let bestScore = Infinity;
        for (const [ox, oy] of candidates) {
          const bx = Math.max(4, Math.min(vpW - tw - 4, p.sx + ox - tw / 2));
          const by = Math.max(TOP_SAFE, Math.min(BOT_SAFE - bh, p.sy + oy - bh / 2));
          let score = Math.hypot((bx + tw / 2) - p.sx, (by + bh / 2) - p.sy) * 0.15;
          for (const r of placed) {
            if (!(bx + tw + 2 < r.x || r.x + r.w + 2 < bx || by + bh + 2 < r.y || r.y + r.h + 2 < by)) {
              score += 10000;
            }
          }
          for (const other of visiblePins) {
            if (boxHitsRing(bx, by, tw, bh, other.p.sx, other.p.sy, other.rad + 4)) {
              score += 450;
            }
          }
          if (score < bestScore) {
            bestScore = score;
            best = { x: bx, y: by, w: tw, h: bh };
            if (score < 40) break;
          }
        }
        placed.push(best);
        // Subtle leader line whenever label sits noticeably away from its ring
        const bcx = best.x + best.w / 2;
        const bcy = best.y + best.h / 2;
        const dLine = Math.hypot(bcx - p.sx, bcy - p.sy);
        if (dLine > rad + 13) {
          const ux = (bcx - p.sx) / dLine;
          const uy = (bcy - p.sy) / dLine;
          ctx.strokeStyle = col;
          ctx.globalAlpha = 0.65;
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          ctx.moveTo(p.sx + ux * rad, p.sy + uy * rad);
          ctx.lineTo(bcx, bcy);
          ctx.stroke();
          ctx.globalAlpha = 1.0;
        }
        ctx.fillStyle = 'rgba(2, 6, 23, 0.92)';
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.0;
        ctx.fillRect(best.x, best.y, best.w, best.h);
        ctx.strokeRect(best.x, best.y, best.w, best.h);
        ctx.fillStyle = col;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(lbl, best.x + best.w / 2, best.y + best.h / 2 + 0.4);
      });
    }
  }

  // -------------------------------------------------------------------------
  // HIT TESTING & INTERACTIVE CAMERA CONTROLS
  // -------------------------------------------------------------------------
  function pickHitTarget(clientX, clientY) {
    const rect = mainCanvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    const my = clientY - rect.top;
    let best = null;
    let bestDepth = Infinity;
    for (let i = 0; i < hitTargets.length; i++) {
      const h = hitTargets[i];
      const p = projectPoint(h.x, h.y, h.z);
      if (!p.visible) continue;
      const radPx = Math.max(12, Math.min(54, h.r * p.scale));
      const d = Math.hypot(mx - p.sx, my - p.sy);
      if (d <= radPx && p.depth < bestDepth) {
        bestDepth = p.depth;
        best = h;
      }
    }
    return best;
  }

  function pickWireTarget(clientX, clientY) {
    if (!wireTargets.length || camPos[2] > 18 && !worldState.ghostPcb && worldState.explode < 0.1) return null;
    const rect = mainCanvas.getBoundingClientRect();
    const mx = clientX - rect.left;
    const my = clientY - rect.top;
    let best = null;
    let bestDist = 9.0; // within 9 px of a wire curve
    for (let i = 0; i < wireTargets.length; i++) {
      const w = wireTargets[i];
      for (let k = 0; k < w.pts3.length - 1; k++) {
        const pa = projectPoint(w.pts3[k][0], w.pts3[k][1], w.pts3[k][2]);
        const pb = projectPoint(w.pts3[k + 1][0], w.pts3[k + 1][1], w.pts3[k + 1][2]);
        if (!pa.visible || !pb.visible) continue;
        const d = distPointToSeg2D(mx, my, pa.sx, pa.sy, pb.sx, pb.sy);
        if (d < bestDist) {
          bestDist = d;
          best = w;
        }
      }
    }
    return best;
  }

  function updateWireReadout(wire) {
    const el = document.getElementById('world3dWireReadout');
    if (!el) return;
    el.classList.toggle('hidden', !getStageVisibility().traces);
    if (!wire) {
      el.textContent = '30AWG: Red=VCC · Black=GND · Yellow=DATA · White=6V · Purple=MODE · Blue=COLOR · Green=Series';
      return;
    }
    el.textContent = `${wire.colorName} (${wire.net}): ${wire.fromLabel} → ${wire.toLabel} · ~${wire.lengthMm.toFixed(1)} mm`;
  }

  function setPreset(name) {
    const pr = CAM_PRESETS[name] || CAM_PRESETS.iso;
    worldState.activePreset = name;
    worldState.hoveredWire = null;
    worldState.hoveredHit = null;
    updateWireReadout(worldState.pinnedWire);
    worldState.goalYaw = pr.yaw;
    worldState.goalPitch = pr.pitch;
    worldState.goalDist = pr.dist;
    worldState.goalTx = pr.tx;
    worldState.goalTy = pr.ty;
    worldState.goalTz = pr.tz;
    if (name === 'wires') {
      // Automatically hide CR2032 holders & Acrylic Armor so all back wiring is 100% unobstructed!
      const cbH = document.getElementById('toggleWorldHolders');
      if (cbH && cbH.checked) {
        cbH.checked = false;
        worldState.showHolders = false;
        worldState.autoHidHolders = true;
        worldState.sceneDirty = true;
      }
      const cbA = document.getElementById('toggleWorldArmor');
      if (cbA && cbA.checked) {
        cbA.checked = false;
        worldState.showArmor = false;
        worldState.autoHidArmor = true;
        worldState.sceneDirty = true;
      }
    } else {
      if (worldState.autoHidHolders) {
        // Restore CR2032 holders cleanly when leaving Wire Macro (prevents hidden holders on Step 20!)
        const cbH = document.getElementById('toggleWorldHolders');
        if (cbH && !cbH.checked) {
          cbH.checked = true;
          worldState.showHolders = true;
          worldState.sceneDirty = true;
        }
        worldState.autoHidHolders = false;
      }
      if (worldState.autoHidArmor) {
        const cbA = document.getElementById('toggleWorldArmor');
        if (cbA && !cbA.checked) {
          cbA.checked = true;
          worldState.showArmor = true;
          worldState.sceneDirty = true;
        }
        worldState.autoHidArmor = false;
      }
    }
    document.querySelectorAll('.world-cam-btn').forEach(b => {
      const act = b.dataset.cam === name;
      b.className = act
        ? 'world-cam-btn px-2 py-1 rounded-lg text-[11px] font-mono font-semibold bg-cyan-500/20 text-cyan-200 border border-cyan-400/50 transition'
        : 'world-cam-btn px-2 py-1 rounded-lg text-[11px] font-mono font-semibold bg-slate-950/80 text-slate-300 hover:text-white border border-slate-800 transition';
    });
  }

  function resizeCanvases() {
    if (!mainCanvas || !hudCanvas) return;
    const wrap = document.getElementById('world3dViewport');
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const nw = Math.round(rect.width);
    const nh = Math.round(rect.height);
    const cw = Math.round(nw * dpr);
    const ch = Math.round(nh * dpr);
    if (vpW === nw && vpH === nh && mainCanvas.width === cw && mainCanvas.height === ch) return;
    vpW = nw;
    vpH = nh;
    mainCanvas.width = cw;
    mainCanvas.height = ch;
    hudCanvas.width = cw;
    hudCanvas.height = ch;
  }

  function initWorld3D() {
    if (worldState.initialized) return;
    mainCanvas = document.getElementById('world3dCanvas');
    hudCanvas  = document.getElementById('world3dHud');
    if (!mainCanvas || !hudCanvas) return;

    hudCtx = hudCanvas.getContext('2d');
    if (initWebGL(mainCanvas)) {
      worldState.backend = 'webgl';
      document.getElementById('world3dEngineBadge').textContent = '3D World · WebGL · 0.01 mm CAD';
    } else {
      worldState.backend = 'canvas2d';
      ctx2d = mainCanvas.getContext('2d');
      document.getElementById('world3dEngineBadge').textContent = '3D World · 0.01 mm CAD';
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
          worldState.goalTx -= dx * panScale * cy;
          worldState.goalTz += dx * panScale * sy;
          worldState.goalTy += dy * panScale;
          worldState.goalTx = Math.max(-30, Math.min(30, worldState.goalTx));
          worldState.goalTy = Math.max(-38, Math.min(44, worldState.goalTy));
          worldState.goalTz = Math.max(-30, Math.min(30, worldState.goalTz));
          worldState.targetX = worldState.goalTx;
          worldState.targetY = worldState.goalTy;
          worldState.targetZ = worldState.goalTz;
        }
        Sim.hideHoverTooltip();
        return;
      }

      const hit = pickHitTarget(e.clientX, e.clientY);
      const wHit = hit ? null : pickWireTarget(e.clientX, e.clientY);
      worldState.hoveredHit = hit;
      worldState.hoveredWire = wHit;
      mainCanvas.style.cursor = (hit || wHit) ? 'pointer' : 'grab';
      if (hit) {
        Sim.showHoverTooltip(hit.item, e);
        document.getElementById('coordReadout').textContent = hit.item.label || hit.item.name;
        if (!Sim.state.pinnedItem) {
          Sim.updateInspectorPanel(hit.item, false);
        }
        updateWireReadout(worldState.pinnedWire);
      } else if (wHit) {
        Sim.hideHoverTooltip();
        document.getElementById('coordReadout').textContent = `${wHit.colorName} (${wHit.net}): ${wHit.fromLabel} → ${wHit.toLabel}`;
        updateWireReadout(wHit);
      } else {
        Sim.hideHoverTooltip();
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
        if (Sim.state.pinnedItem) {
          if (typeof Sim.clearPinnedSelection === 'function') Sim.clearPinnedSelection(false);
          else {
            Sim.state.pinnedItem = null;
            document.getElementById('btnClearPin').classList.add('hidden');
          }
        }
        return;
      }
      worldState.pinnedWire = null;
      updateWireReadout(null);
      if (hit.action === 'modeButton') {
        Sim.cyclePattern();
        Sim.showToast(`MODE → ${Sim.formatPatternName(Sim.state.pattern)}`);
      } else if (hit.action === 'colorButton') {
        const res = Sim.cycleColor();
        Sim.showToast(`COLOR (${res.idx + 1}/${res.total}) → ${res.color.name}`);
      } else if (hit.action === 'powerSwitch') {
        Sim.togglePower();
      } else if (hit.action === 'led' && typeof Sim.onBoardLedClick === 'function' && Sim.onBoardLedClick(hit.item)) {
        return;
      } else {
        Sim.state.pinnedItem = hit.item;
        Sim.updateInspectorPanel(hit.item, true);
      }
    });

    mainCanvas.addEventListener('pointerleave', () => {
      worldState.hoveredHit = null;
      worldState.hoveredWire = null;
      Sim.hideHoverTooltip();
      updateWireReadout(worldState.pinnedWire);
    });

    // Extreme macro zoom down to 10 mm distance (~12.4x magnification!)
    mainCanvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY > 0 ? 1.12 : 0.89;
      worldState.goalDist = Math.max(10, Math.min(180, worldState.goalDist * factor));
    }, { passive: false });

    document.querySelectorAll('.world-cam-btn').forEach(btn => {
      btn.addEventListener('click', () => setPreset(btn.dataset.cam));
    });
    document.getElementById('btnWorldZoomIn').addEventListener('click', () => {
      worldState.goalDist = Math.max(10, worldState.goalDist * 0.76);
    });
    document.getElementById('btnWorldZoomOut').addEventListener('click', () => {
      worldState.goalDist = Math.min(180, worldState.goalDist * 1.28);
    });
    const fmtAmbientLabel = (pct) => {
      if (pct <= 5)  return `${pct}% · Pitch Dark`;
      if (pct <= 22) return `${pct}% · Night`;
      if (pct <= 45) return `${pct}% · Dim`;
      if (pct <= 75) return `${pct}% · Indoor`;
      return `${pct}% · Daylight`;
    };
    const ambSlider = document.getElementById('sliderWorldAmbient');
    if (ambSlider) {
      ambSlider.addEventListener('input', (e) => {
        const v = Number(e.target.value);
        worldState.ambientLight = v / 100;
        const lbl = document.getElementById('valWorldAmbient');
        if (lbl) lbl.textContent = fmtAmbientLabel(v);
      });
    }
    const godRayCb = document.getElementById('toggleWorldGodRays');
    if (godRayCb) {
      godRayCb.addEventListener('change', (e) => {
        worldState.godRays = e.target.checked;
      });
    }
    document.getElementById('btnWorldReset').addEventListener('click', () => {
      worldState.explode = 0;
      document.getElementById('sliderWorldExplode').value = '0';
      document.getElementById('valWorldExplode').textContent = '0%';
      worldState.ambientLight = 0.30;
      if (ambSlider) ambSlider.value = '30';
      const ambLbl = document.getElementById('valWorldAmbient');
      if (ambLbl) ambLbl.textContent = fmtAmbientLabel(30);
      worldState.godRays = true;
      if (godRayCb) godRayCb.checked = true;
      worldState.showHolders = true;
      worldState.autoHidHolders = false;
      const holdCb = document.getElementById('toggleWorldHolders');
      if (holdCb) holdCb.checked = true;
      worldState.showArmor = true;
      worldState.autoHidArmor = false;
      const armorCb = document.getElementById('toggleWorldArmor');
      if (armorCb) armorCb.checked = true;
      worldState.ghostPcb = false;
      const ghostCb = document.getElementById('toggleWorldGhostPcb');
      if (ghostCb) ghostCb.checked = false;
      worldState.autoSpin = false;
      document.getElementById('toggleWorldSpin').checked = false;
      worldState.pinnedWire = null;
      worldState.hoveredWire = null;
      worldState.hoveredHit = null;
      updateWireReadout(null);
      setPreset('iso');
      worldState.sceneDirty = true;
    });
    document.getElementById('sliderWorldExplode').addEventListener('input', (e) => {
      const v = Number(e.target.value);
      worldState.explode = v / 100;
      document.getElementById('valWorldExplode').textContent = `${v}%`;
      worldState.sceneDirty = true;
    });
    document.getElementById('toggleWorldHolders').addEventListener('change', (e) => {
      worldState.showHolders = e.target.checked;
      worldState.autoHidHolders = false;
      worldState.sceneDirty = true;
    });
    document.getElementById('toggleWorldArmor').addEventListener('change', (e) => {
      worldState.showArmor = e.target.checked;
      worldState.autoHidArmor = false;
      worldState.sceneDirty = true;
    });
    document.getElementById('toggleWorldGhostPcb').addEventListener('change', (e) => {
      worldState.ghostPcb = e.target.checked;
      worldState.sceneDirty = true;
    });
    document.getElementById('toggleWorldSpin').addEventListener('change', (e) => {
      worldState.autoSpin = e.target.checked;
    });

    window.addEventListener('resize', () => {
      if (worldState.active) resizeCanvases();
    });
    if (typeof ResizeObserver === 'function') {
      const wrap = document.getElementById('world3dViewport');
      if (wrap) {
        new ResizeObserver(() => {
          if (worldState.active) resizeCanvases();
        }).observe(wrap);
      }
    }

    worldState.initialized = true;
    resizeCanvases();
    rebuildScene();
  }

  function setWorldActive(active) {
    worldState.active = active;
    const wrap2d = document.getElementById('stage2dWrap');
    const wrap3d = document.getElementById('world3dStage');
    if (wrap2d) wrap2d.classList.toggle('hidden', active);
    if (wrap3d) {
      wrap3d.classList.toggle('hidden', !active);
      wrap3d.classList.toggle('flex', active);
    }
    if (active) {
      initWorld3D();
      resizeCanvases();
      worldState.sceneDirty = true;
      renderWorldFrame();
    } else {
      worldState.hoveredHit = null;
      worldState.hoveredWire = null;
      if (typeof Sim.hideHoverTooltip === 'function') Sim.hideHoverTooltip();
    }
  }

  function markWorldDirty() {
    worldState.sceneDirty = true;
  }

  function renderWorldFrame() {
    if (!worldState.active || !worldState.initialized) return;
    if (vpW < 10 || vpH < 10) resizeCanvases();

    if (worldState.autoSpin && !worldState.dragging) {
      worldState.goalYaw += 0.008;
    }

    const ease = 0.16;
    worldState.yaw     += (worldState.goalYaw - worldState.yaw) * ease;
    worldState.pitch   += (worldState.goalPitch - worldState.pitch) * ease;
    worldState.dist    += (worldState.goalDist - worldState.dist) * ease;
    worldState.targetX += (worldState.goalTx - worldState.targetX) * ease;
    worldState.targetY += (worldState.goalTy - worldState.targetY) * ease;
    worldState.targetZ += (worldState.goalTz - worldState.targetZ) * ease;

    const zoomEl = document.getElementById('world3dZoomReadout');
    if (zoomEl) zoomEl.textContent = `Zoom: ${(156 / worldState.dist).toFixed(1)}×`;

    const unlit = getStageVisibility().unlitLeds;
    const wireEl = document.getElementById('world3dWireReadout');
    if (wireEl) wireEl.classList.toggle('hidden', !getStageVisibility().traces);

    if (worldState.sceneDirty) {
      rebuildScene();
    }
    updateCameraMatrices();

    const activeLights = computeActiveLedLights(unlit);
    if (gl) {
      renderWebGL(unlit, activeLights);
    } else if (ctx2d) {
      renderCanvas2D(unlit, activeLights);
    }
    renderHud(unlit);
  }

  Object.assign(Sim, {
    WORLD_SPECS: SPECS,
    worldState,
    setWorldActive,
    setWorldCameraPreset: setPreset,
    markWorldDirty,
    renderWorldFrame,
    isWorldViewingBack: () => camPos[2] < 0,
  });
})(window.HeartSim = window.HeartSim || {});
