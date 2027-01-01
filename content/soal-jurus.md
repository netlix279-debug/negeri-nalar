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

# Laboratorium Alam

100 soal. `t1`–`t3` membuka segel, sisanya dipakai sebagai jurus. Setiap soal bertanda level (MOTS: menerapkan konsep, HOTS: menalar dua langkah atau lebih) dan **[perlu diperiksa guru]**. Semua ditulis Claude dan belum dilihat guru. Label level juga perkiraan Claude.

## Jaring Kehidupan (makhluk hidup)

### h1 · HOTS [perlu diperiksa guru]

> Di sebuah sawah, rantai makanannya: padi, tikus, ular, elang. Petani memburu hampir semua ular.

**Soal:** Apa yang paling mungkin terjadi lebih dulu?

Jawaban:

- ✔ Jumlah tikus bertambah dan padi berkurang.
- Padi bertambah banyak karena tikus kehilangan pemangsa. *(Pemangsa tikus berkurang, jadi tikus lebih banyak memakan padi.)*
- Tikus ikut berkurang. *(Ular memakan tikus. Tanpa ular, tikus lebih aman.)*

Alasan:

- ✔ Pemangsa tikus berkurang, sehingga tikus leluasa berkembang.
- Semua hewan akan berkurang jika satu hewan berkurang. *(Pengaruhnya berbeda bagi mangsa dan pemangsa.)*

**Petunjuk:** Siapa yang dimakan ular?

### h2 · MOTS [perlu diperiksa guru]

> Setelah berlari, Dara bernapas lebih cepat dan jantungnya berdetak lebih kencang.

**Soal:** Mengapa hal itu terjadi?

Jawaban:

- ✔ Otot memerlukan lebih banyak oksigen.
- Paru-paru mengecil saat berlari. *(Paru-paru tidak mengecil karena berlari.)*
- Darah berhenti membawa oksigen. *(Jika darah berhenti membawa oksigen, Dara tidak bisa berlari.)*

Alasan:

- ✔ Otot bekerja lebih keras, dan darah mengantarkan oksigen lebih cepat.
- Jantung berdetak kencang hanya karena Dara merasa senang. *(Rasa senang bisa berpengaruh, tetapi di sini penyebabnya gerak tubuh.)*

**Petunjuk:** Apa yang dibutuhkan otot untuk bekerja?

### h3 · MOTS [perlu diperiksa guru]

> Kupu-kupu mengisap nektar bunga. Serbuk sari menempel di kakinya lalu terbawa ke bunga lain.

**Soal:** Hubungan kupu-kupu dan bunga ini disebut apa?

Jawaban:

- ✔ Saling menguntungkan
- Satu untung, satu rugi *(Bunga tidak dirugikan. Ia terbantu dalam penyerbukan.)*
- Satu untung, satu tidak terpengaruh *(Bunga juga mendapat sesuatu dari kunjungan itu.)*

Alasan:

- ✔ Kupu-kupu mendapat makanan, bunga terbantu menyerbuk.
- Keduanya hidup di kebun yang sama. *(Tinggal di tempat yang sama belum berarti saling menguntungkan.)*

**Petunjuk:** Apa yang didapat masing-masing?

### h4 · MOTS [perlu diperiksa guru]

> Kaktus di daerah kering berdaun kecil seperti duri dan berbatang tebal.

**Soal:** Apa guna daun seperti duri itu?

Jawaban:

- ✔ Mengurangi penguapan air
- Menangkap lebih banyak sinar matahari *(Daun lebar lebih banyak menangkap sinar, bukan duri.)*
- Menyimpan air paling banyak *(Air disimpan di batang yang tebal.)*

Alasan:

- ✔ Permukaan daun yang kecil membuat air yang menguap sedikit.
- Semua tumbuhan berduri hidup di air. *(Kaktus justru hidup di tempat kering.)*

**Petunjuk:** Apa yang terjadi pada air di permukaan yang luas?

### h5 · MOTS [perlu diperiksa guru]

> Nasi yang dikunyah lama di mulut lama-lama terasa manis.

**Soal:** Apa yang terjadi?

Jawaban:

- ✔ Zat dalam air liur mulai mengurai zat tepung.
- Gigi menambahkan gula ke nasi selama dikunyah lama. *(Gigi hanya menghaluskan makanan.)*
- Nasi sudah dicerna seluruhnya di mulut. *(Pencernaan masih berlanjut di lambung dan usus.)*

Alasan:

- ✔ Zat tepung diurai menjadi gula yang rasanya manis.
- Makanan selalu manis jika dikunyah. *(Tidak semua makanan mengandung zat tepung.)*

**Petunjuk:** Nasi banyak mengandung apa?

### h6 · HOTS [perlu diperiksa guru]

> Dua pot tanaman sama jenis dan sama disiram. Pot A di dekat jendela, pot B di dalam lemari tertutup. Seminggu kemudian daun B menguning.

**Soal:** Apa penyebab yang paling mungkin?

Jawaban:

- ✔ Pot B kekurangan cahaya.
- Pot B kekurangan air. *(Keduanya disiram sama banyak.)*
- Pot B terlalu banyak cahaya. *(Lemari tertutup membuatnya gelap.)*

Alasan:

- ✔ Yang berbeda hanya cahaya, padahal daun memerlukannya untuk membuat makanan.
- Tanaman di lemari selalu mati karena sempit. *(Yang diuji di sini bukan luas tempatnya.)*

**Petunjuk:** Apa satu-satunya perbedaan kedua pot?

### t3 · HOTS [perlu diperiksa guru]

> Biji kacang di kapas basah tumbuh, biji di kapas kering tidak. Keduanya di tempat yang sama.

**Soal:** Kesimpulan mana yang didukung?

Jawaban:

- ✔ Biji kacang memerlukan air untuk berkecambah.
- Biji kacang bisa berkecambah tanpa udara sama sekali. *(Udara tidak diuji karena keduanya mendapat udara.)*
- Semua tumbuhan hanya memerlukan air. *(Percobaan hanya menguji kacang dan air saat berkecambah.)*

Alasan:

- ✔ Hanya air yang berbeda, dan hanya yang basah tumbuh.
- Kapas basah lebih empuk. *(Yang dibandingkan adalah ada atau tidaknya air.)*

**Petunjuk:** Apa satu-satunya perbedaan?

### ip01 · MOTS [perlu diperiksa guru]

> Ikan mas hidup di kolam.

**Soal:** Alat apa yang dipakai ikan untuk bernapas?

Jawaban:

- ✔ Insang
- Paru-paru *(Paru-paru dipakai hewan seperti kucing dan paus.)*
- Kulit saja *(Ikan tidak hanya mengandalkan kulit.)*

Alasan:

- ✔ Insang mengambil oksigen yang terlarut di air.
- Ikan tidak memerlukan oksigen. *(Semua hewan hidup memerlukan oksigen.)*

**Petunjuk:** Dari mana ikan mendapat oksigen?

### ip02 · MOTS [perlu diperiksa guru]

> Rina menekuk sikunya untuk mengangkat tas.

**Soal:** Apa yang menggerakkan tulang lengannya?

Jawaban:

- ✔ Otot yang berkontraksi
- Sendi yang mendorong sendiri *(Sendi hanya menjadi tempat gerak.)*
- Kulit yang menegang *(Kulit tidak menggerakkan tulang.)*

Alasan:

- ✔ Otot menarik tulang saat memendek.
- Tulang bisa bergerak tanpa bantuan. *(Tulang adalah alat gerak pasif.)*

**Petunjuk:** Mana alat gerak aktif?

### ip03 · MOTS [perlu diperiksa guru]

> Katak bertelur di air, lalu telurnya menetas menjadi berudu.

**Soal:** Apa tahap setelah berudu sebelum menjadi katak dewasa?

Jawaban:

- ✔ Katak muda berekor
- Kepompong *(Kepompong ada pada serangga seperti kupu-kupu.)*
- Telur lagi *(Berudu tidak kembali menjadi telur.)*

Alasan:

- ✔ Kaki tumbuh lebih dulu sementara ekor belum hilang.
- Semua hewan melewati tahap kepompong. *(Katak tidak membentuk kepompong.)*

**Petunjuk:** Bagian apa yang tumbuh pada berudu?

### ip04 · MOTS [perlu diperiksa guru]

> Seekor bunglon mengubah warna kulitnya mengikuti lingkungan.

**Soal:** Apa gunanya?

Jawaban:

- ✔ Menyamarkan diri
- Bernapas lebih cepat *(Warna kulit tidak membantu bernapas.)*
- Mencerna makanan *(Pencernaan terjadi di dalam tubuh.)*

Alasan:

- ✔ Pemangsa dan mangsa sulit melihatnya.
- Bunglon ingin terlihat jelas. *(Justru warna yang mirip membuatnya sulit terlihat.)*

**Petunjuk:** Apa yang terjadi jika warnanya sama dengan daun?

### ip05 · MOTS [perlu diperiksa guru]

> Dalam rantai makanan: rumput, belalang, katak, ular.

**Soal:** Makhluk mana yang menjadi produsen?

Jawaban:

- ✔ Rumput
- Belalang *(Belalang memakan rumput, jadi ia konsumen.)*
- Ular *(Ular berada di ujung sebagai konsumen.)*

