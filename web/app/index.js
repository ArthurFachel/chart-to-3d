/* The program: one image open at a time, one screen at a time, everything saved as it changes. */

import { h, typing } from '../viewer/dom.js';
import { icon, installIcons } from '../viewer/icons.js';
import { keysDialog, mountViewer } from '../viewer/index.js';
import { depthOrder, toView } from '../viewer/layout.js';
import { api, errorText } from './api.js';
import { openBatch } from './batch.js';
import { mountCheck } from './check.js';
import { newWork } from './edit.js';
import { openExport } from './export.js';
import { createSaver } from './saving.js';
import { askScreen, cropScreen, errorScreen, failureScreen, failureText, folderScreen, readable, readingScreen, unsupportedScreen } from './screens.js';
import './app.css';

const main = document.getElementById('main'), toastBox = h('div', { id: 'toast', role: 'status', hidden: true });
const S = { folder: { path: null, images: [] }, ref: null, image: null, panels: null, saved: [], box: null, kind: null, panel: null, work: null, name: '' };
let screen = null, turn = 0, toastTimer = 0;

function toast(text) {
  toastBox.textContent = text;
  toastBox.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastBox.hidden = true; }, 5000);
}

/** Leave the current screen. Answers that arrive later for an older `turn` are dropped. */
function leave(name) {
  screen?.destroy();
  screen = null;
  flush();
  S.name = name;
  strip.hidden = name === 'folder' || !S.folder.images.length;
  return ++turn;
}
const stale = mine => mine !== turn;

/** Run a request for the current screen and show what went wrong, unless the user moved on. */
async function guard(mine, action, again) {
  try {
    return await action();
  } catch (error) {
    if (stale(mine)) return undefined;
    leave('error');
    screen = errorScreen(main, error, { again, folder: showFolder });
    return undefined;
  }
}

/* ---------- Saving ---------- */

const saver = createSaver({
  saved(id, status) {
    for (const image of S.folder.images) if (image.id === id) image.status = status;
    paintThumbs();
  },
  failed: error => toast(`Não deu para salvar. ${errorText(error)}`),
  keepMine: () => ask('Este gráfico mudou em outra aba', 'Só uma das versões pode ficar salva. A outra será perdida.', 'Manter a desta aba', 'Usar a da outra aba'),
  reopen(id, panel) { if (S.work && S.ref?.id === id && S.panel === panel) { S.work = null; openSaved(panel, S.name === '3d'); } },
});
function save() {
  if (S.work) saver.save(S.ref.id, S.panel, S.work);
}
const flush = () => saver.flush();
const settled = () => saver.settled(S.ref?.id, S.panel);
addEventListener('pagehide', () => { screen?.flush?.(); saver.flush(true); });
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });

/** Back in this tab: show what another one saved meanwhile, before anything here is changed. */
document.addEventListener('visibilitychange', async () => {
  const { ref, panel, work } = S, mine = turn;
  if (document.hidden || !work || !saver.idle() || !['check', '3d'].includes(S.name) || screen?.busy?.()) return;
  await saver.done();
  const now = await api.load(ref.id, panel).catch(() => null);
  if (now && !stale(mine) && saver.idle() && S.work === work && !saver.isCurrent(ref.id, panel, now)) { S.work = null; openSaved(panel, S.name === '3d'); }
});

/* ---------- Strip of images ---------- */

const items = h('div', { class: 'items' });
const folderName = h('b'), folderCount = h('span', { class: 'muted small' });
const toggle = h('button', { type: 'button', class: 'btn quiet square toggle', id: 'stripToggle', onclick: () => collapse() });
const strip = h('nav', { id: 'strip', 'aria-label': 'Imagens da pasta', hidden: true },
  h('button', { type: 'button', class: 'folder-btn', id: 'changeFolder', title: 'Trocar pasta', onclick: () => showFolder() }, h('span', {}, icon('folder-open'), folderName), folderCount, h('span', { class: 'muted small' }, 'Trocar pasta')), items,
  h('button', { type: 'button', class: 'btn', id: 'acceptAll', title: 'Ler e aceitar todas as imagens sem conferir', onclick: () => acceptAll() }, icon('check'), 'Validar todas'), toggle);

