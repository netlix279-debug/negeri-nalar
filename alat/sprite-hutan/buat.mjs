// Membuat prototipe/gambar-hutan.js (lembar sprite Hutan Angka) dari model 3D.
// Jalankan dari folder utama repo: npm i --no-save three esbuild && node alat/sprite-hutan/buat.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
const minta = createRequire(process.cwd() + '/');
const { chromium } = createRequire(import.meta.url)('playwright');
const hasil = minta('esbuild').buildSync({ entryPoints: ['alat/sprite-hutan/sprite.js'], bundle: true, format: 'iife', globalName: 'Lembar', write: false, nodePaths: [process.cwd() + '/node_modules'] });
const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage();
const galat = []; p.on('pageerror', e => galat.push(e.message));
await p.setContent(`<script>${hasil.outputFiles[0].text}</script>`);
if (galat.length) throw new Error(galat.join('\n'));
const s = await p.evaluate(() => Lembar.lembar());
fs.writeFileSync('prototipe/gambar-hutan.js', `// Dibuat oleh alat/sprite-hutan/buat.mjs. Jangan disunting langsung.\nwindow.KCC_HUTAN={url:'${s.url}',peta:${JSON.stringify(s.peta)}};\n`);
fs.writeFileSync('/tmp/lembar.webp', Buffer.from(s.url.split(',')[1], 'base64'));
console.log(s.jumlah, 'sprite,', s.ukuran.join('x'), Math.round(s.url.length / 1024), 'KB');
await b.close();
