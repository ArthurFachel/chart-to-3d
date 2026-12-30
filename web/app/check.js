/* Checking and correcting a reading: the image on the left, the values on the right. */

import { h, plural } from '../viewer/dom.js';
import { decimals, doubtList, doubtText, formatValue, formatX, labelText, numberText, parseNumber, sourceText, stretch } from '../viewer/format.js';
import { icon } from '../viewer/icons.js';
import { toView, valueRange } from '../viewer/layout.js';
import { addLine, addPoint, adjustAxis, canAdjust, confirmValue, eraseValue, extremes, hasHandWork, lineRows, removeLine, rename, reviewAccepted, setValue, usableAxis } from './edit.js';
import { mountManual } from './manual.js';
import { createSheet, paintBoxes, paintCurves, paintRulers } from './sheet.js';

const NOTICES = { line_over_bars: 'uma linha sobre as barras', error_bars: 'barras de erro', negative_bars: 'barras negativas', band: 'faixa sombreada', second_axis: 'segundo eixo y' };
const LOG_ERROR = 'Eixo logarítmico não pode ter zero nem número negativo. Troque o número da linha 1.';
const button = (props, ...children) => h('button', { type: 'button', class: 'btn', ...props }, ...children);
const key = (r, c) => `${r}-${c}`;

/** Fields for the two points and the scale of each axis. Shared with marking by hand. */
export function axisRows(axes, changed) {
  const error = h('p', { class: 'field-error', id: 'logError', role: 'alert', hidden: true }, icon('triangle-alert'), h('span', {}, LOG_ERROR));
  const rows = axes.flatMap(axis => [
    h('span', {}, axis.name),
    ...axis.anchors.map((q, i) => h('input', {
      class: 'field', inputmode: 'decimal', value: q[1] == null ? '' : formatX(q[1], Math.abs(q[1]) || 1), 'aria-label': `${axis.name}, linha ${i + 1}`, 'data-axis': `${axis.id}${i}`,
      onfocus: e => e.target.select(),
      oninput: e => {
        const v = parseNumber(e.target.value, true), next = axis.anchors.map((a, j) => (j === i ? [a[0], v] : [...a]));
        const ok = Number.isFinite(v) && changed(axis, { anchors: next }) !== false;
        e.target.setAttribute('aria-invalid', String(!ok));
      },
    })),
    h('select', {
      class: 'field', 'aria-label': `Escala: ${axis.name}`, 'data-log': axis.id,
      onchange: e => {
        const on = e.target.selectedIndex === 1, bad = on && axis.anchors.some(a => a[1] != null && a[1] <= 0);
        error.hidden = !bad;
        if (bad || changed(axis, { log: on }) === false) e.target.selectedIndex = axis.log ? 1 : 0;
      },
    }, h('option', { selected: !axis.log }, 'Linear'), h('option', { selected: axis.log }, 'Logarítmica')),
  ]);
  return [h('div', { class: 'axis-rows' }, rows), error];
}

/**
 * `item` is {image, name, box, crop, work}; `work` is null when the chart could not be read and starts by hand.
 * `on` has save(), view3d(), crop(), reread(kind, stacking), restore(), marked(chart), toast(text), confirm(title, text, action).
 */
