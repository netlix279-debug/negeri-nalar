# Soal Jurus

Soal singkat yang muncul saat pemain memakai jurus. Semua ditulis Claude dan **belum diperiksa guru**.

Isi dokumen ini sama dengan data `soal-singkat` di `prototipe/index.html`. Jika salah satu diubah, ubah juga yang lain, lalu jalankan `node qa/periksa.mjs`.

Tanda ✔ adalah kunci. Teks dalam kurung adalah umpan balik yang dilihat pemain. Urutan pilihan diacak di dalam permainan. Alasan hanya ditanyakan jika jawaban benar, dengan dua pilihan.

## Belah Pecahan (pecahan)

### a1

> Pizza A dibagi 4 potong sama besar. Pizza B dibagi 8 potong sama besar. Ukuran kedua pizza sama.

**Soal:** Potongan mana yang lebih besar?

Jawaban:

- ✔ Satu potong pizza A
- Satu potong pizza B *(Angka 8 memang lebih besar, tetapi artinya pizza dibagi lebih banyak.)*
- Sama besar *(Ukuran pizzanya sama, tetapi jumlah potongannya berbeda.)*

Alasan:

- ✔ Makin sedikit pembagiannya, makin besar tiap potong.
- Pecahan dengan angka lebih kecil selalu lebih besar. *(Coba 1/4 dan 3/4. Angka 1 lebih kecil, tetapi 1/4 bukan yang lebih besar.)*

**Petunjuk:** Bayangkan satu kue dibagi untuk 2 orang, lalu untuk 10 orang.

### a2

> Botol Rani terisi 1/2. Botol Yoga terisi 2/4. Botol mereka sama besar.

**Soal:** Isi botol siapa yang lebih banyak?

Jawaban:

- ✔ Sama banyak
- Rani *(2/4 berarti 2 dari 4 bagian. Itu tepat setengah.)*
- Yoga *(Angka 2 dan 4 lebih besar, tetapi perbandingannya sama dengan 1 dan 2.)*

Alasan:

- ✔ 2 adalah setengah dari 4.
- Botolnya sama besar, jadi isinya pasti sama. *(Botol yang sama besar bisa berisi air yang berbeda banyaknya.)*

**Petunjuk:** Gambar botol dengan 4 garis bagian. Isi 2 bagian. Setinggi apa airnya?

### a3

> Dara mengisi lentera 1/2 penuh, lalu menambah 1/4 lagi.

**Soal:** Berapa isi lentera sekarang?

Jawaban:

- ✔ 3/4
- 2/6 *(Pembilang dan penyebut tidak dijumlahkan langsung. 2/6 malah lebih sedikit dari 1/2.)*
- 1/6 *(1/6 lebih sedikit dari 1/2, padahal isinya baru saja ditambah.)*

Alasan:

- ✔ 1/2 sama dengan 2/4, lalu ditambah 1/4.
- 1 + 1 di atas, 2 + 4 di bawah. *(Cara itu menghasilkan 2/6, bukan 3/4.)*

**Petunjuk:** Ubah 1/2 menjadi perempatan dulu.

### a4

> Kamu punya 12 koin dan memakai 1/3 bagiannya untuk membeli ramuan.

**Soal:** Berapa sisa koinmu?

Jawaban:

- ✔ 8 koin
- 4 koin *(4 adalah koin yang dipakai, bukan sisanya.)*
- 9 koin *(1/3 bagian tidak berarti 3 koin.)*

Alasan:

- ✔ Sepertiga dari 12 adalah 4, lalu 12 dikurangi 4.
- 12 dikurangi 3, lalu dikurangi 1. *(Hasilnya kebetulan 8. Untuk 30 koin, cara ini memberi 26, padahal sisanya 20.)*

**Petunjuk:** Bagi 12 koin menjadi 3 tumpukan yang sama. Satu tumpukan dipakai.

### a5

> Tiga peti terisi koin: peti A 2/3 penuh, peti B 2/5 penuh, peti C 2/9 penuh. Ukuran peti sama.

**Soal:** Peti mana yang paling penuh?

Jawaban:

