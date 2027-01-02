// Memeriksa jeda, lanjut setelah ditutup, inti kabut, waktu baca, kostum, dan balon pesan.
// Jalankan dari folder utama repo: node qa/fitur.mjs
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true })).newPage();
const galat = []; p.on('pageerror', e => galat.push(e.message));
await p.route(/fonts\.g/, r => r.abort());
// Uji ini berjalan tanpa server.
await p.addInitScript(() => window.KCC_SERVER = { apiKey: '', db: '' });
const url = new URL('../prototipe/index.html', import.meta.url).href;
const cek = (ok, nama) => { console.log((ok ? 'OK     ' : 'GAGAL  ') + nama); if (!ok) process.exitCode = 1; };
const klik = t => p.locator('button:visible', { hasText: t }).first().click();
const S = () => p.evaluate(() => JSON.parse(JSON.stringify(window.NN.S)));

await p.goto(url); await p.click('#main');
await klik('Lanjut'); await klik('Tutup');
cek(await p.locator('.tokoh button').count() === 4, 'pemain baru memilih satu dari 4 tokoh');
await klik('Kilat'); cek((await S()).tokoh === 'raka', 'tokoh tersimpan');
await klik('Lanjut'); await klik('Tutup');
cek((await p.locator('#tujuan').textContent()) === 'Latihan: kalahkan 1 monster', 'tujuan pertama: latihan');

await p.click('#pesan'); await klik('Ayo semangat!'); await p.waitForTimeout(300);
await p.screenshot({ path: '/tmp/w/f-balon.png' });
await p.click('#jedab'); const t0 = (await S()).main; await p.waitForTimeout(800);
cek((await S()).main === t0 && await p.isVisible('#jeda'), 'jeda menghentikan permainan');
await p.screenshot({ path: '/tmp/w/f-jeda.png' }); await klik('Lanjutkan');

await p.evaluate(() => { const N = window.NN; N.S.koin = 60; N.perbarui(); });
await p.click('#tas'); await klik('Lemari Baju'); await klik('Jubah biru'); await klik('Topi petani');
cek((await S()).koin === 15 && (await S()).pakai.baju === 'biru', 'kostum dibeli dengan koin');
cek(await p.locator('button:visible', { hasText: 'Mahkota emas' }).isDisabled(), 'kostum lencana terkunci');
await p.screenshot({ path: '/tmp/w/f-lemari.png' }); await klik('Tutup');

// Tebas saja tidak bisa mengalahkan monster.
await p.evaluate(() => { const N = window.NN, e = N.musuh.find(m => m.id === 'pecahan'); N.masuk('hutan', e.x - .5, e.y); });
await p.waitForSelector('.jurus', { timeout: 15000 });
for (let i = 0; i < 6; i++) {
  await p.waitForSelector('.jurus'); await klik('Tebas');
  await p.waitForSelector('button.besar'); await p.locator('button.besar').dispatchEvent('pointerdown');
  await p.waitForSelector('button.besar:has-text("Tahan")'); await p.locator('button.besar').dispatchEvent('pointerdown');
  await p.evaluate(() => { window.NN.S.hp = 30; });
}
await p.waitForSelector('.jurus');
cek((await S()).laga?.hp === 1, 'musuh bertahan di 1 HP tanpa jurus');

await p.click('.jurus .lemah'); await p.waitForSelector('#isi .pil');
cek(await p.locator('#isi .pil button').first().isDisabled(), 'pilihan menunggu waktu baca');
const soal = (await S()).tunda;
await p.screenshot({ path: '/tmp/w/f-soal.png' });
await p.reload(); await p.click('#main'); await p.waitForSelector('.jurus');
cek((await S()).laga?.hp === 1, 'pertarungan dilanjutkan setelah ditutup');
await p.click('.jurus .lemah'); await p.waitForSelector('#isi .pil');
cek((await S()).tunda === soal, 'soal yang belum dijawab muncul lagi');
// Penjaga menolak sebelum latihan cukup, dan jurus harus bergiliran.
await p.reload(); await p.click('#main'); await p.waitForTimeout(500);
await p.evaluate(() => { const N = window.NN; N.S.laga = null; N.S.belajar = {}; N.S.bukti = {}; });
const keBos = () => p.evaluate(() => { const N = window.NN; N.masuk('pustaka', 11, 20); const e = N.musuh.find(m => m.id === 'bos'); N.masuk('pustaka', e.x, e.y + 1.2); });
for (let i = 0; i < 3 && await p.locator('.jurus').isVisible(); i++) await klik('Kabur');
await keBos(); await p.waitForTimeout(3500);
cek((await p.locator('#bicaraisi').innerText()).includes('belum bisa'), 'penjaga menolak sebelum latihan cukup');
await klik('Lanjut'); await klik('Lanjut'); await klik('Tutup');
await p.evaluate(() => { for (const k of ['L1', 'L2', 'L3']) window.NN.S.belajar[k] = { benar: 5, salah: 0, petunjuk: 0 }; window.NN.S.jurusLalu = 'L2'; });
await keBos(); await p.waitForSelector('.jurus', { timeout: 15000 });
cek(await p.locator('.jurus button', { hasText: 'Pisah Fakta' }).isDisabled() && await p.locator('.jurus button:not(:disabled)').count() === 2, 'jurus yang baru dipakai terkunci');