Alasan:

- ✔ Rumput membuat makanannya sendiri.
- Rumput berada di urutan pertama karena paling kecil. *(Urutan ditentukan oleh siapa makan siapa, bukan ukuran.)*

**Petunjuk:** Siapa yang tidak memakan makhluk lain?

### ip06 · MOTS [perlu diperiksa guru]

> Darah mengalir dari jantung ke seluruh tubuh.

**Soal:** Apa yang dibawa darah ke otot?

Jawaban:

- ✔ Oksigen dan zat makanan
- Hanya udara kotor *(Udara kotor dibawa dari otot ke paru-paru.)*
- Tulang *(Tulang tidak mengalir dalam darah.)*

Alasan:

- ✔ Otot memerlukan keduanya untuk menghasilkan tenaga.
- Darah hanya berfungsi memberi warna. *(Darah mengangkut banyak zat penting.)*

**Petunjuk:** Apa yang dibutuhkan sel untuk bertenaga?

### ip07 · MOTS [perlu diperiksa guru]

> Anggrek menempel di batang pohon tanpa mengambil makanan dari pohon itu.

**Soal:** Bagaimana hubungan keduanya?

Jawaban:

- ✔ Anggrek untung, pohon tidak terpengaruh
- Anggrek untung, tetapi pohonnya selalu dirugikan *(Pohon tidak diambil makanannya.)*
- Keduanya rugi *(Tidak ada kerugian yang disebutkan.)*

Alasan:

- ✔ Anggrek hanya menumpang untuk mendapat cahaya.
- Semua tumbuhan yang menempel pasti parasit. *(Parasit mengambil makanan dari inangnya.)*

**Petunjuk:** Apakah pohon kehilangan sesuatu?

### ip08 · MOTS [perlu diperiksa guru]

> Lambung mengaduk makanan dengan getah lambung.

**Soal:** Apa yang terjadi pada makanan di lambung?

Jawaban:

- ✔ Dihaluskan dan dicerna sebagian
- Diserap seluruhnya *(Penyerapan terutama di usus halus.)*
- Dikeluarkan dari tubuh *(Sisa makanan dikeluarkan jauh setelah lambung.)*

Alasan:

- ✔ Lambung mencerna sebelum makanan masuk usus.
- Lambung hanya tempat menyimpan. *(Lambung juga mengaduk dan mencerna.)*

**Petunjuk:** Ke mana makanan setelah lambung?

### ip09 · HOTS [perlu diperiksa guru]

> Kolam sekolah dipenuhi eceng gondok sampai permukaannya tertutup. Beberapa hari kemudian banyak ikan mati.

**Soal:** Urutan sebab yang paling masuk akal adalah?

Jawaban:

- ✔ Cahaya terhalang, tumbuhan air di bawah tidak membuat oksigen, ikan kekurangan oksigen.
- Eceng gondok memakan ikan kecil, sehingga ikan besar ikut mati karena tidak punya makanan. *(Eceng gondok tidak memakan hewan.)*
- Air menjadi terlalu terang sehingga ikan kepanasan. *(Permukaan yang tertutup membuat air makin gelap.)*

Alasan:

- ✔ Fotosintesis di dalam air memerlukan cahaya.
- Ikan selalu mati jika ada tumbuhan. *(Tumbuhan air yang cukup justru membantu ikan.)*

**Petunjuk:** Apa yang terjadi pada cahaya di bawah permukaan?

### ip10 · HOTS [perlu diperiksa guru]

> Di sebuah kebun ada tanaman, ulat, burung pemakan ulat, dan elang. Petani menyemprot racun yang membunuh hampir semua ulat.

**Soal:** Apa akibat yang paling mungkin bagi elang setelah beberapa waktu?

Jawaban:

- ✔ Jumlahnya berkurang.
- Jumlahnya bertambah. *(Makanan burung berkurang, sehingga mangsa elang juga berkurang.)*
- Tidak mungkin terpengaruh. *(Elang terhubung lewat burung yang memakan ulat.)*

Alasan:

- ✔ Ulat berkurang, burung berkurang, lalu mangsa elang berkurang.
- Racun hanya ditujukan ke ulat, jadi hewan lain aman. *(Pengaruh bisa merambat lewat rantai makanan.)*

**Petunjuk:** Ikuti rantainya satu per satu.

### ip11 · HOTS [perlu diperiksa guru]

> Dua kelompok tikus diberi makan berbeda. Kelompok A makan cukup protein, kelompok B kurang protein. Semua hal lain sama. Setelah sebulan, berat A lebih besar.

**Soal:** Kesimpulan mana yang paling didukung?

Jawaban:

- ✔ Protein cukup membantu pertumbuhan tikus dalam percobaan ini.
- Protein adalah satu-satunya zat yang dibutuhkan tikus untuk tumbuh. *(Percobaan tidak menguji zat lain.)*
- Semua hewan akan tumbuh sama cepat jika diberi protein. *(Hanya tikus yang diuji.)*

Alasan:

- ✔ Hanya protein yang dibedakan, jadi selisih berat terkait dengannya.
- Kelompok A tikusnya pasti lebih pintar. *(Kepintaran tidak diuji dan tidak terkait berat.)*

**Petunjuk:** Apa satu-satunya perbedaan?

### ip12 · HOTS [perlu diperiksa guru]

> Saat memakai masker kain yang sangat tebal sambil berlari, Bimo cepat lelah.

**Soal:** Penjelasan mana yang paling masuk akal?

Jawaban:

- ✔ Udara lebih sulit masuk, sementara otot butuh lebih banyak oksigen.
- Kain masker menekan dada sehingga jantung berhenti memompa darah ke otot. *(Jantung tidak berhenti karena masker.)*
- Berlari membuat paru-paru berhenti bekerja. *(Saat berlari paru-paru justru bekerja lebih keras.)*

Alasan:

- ✔ Kebutuhan naik, tetapi pasokan udara terhambat.
- Kain tebal menambah oksigen. *(Kain tidak menghasilkan oksigen.)*

**Petunjuk:** Bandingkan kebutuhan dan pasokan.

### ip13 · HOTS [perlu diperiksa guru]

> Pak Tani menanam kacang di lahan bekas padi. Akar kacang punya bintil berisi bakteri yang mengikat nitrogen. Musim berikutnya padi tumbuh lebih subur.

**Soal:** Mengapa?

Jawaban:

- ✔ Tanah mendapat tambahan nitrogen yang berguna bagi padi.
- Bakteri di akar kacang memakan semua hama yang menyerang padi. *(Soal tidak menyebut bakteri memakan hama.)*
- Akar kacang mengusir air dari tanah. *(Padi justru memerlukan air.)*

Alasan:

- ✔ Bakteri di akar kacang menambah persediaan nitrogen tanah.
- Tanaman apa pun selalu membuat tanah subur. *(Tidak semua tanaman menambah nitrogen.)*

**Petunjuk:** Apa yang diikat bakteri itu?

### ip14 · HOTS [perlu diperiksa guru]

> Rumah kaca tertutup rapat berisi tanaman. Pada malam hari kadar karbon dioksida naik, dan siang hari turun.

**Soal:** Mengapa?

Jawaban:

- ✔ Siang tanaman menyerap karbon dioksida untuk fotosintesis, malam hanya bernapas.
- Tanaman hanya hidup di siang hari, lalu di malam hari berhenti bernapas sama sekali. *(Tanaman tetap hidup dan bernapas di malam hari.)*
- Gas itu keluar lewat kaca di siang hari. *(Rumah kaca tertutup rapat.)*

Alasan:

- ✔ Fotosintesis butuh cahaya, sedangkan pernapasan berlangsung terus.
- Suhu malam menciptakan karbon dioksida. *(Suhu tidak membuat gas baru sendiri.)*

**Petunjuk:** Apa yang hanya berlangsung saat ada cahaya?

### ip15 · HOTS [perlu diperiksa guru]

> Ayu makan banyak gorengan dan jarang makan sayur. Ia sering sembelit.

**Soal:** Saran mana yang paling tepat beserta alasannya?

Jawaban:

- ✔ Tambah sayur dan minum cukup agar sisa makanan mudah bergerak di usus.
- Kurangi minum agar usus kering dan sisa makanan lebih padat sehingga mudah keluar. *(Usus butuh air agar sisa makanan lunak.)*
- Tambah gorengan agar usus licin. *(Lemak tambahan tidak menggantikan serat.)*

Alasan:

- ✔ Serat dan air membantu melancarkan buang air besar.
- Sayur mengenyangkan sehingga usus berhenti bekerja. *(Sayur tidak menghentikan kerja usus.)*

**Petunjuk:** Apa yang kurang dari makanan Ayu?

### ip16 · HOTS [perlu diperiksa guru]

> Populasi rusa di sebuah pulau tanpa pemangsa bertambah cepat, lalu rumput habis.

**Soal:** Apa yang kemungkinan terjadi pada rusa selanjutnya?

Jawaban:

- ✔ Jumlahnya turun karena kekurangan makanan.
- Terus bertambah tanpa batas. *(Makanan yang habis membatasi jumlah.)*
- Rusa berubah menjadi pemakan daging. *(Perubahan jenis makanan tidak terjadi secepat itu.)*

Alasan:

