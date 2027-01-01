# Aturan Pertarungan: Negeri Nalar

## Alur Giliran

Setiap giliran, pemain memilih dua hal:

1. **Jawaban**
2. **Alasan** yang mendukung jawaban tersebut

## Hasil Setiap Giliran

| Jawaban | Alasan | Hasil |
|---|---|---|
| Benar | Benar | **Serangan kuat.** Catat kompetensi sebagai dikuasai. |
| Benar | Salah | **Serangan lemah.** Tampilkan umpan balik tentang alasan yang tepat. |
| Salah | (apa pun) | **Penjaga menyerang.** Tampilkan umpan balik tentang langkah yang keliru. |

Pemain yang menebak jawaban benar dengan alasan salah tidak dianggap menguasai kompetensi tersebut.

## Sumber Daya

- **Fokus:** nyawa pemain. Jika habis, tidak ada *game over*. Pemain kembali ke titik simpan dengan satu petunjuk tambahan.
- **Nalar:** energi untuk kemampuan khusus. Bertambah dari jawaban benar yang beruntun, dan berkurang ketika digunakan.
- **Petunjuk:** tiga tingkat, diberikan sesuai permintaan pemain.
  1. Arah umum (apa yang perlu diperhatikan)
  2. Langkah pertama
  3. Contoh serupa yang sudah diselesaikan

Setiap petunjuk mengurangi bonus pada giliran tersebut, tetapi tidak menghentikan progres.

## Umpan Balik

- Setelah jawaban salah, tampilkan langkah penalaran yang seharusnya dipakai, dan tunjukkan di titik mana jalan pemain berbeda.
- Setelah jawaban benar dengan alasan lemah, jelaskan mengapa alasan tersebut kurang tepat.
- Jangan hanya menampilkan "jawaban benar" tanpa penjelasan.

## Pengulangan

- Soal yang sering salah masuk ke "Ingatan Kabut", yaitu pertanyaan singkat di awal sesi berikutnya.
- Soal yang sama tidak boleh muncul dua kali berturut-turut di pertarungan yang sama.

## Kemajuan Kompetensi

- Satu kompetensi dianggap dikuasai jika pemain menjawab benar dengan alasan benar pada tiga soal berbeda dari kompetensi tersebut, dalam dua sesi yang berbeda.
- Lencana diberikan setelah kompetensi dikuasai. Lencana tidak bisa dibeli.

## Catatan Desain

- Semua kunci jawaban dan alasan harus diverifikasi sebelum digunakan (lihat `qa/` jika sudah dibuat).
- Pilihan alasan yang salah harus berasal dari kesalahan umum, bukan dibuat asal, agar pemain belajar mengenali pola keliru.
