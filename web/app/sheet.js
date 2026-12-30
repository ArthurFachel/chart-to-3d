/* The original image with what was read drawn over it. All positions are image pixels. */

import { s } from '../viewer/dom.js';
import { formatValue, formatX, labelText, numberText } from '../viewer/format.js';
import { toPixel, usableAxis } from './edit.js';

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const middle = b => [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2];

/** Follow the pointer until the button is released. */
export function drag(move, done) {
  const stop = () => { removeEventListener('pointermove', move); removeEventListener('pointerup', stop); removeEventListener('pointercancel', stop); done?.(); };
  addEventListener('pointermove', move);
  addEventListener('pointerup', stop);
  addEventListener('pointercancel', stop);
}

/** `image` is {src, width, height}; `box` is the crop. `paint` is called again whenever the scale changes. */
export function createSheet(image, box, paint) {
  const [cx, cy, x1, y1] = box, cw = x1 - cx, ch = y1 - cy;
  const svg = s('svg', { id: 'svg', role: 'group', 'aria-label': 'Imagem original com os valores lidos' });
  let view = [cx, cy, cw, ch], panning = () => true;
  const at = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());

  function repaint() {
    if (!svg.isConnected) return;
    const r = svg.getBoundingClientRect(), unit = 1 / Math.min(r.width / view[2], r.height / view[3]) || 1;
    svg.setAttribute('viewBox', view.join(' '));
    svg.replaceChildren(
      s('clipPath', { id: 'clip' }, s('rect', { x: cx, y: cy, width: cw, height: ch })),
      s('image', { href: image.src, width: image.width, height: image.height, 'clip-path': 'url(#clip)' }));
    paint(svg, unit);
  }
  function zoom(f, p) {
    const [x, y, w, h] = view;
    if (!f) view = [cx, cy, cw, ch];
    else {
      const nw = clamp(w * f, cw / 8, cw), k = nw / w, q = p || { x: x + w / 2, y: y + h / 2 };
      view = nw === cw ? [cx, cy, cw, ch] : [q.x - (q.x - x) * k, q.y - (q.y - y) * k, nw, h * k];
    }
    repaint();
  }
  svg.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY > 0 ? 1.15 : 0.87, at(e)); }, { passive: false });
  svg.addEventListener('pointerdown', e => {
    if (e.button || !panning(e) || view[2] >= cw) return;
    let last = [e.clientX, e.clientY];
    drag(v => {
      const k = view[2] / svg.clientWidth;
      view = [view[0] - (v.clientX - last[0]) * k, view[1] - (v.clientY - last[1]) * k, view[2], view[3]];
      last = [v.clientX, v.clientY];
      repaint();
    });
  });
  const observer = new ResizeObserver(repaint);
  observer.observe(svg);
  return { svg, at, zoom, repaint, box, panWhen: f => { panning = f; }, destroy: () => observer.disconnect() };
}

/* ---------- Labels that never cover each other ---------- */

function tags(svg, unit, limit) {
  const taken = [], list = [];
  const free = q => !taken.some(o => q[0] < o[0] + o[2] && o[0] < q[0] + q[2] && q[1] < o[1] + o[3] && o[1] < q[1] + q[3]);
  return {
    /** `places` are functions from the size of the label to its corner, in order of preference. */
    add(text, cls, places, force) {
      const w = (text.length * 7.2 + 8) * unit, t = 15 * unit;
      const spots = places.map(f => f(w, t)).map(([x, y]) => [Math.min(limit - w - 2 * unit, x), y, w, t]);
      const spot = spots.find(free) || (force && spots[0]);
      if (!spot) return;
      taken.push(spot);
      list.push([text, spot, cls]);
    },
    draw() {
      for (const [text, [x, y, w, t], cls] of list.reverse()) {
        svg.append(s('g', { class: `tag${cls}` }, s('rect', { x, y, width: w, height: t, rx: 2 * unit, 'stroke-width': unit }),
          s('text', { x: x + 4 * unit, y: y + 11.3 * unit, 'font-size': 11 * unit }, text)));
      }
    },
  };
}
const classOf = cell => (cell.doubts.length ? ' doubt' : '') + (cell.edited ? ' edited' : '');

/** Where a bar or cell is. An edited bar ends at its new value, so that a typing mistake shows. */
function boxOf(chart, cell, stacked) {
  if (!cell.box) return null;
  const axis = chart.y_axis, b = [...cell.box];
  if (chart.kind !== 'bars' || !cell.edited || cell.v == null || stacked || !usableAxis(axis) || (axis.log && cell.v <= 0)) return b;
  const zero = axis.log ? null : toPixel(axis, 0), end = toPixel(axis, cell.v), [i, j] = chart.horizontal ? [0, 2] : [1, 3];
  const foot = zero ?? (chart.horizontal ? b[i] : b[j]);
  b[i] = Math.min(foot, end);
  b[j] = Math.max(foot, end);
  return b;
}