- ✔ Lingkungan hanya mampu menampung sejumlah hewan.
- Tanpa pemangsa, hewan tidak bisa mati. *(Hewan juga bisa mati karena lapar dan sakit.)*

**Petunjuk:** Apa yang dibutuhkan rusa agar bertambah?

### ip17 · HOTS [perlu diperiksa guru]

> Ikan air tawar dipindahkan ke air laut dan segera lemas.

**Soal:** Apa pelajaran yang paling tepat?

Jawaban:

- ✔ Tubuhnya teradaptasi untuk air tawar sehingga sulit menjaga cairan di air asin.
- Semua ikan bisa hidup di air apa saja asalkan suhunya sama dengan tempat asal. *(Kejadian itu justru membantahnya.)*
- Air laut tidak mengandung oksigen sama sekali. *(Banyak ikan hidup di laut.)*

Alasan:

- ✔ Adaptasi membuat makhluk hidup cocok dengan lingkungan tertentu.
- Ikan itu hanya malu di tempat baru. *(Perasaan bukan penjelasan yang didukung.)*

**Petunjuk:** Apa bedanya air tawar dan air laut?

### ip18 · HOTS [perlu diperiksa guru]

> Dua daun dari satu tanaman ditutup: daun A dibungkus kertas hitam, daun B dibiarkan. Setelah diuji, hanya daun B yang mengandung tepung.

**Soal:** Apa yang dibuktikan?

Jawaban:

- ✔ Daun memerlukan cahaya untuk membentuk tepung.
- Daun A tidak punya air. *(Keduanya dari tanaman yang sama.)*
- Kertas hitam memberi racun pada daun. *(Tidak ada keterangan bahwa kertas beracun.)*

Alasan:

- ✔ Yang berbeda hanya terkena cahaya atau tidak.
- Daun A lebih tua sehingga tidak bisa. *(Umur daun tidak disebut berbeda.)*

**Petunjuk:** Apa yang dihalangi kertas hitam?

## Nyala Kalor (zat dan kalor)

### z1 · MOTS [perlu diperiksa guru]

> Ujung sendok logam dicelupkan ke air panas. Tak lama kemudian gagangnya ikut hangat.

**Soal:** Perpindahan kalor apa yang terjadi di sendok?

Jawaban:

- ✔ Konduksi
- Konveksi *(Konveksi membawa panas lewat aliran zat cair atau gas.)*
- Radiasi *(Radiasi tidak memerlukan perantara. Di sini panas lewat logam.)*

Alasan:

- ✔ Panas merambat lewat logam tanpa logamnya ikut berpindah.
- Gagang hangat karena air naik ke atas. *(Air tidak mengalir ke dalam gagang sendok.)*

**Petunjuk:** Apakah bagian logam berpindah tempat?

### z2 · MOTS [perlu diperiksa guru]

> Air yang dipanaskan di panci bergerak naik turun.

**Soal:** Mengapa air di dasar naik?

Jawaban:

- ✔ Air panas menjadi lebih ringan daripada air sekitarnya.
- Api mendorong air di dasar panci langsung ke permukaan. *(Api tidak menyentuh air.)*
- Air dingin lebih ringan daripada air panas. *(Justru air dingin turun menggantikan air panas.)*

Alasan:

- ✔ Air panas memuai sehingga massa jenisnya berkurang.
- Semua benda panas selalu bergerak ke atas. *(Benda padat panas tidak naik sendiri.)*

**Petunjuk:** Apa yang terjadi pada air saat memuai?

### z3 · MOTS [perlu diperiksa guru]

> Lilin menyala: lilin padat meleleh, dan sumbunya terbakar menghasilkan asap.

**Soal:** Mana yang merupakan perubahan kimia?

Jawaban:

- ✔ Terbakarnya sumbu
- Melelehnya lilin *(Lelehan lilin bisa membeku lagi menjadi lilin.)*
- Membekunya lelehan lilin *(Membeku hanya mengubah wujud.)*

Alasan:

- ✔ Terbentuk zat baru yang sulit dikembalikan.
- Ada api, jadi semua yang berubah adalah kimia. *(Lilin yang meleleh dekat api tetap zat yang sama.)*

**Petunjuk:** Perubahan mana yang menghasilkan zat baru?

### z4 · HOTS [perlu diperiksa guru]

> Sita mendapat campuran pasir, garam, dan air.

**Soal:** Urutan mana yang tepat untuk mendapatkan garamnya kembali?

Jawaban:

- ✔ Saring pasirnya, lalu uapkan airnya.
- Uapkan airnya, lalu saring garamnya. *(Setelah air habis, pasir dan garam tercampur dan tidak bisa disaring begitu.)*
- Saring saja, garam akan tertinggal di kertas. *(Garam yang larut ikut lolos bersama air.)*

Alasan:

- ✔ Pasir tidak larut, sedangkan garam larut dalam air.
- Garam lebih berat daripada pasir. *(Pemisahan ini bergantung pada bisa larut atau tidak.)*

**Petunjuk:** Mana yang larut?

### z5 · HOTS [perlu diperiksa guru]

> Segelas es teh berembun di bagian luarnya, padahal gelasnya tidak bocor.

**Soal:** Dari mana air di luar gelas?

Jawaban:

- ✔ Uap air di udara yang mengembun
- Es teh yang merembes lewat kaca *(Kaca tidak ditembus air, dan gelas tidak bocor.)*
- Es yang menguap lalu keluar *(Uap dari dalam gelas tidak menembus dinding.)*

Alasan:

- ✔ Udara yang menyentuh gelas dingin melepas kalor sehingga uapnya mengembun.
- Benda dingin mengeluarkan air sendiri. *(Gelas tidak membuat air. Air berasal dari udara.)*

**Petunjuk:** Apa yang ada di udara sekitar gelas?

### z6 · MOTS [perlu diperiksa guru]

> Di siang hari yang panas, Bima memilih antara baju hitam dan baju putih.

**Soal:** Baju mana yang membuatnya tidak cepat kepanasan?

Jawaban:

- ✔ Putih
- Hitam *(Warna gelap lebih banyak menyerap panas matahari.)*
- Sama saja *(Warna memengaruhi banyaknya panas yang diserap.)*

Alasan:

- ✔ Warna terang memantulkan lebih banyak radiasi matahari.
- Baju putih lebih tipis daripada baju hitam. *(Ketebalan tidak ditentukan warna.)*

**Petunjuk:** Warna apa yang lebih banyak memantulkan cahaya?

### t1 · HOTS [perlu diperiksa guru]

> Rani ingin tahu apakah gula lebih cepat larut dalam air panas. Ia menyiapkan dua gelas air.

**Soal:** Hal apa saja yang harus dibuat sama?

Jawaban:

- ✔ Banyak air, banyak gula, dan cara mengaduk
- Suhu air *(Suhu justru yang sedang diuji, jadi dibuat berbeda.)*
- Tidak perlu ada yang sama *(Tanpa kesamaan, penyebab perbedaannya tidak bisa diketahui.)*

Alasan:

- ✔ Supaya satu-satunya perbedaan adalah suhu.
- Supaya percobaannya cepat selesai. *(Tujuannya agar perbandingannya adil.)*

**Petunjuk:** Apa yang sedang diuji?

### ip19 · MOTS [perlu diperiksa guru]

> Es batu dibiarkan di meja.

**Soal:** Perubahan wujud apa yang terjadi?

Jawaban:

- ✔ Mencair
- Menguap *(Menguap adalah cair menjadi gas.)*
- Membeku *(Membeku adalah cair menjadi padat.)*

Alasan:

- ✔ Es padat menerima kalor lalu menjadi cair.
- Es menghilang tanpa berubah wujud. *(Zatnya tetap ada sebagai air.)*

**Petunjuk:** Dari padat menjadi apa?

### ip20 · MOTS [perlu diperiksa guru]

> Kapur barus di lemari lama-lama mengecil.

**Soal:** Peristiwa apa ini?

Jawaban:

- ✔ Menyublim
- Mencair *(Tidak ada cairan yang terbentuk.)*
- Mengembun *(Mengembun mengubah gas menjadi cair.)*

Alasan:

- ✔ Padatan berubah langsung menjadi gas.
- Kapur barus dimakan debu. *(Debu tidak membuat zat padat mengecil.)*

**Petunjuk:** Apakah ada cairan di lemari?

### ip21 · MOTS [perlu diperiksa guru]

> Rel kereta api diberi celah di sambungannya.

**Soal:** Apa tujuannya?

Jawaban:

- ✔ Memberi ruang saat rel memuai
- Menghemat besi saja *(Alasan utamanya bukan penghematan.)*
- Agar kereta berbunyi *(Bunyi hanya akibat sampingan.)*

Alasan:

- ✔ Logam memanjang saat panas.
- Logam menyusut saat panas. *(Saat panas, logam memuai.)*

**Petunjuk:** Apa yang terjadi pada logam di siang terik?

### ip22 · MOTS [perlu diperiksa guru]

> Panas matahari sampai ke bumi melewati ruang hampa.

**Soal:** Perpindahan kalor apa ini?

Jawaban:

- ✔ Radiasi
- Konduksi *(Konduksi butuh benda perantara.)*
- Konveksi *(Konveksi butuh zat yang mengalir.)*

Alasan:

