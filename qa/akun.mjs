// Memeriksa akun nama samaran, penyimpanan data belajar, main bareng, dan aturan keamanan di emulator Firebase.
// Jalankan: npx firebase-tools emulators:exec --project demo-kcc "node qa/akun.mjs"  (perlu Java dan Playwright)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const NS = 'demo-kcc-default-rtdb', DB = 'http://127.0.0.1:9000', AUTH = 'http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1';
const SERVER = { apiKey: 'uji', db: DB, ns: NS, auth: AUTH, token: 'http://127.0.0.1:9099/securetoken.googleapis.com/v1/token' };
const b = await chromium.launch(); const galat = [];
const url = new URL('../prototipe/index.html', import.meta.url).href;
const cek = (ok, nama) => { console.log((ok ? 'OK     ' : 'GAGAL  ') + nama); if (!ok) process.exitCode = 1; };
async function hp() {
  const p = await (await b.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true })).newPage();
  p.on('pageerror', e => galat.push(e.message));
  await p.route(/fonts\.g/, r => r.abort()); await p.addInitScript(s => window.KCC_SERVER = s, SERVER); await p.goto(url); return p;
}
const klik = (p, t) => p.locator('button:visible', { hasText: t }).first().click();
const admin = async (jalur) => (await fetch(`${DB}/${jalur}.json?ns=${NS}`, { headers: { authorization: 'Bearer owner' } })).json();
async function buat(p, pin) {
  await p.click('#main'); await klik(p, 'Buat akun baru');
  const nama = await p.locator('#bicaraisi h2').innerText();
  await p.fill('input[aria-label="PIN 6 angka"]', pin); await p.fill('input[aria-label="Ulangi PIN"]', pin); await klik(p, 'Buat akun');
  await klik(p, 'Lanjut'); await klik(p, 'Tutup'); await p.waitForSelector('.tokoh'); await klik(p, 'Bintang'); await klik(p, 'Lanjut'); await klik(p, 'Tutup');
  return nama;
}
await fetch(`${DB}/.json?ns=${NS}`, { method: 'DELETE', headers: { authorization: 'Bearer owner' } });
await fetch('http://127.0.0.1:9099/emulator/v1/projects/demo-kcc/accounts', { method: 'DELETE' });

const a = await hp(), c = await hp();
const namaA = await buat(a, '123456'), namaC = await buat(c, '654321');
const uidA = await a.evaluate(() => JSON.parse(localStorage.getItem('negeri-nalar-rpg-v1-akun')).uid);
await a.evaluate(() => { const N = window.NN; N.S.koin = 77; N.S.survei = { x: 'rahasia' }; });
await a.click('#jedab'); await a.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
await a.waitForTimeout(17000); await klik(a, 'Lanjutkan');
const d = await admin('pemain/' + uidA);
cek(d?.nama === namaA && JSON.parse(d.simpanan).koin === 77, 'kemajuan tersimpan di server dengan nama samaran');
cek(!d.simpanan.includes('rahasia'), 'jawaban survei tidak dikirim');

// HP lain, masuk dengan nama dan PIN yang sama.
const e = await hp(); await e.click('#main'); await klik(e, 'Sudah punya akun');
const [h, f, n] = namaA.split(' ');
await e.selectOption('select[aria-label="Hewan"]', h); await e.selectOption('select[aria-label="Sifat"]', f); await e.selectOption('select[aria-label="Angka"]', n);
await e.fill('input[aria-label="PIN 6 angka"]', '000000'); await klik(e, 'Masuk'); await e.waitForSelector('text=belum cocok');
cek(true, 'PIN salah ditolak');
await e.fill('input[aria-label="PIN 6 angka"]', '123456'); await klik(e, 'Masuk'); await e.waitForFunction(() => window.NN.S.koin === 77);
cek(true, 'kemajuan dilanjutkan di HP lain');

// Main bareng. Tanpa mengatur apa pun, dua pemain berakun saling terlihat di ruang umum.
await c.waitForTimeout(2500); await c.click('#tas'); await klik(c, 'Main bareng');
cek((await c.locator('#bicaraisi').innerText()).includes(namaA), 'saling terlihat otomatis di ruang umum'); await klik(c, 'Tutup');
await a.click('#tas'); await klik(a, 'Main bareng'); await klik(a, 'Buat ruang baru');
const kode = (await a.locator('#bicaraisi h2').innerText()).split(' ')[1]; await klik(a, 'Tutup');
await c.click('#tas'); await klik(c, 'Main bareng'); await c.fill('input[aria-label="Kode ruang"]', kode.toLowerCase()); await klik(c, 'Gabung');
await c.waitForTimeout(2500); await klik(c, 'Perbarui daftar');
cek((await c.locator('#bicaraisi').innerText()).includes(namaA), 'teman terlihat di ruang'); await klik(c, 'Tutup');
await a.click('#pesan'); await klik(a, 'Ayo semangat!'); await c.waitForTimeout(1200);
await c.screenshot({ path: process.env.FOTO || 'qa-bareng.png' });
await a.click('#tas'); await klik(a, 'Main bareng'); cek((await a.locator('#bicaraisi').innerText()).includes(namaC), 'saling terlihat');
await klik(a, 'Kembali ke ruang umum'); await klik(a, 'Tutup'); await a.waitForTimeout(800);
cek(Object.keys(await admin('ruang/' + kode) || {}).length === 1, 'keluar ruang menghapus jejak');

// Aturan keamanan: pemain lain dan data bebas ditolak.
const tok = await c.evaluate(async (s) => { const x = JSON.parse(localStorage.getItem('negeri-nalar-rpg-v1-akun')); return x; }, SERVER);
const coba = async (jalur, isi, metode = 'PUT') => (await fetch(`${DB}/${jalur}.json?ns=${NS}&auth=${tok.token}`, { method: metode, body: isi && JSON.stringify(isi) })).status;
cek(await coba('pemain/' + uidA, undefined, 'GET') === 401, 'data pemain lain tidak bisa dibaca');
const sah = { n: tok.nama, t: 'dara', m: 'hutan', x: 1, y: 1, w: { '.sv': 'timestamp' } };
cek(await coba(`ruang/${kode}/${tok.uid}`, sah) === 200, 'data ruang yang sah diterima');
cek(await coba(`ruang/${kode}/${tok.uid}`, { ...sah, n: 'Budi Santoso 12' }) === 401, 'nama di luar daftar ditolak');
cek(await coba(`ruang/${kode}/${tok.uid}`, { ...sah, teks: 'halo nomor saya' }) === 401, 'teks bebas ditolak');
cek(await coba('ruang', undefined, 'GET') === 401, 'daftar ruang tidak bisa diintip');

// Hapus akun.
await a.click('#tas'); await klik(a, 'Akun:'); await klik(a, 'Hapus akun'); await klik(a, 'Ya, hapus'); await a.waitForTimeout(2500);
cek(await admin('pemain/' + uidA) === null, 'hapus akun menghapus data di server');
cek(!galat.length, 'tanpa galat skrip ' + galat.join('; '));
await b.close();
