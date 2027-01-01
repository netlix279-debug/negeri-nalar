# Membuat ulang content/soal-jurus.md dari prototipe/index.html. Jalankan dari folder utama: python3 qa/buat-dokumen.py
import json,re
h=open('prototipe/index.html').read()
q=json.loads(re.search(r'id="soal-singkat">([\s\S]*?)</script>',h).group(1))
out=["# Soal Jurus","","Soal singkat yang muncul saat pemain memakai jurus atau membuka segel pasar, laboratorium, taman, dan kerajaan. Semua ditulis Claude dan **belum diperiksa guru**. Pemeriksaan oleh Claude ada di `qa/`.","","Isi dokumen ini sama dengan data `soal-singkat` di `prototipe/index.html`. Jika salah satu diubah, ubah juga yang lain, lalu jalankan `node qa/periksa.mjs`.","","Tanda ✔ adalah kunci. Teks dalam kurung adalah umpan balik yang dilihat pemain. Urutan pilihan diacak di dalam permainan. Level MOTS berarti menerapkan konsep, HOTS berarti menalar dua langkah atau lebih; label ini perkiraan Claude."]
for k,n in [('M1','Hutan Angka: Belah Pecahan'),('L1','Perpustakaan: Sorot Inti (gagasan utama)'),('L2','Perpustakaan: Pisah Fakta (fakta dan opini)'),('L3','Perpustakaan: Tarik Simpul (kesimpulan)'),('P1','Pasar: Timbang Banding (perbandingan, skala, persen, FPB dan KPK)'),('P2','Pasar: Ukur Lahan (keliling, luas, volume, sudut)'),('P3','Pasar: Langkah Kilat (jarak, waktu, kecepatan)'),('P4','Pasar: Baca Pola (data, pola, peluang, bilangan)'),('I1','Laboratorium: Jaring Kehidupan (makhluk hidup)'),('I2','Laboratorium: Nyala Kalor (zat dan kalor)'),('I3','Laboratorium: Hentak Gaya (gaya, pesawat sederhana)'),('I4','Laboratorium: Kilat Cahaya (cahaya, listrik, bumi dan tata surya)'),('V1','Taman Kata: Cermin Makna (sinonim, antonim, kosakata dalam konteks)'),('V2','Taman Kata: Rantai Analogi (analogi, golongan kata, urutan)'),('E1','Taman Kata: Word Spark (kosakata Bahasa Inggris)'),('E2','Taman Kata: Sentence Shield (kalimat dan bacaan Bahasa Inggris)'),('N1','Kerajaan Nusantara: Peta Buana (peta, wilayah, alam)'),('N2','Kerajaan Nusantara: Jejak Sejarah (kerajaan dan kemerdekaan)'),('N3','Kerajaan Nusantara: Roda Niaga (kegiatan ekonomi)'),('N4','Kerajaan Nusantara: Tali Warga (hidup bermasyarakat)')]:
    out+=["",f"## {n}"]
    for s in [x for x in q if x['komp']==k]:
        out+=["",f"### {s['id']}{' · '+s['lv'] if s.get('lv') else ''} [perlu diperiksa guru]",""]
        if s['teks']: out+=[f"> {s['teks']}",""]
        out+=[f"**Soal:** {s['soal']}",""]
        for j,key in (("Jawaban","jawaban"),("Alasan","alasan")):
            out+=[f"{j}:",""]+[f"- ✔ {p['t']}" if p.get('k') else f"- {p['t']} *({p['n']})*" for p in s[key]]+[""]
        out+=[f"**Petunjuk:** {s['petunjuk']}"]
open('content/soal-jurus.md','w').write('\n'.join(out)+'\n')
