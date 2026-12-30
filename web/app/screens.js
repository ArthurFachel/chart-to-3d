/* The screens before checking: folder, crop, messages and the question about stacked bars. */

import { cropSvg, h, plural, s } from '../viewer/dom.js';
import { decimals, numberText } from '../viewer/format.js';
import { icon } from '../viewer/icons.js';
import { shortNames, toView, valueRange } from '../viewer/layout.js';
import { errorText } from './api.js';
import { drag } from './sheet.js';

const button = (props, ...children) => h('button', { type: 'button', class: 'btn', ...props }, ...children);
const KIND = { bars: ['chart-column', 'Barras'], matrix: ['grid-3x3', 'Matriz'], lines: ['chart-line', 'Linhas'], scatter: ['ban', 'Dispersão'], other: ['ban', 'Outro tipo'] };
export const readable = kind => ['bars', 'matrix', 'lines'].includes(kind);
const mount = (root, el) => { root.append(el); return { destroy: () => el.remove() }; };

/* ---------- Folder ---------- */

/** An empty 3D box, as in the chart screen, but drawn once as plain lines. */
function emptyGrid() {
  const at = (x, y, z) => { // x to the right, y up, z towards the reader
    const a = 0.62, rx = x * Math.cos(a) + z * Math.sin(a), rz = -x * Math.sin(a) + z * Math.cos(a), k = 900 / (17 - rz);
    return `${(rx * k).toFixed(1)} ${(-(y - 2.2) * k + rz * k * 0.42).toFixed(1)}`;
  };
  const d = [], line = (a, b) => d.push(`M${at(...a)}L${at(...b)}`);
  for (let i = -5; i <= 5; i++) { line([i, 0, -4], [i, 0, 4]); if (Math.abs(i) <= 4) line([-5, 0, i], [5, 0, i]); }
  for (let y = 0; y <= 5; y++) { line([-5, y, -4], [5, y, -4]); line([-5, y, -4], [-5, y, 4]); }
  for (const c of [[-5, -4], [5, -4], [-5, 4]]) line([c[0], 0, c[1]], [c[0], 5, c[1]]);
  return s('svg', { class: 'empty-grid', viewBox: '-520 -330 1040 720', 'aria-hidden': 'true' }, s('path', { d: d.join('') }));
}

/** `folder` is what the server has open: {path, images}. */
export function folderScreen(root, folder, on) {
  const empty = folder.path && !folder.images.length, name = folder.path?.split(/[\\/]/).filter(Boolean).at(-1);
  const input = h('input', { class: 'field', id: 'path', autocomplete: 'off', spellcheck: 'false', placeholder: 'D:\\graficos', value: folder.path || '' });
  const error = h('p', { class: 'field-error', id: 'pathError', role: 'alert', hidden: true }, icon('triangle-alert'), h('span'));
  const wrong = text => {
    error.hidden = !text;
    error.lastChild.textContent = text || '';
    input.setAttribute('aria-invalid', String(!!text));
    if (text) input.setAttribute('aria-describedby', 'pathError');
  };
  const choose = button({ class: 'btn primary', id: 'chooseFolder', onclick: () => run(on.pick, true) }, icon('folder-open'), empty ? 'Escolher outra pasta' : 'Escolher pasta');
  async function run(action, dialog) {
    wrong('');
    choose.disabled = true;
    const label = choose.lastChild.textContent;
    if (dialog) choose.lastChild.textContent = 'Escolha na janela que abriu';
    try { await action(); } catch (e) { wrong(errorText(e)); }
    choose.disabled = false;
    choose.lastChild.textContent = label;
  }
  const form = h('form', { id: 'pathForm', novalidate: true, onsubmit: e => { e.preventDefault(); const v = input.value.trim(); if (v) run(() => on.open(v)); else wrong('Cole o caminho de uma pasta.'); } },
    h('label', { for: 'path' }, 'Ou cole o caminho da pasta'), h('div', { class: 'path-row' }, input, h('button', { class: 'btn' }, 'Abrir')), error);
  return mount(root, h('section', { class: 'screen', id: 'sFolder' }, emptyGrid(), h('span', { class: 'wordmark' }, 'chart-to-3d'), h('div', { class: 'intro' },
    h('h1', { id: 'folderTitle' }, empty ? 'Esta pasta não tem PNG nem JPG' : 'Veja seus gráficos de barras, linhas e matrizes em 3D'),
    h('p', { class: 'muted', id: 'folderText' }, empty
      ? `A pasta “${name}” foi aberta, mas não há imagens no primeiro nível. Subpastas não são lidas. Escolha a pasta em que as imagens estão.`
      : 'Escolha a pasta onde estão as imagens. O programa lê PNG e JPG do primeiro nível, sem entrar em subpastas.'),
    h('div', { class: 'row-actions' }, choose, folder.images.length > 0 && button({ class: 'btn quiet', id: 'back', onclick: on.back }, 'Voltar')), form,
    h('p', { class: 'muted small' }, 'As imagens não são alteradas e nada sai deste computador.'))));
}

