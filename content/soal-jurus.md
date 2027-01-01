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

Soal `s1`–`s3` membuka segel pasar. Sisanya dipakai sebagai jurus.

## Timbang Banding (perbandingan, skala)

### r1

> 3 buku tulis harganya Rp12.000.

**Soal:** Berapa harga 5 buku yang sama?

Jawaban:

- ✔ Rp20.000
- Rp14.000 *(Selisih buku 2, tetapi harganya tidak bertambah Rp2.000. Cari dulu harga satu buku.)*
- Rp60.000 *(Itu 5 kali harga tiga buku, bukan harga lima buku.)*

Alasan:

- ✔ Satu buku Rp4.000, lalu dikali 5.
- Buku bertambah 2, jadi harga bertambah 2. *(Yang bertambah adalah jumlah buku. Tiap buku punya harga sendiri.)*

**Petunjuk:** Berapa harga satu buku?

### r2

> 4 tukang mengecat pagar dalam 6 hari. Semua tukang bekerja sama cepat.

**Soal:** Berapa hari jika ada 8 tukang?

Jawaban:

- ✔ 3 hari
- 12 hari *(Lebih banyak tukang seharusnya membuat pekerjaan lebih cepat.)*
- 10 hari *(Menambah 4 tukang tidak berarti menambah 4 hari.)*

Alasan:

- ✔ Tukang dua kali lebih banyak, jadi waktunya setengah.
- Tukang dua kali lebih banyak, jadi waktunya dua kali. *(Itu untuk perbandingan senilai. Di sini makin banyak tukang, makin singkat.)*

**Petunjuk:** Apakah tambahan tukang membuat pekerjaan lebih cepat atau lebih lama?

### r3

> Skala peta 1 : 200.000. Jarak dua pasar di peta 4 cm.

**Soal:** Berapa jarak sebenarnya?

Jawaban:

- ✔ 8 km
- 800 m *(800.000 cm sama dengan 8.000 m, bukan 800 m.)*
- 80 km *(Periksa lagi: 1 km sama dengan 100.000 cm.)*

Alasan:

- ✔ 4 × 200.000 = 800.000 cm, yaitu 8 km.
- 4 × 2 = 8, jadi satuannya pasti km. *(Itu kebetulan. Ubah satuan cm ke km dengan benar.)*

**Petunjuk:** Kalikan jarak peta dengan skala, lalu ubah cm ke km.

### r4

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

### r5

> Foto berukuran 3 cm × 4 cm diperbesar sehingga lebarnya menjadi 9 cm. Bentuknya tetap.

**Soal:** Berapa panjangnya?

Jawaban:

- ✔ 12 cm
- 10 cm *(Menambah 6 cm ke kedua sisi mengubah bentuk foto.)*
- 36 cm *(Itu 9 × 4. Cari dulu berapa kali foto diperbesar.)*

Alasan:

- ✔ Lebar menjadi 3 kali, jadi panjang juga 3 kali.
- Lebar bertambah 6, jadi panjang bertambah 6. *(Pembesaran mengalikan setiap sisi, bukan menambahnya.)*

**Petunjuk:** Berapa kali 3 cm menjadi 9 cm?

### r6

> 2 kg jeruk harganya Rp30.000. Sita punya Rp75.000.

**Soal:** Berapa kg jeruk yang bisa dibeli Sita?

Jawaban:

- ✔ 5 kg
- 4 kg *(4 kg hanya Rp60.000. Uang Sita masih cukup untuk lebih.)*
- 2,5 kg *(2,5 adalah berapa kali Rp30.000. Tiap kali itu berarti 2 kg.)*

Alasan:

- ✔ Satu kg Rp15.000, dan 75.000 : 15.000 = 5.
- 75 lebih besar dari 30, jadi belinya 5 kg. *(Lebih besar saja belum menentukan jumlahnya.)*

**Petunjuk:** Cari harga 1 kg.

### s1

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

### u1

> Lapak sayur berbentuk persegi panjang, panjang 8 m dan lebar 5 m.

**Soal:** Berapa keliling lapak itu?

Jawaban:

- ✔ 26 m
- 40 m *(40 adalah luasnya dalam meter persegi, bukan keliling.)*
- 13 m *(13 baru satu panjang dan satu lebar.)*

Alasan:

- ✔ Keliling menjumlahkan keempat sisi.
- Keliling selalu panjang dikali lebar. *(Panjang × lebar adalah luas.)*

**Petunjuk:** Bayangkan berjalan mengelilingi lapak.

### u2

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

### u3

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

### u4

> Peti buah berbentuk balok: panjang 5 dm, lebar 4 dm, tinggi 3 dm.

**Soal:** Berapa volume peti itu?

Jawaban:

- ✔ 60 liter
- 12 liter *(12 adalah jumlah ketiga ukuran. Volume didapat dengan mengalikan.)*
- 20 liter *(20 baru luas alasnya. Masih ada tinggi.)*

Alasan:

- ✔ 5 × 4 × 3 = 60 dm³, dan 1 dm³ = 1 liter.
- Volume dihitung dari sisi yang paling besar. *(Ketiga ukuran ikut menentukan isi balok.)*

**Petunjuk:** Alas dulu, lalu kalikan tinggi.

### u5

