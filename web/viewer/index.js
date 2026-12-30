/* The 3D viewer: the same code runs in the program and in the exported file. */

import { TOO_DARK, colorProblems, contrast, hasChartColors, painter, rgb } from './colors.js';
import { cropSvg, h, plural, s, typing } from './dom.js';
import { decimals, doubtList, doubtText, formatValue, formatX, labelText, sourceText, stretch, tickText } from './format.js';
import { icon, installIcons } from './icons.js';
import { isSeen, isShown, makeLayout, toView } from './layout.js';
import { composePng } from './png.js';
import { createScene } from './scene.js';

const NOTHING_HIDDEN = () => ({ rows: [], cols: [], cells: [], solo: null });
const STALE = 'Este valor mudou depois do desenho. O traço pode estar fora do lugar.';

const button = (props, ...children) => h('button', { type: 'button', class: 'btn', ...props }, ...children);
const wide = t => h('span', { class: 'txt' }, t);

/**
 * Show a chart in `root`.
 * data: {chart, hidden, strokes, stale_strokes, camera, shape, order, box, original, caption}
 * opts: {readOnly, onChange(work), onCheck(), onExport(), onCrop()}
 */
export async function mountViewer(root, data, opts = {}) {
  installIcons();
  const { readOnly = false } = opts, view = toView(data.chart), layout = makeLayout(view, data.order);
  const lines = view.kind === 'lines', matrix = view.kind === 'matrix';
  const dec = decimals(view, layout.range), doubts = doubtList(view), show = (r, c) => formatValue(view, view.values[r][c], dec);
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const st = {
    hidden: { ...NOTHING_HIDDEN(), ...structuredClone(data.hidden || {}) },
    strokes: structuredClone(data.strokes || {}),
    stale: !!data.stale_strokes,
    shape: data.shape || 'surface',
    colors: hasChartColors(view) ? data.colors || 'chart' : 'value',
    colorsSeen: !!data.colors_seen,
    axis: 'r', draw: false, original: false, pick: null,
  };
  const strokeKey = () => (matrix ? st.shape : lines ? 'lines' : 'bars');
  const strokes = () => (st.strokes[strokeKey()] ??= []);
  const names = axis => (axis === 'r' ? view.rows : view.cols);
  const noun = lines ? 'curva' : matrix ? 'bloco' : 'barra';

  /* ---------- Page ---------- */
  const $ = {};
  const seg = (label, ...buttons) => h('div', { class: 'seg', role: 'group', 'aria-label': label }, buttons);
  $.surface = button({ title: 'Superfície (V)', onclick: () => act.shape('surface') }, icon('spline'), wide('Superfície'));
  $.blocks = button({ title: 'Blocos (V)', onclick: () => act.shape('blocks') }, icon('box'), wide('Blocos'));
  $.turn = button({ id: 'modeTurn', title: 'Girar (D alterna)', onclick: () => act.draw(false) }, icon('rotate-3d'), wide('Girar'));
  $.pencil = button({ id: 'modeDraw', class: 'btn hand', title: 'Desenhar (D)', onclick: () => act.draw(true) }, icon('pencil'), wide('Desenhar'));
  $.originalBtn = button({ id: 'origBtn', title: 'Ver original (O)', onclick: () => act.original() }, icon('image'), wide('Original'));
  $.colors = button({ id: 'colorsBtn', disabled: !hasChartColors(view), title: hasChartColors(view) ? 'Cores do gráfico original ou por valor (P)' : 'Restaure a leitura para pegar as cores do gráfico', onclick: () => act.colors() }, icon('palette'), wide('Cores do gráfico'));
  $.undo = button({ id: 'undo', class: 'btn quiet', onclick: () => act.undo() }, icon('undo-2'), 'Desfazer');
  $.clear = button({ id: 'clear', class: 'btn quiet', onclick: () => act.clear() }, icon('trash-2'), 'Limpar');
  $.drawbar = h('div', { class: 'drawbar', id: 'drawbar', hidden: true }, h('i', { class: 'ink' }), h('span', {}, 'Arraste sobre o gráfico. Segure Espaço para girar.'), $.undo, $.clear);
  $.stale = h('div', { class: 'stale', role: 'status', hidden: true }, icon('triangle-alert'), h('span', {}, STALE),
    button({ class: 'btn quiet square', 'aria-label': 'Fechar aviso', onclick: () => { st.stale = false; paint(); save(); } }, icon('x')));
  const trouble = colorProblems(view);
  $.trouble = h('div', { class: 'stale', id: 'colorWarning', role: 'status', hidden: true }, icon('triangle-alert'), h('span', {}, trouble.join(' ')),
    button({ class: 'btn', id: 'useValueColors', onclick: () => act.colors('value') }, 'Usar cores por valor'),
    button({ class: 'btn quiet square', 'aria-label': 'Fechar aviso de cores', onclick: () => { st.colorsSeen = true; paint(); save(); } }, icon('x')));
  $.rows = button({ data: { axis: 'r' }, onclick: () => { st.axis = 'r'; paint(); } });
  $.cols = button({ data: { axis: 'c' }, hidden: lines, onclick: () => { st.axis = 'c'; paint(); } });
  $.all = button({ id: 'all', title: 'Mostrar todas (T)', onclick: () => act.all() }, 'Todas');
  $.count = h('p', { class: 'count small muted', id: 'count', 'aria-live': 'polite' });
  $.list = h('ul', { class: 'list', id: 'list' });
  $.pick = h('div', { id: 'pick', 'aria-live': 'polite', hidden: true });
  $.original = h('div', { id: 'orig', role: 'img', 'aria-label': 'Recorte original', hidden: true });
  $.notch = h('i', { class: 'notch', hidden: true });
  const ticks = layout.range.ticks.map(t => h('span', { style: { bottom: `${layout.frac(t) * 100}%` } }, tickText(view, t)));
  const title = view.title || 'Gráfico sem título';
  $.keys = keysDialog(readOnly);
  $.host = h('div', { id: 'gl' });
  const caption = data.caption && !readOnly ? h('button', { type: 'button', id: 'crop3d', onclick: () => opts.onCrop?.() }, data.caption) : null;
  const screen = h('section', { class: 'screen', id: 's3d' },
    h('div', { class: 'topbar' },
      h('div', { class: 'title' }, h('h1', { id: 't3d', title }, title), caption, readOnly && h('span', {}, 'Feito com chart-to-3d')),
      matrix && seg('Forma', $.surface, $.blocks),
      !readOnly && seg('Modo do mouse', $.turn, $.pencil),
      $.colors,
      data.original && $.originalBtn,
      button({ id: 'center', title: 'Centralizar (C)', onclick: () => scene.fit() }, icon('locate-fixed'), wide('Centralizar')),
      opts.onCheck && button({ id: 'toCheck', title: 'Conferir valores', onclick: () => opts.onCheck() }, icon('list'), wide('Valores')),
      opts.onExport && button({ id: 'exportBtn', class: 'btn primary', title: 'Exportar (E)', onclick: () => opts.onExport() }, icon('download'), 'Exportar'),
      button({ id: 'keysBtn', class: 'btn quiet square', 'aria-label': 'Atalhos de teclado', title: 'Atalhos (?)', onclick: () => $.keys.showModal() }, icon('keyboard'))),
    $.drawbar, h('div', { class: 'warnings' }, $.stale, $.trouble),
    h('aside', { class: 'features', 'aria-label': 'Itens do gráfico' },
      h('div', { class: `seg ${lines ? 'single' : ''}`, role: 'group', 'aria-label': 'Lista' }, $.rows, $.cols),
      h('div', { class: 'stepper' },
        button({ id: 'prev', class: 'btn square', 'aria-label': 'Anterior', title: 'Anterior (J)', onclick: () => act.step(-1) }, icon('chevron-left')),
        button({ id: 'next', class: 'btn square', 'aria-label': 'Próxima', title: 'Próxima (K)', onclick: () => act.step(1) }, icon('chevron-right')), $.all),
      $.count, $.list),
    h('div', { class: 'right' }, $.pick, $.original,
      h('div', { class: 'scale', 'aria-hidden': 'true' }, view.log && h('span', { class: 'log' }, 'escala log'), h('div', { class: 'ticks' }, ticks), ($.bar = h('div', { class: 'bar' }, $.notch)))),
    readOnly && h('p', { class: 'viewer-hint' }, 'Arraste para girar, role para aproximar e clique em um valor para ver o número.'));
  root.append($.host, screen, $.keys);

  const area = side => ({
    l: 232 + (side < 0 ? 74 : 34),
    r: st.original ? 380 + (side < 0 ? 52 : 110) : 236 + (side < 0 ? 0 : 16),
    t: st.draw ? 104 : 72,
    b: 26,
  });
  let scene;
  try {
    scene = await createScene($.host, {
      still, area,
      onPick: cell => { st.pick = cell; paintPick(); },
      onStroke: stroke => { strokes().push(stroke); build(); paint(); save(); },
      onCamera: () => save(),
    });
  } catch (error) {
    $.host.remove(); screen.remove(); $.keys.remove();
    throw error;
  }
  const xTexts = lines ? layout.xTicks.map(t => formatX(t, layout.dom[1] - layout.dom[0])) : layout.X;
  scene.load(layout, layout.range.ticks.map(t => tickText(view, t)), xTexts);

  /* ---------- State to page ---------- */
  const seen = (axis, i) => isSeen(st.hidden, axis, i), shown = (r, c) => isShown(view, st.hidden, r, c);
  const order = axis => (lines ? layout.order : names(axis).map((_, i) => i));
  const hiddenCount = () => ['r', 'c'].reduce((n, a) => n + names(a).filter((_, i) => !seen(a, i)).length, 0) + st.hidden.cells.length;

  /** 17 colors for the scale. When the color says which series it is, the scale only shows heights, so it is gray. */
  function scaleStops() {
    if (st.colors === 'chart' && !matrix) return Array(17).fill([0.42, 0.47, 0.52]);
    const color = painter(view, layout, st.colors, scene.ramp);
    return Array.from({ length: 17 }, (_, i) => color(0, 0, i / 16 * layout.H));
  }
  function build() {
    const own = st.colors === 'chart' && !matrix && view.colors.some(c => contrast(rgb(c)) < TOO_DARK);
    scene.build({ paint: painter(view, layout, st.colors, scene.ramp), edge: own ? '#8794a1' : '#000', hidden: st.hidden, shape: st.shape, strokes: strokes(), doubts });
  }
  function row(i) {
    const axis = st.axis, name = names(axis)[i] || (lines ? 'curva sem nome' : 'sem nome'), on = seen(axis, i), solo = st.hidden.solo?.[0] === axis && st.hidden.solo[1] === i;
    const doubted = doubts.some(d => d[axis === 'r' ? 0 : 1] === i);
    return h('li', { class: `row ${on ? '' : 'off'} ${solo ? 'solo' : ''}` },
      h('button', { type: 'button', class: 'label', data: { i }, title: name, 'aria-pressed': String(solo), 'aria-label': `Isolar ${name}`, onclick: () => act.isolate(i) },
        (lines || (!matrix && axis === 'c' && st.colors === 'chart')) && h('i', { class: 'swatch', style: { background: view.colors[i] } }), name),
      doubted && icon('triangle-alert', 'warn'),
      h('button', { type: 'button', class: 'eye', data: { eye: i }, title: on ? 'Ocultar' : 'Mostrar', 'aria-label': `${on ? 'Ocultar' : 'Mostrar'} ${name}`, onclick: () => act.toggle(i) }, icon(on ? 'eye' : 'eye-off')));
  }
  function paint() {
    const list = names(st.axis), visible = list.filter((_, i) => seen(st.axis, i)).length, cells = st.hidden.cells.length;
    const heads = lines ? ['Curvas'] : matrix ? ['Linhas', 'Colunas'] : ['Categorias', 'Séries'];
    $.rows.textContent = `${heads[0]} ${view.rows.length}`;
    if (!lines) $.cols.textContent = `${heads[1]} ${view.cols.length}`;
    const press = (el, on) => el.setAttribute('aria-pressed', String(!!on));
    press($.rows, st.axis === 'r'); press($.cols, st.axis === 'c');
    press($.surface, st.shape === 'surface'); press($.blocks, st.shape === 'blocks');
    press($.turn, !st.draw); press($.pencil, st.draw); press($.originalBtn, st.original); press($.colors, st.colors === 'chart');
    $.trouble.hidden = !trouble.length || st.colors !== 'chart' || st.colorsSeen;
    $.bar.style.background = `linear-gradient(to top, ${scaleStops().map(c => `rgb(${c.map(v => Math.round(v * 255))})`)})`;
    $.drawbar.hidden = !st.draw;
    $.original.hidden = !st.original;
    document.body.classList.toggle('drawing', st.draw);
    $.undo.disabled = $.clear.disabled = !strokes().length;
    $.stale.hidden = !(st.stale && Object.values(st.strokes).some(q => q.length));
    $.count.textContent = `Mostrando ${visible} de ${list.length}` + (cells ? `, ${cells} ${plural(cells, 'valor oculto', 'valores ocultos')}` : '');
    $.all.disabled = !hiddenCount();
    const focus = document.activeElement?.closest?.('#list button'), again = focus && (focus.dataset.i ? `[data-i="${focus.dataset.i}"]` : `[data-eye="${focus.dataset.eye}"]`), scroll = $.list.scrollTop;
    $.list.replaceChildren(...order(st.axis).map(row));
    $.list.scrollTop = scroll;
    if (again) $.list.querySelector(again)?.focus({ preventScroll: true });
    paintPick();
  }
  function paintPick() {
    const p = st.pick && shown(...st.pick) ? st.pick : null;
    $.pick.hidden = $.notch.hidden = !p;
    if (p) {
      const [r, c] = p, why = doubtText(view, r, c), canHide = !matrix || st.shape === 'blocks';
      $.pick.replaceChildren(
        h('div', { class: 'who muted' }, h('span', {}, labelText(view, r, c)), h('button', { type: 'button', 'aria-label': 'Desmarcar', title: 'Desmarcar (Esc)', onclick: () => { st.pick = null; paintPick(); } }, icon('x'))),
        h('p', { class: 'val' }, show(r, c)),
        h('p', { class: 'muted small' }, `Origem: ${sourceText(view, r, c)}`),
        ...(why ? [h('p', { class: 'why' }, icon('triangle-alert'), h('span', {}, why))] : []),
        ...(canHide ? [button({ id: 'hideOne', onclick: () => act.hide() }, icon('eye-off'), `Ocultar ${matrix ? 'este' : 'esta'} ${noun}`)] : []));
      $.notch.style.bottom = `${layout.frac(view.values[r][c].v) * 100}%`;
    }
    if (st.original) $.original.replaceChildren(cropSvg(data.original, data.box, ...(p ? markOn(view.values[p[0]][p[1]].box) : [])));
    scene.caliper(p, p && show(...p), p && lines ? formatX(view.x[p[0]][p[1]], layout.dom[1] - layout.dom[0]) : null);
  }
  function markOn(box) {
    if (!box) return [];
    const [x0, y0, x1, y1] = box, unit = (data.box[2] - data.box[0]) / 364;
    if (lines) return [['#fff', 4.5], ['#000', 2]].map(([stroke, w]) => s('circle', { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, r: 6 * unit, fill: 'none', stroke, 'stroke-width': w * unit }));
    return [['#fff', 4.5], ['#000', 2]].map(([stroke, w]) => s('rect', { x: x0 - unit, y: y0 - unit, width: x1 - x0 + 2 * unit, height: y1 - y0 + 2 * unit, fill: 'none', stroke, 'stroke-width': w * unit }));
  }
  const refresh = () => { build(); paint(); save(); };

  /* ---------- Saving ---------- */
  let timer = 0;
  const work = () => ({
    hidden: structuredClone(st.hidden), strokes: structuredClone(st.strokes), stale_strokes: st.stale, shape: st.shape, colors: st.colors, colors_seen: st.colorsSeen, camera: scene.camera(), order: layout.order || [],
  });
  function flush() {
    if (!timer) return;
    clearTimeout(timer);
    timer = 0;
    opts.onChange?.(work());
  }
  function save() {
    if (readOnly || !opts.onChange || !scene) return;
    clearTimeout(timer);
    timer = setTimeout(flush, 400);
  }

  /* ---------- Actions ---------- */
  const list = axis => (axis === 'r' ? st.hidden.rows : st.hidden.cols);
  const act = {
    step(d) {
      const o = order(st.axis), now = st.hidden.solo?.[0] === st.axis ? o.indexOf(st.hidden.solo[1]) : -1;
      const next = now < 0 ? (d > 0 ? 0 : o.length - 1) : (now + d + o.length) % o.length;
      st.hidden.solo = [st.axis, o[next]];
      refresh();
      $.list.querySelector('.solo')?.scrollIntoView({ block: 'nearest' });
    },
    isolate(i) {
      const same = st.hidden.solo?.[0] === st.axis && st.hidden.solo[1] === i;
      st.hidden.solo = same ? null : [st.axis, i];
      refresh();
    },
    toggle(i) {
      if (st.hidden.solo?.[0] === st.axis) { // leaving isolation: what was not visible becomes hidden
        const only = st.hidden.solo[1];
        list(st.axis).splice(0, Infinity, ...names(st.axis).map((_, j) => j).filter(j => j !== only));
      }
      st.hidden.solo = null;
      const off = list(st.axis), at = off.indexOf(i);
      if (at < 0) off.push(i); else off.splice(at, 1);
      refresh();
    },
    all() { st.hidden = NOTHING_HIDDEN(); refresh(); },
    shape(name) {
      if (!matrix) return;
      st.shape = name || (st.shape === 'surface' ? 'blocks' : 'surface');
      refresh();
    },
    colors(name) {
      if (!hasChartColors(view)) return;
      st.colors = name || (st.colors === 'chart' ? 'value' : 'chart');
      refresh();
    },
    draw(on = !st.draw) {
      if (readOnly) return;
      st.draw = on;
      scene.setDrawing(on);
      paint();
    },
    original() {
      if (!data.original) return;
      st.original = !st.original;
      paint();
      scene.fit();
    },
    hide() {
      if (!st.pick || (matrix && st.shape === 'surface')) return;
      if (lines) {
        if (st.hidden.solo) st.hidden.solo = null;
        if (!st.hidden.rows.includes(st.pick[0])) st.hidden.rows.push(st.pick[0]);
      } else st.hidden.cells.push([...st.pick]);
      st.pick = null;
      refresh();
    },
    undo() { if (strokes().pop()) refresh(); },
    clear() { st.strokes[strokeKey()] = []; refresh(); },
    move(dx, dz) { st.pick = lines ? moveOnCurve(dx, dz) : moveOnGrid(dx, dz); paintPick(); },
  };
  function moveOnGrid(dx, dz) {
    const R = view.rows.length, K = view.cols.length, [dr, dc] = matrix ? [dz, dx] : [dx, dz];
    let [r, c] = st.pick || [0, 0];
    if (!st.pick && shown(r, c)) return [r, c];
    for (let n = 0; n < R * K; n++) {
      r = (r + dr + R) % R; c = (c + dc + K) % K;
      if (shown(r, c)) return [r, c];
      if (st.pick && r === st.pick[0] && c === st.pick[1]) break;
    }
    if (st.pick) return st.pick;
    for (r = 0; r < R; r++) for (c = 0; c < K; c++) if (shown(r, c)) return [r, c];
    return null;
  }
  /** Left and right walk along the curve; up and down go to the next curve at the nearest x. */
  function moveOnCurve(dx, dz) {
    const o = layout.order, points = r => view.values[r].map((_, i) => i).filter(i => shown(r, i));
    if (!st.pick || !shown(...st.pick)) { const r = o.find(q => points(q).length); return r == null ? null : [r, points(r)[0]]; }
    const [r, i] = st.pick;
    if (dx) { const p = points(r), at = p.indexOf(i) + dx; return p[at] == null ? st.pick : [r, p[at]]; }
    const x = view.x[r][i];
    for (let n = 1; n <= o.length; n++) {
      const q = o[(o.indexOf(r) + dz * n + o.length * n) % o.length], p = points(q);
      if (p.length) return [q, p.reduce((b, j) => (Math.abs(view.x[q][j] - x) < Math.abs(view.x[q][b] - x) ? j : b), p[0])];
    }
    return st.pick;
  }

  /* ---------- Keyboard ---------- */
  const KEYS = {
    j: () => act.step(-1), k: () => act.step(1), t: () => act.all(), v: () => act.shape(), d: () => act.draw(), o: () => act.original(), p: () => act.colors(), c: () => scene.fit(), h: () => act.hide(),
    e: () => opts.onExport?.(), '+': () => scene.dolly(0.88), '=': () => scene.dolly(0.88), '-': () => scene.dolly(1.14), '?': () => $.keys.showModal(),
    escape: () => { if (st.draw) act.draw(false); else { st.pick = null; paintPick(); } },
  };
  function onKey(e) {
    if (typing(e)) return;
    const k = e.key.toLowerCase();
    if ((e.ctrlKey || e.metaKey) && k === 'z') { e.preventDefault(); act.undo(); return; }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (k === ' ' && st.draw && !e.target.closest?.('button')) { e.preventDefault(); scene.hold(true); return; }
    if ((e.key === 'Home' || e.key === 'End') && lines) {
      e.preventDefault();
      const r = st.pick?.[0] ?? layout.order[0], p = view.values[r].map((_, i) => i).filter(i => shown(r, i));
      if (p.length) { st.pick = [r, e.key === 'Home' ? p[0] : p.at(-1)]; paintPick(); }
      return;
    }
    const arrow = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (arrow) { e.preventDefault(); if (e.shiftKey) scene.turn(...arrow); else act.move(...arrow); return; }
    KEYS[k]?.();
  }
  const onKeyUp = e => { if (e.key === ' ') scene.hold(false); };
  document.addEventListener('keydown', onKey);
  document.addEventListener('keyup', onKeyUp);

  paint();
  build();
  if (data.camera) scene.setCamera(data.camera); else scene.fit(true);
  scene.rise();

  return {
    setMode(mode) {
      if (mode === 'draw' || mode === 'turn') act.draw(mode === 'draw');
      else act.shape(mode);
    },
    toPNG: () => scene.capture({ l: 92, r: 104, t: 60, b: 26 }, (canvas, ratio) => composePng(canvas, ratio, {
      title, ramp: scaleStops(), log: view.log,
      ticks: layout.range.ticks.map(t => [layout.frac(t), tickText(view, t)]),
      note: [hiddenCount() && `${hiddenCount()} ${plural(hiddenCount(), 'item oculto', 'itens ocultos')}`, doubts.length && `${doubts.length} para conferir`].filter(Boolean).join(', '),
    })),
    work, flush,
    counts: () => ({ hidden: hiddenCount(), doubts: doubts.length, accepted: view.values.flat().filter(c => c.accepted?.length).length, stretches: lines && doubts.some(([r, c]) => stretch(view, r, c)[1] > c) }),
    screenOf: scene.screenOf,
    frames: scene.frames,
    destroy() {
      flush();
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('keyup', onKeyUp);
      document.body.classList.remove('drawing');
      scene.destroy();
      $.host.remove(); screen.remove(); $.keys.remove();
    },
  };
}

