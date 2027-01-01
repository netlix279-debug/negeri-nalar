// Memainkan game dari awal sampai tamat di peramban tanpa layar, dengan semua jawaban benar.
// Jalankan dari folder utama repo: node qa/main-otomatis.mjs  (memerlukan Playwright).
// Yang diperiksa: semua tujuan bisa dicapai, segel dan Penjaga bisa diselesaikan, tidak ada galat skrip.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true })).newPage();
const galat = [];
p.on('pageerror', e => galat.push(e.message));
await p.route(/fonts\.g/, r => r.abort());
// Uji ini berjalan tanpa server.
await p.addInitScript(() => window.KCC_SERVER = { apiKey: '', db: '' });
await p.goto(new URL('../prototipe/index.html', import.meta.url).href);
await p.click('#main');

const hasil = await p.evaluate(async () => {
  const N = window.NN, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const jeda = () => new Promise(r => setTimeout(r, 1));
  let jalanDetik = 0, laga = 0;
  N.cepat();

  // Menyelesaikan pertarungan, segel, dan kotak bicara sampai kembali menjelajah.
  async function beres() {
    for (let i = 0; i < 3000; i++) {
      if (N.mode === 'jelajah') return;
      await jeda();
      const wadah = N.mode === 'bicara' ? '#bicaraisi' : '#isi';
      const tombol = $$(wadah + ' button:not(:disabled)');
      if (!tombol.length) continue;
      const jurus = $('#isi .jurus .lemah:not(:disabled)') || $('#isi .jurus button:not(:disabled)');
      if (N.mode === 'laga' && jurus) {
        const ramuan = tombol.find(t => t.textContent.startsWith('Ramuan'));
        (N.S.hp < 12 && ramuan ? ramuan : jurus).click();
      } else if (N.mode !== 'bicara' && $('#isi .pil')) {
        const teks = $('#isi .teks')?.textContent || '';
        const kunci = N.SEMUA.filter(s => (s.teks || '') === teks)
          .flatMap(s => s.jawaban.concat(s.alasan).filter(x => x.k).map(x => x.t));
        tombol.find(t => kunci.includes(t.textContent))?.click();
      } else (tombol.find(t => t.textContent === 'Lanjut menjelajah') || tombol[0]).click();
    }
    throw new Error('macet di mode ' + N.mode + ': ' + $('#isi').textContent.slice(0, 200));
  }

  // Rute terpendek ke petak di sebelah sasaran. Semak dihitung bisa dilewati karena bisa ditebas.
  function rute(tx, ty) {
    const P = N.P, awal = [Math.floor(N.S.x), Math.floor(N.S.y)];
    const isi = new Set(P.ak.filter(a => a.j !== 'musuh' && !(N.S.ambil[a.kunci] && a.j !== 'peti'))
      .map(a => Math.floor(a.x) + ',' + Math.floor(a.y)));
    const dari = new Map([[awal.join(), null]]), antre = [awal];
    while (antre.length) {
      const [x, y] = antre.shift();
      if (Math.abs(x - tx) + Math.abs(y - ty) === 1) {
        const r = [];
        for (let k = x + ',' + y; k; k = dari.get(k)) r.unshift(k.split(',').map(Number));
        return r;
      }
      for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
        const k = nx + ',' + ny, c = P.b[ny]?.[nx];
        if (!dari.has(k) && !isi.has(k) && !'LXMNQRZVIEJF'.includes(c) && (N.lewat(nx, ny) || c === 'o')) {
          dari.set(k, x + ',' + y); antre.push([nx, ny]);
        }
      }
    }
    throw new Error(`tidak ada jalan di ${P.nama} dari ${awal} ke ${tx},${ty}`);
  }

  async function keArah(x, y) {
    const peta = N.S.peta;
    for (let i = 0; i < 90; i++) {
      await beres();
      if (N.S.peta !== peta) return true;
      const dx = x - N.S.x, dy = y - N.S.y, d = Math.hypot(dx, dy);
      if (d < .12) { N.joy.x = N.joy.y = 0; return true; }
      const m = Math.max(.25, Math.min(1, d * 6));
      N.joy.x = dx / d * m; N.joy.y = dy / d * m;
      N.langkah(1 / 30); jalanDetik += 1 / 30;
    }
    return false;
  }

  async function datangi(tx, ty) {
    for (let coba = 0; coba < 8; coba++) {
      let ok = true;
      for (const [x, y] of rute(tx, ty)) {
        if (N.P.b[y][x] === 'o' && !N.lewat(x, y)) {
          const d = Math.hypot(x + .5 - N.S.x, y + .5 - N.S.y);
          N.joy.x = (x + .5 - N.S.x) / d * .2; N.joy.y = (y + .5 - N.S.y) / d * .2;
          N.langkah(1 / 30); N.joy.x = N.joy.y = 0;
          for (let i = 0; i < 12; i++) N.langkah(1 / 30);
          N.aksi(); await beres();
        }
        if (!await keArah(x + .5, y + .5)) { ok = false; break; }
      }
      N.joy.x = N.joy.y = 0;
      if (ok) return;
    }
    throw new Error(`gagal mencapai ${tx},${ty} di ${N.P.nama}, posisi ${N.S.x.toFixed(1)},${N.S.y.toFixed(1)}`);
  }

  const cari = f => N.P.ak.filter(f);
  async function pakai(a) { await datangi(Math.floor(a.x), Math.floor(a.y)); N.aksi(); await beres(); }
  async function lawan(e) {
    for (let i = 0; i < 40 && N.musuh.includes(e); i++) {
      await datangi(Math.floor(e.x), Math.floor(e.y));
      await keArah(e.x, e.y); await beres();
    }
    if (N.musuh.includes(e)) throw new Error('musuh tidak terkalahkan: ' + e.id);
    laga++;
  }

  // Syarat latihan sebelum menantang penjaga diperiksa di qa/fitur.mjs; di sini dianggap sudah dipenuhi.
  for (const k of ['M1','L1','L2','L3','P1','P2','P3','P4','I1','I2','I3','I4','V1','V2','E1','E2','N1','N2','N3','N4']) N.S.belajar[k] = { benar: 5, salah: 0, petunjuk: 0 };
  await beres();
  await pakai(cari(a => a.id === 'wira')[0]);
  for (let i = 0; i < 4; i++) { const e = N.musuh.find(m => m.id === 'pecahan' && m.y > 8); if (e) await lawan(e); }
  for (const a of cari(a => a.j === 'peti' && a.y > 8)) await pakai(a);
  const raksasa = N.musuh.find(m => m.id === 'raksasa');
  if (raksasa) await lawan(raksasa);
  for (const a of cari(a => a.j === 'batu')) await pakai(a);
  if (N.S.batu !== 3) throw new Error('batu ' + N.S.batu);
  await datangi(14, 7); N.aksi(); await beres();
  if (!N.S.jembatan) throw new Error('jembatan belum pulih');
  for (const a of cari(a => a.j === 'peti' && a.y < 6)) await pakai(a);
  await datangi(15, 3); await keArah(15.5, 3.5); await beres();
  if (N.S.peta !== 'pustaka') throw new Error('belum masuk perpustakaan, di ' + N.S.x + ',' + N.S.y);
  const segel = ['m1', 'm2', 'm3'];
  for (let i = 0; i < 3; i++) {
    await pakai(cari(a => a.soal === segel[i])[0]);
    for (let c = 0; c < 4 && !N.S.segel[segel[i]]; c++) { await datangi(10, N.P.segel[i]); N.aksi(); await beres(); }
    if (!N.S.segel[segel[i]]) throw new Error('segel tertutup ' + segel[i]);
  }
  await lawan(N.musuh.find(m => m.id === 'bos'));
  for (let i = 0; i < 3; i++) { await new Promise(r => setTimeout(r, 100)); await beres(); }
  // Keluar perpustakaan, lewat gapura, lalu tamatkan Pasar Angka.
  async function pintu(huruf) {
    const y = N.P.b.findIndex(r => r.includes(huruf)), x = N.P.b[y].indexOf(huruf), peta = N.S.peta;
    await datangi(x, y); await keArah(x + .5, y + .5); await beres();
    if (N.S.peta === peta) throw new Error('pintu ' + huruf + ' tidak membawa ke mana pun');
  }
  await pintu('X');
  await pintu('M');
  if (N.S.peta !== 'niaga') throw new Error('belum di pasar: ' + N.S.peta);
  const pasar = ['s1', 's2', 's3'];
  for (let i = 0; i < 3; i++) {
    await pakai(cari(a => a.soal === pasar[i])[0]);
    for (let c = 0; c < 4 && !N.S.segel[pasar[i]]; c++) { await datangi(10, N.P.segel[i]); N.aksi(); await beres(); }
    if (!N.S.segel[pasar[i]]) throw new Error('segel tertutup ' + pasar[i]);
  }
  for (const a of cari(a => a.j === 'peti')) await pakai(a);
  await lawan(N.musuh.find(m => m.id === 'saudagar'));
  for (let i = 0; i < 3; i++) { await new Promise(r => setTimeout(r, 100)); await beres(); }
  await pintu('N');
  await pintu('Q');
  const alam = ['t1', 't2', 't3'];
  for (let i = 0; i < 3; i++) {
    await pakai(cari(a => a.soal === alam[i])[0]);
    for (let c = 0; c < 4 && !N.S.segel[alam[i]]; c++) { await datangi(10, N.P.segel[i]); N.aksi(); await beres(); }
    if (!N.S.segel[alam[i]]) throw new Error('segel tertutup ' + alam[i]);
  }
  for (const a of cari(a => a.j === 'peti')) await pakai(a);
  await lawan(N.musuh.find(m => m.id === 'profesor'));
  for (let i = 0; i < 3; i++) { await new Promise(r => setTimeout(r, 100)); await beres(); }
  await pintu('R');
  await pintu('Z');
  const taman = ['vs1', 'vs2', 'vs3'];
  for (let i = 0; i < 3; i++) {
    await pakai(cari(a => a.soal === taman[i])[0]);
    for (let c = 0; c < 4 && !N.S.segel[taman[i]]; c++) { await datangi(10, N.P.segel[i]); N.aksi(); await beres(); }
    if (!N.S.segel[taman[i]]) throw new Error('segel tertutup ' + taman[i]);
  }
  for (const a of cari(a => a.j === 'peti')) await pakai(a);
  await lawan(N.musuh.find(m => m.id === 'penyair'));
  for (let i = 0; i < 3; i++) { await new Promise(r => setTimeout(r, 100)); await beres(); }
  await pintu('V');
  await pintu('I');
  const nusa = ['ns1', 'ns2', 'ns3'];
  for (let i = 0; i < 3; i++) {
    await pakai(cari(a => a.soal === nusa[i])[0]);
    for (let c = 0; c < 4 && !N.S.segel[nusa[i]]; c++) { await datangi(10, N.P.segel[i]); N.aksi(); await beres(); }
    if (!N.S.segel[nusa[i]]) throw new Error('segel tertutup ' + nusa[i]);
  }
  for (const a of cari(a => a.j === 'peti')) await pakai(a);
  await lawan(N.musuh.find(m => m.id === 'raja'));
  for (let i = 0; i < 3; i++) { await new Promise(r => setTimeout(r, 100)); await beres(); }
  await pintu('E');
  await pintu('J');
  const sebelum = [N.S.xp, N.S.koin];
  for (const a of cari(a => a.j === 'cermin')) await pakai(a);
  if (Object.keys(N.S.survei).length !== 12) throw new Error('survei tercatat ' + Object.keys(N.S.survei).length);
  if (N.S.xp !== sebelum[0] || N.S.koin !== sebelum[1]) throw new Error('survei tidak boleh memberi hadiah');
  await pintu('F');
  return { pasarTamat: N.S.menang2, alamTamat: N.S.menang3, tamanTamat: N.S.menang4, nusaTamat: N.S.menang5, menang: N.S.menang, level: N.S.lv, koin: N.S.koin, lagaDisengaja: laga, soal: N.S.tanya,
    sempurna: N.S.benar, detikBerjalan: Math.round(jalanDetik), lencana: Object.keys(N.S.lencana) };
});
await b.close();
console.log(hasil, galat.length ? galat : 'tanpa galat skrip');
process.exit(hasil.menang === 1 && hasil.pasarTamat === 1 && hasil.alamTamat === 1 && hasil.tamanTamat === 1 && hasil.nusaTamat === 1 && !galat.length ? 0 : 1);
