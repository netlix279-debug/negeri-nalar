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

# Pasar Angka

Soal `s1`–`s3` membuka segel pasar. Sisanya dipakai sebagai jurus. Semua soal bertanda **[perlu diperiksa guru]** belum dilihat guru: kunci, pengecoh, umpan balik, dan tingkat bacaannya.

## Timbang Banding (perbandingan, skala)

### r7 [perlu diperiksa guru]

> Toko A menjual 4 pensil seharga Rp10.000. Toko B menjual 6 pensil seharga Rp13.800. Rani akan membeli 12 pensil di toko yang lebih murah.

**Soal:** Berapa uang yang dihemat Rani?

Jawaban:

- ✔ Rp2.400
- Rp3.800 *(Itu selisih harga paket, padahal isi kedua paket berbeda.)*
- Rp200 *(Itu selisih harga satu pensil. Rani membeli 12.)*

Alasan:

- ✔ 12 pensil di A Rp30.000, di B Rp27.600.
- Toko B lebih murah Rp200 karena paketnya lebih besar. *(Besar paket belum membuktikan apa pun. Hitung harga untuk jumlah yang sama.)*

**Petunjuk:** Hitung harga 12 pensil di tiap toko.

### r8 [perlu diperiksa guru]

> 6 pekerja dapat menata pasar dalam 8 hari. Setelah bekerja 2 hari, datang 3 pekerja tambahan. Semua bekerja sama cepat.

**Soal:** Berapa hari lagi pekerjaan selesai?

Jawaban:

- ✔ 4 hari
- 6 hari *(Itu jika tidak ada pekerja tambahan.)*
- 3 hari *(Tambahan 3 pekerja tidak berarti mengurangi 3 hari.)*

Alasan:

- ✔ Sisa kerja 6 × 6 = 36, dibagi 9 pekerja.
- Sisa 6 hari dikurangi 3 pekerja tambahan. *(Pekerja dan hari tidak bisa dikurangkan langsung.)*

**Petunjuk:** Berapa sisa pekerjaan, dalam hari kerja satu orang?

### r9 [perlu diperiksa guru]

> Skala peta 1 : 50.000. Di peta, jalan memutar ke pasar 6 cm dan jalan pintas 4 cm.

**Soal:** Berapa jarak yang dihemat jika pergi dan pulang lewat jalan pintas?

Jawaban:

- ✔ 2 km
- 1 km *(Itu baru untuk sekali jalan.)*
- 20 km *(Periksa satuannya: 100.000 cm sama dengan 1 km.)*

Alasan:

- ✔ Selisih 2 cm berarti 1 km, dan ditempuh dua kali.
- Selisih 2 cm di peta sama dengan 2 km. *(Gunakan skalanya: 1 cm mewakili 50.000 cm.)*

**Petunjuk:** Cari selisih di peta dulu, lalu ubah ke jarak sebenarnya.

### r4 [perlu diperiksa guru]

> Uang Ani, Beni, dan Cici berbanding 2 : 3 : 5. Jumlah uang mereka Rp50.000.

**Soal:** Berapa uang Cici?

Jawaban:

- ✔ Rp25.000
- Rp10.000 *(Itu bagian Ani, yaitu 2 bagian.)*
- Rp5.000 *(5 adalah jumlah bagian Cici. Satu bagian bernilai berapa?)*

Alasan:

- ✔ Ada 10 bagian, satu bagian Rp5.000, Cici punya 5 bagian.
- Cici disebut terakhir, jadi uangnya setengah. *(Urutan nama tidak menentukan. Hitung jumlah bagiannya.)*

**Petunjuk:** Jumlahkan semua bagian dulu.

### r10 [perlu diperiksa guru]

> Spanduk 2 m × 1 m memerlukan 1 kaleng cat. Spanduk baru berukuran 6 m × 3 m dicat sama tebal.

**Soal:** Berapa kaleng cat yang diperlukan?

Jawaban:

- ✔ 9 kaleng
- 3 kaleng *(Panjangnya memang 3 kali, tetapi lebarnya juga 3 kali.)*
- 6 kaleng *(3 kali dan 3 kali tidak dijumlahkan.)*

Alasan:

- ✔ Kedua sisi 3 kali, jadi luasnya 9 kali.
- Spanduk 3 kali lebih panjang, jadi catnya 3 kali. *(Cat menutupi luas, bukan panjang saja.)*