/* ---------- Crop ---------- */

/** `crops` are {box, kind, id, saved}. `on` has open(crop), draw(box) and toast(text). */
export function cropScreen(root, image, crops, on, drawing = false) {
  const { width: W, height: H } = image, percent = ([x0, y0, x1, y1]) => ({ left: `${x0 / W * 100}%`, top: `${y0 / H * 100}%`, width: `${(x1 - x0) / W * 100}%`, height: `${(y1 - y0) / H * 100}%` });
  const n = crops.length, help = h('p', { class: 'muted', id: 'cropHelp' }), draw = button({ class: 'btn hand', id: 'drawCrop', onclick: () => set(!on_) }, icon('crop'), 'Desenhar recorte');
  const open = button({ class: 'btn primary', id: 'openCrop', hidden: true, onclick: () => on.draw(mine) }, 'Abrir recorte');
  let on_ = false, mine = null, mark = null;
  const wrap = h('div', { id: 'cropWrap', style: { width: `min(100%, 1240px, calc((100vh - 390px) * ${W / H}))`, aspectRatio: `${W / H}` } },
    h('img', { src: image.src, alt: `Imagem ${image.name}`, draggable: 'false' }),
    crops.map((c, i) => {
      const ok = c.saved || readable(c.kind), [ic, text] = c.kind ? KIND[c.kind] : ['crop', 'Recorte seu'];
      return h('button', { type: 'button', class: `crop${ok ? '' : ' no'}`, style: percent(c.box), 'aria-disabled': ok ? null : 'true', onclick: () => on.open(c) }, h('span', {}, icon(ic), `${i + 1}. ${text}${c.saved ? ', já lido' : ''}`));
    }));
  function set(state) {
    on_ = state;
    mine = null;
    el.classList.toggle('drawing-crop', on_);
    draw.setAttribute('aria-pressed', String(on_));
    help.textContent = on_ ? 'Arraste sobre a imagem para marcar um gráfico. Puxe os cantos para ajustar.' : 'Clique no gráfico que você quer abrir. Se o contorno estiver errado, desenhe o seu.';
    paint();
  }
  function paint() {
    mark?.remove();
    open.hidden = !mine;
    wrap.classList.toggle('clipped', !!mine);
    if (!mine) return;
    mark = h('div', { id: 'myCrop', style: percent(mine) }, h('b'), h('b'), h('b'), h('b'));
    wrap.append(mark);
  }
  wrap.addEventListener('pointerdown', e => {
    if (!on_ || e.button) return;
    e.preventDefault();
    const r = wrap.getBoundingClientRect(), keep = v => Math.min(1, Math.max(0, v)), at = v => [keep((v.clientX - r.left) / r.width) * W, keep((v.clientY - r.top) / r.height) * H];
    const corner = mark ? [...mark.children].indexOf(e.target) : -1;
    const [ax, ay] = corner >= 0 ? [mine[corner % 2 ? 0 : 2], mine[corner > 1 ? 1 : 3]] : at(e);
    drag(v => {
      const [bx, by] = at(v), next = [Math.min(ax, bx), Math.min(ay, by), Math.max(ax, bx), Math.max(ay, by)];
      if (next[2] - next[0] >= 40 && next[3] - next[1] >= 40) { mine = next; paint(); }
    });
  });
  const found = n ? `${n} ${plural(n, 'gráfico encontrado', 'gráficos encontrados')}` : 'nenhum gráfico encontrado';
  const el = h('section', { class: 'screen solid', id: 'sCrop' }, h('div', { class: 'topbar' }, h('div', { class: 'title' }, h('h1', {}, 'Escolha um gráfico'), h('span', { id: 'cropFile' }, `${image.name}, ${found}`)), draw, open), h('div', { class: 'canvas-area' }, wrap, help));
  set(drawing || !n);
  return mount(root, el);
}

