/* Accepting every image at once without looking. The user asked for it and takes the risk. */

import { h, plural } from '../viewer/dom.js';
import { icon } from '../viewer/icons.js';

const NOTE = {
  asked: 'falta dizer se as barras se somam', failed: 'não deu para ler', skipped: 'tipo sem suporte',
};

/** `run(image, stacking)` gives the server's answer for one image; `done()` is called when the dialog closes. */
export function openBatch({ images, run, done, errorText }) {
  let state = 'ask', stop = false;
  const many = `${images.length} ${plural(images.length, 'imagem', 'imagens')}`;
  const stacking = h('select', { class: 'field', id: 'batchStacking' }, [['', 'Deixar para eu responder'], ['overlaid', 'Tratar como sobrepostas'], ['stacked', 'Tratar como empilhadas']].map(([v, t]) => h('option', { value: v }, t)));
  const title = h('h2', { id: 'batchH' }, 'Validar todas sem conferir?'), body = h('div', { class: 'body batch', 'aria-live': 'polite' }), foot = h('footer');
  const dialog = h('dialog', {
    id: 'batchDlg', 'aria-labelledby': 'batchH',
    oncancel: e => { if (state === 'run') { e.preventDefault(); stop = true; } }, // stops after the current image
    onclose: () => { dialog.remove(); done(state !== 'ask'); },
  }, h('header', {}, title), body, foot);
  const button = (id, text, onclick, primary) => h('button', { type: 'button', class: `btn ${primary ? 'primary' : 'quiet'}`, id, onclick }, text);

  body.append(
    h('p', {}, `O programa vai ler ${many} e aceitar todos os valores, inclusive os que ele não leu com certeza.`),
    h('div', { class: 'notice doubt' }, icon('triangle-alert'), h('span', {}, 'Pode haver número errado sem nenhum aviso em amarelo. As correções que você já fez são mantidas, e dá para rever as dúvidas depois, em “Valores”.')),
    h('div', {}, h('label', { for: 'batchStacking' }, 'Quando não der para saber se as barras são sobrepostas ou empilhadas'), stacking));
  foot.append(button('batchCancel', 'Cancelar', () => dialog.close()), button('batchGo', 'Validar todas', start, true));

  async function start() {
    state = 'run';
    const bar = h('i'), now = h('p', { class: 'muted' }), stopButton = button('batchStop', 'Parar', () => { stop = true; stopButton.disabled = true; stopButton.textContent = 'Parando'; });
    const progress = h('div', { class: 'progress', role: 'progressbar', 'aria-label': 'Imagens validadas', 'aria-valuemin': 0, 'aria-valuemax': images.length }, bar);
    title.textContent = 'Validando';
    body.replaceChildren(now, progress);
    foot.replaceChildren(stopButton);
    const left = [];
    let charts = 0, seen = 0, broken = '';
    for (const image of images) {
      if (stop) break;
      now.textContent = `${seen + 1} de ${images.length}: ${image.name}`;
      try {
        const got = await run(image, stacking.value || null);
        charts += got.charts;
        const why = Object.keys(NOTE).filter(k => got[k]).map(k => `${NOTE[k]} (${got[k]})`);
        if (!got.charts && !why.length) why.push('nenhum gráfico encontrado');
        if (why.length) left.push([image.name, why.join(', ')]);
      } catch (error) {
        if (error.code === 'offline') { broken = errorText(error); break; }
        left.push([image.name, errorText(error)]);
      }
      seen++;
      bar.style.width = `${seen / images.length * 100}%`;
      progress.setAttribute('aria-valuenow', seen);
    }
    state = 'end';
    title.textContent = broken ? 'A validação parou' : seen < images.length ? 'Validação interrompida' : 'Pronto';
    body.replaceChildren(...[
      broken && h('p', {}, broken),
      h('p', { id: 'batchResult' }, `${charts} ${plural(charts, 'gráfico validado', 'gráficos validados')} em ${seen} de ${many}.`),
      left.length > 0 && h('div', {}, h('p', { class: 'muted' }, 'Ficou de fora:'), h('ul', { class: 'batch-list' }, left.map(([name, why]) => h('li', {}, h('b', {}, name), `: ${why}`)))),
    ].filter(Boolean));
    foot.replaceChildren(button('batchClose', 'Fechar', () => dialog.close(), true));
  }
  document.body.append(dialog);
  dialog.showModal();
}
