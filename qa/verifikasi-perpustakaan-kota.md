# Verifikasi Kunci: Perpustakaan Kota

**Tanggal:** 1 Januari 2027
**Pemeriksa:** Claude. Ini bukan pemeriksaan guru, dan soal Penjaga ditulis oleh pemeriksa yang sama.
**Cara memeriksa:** tiap pilihan jawaban dan alasan dibaca sebagai calon jawaban benar, lalu dicari pembelaannya dari teks. Misi 3 diuji dengan semua susunan lewat `node qa/periksa.mjs`.

## Hasil tiga misi

| Misi | Jawaban | Alasan | Hasil |
|---|---|---|---|
| 1. Papan Pengumuman yang Hilang | C, tunggal | **Semula ada dua yang bisa dibela** | Alasan diperbaiki |
| 2. Kabar Dari Dua Sumber | C, tunggal | A, tunggal | Kunci tetap, umpan balik diperbaiki |
| 3. Siapa yang Datang Paling Awal? | A, tunggal | A, tunggal | Kunci tetap, judul dan petunjuk diperbaiki |

Huruf di atas mengikuti `content/`. Di dalam permainan urutan pilihan diacak.

### Misi 1

- **Alasan B lama juga benar.** Bunyinya "kalimat itu menjelaskan seluruh isi teks", padahal umpan baliknya sendiri mendefinisikan gagasan utama seperti itu. Pemain yang memilih jawaban C dengan alasan B akan disalahkan tanpa sebab. Alasan B diganti.
- **Alasan C lama mengajarkan jalan pintas.** Alasan dan petunjuk 2 menunjuk "kalimat terakhir", sehingga anak bisa menyimpulkan bahwa gagasan utama selalu di akhir. Keduanya ditulis ulang agar bertumpu pada hubungan antarkalimat.
- Alasan A dan D lama adalah pernyataan yang benar tentang teks, hanya tidak relevan. Keduanya diganti dengan kekeliruan yang jelas.
- Kunci C dipendekkan, karena semula paling panjang dan mudah ditebak.

### Misi 2

- Umpan balik lama menyebut kata "hanya" sebagai tanda opini. "Hanya 12 anak datang" adalah fakta, jadi aturan itu bisa menyesatkan. Umpan balik dan petunjuk 2 diperbaiki.
- Judul menyebut "dua sumber", tetapi teks hanya memuat satu sumber. Judul belum diubah.

### Misi 3

- Dari 576 susunan (24 urutan datang × 24 pembagian buku), 3 cocok dengan teks. Di ketiganya Yoga datang paling awal dan membawa buku petualangan. Tiga pilihan lain tidak pernah benar.
- Urutan yang mungkin: Yoga, Rani, Sita, Bima; Yoga, Sita, Rani, Bima; atau Yoga, Sita, Bima, Rani.
- Judul lama, "Siapa yang Datang Terlambat?", menanyakan hal yang tidak bisa dijawab dari teks: yang terakhir bisa Bima atau Rani. Judul diganti.
- Petunjuk 3 lama (tiga kotak berlabel) adalah jenis teka-teki lain dan tidak diselesaikan. Diganti dengan contoh serupa yang selesai.

## Soal Penjaga Kutipan (baru)

Repo belum punya soal untuk Penjaga, jadi enam soal baru ditulis, dua per kompetensi. Menurut pemeriksaan ini tiap soal punya satu jawaban dan satu alasan benar, tetapi **belum ada orang kedua yang memeriksanya**.

### Pembacaan kedua (1 Januari 2027, oleh Claude)

Kesembilan soal dibaca ulang dan tiap pilihan salah dicoba dibela dari teks. Semua kunci tetap. Satu perbaikan: jawaban benar soal Penjaga 2 semula berbunyi "tidak buta karena matanya bisa melihat", yang hanya berputar pada hal yang sama. Kata "karena" dihapus.

## Yang masih perlu diperiksa guru

1. **Misi 1:** apakah guru setuju bahwa inti teks adalah usulan jam buka, bukan pojok baca? Ini soal yang paling bergantung pada penilaian.
2. **Misi 2:** apakah "hanya kegiatan seperti inilah yang benar-benar membuat anak mau membaca" pantas disebut opini? Bisa juga disebut klaim tanpa bukti. Cocokkan dengan istilah yang dipakai di sekolah.
3. **Enam soal Penjaga:** kunci, alasan, dan pengecohnya, terutama p5 (Lantai yang Basah), yang memakai "paling didukung", bukan "pasti benar".
4. **Tingkat bacaan** semua teks untuk usia 10–12 tahun.
5. **Umpan balik** tiap pilihan salah: apakah cocok dengan kekeliruan yang benar-benar dibuat siswa?

## Soal jurus (`content/soal-jurus.md`)

Soal singkat (termasuk 27 soal Pasar Angka, hitungannya sudah dicek ulang) ditulis Claude dan dibaca ulang oleh penulisnya sendiri. **Belum ada orang kedua yang memeriksa.** `node qa/periksa.mjs` hanya memeriksa struktur dan kecocokan dengan dokumen, bukan kebenaran isinya.

## Yang perlu diperiksa guru di Pasar Angka

Semua soal pasar (bertanda di `content/soal-jurus.md`), terutama:

1. Apakah panjang teks dan jumlah langkahnya sesuai usia 10–12 tahun (r8, k8, u7, v7).
2. Apakah hari kerja satu orang (r8) dan peluang (v9) sudah dikenal siswa.
3. Apakah r4, u2, u3, u6, k3, k4, k5, v5, dan v6, yang tidak diganti, sudah cukup menuntut penalaran.

## Yang perlu diperiksa guru di Laboratorium Alam

Semua 100 soal IPA (`h`, `z`, `g`, `y`, `t`, dan `ip`) di `content/soal-jurus.md`. Perhatikan istilah yang dipakai di sekolah (h3 tentang simbiosis, z2 tentang massa jenis, y1 tentang pembiasan) dan kesesuaian dengan usia 10–12 tahun.