/* ---------- Messages ---------- */

function message(root, picture, ...body) {
  return mount(root, h('section', { class: 'screen', id: 'sMessage' }, h('div', { class: `message${picture ? '' : ' alone'}` }, picture && h('div', { class: 'pic' }, picture), h('div', { 'aria-live': 'polite' }, body))));
}
const picture = (image, box) => cropSvg({ ...image, x: 0, y: 0 }, box || [0, 0, image.width, image.height]);
const STEPS = {
  bars: ['Achar as barras', 'Ler nomes e números', 'Medir pelo eixo'],
  matrix: ['Achar as células', 'Ler nomes e números', 'Comparar com a escala de cores'],
  lines: ['Achar as curvas', 'Ler nomes e números', 'Medir pelos dois eixos'],
};

/** The server does not report progress, so the bar only says that work is going on. */
export function readingScreen(root, image, { box, kind, caption }, cancel) {
  return message(root, image.width && picture(image, box), h('h1', {}, box ? 'Lendo o gráfico' : 'Procurando gráficos'), h('p', { class: 'muted' }, caption),
    h('div', { class: 'progress waiting', role: 'progressbar', 'aria-label': 'Leitura' }, h('i')),
    box && STEPS[kind] && h('ol', { class: 'steps' }, STEPS[kind].map(t => h('li', {}, icon('circle-dashed'), t))),
    cancel && h('div', { class: 'actions' }, button({ onclick: cancel }, 'Cancelar')));
}

const WHY = {
  no_axis: { lines: 'O programa não achou as marcas do eixo, então não sabe quanto vale cada ponto.', bars: 'O programa não achou as marcas do eixo, então não sabe quanto vale cada barra.' },
  no_bars: 'O programa não achou barras neste recorte.',
  no_lines: 'O programa não achou curvas neste recorte.',
  too_many_curves: 'Há mais de 12 curvas neste gráfico.',
  no_cells: 'O programa não achou as células da matriz.',
  matrix_too_large: 'A matriz tem mais de 50 linhas ou colunas, que é o limite do programa.',
  no_color_scale: 'As células não têm números escritos e o programa não achou a escala de cores.',
  no_plot: 'O programa não achou um gráfico neste recorte.',
};
const HOW = {
  bars: 'Você pode marcar dois pontos do eixo e o topo de cada barra. Leva cerca de um clique por barra.',
  matrix: 'Você pode enquadrar a matriz e informar o tamanho e a escala de cores.',
  lines: 'Você pode marcar dois pontos de cada eixo e os pontos de cada curva.',
};
export const failureText = (reason, kind) => { const w = WHY[reason] || WHY.no_plot; return typeof w === 'string' ? w : w[kind] || w.bars; };

export function failureScreen(root, image, box, reason, kind, on) {
  return message(root, picture(image, box), h('h1', {}, 'Não deu para ler este gráfico'), h('p', { class: 'muted' }, failureText(reason, kind)), h('p', { class: 'muted' }, HOW[kind] || HOW.bars),
    h('div', { class: 'actions' }, button({ class: 'btn primary', onclick: on.manual }, 'Marcar à mão'), button({ onclick: on.crop }, 'Refazer recorte'), button({ class: 'btn quiet', onclick: on.again }, 'Ler de novo')));
}

/** A wrong guess of the kind must not be a dead end, so the user can say what the chart is. */
export function unsupportedScreen(root, image, box, kind, on) {
  return message(root, picture(image, box), h('h1', {}, kind === 'scatter' ? 'Este é um gráfico de dispersão' : 'O programa não reconheceu este gráfico'),
    h('p', { class: 'muted' }, 'O programa lê barras, linhas e matrizes. Dispersão, boxplot, pizza e imagens que já são 3D ficam de fora.'),
    h('p', { class: 'muted' }, 'Se houver barras, linhas ou uma matriz nesta imagem, desenhe um recorte em volta.'),
    h('div', { class: 'actions' }, button({ class: 'btn primary', onclick: on.crop }, 'Desenhar recorte'), on.next && button({ onclick: on.next }, 'Próxima imagem')),
    h('p', { class: 'muted small read-as' }, 'O programa errou o tipo? Ler como:'),
    h('div', { class: 'actions tight' }, ['bars', 'lines', 'matrix'].map(k => button({ class: 'btn quiet', onclick: () => on.as(k) }, KIND[k][1]))));
}