function collapse(closed = !strip.classList.contains('closed')) {
  strip.classList.toggle('closed', closed);
  const text = closed ? 'Mostrar imagens' : 'Recolher imagens';
  toggle.replaceChildren(icon(closed ? 'chevron-up' : 'chevron-down'));
  toggle.setAttribute('aria-expanded', String(!closed));
  toggle.setAttribute('aria-label', text);
  toggle.title = `${text} (G)`;
}
const STATE = { unread: ['', 'circle-dashed', 'Não lido'], check: ['doubt', 'triangle-alert', ''], accepted: ['', 'check', 'Aceito sem conferir'], done: ['done', 'check', 'Conferido'], unsupported: ['', 'ban', 'Sem suporte'] };

/** The same picture may be in the folder twice, with one id, so thumbnails go by position. */
function paintThumb(image, i) {
  const thumb = items.children[i], [cls, ic, text] = STATE[image.status.state], n = image.status.doubts, full = text || `${n} para conferir`;
  if (!thumb) return;
  thumb.title = `${image.name}: ${full}`;
  thumb.setAttribute('aria-label', `${image.name}, ${full}`);
  thumb.querySelector('.state').replaceWith(h('span', { class: `state ${cls}` }, icon(ic), cls === 'doubt' && String(n)));
  if (image === S.ref) thumb.setAttribute('aria-current', 'true'); else thumb.removeAttribute('aria-current');
}
const paintThumbs = () => S.folder.images.forEach(paintThumb);
function paintStrip() {
  const { path, images } = S.folder;
  folderName.textContent = path?.split(/[\\/]/).filter(Boolean).at(-1) || '';
  folderCount.textContent = `${images.length} ${images.length === 1 ? 'imagem' : 'imagens'}`;
  items.replaceChildren(...images.map(i => h('button', { type: 'button', class: 'thumb', 'data-id': i.id, onclick: () => openImage(i) },
    h('i', {}, h('img', { src: api.file(i.id), alt: '', loading: 'lazy', decoding: 'async' })), h('span', { class: 'cap' }, h('span', {}, i.name), h('span', { class: 'state' })))));
  paintThumbs();
}

/* ---------- Folder ---------- */

function setFolder(folder) {
  S.folder = folder;
  S.ref = S.work = null;
  paintStrip();
  saver.recover(folder.images.map(i => i.id));
  if (folder.images.length) openImage(folder.images[0]); else showFolder();
}
function showFolder() {
  leave('folder');
  screen = folderScreen(main, S.folder, {
    pick: async () => { const got = await api.pickFolder(); if (got) setFolder(got); },
    open: async path => setFolder(await api.openFolder(path)),
    back: () => openImage(S.ref || S.folder.images[0]),
  });
}

/** The open chart is saved and closed first: its file is about to change under it. */
async function acceptAll() {
  if (document.querySelector('dialog[open]')) return;
  try { screen?.flush?.(); await settled(); } catch (error) { toast(errorText(error)); return; }
  openBatch({
    images: S.folder.images, errorText,
    run: async (image, stacking) => {
      if (S.work) { leave('batch'); S.work = null; await settled(); }
      const got = await api.accept(image.id, stacking);
      for (const same of S.folder.images) if (same.id === image.id) same.status = got.status;
      paintThumbs();
      return got;
    },
    done: ran => { if (ran) openImage(S.ref || S.folder.images[0]); },
  });
}

/* ---------- One image ---------- */

