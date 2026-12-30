/* The WebGL scene. It draws only when something changed, so an open chart costs nothing while idle. */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import { cssVar } from './dom.js';
import { boxes, isShown, labelStride, ribbon, shortNames, surface } from './layout.js';

const FOV = 30;
const vec = (x, y, z) => new THREE.Vector3(x, y, z);
const OFFSET = { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 };

export async function createScene(host, { onPick, onStroke, onCamera, area, still }) {
  await Promise.all([document.fonts.load('400 12px B612'), document.fonts.load('700 12px B612')]).catch(() => {});
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  host.append(renderer.domElement);
  const el = renderer.domElement;
  el.tabIndex = 0;
  el.setAttribute('role', 'img');
  el.setAttribute('aria-label', 'Gráfico em 3D. Use as setas para percorrer os valores.');

  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 500), orbit = new OrbitControls(cam, el);
  orbit.enableDamping = !still;
  orbit.maxPolarAngle = Math.PI / 2 - 0.03;
  orbit.minDistance = 4;
  orbit.maxDistance = 120;

  const HAND = cssVar('--hand'), DOUBT = cssVar('--doubt'), ACCENT = cssVar('--accent');
  const RAMP = Array.from({ length: 17 }, (_, i) => cssVar(`--ramp-${String(i).padStart(2, '0')}`))
    .map(c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255));
  const mixed = new THREE.Color();
  /** Color of a height from 0 to 1: the 17 stops of tokens.css, interpolated in sRGB. */
  const ramp = (t, shade = 1) => {
    const at = Math.min(1, Math.max(0, t)) * 16, i = Math.min(15, Math.floor(at)), f = at - i;
    return mixed.setRGB(...RAMP[i].map((a, k) => (a + (RAMP[i + 1][k] - a) * f) * shade), THREE.SRGBColorSpace);
  };

  let L = null, state = null, frame, body, marks, inkGroup, caliperGroup, liveGroup;
  let walls = [], labels = [], targets = [], offset = [0, 0], tween = null, rising = 0;
  let held = false, drawing = false, moved = false, pending = 0, alive = true;

  /* ---------- Drawing on demand ---------- */
  const request = () => { if (!pending && alive) pending = requestAnimationFrame(tick); };
  function tick() {
    pending = 0;
    if (!alive || !host.clientWidth) return;
    const more = advance(performance.now());
    render();
    if (more) request();
  }
  function advance(now) {
    let more = false;
    if (tween) {
      const t = Math.min(1, (now - tween.t0) / 320), k = 1 - (1 - t) ** 3;
      cam.position.lerpVectors(tween.p, tween.end, k);
      orbit.target.lerpVectors(tween.q, tween.target, k);
      offset = tween.o.map((v, i) => v + (tween.off[i] - v) * k);
      applyOffset();
      if (t === 1) { tween = null; onCamera(); }
      more = true;
    }
    if (orbit.update()) more = true;
    if (body) {
      const k = rising ? Math.min(1, (now - rising) / 700) : 1;
      body.scale.y = Math.max(0.001, 1 - (1 - k) ** 3);
      for (const o of [marks, inkGroup, caliperGroup]) if (o) o.visible = k === 1;
      if (k === 1) rising = 0; else more = true;
    }
    return more;
  }
  function render() {
    const sx = cam.position.x < 0 ? -1 : 1, sz = cam.position.z < 0 ? -1 : 1;
    for (const q of walls) q.o.visible = q.s === -(q.a === 'x' ? sx : sz);
    for (const l of labels) l.place(l.o, sx, sz);
    if (caliperGroup) {
      const u = caliperGroup.userData;
      u.lines.forEach(l => { l.o.visible = l.sx === sx && l.sz === sz; });
      u.tag.center.set(sx * sz > 0 ? 0 : 1, 0.5);
      u.tag.position.set(sx * (L.W / 2 + 0.12), u.y, -sz * L.D / 2);
      u.xtag?.position.set(u.x, -0.08, sz * (L.D / 2 + 0.28));
    }
    cam.updateMatrixWorld();
    thinLabels();
    renderer.render(scene, cam);
  }

  /* ---------- Pieces ---------- */
  function swap(old, fresh) {
    if (old) {
      scene.remove(old);
      old.traverse(o => {
        o.geometry?.dispose();
        o.material?.map?.dispose();
        o.material?.dispose?.();
      });
    }
    if (fresh) scene.add(fresh);
    request();
    return fresh;
  }
  function geometry(positions, index, colors) {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    if (colors) geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
    if (index) geo.setIndex(index);
    return geo;
  }
  const lineSet = (points, color, opacity) => new THREE.LineSegments(
    points[0]?.isVector3 ? new THREE.BufferGeometry().setFromPoints(points) : geometry(points),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
  const pixelSize = o => {
    const k = 2 * Math.tan(FOV / 2 * Math.PI / 180) / (host.clientHeight || 700);
    o.scale.set(o.userData.px[0] * k, o.userData.px[1] * k, 1);
  };
  /** Texts and marks keep their size in pixels when the camera moves closer. */
  function sprite(canvas, dpr) {
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    const o = new THREE.Sprite(new THREE.SpriteMaterial({ map, depthTest: false, depthWrite: false, transparent: true, sizeAttenuation: false }));
    o.userData.px = [canvas.width / dpr, canvas.height / dpr];
    o.renderOrder = 10;
    pixelSize(o);
    return o;
  }
  function text(t, { color = '#fff', background, bold } = {}) {
    const dpr = 3, size = 11, canvas = document.createElement('canvas'), g = canvas.getContext('2d');
    const font = `${bold ? 700 : 400} ${size * dpr}px B612, "Segoe UI", sans-serif`, pad = background ? 5 : 3;
    g.font = font;
    canvas.width = Math.ceil(g.measureText(t).width) + pad * 2 * dpr;
    canvas.height = 17 * dpr;
    g.font = font;
    g.textBaseline = 'middle';
    if (background) {
      g.fillStyle = background;
      g.fillRect(0, 0, canvas.width, canvas.height);
    } else {
      g.strokeStyle = '#000';
      g.lineWidth = 3 * dpr;
      g.lineJoin = 'round';
      g.strokeText(t, pad * dpr, canvas.height / 2 + dpr);
    }
    g.fillStyle = color;
    g.fillText(t, pad * dpr, canvas.height / 2 + dpr);
    return sprite(canvas, dpr);
  }
  function glyph(paint, size = 18) {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size * 3;
    const g = canvas.getContext('2d');
    g.scale(3, 3);
    paint(g, size);
    return sprite(canvas, 3);
  }
  const warning = () => glyph((g, n) => {
    g.beginPath(); g.moveTo(n / 2, 2); g.lineTo(n - 1, n - 2); g.lineTo(1, n - 2); g.closePath();
    g.fillStyle = DOUBT; g.strokeStyle = '#000'; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke(); g.fill();
    g.fillStyle = '#000'; g.fillRect(n / 2 - 0.9, 7, 1.8, 5); g.fillRect(n / 2 - 0.9, 13, 1.8, 1.8);
  });

  /* ---------- Axes ---------- */
  function axes(tickTexts, xTexts) {
    const { W, D, H, SZ, X, Z, floor, range, minor } = L, x1 = W / 2, z1 = D / 2, g = new THREE.Group();
    walls = []; labels = [];
    const opacity = +cssVar('--grid-wall'), faint = +cssVar('--grid-minor');
    const zs = Z.map((_, i) => (i - (Z.length - 1) / 2) * SZ), xs = X.map((_, i) => L.px(i)), heights = range.ticks.map(L.hy);
    const outline = y => [vec(-x1, y, -z1), vec(x1, y, -z1), vec(x1, y, -z1), vec(x1, y, z1), vec(x1, y, z1), vec(-x1, y, z1), vec(-x1, y, z1), vec(-x1, y, -z1)];
    const cross = y => [...xs.flatMap(x => [vec(x, y, -z1), vec(x, y, z1)]), ...zs.flatMap(z => [vec(-x1, y, z), vec(x1, y, z)])];
    g.add(lineSet([...outline(floor), ...cross(floor)], '#fff', +cssVar('--grid-floor')));
    if (!range.log && range.lo < 0) g.add(lineSet(outline(L.zero), '#fff', Math.min(1, opacity * 1.6)), lineSet(cross(L.zero), '#fff', faint));
    for (const s of [-1, 1]) {
      const wall = (ys, posts, o) => {
        const a = [], b = [];
        ys.forEach(y => { a.push(vec(-x1, y, s * z1), vec(x1, y, s * z1)); b.push(vec(s * x1, y, -z1), vec(s * x1, y, z1)); });
        if (posts) {
          a.push(vec(-x1, 0, s * z1), vec(-x1, H, s * z1), vec(x1, 0, s * z1), vec(x1, H, s * z1));
          b.push(vec(s * x1, 0, -z1), vec(s * x1, H, -z1), vec(s * x1, 0, z1), vec(s * x1, H, z1));
        }
        const wa = lineSet(a, '#fff', o), wb = lineSet(b, '#fff', o);
        walls.push({ o: wa, a: 'z', s }, { o: wb, a: 'x', s });
        g.add(wa, wb);
      };
      wall(heights, true, opacity);
      if (minor.length) wall(minor, false, faint);
    }
    const put = (o, axis, place) => { labels.push({ o, axis, place }); g.add(o); };
    const noName = L.view.kind === 'lines' ? 'sem nome' : '';
    shortNames(xTexts).forEach((t, i) => put(text(t), 'x', (o, sx, sz) => { o.center.set(0.5, 1); o.position.set(xs[i], -0.08, sz * (z1 + 0.28)); }));
    shortNames(Z.map(t => t || noName)).forEach((t, i) => t && put(text(t), 'z', (o, sx, sz) => { o.center.set(sx * sz > 0 ? 0 : 1, 0.7); o.position.set(sx * (x1 + 0.22), 0, zs[i]); }));
    tickTexts.forEach((t, i) => put(text(t, { color: '#a3afbc' }), 'y', (o, sx, sz) => { o.center.set(sx * sz > 0 ? 0 : 1, 0.5); o.position.set(sx * (x1 + 0.12), heights[i], -sz * z1); }));
    frame = swap(frame, g);
  }

  /* ---------- Bars and blocks: one mesh to draw, but every box has its own vertices ---------- */
  function addBoxes(g) {
    const list = boxes(L, state.hidden), P = [], C = [], I = [], owner = [], dark = [], warn = [];
    if (!list.length) return;
    const quad = (n, corners, shade) => {
      const first = P.length / 3;
      for (const [x, y, z] of corners) { P.push(x, y, z); ramp(y / L.H, shade).toArray(C, C.length); }
      I.push(first, first + 1, first + 2, first, first + 2, first + 3);
      owner.push(n, n);
    };
    list.forEach((b, n) => {
      const xa = b.x - b.w / 2, xb = b.x + b.w / 2, za = b.z - b.d / 2, zb = b.z + b.d / 2, tall = b.y1 - b.y0;
      const parts = Math.ceil(tall / L.H * 16) || 1;
      for (let i = 0; i < parts; i++) {
        const lo = b.y0 + tall * i / parts, hi = b.y0 + tall * (i + 1) / parts;
        quad(n, [[xa, lo, zb], [xb, lo, zb], [xb, hi, zb], [xa, hi, zb]], 0.84);
        quad(n, [[xb, lo, za], [xa, lo, za], [xa, hi, za], [xb, hi, za]], 0.84);
        quad(n, [[xb, lo, zb], [xb, lo, za], [xb, hi, za], [xb, hi, zb]], 0.66);
        quad(n, [[xa, lo, za], [xa, lo, zb], [xa, hi, zb], [xa, hi, za]], 0.66);
      }
      quad(n, [[xa, b.y1, zb], [xb, b.y1, zb], [xb, b.y1, za], [xa, b.y1, za]], 1);
      quad(n, [[xa, b.y0, za], [xb, b.y0, za], [xb, b.y0, zb], [xa, b.y0, zb]], 0.66);
      const edges = b.doubt ? warn : dark, ring = [[xa, za], [xb, za], [xb, zb], [xa, zb]];
      ring.forEach(([x, z], i) => {
        const [u, v] = ring[(i + 1) % 4];
        edges.push(x, b.y0, z, u, b.y0, v, x, b.y1, z, u, b.y1, v, x, b.y0, z, x, b.y1, z);
      });
    });
    const mesh = new THREE.Mesh(geometry(P, I, C), new THREE.MeshBasicMaterial({ vertexColors: true, ...OFFSET }));
    mesh.userData.cell = hit => { const b = list[owner[hit.faceIndex]]; return [b.r, b.c]; };
    g.add(mesh, lineSet(dark, '#000', 0.55), lineSet(warn, DOUBT, 1));
    targets.push(mesh);
  }

  /* ---------- Surface ---------- */
  function addSurface(g) {
    const s = surface(L, state.hidden), dense = L.X.length * L.Z.length > 400;
    if (s.positions.length) {
      const colors = [];
      for (let i = 1; i < s.positions.length; i += 3) ramp(s.positions[i] / L.H).toArray(colors, colors.length);
      const mesh = new THREE.Mesh(geometry(s.positions, s.indices, colors), new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, ...OFFSET }));
      const nearest = (n, f, q) => { let b = 0; for (let i = 1; i < n; i++) if (Math.abs(f(i) - q) < Math.abs(f(b) - q)) b = i; return b; };
      mesh.userData.cell = hit => [nearest(L.Z.length, L.pz, hit.point.z), nearest(L.X.length, L.px, hit.point.x)];
      g.add(mesh);
      targets.push(mesh);
    }
    g.add(lineSet(s.net, '#000', dense ? 0.3 : 0.5));
    if (!dense) addDots(g, s.dots, [5, 3]);
  }
  function addDots(g, positions, sizes) {
    [['#000', sizes[0]], ['#fff', sizes[1]]].forEach(([color, size], order) => {
      const material = new THREE.PointsMaterial({ color, size: size * renderer.getPixelRatio(), sizeAttenuation: false });
      material.depthFunc = THREE.LessEqualDepth;
      material.onBeforeCompile = shader => { // pull the dots a hair towards the camera, off the sheet they sit on
        shader.vertexShader = shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n gl_Position.z -= 4.5e-5 * gl_Position.w;');
      };
      const points = new THREE.Points(geometry(positions), material);
      points.renderOrder = order;
      g.add(points);
    });
  }

  /* ---------- Ribbons ---------- */
  function addRibbon(g, r) {
    const { z, runs } = ribbon(L, state.hidden, r), marked = L.view.markers[r];
    const half = Math.min(+cssVar('--ribbon-half-max'), L.SZ * +cssVar(marked ? '--ribbon-half' : '--ribbon-half-long')), thick = +cssVar('--ribbon-thickness');
    const P = [], C = [], I = [], caseP = [], caseI = [], dark = [], warn = [], dots = [];
    const quad = (A, J, colors, corners, tint) => {
      const first = A.length / 3;
      corners.forEach((p, i) => { A.push(...p); if (colors) ramp(tint[i][0] / L.H, tint[i][1]).toArray(colors, colors.length); });
      J.push(first, first + 1, first + 2, first, first + 2, first + 3);
    };
    const slab = (A, J, colors, q, w, up, down) => {
      const zb = z - w, zf = z + w, tint = (a, b, k) => colors && [[a, k], [a, k], [b, k], [b, k]];
      for (let i = 1; i < q.length; i++) {
        const a = q[i - 1], b = q[i], at = a.y + up, bt = b.y + up, ab = a.y - down, bb = b.y - down;
        quad(A, J, colors, [[a.x, at, zb], [a.x, at, zf], [b.x, bt, zf], [b.x, bt, zb]], tint(a.y, b.y, 1));
        quad(A, J, colors, [[a.x, ab, zf], [a.x, ab, zb], [b.x, bb, zb], [b.x, bb, zf]], tint(a.y, b.y, 0.66));
        quad(A, J, colors, [[a.x, at, zf], [a.x, ab, zf], [b.x, bb, zf], [b.x, bt, zf]], tint(a.y, b.y, 0.84));
        quad(A, J, colors, [[a.x, ab, zb], [a.x, at, zb], [b.x, bt, zb], [b.x, bb, zb]], tint(a.y, b.y, 0.84));
      }
      const a = q[0], b = q.at(-1);
      quad(A, J, colors, [[a.x, a.y - down, zb], [a.x, a.y - down, zf], [a.x, a.y + up, zf], [a.x, a.y + up, zb]], tint(a.y, a.y, 0.66));
      quad(A, J, colors, [[b.x, b.y - down, zf], [b.x, b.y - down, zb], [b.x, b.y + up, zb], [b.x, b.y + up, zf]], tint(b.y, b.y, 0.66));
    };
    for (const raw of runs) {
      let run = raw.map(p => ({ ...p, y: p.y + 0.015 }));
      if (marked) run.forEach(p => dots.push(p.x, p.y + 0.015, z));
      if (run.length === 1) run = [{ ...run[0], x: run[0].x - 0.15 }, { ...run[0], x: run[0].x + 0.15 }];
      const q = [run[0]];
      for (let i = 1; i < run.length; i++) {
        const a = run[i - 1], b = run[i], n = Math.max(marked ? 2 : 1, Math.ceil(Math.abs(b.y - a.y) / (L.H / 16)) * 2);
        for (let k = 1; k <= n; k++) q.push({ x: a.x + (b.x - a.x) * k / n, y: a.y + (b.y - a.y) * k / n, doubt: (k - 0.5) / n < 0.5 ? a.doubt : b.doubt });
      }
      slab(P, I, C, q, half, 0, thick);
      const e = 0.035, up = marked ? e : 0;
      slab(caseP, caseI, null, [{ ...q[0], x: q[0].x - e }, ...q.slice(1, -1), { ...q.at(-1), x: q.at(-1).x + e }], half + e, up, thick + up);
      const edge = (p, w0, w1, o) => (o.doubt ? warn : dark).push(p.x, p.y + 0.01, z + w0, o.x, o.y + 0.01, z + w1);
      for (let i = 1; i < q.length; i++) for (const s of [-1, 1]) edge(q[i - 1], s * half, s * half, q[i]);
      for (const k of [0, -1]) edge(q.at(k), -half, half, q.at(k));
    }
    if (!P.length) return;
    const mesh = new THREE.Mesh(geometry(P, I, C), new THREE.MeshBasicMaterial({ vertexColors: true, ...OFFSET }));
    mesh.userData.cell = hit => {
      const xs = L.view.x[r], shown = xs.map((_, i) => i).filter(i => isShown(L.view, state.hidden, r, i));
      return [r, shown.reduce((b, i) => (Math.abs(L.lx(xs[i]) - hit.point.x) < Math.abs(L.lx(xs[b]) - hit.point.x) ? i : b), shown[0])];
    };
    g.add(mesh, new THREE.Mesh(geometry(caseP, caseI), new THREE.MeshBasicMaterial({ color: '#000', side: THREE.BackSide })));
    g.add(lineSet(dark, '#000', 0.55), lineSet(warn, DOUBT, 1));
    targets.push(mesh);
    if (dots.length) addDots(g, dots, [6, 3.5]);
  }

  /* ---------- Drawing by hand ---------- */
  function tube(points, g) {
    if (points.length < 2) return;
    const curve = new THREE.CatmullRomCurve3(points.map(p => (p.isVector3 ? p : vec(...p)))), n = Math.min(800, points.length * 5);
    const core = +cssVar('--ink-core-radius'), casing = +cssVar('--ink-casing-radius');
    g.add(new THREE.Mesh(new THREE.TubeGeometry(curve, n, casing, 8), new THREE.MeshBasicMaterial({ color: '#000', side: THREE.BackSide })),
      new THREE.Mesh(new THREE.TubeGeometry(curve, n, core, 8), new THREE.MeshBasicMaterial({ color: HAND })));
    for (const p of [curve.points[0], curve.points.at(-1)]) {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(core, 10, 8), new THREE.MeshBasicMaterial({ color: HAND }));
      cap.position.copy(p);
      g.add(cap);
    }
  }
  function ink() {
    const g = new THREE.Group();
    for (const stroke of state.strokes) {
      if (stroke.parts.every(([r, c]) => isShown(L.view, state.hidden, r, c))) stroke.runs.forEach(run => tube(run, g));
    }
    inkGroup = swap(inkGroup, g);
  }

  /** Rulers from the chosen value to both walls, with its number on the axis. */
  function caliper(pick, valueLabel, xLabel) {
    if (!pick || !L) { caliperGroup = swap(caliperGroup, null); return; }
    const { W, D, floor } = L, g = new THREE.Group(), y = L.hy(L.view.values[pick[0]][pick[1]].v), [x, z] = L.pos(...pick), lines = [];
    const tag = text(valueLabel, { color: '#06121a', background: ACCENT, bold: true });
    tag.renderOrder = 12;
    const ring = glyph((q, n) => {
      for (const [color, width] of [['#000', 5], ['#fff', 2]]) { q.beginPath(); q.arc(n / 2, n / 2, 6, 0, 7); q.strokeStyle = color; q.lineWidth = width; q.stroke(); }
    });
    ring.position.set(x, y, z);
    ring.renderOrder = 11;
    g.add(tag, ring);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const X1 = -sx * W / 2, Z1 = -sz * D / 2;
      const p = [vec(X1, y, -D / 2), vec(X1, y, D / 2), vec(-W / 2, y, Z1), vec(W / 2, y, Z1), vec(x, y, z), vec(X1, y, z), vec(x, y, z), vec(x, y, Z1)];
      if (xLabel) p.push(vec(x, y, z), vec(x, floor, z), vec(x, floor, -D / 2), vec(x, floor, D / 2));
      const o = lineSet(p, ACCENT, 1);
      lines.push({ o, sx, sz });
      g.add(o);
    }
    let xtag = null;
    if (xLabel) {
      xtag = text(xLabel, { color: '#06121a', background: ACCENT, bold: true });
      xtag.renderOrder = 12;
      xtag.center.set(0.5, 1);
      g.add(xtag);
    }
    g.userData = { x, y, z, lines, tag, xtag };
    caliperGroup = swap(caliperGroup, g);
  }

  function build() {
    if (!L) return;
    const g = new THREE.Group(), k = new THREE.Group();
    targets = [];
    if (L.view.kind === 'lines') L.view.rows.forEach((_, r) => addRibbon(g, r));
    else if (L.view.kind === 'matrix' && state.shape === 'surface') addSurface(g);
    else addBoxes(g);
    for (const [r, c] of state.doubts) {
      if (!isShown(L.view, state.hidden, r, c)) continue;
      const o = warning(), [x, z] = L.pos(r, c);
      o.center.set(0.5, -0.6);
      o.position.set(x, Math.max(L.zero, L.hy(L.view.values[r][c].v)), z);
      k.add(o);
    }
    body = swap(body, g);
    marks = swap(marks, k);
    ink();
  }

  /* ---------- Camera ---------- */
  const applyOffset = () => {
    const w = host.clientWidth, t = host.clientHeight;
    cam.aspect = w / t;
    cam.setViewOffset(w, t, offset[0], offset[1], w, t);
  };
  /** The view that frames the axes in the space the panels leave free. */
  function framing() {
    const w = host.clientWidth, t = host.clientHeight, side = L.side, kind = L.view.kind, A = area(side);
    const wide = Math.max(200, w - A.l - A.r), high = Math.max(160, t - A.t - A.b);
    const dir = (kind === 'lines' ? vec(side * 0.52, 0.58, 0.9) : kind === 'bars' ? vec(side * 0.42, 0.5, 0.92) : vec(side * 0.56, 0.62, 0.82)).normalize();
    const target = vec(0, L.H * 0.4, 0), probe = new THREE.PerspectiveCamera(FOV, w / t, 0.1, 500), corners = [];
    for (const x of [-1, 1]) for (const y of [-0.35, L.H + 0.1]) for (const z of [-1, 1]) corners.push(vec(x * (L.W / 2 + 0.5), y, z * (L.D / 2 + 0.5)));
    const bounds = d => {
      probe.position.copy(target).addScaledVector(dir, d);
      probe.lookAt(target);
      probe.updateMatrixWorld();
      const q = corners.map(p => p.clone().project(probe)), xs = q.map(p => p.x * w / 2), ys = q.map(p => -p.y * t / 2);
      return [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    };
    let lo = 6, hi = 118;
    for (let i = 0; i < 28; i++) {
      const d = (lo + hi) / 2, [a, b, e, f] = bounds(d);
      if (b - a > wide || f - e > high) lo = d; else hi = d;
    }
    const [a, b, e, f] = bounds(hi);
    return { end: target.clone().addScaledVector(dir, hi), target, off: [(a + b) / 2 - (A.l - A.r) / 2, (e + f) / 2 - (A.t - A.b) / 2] };
  }
  function fit(now) {
    if (!L || !host.clientWidth || !host.clientHeight) return;
    const to = framing();
    moved = false;
    if (now || still) {
      cam.position.copy(to.end);
      orbit.target.copy(to.target);
      offset = to.off;
      tween = null;
      applyOffset();
      orbit.update();
      if (!now) onCamera();
    } else {
      tween = { t0: performance.now(), p: cam.position.clone(), q: orbit.target.clone(), o: [...offset], ...to };
    }
    request();
  }
  function resize() {
    const w = host.clientWidth, t = host.clientHeight;
    if (!w || !t) return;
    renderer.setSize(w, t);
    scene.traverse(o => o.isSprite && pixelSize(o));
    if (!L) return;
    if (moved) { offset = framing().off; applyOffset(); } else fit(true);
    render();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  const changed = () => { moved = true; onCamera(); };
  orbit.addEventListener('change', request);
  orbit.addEventListener('start', () => { tween = null; });
  orbit.addEventListener('end', changed);
  el.addEventListener('webglcontextrestored', request);

  /** Hide names that would touch, and the axis number under the ruler's tag. */
  function thinLabels() {
    const at = p => { const q = p.clone().project(cam); return [q.x * host.clientWidth / 2, q.y * host.clientHeight / 2]; };
    for (const axis of ['x', 'z']) {
      const set = labels.filter(l => l.axis === axis);
      if (!set.length) continue;
      const p = at(set[0].o.position), q = at(set.at(-1).o.position), n = Math.max(1, set.length - 1);
      const k = labelStride(set.length, [Math.abs(p[0] - q[0]) / n, Math.abs(p[1] - q[1]) / n], Math.max(...set.map(l => l.o.userData.px[0])), 15);
      set.forEach((l, i) => { l.o.visible = i % k === 0; });
    }
    const shown = caliperGroup?.visible && caliperGroup.userData, tagY = shown && at(shown.tag.position)[1];
    labels.filter(l => l.axis === 'y').forEach(l => { l.o.visible = !shown || Math.abs(at(l.o.position)[1] - tagY) > 15; });
    if (shown?.xtag) {
      const q = at(shown.xtag.position);
      labels.filter(l => l.axis === 'x').forEach(l => {
        const o = at(l.o.position);
        if (Math.abs(o[0] - q[0]) < (l.o.userData.px[0] + shown.xtag.userData.px[0]) / 2 + 4 && Math.abs(o[1] - q[1]) < 18) l.o.visible = false;
      });
    }
  }

  /* ---------- Mouse ---------- */
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
  function hitAt(e) {
    const r = el.getBoundingClientRect();
    mouse.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1);
    scene.updateMatrixWorld();
    cam.updateMatrixWorld();
    ray.setFromCamera(mouse, cam);
    return ray.intersectObjects(targets, false)[0];
  }
  const cellAt = hit => hit.object.userData.cell(hit);
  let live = null, down = null, hover = 0;
  function extend(e) {
    const hit = hitAt(e);
    if (!hit) { live.gap = true; return; }
    const normal = hit.face.normal.clone();
    if (normal.dot(ray.ray.direction) > 0) normal.negate();
    const p = hit.point.clone().addScaledVector(normal, 0.07), run = live.runs.at(-1), last = run?.at(-1), cell = cellAt(hit);
    if (L.view.kind === 'lines' && live.row != null && live.row !== cell[0]) live.gap = true; // never from one curve to another
    live.row = cell[0];
    if (!live.parts.some(q => q[0] === cell[0] && q[1] === cell[1])) live.parts.push(cell);
    if (!run || live.gap || last.distanceTo(p) > 1.1) live.runs.push([p]); // a gap between bars starts a new run
    else if (last.distanceTo(p) > 0.08) run.push(p);
    else return;
    live.gap = false;
    const g = new THREE.Group();
    live.runs.forEach(q => tube(q, g));
    liveGroup = swap(liveGroup, g);
  }
  el.addEventListener('pointerdown', e => {
    down = [e.clientX, e.clientY];
    if (drawing && !held && e.button === 0 && L) {
      live = { runs: [], parts: [], row: null, gap: false };
      el.setPointerCapture(e.pointerId);
      extend(e);
    }
  });
  el.addEventListener('pointermove', e => {
    if (live) { extend(e); return; }
    if (e.buttons || drawing || !L || e.timeStamp - hover < 60) return;
    hover = e.timeStamp;
    el.style.cursor = hitAt(e) ? 'pointer' : 'grab';
  });
  const finish = e => {
    if (live) {
      const runs = live.runs.filter(r => r.length > 1).map(r => r.map(p => p.toArray().map(v => +v.toFixed(4)))), parts = live.parts;
      live = null;
      liveGroup = swap(liveGroup, null);
      if (runs.length) onStroke({ runs, parts });
      return;
    }
    if (e.type === 'pointercancel' || drawing || !L || !down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 4) return;
    const hit = hitAt(e), cell = hit && cellAt(hit);
    onPick(cell && isShown(L.view, state.hidden, ...cell) ? cell : null);
  };
  el.addEventListener('pointerup', finish);
  el.addEventListener('pointercancel', finish);

  return {
    canvas: el,
    ramp: RAMP,
    load(layout, tickTexts, xTexts) {
      L = layout;
      caliperGroup = swap(caliperGroup, null);
      liveGroup = swap(liveGroup, null);
      axes(tickTexts, xTexts);
      resize();
    },
    build(next) { state = next; build(); },
    caliper,
    fit,
    rise() { rising = still ? 0 : performance.now(); request(); },
    setDrawing(on) { drawing = on; orbit.enabled = !on || held; el.style.cursor = ''; },
    hold(on) { held = on; orbit.enabled = !drawing || on; el.style.cursor = on ? 'grab' : ''; },
    turn(x, y) {
      const q = new THREE.Spherical().setFromVector3(cam.position.clone().sub(orbit.target));
      q.theta += x * 0.12;
      q.phi = Math.min(Math.PI / 2 - 0.04, Math.max(0.05, q.phi + y * 0.08));
      cam.position.setFromSpherical(q).add(orbit.target);
      orbit.update(); changed(); request();
    },
    dolly(k) {
      const d = cam.position.clone().sub(orbit.target);
      d.setLength(Math.min(orbit.maxDistance, Math.max(orbit.minDistance, d.length() * k)));
      cam.position.copy(orbit.target).add(d);
      orbit.update(); changed(); request();
    },
    camera: () => ({ position: cam.position.toArray(), target: orbit.target.toArray() }),
    setCamera({ position, target }) {
      fit(true);
      cam.position.fromArray(position);
      orbit.target.fromArray(target);
      moved = true;
      orbit.update(); request();
    },
    /** Draw once with the chart centered between `margins`, hand the canvas over, then restore the view. */
    capture(margins, use) {
      const before = offset, A = area(L.side);
      rising = 0;
      advance(performance.now());
      offset = [before[0] + (A.l - A.r) / 2 - (margins.l - margins.r) / 2, before[1] + (A.t - A.b) / 2 - (margins.t - margins.b) / 2];
      applyOffset();
      render();
      const out = use(el, renderer.getPixelRatio());
      offset = before;
      applyOffset();
      request();
      return out;
    },
    /** Where a value is on the page. The browser tests click there. */
    screenOf(r, c) {
      const [x, z] = L.pos(r, c), q = vec(x, L.hy(L.view.values[r][c].v), z), b = el.getBoundingClientRect();
      cam.updateMatrixWorld();
      q.project(cam);
      return [b.left + (q.x + 1) / 2 * b.width, b.top + (1 - q.y) / 2 * b.height];
    },
    frames: () => renderer.info.render.frame,
    destroy() {
      alive = false;
      cancelAnimationFrame(pending);
      observer.disconnect();
      orbit.dispose();
      [frame, body, marks, inkGroup, caliperGroup, liveGroup].forEach(o => o && swap(o, null));
      renderer.dispose();
      renderer.forceContextLoss();
      el.remove();
    },
  };
}