**Petunjuk:** Bandingkan luas kedua spanduk.

### r11 [perlu diperiksa guru]

> Jeruk Rp30.000 per 2 kg, apel Rp20.000 per kg. Sita punya Rp100.000. Ia membeli 2 kg apel, sisanya untuk jeruk.

**Soal:** Berapa kg jeruk yang bisa ia beli?

Jawaban:

- ✔ 4 kg
- 6 kg *(Uang untuk apel belum dikurangkan.)*
- 5 kg *(Apelnya 2 kg, bukan 1 kg.)*

Alasan:

- ✔ Sisa Rp60.000, dan 1 kg jeruk Rp15.000.
- Rp100.000 dibagi dua sama rata untuk kedua buah. *(Soal tidak meminta dibagi rata. Apelnya sudah ditentukan 2 kg.)*

**Petunjuk:** Berapa uang yang tersisa setelah membeli apel?

### s1 [perlu diperiksa guru]

> Resep jamu untuk 6 gelas memakai 9 sendok gula. Bu Sari ingin membuat 10 gelas, dan di toplesnya ada 12 sendok gula.

**Soal:** Apakah gulanya cukup?

Jawaban:

- ✔ Tidak, kurang 3 sendok.
- Ya, masih sisa 3 sendok. *(10 gelas butuh lebih dari 9 sendok.)*
- Tidak, kurang 1 sendok. *(Gelas bertambah 4, tetapi gulanya tidak bertambah 4.)*

Alasan:

- ✔ Tiap gelas 1,5 sendok, jadi 10 gelas butuh 15.
- Gelas bertambah 4, jadi gula menjadi 13. *(Tambahan gula mengikuti perbandingan, bukan selisih.)*

**Petunjuk:** Berapa gula untuk satu gelas?

## Ukur Lahan (keliling, luas, volume, sudut)

### u7 [perlu diperiksa guru]

> Keliling lapak persegi panjang 26 m. Panjangnya 3 m lebih dari lebarnya.

**Soal:** Berapa luas lapak itu?

Jawaban:

- ✔ 40 m²
- 26 m² *(26 adalah keliling, bukan luas.)*
- 130 m² *(Panjang dan lebar belum ditemukan. 13 adalah jumlah keduanya.)*

Alasan:

- ✔ Panjang + lebar 13 m dan selisih 3 m, yaitu 8 m dan 5 m.
- Luas didapat dari keliling dikali selisih sisi. *(Luas adalah panjang dikali lebar.)*

**Petunjuk:** Berapa jumlah satu panjang dan satu lebar?

### u2 [perlu diperiksa guru]

> Lantai kios berukuran 4 m × 3 m akan dipasang ubin 50 cm × 50 cm.

**Soal:** Berapa ubin yang dibutuhkan?

Jawaban:

- ✔ 48 ubin
- 24 ubin *(Satu meter persegi memuat 4 ubin, bukan 2.)*
- 12 ubin *(12 adalah luas lantai dalam meter persegi, bukan jumlah ubin.)*

Alasan:

- ✔ Ada 8 ubin sepanjang 4 m dan 6 ubin sepanjang 3 m.
- Ubinnya setengah meter, jadi jumlahnya dua kali luas. *(Setengah meter di dua arah membuat jumlahnya empat kali luas.)*

**Petunjuk:** Berapa ubin yang muat di satu baris?

### u3 [perlu diperiksa guru]

> Tenda pedagang berupa persegi 6 m × 6 m, ditambah teras persegi panjang 6 m × 2 m yang menempel di satu sisi.

**Soal:** Berapa luas gabungannya?

Jawaban:

- ✔ 48 m²
- 36 m² *(Itu baru perseginya. Terasnya belum dihitung.)*
- 28 m² *(28 adalah keliling gabungan dalam meter.)*

Alasan:

- ✔ Luas persegi 36 ditambah luas teras 12.
- Semua angka dijumlahkan. *(Luas didapat dari perkalian tiap bagian, lalu dijumlahkan.)*

**Petunjuk:** Hitung tiap bagian sendiri-sendiri.

### u8 [perlu diperiksa guru]

> Bak balok 5 dm × 4 dm × 3 dm sudah terisi setengah. Pedagang menuang lagi 3 ember, masing-masing 8 liter.