function measure(src) {
  return new Promise((done, fail) => {
    const img = new Image();
    img.onload = () => done({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => fail(Object.assign(new Error('image'), { code: 'unreadable_image' }));
    img.src = src;
  });
}
const same = (a, b) => a.every((v, i) => Math.abs(v - b[i]) <= 1.5);
const boxOf = id => id.split('-').map(Number);

async function openImage(ref, drawing = false) {
  const mine = leave('loading'), again = () => openImage(ref, drawing), src = api.file(ref.id), fresh = S.image?.id !== ref.id;
  Object.assign(S, { ref, work: null, box: null, panel: null, kind: null }, fresh ? { panels: null, image: null } : {});
  paintThumbs();
  items.querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  await saver.recover([ref.id]); // a save of this image may still be on its way, or have failed
  if (stale(mine)) return;
  const got = await guard(mine, async () => ({ size: S.image || await measure(src), saved: await api.works(ref.id) }), again);
  if (!got || stale(mine)) return;
  S.image = { id: ref.id, name: ref.name, src, width: got.size.width, height: got.size.height };
  S.saved = got.saved;
  if (S.saved.length && !drawing) { openSaved(S.saved[0], true); return; }
  if (!(await findPanels(mine, again))) return;
  if (S.panels.length === 1 && !S.saved.length && !drawing) read(S.panels[0].box, S.panels[0].kind); else showCrop(drawing);
}
async function findPanels(mine, again) {
  if (S.panels) return true;
  screen?.destroy();
  screen = readingScreen(main, S.image, { caption: S.image.name });
  const found = await guard(mine, () => api.panels(S.ref.id), again);
  if (!found || stale(mine)) return false;
  S.panels = found.panels;
  if (found.panels.length && !found.panels.some(p => readable(p.kind)) && S.ref.status.state === 'unread') {
    S.ref.status = { state: 'unsupported', doubts: 0 };
    paintThumbs();
  }
  return true;
}
const cropNumber = () => { const i = S.panels?.findIndex(p => p.id === S.panel) ?? -1; return i < 0 ? S.ref.name : `${S.ref.name}, recorte ${i + 1}`; };

async function showCrop(drawing = false) {
  const mine = leave('crop');
  if (!(await findPanels(mine, () => showCrop(drawing)))) return;
  await saver.done();
  const saved = await guard(mine, () => api.works(S.ref.id), () => showCrop(drawing));
  if (!saved || stale(mine)) return;
  S.saved = saved;
  screen?.destroy();
  const crops = S.panels.map(p => ({ ...p, saved: saved.includes(p.id) })), own = saved.filter(id => !S.panels.some(p => p.id === id)).map(id => ({ id, box: boxOf(id), kind: null, saved: true }));
  screen = cropScreen(main, S.image, [...crops, ...own], {
    open: c => { if (c.saved) openSaved(c.id); else if (readable(c.kind)) read(c.box, c.kind); else showUnsupported(c.box, c.kind); },
    draw: box => read(box),
  }, drawing);
}

/** Saved work is opened, never read again on top of the corrections. */
async function openSaved(panel, direct) {
  const mine = leave('loading'), again = () => openSaved(panel, direct), work = await guard(mine, () => api.load(S.ref.id, panel), again);
  if (stale(mine) || work === undefined) return;
  saver.loaded(S.ref.id, panel, work);
  if (!work) { read(boxOf(panel)); return; } // the saved file was damaged and set aside
  if (work.chart.kind === 'lines' && !work.order.length) work.order = depthOrder(toView(work.chart)); // read by “Validar todas”
  Object.assign(S, { panel, work, box: work.box, kind: work.chart.kind });
  if (direct) show3d(); else showCheck();
}

async function read(box, kind, stacking) {
  const mine = leave('reading');
  Object.assign(S, { box, kind: kind || null, work: null });
  screen = readingScreen(main, S.image, { box, kind, caption: S.ref.name }, () => showCrop());
  const got = await guard(mine, () => api.read(S.ref.id, box, kind, stacking), () => read(box, kind, stacking));
  if (!got || stale(mine)) return;
  S.panel = got.panel_id;
  S.panels?.forEach(p => { if (!S.kind && p.id === S.panel) S.kind = p.kind; });
  const { reading } = got;
  if (reading.type === 'chart') { accept(reading, stacking || null); return; }
  if (reading.type === 'unsupported') { showUnsupported(box, reading.kind); return; }
  leave(reading.type);
  if (reading.type === 'needs_stacking') {
    screen = askScreen(main, S.image, reading, a => accept(reading[a], a));
    return;
  }
  screen = failureScreen(main, S.image, box, reading.reason, reading.kind || S.kind, { manual: () => showCheck({ mode: 'manual', kind: reading.kind || S.kind }), crop: () => showCrop(true), again: () => read(box, kind, stacking) });
}
function accept(chart, stacking) {
  Object.assign(S, { work: newWork(chart, S.box, stacking), kind: chart.kind });
  save();
  showCheck();
}
function showUnsupported(box, kind) {
  leave('unsupported');
  const next = neighbour(1);
  S.box = box;
  screen = unsupportedScreen(main, S.image, box, kind, { crop: () => showCrop(true), next: next && (() => openImage(next)), as: k => read(box, k) });
}

/* ---------- Check and 3D ---------- */

function ask(title, text, action, cancel = 'Cancelar') {
  return new Promise(done => {
    const dialog = h('dialog', { 'aria-labelledby': 'askH', onclose: () => { const yes = dialog.returnValue === 'ok'; dialog.remove(); done(yes); } }, h('form', { method: 'dialog' },
      h('header', {}, h('h2', { id: 'askH' }, title)), h('div', { class: 'body' }, h('p', {}, text)),
      h('footer', {}, h('button', { class: 'btn quiet', value: 'cancel', autofocus: true }, cancel), h('button', { class: 'btn primary', value: 'ok' }, action))));
    document.body.append(dialog);
    dialog.showModal();
  });
}

function showCheck(start) {
  const mine = leave('check');
  screen = mountCheck(main, { image: S.image, box: S.box, crop: cropNumber(), work: S.work }, {
    save, toast, confirm: ask, view3d: show3d, crop: () => showCrop(),
    reread: (kind, stacking) => read(S.box, kind, stacking),
    restore: async () => {
      if (!(await screen.losing())) return;
      const { box, work } = S, got = await guard(mine, () => api.read(S.ref.id, box, work.chart.kind, work.stacking), () => showCheck());
      if (!got || stale(mine)) return;
      if (got.reading.type !== 'chart') { toast('Este gráfico foi marcado à mão, então não há leitura para restaurar.'); return; }
      accept(got.reading, work.stacking);
      toast('Leitura original restaurada.');
    },
    marked: async marks => {
      let got;
      try { got = await api.manual(S.ref.id, S.box, marks); } catch (error) { if (!stale(mine)) screen.markError(errorText(error)); return; }
      if (stale(mine)) return;
      if (got.reading.type !== 'chart') { screen.markError(failureText(got.reading.reason, marks.kind)); return; }
      S.panel = got.panel_id;
      accept(got.reading, null);
    },
  }, start);
}

async function show3d() {
  const mine = leave('3d'), { work, image } = S;
  try {
    const viewer = await mountViewer(main, { ...work, original: { src: image.src, x: 0, y: 0, width: image.width, height: image.height }, caption: cropNumber() }, {
      onChange: change => { Object.assign(work, change); if (S.work === work) save(); },
      onCheck: () => showCheck(), onCrop: () => showCrop(),
      onExport: () => openExport({
        name: S.ref.name, counts: screen.counts(), toast, errorText,
        make: { png: () => screen.toPNG(), html: async original => { screen.flush(); await settled(); return api.exported(S.ref.id, S.panel, original); } },
      }),
    });
    if (stale(mine)) { viewer.destroy(); return; }
    screen = viewer;
    document.body.dataset.ready = String(mine);
  } catch (error) {
    console.error(error);
    if (stale(mine)) return;
    showCheck();
    toast('Este navegador não conseguiu abrir o 3D. Atualize o navegador ou ative a aceleração de vídeo.');
  }
}

/* ---------- Keyboard ---------- */

function neighbour(d) {
  const { images } = S.folder, i = images.indexOf(S.ref);
  return images.length > 1 && i >= 0 ? images[(i + d + images.length) % images.length] : null;
}
document.addEventListener('keydown', e => {
  if (typing(e) || e.ctrlKey || e.metaKey || e.altKey || S.name === 'folder') return;
  if (e.key === 'PageUp' || e.key === 'PageDown') {
    const next = neighbour(e.key === 'PageUp' ? -1 : 1);
    if (next) { e.preventDefault(); openImage(next); }
  } else if (e.key.toLowerCase() === 'g') collapse();
  else if (e.key === '?' && S.name !== '3d') {
    const dialog = keysDialog(false);
    dialog.addEventListener('close', () => dialog.remove());
    document.body.append(dialog);
    dialog.showModal();
  }
});

/* ---------- Start ---------- */

new EventSource('/api/alive'); // the program closes some time after its last tab does
installIcons();
main.append(toastBox);
document.body.append(strip);
collapse(false);
(async function start() {
  const mine = turn, folder = await guard(mine, api.folder, start);
  if (!folder) return;
  if (folder.images.length) setFolder(folder); else { S.folder = folder; paintStrip(); showFolder(); }
})();