export function errorScreen(root, error, on) {
  return message(root, null, h('h1', {}, 'Não deu para abrir'), h('p', { class: 'muted' }, errorText(error)),
    h('div', { class: 'actions' }, button({ class: 'btn primary', onclick: on.again }, 'Tentar de novo'), button({ onclick: on.folder }, 'Trocar pasta')));
}

/* ---------- Overlaid or stacked ---------- */

export function askScreen(root, image, { overlaid, stacked }, answer) {
  const over = toView(overlaid), under = toView(stacked), dec = Math.max(...[over, under].map(v => decimals(v, valueRange(v))));
  const at = (v, r, c) => v.values[r][c].v ?? 0, differs = r => over.cols.map((_, c) => c).filter(c => Math.abs(at(over, r, c) - at(under, r, c)) > 1e-9);
  // the row that shows the difference best: every part is large and was read without doubt
  const sure = r => over.values[r].every(c => !c.doubts.length), score = r => Math.min(...over.cols.map((_, c) => at(under, r, c))) * (sure(r) ? 1 : 0.1);
  const rows = over.rows.map((_, r) => r).filter(r => differs(r).length), r = rows.reduce((b, q) => (score(q) > score(b) ? q : b), rows[0] ?? 0);
  const name = c => over.cols[c] || `série ${c + 1}`, brief = shortNames(over.cols.map((_, c) => name(c))), changed = differs(r)[0] ?? 0, other = over.cols.map((_, c) => c).find(c => c !== changed) ?? 0;
  const top = Math.max(...over.cols.map((_, c) => at(over, r, c))), show = (v, c) => numberText(v, v.values[r][c], dec) + v.unit, base = 178, k = 150 / top, step = 212 / over.cols.length;
  const drawing = v => s('svg', { viewBox: '0 0 300 206', 'aria-hidden': 'true' }, over.cols.map((_, c) => {
    const x = 44 + step * (c + 0.5), y = base - at(v, r, c) * k;
    return [s('rect', { x: x - 23, y, width: 46, height: base - y, fill: overlaid.colors[c] || '#5c8aa6', stroke: '#a3afbc', 'stroke-width': 0.5 }), s('text', { x, y: y - 8, 'text-anchor': 'middle' }, show(v, c)), s('text', { class: 't2', x, y: 198, 'text-anchor': 'middle' }, brief[c])];
  }), s('path', { d: `M30 ${base}H270`, stroke: '#a3afbc' }));
  const parts = over.values[r].map(c => c.box).filter(Boolean), pad = 0.12 * Math.max(...parts.flatMap(b => [b[2] - b[0], b[3] - b[1]]), 60), hull = [0, 1, 2, 3].map(i => (i < 2 ? Math.min : Math.max)(...parts.map(b => b[i])));
  const near = parts.length ? [Math.max(0, hull[0] - pad), Math.max(0, hull[1] - pad), Math.min(image.width, hull[2] + pad), Math.min(image.height, hull[3] + pad)] : null;
  const two = over.cols.length === 2, option = (a, title, text, v) => h('button', { type: 'button', class: 'option', 'data-a': a, onclick: () => answer(a) }, h('b', {}, title), h('span', { class: 'muted' }, text), drawing(v));
  return mount(root, h('section', { class: 'screen', id: 'sAsk' }, h('div', { class: 'ask' },
    h('div', { class: 'pic', role: 'img', 'aria-label': `Barra de ${over.rows[r]} no original` }, picture(image, near)),
    h('div', {}, h('h1', {}, 'As cores da mesma barra se somam?'),
      h('p', { class: 'lead muted' }, `Na imagem, barras sobrepostas e empilhadas ficam iguais. A resposta muda os valores da série “${name(changed)}” e vale para o gráfico todo. Veja como fica ${over.rows[r]}:`),
      h('div', { class: 'options' },
        option('overlaid', 'Não, estão sobrepostas', two ? `As duas começam no zero. “${name(changed)}” vai até o topo.` : 'Todas começam no zero.', over),
        option('stacked', 'Sim, estão empilhadas', `${two ? `“${name(changed)}” começa onde “${name(other)}” termina.` : 'Cada uma começa onde a outra termina.'} O total é ${show(over, changed)}.`, under)),
      h('p', { class: 'muted small ask-hint' }, 'Na dúvida, procure no texto do gráfico se uma série faz parte da outra. Dá para trocar depois, na conferência.')))));
}