/* ---------- Bars and matrices ---------- */

export function paintBoxes(sheet, svg, unit, { view, chart, stacked, on, dec, select }) {
  const printed = view.values.flat().some(c => c.source === 'printed'), quiet = chart.kind === 'matrix' || printed;
  const all = view.values.flatMap((row, r) => row.map((cell, c) => ({ r, c, cell, box: boxOf(chart, cell, stacked), on: on?.[0] === r && on[1] === c }))).filter(q => q.box);
  const rank = q => (q.on ? 0 : q.cell.doubts.length ? 1 : 2), labels = tags(svg, unit, sheet.box[2]);
  for (const { r, c, cell, box, on: chosen } of all.sort((a, b) => rank(a) - rank(b))) {
    const [x0, y0, x1, y1] = box, cls = classOf(cell) + (chosen ? ' on' : '');
    const pad = chart.kind === 'bars' && Math.min(x1 - x0, y1 - y0) < 6 * unit ? 3 * unit : 0;
    const px = chart.horizontal ? pad : 0, py = chart.horizontal ? 0 : pad;
    const rect = s('rect', { class: `box${cls}`, 'data-cell': `${r}-${c}`, x: x0 - px, y: y0 - py, width: x1 - x0 + 2 * px, height: y1 - y0 + 2 * py },
      s('title', {}, `${labelText(view, r, c)}: ${formatValue(view, cell, dec)}`));
    rect.addEventListener('click', () => select(r, c, true));
    svg.append(rect);
    if (quiet && !cls) continue; // the number is already written in the image
    const text = cell.v == null ? 'vazio' : numberText(view, cell, dec), above = printed && !chart.horizontal ? 30 * unit : 2 * unit;
    labels.add(text, cls, [(w, t) => (chart.horizontal ? [x1 + 4 * unit, (y0 + y1 - t) / 2] : [(x0 + x1 - w) / 2, y0 - t - above])], chosen);
  }
  labels.draw();
}

/* ---------- Lines ---------- */

const path = points => points.map((p, i) => (p ? `${i && points[i - 1] ? 'L' : 'M'}${p}` : '')).join('');

/** The chosen curve gets the reading on top, in thin black: if it leaves the original line, the reading is wrong. */
export function paintCurves(sheet, svg, unit, { view, chart, on, dec, select, shown, spans }) {
  const place = (r, c) => {
    const cell = view.values[r][c];
    return cell.v == null ? null : [toPixel(chart.x_axis, view.x[r][c]), toPixel(chart.y_axis, cell.v)];
  };
  const home = (r, c) => place(r, c) || (view.values[r][c].box ? middle(view.values[r][c].box) : null);
  const curve = r => view.values[r].map((_, c) => place(r, c));
  const add = (...els) => svg.append(...els), on2 = on && home(...on);

  for (const [r, a, b] of spans) {
    const d = path(curve(r).slice(a, b + 1));
    add(s('path', { class: 'span edge', d }), s('path', { class: 'span', d }));
  }
  if (on) add(s('path', { class: 'readline', d: path(curve(on[0])) }), s('path', { class: 'readline core', d: path(curve(on[0])) }));
  const ring = (p, cls) => add(s('circle', { class: `ring ${cls}`, cx: p[0], cy: p[1], r: (cls === 'on' ? 9 : 7) * unit }));
  view.values.forEach((row, r) => {
    if (!view.markers[r]) {
      const hit = s('path', { class: 'hit', d: path(curve(r)), 'stroke-width': 14 * unit }, s('title', {}, view.rows[r]));
      hit.addEventListener('click', e => {
        const x = sheet.at(e).x, seen = row.map((_, c) => c).filter(c => home(r, c));
        select(r, seen.reduce((b, c) => (Math.abs(home(r, c)[0] - x) < Math.abs(home(r, b)[0] - x) ? c : b), seen[0]), true);
      });
      add(hit);
      return;
    }
    row.forEach((cell, c) => {
      const p = home(r, c);
      if (!p) return;
      if (cell.doubts.length) ring(p, '');
      if (cell.edited) ring(p, 'edited');
      const hit = s('circle', { class: 'hit', 'data-cell': `${r}-${c}`, cx: p[0], cy: p[1], r: 8 * unit }, s('title', {}, `${labelText(view, r, c)}: ${formatValue(view, cell, dec)}`));
      hit.addEventListener('click', () => { // points in the same place: each click goes to the next curve
        const same = view.values.flatMap((q, i) => (view.markers[i] ? q.map((_, j) => [i, j]) : [])).filter(q => { const o = home(...q); return o && Math.hypot(o[0] - p[0], o[1] - p[1]) < 5 * unit; });
        const now = on ? same.findIndex(q => q[0] === on[0] && q[1] === on[1]) : -1;
        select(...same[(now + 1) % same.length], true);
      });
      add(hit);
    });
  });
  if (on2) ring(on2, 'on');

  const labels = tags(svg, unit, sheet.box[2]), told = new Set(), want = on ? [[...on, true]] : [];
  view.values.forEach((row, r) => { if (view.markers[r]) row.forEach((cell, c) => cell.doubts.length && want.push([r, c])); });
  if (on) shown(on[0]).forEach(c => want.push([on[0], c]));
  for (const [r, c, chosen] of want) {
    const cell = view.values[r][c], p = home(r, c), text = cell.v == null ? 'vazio' : numberText(view, cell, dec), id = p && [...p.map(Math.round), text].join();
    if (!p || told.has(id)) continue; // same place and same number: one label is enough
    told.add(id);
    labels.add(text, classOf(cell) + (chosen ? ' on' : ''), [(w, t) => [p[0] - w / 2, p[1] - t - 11 * unit], w => [p[0] - w / 2, p[1] + 11 * unit]], chosen);
  }
  labels.draw();
}