**Soal:** Apa yang terjadi?

Jawaban:

- ✔ Belum penuh, masih muat 6 liter.
- Bak meluap 24 liter. *(24 liter adalah air yang dituang, bukan yang tumpah.)*
- Bak tepat penuh. *(Hitung isi setelah dituang, lalu bandingkan dengan daya tampung.)*

Alasan:

- ✔ Daya tampung 60 liter, isinya 30 + 24 = 54 liter.
- 24 liter kurang dari 60, jadi tidak perlu dihitung lagi. *(Bak itu tidak kosong. Air yang sudah ada ikut dihitung.)*

**Petunjuk:** Berapa liter muatan bak, dan berapa yang sudah ada?

### u9 [perlu diperiksa guru]

> Atap kios berbentuk segitiga sama kaki. Sudut puncaknya 80°.

**Soal:** Berapa besar tiap sudut di kakinya?

Jawaban:

- ✔ 50°
- 100° *(100° adalah jumlah kedua sudut kaki.)*
- 80° *(Yang sama besar adalah dua sudut kaki, bukan dengan puncak.)*

Alasan:

- ✔ Sisa 100° dibagi dua sudut yang sama besar.
- Sudut kaki selalu sama dengan sudut puncak. *(Itu hanya terjadi pada segitiga sama sisi.)*

**Petunjuk:** Berapa sisa sudut selain puncak?

### u6 [perlu diperiksa guru]

> Kebun A berukuran 6 m × 2 m. Kebun B berukuran 4 m × 4 m.

**Soal:** Pernyataan mana yang benar?

Jawaban:

- ✔ Kelilingnya sama, luas B lebih besar.
- Kelilingnya sama, jadi luasnya sama. *(Hitung luas keduanya: 12 dan 16.)*
- A lebih luas karena lebih panjang. *(Panjang satu sisi tidak menentukan luas.)*

Alasan:

- ✔ Keduanya berkeliling 16 m; luasnya 12 m² dan 16 m².
- Bentuk persegi selalu punya keliling lebih besar. *(Di sini kelilingnya justru sama.)*

**Petunjuk:** Hitung keliling dan luas masing-masing.

### s2 [perlu diperiksa guru]

> Halaman pasar berbentuk persegi panjang 20 m × 15 m. Pagar dipasang di sekelilingnya, kecuali pintu selebar 4 m. Harga pagar Rp10.000 per meter.

**Soal:** Berapa biaya pagar?

Jawaban:

- ✔ Rp660.000
- Rp700.000 *(Pintu 4 m tidak dipagari.)*
- Rp3.000.000 *(300 adalah luas, sedangkan pagar mengikuti keliling.)*

Alasan:

- ✔ Keliling 70 m dikurangi pintu 4 m.
- Luas 300 m dikali harga. *(Pagar berada di tepi, bukan menutupi seluruh halaman.)*

**Petunjuk:** Pagar mengikuti tepi. Lalu apa yang tidak dipagari?

## Langkah Kilat (jarak, waktu, kecepatan)

### k7 [perlu diperiksa guru]

> Pak Wira berangkat pukul 06.00 ke pasar sejauh 18 km dengan laju 12 km/jam. Di jalan ia berhenti 15 menit.

**Soal:** Pukul berapa ia tiba?

Jawaban:

- ✔ 07.45
- 07.30 *(Waktu berhenti belum dihitung.)*
- 07.15 *(18 km lebih jauh daripada jarak satu jam.)*

Alasan:

- ✔ Perjalanan 1 jam 30 menit, ditambah berhenti 15 menit.
- 18 − 12 = 6, jadi perjalanannya 1 jam lebih 6 menit. *(Sisa 6 km perlu setengah jam, bukan 6 menit.)*

**Petunjuk:** Cari lama bersepeda dulu.

### k8 [perlu diperiksa guru]

> Gerobak berjalan 4 km/jam. Satu jam kemudian, sepeda menyusul dari tempat yang sama dengan 6 km/jam.

**Soal:** Berapa jam setelah sepeda berangkat, gerobak tersusul?

Jawaban:

- ✔ 2 jam
- 1 jam *(Setelah 1 jam, sepeda di 6 km sedangkan gerobak di 8 km.)*
- 4 jam *(4 adalah jarak awal dalam km, bukan waktunya.)*

Alasan:

- ✔ Gerobak unggul 4 km, dan tiap jam jaraknya berkurang 2 km.
- Sepeda lebih cepat, jadi pasti menyusul dalam 1 jam. *(Lebih cepat belum tentu cukup dalam 1 jam.)*

**Petunjuk:** Saat sepeda berangkat, sejauh apa gerobak sudah berjalan?

### k3 [perlu diperiksa guru]

> Jarak ke pasar 10 km. Tika mengendarai sepeda 20 km/jam dan berangkat pukul 07.00.

**Soal:** Pukul berapa Tika tiba?

Jawaban:

- ✔ 07.30
- 09.00 *(2 adalah hasil 20 : 10. Waktu adalah jarak dibagi kecepatan.)*
- 07.50 *(0,5 jam adalah 30 menit, bukan 50 menit.)*

Alasan:

- ✔ 10 : 20 = 0,5 jam, yaitu 30 menit.
- Kecepatan 20 berarti butuh 20 menit. *(20 km/jam menyatakan jarak per jam, bukan lama perjalanan.)*

**Petunjuk:** Apakah 10 km lebih atau kurang dari jarak satu jam?

### k4 [perlu diperiksa guru]

> Ani berjalan 100 meter per menit. Budi berjalan 5 km per jam.

**Soal:** Siapa yang lebih cepat?

Jawaban:

- ✔ Ani
- Budi *(100 m per menit sama dengan 6 km per jam.)*
- Sama cepat *(Samakan satuannya dulu.)*

Alasan:

- ✔ Dalam satu jam Ani menempuh 6 km.
- 100 lebih besar dari 5. *(Satuannya berbeda, jadi angkanya belum bisa dibandingkan.)*

**Petunjuk:** Berapa meter yang ditempuh Ani dalam 60 menit?

### k5 [perlu diperiksa guru]

> Dua anak berjarak 12 km. Mereka berangkat bersamaan dan saling mendekat, masing-masing 3 km/jam.

**Soal:** Setelah berapa jam mereka bertemu?

Jawaban:

- ✔ 2 jam
- 4 jam *(4 jam itu jika hanya satu anak yang berjalan.)*
- 6 jam *(Jumlahkan kecepatan keduanya, bukan dikurangkan dari jarak.)*

Alasan:

- ✔ Tiap jam jarak mereka berkurang 6 km.
- Ada dua anak, jadi waktunya 2 jam. *(Jumlah anak bukan ukuran waktu.)*

**Petunjuk:** Setelah 1 jam, berapa jarak yang tersisa?

### k9 [perlu diperiksa guru]

> Truk menempuh 30 km dalam 45 menit. Pasar berjarak 60 km dan truk punya waktu 1 jam 20 menit.

**Soal:** Apakah truk tiba tepat waktu dengan laju yang sama?

Jawaban:

- ✔ Tidak, truk butuh 1 jam 30 menit.
- Ya, truk butuh 1 jam 15 menit. *(Tambahan 30 km tidak sama dengan tambahan 30 menit.)*
- Ya, truk butuh 1 jam. *(30 km ditempuh 45 menit, bukan 30 menit.)*

Alasan:

- ✔ Jaraknya dua kali 30 km, jadi waktunya 2 × 45 menit.
- Angka 60 km sama dengan 60 menit. *(Kilometer dan menit adalah hal yang berbeda.)*

**Petunjuk:** Ada berapa bagian 30 km dalam 60 km?

### s3 [perlu diperiksa guru]

> Gerobak beras harus menempuh 15 km. Selama 1 jam pertama lajunya 5 km/jam. Sisanya ditempuh dengan 10 km/jam.

**Soal:** Berapa lama seluruh perjalanan?

Jawaban:

- ✔ 2 jam
- 1,5 jam *(Seluruh jarak tidak ditempuh dengan 10 km/jam.)*
- 3 jam *(Setelah 1 jam, lajunya berubah.)*

Alasan:

- ✔ 1 jam untuk 5 km, lalu 10 km selama 1 jam.
- Rata-rata 5 dan 10 adalah 7,5, jadi 15 : 7,5. *(Kedua laju ditempuh dengan jarak berbeda, jadi tidak boleh dirata-rata begitu.)*

**Petunjuk:** Hitung tiap bagian perjalanan sendiri.

## Baca Pola (data, pola, peluang)

### v7 [perlu diperiksa guru]