- ✔ Radiasi tidak memerlukan zat perantara.
- Ruang hampa penuh udara panas. *(Ruang hampa tidak berisi udara.)*

**Petunjuk:** Adakah perantara di ruang hampa?

### ip23 · MOTS [perlu diperiksa guru]

> Gagang panci dibuat dari plastik keras.

**Soal:** Mengapa?

Jawaban:

- ✔ Plastik sulit menghantarkan panas
- Plastik menghantarkan panas dengan cepat *(Gagang akan panas dan melukai tangan.)*
- Plastik membuat masakan matang *(Gagang tidak memasak makanan.)*

Alasan:

- ✔ Bahan isolator menahan aliran kalor ke tangan.
- Plastik lebih berat daripada logam. *(Bukan berat yang menjadi alasan.)*

**Petunjuk:** Apa yang dirasakan tangan?

### ip24 · MOTS [perlu diperiksa guru]

> Garam dapur dibuat dari air laut di tambak.

**Soal:** Cara pemisahan apa yang dipakai?

Jawaban:

- ✔ Penguapan
- Penyaringan *(Garam yang larut lolos dari saringan.)*
- Magnet *(Garam tidak ditarik magnet.)*

Alasan:

- ✔ Air menguap dan garam tertinggal.
- Garam ikut menguap bersama air. *(Garam tetap tertinggal di tambak.)*

**Petunjuk:** Apa yang hilang dari tambak?

### ip25 · MOTS [perlu diperiksa guru]

> Kayu dibakar menjadi arang dan abu.

**Soal:** Perubahan apa ini?

Jawaban:

- ✔ Perubahan kimia
- Perubahan fisika *(Perubahan fisika tidak menghasilkan zat baru.)*
- Perubahan wujud cair *(Tidak ada cairan yang menjadi inti perubahan.)*

Alasan:

- ✔ Terbentuk zat baru yang tidak bisa kembali menjadi kayu.
- Bentuknya berubah, jadi pasti fisika. *(Bentuk berubah bisa terjadi pada keduanya.)*

**Petunjuk:** Bisakah abu menjadi kayu lagi?

### ip26 · MOTS [perlu diperiksa guru]

> Balon yang ditaruh di bawah terik matahari mengembang.

**Soal:** Mengapa?

Jawaban:

- ✔ Udara di dalamnya memuai
- Karetnya menambah udara *(Karet tidak menghasilkan udara.)*
- Udara dari luar menembus masuk *(Balon yang terikat tertutup.)*

Alasan:

- ✔ Gas bertambah volume saat dipanaskan.
- Udara menjadi lebih sedikit tetapi lebih besar. *(Jumlah udaranya tetap; ruang yang diisinya bertambah.)*

**Petunjuk:** Apa pengaruh panas pada gas?

### ip27 · HOTS [perlu diperiksa guru]

> Dua gelas berisi air panas sama banyak. Gelas A ditutup, gelas B terbuka. Setelah 10 menit, air A lebih hangat.

**Soal:** Penjelasan mana yang paling tepat?

Jawaban:

- ✔ Tutup mengurangi penguapan dan aliran udara yang membawa panas keluar.
- Tutup gelas menghasilkan panas baru sehingga air di dalamnya terus dipanaskan. *(Tutup tidak menjadi sumber kalor.)*
- Air B membeku sebagian. *(Suhu ruangan tidak membekukan air.)*

Alasan:

- ✔ Panas lebih sedikit keluar dari gelas yang tertutup.
- Gelas A diisi lebih banyak. *(Soal menyebut sama banyak.)*

**Petunjuk:** Lewat mana panas bisa keluar?

### ip28 · HOTS [perlu diperiksa guru]

> Termos memiliki dua dinding dengan ruang hampa di antaranya dan permukaan mengilap.

**Soal:** Bagaimana termos menjaga minuman tetap panas?

Jawaban:

- ✔ Ruang hampa menghambat konduksi dan konveksi, permukaan mengilap memantulkan radiasi.
- Termos memanaskan minuman terus-menerus dengan panas yang disimpan di dinding luarnya. *(Termos biasa tidak punya pemanas.)*
- Permukaan mengilap menyerap panas dari luar. *(Permukaan mengilap memantulkan, bukan menyerap.)*

Alasan:

- ✔ Tiga jalur perpindahan kalor sama-sama dihambat.
- Ruang hampa berisi udara yang memberi panas. *(Hampa berarti hampir tidak ada udara.)*

**Petunjuk:** Ada tiga cara kalor berpindah.

### ip29 · HOTS [perlu diperiksa guru]

> Ibu mencuci baju. Baju yang direntangkan di tempat berangin kering lebih cepat daripada yang dilipat di ruang tertutup.

**Soal:** Faktor apa yang berperan?

Jawaban:

- ✔ Luas permukaan dan aliran udara mempercepat penguapan.
- Warna baju saja. *(Soal membedakan cara jemur, bukan warna.)*
- Baju yang dilipat menyerap lebih banyak angin. *(Lipatan justru menghalangi udara.)*

Alasan:

- ✔ Air lebih mudah menguap jika permukaan luas dan udara berganti.
- Angin menambah air pada baju. *(Angin membawa uap air pergi.)*

**Petunjuk:** Bandingkan dua keadaan itu.

### ip30 · HOTS [perlu diperiksa guru]

> Campuran serbuk besi, pasir, dan garam akan dipisahkan.

**Soal:** Urutan mana yang paling tepat?

Jawaban:

- ✔ Ambil besi dengan magnet, larutkan garam, saring pasir, uapkan air.
- Uapkan dulu seluruh campuran, lalu saring sisanya dan pisahkan garam dengan magnet. *(Campuran kering tidak punya air untuk diuapkan.)*
- Saring campuran kering, lalu pakai magnet pada garam. *(Garam tidak ditarik magnet.)*

Alasan:

- ✔ Setiap langkah memakai sifat yang berbeda: kemagnetan, kelarutan, ukuran, dan penguapan.
- Urutan apa pun selalu memberi hasil sama. *(Beberapa urutan tidak memisahkan apa-apa.)*

**Petunjuk:** Sifat apa yang hanya dimiliki besi?

### ip31 · HOTS [perlu diperiksa guru]

> Satu sendok logam dan satu sendok kayu diletakkan di sup panas selama lima menit.

**Soal:** Mana yang gagangnya lebih panas dan mengapa?

Jawaban:

- ✔ Logam, karena logam menghantarkan kalor lebih baik.
- Kayu, karena bahan dari alam menyimpan panas lebih lama. *(Asal bahan tidak menentukan daya hantar.)*
- Sama, karena ada di sup yang sama. *(Bahan yang berbeda menghantarkan berbeda.)*

Alasan:

- ✔ Konduktor mengalirkan kalor dari ujung ke gagang lebih cepat.
- Logam lebih mengilap sehingga panas. *(Kilap bukan penyebab hantaran di sini.)*

**Petunjuk:** Bahan mana yang disebut konduktor?

### ip32 · HOTS [perlu diperiksa guru]

> Rani membandingkan larutnya dua gula: gula halus di air dingin dan gula batu di air panas. Gula halus belum tentu menang.

**Soal:** Mengapa percobaan itu tidak adil?

Jawaban:

- ✔ Dua hal dibuat berbeda sekaligus: ukuran gula dan suhu air.
- Gula batu tidak bisa larut di air, baik air panas maupun dingin. *(Gula jelas bisa larut di air.)*
- Airnya harus selalu dingin. *(Suhu boleh apa saja asal hanya itu yang diuji.)*

Alasan:

- ✔ Penyebab perbedaan tidak bisa dipisahkan.
- Rani tidak memakai sendok emas. *(Jenis sendok tidak relevan di sini.)*

**Petunjuk:** Berapa banyak hal yang berbeda?

### ip33 · HOTS [perlu diperiksa guru]

> Di pagi dingin, rumput basah oleh embun walau semalam tidak hujan.

**Soal:** Urutan peristiwanya?

Jawaban:

- ✔ Udara mendingin, uap air melepas kalor, lalu mengembun di rumput.
- Rumput mengeluarkan air hujan hari sebelumnya yang disimpan di dalam daunnya. *(Tidak ada hujan semalam.)*
- Es mencair dari dalam tanah. *(Tidak ada es yang disebutkan.)*

Alasan:

- ✔ Uap di udara berubah menjadi cair saat bersentuhan dengan permukaan dingin.
- Embun turun dari bintang. *(Air di embun berasal dari udara.)*

**Petunjuk:** Dari mana air bisa datang tanpa hujan?

### ip34 · HOTS [perlu diperiksa guru]

> Sepotong besi dibiarkan di luar dan berkarat, sedangkan besi yang dicat tetap mulus.

**Soal:** Apa penjelasan paling tepat?

Jawaban:

- ✔ Cat menghalangi air dan udara menyentuh besi.
- Cat mengubah besi menjadi plastik. *(Besi tetap besi di bawah cat.)*
- Karat terjadi hanya karena cahaya. *(Karat memerlukan air dan oksigen.)*

Alasan:

- ✔ Karat adalah zat baru dari reaksi besi dengan air dan oksigen.
- Besi berkarat karena tua saja. *(Umur bukan satu-satunya sebab; kontak dengan air penting.)*

**Petunjuk:** Apa yang ditahan cat?