/* ---------- Rulers and grid, moved by hand ---------- */

/** `rulers` are {p, v, across, name, unit}: `across` means a vertical line that marks an x. `move` may refuse. */
export function paintRulers(sheet, svg, unit, rulers, move) {
  const [cx, cy, x1, y1] = sheet.box;
  rulers.forEach((q, n) => {
    const text = q.v == null ? '?' : formatX(q.v, Math.abs(q.v) || 1) + (q.unit || ''), w = Math.max(40, text.length * 8 + 14) * unit;
    const x = q.across ? q.p : x1 + 8 * unit + w / 2, y = q.across ? cy - 16 * unit : q.p;
    const line = cls => s('line', q.across ? { class: cls, x1: q.p, x2: q.p, y1: cy - 8 * unit, y2: y1 } : { class: cls, y1: q.p, y2: q.p, x1: cx, x2: x1 + 8 * unit });
    const g = s('g', { class: `ruler${q.across ? '' : ' v'}`, tabindex: 0, role: 'slider', 'aria-label': `${q.name}, em ${text}`, 'aria-valuenow': Math.round(q.p), 'data-ruler': n },
      line('grab'), line(''), s('rect', { x: x - w / 2, y: y - 10 * unit, width: w, height: 20 * unit, rx: 3 * unit, 'stroke-width': unit }), s('text', { x, y: y + 4 * unit, 'font-size': 11 * unit }, text));
    const to = p => move(n, q.across ? clamp(p, cx, x1) : clamp(p, cy, y1));
    g.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      const start = sheet.at(e), from = q.p;
      drag(v => { const now = sheet.at(v); to(from + (q.across ? now.x - start.x : now.y - start.y)); });
    });
    g.addEventListener('click', e => e.stopPropagation());
    g.addEventListener('keydown', e => {
      const d = { ArrowLeft: -1, ArrowUp: -1, ArrowRight: 1, ArrowDown: 1 }[e.key];
      if (!d) return;
      e.preventDefault(); e.stopPropagation();
      to(q.p + d * (e.shiftKey ? 5 : 0.5));
      svg.querySelector(`[data-ruler="${n}"]`)?.focus();
    });
    svg.append(g);
  });
}

export function paintGrid(sheet, svg, unit, grid, changed) {
  const { x0, y0, x1, y1, rows, cols } = grid, line = (a, b, c, d) => svg.append(s('line', { class: 'gridline', x1: a, y1: b, x2: c, y2: d }));
  for (let i = 0; i <= cols; i++) line(x0 + (x1 - x0) * i / cols, y0, x0 + (x1 - x0) * i / cols, y1);
  for (let i = 0; i <= rows; i++) line(x0, y0 + (y1 - y0) * i / rows, x1, y0 + (y1 - y0) * i / rows);
  for (const [a, b] of [['x0', 'y0'], ['x1', 'y0'], ['x0', 'y1'], ['x1', 'y1']]) {
    const corner = s('rect', { class: 'corner', 'data-corner': `${a}${b}`, x: grid[a] - 7 * unit, y: grid[b] - 7 * unit, width: 14 * unit, height: 14 * unit });
    corner.addEventListener('pointerdown', e => {
      e.preventDefault(); e.stopPropagation();
      drag(v => {
        const p = sheet.at(v), box = sheet.box;
        grid[a] = clamp(p.x, box[0], box[2]);
        grid[b] = clamp(p.y, box[1], box[3]);
        changed();
      });
    });
    svg.append(corner);
  }
}