> Apel terjual 12, 18, dan 15 buah pada tiga hari. Angka hari keempat terhapus. Rata-rata empat hari itu 16.

**Soal:** Berapa apel terjual pada hari keempat?

Jawaban:

- ✔ 19
- 15 *(15 adalah rata-rata tiga hari pertama.)*
- 16 *(Hari keempat tidak harus sama dengan rata-rata.)*

Alasan:

- ✔ Total harus 64, sedangkan tiga hari baru 45.
- Angka yang hilang selalu sama dengan rata-rata. *(Itu hanya benar jika rata-rata hari lain juga 16.)*

**Petunjuk:** Berapa jumlah empat hari jika rata-ratanya 16?

### v8 [perlu diperiksa guru]

> Harga satu kue: minggu 1 Rp2.000, minggu 2 Rp2.500, minggu 3 Rp3.000. Kenaikannya tetap.

**Soal:** Dengan Rp20.000, berapa kue bisa dibeli pada minggu ke-5?

Jawaban:

- ✔ 5 kue
- 6 kue *(Rp3.000 adalah harga minggu ke-3, belum minggu ke-5.)*
- 10 kue *(Itu memakai harga minggu pertama.)*

Alasan:

- ✔ Harga minggu ke-5 Rp4.000, dan 20.000 : 4.000 = 5.
- Uangnya tetap, jadi jumlah kuenya juga tetap. *(Jika harga naik, uang yang sama mendapat lebih sedikit.)*

**Petunjuk:** Lanjutkan pola harganya sampai minggu ke-5.

### v9 [perlu diperiksa guru]

> Kantong berisi 3 kelereng merah dan 7 kelereng biru.

**Soal:** Berapa kelereng merah harus ditambah agar peluang merah dan biru sama?

Jawaban:

- ✔ 4
- 3 *(6 merah masih lebih sedikit daripada 7 biru.)*
- 7 *(Dengan tambah 7, merah menjadi 10.)*

Alasan:

- ✔ Peluang sama jika merah juga berjumlah 7.
- Merah cukup digandakan supaya seimbang. *(Yang penting jumlahnya sama dengan biru.)*

**Petunjuk:** Kapan dua warna punya peluang yang sama?

### v10 [perlu diperiksa guru]

> Pada diagram, satu kotak mewakili 5 pembeli. Kios A punya 8 kotak, kios B 5 kotak, dan kios C 7 kotak.

**Soal:** Pernyataan mana yang benar?

Jawaban:

- ✔ A melayani 15 pembeli lebih banyak dari B.
- A melayani 3 pembeli lebih banyak dari B. *(3 adalah selisih kotak, dan tiap kotak 5 pembeli.)*
- Gabungan B dan C lebih sedikit daripada A. *(B dan C punya 12 kotak, sedangkan A hanya 8.)*

Alasan:

- ✔ A 40 pembeli dan B 25 pembeli.
- Selisih kotak sama dengan selisih pembeli. *(Itu hanya jika satu kotak mewakili satu pembeli.)*

**Petunjuk:** Ubah tiap kotak menjadi jumlah pembeli.

### v5 [perlu diperiksa guru]

> Nomor kios berurutan menurut pola: 2, 5, 10, 17, ...

**Soal:** Nomor berikutnya adalah?

Jawaban:

- ✔ 26
- 24 *(Selisihnya bertambah: 3, 5, 7, lalu berapa?)*
- 34 *(Angkanya tidak dikali dua.)*

Alasan:

- ✔ Selisihnya bilangan ganjil: 3, 5, 7, 9.
- Selisihnya selalu 7. *(Periksa selisih dari awal, bukan hanya yang terakhir.)*

**Petunjuk:** Tulis selisih antarangka.

### v6 [perlu diperiksa guru]

> Sebuah bilangan dikali 3, lalu ditambah 4, hasilnya 19.

**Soal:** Bilangan berapa itu?

Jawaban:

- ✔ 5
- 23 *(Untuk membalik tambah 4, kurangi 4.)*
- 7 *(Periksa: 7 × 3 + 4 = 25.)*

Alasan:

- ✔ Kurangi 4 dari 19, lalu bagi 3.
- Bagi 19 dengan 3, lalu tambah 4. *(Urutan membaliknya dari langkah terakhir.)*

**Petunjuk:** Balik langkahnya satu per satu.