### ip35 · HOTS [perlu diperiksa guru]

> Satu botol plastik berisi penuh air dimasukkan ke pembeku, lalu botolnya menggembung.

**Soal:** Mengapa?

Jawaban:

- ✔ Air menjadi es dengan volume lebih besar.
- Udara dari pembeku masuk ke botol. *(Botol tertutup.)*
- Plastik menyusut menjadi lebih besar. *(Menyusut berarti mengecil.)*

Alasan:

- ✔ Air memuai saat membeku, berbeda dari kebanyakan zat.
- Semua benda mengecil saat dingin, jadi botol mengecil. *(Faktanya botol menggembung.)*

**Petunjuk:** Bandingkan volume air dan es.

## Hentak Gaya (gaya, pesawat sederhana)

### g1 · MOTS [perlu diperiksa guru]

> Kotak yang sama ditarik di lantai keramik dan di karpet.

**Soal:** Di mana diperlukan tarikan lebih kuat?

Jawaban:

- ✔ Di karpet
- Di keramik *(Keramik licin, jadi gesekannya kecil.)*
- Sama saja *(Permukaan yang berbeda memberi gesekan berbeda.)*

Alasan:

- ✔ Permukaan kasar menimbulkan gaya gesek lebih besar.
- Karpet membuat kotak menjadi lebih berat. *(Berat kotak tidak berubah.)*

**Petunjuk:** Mana yang lebih kasar?

### g2 · HOTS [perlu diperiksa guru]

> Dara mengungkit batu dengan kayu panjang. Titik tumpunya bisa digeser.

**Soal:** Agar lebih ringan, ke mana titik tumpu digeser?

Jawaban:

- ✔ Mendekati batu
- Mendekati tangan Dara *(Lengan kuasa menjadi pendek, sehingga terasa lebih berat.)*
- Posisinya tidak berpengaruh *(Panjang lengan ungkit sangat berpengaruh.)*

Alasan:

- ✔ Jarak tangan ke tumpuan menjadi lebih panjang.
- Batu menjadi lebih ringan jika didekati. *(Berat batu tetap. Yang berubah adalah lengan ungkitnya.)*

**Petunjuk:** Bandingkan jarak tangan ke tumpuan.

### g3 · MOTS [perlu diperiksa guru]

> Sebuah paku, penghapus karet, dan sendok plastik didekatkan ke magnet.

**Soal:** Benda mana yang tertarik?

Jawaban:

- ✔ Paku besi
- Sendok plastik *(Plastik tidak ditarik magnet.)*
- Semua benda kecil *(Ukuran tidak menentukan. Bahannya yang menentukan.)*

Alasan:

- ✔ Magnet menarik bahan tertentu seperti besi.
- Benda yang mengilap pasti tertarik. *(Banyak benda mengilap tidak ditarik magnet.)*

**Petunjuk:** Apa bahan tiap benda?

### g4 · HOTS [perlu diperiksa guru]

> Untuk menaikkan drum ke bak truk, pekerja memakai papan miring. Ada papan 2 m dan papan 4 m.

**Soal:** Papan mana yang membuat dorongan lebih ringan?

Jawaban:

- ✔ Papan 4 m
- Papan 2 m *(Papan pendek lebih curam, jadi dorongannya lebih berat.)*
- Keduanya sama *(Kemiringannya berbeda.)*

Alasan:

- ✔ Papan panjang lebih landai, walau jaraknya lebih jauh.
- Jarak yang lebih pendek selalu lebih ringan. *(Lebih dekat, tetapi lebih curam.)*

**Petunjuk:** Papan mana yang lebih landai?

### g5 · MOTS [perlu diperiksa guru]

> Bola dilempar ke atas, melambat, berhenti sesaat, lalu jatuh.

**Soal:** Gaya apa yang terus menariknya ke bawah?

Jawaban:

- ✔ Gravitasi
- Gaya magnet *(Bola tidak harus terbuat dari besi untuk jatuh.)*
- Tidak ada gaya saat bola di puncak *(Di puncak pun bumi tetap menarik bola.)*

Alasan:

- ✔ Bumi menarik benda ke arah pusatnya sepanjang waktu.
- Bola jatuh karena tenaganya habis saja. *(Tanpa tarikan bumi, bola tidak akan berbalik turun.)*

**Petunjuk:** Apa yang menarik benda ke tanah?

### g6 · MOTS [perlu diperiksa guru]

> Rantai sepeda diberi pelumas.

**Soal:** Apa tujuannya?

Jawaban:

- ✔ Mengurangi gesekan antarbagian
- Menambah gesekan agar tidak lepas *(Pelumas membuat permukaan licin.)*
- Membuat sepeda lebih berat *(Itu bukan tujuan pelumasan.)*

Alasan:

- ✔ Pelumas melapisi permukaan sehingga tidak saling menggesek kuat.
- Pelumas menghilangkan gravitasi. *(Gravitasi tidak bisa dihilangkan dengan minyak.)*

**Petunjuk:** Bagaimana rasanya permukaan berminyak?

### t2 · HOTS [perlu diperiksa guru]

> Dara menjatuhkan mobil mainan dari bidang miring dengan lantai berbeda: kayu, kain, dan pasir. Ia mengukur jarak luncurnya.

**Soal:** Apa yang sengaja diubah Dara?

Jawaban:

- ✔ Jenis lantai
- Jarak luncur *(Jarak adalah hasil yang diukur.)*
- Mobil mainannya *(Mobil harus sama agar adil.)*

Alasan:

- ✔ Lantai diganti-ganti untuk melihat pengaruhnya pada jarak.
- Yang diukur selalu yang diubah. *(Yang diukur adalah akibat dari perubahan.)*

**Petunjuk:** Bedakan yang diubah dan yang diukur.

### ip36 · MOTS [perlu diperiksa guru]

> Dara mendorong meja hingga bergeser.

**Soal:** Dorongan termasuk apa?

Jawaban:

- ✔ Gaya
- Massa *(Massa adalah banyaknya zat.)*
- Suhu *(Suhu tidak menggeser meja.)*

Alasan:

- ✔ Dorongan dapat mengubah gerak benda.
- Semua gaya tidak mengubah apa pun. *(Gaya dapat menggerakkan atau mengubah bentuk.)*

**Petunjuk:** Apa yang mengubah keadaan diam?

### ip37 · MOTS [perlu diperiksa guru]

> Anak-anak bermain ketapel dengan karet.

**Soal:** Gaya apa yang dipakai melontarkan batu?

Jawaban:

- ✔ Gaya pegas
- Gaya magnet *(Karet tidak menarik dengan magnet.)*
- Gaya listrik *(Tidak ada sumber listrik.)*

Alasan:

- ✔ Karet yang ditarik berusaha kembali ke bentuk semula.
- Batu melontar karena karetnya berat. *(Yang berperan adalah kelenturan karet.)*

**Petunjuk:** Apa sifat karet saat ditarik?

### ip38 · MOTS [perlu diperiksa guru]

> Gunting dipakai memotong kertas.

**Soal:** Gunting termasuk pesawat sederhana apa?

Jawaban:

- ✔ Tuas
- Katrol *(Katrol memakai roda dan tali.)*
- Bidang miring *(Bidang miring berupa permukaan miring.)*

Alasan:

- ✔ Ada titik tumpu di sekrup tengahnya.
- Gunting hanya sekadar dua pisau tanpa tumpuan. *(Sekrup menjadi titik tumpu.)*

**Petunjuk:** Di mana bilahnya berputar?

### ip39 · MOTS [perlu diperiksa guru]

> Timba sumur memakai roda beralur dan tali.

**Soal:** Alat itu disebut?

Jawaban:

- ✔ Katrol
- Tuas *(Tidak ada batang yang bertumpu.)*
- Baji *(Baji dipakai membelah benda.)*

Alasan:

- ✔ Roda beralur mengubah arah tarikan.
- Tali membuat air lebih ringan. *(Massa air tidak berubah.)*

**Petunjuk:** Bagian apa yang berputar?

### ip40 · MOTS [perlu diperiksa guru]

> Ban sepeda diberi alur.

**Soal:** Mengapa?

Jawaban:

- ✔ Memperbesar gesekan agar tidak selip
- Memperkecil gesekan *(Gesekan kecil membuat mudah tergelincir.)*
- Agar sepeda lebih ringan *(Alur tidak bertujuan mengurangi berat.)*

Alasan:

- ✔ Alur membantu ban mencengkeram jalan.
- Alur membuat ban bisa terbang. *(Sepeda tetap menempel di jalan.)*

**Petunjuk:** Apa yang terjadi di jalan basah jika ban licin?

### ip41 · MOTS [perlu diperiksa guru]

> Apel jatuh dari pohon ke tanah.

**Soal:** Gaya apa penyebabnya?

Jawaban:

- ✔ Gravitasi
- Gesek *(Gesekan melawan gerak, bukan menjatuhkan.)*
- Pegas *(Tidak ada pegas.)*

Alasan:

- ✔ Bumi menarik benda ke pusatnya.
- Apel jatuh karena ingin ke tanah. *(Benda tidak punya keinginan.)*

**Petunjuk:** Siapa yang menarik apel?

### ip42 · MOTS [perlu diperiksa guru]

> Kompas menunjuk arah utara-selatan.

**Soal:** Mengapa?