> Dua sudut sebuah atap segitiga besarnya 50° dan 60°.

**Soal:** Berapa besar sudut ketiga?

Jawaban:

- ✔ 70°
- 110° *(110° adalah jumlah dua sudut yang sudah diketahui.)*
- 250° *(Sudut segitiga tidak mungkin sebesar itu.)*

Alasan:

- ✔ Jumlah sudut segitiga 180°, dikurangi 110°.
- Sudut ketiga selalu 10° lebih besar dari sudut kedua. *(Pola itu tidak berlaku untuk semua segitiga.)*

**Petunjuk:** Berapa jumlah ketiga sudut segitiga?

### u6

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

### s2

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

### k1

> Pak Wira bersepeda 36 km dalam 3 jam dengan kecepatan tetap.

**Soal:** Berapa kecepatannya?

Jawaban:

- ✔ 12 km/jam
- 108 km/jam *(Jarak tidak dikalikan waktu untuk mencari kecepatan.)*
- 33 km/jam *(Kecepatan bukan jarak dikurangi waktu.)*

Alasan:

- ✔ Kecepatan adalah jarak dibagi waktu.
- Angka yang lebih besar selalu dikurangi yang kecil. *(Perhatikan arti satuan km/jam.)*

**Petunjuk:** km/jam berarti berapa km dalam 1 jam.

### k2

> Gerobak berjalan 4 km/jam selama 1 jam 30 menit.

**Soal:** Berapa jarak yang ditempuh?

Jawaban:

- ✔ 6 km
- 5,2 km *(1 jam 30 menit sama dengan 1,5 jam, bukan 1,3 jam.)*
- 4 km *(Itu baru jarak selama 1 jam.)*

Alasan:

- ✔ 1,5 jam × 4 km/jam = 6 km.
- 1 jam 30 menit ditulis 1,30 jam. *(Satu jam ada 60 menit, jadi 30 menit adalah setengah jam.)*

**Petunjuk:** 30 menit itu berapa jam?

### k3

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

### k4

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

### k5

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

### k6

> Sebuah truk menempuh 30 km dalam 45 menit.

**Soal:** Dengan kecepatan sama, berapa jarak dalam 1 jam?

Jawaban:

- ✔ 40 km
- 45 km *(Menambah 15 menit tidak berarti menambah 15 km.)*
- 22,5 km *(Dalam waktu lebih lama, jaraknya harus lebih jauh.)*

Alasan:

- ✔ Tiap 15 menit 10 km, dan 1 jam ada empat kali 15 menit.
- Satu jam lebih lama 15 menit, jadi tambah 15 km. *(Menit dan kilometer tidak bisa ditambahkan begitu saja.)*

**Petunjuk:** Berapa jarak dalam 15 menit?

### s3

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

### v1

> Penjualan apel: Senin 12, Selasa 18, Rabu 15, Kamis 15.

**Soal:** Berapa rata-rata penjualan per hari?

Jawaban:

- ✔ 15
- 60 *(60 adalah jumlah empat hari.)*
- 18 *(18 adalah penjualan tertinggi.)*

Alasan:

- ✔ Jumlah 60 dibagi 4 hari.
- Rata-rata adalah angka yang muncul paling akhir. *(Rata-rata dihitung dari semua data.)*

**Petunjuk:** Jumlahkan, lalu bagi rata.

### v2

> Deret harga di papan: 3, 6, 12, 24, ...

**Soal:** Angka berikutnya adalah?

Jawaban:

- ✔ 48
- 36 *(Selisihnya tidak tetap 12. Lihat perbandingan tiap angka.)*
- 30 *(Selisihnya tidak tetap 6.)*

Alasan:

- ✔ Setiap angka dua kali angka sebelumnya.
- Setiap angka ditambah 3. *(3 ke 6 cocok, tetapi 6 ke 12 tidak.)*

**Petunjuk:** Bandingkan 6 dengan 3, lalu 12 dengan 6.

### v3

> Dalam kantong ada 3 kelereng merah dan 7 kelereng biru. Satu diambil tanpa melihat.

**Soal:** Berapa peluang terambil merah?

Jawaban:

- ✔ 3/10
- 3/7 *(Bandingkan dengan seluruh kelereng, bukan dengan yang biru.)*
- 1/2 *(Ada dua warna, tetapi jumlahnya tidak sama.)*

Alasan:

- ✔ 3 dari seluruh 10 kelereng berwarna merah.
- Hanya ada dua warna, jadi peluangnya sama. *(Warna yang lebih banyak lebih mungkin terambil.)*

**Petunjuk:** Berapa jumlah seluruh kelereng?

### v4

> Tabel pengunjung: kios A 40, kios B 25, kios C 35. Satu kotak gambar mewakili 5 pengunjung.

**Soal:** Berapa kotak untuk kios C?

Jawaban:

- ✔ 7 kotak
- 35 kotak *(Satu kotak mewakili 5 orang, bukan 1.)*
- 8 kotak *(8 kotak adalah untuk kios A.)*

Alasan:

- ✔ 35 dibagi 5 sama dengan 7.
- 35 dikurangi 5 sama dengan 30. *(Yang ditanya adalah berapa kelompok lima.)*

**Petunjuk:** Berapa kelompok lima dalam 35?

### v5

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

### v6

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