- ✔ Peti A
- Peti B *(Semuanya 2 bagian, tetapi seperlima lebih kecil daripada sepertiga.)*
- Peti C *(Dibagi 9 berarti tiap bagiannya lebih kecil.)*

Alasan:

- ✔ Sama-sama 2 bagian, dan sepertiga adalah bagian terbesar.
- Penyebut terkecil selalu paling besar, berapa pun pembilangnya. *(Coba 1/3 dan 4/5. Penyebut 3 lebih kecil, tetapi 4/5 lebih besar.)*

**Petunjuk:** Jumlah bagiannya sama, yaitu 2. Bandingkan besar tiap bagian.

### a6

> Panjang jembatan 10 meter. Baru 3/5 bagiannya yang selesai.

**Soal:** Berapa meter yang sudah selesai?

Jawaban:

- ✔ 6 meter
- 3 meter *(3 adalah jumlah bagian, bukan jumlah meter.)*
- 4 meter *(Itu panjang yang belum selesai.)*

Alasan:

- ✔ Tiap seperlima panjangnya 2 meter, dan ada 3 bagian.
- 3/5 lebih dari setengah, jadi pasti 6 meter. *(Lebih dari setengah baru berarti lebih dari 5 meter. Itu belum menentukan 6 meter.)*

**Petunjuk:** Bagi 10 meter menjadi 5 bagian yang sama. Berapa meter satu bagian?

### a7

> Bima makan 1/4 kue kecil. Sita makan 1/4 kue yang jauh lebih besar.

**Soal:** Siapa yang makan kue lebih banyak?

Jawaban:

- ✔ Sita
- Bima *(Kue Bima lebih kecil, jadi seperempatnya juga lebih kecil.)*
- Sama banyak *(Pecahannya sama, tetapi ukuran kuenya berbeda.)*

Alasan:

- ✔ Seperempat dari kue yang lebih besar juga lebih besar.
- 1/4 selalu berarti jumlah yang sama. *(Jika begitu, keduanya makan sama banyak. Besar 1/4 bergantung pada ukuran utuhnya.)*

**Petunjuk:** Bayangkan seperempat kue mangkuk dan seperempat kue pengantin.

### a8

> Kamu sudah menjelajahi 0,5 bagian dari peta.

**Soal:** Pecahan mana yang sama nilainya dengan 0,5?

Jawaban:

- ✔ 1/2
- 1/5 *(1/5 sama dengan 0,2.)*
- 5/100 *(5/100 sama dengan 0,05.)*

Alasan:

- ✔ 0,5 berarti 5 dari 10 bagian, yaitu setengah.
- Ada angka 5, jadi pecahannya memakai angka 5. *(Dengan cara itu kamu akan memilih 1/5, padahal 1/5 sama dengan 0,2.)*

**Petunjuk:** Angka pertama di belakang koma berarti persepuluhan.

## Sorot Inti (gagasan utama)

### b1

> Kucing perpustakaan suka tidur di rak. Ia juga mengejar bola kertas. Setiap pagi ia menyapa pengunjung.

**Soal:** Judul mana yang paling cocok?

Jawaban:

- ✔ Tingkah Kucing Perpustakaan
- Bola Kertas Ajaib *(Bola kertas hanya disebut satu kali.)*
- Cara Merawat Kucing *(Teks tidak membahas cara merawat kucing.)*

Alasan:

- ✔ Semua kalimat menceritakan perbuatan kucing itu.
- Kucing disebut di kalimat pertama. *(Letak kata tidak cukup. Cari hal yang dibahas oleh semua kalimat.)*

**Petunjuk:** Apa yang sama dari ketiga kalimat itu?

### b2

> Madu bisa disimpan sangat lama. Kadar airnya rendah. Kuman sulit hidup di dalamnya.

**Soal:** Kalimat mana yang menjadi inti?

Jawaban:

- ✔ Madu bisa disimpan sangat lama.
- Kadar airnya rendah. *(Ini penjelasan mengapa madu awet. Penjelasan mendukung inti.)*
- Kuman sulit hidup di dalamnya. *(Ini juga penjelasan. Penjelasan untuk kalimat yang mana?)*