Jawaban:

- ✔ Jarumnya magnet dan bumi bersifat seperti magnet besar
- Jarumnya selalu didorong angin yang bertiup dari selatan *(Kompas bekerja juga di ruang tertutup.)*
- Jarumnya mengikuti matahari *(Kompas bekerja pada malam hari.)*

Alasan:

- ✔ Magnet dapat saling memengaruhi.
- Utara selalu berada di atas meja. *(Arah utara ditentukan oleh bumi.)*

**Petunjuk:** Apa sifat jarum kompas?

### ip43 · MOTS [perlu diperiksa guru]

> Pisau tajam lebih mudah memotong.

**Soal:** Pisau bekerja sebagai pesawat sederhana apa?

Jawaban:

- ✔ Baji
- Katrol *(Tidak ada roda.)*
- Roda berporos *(Bilah tidak berputar.)*

Alasan:

- ✔ Ujung tipis membelah benda dengan gaya terpusat.
- Pisau tajam menambah berat makanan. *(Berat makanan tidak berubah.)*

**Petunjuk:** Bagaimana bentuk ujungnya?

### ip44 · HOTS [perlu diperiksa guru]

> Untuk memindahkan peti 40 kg ke teras setinggi 1 m, ada papan 1 m, 2 m, dan 3 m.

**Soal:** Papan mana yang paling ringan dorongannya, dan apa konsekuensinya?

Jawaban:

- ✔ 3 m, dorongan paling ringan tetapi jarak paling jauh.
- 1 m, paling ringan karena jarak dorongnya paling dekat. *(Papan 1 m untuk naik 1 m sama dengan tegak, paling berat.)*
- 3 m, dorongan paling berat. *(Makin landai, makin ringan.)*

Alasan:

- ✔ Bidang miring menukar gaya dengan jarak.
- Semua papan sama karena tingginya sama. *(Kemiringan memengaruhi besar dorongan.)*

**Petunjuk:** Mana paling landai?

### ip45 · HOTS [perlu diperiksa guru]

> Pada jungkat-jungkit, Ali yang ringan ingin mengimbangi Budi yang berat.

**Soal:** Apa yang sebaiknya dilakukan?

Jawaban:

- ✔ Ali duduk lebih jauh dari tumpuan daripada Budi.
- Ali duduk lebih dekat ke tumpuan. *(Itu membuat pengaruh Ali makin kecil.)*
- Keduanya harus duduk di tumpuan. *(Jungkat-jungkit tidak bisa bermain jika keduanya di tengah.)*

Alasan:

- ✔ Lengan yang panjang mengimbangi berat yang kecil.
- Anak ringan harus menahan napas. *(Napas tidak memengaruhi keseimbangan.)*

**Petunjuk:** Apa yang bisa diubah selain berat?

### ip46 · HOTS [perlu diperiksa guru]

> Kelereng digelindingkan di lantai keramik lalu di karpet dengan dorongan sama. Di karpet berhenti lebih cepat.

**Soal:** Apa yang dapat disimpulkan?

Jawaban:

- ✔ Karpet memberi gesekan lebih besar sehingga gerak melambat lebih cepat.
- Karpet memiliki gravitasi lebih kuat sehingga kelereng tertahan di sana. *(Gravitasi di kedua tempat sama.)*
- Kelereng lebih berat di karpet. *(Massa kelereng tidak berubah.)*

Alasan:

- ✔ Hanya permukaan yang berbeda, dan gesekan melawan gerak.
- Kelereng lelah di karpet. *(Benda mati tidak bisa lelah.)*

**Petunjuk:** Apa yang berbeda dari dua percobaan?

### ip47 · HOTS [perlu diperiksa guru]

> Di bulan, gravitasi lebih kecil daripada di bumi. Astronaut membawa batu dari bumi ke bulan.

**Soal:** Apa yang berubah?

Jawaban:

- ✔ Beratnya berkurang, massanya tetap.
- Massanya berkurang, beratnya tetap. *(Banyaknya zat dalam batu tidak berubah.)*
- Keduanya hilang. *(Batu tetap ada zatnya.)*

Alasan:

- ✔ Berat bergantung tarikan gravitasi, massa tidak.
- Batu menyusut di bulan. *(Ukuran batu tidak berubah karena gravitasi.)*

**Petunjuk:** Bedakan berat dan massa.

### ip48 · HOTS [perlu diperiksa guru]

> Rina ingin menguji apakah kekuatan magnet berkurang jika jaraknya bertambah. Ia mencatat jumlah klip yang tertarik.

**Soal:** Rancangan mana yang adil?

Jawaban:

- ✔ Magnet dan klip sama, hanya jaraknya diubah.
- Tiap jarak memakai magnet berbeda. *(Perbedaan bisa berasal dari magnetnya.)*
- Klip diganti tiap jarak dengan ukuran beda. *(Ukuran klip ikut memengaruhi hasil.)*

Alasan:

- ✔ Hanya satu hal yang diubah agar akibatnya jelas.
- Jumlah klip harus selalu sama dari awal sampai akhir. *(Jumlah klip tertarik adalah yang diukur.)*

**Petunjuk:** Apa yang diubah dan diukur?

### ip49 · HOTS [perlu diperiksa guru]

> Seorang tukang memindahkan batu besar memakai linggis dengan batu kecil sebagai tumpuan. Linggisnya terlalu berat digunakan.

**Soal:** Dua perubahan mana yang membantu?

Jawaban:

- ✔ Pakai linggis lebih panjang dan dekatkan tumpuan ke batu besar.
- Pakai linggis yang lebih pendek dan jauhkan tumpuan dari batu besar itu. *(Itu memperpendek lengan kuasa.)*
- Tumpuan dipindah ke bawah tangan. *(Lengan kuasa menjadi hampir nol.)*

Alasan:

- ✔ Lengan kuasa yang panjang membuat gaya yang diperlukan lebih kecil.
- Linggis panjang membuat batu lebih ringan. *(Berat batu tetap.)*

**Petunjuk:** Panjangkan lengan di sisi tangan.

### ip50 · HOTS [perlu diperiksa guru]

> Parasut terjun membuat penerjun turun lebih pelan.

**Soal:** Mengapa?

Jawaban:

- ✔ Permukaan lebar memperbesar hambatan udara yang melawan gravitasi.
- Parasut menghilangkan gravitasi sehingga penerjun melayang turun perlahan. *(Gravitasi tetap bekerja.)*
- Parasut membuat penerjun lebih berat. *(Berat yang bertambah tidak memperlambat jatuh seperti ini.)*

Alasan:

- ✔ Udara menahan permukaan yang luas.
- Parasut mengeluarkan tenaga magnet. *(Tidak ada magnet yang terlibat.)*

**Petunjuk:** Apa yang ditabrak permukaan parasut?

### ip51 · HOTS [perlu diperiksa guru]

> Mobil mainan A dan B didorong sama kuat. A kosong, B diberi banyak beban. B bergerak lebih lambat.

**Soal:** Penjelasan mana yang paling tepat?

Jawaban:

- ✔ Dengan gaya sama, benda bermassa lebih besar lebih sulit dipercepat.
- Beban membuat gaya dorong pada mobil B hilang sebagian sebelum sampai ke roda. *(Gayanya tetap ada.)*
- Mobil B tidak mendapat gravitasi. *(Semua benda di bumi ditarik gravitasi.)*

Alasan:

- ✔ Massa memengaruhi seberapa cepat gerak berubah.
- Warna mobil B lebih gelap. *(Warna tidak disebut dan tidak relevan.)*

**Petunjuk:** Apa bedanya A dan B?

### ip52 · HOTS [perlu diperiksa guru]

> Lantai kamar mandi basah membuat orang mudah terpeleset.

**Soal:** Cara mana yang paling tepat mencegah, beserta alasannya?

Jawaban:

- ✔ Memakai alas kasar agar gesekan bertambah.
- Menuang minyak agar lantai licin. *(Lantai licin menambah bahaya.)*
- Menambah air agar kaki terasa ringan. *(Air memperkecil gesekan.)*

Alasan:

- ✔ Permukaan kasar mencengkeram telapak kaki.
- Gravitasi harus dikurangi di kamar mandi. *(Gravitasi tidak bisa diubah.)*

**Petunjuk:** Apa yang membuat licin?

### ip53 · HOTS [perlu diperiksa guru]

> Katrol tetap di tiang bendera tidak mengurangi besar gaya tarik.

**Soal:** Lalu apa gunanya?

Jawaban:

- ✔ Mengubah arah tarikan sehingga bisa menarik dari bawah.
- Membuat bendera menjadi lebih ringan saat ditarik ke atas tiang. *(Massa bendera tidak berubah.)*
- Tidak ada gunanya sama sekali. *(Tanpa katrol, orang harus memanjat.)*

Alasan:

- ✔ Menarik ke bawah lebih mudah dan aman daripada mengangkat ke atas.
- Katrol menghasilkan angin untuk bendera. *(Katrol tidak membuat angin.)*

**Petunjuk:** Dari mana orang menarik talinya?

## Kilat Cahaya (cahaya, listrik, bumi dan tata surya)

### y1 · MOTS [perlu diperiksa guru]

> Pensil di dalam gelas berisi air tampak patah.

**Soal:** Mengapa tampak demikian?

