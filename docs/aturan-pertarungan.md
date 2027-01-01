# Aturan Pertarungan: Kota Cerdas Ceria

## Yang berubah dari aturan awal

- Pemain tidak wajib menjawab soal tiap giliran. **Tebas** adalah serangan tanpa soal, tetapi tidak bisa menghabisi musuh: HP musuh tertahan di 1 sampai minimal satu jurus dijawab benar di pertarungan itu.
- Alasan ditanyakan hanya setelah jawaban benar, dengan dua pilihan.
- **Fokus** diganti HP, dan **Nalar** menjadi pengisi jurus Hantaman.
- "Sorot bukti" dihapus. Petunjuk tinggal satu tingkat pada soal jurus (soal misi dan Penjaga tetap tiga).

## Giliran

Pilih satu: **Tebas**, **jurus**, **Tangkis** (level 2), **Hantaman** (level 3), **Ramuan**, atau **Kabur**.

| Pilihan | Hasil |
|---|---|
| Tebas | Ketuk saat penanda di zona: sempurna 1,9× Attack, kena 1,2×, meleset 0,7× |
| Jurus, jawaban salah | Tidak ada serangan. Umpan balik muncul, musuh membalas |
| Jurus, jawaban benar, alasan belum | Serangan 3× Attack jika cocok dengan kelemahan (1,5× jika tidak), musuh membalas |
| Jurus, jawaban dan alasan benar | Serangan yang sama ditambah kombo 1× Attack, dan musuh tidak membalas |

Saat musuh menyerang, pemain mengetuk **Tahan**: sempurna menggagalkan serangan, kena mengurangi separuhnya.

Setiap petunjuk mengurangi kekuatan jurus 20%, dan jawaban dengan petunjuk tidak dihitung sebagai bukti penguasaan.

## Angka

- Level tertinggi 16.
- Jurus mengikuti wilayah: Hutan Angka matematika (Belah Pecahan), Perpustakaan Kota literasi (tiga jurus), Pasar Angka matematika, Laboratorium Alam IPA, Taman Kata bahasa, Kerajaan Nusantara IPS.
- HP 30, bertambah 6 per level. Attack 5, bertambah 2 per level.
- Menyergap (menebas monster di peta) memotong 25% HP musuh.
- Penjaga Kutipan hanya menerima 25% kerusakan dari Tebas.
- Segel: salah menjawab mengurangi 4 HP (tidak sampai 0) dan segel tetap tertutup.
- Ramuan memulihkan 20 HP, harga 8 koin. Pedang 30 koin (+3 Attack). Perisai 25 koin (serangan musuh −2).
- HP habis: Pemain kembali ke api unggun dengan HP penuh. Level dan barang tetap.

## Agar semua materi dikerjakan

- Jurus yang baru dipakai terkunci sampai jurus lain dipakai. Hutan Angka hanya punya satu jurus, jadi tidak dikunci.
- Penjaga wilayah (dan Raksasa Pecahan) baru bisa ditantang setelah setiap materinya dijawab benar beserta alasannya minimal 5 kali.
- Kemajuan per materi ada di **Tas → Buku Kompetensi**.
- Semua gedung terbuka sejak awal dan jembatan sudah utuh. Batu Angka menjadi misi tambahan di Hutan Angka (hadiah 30 koin).

## Agar soal tidak dilewati

- Pilihan jawaban dan alasan baru bisa diketuk setelah waktu baca (1,2 sampai 5 detik, menurut panjang teks).
- Setelah jawaban salah, tombol Lanjut menunggu 2,5 detik.
- Jika permainan ditutup di tengah pertarungan, pertarungan dilanjutkan dan soal yang belum dijawab muncul lagi saat jurus itu dipilih.
- Kabur tetap boleh, tanpa XP atau koin.

## Jeda, tokoh, dan kostum

- Tombol **Jeda** menghentikan peta dan adu ketepatan, serta menyimpan. Permainan juga terjeda saat layar ditinggalkan.
- Tokoh: Kilat dan Bara (laki-laki), Bintang dan Rimba (perempuan). Kostum berganti mengikuti wilayah. Nama tidak diketik sendiri.
- **Pesan** menampilkan balon berisi kalimat siap pilih, tanpa ketik bebas.
- **Lemari Baju** (dari Tas atau Toko Bu Sari): kaos, topi, dan aksesori dibeli dengan koin, dua mahkota dibuka dengan lencana. Hanya tampilan, tanpa uang asli atau kotak acak.

## Umpan balik

- Jawaban salah selalu disertai penjelasan langkah yang keliru.
- Alasan yang lemah dijelaskan, lalu ditunjukkan alasan yang lebih kuat.

## Pengulangan dan lencana

- Soal diambil acak dari semua soal materi, termasuk soal panjang Perpustakaan. Segel dan Penjaga tidak lagi punya soal tetap.
- Soal yang sudah keluar, benar atau salah, baru masuk undian lagi setelah semua soal materi itu habis.
- Kelemahan monster biasa dan soal gerbang mengikuti materi yang belum 5/5 dan paling jarang muncul.
- Lencana: tiga soal berbeda dari satu kompetensi dijawab benar beserta alasannya, tanpa petunjuk, dalam dua sesi berbeda. Hanya percobaan pertama tiap sesi yang dihitung.
- Sesi baru dimulai jika permainan dibuka lagi setelah berhenti 30 menit.

## Catatan desain

- Semua kunci jawaban dan alasan harus diverifikasi sebelum digunakan (lihat `qa/`).
- Pilihan yang salah harus berasal dari kesalahan umum.