// Soal tidak berulang sampai satu materi habis, juga setelah game ditutup.
const ambil = n => p.evaluate(n => Array.from({ length: n }, () => { const s = window.NN.soalBerikut('V2'); window.NN.selesaiSoal(s); return s.id; }), n);
const total = await p.evaluate(() => window.NN.SEMUA.filter(s => s.komp === 'V2').length);
await p.evaluate(() => { window.NN.S.sudah = {}; window.NN.S.giliran = {}; window.NN.S.laga = null; });
const awal = await ambil(Math.floor(total / 2));
await p.waitForTimeout(5500); await p.reload(); await p.click('#main'); await p.waitForTimeout(500);
const sisa = await ambil(total - awal.length);
cek(new Set([...awal, ...sisa]).size === total, `${total} soal satu materi keluar tanpa berulang, juga setelah ditutup`);
// Semua dijawab salah pun tidak boleh berputar di soal yang itu-itu saja.
const putaranSalah = await p.evaluate(() => { const N = window.NN, n = N.SEMUA.filter(x => x.komp === 'V1').length, urut = []; for (let i = 0; i < n * 2; i++) { const q = N.soalBerikut('V1'); urut.push(q.id); N.selesaiSoal(q); } return { n, a: new Set(urut.slice(0, n)).size, b: new Set(urut.slice(n)).size, sambung: urut[n - 1] !== urut[n] }; });
cek(putaranSalah.a === putaranSalah.n && putaranSalah.b === putaranSalah.n && putaranSalah.sambung, 'soal salah tidak berulang sebelum semua soal materi keluar');
cek(await p.evaluate(() => { const N = window.NN; N.S.jurusLalu = null; N.S.belajar = { V1: { benar: 5 }, V2: { benar: 5 }, E1: { benar: 5 } }; N.S.bukti = {}; return N.materiBerikut('kata'); }) === 'E2', 'materi yang belum 5/5 didahulukan');
// Tiap gedung terkunci sampai 2 soal wilayahnya dijawab benar.
await p.reload(); await p.click('#main'); await p.waitForTimeout(500);
await p.evaluate(() => { const N = window.NN; N.S.laga = null; N.S.kenal = {}; N.S.izin = {}; N.masuk('hutan', 22.5, 3.6); });
await p.waitForSelector('#bicaraisi button:has-text("Jawab soal")');
cek((await p.locator('#bicaraisi').innerText()).includes('Pasar Angka terkunci') && (await S()).peta === 'hutan', 'gedung terkunci saat pertama didatangi');
await klik('Jawab soal');
for (let i = 0; i < 2; i++) {
  await p.waitForSelector(`#isi h3:has-text("soal ${i + 1} dari 2")`);
  for (let j = 0; j < 2; j++) {
    await p.waitForSelector('#isi .pil button:not(:disabled)');
    const t = await p.evaluate(() => { const N = window.NN, s = N.SEMUA.find(x => x.id === N.S.giliran[N.S.jurusLalu]); return [...s.jawaban, ...s.alasan].filter(x => x.k).map(x => x.t); });
    await p.evaluate(t => [...document.querySelectorAll('#isi .pil button')].find(b => t.includes(b.textContent)).click(), t);
    await p.waitForTimeout(600);
  }
}
await p.waitForTimeout(800);
cek((await S()).peta === 'niaga' && (await S()).izin.niaga === 2, '2 soal benar membuka gedung');
cek(/^p|^P/.test((await S()).jurusLalu), 'soal kunci sesuai wilayah');
// Monster di tiap wilayah hanya memakai jurus dari satu mata pelajaran.
const salah = await p.evaluate(() => {
  const mapel = { hutan: 'M', pustaka: 'L', niaga: 'P', alam: 'I', taman: 'VE', nusa: 'N', balai: '' };
  return Object.entries(window.NN.PETA).flatMap(([n, P]) => P.ak.filter(a => a.j === 'musuh').map(a => [n, a.id]))
    .filter(([n, id]) => { const d = window.NN.MUSUH[id]; return ![d.lemah, ...window.NN.KELOMPOK[d.set || 'dasar']].every(k => mapel[n].includes(k[0])); }).map(x => x.join(':'));
});
cek(!salah.length, 'jurus sesuai mata pelajaran wilayah ' + salah.join(' '));
cek(await p.evaluate(() => window.NN.PETA.hutan.ak.some(a => a.j === 'npc' && a.id === 'tika')), 'Tika ada di hutan');
// Tombol layar dan tombol tutup di pojok popup.
await p.click('#tutupx'); await p.evaluate(() => window.NN.masuk('hutan'));
for (const [nama, judul] of [['Lemari Baju', 'Lemari Baju'], ['Buku Kompetensi', 'Buku Kompetensi']]) {
  await p.click('#tas'); await klik(nama); const ada = await p.locator('#bicaraisi h2', { hasText: judul }).isVisible(); await p.click('#tutupx');
  cek(ada && await p.locator('#bicara').isHidden(), `${judul} dibuka dari Tas dan ditutup dengan ✕`);
}
await p.click('#jedab'); await p.click('#jedax'); cek(await p.locator('#jeda').isHidden(), 'layar jeda ditutup dengan ✕');
await p.click('#tas'); cek(/Catatan uji: \d+% waktu bermain/.test(await p.locator('#bicaraisi').textContent()), 'catatan uji tampil di Tas'); await p.click('#tutupx');
// Info kompetensi muncul setiap kali masuk wilayah.
for (let i = 0; i < 2; i++) {
  await p.evaluate(() => { window.NN.masuk('hutan', 15.5, 5.5); window.NN.misi('pustaka'); });
  cek(/Yang dilatih di sini/.test(await p.locator('#bicaraisi').textContent()), `kompetensi wilayah tampil saat masuk (ke-${i + 1})`); await p.click('#tutupx');
}
await p.click('#jedab'); await klik('Keluar'); await klik('Ke layar awal'); await p.waitForTimeout(800);
cek(await p.locator('#judul').isVisible(), 'tombol Keluar kembali ke layar awal');
cek(!galat.length, 'tanpa galat skrip ' + galat.join('; '));
await b.close();