Jawaban:

- ✔ Cahaya dibiaskan saat berpindah dari air ke udara.
- Pensil menjadi lunak dan membengkok selama berada di air. *(Pensil tetap lurus saat diangkat.)*
- Cahaya dipantulkan seluruhnya oleh gelas. *(Jika dipantulkan seluruhnya, pensil di dalam tidak terlihat.)*

Alasan:

- ✔ Arah rambat cahaya berbelok di batas dua zat.
- Air memperbesar semua benda sehingga patah. *(Perbesaran saja tidak membuat benda tampak bergeser.)*

**Petunjuk:** Apa yang terjadi pada cahaya di permukaan air?

### y2 · MOTS [perlu diperiksa guru]

> Dua lampu dirangkai seri dengan satu baterai. Salah satu lampu putus.

**Soal:** Apa yang terjadi pada lampu yang lain?

Jawaban:

- ✔ Ikut padam
- Tetap menyala *(Pada rangkaian seri hanya ada satu jalan arus.)*
- Menyala lebih terang *(Arusnya terputus sehingga tidak menyala.)*

Alasan:

- ✔ Jalan arus satu-satunya terputus.
- Baterainya langsung habis. *(Baterai tidak habis karena satu lampu putus.)*

**Petunjuk:** Ada berapa jalan untuk arus?

### y3 · HOTS [perlu diperiksa guru]

> Sebuah lampu tidak menyala. Baterainya baru dan lampunya baik, tetapi salah satu kabel diikat dengan tali plastik ke kutub baterai.

**Soal:** Apa penyebabnya?

Jawaban:

- ✔ Plastik tidak menghantarkan listrik.
- Baterainya terlalu baru. *(Baterai baru justru siap dipakai.)*
- Kabelnya terlalu pendek. *(Kabel pendek tetap bisa menghantarkan listrik.)*

Alasan:

- ✔ Rangkaian tidak tertutup karena ada bahan isolator.
- Tali membuat arus berjalan terlalu cepat. *(Isolator menghalangi arus, bukan mempercepatnya.)*

**Petunjuk:** Bahan apa yang memisahkan kabel dan baterai?

### y4 · MOTS [perlu diperiksa guru]

> Di satu kota matahari baru terbit, sedangkan di kota jauh di sebelah barat masih gelap.

**Soal:** Apa penyebabnya?

Jawaban:

- ✔ Bumi berputar pada porosnya.
- Bumi mengelilingi matahari sekali sehari. *(Mengelilingi matahari memerlukan sekitar satu tahun.)*
- Matahari mengelilingi bumi. *(Yang berputar adalah bumi.)*

Alasan:

- ✔ Perputaran bumi membuat tiap tempat bergantian menghadap matahari.
- Kota di barat lebih dingin. *(Suhu tidak menentukan siang dan malam.)*

**Petunjuk:** Gerak bumi mana yang berlangsung 24 jam?

### y5 · MOTS [perlu diperiksa guru]

> Malam ini bulan tampak terang.

**Soal:** Dari mana cahaya bulan berasal?

Jawaban:

- ✔ Pantulan cahaya matahari
- Bulan menghasilkan cahaya sendiri *(Bulan bukan sumber cahaya.)*
- Pantulan lampu dari bumi *(Lampu bumi terlalu lemah untuk itu.)*

Alasan:

- ✔ Bulan memantulkan sinar matahari yang mengenainya.
- Semua benda di langit menyala sendiri. *(Planet dan bulan tidak menghasilkan cahaya.)*

**Petunjuk:** Apakah bulan sumber cahaya?

### y6 · MOTS [perlu diperiksa guru]

> Bayangan tongkat di pagi hari panjang, dan menjelang tengah hari memendek.

**Soal:** Mengapa panjang bayangan berubah?

Jawaban:

- ✔ Arah datang sinar matahari berubah.
- Tongkatnya menyusut. *(Panjang tongkat tidak berubah.)*
- Matahari makin jauh di siang hari. *(Perubahan jarak dalam sehari tidak memendekkan bayangan.)*

Alasan:

- ✔ Makin tinggi matahari, makin pendek bayangan.
- Bayangan memendek karena udara panas. *(Suhu udara tidak menentukan panjang bayangan.)*

**Petunjuk:** Di mana posisi matahari pada tengah hari?

### ip54 · MOTS [perlu diperiksa guru]

> Dara bercermin di cermin datar.

**Soal:** Bagaimana bayangannya?

Jawaban:

- ✔ Tegak dan sama besar
- Terbalik dan kecil *(Itu bukan sifat cermin datar.)*
- Selalu lebih besar *(Cermin datar tidak memperbesar.)*

Alasan:

- ✔ Cermin datar memantulkan dengan bentuk yang sama.
- Cermin membuat gambar baru yang acak. *(Bayangan mengikuti bentuk benda.)*

**Petunjuk:** Bandingkan tinggimu dengan bayangan.

### ip55 · MOTS [perlu diperiksa guru]

> Sendok logam mengilap dipakai bercermin di bagian cembung.

**Soal:** Bayangan wajah tampak bagaimana?

Jawaban:

- ✔ Lebih kecil dan tegak
- Lebih besar dan terbalik *(Itu bisa terjadi pada sisi cekung tertentu.)*
- Tidak ada bayangan *(Permukaan mengilap memantulkan.)*

Alasan:

- ✔ Permukaan cembung menyebarkan cahaya sehingga bayangan mengecil.
- Sendok menyerap semua cahaya. *(Jika diserap semua, tidak terlihat apa-apa.)*

**Petunjuk:** Bagaimana bentuk permukaannya?

### ip56 · MOTS [perlu diperiksa guru]

> Guntur terdengar setelah kilat terlihat.

**Soal:** Mengapa?

Jawaban:

- ✔ Cahaya merambat jauh lebih cepat daripada bunyi
- Bunyi lebih cepat daripada cahaya *(Jika begitu, guntur terdengar lebih dulu.)*
- Guntur terjadi di tempat lain *(Keduanya berasal dari peristiwa yang sama.)*

Alasan:

- ✔ Cahaya sampai ke mata lebih dulu.
- Telinga lebih lambat berpikir daripada mata. *(Perbedaan terutama pada kecepatan rambat.)*

**Petunjuk:** Mana yang merambat lebih cepat?

### ip57 · MOTS [perlu diperiksa guru]

> Saklar lampu dimatikan.

**Soal:** Apa yang terjadi pada rangkaian?

Jawaban:

- ✔ Terbuka sehingga arus berhenti
- Tertutup sehingga arus mengalir *(Lampu akan menyala jika tertutup.)*
- Baterai hilang *(Saklar tidak menghilangkan sumber.)*

Alasan:

- ✔ Jalan arus diputus.
- Saklar menyimpan arus. *(Saklar hanya menyambung atau memutus.)*

**Petunjuk:** Apa fungsi saklar?

### ip58 · MOTS [perlu diperiksa guru]

> Dara mengamati model tata surya.

**Soal:** Planet mana yang paling dekat dengan matahari?

Jawaban:

- ✔ Merkurius
- Venus *(Venus berada di urutan kedua.)*
- Mars *(Mars berada di urutan keempat.)*

Alasan:

- ✔ Merkurius menempati orbit pertama.
- Merkurius paling besar sehingga paling dekat. *(Merkurius justru planet terkecil.)*

**Petunjuk:** Ingat urutan planet dari matahari.

### ip59 · MOTS [perlu diperiksa guru]

> Bumi berputar pada porosnya.

**Soal:** Apa nama gerak itu?

Jawaban:

- ✔ Rotasi
- Revolusi *(Revolusi adalah gerak mengelilingi matahari.)*
- Gravitasi *(Gravitasi adalah gaya tarik.)*

Alasan:

- ✔ Perputaran pada poros sendiri disebut rotasi.
- Rotasi membuat bumi diam. *(Rotasi berarti bumi bergerak.)*

**Petunjuk:** Bedakan berputar dan mengelilingi.

### ip60 · MOTS [perlu diperiksa guru]

> Pelangi muncul setelah hujan saat matahari bersinar.

**Soal:** Peristiwa cahaya apa yang berperan?

Jawaban:

- ✔ Penguraian cahaya oleh tetes air
- Pemuaian awan *(Pemuaian tidak membuat warna.)*
- Perambatan bunyi *(Bunyi bukan cahaya.)*

Alasan:

- ✔ Cahaya putih terurai menjadi berbagai warna.
- Air hujan dicat warna. *(Air hujan tidak berwarna.)*

**Petunjuk:** Dari mana warna berasal?

### ip61 · MOTS [perlu diperiksa guru]

> Pada rangkaian paralel, satu lampu putus.

**Soal:** Lampu lain bagaimana?

Jawaban:

- ✔ Tetap menyala
- Ikut padam *(Itu ciri rangkaian seri.)*
- Meledak *(Tidak ada dasar untuk itu.)*

Alasan:

- ✔ Tiap lampu punya jalan arus sendiri.
- Lampu lain memakai arus lampu yang putus saja. *(Cabangnya terpisah.)*

**Petunjuk:** Berapa jalan arus yang ada?

### ip62 · MOTS [perlu diperiksa guru]

> Benda gelap yang tidak tembus cahaya berdiri di depan lampu.

