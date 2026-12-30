/* Bundles the front end into the Python package, so users need no Node. */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';

import { build } from 'esbuild';

const out = '../src/chart_to_3d/static';
const common = { bundle: true, minify: true, target: 'es2022', charset: 'utf8', legalComments: 'none', loader: { '.woff2': 'dataurl' }, logLevel: 'warning' };

await mkdir(out, { recursive: true });
await build({ ...common, entryPoints: ['viewer/standalone.js'], outfile: `${out}/viewer.js`, format: 'iife', globalName: 'chart3d' });
if (existsSync('app/index.js')) {
  await build({ ...common, entryPoints: ['app/index.js'], outfile: `${out}/app.js`, format: 'esm' });
  await writeFile(`${out}/index.html`, await readFile('app/index.html'));
}
const notices = [['B612 (fonte)', 'fonts/B612-OFL.txt'], ['Lucide (ícones)', 'fonts/LUCIDE-LICENSE.txt'], ['three.js', 'node_modules/three/LICENSE']];
const texts = await Promise.all(notices.map(async ([name, file]) => `${name}\n${'='.repeat(name.length)}\n\n${(await readFile(file, 'utf8')).trim()}\n`));
await writeFile(`${out}/LICENSES.txt`, texts.join('\n\n').replaceAll('\r\n', '\n'));
