// Build: src/app/*.js (in file-name order) + src/i18n/{th,en}/*.json + src/styles/*.css -> dist/index.html
// The app code was recovered from the live page on 28 Dec 2026; React 19.2.8 comes from node_modules.
import { createRequire } from 'module';
import fs from 'fs';
const require = createRequire('/opt/npm-tools/node_modules/');
const esbuild = require('esbuild');
const ls = (d) => fs.readdirSync(d).filter((f) => !f.startsWith('.')).sort().map((f) => d + '/' + f);
const i18n = (lang) => JSON.stringify(Object.assign({}, ...ls('src/i18n/' + lang).map((f) => JSON.parse(fs.readFileSync(f, 'utf8')))));

const src = ls('src/app').map((f) => fs.readFileSync(f, 'utf8')).join('')
  .replace('__I18N_EN__', () => i18n('en'))
  .replace('__I18N_TH__', () => i18n('th'));
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/.entry.js', src);
const result = await esbuild.build({
  entryPoints: ['dist/.entry.js'], bundle: true, write: false, format: 'iife', target: 'es2019',
  minify: process.argv.includes('--min'), legalComments: 'none',
  nodePaths: ['/opt/npm-tools/node_modules'], define: { 'process.env.NODE_ENV': '"production"' }, logLevel: 'warning',
});
const js = result.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
const css = ls('src/styles').map((f) => fs.readFileSync(f, 'utf8')).join('');
const html = fs.readFileSync('src/index.html', 'utf8').replace('/*__CSS__*/', () => css).replace('/*__JS__*/', () => js);
fs.writeFileSync('dist/index.html', html);
console.log('dist/index.html', (html.length / 1024).toFixed(0) + ' KB');
