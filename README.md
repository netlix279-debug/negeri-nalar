# Kota Cerdas Ceria

Game RPG edukasi untuk persiapan masuk SMP/MTs. Pemain membangun kemampuan berpikir (penalaran, literasi, logika, pemahaman konsep), bukan sekadar menghafal rumus atau definisi.

## Tujuan

- Melatih pemahaman konsep, penalaran (HOTS), literasi, dan logika melalui permainan.
- Menjaga rasa seru tanpa membuat belajar menjadi sekadar tebak-tebakan.
- Memberi umpan balik yang menjelaskan alur berpikir, bukan hanya benar atau salah.

**Sasaran pengguna:** anak usia sekitar 10–12 tahun (kelas 5–6 SD), dengan sesi 10–15 menit.

## Cakupan Prototipe

- **Enam wilayah yang dijelajahi:** Hutan Angka, Perpustakaan Kota, serta Pasar Angka, Laboratorium Alam, Taman Kata, dan Kerajaan Nusantara (terbuka setelah Penjaga Kutipan kalah)
- **Kontrol sentuh:** arah di kiri bawah, tombol aksi dan lari di kanan bawah
- **Pertarungan:** tebasan dengan ketukan tepat waktu, atau jurus berupa soal singkat
- **Balai Cermin:** survei karakter tanpa benar-salah (`docs/survei-karakter.md`), perlu ditinjau psikolog atau guru BK
- **Tiga segel** berisi soal acak, dan **satu penjaga wilayah**
- **Level, koin, toko, dan barang**
- **600 soal:** 591 soal singkat, 3 soal misi, 6 soal Penjaga

## Struktur Folder

```
negeri-nalar/
├── docs/                 # Konsep, kompetensi, aturan pertarungan
├── content/
│   ├── perpustakaan-kota.md  # Soal misi (segel) dan Penjaga
│   └── soal-jurus.md         # Soal singkat untuk jurus
├── prototipe/index.html  # Permainan, satu berkas
└── qa/
    ├── verifikasi-perpustakaan-kota.md
    ├── periksa.mjs       # Memeriksa isi soal
    └── main-otomatis.mjs # Memainkan game sampai tamat
```

## Cara Menjalankan

Buka `prototipe/index.html` di peramban HP (tegak atau mendatar) atau komputer. Di komputer: tombol panah atau WASD, spasi untuk aksi, Shift untuk lari. Kemajuan disimpan di peramban itu saja.

Setelah mengubah soal, jalankan `node qa/periksa.mjs`. Setelah mengubah peta atau aturan, jalankan `node qa/main-otomatis.mjs` dan `node qa/fitur.mjs`. Akun dan main bareng: lihat `docs/server.md`.

## Status

- [x] Prototipe yang bisa dimainkan di layar sentuh
- [x] Pemeriksaan kunci oleh Claude (`qa/`)
- [ ] Verifikasi kunci jawaban oleh guru atau ahli materi
- [ ] Uji coba di HP sungguhan dengan 5–10 anak, termasuk porsi waktu bermain dan soal
