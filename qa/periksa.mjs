// Pemeriksaan isi soal. Jalankan dari folder utama repo: node qa/periksa.mjs
// Skrip ini memeriksa struktur, logika misi 3, hitungan p6, dan kecocokan dengan content/.
// Skrip ini TIDAK menggantikan penilaian guru atas misi 1, misi 2, dan soal Penjaga.
import { readFileSync } from 'node:fs';
const html = readFileSync(new URL('../prototipe/index.html', import.meta.url), 'utf8');
const md = readFileSync(new URL('../content/perpustakaan-kota.md', import.meta.url), 'utf8');
const soal = JSON.parse(html.match(/id="soal">([\s\S]*?)<\/script>/)[1]);
let gagal = 0;
const cek = (ok, pesan) => { if (!ok) { gagal++; console.log('GAGAL  ' + pesan); } };

for (const s of soal) {
  for (const jenis of ['jawaban', 'alasan']) {
    const p = s[jenis];
    cek(p.length === 4 && p.filter(x => x.k).length === 1, `${s.id}: ${jenis} harus 4 pilihan dengan 1 kunci`);
    cek(new Set(p.map(x => x.t)).size === 4, `${s.id}: ada ${jenis} kembar`);
    cek(p.every(x => x.k || x.n), `${s.id}: ${jenis} salah tanpa umpan balik`);
  }
  cek(s.petunjuk.length === 3, `${s.id}: petunjuk harus 3`);
  for (const b of [s.bukti].flat()) cek(s.teks.includes(b), `${s.id}: bukti tidak ada dalam teks: ${b}`);
  const isi = [s.judul, s.teks, s.soal, s.umpan, s.ucap, ...s.petunjuk, ...[...s.jawaban, ...s.alasan].flatMap(x => [x.t, x.n])];
  for (const t of isi.filter(Boolean)) cek(md.includes(t), `${s.id}: tidak sama dengan content/: ${t}`);
}

// Misi 3: susun semua urutan datang x semua pembagian buku, lalu saring dengan keterangan teks.
const permutasi = a => a.length ? a.flatMap((x, i) => permutasi([...a.slice(0, i), ...a.slice(i + 1)]).map(r => [x, ...r])) : [[]];
const nama = ['Rani', 'Bima', 'Sita', 'Yoga'], buku = ['sejarah', 'petualangan', 'puisi', 'lain'];
let semua = 0; const cocok = [];
for (const u of permutasi(nama)) for (const b of permutasi(buku)) {
  semua++;
  const ke = n => u.indexOf(n), bawa = n => b[nama.indexOf(n)];
  if (bawa('Rani') !== 'sejarah' && bawa(u[0]) === 'petualangan' && ke('Sita') < ke('Bima') && ke('Sita') !== 0
    && ke('Rani') > ke('Yoga') && bawa('Bima') === 'puisi') cocok.push({ u, bawa });
}
const pilihan = soal.find(s => s.id === 'm3').jawaban.map(x => {
  const [, n, k] = x.t.match(/^(\w+) datang paling awal dan membawa buku (\w+)\.$/);
  return { ...x, benar: cocok.filter(c => c.u[0] === n && c.bawa(n) === k).length };
});
console.log(`Misi 3: ${cocok.length} dari ${semua} susunan cocok dengan teks.`);
for (const p of pilihan) console.log(`  ${p.benar}/${cocok.length}  ${p.t}`);
console.log('  Urutan yang mungkin: ' + [...new Set(cocok.map(c => c.u.join(' > ')))].join(' | '));
cek(cocok.length > 0 && pilihan.every(p => p.benar === (p.k ? cocok.length : 0)), 'm3: kunci harus selalu benar dan pengecoh selalu salah');

// p6: angka dibaca dari teksnya.
const [lalu, ini] = soal.find(s => s.id === 'p6').teks.split('Minggu ini').map(t => Object.fromEntries([...t.matchAll(/(\d+) buku (\w+)/g)].map(m => [m[2], +m[1]])));
cek(Object.keys(lalu).filter(k => ini[k] > lalu[k]).join() === 'sains' && ini.cerita === lalu.cerita && ini.sejarah === lalu.sejarah, 'p6: hanya sains yang boleh naik');
cek(ini.cerita > ini.sains, 'p6: sains tidak boleh terbanyak');