/** The list of shortcuts. The exported file has no editing keys, so it does not list them. */
export function keysDialog(readOnly) {
  const all = [
    [['J', 'K'], 'Anterior, próxima'], [['T'], 'Mostrar todas'], [['←', '→', '↑', '↓'], 'Mudar o valor selecionado'], [['Shift + setas'], 'Girar'],
    [['+', '-'], 'Aproximar, afastar'], [['H'], 'Ocultar barra, bloco ou curva'], [['V'], 'Superfície ou blocos'], [['O'], 'Ver original'], [['P'], 'Cores do gráfico ou por valor'], [['C'], 'Centralizar'],
    [['Home', 'End'], 'Primeiro, último ponto da curva'], [['Esc'], 'Fechar ou desmarcar'], [['?'], 'Esta lista'],
  ];
  const app = [
    [['D'], 'Desenhar ou girar'], [['Espaço'], 'Girar durante o desenho'], [['Ctrl', 'Z'], 'Desfazer traço'], [['N'], 'Próxima dúvida'], [['Enter'], 'Confirmar valor'], [['X'], 'Ajustar eixo'],
    [['M'], 'Marcar à mão'], [['PgUp', 'PgDn'], 'Trocar de imagem'], [['G'], 'Recolher imagens'], [['E'], 'Exportar'],
  ];
  return h('dialog', { id: 'keysDlg', 'aria-labelledby': 'keysH' }, h('form', { method: 'dialog' },
    h('header', {}, h('h2', { id: 'keysH' }, 'Atalhos de teclado'), h('button', { class: 'btn quiet square', 'aria-label': 'Fechar' }, icon('x'))),
    h('div', { class: 'body' }, h('dl', { class: 'keys' }, (readOnly ? all : [...all, ...app]).flatMap(([keys, what]) => [h('dt', {}, keys.map(k => h('kbd', {}, k))), h('dd', {}, what)])))));
}
