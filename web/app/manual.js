/* Marking a chart by hand: two points of each axis and one click per value, or the frame of a matrix. */

import { h, plural, s } from '../viewer/dom.js';
import { formatX, parseNumber } from '../viewer/format.js';
import { icon } from '../viewer/icons.js';
import { axisRows } from './check.js';
import { toValue, usableAxis } from './edit.js';
import { paintGrid, paintRulers } from './sheet.js';

const COLORS = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd', '#8c564b', '#e377c2', '#7f7f7f', '#bcbd22', '#17becf', '#393b79', '#637939'];
const ZOOM = 5;
const KINDS = [['bars', 'Barras'], ['matrix', 'Matriz'], ['lines', 'Linhas']];
const button = (props, ...children) => h('button', { type: 'button', class: 'btn', ...props }, ...children);
const split = text => text.split('\n').map(t => t.trim()).filter(Boolean);
const short = v => formatX(v, Math.abs(v) || 1);

/** `chart` is the reading so far, if any: its names, axis and colors are a good start. */
export function mountManual({ panel, sheet, box, image, chart, kind, done, rerender }) {
  const [x0, y0, x1, y1] = box, w = x1 - x0, t = y1 - y0;
  const from = (axis, lo, hi) => (axis && usableAxis(axis)
    ? { anchors: axis.anchors.map(a => [...a]), log: axis.log, suffix: axis.suffix || '' }
    : { anchors: [[lo, null], [hi, null]], log: false, suffix: axis?.suffix || '' });
  const same = chart?.kind === kind ? chart : null, first = same?.values?.[0]?.[0]?.box, last = same?.values?.at(-1)?.at(-1)?.box;
  const st = {
    kind,
    across: !!same?.horizontal,
    x: from(same?.x_axis, x0 + 0.15 * w, x0 + 0.85 * w),
    y: from(same?.y_axis, ...(same?.horizontal ? [x0 + 0.15 * w, x0 + 0.85 * w] : [y0 + 0.85 * t, y0 + 0.15 * t])),
    rows: same?.kind === 'bars' ? same.rows : ['1', '2', '3'],
    cols: same?.kind === 'bars' ? same.cols.map((c, i) => c || `série ${i + 1}`) : ['valor'],
    tops: [],
    grid: { x0: first?.[0] ?? x0 + 0.15 * w, y0: first?.[1] ?? y0 + 0.15 * t, x1: last?.[2] ?? x0 + 0.8 * w, y1: last?.[3] ?? y0 + 0.85 * t, rows: same?.rows?.length || 5, cols: same?.cols?.length || 5, lo: '', hi: '', lighter: 'low' },
    curves: (same?.kind === 'lines' ? same.curves.map(c => ({ name: c.name, color: c.color, points: [] })) : [{ name: 'curva 1', color: COLORS[0], points: [] }]),
    curve: 0, error: '', busy: false,
  };
  const axisOf = (id, name) => ({ id, name, get anchors() { return st[id].anchors; }, get log() { return st[id].log; } }); // live: the fields outlive a change
  const axes = () => (st.kind === 'lines' ? [axisOf('x', 'Eixo x'), axisOf('y', 'Eixo y')] : [axisOf('y', 'Eixo')]);
  const ready = () => axes().every(usableAxis), total = () => st.rows.length * st.cols.length;
  const complete = () => (st.kind === 'matrix' ? true : ready() && (st.kind === 'bars' ? total() > 0 && st.tops.length === total() : st.curves.some(c => c.points.length > 1)));
  const valueOf = p => (usableAxis(st.y) ? short(toValue(st.y, st.kind === 'bars' && st.across ? p[0] : p[1])) + st.y.suffix : '?');
  let loupe = null;

  /* ---------- Panel ---------- */
  function setAxis(axis, change) {
    const next = { ...st[axis.id], ...change };
    if (change.anchors) next.anchors = change.anchors.map(([p, v]) => [p, Number.isFinite(v) ? v : null]);
    st[axis.id] = next;
    refresh();
    return next.anchors.some(a => a[1] == null) || usableAxis(next); // two lines still to fill in are not a mistake yet
  }
  const section = (n, title, ok, ...body) => h('section', {}, h('h2', {}, ok && icon('check'), `${n}. ${title}`), body);
  const area = (label, id, list, key) => h('label', {}, label, h('textarea', { class: 'field', id, rows: Math.min(5, Math.max(2, list.length)), spellcheck: 'false', oninput: e => { st[key] = split(e.target.value); st.tops.length = Math.min(st.tops.length, total()); refresh(); } }, list.join('\n')));

  function axisSection() {
    const lines = st.kind === 'lines';
    return section(1, lines ? 'Dois pontos de cada eixo' : 'Dois pontos do eixo', false,
      h('p', { class: 'muted' }, lines ? 'Arraste as linhas até dois números de cada eixo.' : 'Arraste as linhas até dois números do eixo.'),
      st.kind === 'bars' && h('label', { class: 'line-label' }, 'Barras', h('select', {
        class: 'field', id: 'across', onchange: e => {
          st.across = e.target.selectedIndex === 1;
          st.y.anchors = st.y.anchors.map(([, v], i) => [st.across ? x0 + (i ? 0.85 : 0.15) * w : y0 + (i ? 0.15 : 0.85) * t, v]);
          st.tops = [];
          rerender();
        },
      }, h('option', { selected: !st.across }, 'Verticais'), h('option', { selected: st.across }, 'Horizontais'))),
      axisRows(axes(), setAxis),
      h('label', { class: 'line-label' }, 'Unidade', h('input', { class: 'field', id: 'suffix', value: st.y.suffix, placeholder: 'opcional, por exemplo %', oninput: e => { st.y.suffix = e.target.value.trim(); refresh(); } })));
  }
  function barSections() {
    return [axisSection(),
      section(2, 'Nomes', false, h('p', { class: 'muted' }, 'Escreva um nome por linha.'), h('div', { class: 'pair' }, area('Categorias', 'rowNames', st.rows, 'rows'), area('Séries', 'colNames', st.cols, 'cols'))),
      h('section', { id: 'clicks' })];
  }
  function lineSections() {
    return [axisSection(), h('section', { id: 'clicks' })];
  }
  function matrixSections() {
    const count = (label, key) => h('label', {}, label, h('input', { class: 'field', type: 'number', min: 1, max: 50, id: `grid-${key}`, value: st.grid[key], oninput: e => { st.grid[key] = Math.max(1, Math.min(50, parseInt(e.target.value, 10) || 1)); sheet.repaint(); } }));
    const limit = (label, key) => h('label', {}, label, h('input', { class: 'field', inputmode: 'decimal', id: `grid-${key}`, value: st.grid[key], oninput: e => { st.grid[key] = e.target.value; e.target.setAttribute('aria-invalid', String(!!e.target.value.trim() && Number.isNaN(parseNumber(e.target.value)))); } }));
    return [section(1, 'Enquadre a matriz', false, h('p', { class: 'muted' }, 'Arraste os quatro cantos até a borda das células.')),
      section(2, 'Informe o tamanho', false, h('p', { class: 'muted' }, 'As linhas laranja precisam cair entre as células.'), h('div', { class: 'pair' }, count('Linhas', 'rows'), count('Colunas', 'cols'))),
      section(3, 'Informe a escala de cores', false, h('p', { class: 'muted' }, 'Escreva o valor em cada ponta da barra de cores. A ponta pode passar do último número escrito. Se as células têm números, deixe vazio.'), h('div', { class: 'pair' }, limit('Ponta de baixo', 'lo'), limit('Ponta de cima', 'hi'),
        h('label', { style: { gridColumn: '1 / -1' } }, 'Sem barra de cores, a célula mais clara é', h('select', { class: 'field', id: 'grid-lighter', onchange: e => { st.grid.lighter = ['low', 'high'][e.target.selectedIndex]; } }, h('option', { selected: st.grid.lighter === 'low' }, 'O menor valor'), h('option', { selected: st.grid.lighter === 'high' }, 'O maior valor')))))];
  }
  function clicksOfBars() {
    const n = st.tops.length, all = total(), name = i => `${st.rows[Math.floor(i / st.cols.length)]}, ${st.cols[i % st.cols.length]}`;
    return [h('h2', {}, n >= all && all > 0 && icon('check'), `3. ${st.across ? 'Ponta' : 'Topo'} de cada barra`),
      h('p', { class: 'muted' }, !all ? 'Escreva os nomes acima.' : n >= all ? 'Todas as barras foram marcadas.' : [`Agora clique ${st.across ? 'na ponta' : 'no topo'} de: `, h('b', { class: 'strong' }, name(n))]),
      h('ol', { class: 'marks' }, st.tops.map((p, i) => h('li', {}, h('span', {}, name(i)), h('span', { class: 'by-hand' }, valueOf(p)))))];
  }
  function clicksOfLines() {
    const now = st.curves[st.curve];
    return [h('h2', {}, '2. Pontos de cada curva'),
      h('p', { class: 'muted' }, 'Clique nos pontos de ', h('b', { class: 'strong curve-now' }, now.name || 'curva sem nome'), ', em qualquer ordem. O programa liga os pontos pelo x.'),
      h('ul', { class: 'curves' }, st.curves.map((c, i) => h('li', {}, h('button', { type: 'button', 'aria-pressed': String(i === st.curve), onclick: () => { st.curve = i; refresh(); } },
        h('i', { class: 'swatch', style: { background: c.color } }), h('span', { class: i === st.curve ? 'curve-now' : null }, c.name || 'curva sem nome'), h('span', {}, `${c.points.length} ${plural(c.points.length, 'ponto', 'pontos')}`))))),
      h('label', { class: 'line-label' }, 'Nome', h('input', { class: 'field', id: 'curveName', value: now.name, oninput: e => { now.name = e.target.value; panel.querySelectorAll('.curve-now').forEach(el => { el.textContent = now.name || 'curva sem nome'; }); } })),
      button({ id: 'addCurve', disabled: st.curves.length >= 12, onclick: () => { const n = st.curves.length; st.curves.push({ name: `curva ${n + 1}`, color: COLORS[n], points: [] }); st.curve = n; refresh(); } }, icon('plus'), 'Adicionar curva'),
      h('ol', { class: 'marks' }, [...now.points].sort((a, b) => a[0] - b[0]).map(p => h('li', {}, h('span', {}, usableAxis(st.x) ? short(toValue(st.x, p[0])) : '?'), h('span', { class: 'by-hand' }, valueOf(p)))))];
  }

  function render() {
    const type = h('div', { class: 'head' }, h('label', { for: 'markKind' }, 'Tipo'), h('select', { class: 'field', id: 'markKind', onchange: e => { [st.kind] = KINDS[e.target.selectedIndex]; st.error = ''; rerender(); } }, KINDS.map(([k, name]) => h('option', { selected: k === st.kind }, name))));
    const body = { bars: barSections, matrix: matrixSections, lines: lineSections }[st.kind]();
    loupe = st.kind === 'matrix' ? null : h('div', { class: 'loupe', id: 'loupe', 'aria-hidden': 'true' });
    panel.replaceChildren(...[type, h('div', { class: 'manual-steps' }, body), loupe, h('p', { class: 'field-error mark-error', role: 'alert', hidden: true }), h('div', { class: 'foot' })].filter(Boolean));
    magnify((x0 + x1) / 2, (y0 + y1) / 2);
    refresh();
  }
  /** What changes with each click or number, leaving the fields alone. */
  function refresh() {
    const clicks = panel.querySelector('#clicks'), foot = panel.querySelector('.foot'), error = panel.querySelector('.mark-error');
    clicks?.replaceChildren(...(st.kind === 'bars' ? clicksOfBars() : clicksOfLines()).filter(Boolean));
    error.hidden = !st.error;
    error.replaceChildren(icon('triangle-alert'), h('span', {}, st.error));
    const list = st.kind === 'bars' ? st.tops : st.curves[st.curve].points;
    foot.replaceChildren(...[
      st.kind !== 'matrix' && button({ class: 'btn quiet', id: 'undoMark', disabled: !list.length, onclick: undo }, icon('undo-2'), 'Desfazer'),
      st.kind === 'bars' && h('span', { class: 'muted count-marks' }, `${st.tops.length} de ${total()}`),
      button({ class: 'btn primary', id: 'finish', disabled: !complete() || st.busy, onclick: finish }, st.kind === 'matrix' ? 'Ler a matriz' : 'Concluir'),
    ].filter(Boolean));
    sheet.repaint();
  }
  function undo() {
    (st.kind === 'bars' ? st.tops : st.curves[st.curve].points).pop();
    refresh();
  }

  /* ---------- Image ---------- */
  function magnify(x, y) {
    if (!loupe) return;
    Object.assign(loupe.style, { backgroundImage: `url("${image.src}")`, backgroundSize: `${image.width * ZOOM}px ${image.height * ZOOM}px`, backgroundPosition: `${loupe.clientWidth / 2 - x * ZOOM}px ${loupe.clientHeight / 2 - y * ZOOM}px` });
  }
  const live = f => e => { if (panel.contains(panel.querySelector('.foot')) && panel.querySelector('#markKind')) f(e, sheet.at(e)); };
  sheet.svg.onpointermove = live((_, p) => magnify(p.x, p.y));
  sheet.svg.onclick = live((e, p) => {
    if (st.kind === 'matrix' || p.x < x0 || p.x > x1 || p.y < y0 || p.y > y1) return;
    if (st.kind === 'bars') { if (st.tops.length < total()) st.tops.push([p.x, p.y]); } else st.curves[st.curve].points.push([p.x, p.y]);
    st.error = '';
    refresh();
  });
  function paint(svg, unit) {
    if (st.kind === 'matrix') { paintGrid(sheet, svg, unit, st.grid, sheet.repaint); return; }
    const list = axes().flatMap(q => q.anchors.map(([p, v], i) => ({ p, v, i, id: q.id, name: `Linha ${i + 1}, ${q.name.toLowerCase()}`, across: q.id === 'x' || (st.kind === 'bars' && st.across), unit: q.id === 'y' ? st.y.suffix : '' })));
    paintRulers(sheet, svg, unit, list, (n, p) => { const q = list[n]; st[q.id].anchors[q.i][0] = p; refresh(); });
    if (st.kind === 'bars') {
      for (const [x, y] of st.tops) {
        svg.append(s('g', { class: 'mark', transform: `translate(${x} ${y})` }, s('path', { d: st.across ? `M0 ${-12 * unit}V${12 * unit}` : `M${-19 * unit} 0H${19 * unit}` }), s('circle', { r: 4 * unit })));
      }
      return;
    }
    st.curves.forEach((c, i) => {
      const points = [...c.points].sort((a, b) => a[0] - b[0]), d = points.map((p, n) => `${n ? 'L' : 'M'}${p}`).join('');
      if (i === st.curve) svg.append(s('path', { class: 'readline', d }), s('path', { class: 'readline core', d }));
      for (const p of points) svg.append(s('g', { class: 'mark', transform: `translate(${p})` }, s('circle', { r: (i === st.curve ? 4.5 : 3) * unit })));
    });
  }

  /* ---------- Result ---------- */
  function marks() {
    const title = chart?.title || '', axis = q => ({ points: q.anchors, log: q.log, suffix: q.suffix });
    if (st.kind === 'bars') return { kind: 'bars', title, axis: axis(st.y), horizontal: st.across, rows: st.rows, cols: st.cols, colors: same?.colors.length === st.cols.length ? same.colors : st.cols.map((_, i) => COLORS[i % COLORS.length]), tops: st.tops };
    if (st.kind === 'lines') return { kind: 'lines', title, x_axis: axis(st.x), y_axis: axis(st.y), curves: st.curves.filter(c => c.points.length) };
    const g = st.grid, limits = [g.lo, g.hi].map(v => parseNumber(v));
    return { kind: 'matrix', title, grid: [g.x0, g.y0, g.x1, g.y1], rows: g.rows, cols: g.cols, limits: limits.every(Number.isFinite) && limits[0] !== limits[1] ? limits : null, lighter: g.lighter };
  }
  async function finish() {
    st.busy = true;
    refresh();
    await done(marks());
    st.busy = false;
    if (panel.isConnected && panel.querySelector('.mark-error')) refresh();
  }

  return {
    render, paint,
    clicks: () => st.kind !== 'matrix',
    started: () => st.tops.length > 0 || st.curves.some(c => c.points.length),
    error(text) { st.error = text; refresh(); },
  };
}