// Soal jurus: struktur dan kecocokan dengan content/soal-jurus.md.
const singkat = JSON.parse(html.match(/id="soal-singkat">([\s\S]*?)<\/script>/)[1]);
const mdJurus = readFileSync(new URL('../content/soal-jurus.md', import.meta.url), 'utf8');
for (const s of singkat) {
  for (const [jenis, n] of [['jawaban', 3], ['alasan', 2]]) {
    const p = s[jenis];
    cek(p.length === n && p.filter(x => x.k).length === 1, `${s.id}: ${jenis} harus ${n} pilihan dengan 1 kunci`);
    cek(new Set(p.map(x => x.t)).size === n, `${s.id}: ada ${jenis} kembar`);
    cek(p.every(x => x.k || x.n), `${s.id}: ${jenis} salah tanpa umpan balik`);
  }
  for (const t of [s.teks, s.soal, s.petunjuk, ...[...s.jawaban, ...s.alasan].flatMap(x => [x.t, x.n])].filter(Boolean))
    cek(mdJurus.includes(t), `${s.id}: tidak sama dengan content/soal-jurus.md: ${t}`);
}
// Enam wilayah masing-masing 100 soal, campuran MOTS dan HOTS, teks tidak kembar.
const semuaSoal = [...soal, ...singkat];
for (const [huruf, nama] of [['L', 'Perpustakaan'], ['P', 'Pasar'], ['I', 'Alam'], ['VE', 'Taman'], ['N', 'Nusantara'], ['M', 'Hutan']]) {
  const w = semuaSoal.filter(s => huruf.includes(s.komp[0]));
  cek(w.length === 100, `${nama}: ${w.length} soal, seharusnya 100`);
  for (const lv of ['MOTS', 'HOTS']) cek(w.filter(s => s.lv === lv).length >= 40, `${nama}: soal ${lv} minimal 40`);
  console.log(`${nama}: ${w.filter(s => s.lv === 'MOTS').length} MOTS, ${w.filter(s => s.lv === 'HOTS').length} HOTS.`);
  const p = w.filter(s => s.jawaban.every(x => x.k || x.t.length < s.jawaban.find(y => y.k).t.length));
  console.log(`${nama}: kunci jawaban paling panjang pada ${p.length} dari ${w.length} soal.`);
}
const teks = semuaSoal.map(s => s.teks).filter(Boolean);
cek(new Set(teks).size === teks.length, 'ada teks soal kembar');
cek(new Set([...soal, ...singkat].map(s => s.id)).size === soal.length + singkat.length, 'ada id soal kembar');

// Survei karakter: tidak boleh punya kunci, dan isinya harus sama dengan docs/survei-karakter.md.
const survei = JSON.parse(html.match(/id="survei">([\s\S]*?)<\/script>/)[1]);
const mdSurvei = readFileSync(new URL('../docs/survei-karakter.md', import.meta.url), 'utf8');
for (const s of survei) {
  cek(s.pilihan.every(p => typeof p === 'string') && s.k === undefined, `${s.id}: survei tidak boleh punya kunci`);
  for (const t of [s.teks, ...s.pilihan]) cek(mdSurvei.includes(t), `${s.id}: tidak sama dengan docs/survei-karakter.md: ${t}`);
}

// Isyarat panjang: kunci yang selalu paling panjang mudah ditebak tanpa berpikir.
for (const jenis of ['jawaban', 'alasan']) {
  const n = soal.filter(s => s[jenis].every(x => x.k || x.t.length < s[jenis].find(y => y.k).t.length)).map(s => s.id);
  console.log(`Kunci ${jenis} paling panjang pada ${n.length} dari ${soal.length} soal: ${n.join(', ')}`);
}
console.log(gagal ? `${gagal} pemeriksaan gagal.` : `Semua pemeriksaan lolos untuk ${soal.length + singkat.length} soal.`);
process.exit(gagal ? 1 : 0);