Alasan:

- ✔ Dua kalimat lain menjelaskan mengapa madu awet.
- Kalimat inti selalu yang pertama. *(Tidak selalu. Inti juga bisa ada di tengah atau di akhir.)*

**Petunjuk:** Coba tanyakan "mengapa?" pada tiap kalimat. Kalimat mana yang dijawab oleh kalimat lain?

### b3

> Daun pisang bisa membungkus makanan. Buahnya enak dimakan. Batangnya bisa dijadikan mainan. Pohon pisang memang banyak gunanya.

**Soal:** Kalimat mana yang menjadi inti?

Jawaban:

- ✔ Pohon pisang memang banyak gunanya.
- Buahnya enak dimakan. *(Ini satu contoh kegunaan saja.)*
- Daun pisang bisa membungkus makanan. *(Ini contoh pertama. Masih ada contoh lain.)*

Alasan:

- ✔ Kalimat lain memberi contoh kegunaannya.
- Kalimat inti selalu ada di akhir. *(Letaknya bisa di awal, tengah, atau akhir. Periksa isinya.)*

**Petunjuk:** Tiga kalimat adalah contoh. Contoh dari apa?

### b4

> Dulu sungai kota penuh sampah. Warga membersihkannya setiap Minggu. Kini ikan mulai kembali.

**Soal:** Apa inti cerita ini?

Jawaban:

- ✔ Usaha warga membuat sungai pulih.
- Sungai kota penuh dengan sampah. *(Itu keadaan dulu. Ceritanya berlanjut setelah itu.)*
- Ikan hidup di sungai. *(Ikan adalah tanda perubahan, bukan seluruh cerita.)*

Alasan:

- ✔ Pernyataan itu mencakup masalah, usaha, dan hasilnya.
- Bagian tentang warga paling seru. *(Seru atau tidak bergantung pada pembaca. Inti dilihat dari isi.)*

**Petunjuk:** Bandingkan keadaan di awal dan di akhir. Apa yang membuatnya berubah?

### b5

> Tidur cukup membantu kita mengingat pelajaran. Tidur juga memulihkan tenaga. Anak yang cukup tidur lebih mudah memusatkan perhatian.

**Soal:** Teks ini membahas apa?

Jawaban:

- ✔ Manfaat tidur cukup
- Cara belajar cepat *(Pelajaran hanya disebut sebagai satu hal yang terbantu.)*
- Jam tidur anak *(Teks tidak menyebut pukul berapa anak harus tidur.)*

Alasan:

- ✔ Setiap kalimat menyebut satu manfaat tidur.
- Kata "tidur" paling sering muncul. *(Itu awal yang baik, tetapi belum cukup. "Jam tidur anak" juga memuat kata tidur.)*

**Petunjuk:** Apa yang diberikan tidur pada tiap kalimat?

### b6

> Paus adalah mamalia. Paus bernapas dengan paru-paru. Paus menyusui anaknya. Laut itu luas.

**Soal:** Kalimat mana yang tidak mendukung inti teks?

Jawaban:

- ✔ Laut itu luas.
- Paus bernapas dengan paru-paru. *(Ini ciri mamalia, jadi mendukung inti.)*
- Paus menyusui anaknya. *(Menyusui adalah ciri mamalia, jadi mendukung inti.)*

Alasan:

- ✔ Kalimat itu tidak menjelaskan mengapa paus termasuk mamalia.
- Kalimat itu tidak benar. *(Kalimatnya benar. Kalimat yang benar pun bisa tidak mendukung inti.)*

**Petunjuk:** Intinya: paus adalah mamalia. Kalimat mana yang tidak membantu membuktikannya?

## Pisah Fakta (fakta dan opini)

### c1

**Soal:** Mana yang merupakan fakta?

Jawaban:

- ✔ Gedung ini punya 3 lantai.
- Gedung ini paling indah di kota. *(Indah atau tidak bergantung pada penilaian orang.)*
- Gedung ini sebaiknya dicat biru. *(Kata "sebaiknya" di sini menunjukkan saran.)*