export function mountCheck(root, item, on, start = {}) {
  const { work } = item;
  let mode = start.mode || '', chosen = null, naming = null, curve = 0, view, dec, manual = null;
  const lines = () => work.chart.kind === 'lines', matrix = () => work.chart.kind === 'matrix';

  /* ---------- Page ---------- */
  const $ = {};
  $.title = h('input', { class: 'name', id: 'checkTitle', 'aria-label': 'Título do gráfico', placeholder: 'Gráfico sem título', oninput: e => { work.chart.title = e.target.value; changed(); } });
  $.axis = button({ id: 'axisBtn', class: 'btn hand', onclick: () => act.axis() }, icon('move-horizontal'), h('span', { class: 'txt' }, 'Ajustar eixo'));
  $.manual = button({ id: 'manualBtn', class: 'btn hand', title: 'Marcar à mão (M)', onclick: () => act.manual() }, icon('crosshair'), h('span', { class: 'txt' }, 'Marcar à mão'));
  $.restore = button({ id: 'restore', title: 'Restaurar leitura', onclick: () => on.restore() }, icon('rotate-ccw'), h('span', { class: 'txt' }, 'Restaurar leitura'));
  $.go = button({ id: 'go3d', class: 'btn primary', onclick: () => on.view3d() }, 'Ver em 3D');
  $.panel = h('aside', { class: 'panel', id: 'panel', 'aria-label': 'Valores lidos' });
  const sheet = createSheet(item.image, item.box, (svg, unit) => {
    if (mode === 'manual') { manual.paint(svg, unit); return; }
    const shared = { view, chart: work.chart, stacked: work.stacking === 'stacked', on: chosen, dec, select };
    if (lines()) {
      if (usableAxis(work.chart.x_axis) && usableAxis(work.chart.y_axis)) paintCurves(sheet, svg, unit, { ...shared, shown: tableColumns, spans: doubtSpans() });
    } else paintBoxes(sheet, svg, unit, shared);
    if (mode === 'axis') paintRulers(sheet, svg, unit, rulers(), moveRuler);
  });
  const zoom = (f, name, text) => button({ class: `btn quiet${text ? '' : ' square'}`, 'aria-label': name, onclick: () => sheet.zoom(f) }, text || icon(name.startsWith('Dim') ? 'minus' : 'plus'));
  $.sheet = h('div', { class: 'sheet', id: 'sheet' }, sheet.svg, h('div', { class: 'zoom' }, zoom(1.25, 'Diminuir imagem'), zoom(0, 'Ajustar à tela', 'Ajustar à tela'), zoom(0.8, 'Aumentar imagem')));
  const screen = h('section', { class: 'screen solid check', id: 'sCheck' },
    h('div', { class: 'topbar' }, h('div', { class: 'title' }, $.title, h('button', { type: 'button', id: 'checkCrop', onclick: () => on.crop() }, item.crop)), $.axis, $.manual, $.restore, $.go),
    $.sheet, $.panel);
  root.append(screen);
  sheet.panWhen(e => mode !== 'manual' && !e.target.closest('.box, .hit'));

  /* ---------- State ---------- */
  function refreshView() {
    view = toView(work.chart);
    dec = decimals(view, valueRange(view));
  }
  const big = () => view.values.flat().some(c => c.v >= 1000);
  const doubtSpans = () => doubtList(view).map(([r, c]) => [r, ...stretch(view, r, c)]).filter(q => q[2] > q[1]);
  const table = () => lineRows(view, curve);
  const tableColumns = r => { const t = table(); return t.rows.map(q => q.at[t.single ? 0 : r]).filter(c => c != null && (!t.single || r === curve)); };
  const inputOf = (r, c) => $.panel.querySelector(`.cell[data-k="${key(r, c)}"]`);
  const changed = () => { work.touched = true; on.save(); };

  function render() {
    const byHand = mode === 'manual';
    if (work) refreshView();
    screen.classList.toggle('wide', !byHand && matrix());
    screen.classList.toggle('many', !byHand && lines() && view.rows.length > 3 && !table().single);
    $.sheet.classList.toggle('marking', byHand && manual.clicks());
    $.title.value = work?.chart.title || '';
    $.title.disabled = !work || byHand;
    const fixed = !work || byHand || !canAdjust(work.chart);
    $.axis.disabled = fixed;
    $.axis.title = !work || byHand ? 'Ajustar eixo' : matrix() ? 'Matriz não tem eixo de valor' : fixed ? 'Este gráfico não tem eixo: os valores vêm dos números escritos' : 'Ajustar eixo (X)';
    $.axis.setAttribute('aria-pressed', String(mode === 'axis'));
    $.manual.setAttribute('aria-pressed', String(byHand));
    $.manual.disabled = !work; // without a reading, marking is the only way forward
    $.go.disabled = $.restore.disabled = !work || byHand;
    if (byHand) manual.render(); else renderPanel();
    sheet.repaint();
  }

  /* ---------- Panel ---------- */
  function renderPanel() {
    const { chart } = work, found = chart.notices.map(n => NOTICES[n]).filter(Boolean);
    $.doubts = h('div', { id: 'doubtBar' });
    $.inspect = h('div', { class: 'inspect', id: 'inspect', 'aria-live': 'polite' });
    $.panel.replaceChildren(
      h('div', { class: 'head' }, h('label', { for: 'type' }, 'Tipo'), typeSelect()), $.doubts,
      ...found.map(text => h('div', { class: 'notice-row' }, h('div', { class: 'notice doubt' }, icon('triangle-alert'), h('span', {}, `Este gráfico tem ${text}, que o programa ainda não lê. Confira os valores.`)))),
      h('div', { class: 'table-scroll' }, lines() ? linesTable() : gridTable(), adders()),
      h('div', { class: 'legend' }, h('span', {}, h('i', { style: { border: '1.5px dashed var(--doubt)' } }), 'Conferir'), h('span', { class: 'by-hand' }, '12,3 ', h('span', { class: 'muted' }, 'Editado à mão')),
        lines() && view.log && h('span', {}, 'Eixo y log'), view.unit && h('span', {}, `Valores em ${view.unit}`)),
      $.inspect);
    sync();
  }
  function typeSelect() {
    const { chart, stacking } = work, options = stacking ? [['bars', 'overlaid', 'Barras sobrepostas'], ['bars', 'stacked', 'Barras empilhadas']] : [['bars', null, 'Barras']];
    const all = [...options, ['matrix', null, 'Matriz'], ['lines', null, 'Linhas']], now = all.findIndex(o => o[0] === chart.kind && (o[1] || null) === (stacking || null));
    return h('select', {
      class: 'field', id: 'type',
      onchange: async e => {
        const [kind, answer] = all[e.target.selectedIndex];
        e.target.selectedIndex = now;
        if (await losing('Trocar o tipo?', 'O gráfico será lido de novo. As correções feitas à mão e os desenhos serão perdidos.', 'Trocar')) on.reread(kind, answer);
      },
    }, all.map((o, i) => h('option', { selected: i === now }, o[2])));
  }
  const losing = (...question) => (hasHandWork(work) ? on.confirm(...question) : true);

  const nameInput = (axis, i, text, what, color) => h('input', {
    class: 'name', value: text, title: text, placeholder: 'sem nome', 'aria-label': `Nome d${what} ${i + 1}`, 'data-name': `${axis}${i}`, style: color ? { borderBottom: `3px solid ${color}` } : {},
    onfocus: () => { naming = [axis, i]; chosen = null; inspect(); sheet.repaint(); },
    oninput: e => { rename(work, axis, i, e.target.value); e.target.title = e.target.value; refreshView(); changed(); sync(); },
  });
  const cellInput = (r, c) => h('input', {
    class: 'cell', inputmode: 'decimal', placeholder: 'vazio', 'data-k': key(r, c), 'aria-label': labelText(view, r, c) + (view.unit ? `, em ${view.unit}` : ''),
    onfocus: () => { if (chosen?.[0] !== r || chosen[1] !== c) select(r, c); },
    oninput: e => {
      if (!setValue(work, r, c, parseNumber(e.target.value, big()))) { e.target.classList.add('bad'); return; }
      changed(); sync(e.target); sheet.repaint();
    },
    onblur: e => { if (e.target.classList.contains('bad')) sync(); }, // back to the value that is still in use
    onkeydown: e => { if (e.key === 'Enter') { e.preventDefault(); if (!e.target.classList.contains('bad')) act.confirm(); } },
  });
  function gridTable() {
    const { chart } = work, m = matrix(), many = view.cols.length > 9;
    return h('table', { 'aria-label': 'Valores', class: many ? 'wide-table' : null, style: many ? { width: `${128 + view.cols.length * 56}px` } : {} },
      h('colgroup', {}, h('col', { style: { width: `${m ? 128 : view.cols.length > 2 ? 84 : 128}px` } })),
      h('thead', {}, h('tr', {}, h('th', { class: 'xval' }), view.cols.map((n, j) => h('th', { scope: 'col' }, nameInput('c', j, n, m ? 'a coluna' : 'a série', chart.colors[j]))))),
      h('tbody', {}, view.rows.map((n, i) => h('tr', {}, h('th', { scope: 'row', class: 'xval' }, nameInput('r', i, n, m ? 'a linha' : 'a categoria')), view.cols.map((_, j) => h('td', {}, cellInput(i, j)))))));
  }
  function linesTable() {
    const t = table(), list = t.single ? [curve] : view.rows.map((_, r) => r), span = Math.max(...view.x.flat()) - Math.min(...view.x.flat()), many = list.length > 6;
    const pick = t.single && h('div', { class: 'head flush' }, h('label', { for: 'curve' }, 'Curva'),
      h('select', { class: 'field', id: 'curve', onchange: e => { curve = e.target.selectedIndex; chosen = null; render(); } }, view.rows.map((n, r) => h('option', { selected: r === curve }, n || 'curva sem nome'))));
    const stats = t.long && h('tbody', { class: 'stats' }, ['Mínimo', 'Máximo', 'Último'].map((text, n) => h('tr', {}, h('th', { scope: 'row', class: 'xval' }, text),
      list.map(r => h('td', {}, h('button', { type: 'button', class: 'stat', 'data-stat': `${n}-${r}`, onclick: () => { const q = extremes(view.values[r]); if (q) select(r, q[n]); } }))))));
    return [pick, h('table', { 'aria-label': 'Valores', class: many ? 'wide-table' : null, style: many ? { width: `${74 + list.length * 72}px` } : {} },
      h('colgroup', {}, h('col', { style: { width: '74px' } })),
      h('thead', {}, h('tr', {}, h('th', { class: 'xval muted small' }, work.chart.x_axis.label || 'x'), list.map(r => h('th', { scope: 'col' }, nameInput('r', r, view.rows[r], 'a curva', view.colors[r]))))),
      h('tbody', {}, t.rows.map(q => h('tr', {}, h('th', { scope: 'row', class: 'xval' }, formatX(q.x, span)), q.at.map((c, i) => h('td', {}, c == null ? null : cellInput(list[i], c)))))),
      stats)];
  }
  function adders() {
    const grow = (axis, name) => { addLine(work, axis, name); changed(); render(); $.panel.querySelector(`[data-name="${axis}${(axis === 'r' ? view.rows : view.cols).length - 1}"]`)?.select(); };
    const small = (id, text, onclick) => button({ class: 'btn quiet small', id, onclick }, icon('plus'), text);
    if (lines()) return h('div', { class: 'adders' }, small('addPoint', 'Ponto ou curva', () => { chosen = naming = null; mode = 'point'; inspect(); sheet.repaint(); }));
    const [r, c] = matrix() ? ['Linha', 'Coluna'] : ['Categoria', 'Série'];
    return h('div', { class: 'adders' }, small('addRow', r, () => grow('r', `${r} ${view.rows.length + 1}`)), small('addCol', c, () => grow('c', `${c} ${view.cols.length + 1}`)));
  }

  /** Bring every field up to date, except the one being typed in. */
  function sync(typing = null) {
    refreshView();
    for (const input of $.panel.querySelectorAll('.cell')) {
      const cell = view.values[input.dataset.k.split('-')[0]][input.dataset.k.split('-')[1]];
      input.className = 'cell' + (cell.doubts.length ? ' doubt' : '') + (cell.edited ? ' edited' : '');
      if (input !== typing) input.value = cell.v == null ? '' : numberText(view, cell, dec);
    }
    for (const b of $.panel.querySelectorAll('.stat')) {
      const [n, r] = b.dataset.stat.split('-').map(Number), q = extremes(view.values[r]), span = view.x[r].at(-1) - view.x[r][0];
      b.replaceChildren(...(q ? [h('span', { class: 'muted small' }, `em ${formatX(view.x[r][q[n]], span)} `), numberText(view, view.values[r][q[n]], dec)] : ['vazio']));
    }
    const blind = view.values.flat().filter(c => c.accepted?.length).length;
    const n = doubtList(view).length, long = lines() && view.markers.every(m => !m), noun = long ? ['trecho', 'trechos'] : ['valor', 'valores'];
    $.doubts.className = `doubts${n ? '' : ' none'}`;
    $.doubts.replaceChildren(...(n
      ? [icon('triangle-alert'), h('span', {}, `${n} ${noun[n > 1 ? 1 : 0]} para conferir`), button({ id: 'nextDoubt', title: 'Próxima dúvida (N)', onclick: () => act.next() }, n > 1 ? 'Ver próximo' : `Ver ${noun[0]}`)]
      : blind ? [icon('check'), h('span', {}, `${blind} ${plural(blind, 'valor aceito', 'valores aceitos')} sem conferir`), button({ id: 'review', onclick: () => { reviewAccepted(work); changed(); sync(); sheet.repaint(); act.next(); } }, 'Rever')]
        : [icon('check'), h('span', {}, 'Nada para conferir')]));
    if (!typing || !$.inspect.contains(typing)) inspect();
  }

  function inspect() {
    const put = (...els) => $.inspect.replaceChildren(...els.flat().filter(Boolean)), p = (cls, ...c) => h('p', { class: cls }, ...c);
    if (mode === 'axis') {
      const two = lines();
      put(p('', h('b', {}, two ? 'Ajustar eixos' : 'Ajustar eixo')), p('muted', 'Arraste cada linha até um número do eixo e escreva esse número aqui. Os valores que você editou à mão não mudam.'), axisRows(axes(), (axis, change) => setAxis(axis.id, change)));
      return;
    }
    if (mode === 'point') { put(pointForm()); return; }
    if (naming) {
      const [axis, i] = naming, list = axis === 'r' ? view.rows : view.cols, what = lines() ? 'curva' : matrix() ? (axis === 'r' ? 'linha' : 'coluna') : axis === 'r' ? 'categoria' : 'série';
      put(p('muted', `Nome da ${what}`), p('', h('b', {}, list[i] || 'sem nome')),
        h('div', { class: 'actions' }, button({ class: 'btn quiet', id: 'removeLine', disabled: list.length < 2, onclick: () => { removeLine(work, axis, i); naming = null; curve = 0; changed(); render(); } }, icon('trash-2'), `Apagar ${what}`)));
      return;
    }
    if (!chosen) { put(p('muted', `Clique em ${lines() ? 'um ponto da curva' : matrix() ? 'uma célula' : 'uma barra'} ou em um valor para achar o par.`)); return; }
    const [r, c] = chosen, cell = view.values[r][c], why = doubtText(view, r, c), [a, b] = stretch(view, r, c);
    put(p('muted', labelText(view, r, c)),
      h('p', {}, h('span', { class: 'val' }, formatValue(view, cell, dec)), ' ', h('span', { class: 'muted' }, `Origem: ${sourceText(view, r, c)}`)),
      why && p('why', icon('triangle-alert'), h('span', {}, why)),
      !inputOf(r, c) && h('label', { class: 'loose' }, 'Valor', cellInput(r, c)),
      h('div', { class: 'actions' }, why && button({ class: 'btn primary', id: 'confirm', onclick: () => act.confirm() }, icon('check'), 'Confirmar'),
        button({ class: 'btn quiet', id: 'erase', disabled: cell.v == null, onclick: () => { eraseValue(work, r, c); changed(); sync(); sheet.repaint(); } }, icon('trash-2'), b > a ? 'Apagar trecho' : 'Apagar valor')));
    const loose = $.inspect.querySelector('.loose input');
    if (loose) { loose.className = 'cell' + (cell.doubts.length ? ' doubt' : '') + (cell.edited ? ' edited' : ''); loose.value = cell.v == null ? '' : numberText(view, cell, dec); }
  }
  function pointForm() {
    const field = (label, id, extra = {}) => h('label', {}, label, h('input', { class: 'field', id, ...extra }));
    const name = field('Nome', 'newName', { value: `curva ${view.rows.length + 1}` });
    name.hidden = true;
    const which = h('select', { class: 'field', id: 'newCurve', onchange: () => { name.hidden = which.selectedIndex < view.rows.length; } }, [...view.rows.map(n => n || 'curva sem nome'), 'Nova curva'].map(n => h('option', {}, n)));
    return h('form', {
      novalidate: true, class: 'point-form',
      onsubmit: e => {
        e.preventDefault();
        const f = e.target, fields = ['newX', 'newY'].map(id => f.querySelector(`#${id}`)), numbers = fields.map(i => parseNumber(i.value, i.id === 'newY' && big()));
        fields.forEach((i, n) => i.setAttribute('aria-invalid', String(!Number.isFinite(numbers[n]))));
        const at = addPoint(work, which.selectedIndex < view.rows.length ? which.selectedIndex : null, ...numbers, f.querySelector('#newName').value);
        if (!at) return;
        mode = ''; [curve] = at; changed(); render(); select(...at, true);
      },
    }, h('p', {}, h('b', {}, 'Adicionar ponto')), h('div', { class: 'pair' }, h('label', {}, 'Curva', which), name),
    h('div', { class: 'pair' }, field('x', 'newX', { inputmode: 'decimal' }), field('Valor', 'newY', { inputmode: 'decimal' })),
    h('div', { class: 'actions' }, h('button', { class: 'btn primary' }, 'Adicionar'), button({ class: 'btn quiet', onclick: () => { mode = ''; inspect(); } }, 'Cancelar')));
  }

  /* ---------- Axis ---------- */
  const axes = () => (lines() ? [['x', 'Eixo x'], ['y', 'Eixo y']] : [['y', 'Eixo']]).map(([id, name]) => ({
    id, name, get anchors() { return work.chart[`${id}_axis`].anchors; }, get log() { return work.chart[`${id}_axis`].log; }, // live: the fields outlive a change
  }));
  const rulers = () => axes().flatMap(q => q.anchors.map(([p, v], i) => ({ p, v, i, id: q.id, name: `Linha ${i + 1}, ${q.name.toLowerCase()}`, across: q.id === 'x' || work.chart.horizontal, unit: q.id === 'y' ? view.unit : '' })));
  function setAxis(id, change) {
    if (!adjustAxis(work, id, change)) return false;
    changed();
    if (lines()) { // the x of every row may have changed
      const focus = document.activeElement?.dataset?.axis, caret = document.activeElement?.selectionStart;
      if (focus) { sync(document.activeElement); refreshRows(); } else renderPanel();
      if (focus && caret != null) document.activeElement.setSelectionRange?.(caret, caret);
    } else sync(document.activeElement);
    sheet.repaint();
    return true;
  }
  /** New x labels without touching the field being typed in. */
  function refreshRows() {
    const t = table(), span = Math.max(...view.x.flat()) - Math.min(...view.x.flat());
    [...$.panel.querySelectorAll('tbody:not(.stats) th')].forEach((th, i) => { if (t.rows[i]) th.textContent = formatX(t.rows[i].x, span); });
  }
  function moveRuler(n, p) {
    const q = rulers()[n];
    setAxis(q.id, { anchors: work.chart[`${q.id}_axis`].anchors.map((a, i) => (i === q.i ? [p, a[1]] : [...a])) });
  }

  /* ---------- Actions ---------- */
  function select(r, c, focus) {
    chosen = [r, c];
    naming = null;
    if (mode === 'point') mode = '';
    if (lines() && table().single && curve !== r) { curve = r; renderPanel(); }
    inspect();
    sheet.repaint();
    if (!focus) return;
    const input = inputOf(r, c) || $.inspect.querySelector('.loose input');
    input?.focus();
    input?.select();
    input?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  const act = {
    axis() {
      if ($.axis.disabled) return;
      mode = mode === 'axis' ? '' : 'axis';
      chosen = naming = null;
      render();
    },
    async manual() {
      if ($.manual.disabled) return;
      if (mode === 'manual') {
        if (manual.started() && !(await on.confirm('Sair da marcação?', 'As marcas que você fez serão perdidas.', 'Sair'))) return;
        manual = null; mode = '';
      } else startManual(work.chart.kind);
      render();
    },
    next() {
      if (!work || mode === 'manual') return;
      const list = doubtList(view);
      if (!list.length) return;
      if (mode) { mode = ''; render(); }
      const now = chosen ? list.findIndex(([r, c]) => r === chosen[0] && c === stretch(view, ...chosen)[0]) : -1;
      select(...list[(now + 1) % list.length], true);
    },
    confirm() {
      if (!chosen) return;
      const had = view.values[chosen[0]][chosen[1]].doubts.length;
      if (had) { confirmValue(work, ...chosen); changed(); }
      sync(); sheet.repaint();
      if (had && doubtList(view).length) act.next(); else document.activeElement?.blur?.();
    },
    move(dx, dy) {
      if (!chosen || mode) return;
      const [r, c] = chosen, [q, d] = lines() ? [r + dy, c + dx] : [r + dy, c + dx];
      if (lines() && dy && view.values[q]) { const x = view.x[r][c]; select(q, view.x[q].reduce((b, at, i) => (Math.abs(at - x) < Math.abs(view.x[q][b] - x) ? i : b), 0)); return; }
      if (view.values[q]?.[d]) select(q, d);
    },
  };
  function startManual(kind) {
    mode = 'manual';
    chosen = naming = null;
    manual = mountManual({ panel: $.panel, sheet, box: item.box, image: item.image, chart: work?.chart, kind, rerender: render,
      done: async marks => { if (await losing('Usar a marcação?', 'Ela substitui os valores, as correções e os desenhos que este gráfico já tem.', 'Usar marcação')) await on.marked(marks); },
    });
  }

  function onKey(e) {
    const typing = e.target.matches?.('input, select, textarea') || document.querySelector('dialog[open]');
    if (e.key === 'Escape' && !document.querySelector('dialog[open]')) {
      if (typing) e.target.blur();
      else if (mode && mode !== 'manual') { mode = ''; render(); } else if (work && mode !== 'manual') { chosen = naming = null; inspect(); sheet.repaint(); }
      return;
    }
    const next = e.key.toLowerCase() === 'n' && e.target.matches?.('.cell'); // no number has an N, so it also works while typing
    if ((typing && !next) || e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
    const arrow = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (arrow) { act.move(...arrow); return; }
    if (e.key === 'Enter' && !e.target.closest?.('button')) { e.preventDefault(); act.confirm(); return; }
    const action = { n: act.next, x: act.axis, m: act.manual }[e.key.toLowerCase()];
    if (action) { e.preventDefault(); action(); } // or the letter would land in the field that gets the focus
  }
  document.addEventListener('keydown', onKey);

  if (!work || mode === 'manual') startManual(start.kind || work?.chart.kind || 'bars');
  render();
  return {
    destroy() {
      document.removeEventListener('keydown', onKey);
      sheet.destroy();
      screen.remove();
    },
    losing: () => losing('Restaurar a leitura?', 'As correções feitas à mão e os desenhos deste gráfico serão perdidos.', 'Restaurar'),
    busy: () => mode === 'manual', // marks are not saved yet
    markError: text => manual?.error(text),
  };
}
