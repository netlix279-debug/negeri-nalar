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

## Penerapan di Prototipe

Dokumen ini belum menetapkan angka dan beberapa batasan. Prototipe memakai pilihan berikut, yang bisa diubah setelah uji coba:

- Fokus pemain 3. Kabut Penjaga 12. Serangan kuat bernilai 5, dikurangi 1 per petunjuk. Serangan lemah bernilai 1.
- Nalar bertambah 1 mulai jawaban benar kedua yang beruntun, paling banyak 5. Kemampuan "Sorot bukti" memakai 2 Nalar untuk menandai bagian penting teks.
- Jika Fokus habis, Fokus pulih dan pemain mendapat satu petunjuk gratis. Dalam pertarungan, kabut Penjaga juga pulih.
- Serangan kuat dicatat sebagai satu **bukti**, bukan langsung "dikuasai". Lencana mengikuti syarat di "Kemajuan Kompetensi".
- Hanya percobaan pertama suatu soal di tiap sesi yang dihitung sebagai bukti, supaya mengulang setelah membaca umpan balik tidak dianggap menguasai.
- Sesi baru dimulai setelah pemain memilih "Selesai untuk hari ini" atau berhenti selama 30 menit.
- Satu kali salah atau beralasan lemah sudah memasukkan soal ke Ingatan Kabut. Paling banyak dua soal muncul di awal sesi, tanpa mengurangi Fokus.
- Misi yang salah boleh langsung dicoba lagi dari peta. Larangan soal berulang berlaku dalam pertarungan Penjaga.
