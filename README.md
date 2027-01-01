# Negeri Nalar

Game RPG edukasi untuk persiapan masuk SMP/MTs. Pemain membangun kemampuan berpikir (penalaran, literasi, logika, pemahaman konsep), bukan sekadar menghafal rumus atau definisi.

## Tujuan

- Melatih pemahaman konsep, penalaran (HOTS), literasi, dan logika melalui permainan.
- Menjaga rasa seru tanpa membuat belajar menjadi sekadar tebak-tebakan.
- Memberi umpan balik yang menjelaskan alur berpikir, bukan hanya benar atau salah.

**Sasaran pengguna:** anak usia sekitar 10–12 tahun (kelas 5–6 SD), dengan sesi 10–15 menit.

## Cakupan Prototipe

Prototipe pertama hanya mencakup:

- **Satu wilayah:** Perpustakaan Kota (literasi)
- **Tiga misi** dengan stimulus teks
- **Satu penjaga wilayah** (boss)
- **Sistem jawaban dua langkah** (jawaban dan alasan)
- **Tiga tingkat petunjuk**
- **Buku Kompetensi** untuk tiga keterampilan: menemukan gagasan utama, membedakan fakta dan opini, dan menarik kesimpulan

Wilayah lain (Pasar Angka, Menara Logika, Laboratorium Alam) masuk tahap berikutnya setelah prototipe diuji.

## Struktur Folder

```
negeri-nalar/
├── README.md           # Dokumen ini
├── docs/
│   ├── kerangka-rpg.md       # Konsep, dunia, dan struktur permainan
│   ├── kompetensi.md         # Daftar kompetensi dan indikatornya
│   └── aturan-pertarungan.md # Aturan giliran, sumber daya, dan petunjuk
├── content/
│   └── perpustakaan-kota.md  # Misi dan soal Penjaga untuk Perpustakaan Kota
├── prototipe/
│   └── index.html            # Permainan, satu berkas
└── qa/
    ├── verifikasi-perpustakaan-kota.md # Hasil pemeriksaan kunci
    └── periksa.mjs           # Pemeriksaan otomatis isi soal
```

## Cara Menjalankan

Buka `prototipe/index.html` di peramban ponsel atau komputer. Tidak perlu memasang apa pun. Kemajuan disimpan di peramban itu saja.

Prototipe dibuat sebagai satu berkas HTML, bukan Twine, karena aturan lencana, pengulangan, dan petunjuk lebih mudah ditulis dan diuji langsung.

Setelah mengubah soal, jalankan `node qa/periksa.mjs`.

Langkah berikutnya: uji ke 5–10 anak dari sasaran pengguna, lalu catat di mana mereka bingung atau bosan.

Jika prototipe berkembang menjadi game penuh, pilihan mesin (misalnya Godot atau HTML5) akan dicatat di `docs/`.

## Status

- [x] Kerangka RPG
- [x] Daftar kompetensi dan aturan pertarungan
- [x] Misi Perpustakaan Kota (draf)
- [ ] Verifikasi kunci jawaban oleh guru atau ahli materi
- [x] Pemeriksaan ulang kunci oleh Claude (`qa/`)
- [x] Prototipe yang bisa dimainkan
- [ ] Uji coba dengan anak