Alasan:

- ✔ Jumlah lantai bisa dihitung siapa pun.
- Kalimat yang memuat angka pasti fakta. *("Film ini kuberi nilai 10" memuat angka, tetapi tetap penilaian.)*

**Petunjuk:** Kalimat mana yang bisa kamu periksa dengan datang ke gedung itu?

### c2

**Soal:** Mana yang merupakan opini?

Jawaban:

- ✔ Soto lebih enak daripada bakso.
- Harga soto di warung ini Rp10.000. *(Harga bisa dilihat di daftar menu.)*
- Air yang dipanaskan bisa mendidih. *(Ini bisa dibuktikan dengan memanaskan air.)*

Alasan:

- ✔ Rasa enak bisa berbeda bagi tiap orang.
- Lebih banyak orang yang suka bakso. *(Jumlah penggemar tidak menentukan. Tanyakan: bisakah "enak" dibuktikan sama bagi semua orang?)*

**Petunjuk:** Cari kalimat yang bergantung pada selera.

### c3

> Penjual berkata, "Semua orang tahu buku ini yang terbaik!"

**Soal:** Ucapan penjual itu termasuk apa?

Jawaban:

- ✔ Opini
- Fakta, karena semua orang tahu *(Ungkapan "semua orang tahu" bukan bukti.)*
- Fakta, karena ia penjual buku *(Penjual buku pun bisa menyampaikan pendapat.)*

Alasan:

- ✔ "Terbaik" bergantung pada penilaian orang.
- Penjual pasti berbohong. *(Opini tidak sama dengan bohong. Ia mungkin sungguh menganggapnya terbaik.)*

**Petunjuk:** Adakah alat untuk mengukur "terbaik"?

### c4

> "Surabaya adalah ibu kota Jawa Barat."

**Soal:** Apa yang tepat tentang kalimat itu?

Jawaban:

- ✔ Bisa diperiksa, dan ternyata salah
- Opini, karena isinya salah *(Salah tidak berarti opini. Kalimat ini bisa dicek kebenarannya.)*
- Fakta, karena menyebut nama kota *(Menyebut nama tempat tidak membuat sebuah kalimat benar.)*

Alasan:

- ✔ Kalimat itu bisa dicocokkan dengan peta.
- Semua kalimat yang salah adalah opini. *(Opini berisi penilaian. Kalimat ini berisi keterangan yang keliru.)*

**Petunjuk:** Bisakah kamu mengeceknya di buku peta? Apa hasilnya?

### c5

> Yoga: "Aku lari 100 meter dalam 18 detik." Sita: "Yoga pelari paling keren."

**Soal:** Siapa yang menyampaikan hal yang bisa diukur?

Jawaban:

- ✔ Yoga
- Sita *("Keren" tidak bisa diukur dengan alat.)*
- Keduanya *(Satu ucapan memakai ukuran. Yang satu lagi memakai penilaian.)*

Alasan:

- ✔ Waktu lari bisa dicatat dengan stopwatch.
- Yoga berbicara tentang dirinya sendiri. *(Orang juga bisa beropini tentang dirinya, misalnya "Aku hebat".)*

**Petunjuk:** Alat ukur apa yang cocok untuk tiap ucapan?

### c6

> Hujan turun selama dua jam. Sungguh sore yang membosankan.

**Soal:** Bagian mana yang merupakan opini?

Jawaban:

- ✔ Sore itu membosankan
- Hujan turun dua jam *(Lamanya hujan bisa diukur dengan jam.)*
- Keduanya *(Periksa satu per satu. Salah satunya bisa diukur.)*

Alasan:

- ✔ Orang lain bisa menganggap sore itu menyenangkan.
- Kalimat kedua selalu berisi opini. *(Urutan kalimat tidak menentukan. Periksa isinya.)*

**Petunjuk:** Bagian mana yang jawabannya bisa berbeda untuk tiap orang?

## Tarik Simpul (kesimpulan)

### d1

> Semua murid kelas 6 membawa topi. Dara murid kelas 6.

**Soal:** Kesimpulan mana yang pasti benar?

