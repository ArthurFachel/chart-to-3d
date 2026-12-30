/* Entry point of the exported file: reads the data in the page and shows it, read only. */

import { h } from './dom.js';
import { mountViewer } from './index.js';
import './viewer.css';

export { mountViewer };

const data = document.getElementById('chart-data');
if (data) {
  document.body.classList.add('viewer');
  const root = document.getElementById('main');
  mountViewer(root, JSON.parse(data.textContent), { readOnly: true }).then(
    () => { document.body.dataset.ready = '1'; },
    error => {
      console.error(error);
      root.append(h('p', { id: 'toast', role: 'alert' }, 'Este navegador não conseguiu abrir o 3D. Atualize o navegador ou ative a aceleração de vídeo.'));
    });
}