**Soal:** Apa yang terbentuk di belakangnya?

Jawaban:

- ✔ Bayangan
- Pelangi *(Pelangi butuh penguraian cahaya.)*
- Gema *(Gema berhubungan dengan bunyi.)*

Alasan:

- ✔ Cahaya merambat lurus dan terhalang.
- Cahaya berbelok menembus benda gelap. *(Benda itu tidak tembus cahaya.)*

**Petunjuk:** Apa yang terjadi pada cahaya yang terhalang?

### ip63 · HOTS [perlu diperiksa guru]

> Gerhana matahari terjadi.

**Soal:** Susunan mana yang benar dan mengapa matahari tertutup?

Jawaban:

- ✔ Matahari, bulan, bumi segaris; bulan menghalangi cahaya ke bumi.
- Matahari, bumi, bulan segaris; bumi menghalangi cahaya matahari ke bulan. *(Susunan itu menghasilkan gerhana bulan.)*
- Bulan, matahari, bumi; matahari menghalangi bulan. *(Bulan tidak pernah berada di seberang matahari dari bumi dalam susunan itu.)*

Alasan:

- ✔ Benda di tengah menghalangi cahaya ke benda berikutnya.
- Matahari padam sebentar. *(Matahari tidak padam saat gerhana.)*

**Petunjuk:** Siapa yang berada di tengah?

### ip64 · HOTS [perlu diperiksa guru]

> Tiga lampu identik: rangkaian A seri, rangkaian B paralel, baterai sama.

**Soal:** Rangkaian mana yang lampunya lebih terang?

Jawaban:

- ✔ Paralel, karena tiap lampu mendapat tegangan penuh baterai.
- Seri, karena arus yang sama melewati semua lampu sekaligus. *(Pada seri tegangan terbagi, sehingga redup.)*
- Sama saja, karena baterainya sama. *(Susunan kabel memengaruhi pembagian tegangan.)*

Alasan:

- ✔ Pada paralel tiap lampu terhubung langsung ke dua kutub baterai.
- Lampu paralel tidak perlu baterai. *(Semua lampu tetap memerlukan sumber.)*

**Petunjuk:** Bagaimana tegangan dibagi?

### ip65 · HOTS [perlu diperiksa guru]

> Rudi berada 680 meter dari dinding tebing dan berteriak. Bunyi merambat 340 m per detik.

**Soal:** Setelah berapa detik gema terdengar?

Jawaban:

- ✔ 4 detik
- 2 detik *(Itu waktu sampai ke dinding saja.)*
- 1 detik *(Jarak 340 m belum sampai ke tebing.)*

Alasan:

- ✔ Bunyi pergi dan kembali, jadi menempuh 1.360 m.
- Bunyi hanya perlu sampai ke dinding untuk terdengar gema. *(Gema terdengar setelah bunyi kembali.)*

**Petunjuk:** Hitung jarak pergi dan pulang.

### ip66 · HOTS [perlu diperiksa guru]

> Dua tempat, A di khatulistiwa dan B dekat kutub. Sinar matahari tiba tegak di A dan miring di B.

**Soal:** Mengapa B lebih dingin?

Jawaban:

- ✔ Energi yang sama tersebar di area lebih luas saat sinar miring.
- B jauh lebih dekat ke es sehingga sinar matahari tidak bisa memanaskannya. *(Selisih jarak itu sangat kecil.)*
- Matahari hanya menyinari A. *(B tetap mendapat sinar, walau miring.)*

Alasan:

- ✔ Sinar miring memberi panas per luas yang lebih sedikit.
- Es di kutub memantulkan bunyi. *(Bunyi tidak berkaitan dengan suhu.)*

**Petunjuk:** Bandingkan senter tegak dan miring.

### ip67 · HOTS [perlu diperiksa guru]

> Fase bulan berubah dari sabit, setengah, hingga penuh.

**Soal:** Apa penyebab utamanya?

Jawaban:

- ✔ Bagian bulan yang terkena matahari terlihat berbeda dari bumi saat bulan mengorbit.
- Bayangan awan di bumi menutupi sebagian bulan secara bergiliran. *(Awan tidak membuat pola teratur.)*
- Bulan menyala dan padam sendiri. *(Bulan bukan sumber cahaya.)*

Alasan:

- ✔ Posisi bulan terhadap bumi dan matahari berubah.
- Bulan membesar lalu mengecil. *(Ukuran bulan tetap.)*

**Petunjuk:** Apa yang berubah saat bulan mengelilingi bumi?

### ip68 · HOTS [perlu diperiksa guru]

> Lampu di kamar tetap mati. Senter dari baterai yang sama menyala saat baterainya dipindah. Lampu kamar baru.

**Soal:** Langkah pemeriksaan mana yang paling masuk akal berikutnya?

Jawaban:

- ✔ Periksa kabel dan saklar, karena sumber baterai dan lampu sudah dicek.
- Ganti baterai senter dan baterai cadangan sekali lagi sampai lampu menyala. *(Baterai terbukti berfungsi.)*
- Ganti lampu berkali-kali. *(Lampu baru sudah dipasang.)*

Alasan:

- ✔ Dengan menyingkirkan penyebab yang terbukti baik, sisanya diperiksa.
- Rangkaian selalu rusak tanpa sebab. *(Setiap kerusakan punya sebab.)*

**Petunjuk:** Apa yang belum diperiksa?

### ip69 · HOTS [perlu diperiksa guru]

> Seorang anak melihat dasar kolam tampak lebih dangkal daripada aslinya.

**Soal:** Apa bahayanya dan penyebabnya?

Jawaban:

- ✔ Bisa salah menilai kedalaman, karena cahaya dibiaskan di permukaan air.
- Aman, karena kolam memang sedangkal yang terlihat dari tepi. *(Kedalaman asli lebih besar daripada yang terlihat.)*
- Mata menjadi rabun karena air. *(Pengaruhnya pada arah cahaya, bukan pada mata.)*

Alasan:

- ✔ Cahaya dari dasar berbelok saat keluar ke udara.
- Dasar kolam naik sendiri. *(Dasar kolam tidak bergerak.)*

**Petunjuk:** Apa yang terjadi pada cahaya di batas air?

### ip70 · HOTS [perlu diperiksa guru]

> Bumi mengorbit matahari dalam 1 tahun, porosnya miring. Saat belahan utara condong ke matahari, di sana musim panas.

**Soal:** Apa yang terjadi di belahan selatan pada waktu itu?

Jawaban:

- ✔ Musim dingin, karena condong menjauhi matahari.
- Musim panas juga, karena matahari sama. *(Kemiringan membuat sinar berbeda di dua belahan.)*
- Tidak ada siang sama sekali di seluruh selatan. *(Hanya daerah kutub yang bisa gelap lama.)*

Alasan:

- ✔ Selatan menerima sinar lebih miring saat utara condong.
- Jarak bumi ke matahari satu-satunya penyebab musim. *(Kemiringan poros adalah penyebab utamanya.)*

**Petunjuk:** Jika utara mendekat, selatan bagaimana?

### ip71 · HOTS [perlu diperiksa guru]

> Alat A menghasilkan cahaya dan panas, alat B mengubah listrik menjadi gerak.

**Soal:** Pasangan mana yang tepat?

Jawaban:

- ✔ A lampu pijar, B kipas angin.
- A kipas angin, B lampu pijar. *(Terbalik: kipas menghasilkan gerak.)*
- A setrika, B senter. *(Senter menghasilkan cahaya, bukan gerak.)*

Alasan:

- ✔ Perubahan energi tiap alat cocok dengan hasil kerjanya.
- Semua alat listrik hanya menghasilkan panas. *(Alat listrik mengubah energi menjadi berbagai bentuk.)*

**Petunjuk:** Apa hasil utama tiap alat?

### ip72 · HOTS [perlu diperiksa guru]

> Bayangan tongkat pukul 09.00 mengarah ke barat, dan pukul 15.00 mengarah ke timur.

**Soal:** Apa penyebabnya?

Jawaban:

- ✔ Posisi matahari tampak berpindah dari timur ke barat karena rotasi bumi.
- Tongkatnya berputar pelan sendiri mengikuti arah angin sepanjang hari. *(Tongkat tertancap diam.)*
- Bumi berhenti berputar di siang hari. *(Bumi terus berputar.)*

Alasan:

- ✔ Bayangan selalu berada berlawanan dengan sumber cahaya.
- Angin memindahkan bayangan. *(Bayangan tidak bisa didorong angin.)*

**Petunjuk:** Di mana matahari pagi dan sore?

### ip73 · HOTS [perlu diperiksa guru]

> Dua planet: X dekat matahari dan berorbit 90 hari, Y jauh dan berorbit 12 tahun.

**Soal:** Pola apa yang tampak?

Jawaban:

- ✔ Makin jauh dari matahari, makin lama satu kali orbit.
- Makin besar planet, makin cepat orbitnya. *(Soal tidak memberi ukuran planet.)*
- Orbit tidak terkait jarak. *(Data menunjukkan perbedaan mengikuti jarak.)*

Alasan:

- ✔ Lintasan yang jauh lebih panjang dan gerak lebih lambat.
- Planet jauh selalu diam. *(Planet jauh tetap bergerak.)*

**Petunjuk:** Bandingkan jarak dan waktu orbit.