Jawaban:

- ✔ Dara membawa topi.
- Semua yang membawa topi murid kelas 6. *(Murid kelas lain mungkin juga membawa topi.)*
- Dara suka memakai topi. *(Membawa topi tidak berarti suka memakainya.)*

Alasan:

- ✔ Dara termasuk dalam "semua murid kelas 6".
- Orang yang bertopi biasanya murid. *("Biasanya" belum pasti, dan teks tidak menyebutnya.)*

**Petunjuk:** Dara masuk kelompok yang mana?

### d2

> Jika hujan, lapangan menjadi basah. Pagi ini lapangan basah.

**Soal:** Kesimpulan mana yang paling tepat?

Jawaban:

- ✔ Mungkin hujan, mungkin ada sebab lain.
- Sudah pasti tadi turun hujan. *(Lapangan juga bisa basah karena disiram.)*
- Tidak mungkin tadi turun hujan. *(Hujan tetap mungkin, karena hujan membuat lapangan basah.)*

Alasan:

- ✔ Lapangan basah bisa punya lebih dari satu sebab.
- Hujan jarang turun pada pagi hari. *(Teks tidak memberi keterangan itu.)*

**Petunjuk:** Adakah cara lain yang membuat lapangan basah?

### d3

> Ana lebih tinggi daripada Budi. Budi lebih tinggi daripada Cici.

**Soal:** Siapa yang paling pendek di antara mereka?

Jawaban:

- ✔ Cici
- Budi *(Ada satu orang yang lebih pendek daripada Budi.)*
- Tidak bisa diketahui *(Bisa. Susun tiga nama itu dari yang tertinggi.)*

Alasan:

- ✔ Cici di bawah Budi, dan Budi di bawah Ana.
- Nama Cici disebut terakhir. *(Urutan penyebutan bukan ukuran tinggi.)*

**Petunjuk:** Tulis tiga nama itu berurutan dari yang tertinggi.

### d4

> Satu kunci disimpan di peti merah, biru, atau hijau. Kunci tidak ada di peti merah. Peti biru kosong.

**Soal:** Di mana kuncinya?

Jawaban:

- ✔ Peti hijau
- Peti biru *(Teks menyebut peti biru kosong.)*
- Peti merah *(Teks menyebut kunci tidak ada di peti merah.)*

Alasan:

- ✔ Dua peti lainnya sudah tidak mungkin.
- Peti hijau disebut paling akhir. *(Urutan penyebutan bukan bukti.)*

**Petunjuk:** Coret peti yang tidak mungkin, satu per satu.

### d5

> Tika melihat awan gelap. Ia lalu mengambil payung dan jas hujan.

**Soal:** Apa yang paling mungkin dipikirkan Tika?

Jawaban:

- ✔ Sebentar lagi bisa turun hujan.
- Payungnya masih baru. *(Teks tidak menyebut keadaan payungnya.)*
- Hari ini pasti banjir. *(Itu terlalu jauh. Awan gelap belum tentu berarti banjir.)*

Alasan:

- ✔ Awan gelap, payung, dan jas hujan cocok dengan hujan.
- Semua orang selalu membawa payung. *(Teks hanya menceritakan Tika, dan ia mengambil payung setelah melihat awan.)*

**Petunjuk:** Hubungkan yang dilihat Tika dengan yang dilakukannya.

### d6

> Toko buku selalu tutup pada hari Senin. Hari ini toko itu buka.

**Soal:** Kesimpulan mana yang pasti benar?

Jawaban:

- ✔ Hari ini bukan hari Senin.
- Hari ini hari Selasa. *(Bisa Selasa, tetapi bisa juga hari lain.)*
- Toko itu buka setiap hari Minggu. *(Teks hanya memberi tahu tentang hari Senin.)*

Alasan:

- ✔ Kalau hari ini Senin, toko pasti tutup.
- Hari setelah Senin adalah Selasa. *(Itu benar, tetapi tidak membuktikan hari apa sekarang.)*

**Petunjuk:** Andaikan hari ini Senin. Apakah toko akan buka?
