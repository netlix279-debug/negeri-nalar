# Soal Jurus

Soal singkat yang muncul saat pemain memakai jurus atau membuka segel pasar, laboratorium, taman, dan kerajaan. Semua ditulis Claude dan **belum diperiksa guru**. Pemeriksaan oleh Claude ada di `qa/`.

Isi dokumen ini sama dengan data `soal-singkat` di `prototipe/index.html`. Jika salah satu diubah, ubah juga yang lain, lalu jalankan `node qa/periksa.mjs`.

Tanda ✔ adalah kunci. Teks dalam kurung adalah umpan balik yang dilihat pemain. Urutan pilihan diacak di dalam permainan. Level MOTS berarti menerapkan konsep, HOTS berarti menalar dua langkah atau lebih; label ini perkiraan Claude.

## Hutan Angka: Belah Pecahan (bilangan, pecahan, dan hitungan)

### a1 · MOTS [perlu diperiksa guru]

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

### a2 · MOTS [perlu diperiksa guru]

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

### a3 · MOTS [perlu diperiksa guru]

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

### a4 · HOTS [perlu diperiksa guru]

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

### a5 · MOTS [perlu diperiksa guru]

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

### a6 · MOTS [perlu diperiksa guru]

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

### a7 · MOTS [perlu diperiksa guru]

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

### a8 · MOTS [perlu diperiksa guru]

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

### ha01 · MOTS [perlu diperiksa guru]

> Pak Wira memotong satu roti menjadi 8 bagian sama besar. Dara makan 3 bagian.

**Soal:** Bagian roti yang tersisa adalah …

Jawaban:

- ✔ 5/8
- 3/8 *(Itu bagian yang sudah dimakan.)*
- 5/3 *(Penyebutnya tetap banyak bagian seluruhnya, yaitu 8.)*

Alasan:

- ✔ Dari 8 bagian, 8 − 3 = 5 bagian masih ada.
- Sisa dihitung dengan 8 + 3. *(Yang dimakan dikurangkan, bukan ditambahkan.)*

**Petunjuk:** Berapa bagian seluruhnya?

### ha02 · MOTS [perlu diperiksa guru]

> Tika makan 2/6 kue. Dara makan 1/3 kue lain yang sama besar.

**Soal:** Siapa yang makan lebih banyak?

Jawaban:

- ✔ sama banyak
- Tika, karena angkanya 2 *(Bandingkan pecahan utuh, bukan pembilangnya saja.)*
- Dara, karena penyebutnya lebih kecil *(Penyebut lebih kecil belum tentu lebih banyak bila pembilangnya berbeda.)*

Alasan:

- ✔ 2/6 disederhanakan menjadi 1/3.
- Pecahan dengan angka lebih besar selalu lebih besar. *(2/6 dan 1/3 senilai.)*

**Petunjuk:** Sederhanakan 2/6.

### ha03 · MOTS [perlu diperiksa guru]

> Di keranjang ada 12 apel. Seperempatnya merah.

**Soal:** Banyak apel merah adalah …

Jawaban:

- ✔ 3
- 4 *(4 adalah penyebut, bukan banyak apelnya.)*
- 8 *(Itu 12 − 4, bukan seperempat dari 12.)*

Alasan:

- ✔ Seperempat dari 12 berarti 12 dibagi 4.
- Seperempat berarti dikali 4. *(Seperempat berarti dibagi 4.)*

**Petunjuk:** Bagi 12 menjadi 4 kelompok.

### ha04 · HOTS [perlu diperiksa guru]

> Sari membaca 1/2 buku pada hari Senin dan 1/4 buku pada hari Selasa.

**Soal:** Bagian buku yang belum dibaca adalah …

Jawaban:

- ✔ 1/4
- 3/4 *(Itu bagian yang sudah dibaca.)*
- 2/6 *(Pecahan tidak dijumlahkan dengan menambah penyebut.)*

Alasan:

- ✔ 1/2 + 1/4 = 3/4, lalu 1 − 3/4 = 1/4.
- Sisa buku selalu sama dengan bacaan hari Selasa. *(Harus dihitung dari seluruh buku.)*

**Petunjuk:** Jumlahkan dulu yang sudah dibaca.

### ha05 · MOTS [perlu diperiksa guru]

> Dua potong pita masing-masing 2/5 meter dan 1/5 meter disambung tanpa tumpang tindih.

**Soal:** Panjang pita sekarang adalah …

Jawaban:

- ✔ 3/5 meter
- 3/10 meter *(Penyebut yang sama tidak ikut dijumlahkan.)*
- 1/5 meter *(Itu selisihnya, padahal disambung.)*

Alasan:

- ✔ Penyebutnya sama, jadi pembilangnya saja dijumlahkan.
- Penyebut dan pembilang selalu dijumlahkan. *(Penyebut menunjukkan ukuran bagian dan tetap.)*

**Petunjuk:** Ukuran bagiannya sama.

### ha06 · HOTS [perlu diperiksa guru]

> Botol berisi 3/4 liter air. Dito menuang 2 gelas, masing-masing 1/8 liter.

**Soal:** Air yang tersisa di botol adalah …

Jawaban:

- ✔ 1/2 liter
- 5/8 liter *(Yang dituang dua gelas, bukan satu.)*
- 1 liter *(Menuang mengurangi isi, bukan menambah.)*

Alasan:

- ✔ Dua gelas adalah 2/8 liter, dan 6/8 − 2/8 = 4/8.
- Cukup kurangkan pembilangnya: 3 − 2 = 1, jadi sisanya 1/4. *(Penyebutnya harus disamakan dulu.)*

**Petunjuk:** Ubah 3/4 menjadi perdelapanan.

### ha07 · MOTS [perlu diperiksa guru]

> Dara ingin menulis 0,5 sebagai pecahan.

**Soal:** Pecahan yang senilai dengan 0,5 adalah …

Jawaban:

- ✔ 1/2
- 1/5 *(1/5 sama dengan 0,2.)*
- 5/1 *(5/1 sama dengan 5.)*

Alasan:

- ✔ 0,5 berarti 5/10, yang disederhanakan menjadi 1/2.
- Angka di belakang koma menjadi penyebut. *(0,5 berarti lima persepuluh.)*

**Petunjuk:** 0,5 dibaca lima persepuluh.

### ha08 · HOTS [perlu diperiksa guru]

> Tiga anak mengukur lompatan: Ana 1,4 m, Beni 1,35 m, Cici 1,08 m.

**Soal:** Urutan dari yang terjauh adalah …

Jawaban:

- ✔ Ana, Beni, Cici
- Beni, Ana, Cici *(1,4 sama dengan 1,40, lebih jauh daripada 1,35.)*
- Cici, Beni, Ana *(Itu urutan dari yang terdekat.)*

Alasan:

- ✔ 1,40 lebih besar daripada 1,35, dan 1,35 lebih besar daripada 1,08.
- Angka yang lebih panjang selalu lebih besar. *(1,35 lebih panjang tulisannya, tetapi lebih kecil daripada 1,4.)*

**Petunjuk:** Tulis semuanya dengan dua angka di belakang koma.

### ha09 · MOTS [perlu diperiksa guru]

> Harga pensil Rp2.500 dan penghapus Rp1.500.

**Soal:** Harga keduanya adalah …

Jawaban:

- ✔ Rp4.000
- Rp1.000 *(Itu selisih harganya.)*
- Rp3.000 *(Lima ratus dari tiap harga belum dihitung.)*

Alasan:

- ✔ Harga seluruhnya didapat dengan menjumlahkan.
- Harga dua barang dicari dengan mengurangkan. *(Membeli dua barang berarti menjumlahkan.)*

**Petunjuk:** Jumlahkan dua harga.

### ha10 · HOTS [perlu diperiksa guru]

> Ibu membawa Rp50.000 untuk membeli 3 telur asin seharga Rp4.000 per butir dan 1 kg beras Rp14.000.

**Soal:** Uang kembaliannya adalah …

Jawaban:

- ✔ Rp24.000
- Rp32.000 *(Telur asinnya tiga butir, bukan satu.)*
- Rp26.000 *(Itu total belanja, bukan kembalian.)*

Alasan:

- ✔ Belanja 3 × 4.000 + 14.000 = 26.000, lalu dikurangkan dari 50.000.
- Kembalian sama dengan total belanja. *(Kembalian adalah uang dikurangi belanja.)*

**Petunjuk:** Hitung total belanja dulu.

### ha11 · MOTS [perlu diperiksa guru]

> Suhu pagi di puncak gunung 4°C. Malamnya turun 7°C.

**Soal:** Suhu malam itu adalah …

Jawaban:

- ✔ −3°C
- 3°C *(Turun 7 dari 4 melewati nol, jadi hasilnya negatif.)*
- 11°C *(Suhu turun, bukan naik.)*

Alasan:

- ✔ Dari 4 turun 4 sampai nol, lalu turun 3 lagi.
- Suhu tidak bisa di bawah nol. *(Suhu bisa negatif.)*

**Petunjuk:** Bayangkan garis bilangan.

### ha12 · HOTS [perlu diperiksa guru]

> Lift berada di lantai 2, lalu turun 4 lantai, kemudian naik 7 lantai. Lantai bawah tanah ditulis negatif, dan ada lantai 0.

**Soal:** Lift sekarang di lantai …

Jawaban:

- ✔ 5
- 13 *(Gerakan turun harus dikurangkan.)*
- −2 *(Itu posisi setelah turun, sebelum naik.)*

Alasan:

- ✔ 2 − 4 = −2, lalu −2 + 7 = 5.
- Semua gerakan dijumlahkan tanpa melihat arah. *(Naik menambah, turun mengurangi.)*

**Petunjuk:** Kerjakan satu gerakan setiap kali.

### ha13 · MOTS [perlu diperiksa guru]

> Hitung: 6 + 4 × 3.

**Soal:** Hasilnya adalah …

Jawaban:

- ✔ 18
- 30 *(Perkalian dikerjakan lebih dulu daripada penjumlahan.)*
- 13 *(Itu 6 + 4 + 3, padahal ada perkalian.)*

Alasan:

- ✔ 4 × 3 = 12 dihitung dulu, lalu ditambah 6.
- Operasi selalu dikerjakan dari kiri. *(Perkalian didahulukan.)*

**Petunjuk:** Operasi mana yang didahulukan?

### ha14 · HOTS [perlu diperiksa guru]

> Dara punya 5 kantong, masing-masing berisi 6 kelereng. Ia memberikan 8 kelereng kepada Tika.

**Soal:** Kalimat matematika yang tepat dan hasilnya adalah …

Jawaban:

- ✔ 5 × 6 − 8 = 22
- 5 × (8 − 6) = 10 *(Yang diberikan dikurangkan dari seluruh kelereng, bukan dari isi kantong.)*
- 5 + 6 − 8 = 3 *(Lima kantong berisi enam berarti perkalian.)*

Alasan:

- ✔ Cari seluruh kelereng dulu, baru kurangi yang diberikan.
- Angka diurutkan saja sesuai cerita dan semuanya dijumlahkan. *(Arti ceritanya menentukan operasinya.)*

**Petunjuk:** Berapa kelereng seluruhnya?

### ha15 · MOTS [perlu diperiksa guru]

> Pola: 3, 7, 11, 15, …

**Soal:** Bilangan berikutnya adalah …

Jawaban:

- ✔ 19
- 18 *(Selisihnya 4, bukan 3.)*
- 30 *(Bilangan tidak dikali dua.)*

Alasan:

- ✔ Setiap bilangan bertambah 4.
- Bilangan ganjil apa saja cocok. *(Harus mengikuti selisih yang tetap.)*

**Petunjuk:** Hitung selisih dua bilangan berdekatan.

### ha16 · HOTS [perlu diperiksa guru]

> Batu di jalan diberi nomor 1, 4, 9, 16, 25, …

**Soal:** Nomor batu berikutnya adalah …

Jawaban:

- ✔ 36
- 34 *(Selisihnya bertambah: 3, 5, 7, 9, lalu 11.)*
- 50 *(Nomornya tidak dikali dua.)*

Alasan:

- ✔ Itu bilangan kuadrat, dan berikutnya 6 × 6.
- Selisihnya selalu 9. *(Selisihnya berubah tiap langkah.)*

**Petunjuk:** 1 = 1 × 1, 4 = 2 × 2.

### ha17 · MOTS [perlu diperiksa guru]

> Panjang jembatan 247 meter.

**Soal:** Jika dibulatkan ke puluhan terdekat menjadi …

Jawaban:

- ✔ 250 meter
- 240 meter *(Satuannya 7, jadi dibulatkan ke atas.)*
- 200 meter *(Itu pembulatan ke ratusan terdekat.)*

Alasan:

- ✔ Angka satuan 7 lebih dari 5, jadi puluhan naik.
- Pembulatan selalu ke bawah. *(Satuan 5 atau lebih dibulatkan ke atas.)*

**Petunjuk:** Lihat angka satuannya.

### ha18 · HOTS [perlu diperiksa guru]

> Dara membeli barang seharga Rp19.800, Rp30.200, dan Rp9.900.

**Soal:** Taksiran total yang paling masuk akal adalah …

Jawaban:

- ✔ Rp60.000
- Rp40.000 *(Dua harga pertama saja sudah sekitar Rp50.000.)*
- Rp600.000 *(Itu sepuluh kali terlalu besar.)*

Alasan:

- ✔ Dibulatkan menjadi 20.000 + 30.000 + 10.000.
- Taksiran berarti menebak angka bebas. *(Taksiran memakai pembulatan.)*

**Petunjuk:** Bulatkan tiap harga ke puluhan ribu.

### ha19 · MOTS [perlu diperiksa guru]

> Pelajaran mulai pukul 07.15 dan selesai pukul 08.00.

**Soal:** Lama pelajaran itu …

Jawaban:

- ✔ 45 menit
- 85 menit *(Satu jam adalah 60 menit, bukan 100.)*
- 15 menit *(Itu menit saat mulai.)*

Alasan:

- ✔ Dari 07.15 ke 08.00 ada 60 − 15 menit.
- Jam dikurangi seperti bilangan biasa: 800 − 715. *(Satu jam hanya 60 menit.)*

**Petunjuk:** Berapa menit lagi menuju pukul 08.00?

### ha20 · HOTS [perlu diperiksa guru]

> Dara berjalan 20 menit ke perpustakaan, membaca 1 jam 10 menit, lalu pulang 25 menit. Ia berangkat pukul 14.00.

**Soal:** Pukul berapa ia tiba di rumah?

Jawaban:

- ✔ 15.55
- 15.30 *(Perjalanan pulang belum ditambahkan.)*
- 16.55 *(Seluruhnya 115 menit, kurang dari dua jam, jadi belum lewat pukul 16.00.)*

Alasan:

- ✔ 20 + 70 + 25 = 115 menit, yaitu 1 jam 55 menit.
- 1 jam 10 menit sama dengan 110 menit. *(Satu jam adalah 60 menit.)*

**Petunjuk:** Ubah semua menjadi menit.

### ha21 · MOTS [perlu diperiksa guru]

> Tali sepanjang 2 meter.

**Soal:** Panjangnya dalam sentimeter adalah …

Jawaban:

- ✔ 200 cm
- 20 cm *(1 meter sama dengan 100 cm.)*
- 2.000 cm *(2.000 adalah milimeternya.)*

Alasan:

- ✔ 2 × 100 cm.
- 1 meter sama dengan 10 cm. *(1 meter sama dengan 100 cm.)*

**Petunjuk:** Berapa cm dalam 1 meter?

### ha22 · HOTS [perlu diperiksa guru]

> Sebuah ember berisi 5 liter air. Isinya dituang ke botol berukuran 500 mL.

**Soal:** Banyak botol yang terisi penuh adalah …

Jawaban:

- ✔ 10
- 100 *(5 liter adalah 5.000 mL, bukan 50.000 mL.)*
- 2 *(Botol 500 mL lebih kecil daripada 1 liter, jadi jumlahnya lebih dari 5.)*

Alasan:

- ✔ 5.000 mL dibagi 500 mL.
- Liter dan mL bisa langsung dibagi: 500 : 5. *(Satuannya harus disamakan.)*

**Petunjuk:** Ubah liter ke mL.

### ha23 · MOTS [perlu diperiksa guru]

> Dari 100 pohon, 25 pohon jati.

**Soal:** Persentase pohon jati adalah …

Jawaban:

- ✔ 25%
- 75% *(Itu pohon yang bukan jati.)*
- 4% *(4 adalah banyak kelompok 25, bukan persennya.)*

Alasan:

- ✔ Persen berarti per seratus.
- Persen dihitung 100 dibagi 25. *(Itu tidak menghasilkan bagian per seratus.)*

**Petunjuk:** Persen artinya per seratus.

### ha24 · HOTS [perlu diperiksa guru]

> Harga tas Rp80.000 mendapat potongan 25%.

**Soal:** Harga setelah potongan adalah …

Jawaban:

- ✔ Rp60.000
- Rp55.000 *(Potongan 25% bukan potongan Rp25.000.)*
- Rp20.000 *(Itu besar potongannya.)*

Alasan:

- ✔ 25% dari 80.000 adalah 20.000, lalu dikurangkan.
- 25% selalu berarti Rp25.000. *(Persen bergantung harga awal.)*

**Petunjuk:** 25% sama dengan seperempat.

### ha25 · MOTS [perlu diperiksa guru]

> Dara membagi 24 biji untuk 6 pot sama banyak.

**Soal:** Banyak biji tiap pot adalah …

Jawaban:

- ✔ 4
- 18 *(Itu 24 − 6, padahal dibagi sama banyak.)*
- 144 *(Itu 24 × 6.)*

Alasan:

- ✔ Dibagi sama banyak berarti 24 : 6.
- Dibagi sama banyak berarti dikurangi sekali. *(Pembagian membagi ke semua pot.)*

**Petunjuk:** Operasi apa untuk membagi rata?

### ha26 · HOTS [perlu diperiksa guru]

> 50 anak akan naik perahu. Satu perahu memuat 8 anak.

**Soal:** Perahu paling sedikit yang diperlukan adalah …

Jawaban:

- ✔ 7
- 6 *(Enam perahu hanya memuat 48 anak, masih ada 2 yang tertinggal.)*
- 8 *(Tujuh perahu sudah cukup memuat 56 anak.)*

Alasan:

- ✔ 50 : 8 bersisa 2, dan sisa itu tetap perlu satu perahu.
- Sisa pembagian selalu diabaikan. *(Anak yang tersisa tetap harus naik.)*

**Petunjuk:** Apakah 6 perahu cukup?

### ha27 · MOTS [perlu diperiksa guru]

> Satu kotak berisi 12 kapur. Ada 5 kotak.

**Soal:** Banyak kapur seluruhnya adalah …

Jawaban:

- ✔ 60
- 17 *(Itu 12 + 5, padahal ada 5 kelompok berisi 12.)*
- 7 *(Itu 12 − 5.)*

Alasan:

- ✔ 5 kelompok yang masing-masing 12 dihitung dengan perkalian.
- Seluruhnya selalu dicari dengan penjumlahan dua angka di soal. *(Arti ceritanya menentukan operasinya.)*

**Petunjuk:** Jumlahkan 12 sebanyak 5 kali.

### ha28 · HOTS [perlu diperiksa guru]

> Lampu merah menyala setiap 6 detik dan lampu biru setiap 8 detik. Sekarang keduanya menyala bersamaan.

**Soal:** Keduanya menyala bersamaan lagi setelah …

Jawaban:

- ✔ 24 detik
- 14 detik *(14 bukan kelipatan 6 maupun 8.)*
- 48 detik *(Itu bersamaan juga, tetapi bukan yang pertama.)*

Alasan:

- ✔ 24 adalah kelipatan persekutuan terkecil dari 6 dan 8.
- Jawabannya selalu hasil kali kedua bilangan. *(Bisa ada kelipatan bersama yang lebih kecil.)*

**Petunjuk:** Tulis kelipatan 6 dan 8.

### ha29 · MOTS [perlu diperiksa guru]

> Bilangan 4.305 dibaca empat ribu tiga ratus lima.

**Soal:** Nilai angka 3 pada bilangan itu adalah …

Jawaban:

- ✔ 300
- 30 *(Angka 3 berada di tempat ratusan.)*
- 3.000 *(Tempat ribuan diisi angka 4.)*

Alasan:

- ✔ Angka 3 berada pada tempat ratusan.
- Nilai angka selalu sama dengan angkanya. *(Nilai bergantung tempatnya.)*

**Petunjuk:** Urutkan: ribuan, ratusan, puluhan, satuan.

### ha30 · HOTS [perlu diperiksa guru]

> Dara punya kartu 5, 0, 8, dan 2.

**Soal:** Bilangan empat angka terkecil yang bisa dibuat, tanpa diawali 0, adalah …

Jawaban:

- ✔ 2.058
- 0258 *(Bilangan tidak boleh diawali 0.)*
- 2.085 *(Masih ada susunan yang lebih kecil, yaitu 2.058.)*

Alasan:

- ✔ Mulai dengan angka bukan nol terkecil, lalu urutkan sisanya dari kecil.
- Angka terbesar ditaruh di depan agar kecil. *(Angka depan yang besar membuat bilangan besar.)*

**Petunjuk:** Angka apa yang boleh di depan?

### ha31 · MOTS [perlu diperiksa guru]

> Tiga bilangan: −5, 2, dan −1.

**Soal:** Bilangan yang paling kecil adalah …

Jawaban:

- ✔ −5
- −1 *(Pada garis bilangan, −1 berada di kanan −5.)*
- 2 *(2 positif dan paling besar.)*

Alasan:

- ✔ −5 berada paling kiri pada garis bilangan.
- Tanda negatif tidak memengaruhi besar bilangan. *(Bilangan negatif lebih kecil dari positif.)*

**Petunjuk:** Gambar garis bilangan.

### ha32 · HOTS [perlu diperiksa guru]

> Dalam permainan, jawaban benar bernilai 5 dan jawaban salah bernilai −2. Tika benar 6 dan salah 4.

**Soal:** Nilai Tika adalah …

Jawaban:

- ✔ 22
- 38 *(Jawaban salah mengurangi, bukan menambah.)*
- 30 *(Nilai jawaban salah belum dihitung.)*

Alasan:

- ✔ 6 × 5 = 30 dan 4 × (−2) = −8, jumlahnya 22.
- Salah tidak berpengaruh karena nilainya negatif. *(Nilai negatif mengurangi jumlah.)*

**Petunjuk:** Hitung benar dan salah terpisah.

### ha33 · MOTS [perlu diperiksa guru]

> Pecahan 6/9.

**Soal:** Bentuk paling sederhananya adalah …

Jawaban:

- ✔ 2/3
- 3/2 *(Pembilang dan penyebut tertukar.)*
- 1/3 *(6 dibagi 3 adalah 2, bukan 1.)*

Alasan:

- ✔ Pembilang dan penyebut sama-sama dibagi 3.
- Kurangi keduanya dengan 3: 3/6. *(Menyederhanakan memakai pembagian, bukan pengurangan.)*

**Petunjuk:** Bilangan apa yang membagi 6 dan 9?

### ha34 · HOTS [perlu diperiksa guru]

> Kebun dibagi: 2/5 ditanami cabai, 1/5 tomat, sisanya bayam. Luas kebun 100 m².

**Soal:** Luas tanaman bayam adalah …

Jawaban:

- ✔ 40 m²
- 60 m² *(Itu luas cabai dan tomat.)*
- 20 m² *(Itu luas tomat.)*

Alasan:

- ✔ Sisanya 2/5, dan 2/5 dari 100 adalah 40.
- Sisa kebun selalu setengah. *(Harus dihitung dari bagian yang terpakai.)*

**Petunjuk:** Berapa bagian untuk bayam?

### ha35 · MOTS [perlu diperiksa guru]

> 1 1/2 kue dipotong menjadi potongan setengahan.

**Soal:** Banyak potongan setengah adalah …

Jawaban:

- ✔ 3
- 2 *(Satu kue saja sudah 2 potong, masih ada setengah lagi.)*
- 6 *(Potongannya setengah, bukan seperempat.)*

Alasan:

- ✔ 1 1/2 sama dengan 3/2, yaitu tiga setengahan.
- 1 1/2 sama dengan 1/3. *(1 1/2 lebih dari satu.)*

**Petunjuk:** Satu kue berisi berapa setengahan?

### ha36 · HOTS [perlu diperiksa guru]

> Dara punya 3/4 kg gula. Satu adonan memerlukan 1/8 kg.

**Soal:** Banyak adonan yang bisa dibuat adalah …

Jawaban:

- ✔ 6
- 3 *(Itu hanya pembilang 3/4.)*
- 8 *(8 adonan memerlukan 1 kg.)*

Alasan:

- ✔ 3/4 sama dengan 6/8, berisi enam bagian 1/8.
- Dibagi berarti 1/8 dikali 3/4. *(Yang dicari berapa 1/8 ada di dalam 3/4.)*

**Petunjuk:** Ubah 3/4 menjadi perdelapanan.

### ha37 · MOTS [perlu diperiksa guru]

> Satu resep memerlukan 1/3 gelas santan. Dara membuat 2 resep.

**Soal:** Santan yang diperlukan adalah …

Jawaban:

- ✔ 2/3 gelas
- 2/6 gelas *(Penyebut tidak ikut dikali.)*
- 1/6 gelas *(Dua resep memerlukan lebih banyak, bukan lebih sedikit.)*

Alasan:

- ✔ 2 × 1/3 = 2/3.
- Dua resep berarti dibagi 2. *(Dua resep berarti dikali 2.)*

**Petunjuk:** Jumlahkan 1/3 dan 1/3.

### ha38 · HOTS [perlu diperiksa guru]

> Dari 30 anak, 2/3 suka membaca. Dari yang suka membaca, setengahnya suka komik.

**Soal:** Banyak anak yang suka membaca komik adalah …

Jawaban:

- ✔ 10
- 15 *(Setengahnya diambil dari yang suka membaca, bukan dari 30.)*
- 20 *(Itu yang suka membaca.)*

Alasan:

- ✔ 2/3 dari 30 adalah 20, lalu setengahnya 10.
- Setengahnya dihitung dari semua 30 anak. *(Setengahnya diambil dari 20 anak yang suka membaca.)*

**Petunjuk:** Cari dulu yang suka membaca.

### ha39 · MOTS [perlu diperiksa guru]

> Bilangan 0,75.

**Soal:** Dalam bentuk persen menjadi …

Jawaban:

- ✔ 75%
- 7,5% *(Koma digeser dua tempat, bukan satu.)*
- 0,75% *(Angka desimal harus dikali 100.)*

Alasan:

- ✔ 0,75 × 100% = 75%.
- Desimal dan persen ditulis sama saja. *(Persen berarti per seratus.)*

**Petunjuk:** Berapa per seratus nilainya?

### ha40 · HOTS [perlu diperiksa guru]

> Tiga toko memberi potongan untuk sandal yang harganya sama: toko A 1/4 harga, toko B 20%, toko C 0,3 dari harga.

**Soal:** Toko yang potongannya paling besar adalah …

Jawaban:

- ✔ Toko C
- Toko A *(1/4 sama dengan 25%, masih di bawah 30%.)*
- Toko B *(20% adalah yang paling kecil.)*

Alasan:

- ✔ Ketiganya menjadi 25%, 20%, dan 30%.
- Angka 4 pada 1/4 paling besar, jadi potongannya terbesar. *(Ubah dulu ke bentuk yang sama.)*

**Petunjuk:** Ubah semuanya ke persen.

### ha41 · MOTS [perlu diperiksa guru]

> 3,5 kg beras ditambah 1,25 kg beras.

**Soal:** Berat seluruhnya adalah …

Jawaban:

- ✔ 4,75 kg
- 1,60 kg *(Koma harus sejajar saat menjumlahkan.)*
- 4,30 kg *(0,5 sama dengan 0,50, lalu ditambah 0,25.)*

Alasan:

- ✔ 3,50 + 1,25 dengan koma sejajar.
- Angka belakang koma dijumlahkan sebagai 5 + 25 = 30. *(0,5 berarti 50 perseratus.)*

**Petunjuk:** Tulis 3,50.

### ha42 · HOTS [perlu diperiksa guru]

> Dari tali sepanjang 10 m, Dara memotong 4 potong, masing-masing 1,75 m.

**Soal:** Sisa tali adalah …

Jawaban:

- ✔ 3 m
- 7 m *(Itu panjang yang terpakai.)*
- 8,25 m *(Potongannya empat, bukan satu.)*

Alasan:

- ✔ 4 × 1,75 = 7, lalu 10 − 7 = 3.
- 4 potong berarti 1,75 + 4. *(Empat potong berarti dikali 4.)*

**Petunjuk:** Hitung panjang empat potongan.

### ha43 · MOTS [perlu diperiksa guru]

> Sebuah petak persegi panjang terdiri dari 4 baris, tiap baris 7 pohon.

**Soal:** Banyak pohon adalah …

Jawaban:

- ✔ 28
- 11 *(Itu 4 + 7, padahal ada 4 baris berisi 7.)*
- 22 *(Itu 2 × (4 + 7), cara menghitung keliling, bukan banyak pohon.)*

Alasan:

- ✔ Susunan baris dan kolom dihitung dengan perkalian.
- Banyak pohon sama dengan banyak baris. *(Tiap baris berisi 7 pohon.)*

**Petunjuk:** Bayangkan 4 baris berisi 7.

### ha44 · HOTS [perlu diperiksa guru]

> Dara memikirkan sebuah bilangan. Dikali 3, lalu ditambah 5, hasilnya 26.

**Soal:** Bilangan itu adalah …

Jawaban:

- ✔ 7
- 31 *(Kebalikan dari ditambah 5 adalah dikurangi 5.)*
- 63 *(Kebalikan dari dikali 3 adalah dibagi 3.)*

Alasan:

- ✔ 26 − 5 = 21, lalu 21 : 3 = 7.
- Kerjakan lagi operasi yang sama pada 26. *(Untuk mencari awal, operasinya dibalik.)*

**Petunjuk:** Mundur dari 26.

### ha45 · MOTS [perlu diperiksa guru]

> Timbangan seimbang: di kiri sebuah batu dan 2 kg, di kanan 9 kg.

**Soal:** Berat batu adalah …

Jawaban:

- ✔ 7 kg
- 11 kg *(Beban 2 kg dikurangkan dari 9 kg.)*
- 9 kg *(Di kiri juga ada 2 kg.)*

Alasan:

- ✔ Batu + 2 = 9, jadi batu = 9 − 2.
- Timbangan seimbang berarti batu sama dengan 2 kg. *(Jumlah kiri sama dengan jumlah kanan.)*

**Petunjuk:** Apa yang membuat kiri sama dengan kanan?

### ha46 · HOTS [perlu diperiksa guru]

> Dua apel dan satu jeruk beratnya 500 g. Berat tiap apel 180 g.

**Soal:** Berat satu jeruk adalah …

Jawaban:

- ✔ 140 g
- 320 g *(Apelnya dua, bukan satu.)*
- 360 g *(Itu berat dua apel.)*

Alasan:

- ✔ 2 × 180 = 360, lalu 500 − 360 = 140.
- Berat jeruk sama dengan setengah berat seluruhnya. *(Tidak ada petunjuk begitu.)*

**Petunjuk:** Hitung berat dua apel.

### ha47 · MOTS [perlu diperiksa guru]

> Rata-rata dari 6, 8, dan 10.

**Soal:** Nilainya adalah …

Jawaban:

- ✔ 8
- 24 *(Itu jumlahnya, belum dibagi.)*
- 10 *(Itu nilai terbesar.)*

Alasan:

- ✔ 24 dibagi banyak data, yaitu 3.
- Rata-rata selalu angka terbesar. *(Rata-rata berada di antara data.)*

**Petunjuk:** Jumlahkan lalu bagi tiga.

### ha48 · HOTS [perlu diperiksa guru]

> Nilai Beni pada tiga ulangan 70, 80, dan 75. Ia ingin rata-rata 80 setelah ulangan keempat.

**Soal:** Nilai ulangan keempat yang diperlukan adalah …

Jawaban:

- ✔ 95
- 80 *(Dengan 80, rata-ratanya baru 76,25.)*
- 85 *(Dengan 85, rata-ratanya 77,5.)*

Alasan:

- ✔ Jumlah yang diperlukan 4 × 80 = 320, sedangkan sudah ada 225.
- Nilai keempat sama dengan target rata-rata. *(Nilai sebelumnya di bawah 80 harus ditutup.)*

**Petunjuk:** Berapa jumlah empat nilai jika rata-ratanya 80?

### ha49 · MOTS [perlu diperiksa guru]

> Pukul 09.00 jarum pendek menunjuk 9 dan jarum panjang menunjuk 12.

**Soal:** Sudut antara kedua jarum adalah …

Jawaban:

- ✔ 90°
- 9° *(Tiap angka jam berjarak 30°, bukan 1°.)*
- 180° *(Itu sudut lurus, seperti pukul 06.00.)*

Alasan:

- ✔ Selisih 3 angka, masing-masing 30°.
- Sudutnya sama dengan angka jamnya. *(Angka jam bukan ukuran derajat.)*

**Petunjuk:** Satu putaran 360° dibagi 12.

### ha50 · HOTS [perlu diperiksa guru]

> Sebuah pagar lurus 20 m dipasangi tiang setiap 4 m, termasuk di kedua ujung.

**Soal:** Banyak tiang yang diperlukan adalah …

Jawaban:

- ✔ 6
- 5 *(Itu banyak jaraknya. Ujung awal juga perlu tiang.)*
- 4 *(Jaraknya 4 m, bukan banyak tiangnya.)*

Alasan:

- ✔ Ada 5 jarak, dan tiang selalu satu lebih banyak pada pagar lurus.
- Tiang sama banyak dengan jarak. *(Di ujung awal ada tambahan satu tiang.)*

**Petunjuk:** Gambar tiang di 0, 4, 8, dan seterusnya.

### ha51 · MOTS [perlu diperiksa guru]

> Di hutan ada 45 burung. Terbang 18 ekor.

**Soal:** Burung yang masih ada adalah …

Jawaban:

- ✔ 27
- 63 *(Burung yang terbang mengurangi jumlah.)*
- 33 *(Periksa: 33 + 18 = 51, bukan 45.)*

Alasan:

- ✔ Yang pergi dikurangkan dari jumlah awal.
- Terbang berarti ditambahkan. *(Yang terbang tidak ada lagi di tempat.)*

**Petunjuk:** Bertambah atau berkurang?

### ha52 · HOTS [perlu diperiksa guru]

> Di kebun ada 36 pohon mangga. Pohon jambu 12 lebih sedikit daripada mangga.

**Soal:** Jumlah seluruh pohon adalah …

Jawaban:

- ✔ 60
- 48 *(Itu 36 + 12. Banyak jambu 36 − 12 = 24, lalu dijumlahkan dengan mangga.)*
- 24 *(Itu banyak pohon jambu saja.)*

Alasan:

- ✔ Jambu 24 pohon, ditambah mangga 36 pohon.
- Kata lebih berarti selalu dijumlahkan. *("Lebih sedikit" berarti dikurangi.)*

**Petunjuk:** Cari banyak pohon jambu dulu.

### ha53 · MOTS [perlu diperiksa guru]

> Harga 1 buku Rp3.000.

**Soal:** Harga 6 buku adalah …

Jawaban:

- ✔ Rp18.000
- Rp9.000 *(Itu 3.000 + 6.000, bukan 6 buku.)*
- Rp2.000 *(Enam buku lebih mahal daripada satu.)*

Alasan:

- ✔ 6 × 3.000.
- Harga 6 buku adalah 3.000 : 6. *(Makin banyak buku, makin besar harganya.)*

**Petunjuk:** Enam kali harga satu buku.

### ha54 · HOTS [perlu diperiksa guru]

> Satu bungkus berisi 4 pensil seharga Rp10.000. Pensil satuan dijual Rp3.000 per batang.

**Soal:** Cara paling hemat membeli 8 pensil adalah …

Jawaban:

- ✔ 2 bungkus
- 8 satuan *(Delapan satuan Rp24.000, lebih mahal daripada Rp20.000.)*
- 1 bungkus dan 4 satuan *(Totalnya Rp22.000, masih lebih mahal.)*

Alasan:

- ✔ Dua bungkus hanya Rp20.000.
- Membeli satuan selalu lebih murah. *(Bandingkan total harganya.)*

**Petunjuk:** Hitung harga tiap cara.

### ha55 · MOTS [perlu diperiksa guru]

> Bilangan: 2, 4, 8, 16, …

**Soal:** Bilangan berikutnya adalah …

Jawaban:

- ✔ 32
- 18 *(Selisihnya tidak tetap 2.)*
- 24 *(Polanya dikali dua, bukan ditambah 8.)*

Alasan:

- ✔ Setiap bilangan dua kali sebelumnya.
- Selisihnya selalu 8. *(Selisihnya 2, 4, 8.)*

**Petunjuk:** Bandingkan 4 dengan 2.

### ha56 · HOTS [perlu diperiksa guru]

> Pak Wira menyusun batu: susunan pertama 5 batu, kedua 8, ketiga 11.

**Soal:** Banyak batu pada susunan ke-10 adalah …

Jawaban:

- ✔ 32
- 50 *(Batu tidak dikali 10 dari susunan pertama.)*
- 35 *(Dari susunan 1 ke 10 ada 9 langkah, bukan 10.)*

Alasan:

- ✔ 5 ditambah 9 langkah, tiap langkah 3.
- Susunan ke-10 sama dengan 10 × 3. *(Susunan pertama sudah 5 batu.)*

**Petunjuk:** Berapa langkah dari susunan 1 ke 10?

### ha57 · MOTS [perlu diperiksa guru]

> Jarak desa ke sungai 1,5 km.

**Soal:** Dalam meter jaraknya …

Jawaban:

- ✔ 1.500 m
- 150 m *(1 km adalah 1.000 m.)*
- 15.000 m *(Terlalu besar sepuluh kali.)*

Alasan:

- ✔ 1,5 × 1.000 m.
- 1 km sama dengan 100 m. *(1 km sama dengan 1.000 m.)*

**Petunjuk:** Berapa meter dalam 1 km?

### ha58 · HOTS [perlu diperiksa guru]

> Dara berjalan mengelilingi lapangan persegi bersisi 25 m sebanyak 3 putaran.

**Soal:** Jarak yang ditempuh adalah …

Jawaban:

- ✔ 300 m
- 100 m *(Itu satu putaran saja.)*
- 75 m *(Satu putaran melewati empat sisi.)*

Alasan:

- ✔ Satu putaran 4 × 25 m, lalu dikali 3.
- Satu putaran sama dengan satu sisi. *(Persegi punya empat sisi.)*

**Petunjuk:** Berapa sisi yang dilewati satu putaran?

### ha59 · MOTS [perlu diperiksa guru]

> Ubin persegi bersisi 1 satuan menutupi lantai berukuran 6 satuan kali 5 satuan.

**Soal:** Banyak ubin yang diperlukan adalah …

Jawaban:

- ✔ 30
- 11 *(Itu 6 + 5.)*
- 22 *(Itu keliling lantai, bukan isinya.)*

Alasan:

- ✔ Luas lantai 6 × 5.
- Ubin dihitung dari panjang sisi luar. *(Ubin menutup seluruh permukaan.)*

**Petunjuk:** Ada berapa baris dan berapa ubin per baris?

### ha60 · HOTS [perlu diperiksa guru]

> Dua petak berkeliling sama, 20 m. Petak A persegi. Petak B berukuran 7 m × 3 m.

**Soal:** Petak mana yang lebih luas?

Jawaban:

- ✔ Petak A
- Petak B *(Luas B 21 m², sedangkan A 25 m².)*
- keduanya sama luas *(Keliling sama belum tentu luasnya sama.)*

Alasan:

- ✔ Sisi A 5 m sehingga luasnya 25 m².
- Keliling sama berarti luas sama. *(Bentuknya memengaruhi luas.)*

**Petunjuk:** Cari sisi persegi dari kelilingnya.

### ha61 · MOTS [perlu diperiksa guru]

> Dadu memiliki angka 1 sampai 6.

**Soal:** Peluang muncul angka genap adalah …

Jawaban:

- ✔ 3/6
- 1/6 *(Angka genap ada tiga, bukan satu.)*
- 2/6 *(2, 4, dan 6 ada tiga angka.)*

Alasan:

- ✔ Ada 3 angka genap dari 6 kemungkinan.
- Peluang genap sama dengan angka terbesar. *(Peluang membandingkan kejadian dengan semua kemungkinan.)*

**Petunjuk:** Sebutkan angka genapnya.

### ha62 · HOTS [perlu diperiksa guru]

> Kantong A berisi 2 bola merah dari 5 bola. Kantong B berisi 3 bola merah dari 10 bola.

**Soal:** Kantong yang memberi peluang lebih besar untuk mengambil bola merah adalah …

Jawaban:

- ✔ kantong A
- kantong B *(3/10 lebih kecil daripada 4/10.)*
- keduanya sama *(2/5 sama dengan 4/10, bukan 3/10.)*

Alasan:

- ✔ 2/5 = 4/10, lebih besar daripada 3/10.
- Bola merah lebih banyak selalu berarti peluang lebih besar. *(Banyak seluruh bola juga diperhitungkan.)*

**Petunjuk:** Samakan penyebutnya.

### ha63 · MOTS [perlu diperiksa guru]

> Dalam tabel, Senin terkumpul 12 botol bekas dan Selasa 19 botol.

**Soal:** Selisihnya adalah …

Jawaban:

- ✔ 7
- 31 *(Itu jumlahnya.)*
- 12 *(Itu banyak botol hari Senin.)*

Alasan:

- ✔ Selisih dicari dengan 19 − 12.
- Selisih berarti menambahkan. *(Selisih adalah hasil pengurangan.)*

**Petunjuk:** Berapa lebih banyak hari Selasa?

### ha64 · HOTS [perlu diperiksa guru]

> Tabel hasil panen: Senin 15 kg, Selasa 25 kg, Rabu 20 kg, Kamis 40 kg.

**Soal:** Pernyataan yang benar adalah …

Jawaban:

- ✔ panen Kamis sama dengan Senin ditambah Selasa
- panen Rabu dua kali panen Senin *(Dua kali 15 adalah 30, bukan 20.)*
- panen naik setiap hari *(Dari Selasa ke Rabu panen turun.)*

Alasan:

- ✔ 15 + 25 = 40, sama dengan panen Kamis.
- Hari terakhir selalu paling banyak dan itu cukup sebagai bukti. *(Tiap pernyataan harus dihitung.)*

**Petunjuk:** Periksa tiap pernyataan dengan angka di tabel.

### ha65 · MOTS [perlu diperiksa guru]

> Dara membaca 15 halaman setiap hari.

**Soal:** Dalam satu minggu ia membaca …

Jawaban:

- ✔ 105 halaman
- 75 halaman *(Satu minggu ada 7 hari, bukan 5.)*
- 22 halaman *(Itu 15 + 7.)*

Alasan:

- ✔ 7 × 15.
- Satu minggu sama dengan 10 hari. *(Satu minggu 7 hari.)*

**Petunjuk:** Berapa hari dalam seminggu?

### ha66 · HOTS [perlu diperiksa guru]

> Sebuah buku tebalnya 120 halaman. Dara sudah membaca 45 halaman dan ingin menyelesaikan sisanya dalam 5 hari.

**Soal:** Halaman yang perlu dibaca tiap hari adalah …

Jawaban:

- ✔ 15
- 24 *(Yang dibagi hanya halaman yang belum dibaca.)*
- 9 *(Itu 45 : 5, halaman yang sudah dibaca.)*

Alasan:

- ✔ Sisa 75 halaman dibagi 5 hari.
- Semua halaman selalu dibagi banyak hari. *(Yang sudah dibaca tidak perlu diulang.)*

**Petunjuk:** Berapa halaman yang tersisa?

### ha67 · MOTS [perlu diperiksa guru]

> Semua anak di kelas Dara akan duduk berpasangan, dan tidak boleh ada yang sendirian.

**Soal:** Banyak anak yang mungkin adalah …

Jawaban:

- ✔ 28
- 27 *(27 dibagi 2 bersisa 1, jadi satu anak sendirian.)*
- 31 *(31 dibagi 2 bersisa 1, jadi satu anak sendirian.)*

Alasan:

- ✔ 28 habis dibagi 2, jadi semua anak mendapat pasangan.
- Semua bilangan habis dibagi 2. *(7 dibagi 2 bersisa 1.)*

**Petunjuk:** Bilangan mana yang habis dibagi 2?

### ha68 · HOTS [perlu diperiksa guru]

> Dara menjumlahkan dua bilangan ganjil, misalnya 7 + 5, lalu 9 + 3.

**Soal:** Kesimpulan yang berlaku untuk jumlah dua bilangan ganjil adalah …

Jawaban:

- ✔ selalu genap
- selalu ganjil *(Contoh 7 + 5 = 12 sudah genap.)*
- kadang genap dan kadang ganjil *(Dua sisa 1 selalu menjadi pasangan.)*

Alasan:

- ✔ Tiap bilangan ganjil bersisa satu, dan dua sisa itu berpasangan.
- Dua contoh saja sudah membuktikan semua bilangan. *(Contoh membantu, tetapi alasannya ada pada sisa yang berpasangan.)*

**Petunjuk:** Apa yang terjadi pada dua sisa satu?

### ha69 · MOTS [perlu diperiksa guru]

> Bilangan 2, 3, 4, dan 9.

**Soal:** Yang termasuk bilangan prima dan ganjil adalah …

Jawaban:

- ✔ 3
- 2 *(2 prima, tetapi genap.)*
- 9 *(9 punya faktor 3 sehingga bukan prima.)*

Alasan:

- ✔ 3 hanya habis dibagi 1 dan 3.
- Semua bilangan ganjil prima. *(9 ganjil tetapi bukan prima.)*

**Petunjuk:** Cari faktor tiap bilangan.

### ha70 · HOTS [perlu diperiksa guru]

> 18 anak laki-laki dan 24 anak perempuan dibagi habis ke dalam kelompok. Banyak anak laki-laki di setiap kelompok sama, begitu pula banyak anak perempuannya.

**Soal:** Kelompok terbanyak yang bisa dibuat adalah …

Jawaban:

- ✔ 6
- 3 *(Bisa dibuat 3 kelompok, tetapi masih bisa lebih banyak.)*
- 72 *(Kelompok tidak boleh lebih banyak daripada anaknya.)*

Alasan:

- ✔ 6 adalah faktor persekutuan terbesar dari 18 dan 24.
- Kelompok terbanyak dicari dengan kelipatan terkecil. *(Yang membagi habis adalah faktor, bukan kelipatan.)*

**Petunjuk:** Tulis faktor 18 dan 24.

### ha71 · MOTS [perlu diperiksa guru]

> Kue dipotong menjadi 10 bagian sama. Dimakan 7 bagian.

**Soal:** Bagian yang dimakan dalam desimal adalah …

Jawaban:

- ✔ 0,7
- 7,0 *(7,0 berarti tujuh kue utuh.)*
- 0,07 *(Itu tujuh perseratus.)*

Alasan:

- ✔ 7/10 ditulis 0,7.
- Desimal ditulis dengan menukar pembilang dan penyebut. *(7/10 berarti tujuh persepuluh.)*

**Petunjuk:** Persepuluhan punya satu angka di belakang koma.

### ha72 · HOTS [perlu diperiksa guru]

> Tiga potong papan: 0,8 m, 3/4 m, dan 78 cm.

**Soal:** Papan yang paling panjang adalah …

Jawaban:

- ✔ 0,8 m
- 3/4 m *(3/4 m sama dengan 75 cm, lebih pendek dari 80 cm.)*
- 78 cm *(78 cm masih lebih pendek daripada 80 cm.)*

Alasan:

- ✔ Dalam cm panjangnya 80, 75, dan 78.
- Angka 78 paling besar, jadi paling panjang. *(Satuannya harus disamakan.)*

**Petunjuk:** Ubah semuanya ke cm.

### ha73 · MOTS [perlu diperiksa guru]

> Tabungan Dara Rp25.000, lalu dipakai Rp8.500.

**Soal:** Sisa tabungannya adalah …

Jawaban:

- ✔ Rp16.500
- Rp17.500 *(Periksa: 17.500 + 8.500 = 26.000, bukan 25.000.)*
- Rp33.500 *(Uang yang dipakai mengurangi tabungan.)*

Alasan:

- ✔ 25.000 − 8.500.
- Memakai uang menambah tabungan. *(Memakai uang mengurangi tabungan.)*

**Petunjuk:** Berkurang atau bertambah?

### ha74 · HOTS [perlu diperiksa guru]

> Tika mengatakan 1/3 + 1/3 = 2/6.

**Soal:** Apa yang perlu diperbaiki?

Jawaban:

- ✔ penyebutnya tetap 3
- pembilangnya tetap 1 *(Dua bagian sepertiga menjadi dua sepertiga.)*
- tidak ada yang salah *(2/6 sama dengan 1/3, padahal dua bagian sepertiga lebih banyak.)*

Alasan:

- ✔ Ukuran bagian tidak berubah saat digabung, jadi hasilnya 2/3.
- Penyebut dijumlahkan karena ada dua pecahan. *(Penyebut menyatakan ukuran bagian.)*

**Petunjuk:** Gambar satu kue dibagi tiga.

### ha75 · MOTS [perlu diperiksa guru]

> 1 lusin telur berisi 12 butir. Ibu membeli setengah lusin.

**Soal:** Banyak telur yang dibeli adalah …

Jawaban:

- ✔ 6
- 12 *(Itu satu lusin penuh.)*
- 24 *(Itu dua lusin.)*

Alasan:

- ✔ Setengah dari 12 adalah 6.
- Setengah lusin berarti 12 × 2. *(Setengah berarti dibagi dua.)*

**Petunjuk:** Berapa isi satu lusin?

### ha76 · HOTS [perlu diperiksa guru]

> Pedagang membeli 2 lusin gelas. Saat dibawa, 3 pecah. Sisanya dimasukkan ke kotak yang masing-masing memuat 7 gelas.

**Soal:** Banyak kotak yang terisi penuh adalah …

Jawaban:

- ✔ 3
- 4 *(Empat kotak memerlukan 28 gelas.)*
- 21 *(Itu banyak gelas yang utuh.)*

Alasan:

- ✔ 24 − 3 = 21, lalu 21 : 7 = 3.
- Gelas pecah tetap dimasukkan ke kotak. *(Gelas pecah dikurangkan dulu.)*

**Petunjuk:** Berapa gelas yang utuh?

### ha77 · MOTS [perlu diperiksa guru]

> Pak Wira berumur 60 tahun dan Dara 12 tahun.

**Soal:** Umur Pak Wira berapa kali umur Dara?

Jawaban:

- ✔ 5 kali
- 48 kali *(48 adalah selisih umur, bukan perbandingannya.)*
- 72 kali *(72 adalah jumlah umur.)*

Alasan:

- ✔ "Berapa kali" dicari dengan pembagian 60 : 12.
- "Berapa kali" dicari dengan pengurangan. *(Pengurangan mencari selisih.)*

**Petunjuk:** Berapa 12 yang ada dalam 60?

### ha78 · HOTS [perlu diperiksa guru]

> Sekarang Dara 12 tahun dan adiknya 8 tahun.

**Soal:** Sepuluh tahun lagi, selisih umur mereka adalah …

Jawaban:

- ✔ 4 tahun
- 14 tahun *(Kedua umur sama-sama bertambah 10.)*
- 24 tahun *(Selisih tidak ditambah 20.)*

Alasan:

- ✔ Keduanya bertambah sama banyak sehingga selisihnya tetap.
- Selisih umur bertambah setiap tahun. *(Yang bertambah umur masing-masing.)*

**Petunjuk:** Hitung umur keduanya nanti.

### ha79 · MOTS [perlu diperiksa guru]

> Angka Romawi di gerbang tertulis XIV.

**Soal:** Nilainya adalah …

Jawaban:

- ✔ 14
- 16 *(16 ditulis XVI.)*
- 114 *(Angka Romawi tidak digabung seperti angka biasa.)*

Alasan:

- ✔ X bernilai 10 dan IV bernilai 4.
- Semua lambang selalu dijumlahkan. *(I di depan V berarti dikurangkan.)*

**Petunjuk:** I sebelum V artinya lima kurang satu.

### ha80 · HOTS [perlu diperiksa guru]

> Seekor siput naik tiang 5 m. Siang naik 3 m, malam turun 2 m.

**Soal:** Pada hari ke berapa siput mencapai puncak?

Jawaban:

- ✔ ke-3
- ke-5 *(Pada hari ketiga ia sudah sampai sebelum sempat turun.)*
- ke-2 *(Pada siang hari kedua ia baru mencapai 4 m.)*

Alasan:

- ✔ Setelah dua hari ia di 2 m, lalu naik 3 m menjadi 5 m.
- Setiap hari naik bersih 1 m, jadi selalu 5 hari. *(Di hari terakhir ia tidak turun lagi.)*

**Petunjuk:** Catat posisinya tiap siang.

### ha81 · MOTS [perlu diperiksa guru]

> Sebuah segitiga memiliki tiga sisi: 5 cm, 6 cm, dan 7 cm.

**Soal:** Kelilingnya adalah …

Jawaban:

- ✔ 18 cm
- 30 cm *(Keliling bukan hasil kali dua sisi.)*
- 11 cm *(Semua sisi harus dijumlahkan.)*

Alasan:

- ✔ Keliling adalah jumlah panjang semua sisi.
- Keliling segitiga cukup dua sisi. *(Ada tiga sisi.)*

**Petunjuk:** Telusuri semua tepinya.

### ha82 · HOTS [perlu diperiksa guru]

> Kawat 36 cm dibentuk menjadi persegi.

**Soal:** Luas persegi itu adalah …

Jawaban:

- ✔ 81 cm²
- 36 cm² *(36 cm adalah kelilingnya, bukan luasnya.)*
- 9 cm² *(9 cm adalah panjang sisinya.)*

Alasan:

- ✔ Sisinya 36 : 4 = 9 cm, lalu luasnya 9 × 9.
- Luas sama dengan keliling. *(Keliling mengukur tepi, luas mengukur permukaan.)*

**Petunjuk:** Cari panjang sisinya.

### ha83 · MOTS [perlu diperiksa guru]

> Bilangan 125 dibagi 5.

**Soal:** Hasilnya adalah …

Jawaban:

- ✔ 25
- 20 *(20 × 5 baru 100.)*
- 625 *(Itu 125 × 5.)*

Alasan:

- ✔ 25 × 5 = 125.
- Hasil bagi selalu lebih besar daripada bilangan yang dibagi. *(Dibagi 5 membuatnya lebih kecil.)*

**Petunjuk:** Periksa dengan perkalian.

### ha84 · HOTS [perlu diperiksa guru]

> Hasil 398 × 5 ingin dihitung tepat dengan cara cepat.

**Soal:** Cara dan hasil yang paling tepat adalah …

Jawaban:

- ✔ 400 × 5 − 10 = 1.990
- 300 × 5 = 1.500 *(398 jauh lebih dekat ke 400 daripada ke 300.)*
- 400 × 5 + 2 = 2.002 *(Karena 398 kurang dari 400, hasilnya harus di bawah 2.000.)*

Alasan:

- ✔ 398 adalah 400 − 2, sehingga hasilnya 2.000 − 10.
- Bulatkan lalu biarkan selisihnya. *(Selisih 2 dikali 5 perlu dikurangkan untuk hasil tepat.)*

**Petunjuk:** 398 kurang berapa dari 400?

### ha85 · MOTS [perlu diperiksa guru]

> Pecahan 3/5 dan 4/5.

**Soal:** Yang lebih besar adalah …

Jawaban:

- ✔ 4/5
- 3/5 *(Penyebut sama, jadi lihat pembilangnya.)*
- keduanya sama *(Pembilangnya berbeda.)*

Alasan:

- ✔ Dari bagian yang sama besar, 4 bagian lebih banyak daripada 3.
- Pecahan dengan pembilang kecil lebih besar. *(Pada penyebut sama, pembilang besar lebih besar.)*

**Petunjuk:** Bandingkan banyak bagiannya.

### ha86 · MOTS [perlu diperiksa guru]

> Dua kue sama besar. Dara mendapat 1/3 kue pertama, Tika 1/5 kue kedua.

**Soal:** Siapa yang bagiannya lebih besar?

Jawaban:

- ✔ Dara
- Tika, karena 5 lebih besar daripada 3 *(Dibagi lebih banyak orang, potongannya makin kecil.)*
- sama, karena pembilangnya 1 *(Ukuran bagiannya berbeda.)*

Alasan:

- ✔ Dibagi 3 menghasilkan potongan lebih besar daripada dibagi 5.
- Penyebut besar berarti pecahan besar. *(Penyebut besar berarti potongan kecil.)*

**Petunjuk:** Gambar dua kue.

### ha87 · MOTS [perlu diperiksa guru]

> Sebuah bus berangkat membawa 32 penumpang. Di halte, 9 penumpang turun dan 5 orang naik.

**Soal:** Banyak penumpang sekarang adalah …

Jawaban:

- ✔ 28
- 46 *(Orang yang turun dikurangkan.)*
- 18 *(Orang yang naik ditambahkan.)*

Alasan:

- ✔ 32 − 9 + 5.
- Turun dan naik sama-sama dikurangkan. *(Naik menambah penumpang.)*

**Petunjuk:** Mana yang menambah?

### ha88 · HOTS [perlu diperiksa guru]

> Dara punya uang logam Rp500 dan Rp1.000, seluruhnya 6 keping bernilai Rp4.500.

**Soal:** Banyak keping Rp1.000 adalah …

Jawaban:

- ✔ 3
- 4 *(Empat keping Rp1.000 dan dua keping Rp500 bernilai Rp5.000.)*
- 2 *(Dua Rp1.000 dan empat Rp500 hanya Rp4.000.)*

Alasan:

- ✔ Tiga keping Rp1.000 dan tiga keping Rp500 bernilai Rp4.500.
- Keping Rp1.000 selalu separuh dari semua keping. *(Harus dicek dengan nilai uangnya.)*

**Petunjuk:** Coba dan periksa jumlahnya.

### ha89 · MOTS [perlu diperiksa guru]

> Suhu air 25°C, lalu naik 40°C.

**Soal:** Suhunya sekarang …

Jawaban:

- ✔ 65°C
- 15°C *(Suhu naik, bukan turun.)*
- 100°C *(Kenaikannya hanya 40 derajat.)*

Alasan:

- ✔ 25 + 40.
- Naik berarti dikurangi. *(Naik berarti bertambah.)*

**Petunjuk:** Bertambah atau berkurang?

### ha90 · HOTS [perlu diperiksa guru]

> Pak Wira menanam 4 baris bibit, tiap baris 9 bibit. Seperenam dari semua bibit layu.

**Soal:** Banyak bibit yang masih segar adalah …

Jawaban:

- ✔ 30
- 6 *(Itu banyak bibit yang layu.)*
- 36 *(Itu seluruh bibit, sebelum ada yang layu.)*

Alasan:

- ✔ Ada 36 bibit, seperenamnya 6, dan 36 − 6 = 30.
- Seperenam berarti selalu mengurangi 6 dari 9. *(Seperenam diambil dari seluruh bibit.)*

**Petunjuk:** Hitung seluruh bibit dulu.

### ha91 · HOTS [perlu diperiksa guru]

> Harga buku Rp20.000. Toko menaikkannya 10%, lalu memberi potongan 10% dari harga baru.

**Soal:** Harga akhirnya adalah …

Jawaban:

- ✔ Rp19.800
- Rp20.000 *(Potongan 10% dihitung dari harga yang sudah naik, jadi lebih besar daripada kenaikannya.)*
- Rp18.000 *(Kenaikan 10% belum dihitung.)*

Alasan:

- ✔ Naik menjadi 22.000, lalu dipotong 2.200.
- Naik 10% dan turun 10% selalu saling menghapus. *(Persennya dihitung dari harga yang berbeda.)*

**Petunjuk:** Hitung satu langkah setiap kali.

### ha92 · MOTS [perlu diperiksa guru]

> Latihan olahraga selama satu jam dibagi menjadi 4 kegiatan yang sama lama.

**Soal:** Lama tiap kegiatan adalah …

Jawaban:

- ✔ 15 menit
- 25 menit *(Satu jam adalah 60 menit, bukan 100.)*
- 4 menit *(4 adalah banyak kegiatan.)*

Alasan:

- ✔ 60 menit dibagi 4.
- Satu jam sama dengan 40 menit. *(Satu jam sama dengan 60 menit.)*

**Petunjuk:** Berapa menit dalam satu jam?

## Perpustakaan: Sorot Inti (gagasan utama)

### b1 · MOTS [perlu diperiksa guru]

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

### b2 · MOTS [perlu diperiksa guru]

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

### b3 · MOTS [perlu diperiksa guru]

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

### b4 · MOTS [perlu diperiksa guru]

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

### b5 · MOTS [perlu diperiksa guru]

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

### b6 · MOTS [perlu diperiksa guru]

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

### lt01 · MOTS [perlu diperiksa guru]

> Perpustakaan menyediakan buku cerita, komik, dan ensiklopedia. Anak bisa memilih bacaan sesuai minat.

**Soal:** Gagasan utama teks ini adalah?

Jawaban:

- ✔ Perpustakaan menyediakan beragam bacaan
- Komik adalah bacaan yang paling disukai semua anak *(Teks tidak membandingkan kesukaan.)*
- Ensiklopedia berisi pengetahuan *(Itu hanya salah satu jenis.)*

Alasan:

- ✔ Semua jenis bacaan mendukung satu pernyataan.
- Komik disebut di tengah, jadi itu inti. *(Posisi tidak menentukan inti.)*

**Petunjuk:** Apa yang mencakup semua jenis?

### lt02 · MOTS [perlu diperiksa guru]

> Menanam pohon membuat udara lebih sejuk. Akarnya menahan tanah. Daunnya memberi tempat berteduh.

**Soal:** Judul yang paling tepat?

Jawaban:

- ✔ Manfaat Menanam Pohon
- Cara Menyiram Daun *(Teks tidak membahas menyiram.)*
- Akar yang Panjang *(Akar hanya satu bagian.)*

Alasan:

- ✔ Setiap kalimat menyebut manfaat.
- Kata daun muncul. *(Satu kata belum mewakili teks.)*

**Petunjuk:** Apa kesamaan ketiga kalimat?

### lt03 · MOTS [perlu diperiksa guru]

> Bu Tini menjual kue sejak subuh. Ia memilih bahan segar. Pembelinya selalu kembali.

**Soal:** Apa yang diceritakan teks ini?

Jawaban:

- ✔ Usaha kue Bu Tini yang disukai
- Cara membuat kue yang enak sebelum subuh tiba *(Resep tidak dijelaskan.)*
- Harga bahan kue *(Harga tidak disebut.)*

Alasan:

- ✔ Kalimat saling menggambarkan usaha yang berhasil.
- Subuh adalah hal paling penting. *(Waktu hanya keterangan.)*

**Petunjuk:** Siapa yang dibahas dan apa usahanya?

### lt04 · MOTS [perlu diperiksa guru]

> Lebah mengumpulkan nektar. Lebah juga membantu penyerbukan. Tanpa lebah banyak buah sulit terbentuk.

**Soal:** Inti teks?

Jawaban:

- ✔ Lebah berperan penting bagi tumbuhan
- Lebah hanya membuat madu *(Teks tidak menyebut madu.)*
- Buah selalu manis *(Rasa tidak dibahas.)*

Alasan:

- ✔ Dua kalimat mendukung pentingnya lebah.
- Lebah hewan kecil. *(Ukuran tidak disebut.)*

**Petunjuk:** Apa peran lebah?

### lt05 · MOTS [perlu diperiksa guru]

> Sepeda tidak memakai bahan bakar. Bersepeda menyehatkan jantung. Parkirnya pun hemat tempat.

**Soal:** Apa gagasan utamanya?

Jawaban:

- ✔ Bersepeda punya banyak keuntungan
- Parkir sepeda sulit *(Teks menyebut hemat tempat.)*
- Jantung adalah organ penting *(Kalimat itu hanya bagian dari manfaat.)*

Alasan:

- ✔ Tiap kalimat memberi satu keuntungan.
- Bahan bakar disebut pertama. *(Urutan tidak menentukan.)*

**Petunjuk:** Apa yang sama dari tiga kalimat?

### lt06 · MOTS [perlu diperiksa guru]

> Kelas 5 mengadakan pojok baca. Setiap siswa membawa satu buku. Waktu istirahat jadi lebih ramai dengan membaca.

**Soal:** Judul paling tepat?

Jawaban:

- ✔ Pojok Baca Kelas 5
- Istirahat di Kantin *(Kantin tidak disebut.)*
- Buku Mahal *(Harga tidak disebut.)*

Alasan:

- ✔ Semua kalimat tentang pojok baca.
- Judul harus memakai angka. *(Angka hanya kebetulan.)*

**Petunjuk:** Kegiatan apa yang dibicarakan?

### lt07 · MOTS [perlu diperiksa guru]

> Air hujan bisa ditampung. Air itu dipakai menyiram tanaman. Tagihan air pun lebih hemat.

**Soal:** Inti teks?

Jawaban:

- ✔ Menampung air hujan bermanfaat
- Hujan selalu menyebabkan banjir *(Banjir tidak disebut.)*
- Tanaman perlu banyak pupuk *(Pupuk tidak disebut.)*

Alasan:

- ✔ Kalimat kedua dan ketiga adalah manfaatnya.
- Kata "air" disebut berkali-kali. *(Jumlah sebutan saja belum cukup.)*

**Petunjuk:** Untuk apa air ditampung?

### lt08 · MOTS [perlu diperiksa guru]

> Seni batik diwariskan turun-temurun. Tiap daerah punya motif khas. Kini batik dipakai di sekolah dan kantor.

**Soal:** Apa yang dibahas?

Jawaban:

- ✔ Batik adalah warisan yang masih dipakai sampai kini
- Aturan seragam sekolah *(Teks hanya menyebut batik dipakai di sekolah, bukan aturannya.)*
- Daerah penghasil kain sutra *(Sutra tidak disebut.)*

Alasan:

- ✔ Warisan, motif, dan pemakaian sekarang mendukung batik.
- Sekolah disebut paling akhir. *(Posisi tidak menentukan.)*

**Petunjuk:** Apa yang menyatukan kalimat?

### lt09 · HOTS [perlu diperiksa guru]

> Dulu warga membuang sampah di selokan. Setelah ada jadwal gotong royong, selokan bersih. Banjir kecil pun jarang terjadi.

**Soal:** Gagasan utama yang paling mencakup?

Jawaban:

- ✔ Gotong royong warga mengurangi masalah selokan dan banjir
- Warga dulu biasa membuang sampahnya ke selokan dekat rumah mereka *(Itu keadaan awal saja.)*
- Banjir kecil tidak mungkin terjadi lagi *(Teks berkata jarang, bukan tidak mungkin.)*

Alasan:

- ✔ Masalah, tindakan, dan hasil dirangkum bersama.
- Kalimat pertama selalu inti. *(Inti bisa di mana saja.)*

**Petunjuk:** Temukan masalah, usaha, dan hasil.

### lt10 · HOTS [perlu diperiksa guru]

> Gawai memudahkan mencari informasi. Namun, dipakai terlalu lama membuat mata lelah dan tidur terganggu.

**Soal:** Gagasan utama teks?

Jawaban:

- ✔ Gawai berguna, tetapi perlu dibatasi
- Gawai sama sekali tidak berguna *(Teks menyebut gawai memudahkan.)*
- Mata lelah karena membaca buku *(Buku tidak dibahas.)*

Alasan:

- ✔ Dua sisi yang disebut digabung menjadi satu pesan.
- Yang negatif selalu inti. *(Pertentangan harus dilihat seluruhnya.)*

**Petunjuk:** Perhatikan kata "namun".

### lt11 · HOTS [perlu diperiksa guru]

> Orang mengira kaktus tidak pernah berbunga. Padahal, banyak jenis kaktus berbunga indah pada musim tertentu.

**Soal:** Inti teks adalah?

Jawaban:

- ✔ Anggapan kaktus tidak berbunga ternyata keliru
- Semua kaktus hanya bisa hidup di gurun yang panas *(Gurun tidak disebut.)*
- Semua bunga kaktus berwarna merah *(Warna tidak disebut.)*

Alasan:

- ✔ Teks membantah anggapan pada kalimat pertama.
- Kalimat pertama pasti inti karena letaknya di awal. *(Kalimat pertama justru dibantah.)*

**Petunjuk:** Perhatikan kata "padahal".

### lt12 · HOTS [perlu diperiksa guru]

> Buah lokal lebih segar karena jaraknya dekat. Petani sekitar pun ikut terbantu. Karena itu, membeli buah lokal itu baik.

**Soal:** Kalimat mana yang menjadi inti?

Jawaban:

- ✔ Membeli buah lokal itu baik
- Buah lokal lebih segar karena jaraknya dekat *(Itu alasan pendukung.)*
- Petani sekitar ikut terbantu *(Itu alasan lain.)*

Alasan:

- ✔ Kata "karena itu" menandai kesimpulan dari dua alasan.
- Kalimat terpanjang adalah inti. *(Panjang tidak menentukan.)*

**Petunjuk:** Apa yang didukung alasan?

### lt13 · HOTS [perlu diperiksa guru]

> Rina gagal membuat roti tiga kali. Ia mencatat takaran dan suhu, lalu memperbaikinya. Pada percobaan keempat rotinya mengembang.

**Soal:** Pesan utama teks?

Jawaban:

- ✔ Belajar dari kegagalan dengan memperbaiki cara membawa hasil
- Membuat roti selalu gagal tiga kali sebelum akhirnya berhasil *(Tidak ada aturan seperti itu.)*
- Suhu oven harus tinggi *(Suhu tepat tidak disebut.)*

Alasan:

- ✔ Perbaikan setelah kegagalan berakhir dengan keberhasilan.
- Angka empat adalah inti cerita. *(Angka hanya urutan.)*

**Petunjuk:** Apa yang berubah antara percobaan?

### lt14 · HOTS [perlu diperiksa guru]

> Sungai kita memberi air untuk sawah, sumber ikan, dan jalur perahu. Bila tercemar, ketiganya terancam.

**Soal:** Apa yang ingin ditekankan?

Jawaban:

- ✔ Menjaga sungai penting karena banyak yang bergantung padanya
- Sawah jauh lebih penting bagi warga daripada sungai di desa itu *(Teks tidak membandingkan begitu.)*
- Perahu mencemari sungai *(Tidak disebut.)*

Alasan:

- ✔ Manfaat dan ancaman bersama mendukung perlunya menjaga.
- Ikan disebut di tengah. *(Posisi bukan penentu.)*

**Petunjuk:** Apa yang terancam?

### lt15 · HOTS [perlu diperiksa guru]

> Museum bukan hanya tempat menyimpan benda lama. Di sana pengunjung bisa belajar, bertanya, dan membayangkan kehidupan dulu.

**Soal:** Inti teks?

Jawaban:

- ✔ Museum adalah tempat belajar yang hidup
- Museum hanyalah gudang tempat menyimpan benda tua *(Teks membantah itu.)*
- Benda lama harganya mahal *(Harga tidak disebut.)*

Alasan:

- ✔ Kata "bukan hanya" mengarahkan ke fungsi yang lebih luas.
- Benda lama disebut pertama. *(Yang pertama disebut justru diperluas.)*

**Petunjuk:** Perhatikan kata "bukan hanya".

### lt16 · HOTS [perlu diperiksa guru]

> Tidur cukup membantu ingatan. Sarapan memberi tenaga. Bergerak membuat badan segar. Ketiganya menunjang belajar.

**Soal:** Manakah yang merupakan gagasan utama?

Jawaban:

- ✔ Kebiasaan sehat menunjang belajar
- Sarapan memberi tenaga untuk belajar di pagi hari *(Itu satu contoh.)*
- Tidur membantu ingatan *(Itu contoh lain.)*

Alasan:

- ✔ Kalimat terakhir merangkum tiga kebiasaan.
- Kalimat pertama menjadi inti. *(Contoh belum mencakup semua.)*

**Petunjuk:** Apa yang merangkum?

### lt17 · HOTS [perlu diperiksa guru]

> Di desa itu listrik sering padam. Warga memasang panel surya bersama. Kini anak-anak bisa belajar malam.

**Soal:** Gagasan pokok yang tepat?

Jawaban:

- ✔ Panel surya bersama membantu mengatasi listrik padam
- Anak-anak di desa itu paling suka belajar pada malam hari *(Kesukaan tidak disebut.)*
- Listrik padam tidak bisa diatasi *(Teks menunjukkan solusi.)*

Alasan:

- ✔ Masalah, solusi, dan dampak saling terkait.
- Malam adalah kata kunci. *(Satu kata belum cukup.)*

**Petunjuk:** Apa masalah dan jalan keluarnya?

### lt18 · HOTS [perlu diperiksa guru]

> Beberapa hewan berhibernasi saat musim dingin. Detak jantungnya melambat dan mereka hemat energi.

**Soal:** Apa inti teks?

Jawaban:

- ✔ Hibernasi membantu hewan bertahan dengan menghemat energi
- Semua hewan tidur sepanjang tahun agar tidak cepat lapar *(Hanya beberapa dan musim tertentu.)*
- Musim dingin selalu bersalju *(Salju tidak disebut.)*

Alasan:

- ✔ Penjelasan jantung mendukung penghematan energi.
- Jantung paling penting. *(Jantung hanya rincian.)*

**Petunjuk:** Untuk apa detak melambat?

### lt19 · HOTS [perlu diperiksa guru]

> Warung Pak Joko memakai daun pisang sebagai pembungkus. Sampah plastiknya berkurang, dan aroma makanannya disukai pembeli.

**Soal:** Manakah gagasan yang paling mewakili?

Jawaban:

- ✔ Daun pisang sebagai pembungkus memberi keuntungan
- Pembeli membuang semua plastiknya di warung milik Pak Joko *(Tidak disebut.)*
- Daun pisang tumbuh di warung *(Tidak disebut.)*

Alasan:

- ✔ Dua hasil disebut mendukung pilihan daun pisang.
- Aroma adalah satu-satunya alasan. *(Ada juga dampak lingkungan.)*

**Petunjuk:** Ada berapa manfaat?

### lt60 · MOTS [perlu diperiksa guru]

> Petugas menyapu halaman, memangkas rumput, dan mengosongkan tempat sampah setiap pagi.

**Soal:** Inti teks ini?

Jawaban:

- ✔ Petugas merawat kebersihan halaman setiap pagi
- Rumput di halaman cepat sekali tumbuh setiap pagi *(Kecepatan tumbuh tidak dibahas.)*
- Tempat sampah berwarna hijau *(Warna tidak disebut.)*

Alasan:

- ✔ Semua kegiatan adalah perawatan kebersihan.
- Kegiatan yang disebut terakhir menjadi inti. *(Satu kegiatan hanya contoh.)*

**Petunjuk:** Apa kesamaan kegiatannya?

### lt61 · MOTS [perlu diperiksa guru]

> Ikan hias perlu air bersih, makanan secukupnya, dan suhu yang sesuai.

**Soal:** Judul yang tepat?

Jawaban:

- ✔ Cara Merawat Ikan Hias
- Harga Akuarium *(Harga tidak disebut.)*
- Warna Ikan Laut *(Warna tidak dibahas.)*

Alasan:

- ✔ Tiga hal itu adalah syarat perawatan.
- Judul diambil dari kata terakhir. *(Satu kata belum mewakili.)*

**Petunjuk:** Untuk apa ketiga hal itu?

### lt62 · MOTS [perlu diperiksa guru]

> Dalam festival ada lomba tari, pameran lukisan, dan pertunjukan musik.

**Soal:** Apa yang digambarkan?

Jawaban:

- ✔ Beragam kegiatan seni di festival
- Cara melukis yang benar *(Cara tidak dijelaskan.)*
- Juara lomba tari *(Juara tidak disebut.)*

Alasan:

- ✔ Semua kegiatan berada di festival dan berkaitan seni.
- Lomba disebut paling awal. *(Urutan tidak menentukan.)*

**Petunjuk:** Di mana semua kegiatan terjadi?

### lt63 · HOTS [perlu diperiksa guru]

> Sebagian orang menganggap membaca komik membuang waktu. Namun, komik yang baik dapat menambah kosakata dan melatih memahami urutan cerita.

**Soal:** Pendirian penulis yang paling tepat?

Jawaban:

- ✔ Komik yang baik dapat bermanfaat
- Semua komik membuang waktu *(Itu anggapan yang dibantah.)*
- Komik lebih baik daripada semua buku *(Teks tidak membandingkan.)*

Alasan:

- ✔ Kata "namun" membawa pandangan penulis dengan dua manfaat.
- Anggapan di awal pasti pendapat penulis. *(Penulis membantahnya.)*

**Petunjuk:** Apa yang datang setelah kata "namun"?

### lt64 · HOTS [perlu diperiksa guru]

> Pak RT mengajak warga menanam sayur di pot. Dalam dua bulan, sebagian warga tidak perlu membeli cabai.

**Soal:** Gagasan utama?

Jawaban:

- ✔ Menanam di pot membantu memenuhi sebagian kebutuhan dapur
- Semua warga desa berhenti belanja ke pasar sepenuhnya *(Teks hanya menyebut sebagian dan cabai.)*
- Harga cabai turun di pasar *(Tidak disebut.)*

Alasan:

- ✔ Ajakan dan hasilnya menunjukkan manfaat menanam.
- Pak RT orang paling penting. *(Tokoh belum tentu inti.)*

**Petunjuk:** Apa hasil ajakan itu?

### lt65 · HOTS [perlu diperiksa guru]

> Robot pembersih bisa menyapu lantai. Ia tidak bisa menaiki tangga atau memungut kertas besar, sehingga manusia tetap dibutuhkan.

**Soal:** Inti yang paling lengkap?

Jawaban:

- ✔ Robot membantu, tetapi belum menggantikan manusia sepenuhnya
- Robot pembersih tidak berguna sama sekali di dalam rumah *(Robot bisa menyapu.)*
- Robot dapat memanjat tangga *(Bertentangan dengan teks.)*

Alasan:

- ✔ Kemampuan dan keterbatasan dirangkum bersama.
- Kalimat pertama selalu inti. *(Ada keterbatasan yang penting.)*

**Petunjuk:** Gabungkan kedua kalimat.

## Perpustakaan: Pisah Fakta (fakta dan opini)

### c1 · MOTS [perlu diperiksa guru]

**Soal:** Mana yang merupakan fakta?

Jawaban:

- ✔ Gedung ini punya 3 lantai.
- Gedung ini paling indah di kota. *(Indah atau tidak bergantung pada penilaian orang.)*
- Gedung ini sebaiknya dicat biru. *(Kata "sebaiknya" di sini menunjukkan saran.)*

Alasan:

- ✔ Jumlah lantai bisa dihitung siapa pun.
- Kalimat yang memuat angka pasti fakta. *("Film ini kuberi nilai 10" memuat angka, tetapi tetap penilaian.)*

**Petunjuk:** Kalimat mana yang bisa kamu periksa dengan datang ke gedung itu?

### c2 · MOTS [perlu diperiksa guru]

**Soal:** Mana yang merupakan opini?

Jawaban:

- ✔ Soto lebih enak daripada bakso.
- Harga soto di warung ini Rp10.000. *(Harga bisa dilihat di daftar menu.)*
- Air yang dipanaskan bisa mendidih. *(Ini bisa dibuktikan dengan memanaskan air.)*

Alasan:

- ✔ Rasa enak bisa berbeda bagi tiap orang.
- Lebih banyak orang yang suka bakso. *(Jumlah penggemar tidak menentukan. Tanyakan: bisakah "enak" dibuktikan sama bagi semua orang?)*

**Petunjuk:** Cari kalimat yang bergantung pada selera.

### c3 · MOTS [perlu diperiksa guru]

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

### c4 · MOTS [perlu diperiksa guru]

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

### c5 · MOTS [perlu diperiksa guru]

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

### c6 · MOTS [perlu diperiksa guru]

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

### lt20 · MOTS [perlu diperiksa guru]

> Tugu itu dibangun pada tahun 1975.

**Soal:** Pernyataan ini termasuk apa?

Jawaban:

- ✔ Fakta
- Opini *(Tahun pembangunan bisa dicek.)*
- Saran *(Tidak ada ajakan.)*

Alasan:

- ✔ Bisa diperiksa lewat catatan.
- Terdengar meyakinkan. *(Keyakinan tidak membuat fakta.)*

**Petunjuk:** Bisakah diperiksa?

### lt21 · MOTS [perlu diperiksa guru]

> Menurut saya, warna hijau paling menenangkan.

**Soal:** Pernyataan ini termasuk apa?

Jawaban:

- ✔ Opini
- Fakta *(Menenangkan berbeda bagi tiap orang.)*
- Data *(Tidak ada pengukuran.)*

Alasan:

- ✔ Kata "menurut saya" menunjukkan penilaian pribadi.
- Warna bisa dilihat, jadi fakta. *(Yang dinilai adalah rasanya.)*

**Petunjuk:** Apakah semua orang sama?

### lt22 · MOTS [perlu diperiksa guru]

> Air mendidih pada 100°C di permukaan laut.

**Soal:** Pernyataan ini?

Jawaban:

- ✔ Fakta
- Opini *(Bisa diukur.)*
- Harapan *(Tidak ada keinginan.)*

Alasan:

- ✔ Dapat diukur dengan termometer.
- Kalimat yang memuat angka selalu fakta. *(Angka juga harus bisa diperiksa kebenarannya.)*

**Petunjuk:** Alat apa yang membuktikan?

### lt23 · MOTS [perlu diperiksa guru]

> Film itu adalah film terbaik sepanjang masa.

**Soal:** Pernyataan ini?

Jawaban:

- ✔ Opini
- Fakta *("Terbaik" bergantung selera.)*
- Petunjuk *(Tidak ada langkah.)*

Alasan:

- ✔ Kata "terbaik" menunjukkan penilaian.
- Banyak yang menonton berarti fakta. *(Jumlah penonton tidak mengukur mutu.)*

**Petunjuk:** Kata apa yang menilai?

### lt24 · MOTS [perlu diperiksa guru]

> Koperasi sekolah buka pukul 07.00 setiap hari.

**Soal:** Bagaimana cara mengeceknya?

Jawaban:

- ✔ Datang pada pukul itu
- Menanyakan perasaan teman *(Perasaan tidak memeriksa jadwal.)*
- Menebak *(Tebakan bukan pemeriksaan.)*

Alasan:

- ✔ Jadwal bisa diamati langsung.
- Semua jadwal adalah opini. *(Jadwal dapat diperiksa.)*

**Petunjuk:** Bagaimana melihat kebenarannya?

### lt25 · MOTS [perlu diperiksa guru]

> Siswa seharusnya memakai topi saat upacara.

**Soal:** Termasuk apa kalimat ini?

Jawaban:

- ✔ Saran atau pendapat
- Fakta hasil ukur *(Tidak ada ukuran.)*
- Berita kejadian *(Tidak menceritakan kejadian.)*

Alasan:

- ✔ Kata "seharusnya" menandai saran.
- Upacara itu ada, jadi semua fakta. *(Yang dinilai anjurannya.)*

**Petunjuk:** Cari kata anjuran.

### lt26 · MOTS [perlu diperiksa guru]

> Gajah adalah hewan darat terbesar saat ini.

**Soal:** Pernyataan ini?

Jawaban:

- ✔ Fakta
- Opini *(Ukuran hewan dapat diukur.)*
- Keinginan *(Tidak ada keinginan.)*

Alasan:

- ✔ Ukuran bisa dibandingkan dengan data.
- Kata "terbesar" selalu opini. *(Terbesar bisa diukur.)*

**Petunjuk:** Bisakah ditimbang?

### lt27 · MOTS [perlu diperiksa guru]

> Es krim vanila lebih lezat daripada cokelat.

**Soal:** Pernyataan ini?

Jawaban:

- ✔ Opini
- Fakta *(Lezat bergantung lidah.)*
- Data penjualan *(Tidak ada angka.)*

Alasan:

- ✔ Rasa berbeda bagi tiap orang.
- Vanila sering dibeli jadi lezat. *(Pembelian tidak mengukur rasa.)*

**Petunjuk:** Selera siapa?

### lt28 · HOTS [perlu diperiksa guru]

> "Menurut laporan, 80 dari 100 siswa memakai sepeda. Ini menunjukkan sepeda adalah kendaraan terbaik."

**Soal:** Bagian mana yang opini?

Jawaban:

- ✔ Sepeda adalah kendaraan terbaik
- 80 dari 100 siswa memakai sepeda *(Itu data yang bisa dicek.)*
- Menurut laporan *(Itu menunjukkan sumber.)*

Alasan:

- ✔ Terbaik adalah penilaian yang tidak dibuktikan angka pemakaian.
- Semua kalimat berangka adalah opini. *(Angka bisa dicek.)*

**Petunjuk:** Bagian mana yang tidak bisa dicek dengan menghitung?

### lt29 · HOTS [perlu diperiksa guru]

> "Perpustakaan menambah 200 buku. Pasti semua anak sekarang senang membaca."

**Soal:** Kalimat kedua sebaiknya dinilai bagaimana?

Jawaban:

- ✔ Klaim yang belum didukung bukti
- Fakta karena ada kata "pasti" *(Kata "pasti" hanya keyakinan.)*
- Data hasil hitung *(Tidak ada hitungan tentang senang.)*

Alasan:

- ✔ Menambah buku belum membuktikan semua anak senang.
- Buku banyak selalu berarti senang. *(Perlu bukti tentang minat anak.)*

**Petunjuk:** Apa buktinya?

### lt30 · HOTS [perlu diperiksa guru]

> Dua iklan: A "Mengandung 5 g serat per porsi". B "Serat paling enak di dunia".

**Soal:** Mana yang bisa diperiksa dan mengapa?

Jawaban:

- ✔ A, karena kandungan bisa diuji
- B, karena memakai kata "dunia" *(Kata "dunia" tidak membuktikan.)*
- Keduanya sama-sama fakta *(Enak bergantung selera.)*

Alasan:

- ✔ Isi gizi dapat diukur di laboratorium.
- B lebih meyakinkan. *(Meyakinkan bukan bukti.)*

**Petunjuk:** Mana yang bisa diukur?

### lt31 · HOTS [perlu diperiksa guru]

> "Sekolah kita juara lomba tahun lalu, jadi sekolah kita pasti yang terbaik dalam segala hal."

**Soal:** Apa masalah pernyataan itu?

Jawaban:

- ✔ Menyimpulkan terlalu luas dari satu prestasi
- Tidak ada masalah, karena juara berarti unggul dalam semua hal *(Satu lomba tidak mewakili segala hal.)*
- Tahun lalu tidak bisa dicek *(Prestasi bisa dicek.)*

Alasan:

- ✔ Satu data tidak cukup untuk "segala hal".
- Juara selalu berarti terbaik. *(Juara di satu bidang saja.)*

**Petunjuk:** Apa jangkauan klaimnya?

### lt32 · MOTS [perlu diperiksa guru]

> "Harga cabai naik dua kali lipat minggu ini. Para penjual tidak peduli pada pembeli."

**Soal:** Mana bagian fakta?

Jawaban:

- ✔ Harga cabai naik dua kali lipat
- Para penjual tidak peduli *(Itu penilaian.)*
- Keduanya fakta *(Yang kedua belum dibuktikan.)*

Alasan:

- ✔ Harga dapat dicek dengan catatan pasar.
- Kalimat tegas pasti fakta. *(Nada tegas bukan bukti.)*

**Petunjuk:** Bagaimana mengeceknya?

### lt33 · MOTS [perlu diperiksa guru]

> Surat pembaca: "Jalan depan sekolah punya 12 lubang. Sungguh memalukan. Perbaikan harus dilakukan minggu ini."

**Soal:** Manakah yang fakta?

Jawaban:

- ✔ Jalan itu punya 12 lubang
- Sungguh memalukan *(Rasa malu bergantung penilaian.)*
- Harus diperbaiki minggu ini *(Itu tuntutan atau saran.)*

Alasan:

- ✔ Lubang dapat dihitung.
- Kalimat dengan kata "harus" adalah fakta. *(Kata "harus" menandai anjuran.)*

**Petunjuk:** Mana yang bisa dihitung?

### lt34 · HOTS [perlu diperiksa guru]

> "Penelitian sekolah: siswa yang sarapan rata-rata nilainya 5 poin lebih tinggi. Jadi sarapan membuat siswa pintar."

**Soal:** Bagian mana yang perlu hati-hati?

Jawaban:

- ✔ Kesimpulan bahwa sarapan membuat pintar
- Rata-rata nilai 5 poin lebih tinggi *(Itu temuan yang bisa dicek.)*
- Penelitian sekolah *(Itu sumbernya.)*

Alasan:

- ✔ Perbedaan rata-rata belum membuktikan sebab.
- Angka penelitian selalu opini. *(Temuan dan sebab berbeda.)*

**Petunjuk:** Adakah sebab lain?

### lt35 · HOTS [perlu diperiksa guru]

> "Toko Maju menjual 300 roti kemarin. Semua orang di kota ini menyukai rotinya."

**Soal:** Mengapa kalimat kedua lemah?

Jawaban:

- ✔ Penjualan tidak membuktikan semua orang suka
- Kalimat itu tidak mengulang angka penjualan roti *(Walaupun angkanya diulang, rasa suka semua orang tetap belum terbukti.)*
- Roti tidak bisa dihitung *(Roti bisa dihitung. Yang belum terbukti adalah rasa suka semua orang.)*

Alasan:

- ✔ Penjualan 300 roti tidak menunjukkan pendapat seluruh warga kota.
- Kata "semua" selalu benar. *(Kata "semua" perlu bukti kuat.)*

**Petunjuk:** Siapa yang dihitung?

### lt36 · MOTS [perlu diperiksa guru]

> Andi: "Saya lebih tinggi 3 cm daripada Budi." Budi: "Tapi saya lebih keren."

**Soal:** Siapa yang pernyataannya bisa diuji dengan alat?

Jawaban:

- ✔ Andi
- Budi *(Keren tidak bisa diukur.)*
- Keduanya *(Hanya satu memakai ukuran.)*

Alasan:

- ✔ Tinggi badan dapat diukur penggaris.
- Keren juga bisa diukur dengan penggaris. *(Penggaris hanya mengukur panjang.)*

**Petunjuk:** Alat ukur apa?

### lt37 · HOTS [perlu diperiksa guru]

> Poster: "9 dari 10 anak memilih jus ini! Minumlah, pasti sehat."

**Soal:** Apa yang perlu diragukan?

Jawaban:

- ✔ Klaim pasti sehat tanpa data gizi
- Angka 9 dari 10 tidak bisa dicek sama sekali *(Survei bisa diperiksa.)*
- Ajakan minum *(Ajakan bukan klaim fakta.)*

Alasan:

- ✔ Disukai belum berarti sehat.
- Disukai banyak anak berarti sehat. *(Rasa suka dan gizi berbeda.)*

**Petunjuk:** Apa hubungan suka dan sehat?

### lt38 · HOTS [perlu diperiksa guru]

> "Kata ketua kelas, besok libur." Di papan pengumuman tertulis jadwal ujian besok.

**Soal:** Bagaimana menyikapinya?

Jawaban:

- ✔ Percayai pengumuman resmi dan cek ulang kabarnya
- Libur saja, sebab ketua kelas pasti tahu jadwal sekolah *(Kabar lisan perlu dicek.)*
- Abaikan keduanya *(Pengumuman perlu diperhatikan.)*

Alasan:

- ✔ Sumber resmi lebih kuat daripada kabar lisan.
- Kabar yang disampaikan duluan selalu benar. *(Urutan tidak membuktikan.)*

**Petunjuk:** Mana sumber resmi?

### lt66 · MOTS [perlu diperiksa guru]

> Sepak bola dimainkan oleh 11 orang tiap tim di pertandingan resmi.

**Soal:** Pernyataan ini?

Jawaban:

- ✔ Fakta
- Opini *(Aturan jumlah pemain bisa dicek.)*
- Harapan *(Tidak ada keinginan.)*

Alasan:

- ✔ Tercatat dalam aturan permainan.
- Banyak orang suka sepak bola. *(Kesukaan tidak membuktikan jumlah.)*

**Petunjuk:** Di mana bisa dicek?

### lt67 · MOTS [perlu diperiksa guru]

> Pantai itu seharusnya dikunjungi semua orang.

**Soal:** Pernyataan ini?

Jawaban:

- ✔ Opini
- Fakta *(Tidak bisa dibuktikan dengan data.)*
- Laporan *(Tidak ada data kejadian.)*

Alasan:

- ✔ Kata "seharusnya" menunjukkan anjuran.
- Pantai adalah benda nyata. *(Keberadaan pantai tidak membuktikan anjuran.)*

**Petunjuk:** Apa kata anjurannya?

### lt68 · HOTS [perlu diperiksa guru]

> "Lampu hemat energi memakai 9 watt, lampu lama 60 watt. Maka lampu baru pasti lebih indah."

**Soal:** Mengapa bagian terakhir lemah?

Jawaban:

- ✔ Data daya tidak membuktikan keindahan
- Karena pemakaian daya dalam watt tidak bisa diukur *(Watt bisa diukur.)*
- Karena lampu lama sudah rusak *(Tidak disebut.)*

Alasan:

- ✔ Hemat daya dan indah adalah dua hal berbeda.
- Angka selalu membuktikan semua klaim. *(Angka hanya membuktikan yang diukur.)*

**Petunjuk:** Apa yang diukur watt?

### lt69 · HOTS [perlu diperiksa guru]

> "Seorang anak sembuh dari batuk setelah minum teh jahe. Jadi teh jahe menyembuhkan semua batuk."

**Soal:** Apa kelemahan utamanya?

Jawaban:

- ✔ Satu kejadian tidak cukup untuk berlaku bagi semua
- Teh jahe tidak boleh diminum oleh anak yang sedang batuk *(Tidak relevan dengan klaim.)*
- Batuk tidak bisa sembuh *(Anak itu sembuh.)*

Alasan:

- ✔ Bisa saja sembuh karena sebab lain atau hanya pada sebagian orang.
- Pengalaman satu orang selalu benar untuk semua. *(Contoh tunggal terbatas.)*

**Petunjuk:** Berapa orang yang diuji?

### lt70 · MOTS [perlu diperiksa guru]

> "Di kantin, 45 porsi nasi habis sebelum pukul 10. Menurut Bu Ida, penjualnya, nasi itu paling enak di kota."

**Soal:** Pisahkan: mana yang fakta?

Jawaban:

- ✔ 45 porsi nasi habis sebelum pukul 10
- Nasi itu paling enak di kota *(Itu penilaian Bu Ida.)*
- Bu Ida pasti benar karena ia penjualnya *(Status penjual tidak membuktikan.)*

Alasan:

- ✔ Jumlah porsi dan jam bisa dihitung dan dicek.
- Ucapan orang dewasa selalu fakta. *(Siapa pun bisa berpendapat.)*

**Petunjuk:** Apa yang bisa dihitung?

## Perpustakaan: Tarik Simpul (kesimpulan)

### d1 · MOTS [perlu diperiksa guru]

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

### d2 · HOTS [perlu diperiksa guru]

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

### d3 · MOTS [perlu diperiksa guru]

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

### d4 · MOTS [perlu diperiksa guru]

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

### d5 · MOTS [perlu diperiksa guru]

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

### d6 · HOTS [perlu diperiksa guru]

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

### lt39 · MOTS [perlu diperiksa guru]

> Rani membawa payung dan jas hujan. Langit gelap.

**Soal:** Apa yang mungkin ia pikirkan?

Jawaban:

- ✔ Akan turun hujan
- Akan panas sekali *(Payung dan jas hujan cocok dengan hujan.)*
- Ia mau berenang *(Tidak disebut.)*

Alasan:

- ✔ Perlengkapan dan langit gelap mendukung hujan.
- Payung selalu untuk panas. *(Di sini ada jas hujan.)*

**Petunjuk:** Hubungkan barang dan langit.

### lt40 · MOTS [perlu diperiksa guru]

> Dani menguap terus dan matanya berat.

**Soal:** Kesimpulan yang wajar?

Jawaban:

- ✔ Dani mengantuk
- Dani sedang lapar *(Tidak ada tanda lapar.)*
- Dani marah *(Tidak ada tanda marah.)*

Alasan:

- ✔ Menguap dan mata berat tanda mengantuk.
- Menguap berarti marah. *(Itu tidak terkait.)*

**Petunjuk:** Tanda apa yang tampak?

### lt41 · MOTS [perlu diperiksa guru]

> Meja penuh tepung, mangkuk kotor, dan aroma kue.

**Soal:** Apa yang mungkin terjadi?

Jawaban:

- ✔ Seseorang baru membuat kue
- Seseorang melukis *(Tidak ada cat.)*
- Seseorang mencuci baju *(Tidak ada baju.)*

Alasan:

- ✔ Tepung dan aroma kue saling mendukung.
- Tepung dipakai untuk melukis saja. *(Aroma kue penting.)*

**Petunjuk:** Apa petunjuknya?

### lt42 · MOTS [perlu diperiksa guru]

> Semua ikan bernapas dengan insang. Nemo adalah ikan.

**Soal:** Kesimpulannya?

Jawaban:

- ✔ Nemo bernapas dengan insang
- Nemo bernapas dengan paru-paru *(Bertentangan dengan aturan.)*
- Semua yang berinsang adalah Nemo *(Terbalik.)*

Alasan:

- ✔ Nemo termasuk semua ikan.
- Nama menentukan cara bernapas. *(Yang menentukan jenisnya.)*

**Petunjuk:** Nemo masuk kelompok mana?

### lt43 · MOTS [perlu diperiksa guru]

> Tanaman di pot A disiram tiap hari dan segar. Pot B tidak disiram dan layu.

**Soal:** Apa penyebab yang mungkin?

Jawaban:

- ✔ Pot B kekurangan air
- Pot B terlalu banyak air *(B tidak disiram.)*
- Pot A lebih mahal *(Harga tidak disebut.)*

Alasan:

- ✔ Perbedaan yang disebut hanya penyiraman.
- Harga pot menentukan layu. *(Tidak ada keterangan harga.)*

**Petunjuk:** Apa bedanya?

### lt44 · MOTS [perlu diperiksa guru]

> Sepatu Budi basah dan berlumpur.

**Soal:** Apa yang paling mungkin?

Jawaban:

- ✔ Ia melewati tanah basah
- Ia tidur *(Tidur tidak membuat lumpur.)*
- Ia memasak *(Tidak terkait.)*

Alasan:

- ✔ Lumpur berasal dari tanah basah.
- Lumpur selalu dari dapur. *(Dapur bukan sumber lumpur.)*

**Petunjuk:** Dari mana lumpur?

### lt45 · MOTS [perlu diperiksa guru]

> Lampu di semua kelas tiba-tiba mati bersamaan.

**Soal:** Kesimpulan yang paling mungkin?

Jawaban:

- ✔ Listrik sedang padam
- Satu lampu rusak *(Lampu di semua kelas mati, bukan hanya satu.)*
- Semua siswa mematikan lampu *(Tidak ada bukti.)*

Alasan:

- ✔ Banyak lampu mati serentak menunjukkan sumber listrik.
- Satu lampu rusak memadamkan semua. *(Lampu di semua kelas mati, bukan hanya satu.)*

**Petunjuk:** Berapa yang mati?

### lt46 · MOTS [perlu diperiksa guru]

> Kursi tempat Sari duduk masih hangat, tasnya ada di meja.

**Soal:** Apa yang mungkin?

Jawaban:

- ✔ Sari baru saja di situ
- Sari tidak masuk minggu ini *(Bertentangan dengan tas dan hangat.)*
- Kursi dipanaskan matahari dan Sari di rumah *(Tidak ada keterangan matahari.)*

Alasan:

- ✔ Kursi hangat dan tas menandakan baru duduk.
- Tas selalu berarti orang pergi jauh. *(Petunjuk lain ada.)*

**Petunjuk:** Gabungkan dua petunjuk.

### lt47 · HOTS [perlu diperiksa guru]

> Di lomba, Ana finis sebelum Bela. Citra finis setelah Bela. Dedi finis sebelum Ana.

**Soal:** Siapa finis terakhir?

Jawaban:

- ✔ Citra
- Bela *(Citra setelah Bela.)*
- Ana *(Ana sebelum Bela.)*

Alasan:

- ✔ Urutannya Dedi, Ana, Bela, Citra.
- Yang disebut terakhir selalu terakhir finis. *(Nama disebut tidak menentukan.)*

**Petunjuk:** Susun dari depan.

### lt48 · HOTS [perlu diperiksa guru]

> Semua anggota klub memakai pita. Beberapa anak berpita bukan anggota klub. Eko berpita.

**Soal:** Pernyataan mana yang tepat?

Jawaban:

- ✔ Belum pasti apakah Eko anggota
- Eko pasti anggota *(Ada anak berpita bukan anggota.)*
- Eko pasti bukan anggota *(Anggota juga berpita.)*

Alasan:

- ✔ Pita tidak hanya dipakai anggota.
- Berpita berarti anggota. *(Aturan itu tidak berlaku terbalik.)*

**Petunjuk:** Bisakah bukan anggota berpita?

### lt49 · HOTS [perlu diperiksa guru]

> Kue di toples berkurang setelah adik sendirian di rumah. Remah kue ada di bajunya. Kucing berada di luar rumah.

**Soal:** Kesimpulan paling kuat?

Jawaban:

- ✔ Adik mungkin memakan kue
- Kucing memakan kue *(Kucing di luar.)*
- Kue hilang sendiri *(Benda tidak hilang sendiri.)*

Alasan:

- ✔ Remah dan kesempatan mengarah ke adik, tetapi tetap perlu dicek.
- Kucing selalu pelakunya. *(Tidak ada bukti kucing.)*

**Petunjuk:** Petunjuk mana pada siapa?

### lt50 · HOTS [perlu diperiksa guru]

> Toko A ramai sebelum jam sekolah. Setelah jam masuk, sepi. Toko itu dekat sekolah dan menjual alat tulis.

**Soal:** Mengapa ramai pagi?

Jawaban:

- ✔ Siswa membeli alat tulis sebelum masuk
- Toko sedang tutup sehingga orang menunggu di luar *(Toko justru ramai.)*
- Semua guru libur *(Tidak disebut.)*

Alasan:

- ✔ Waktu, letak, dan barang cocok dengan kebutuhan siswa.
- Ramai selalu karena diskon. *(Diskon tidak disebut.)*

**Petunjuk:** Siapa yang lewat pagi?

### lt51 · MOTS [perlu diperiksa guru]

> Tiga kotak: merah, biru, hijau. Hadiah tidak di merah. Catatan di biru menyebut kotak ini kosong, dan catatan itu benar.

**Soal:** Di mana hadiah?

Jawaban:

- ✔ Kotak hijau
- Kotak merah *(Hadiah tidak di merah.)*
- Kotak biru *(Catatan benar bahwa biru kosong.)*

Alasan:

- ✔ Dua kotak tersingkir.
- Hijau dipilih karena namanya. *(Nama tidak menentukan.)*

**Petunjuk:** Coret kotak yang mustahil.

### lt52 · HOTS [perlu diperiksa guru]

> Petani memanen padi lebih sedikit tahun ini. Curah hujan turun tajam dan saluran air kering.

**Soal:** Apa kemungkinan penyebab utama?

Jawaban:

- ✔ Sawah kekurangan air
- Petani menanam terlalu banyak *(Tidak ada data.)*
- Harga beras naik *(Harga bukan penyebab panen sedikit.)*

Alasan:

- ✔ Dua petunjuk menunjuk pada kurang air.
- Panen sedikit selalu karena hama. *(Hama tidak disebut.)*

**Petunjuk:** Apa yang berubah?

### lt53 · HOTS [perlu diperiksa guru]

> Semua siswa yang ikut lomba membawa kartu. Dina tidak membawa kartu.

**Soal:** Kesimpulan yang tepat?

Jawaban:

- ✔ Dina tidak ikut lomba
- Dina ikut lomba *(Peserta pasti membawa kartu.)*
- Dina kehilangan kartunya *(Tidak diketahui.)*

Alasan:

- ✔ Jika ikut lomba, ia pasti membawa kartu.
- Tanpa kartu berarti kartunya hilang. *(Tidak ada keterangan hilang.)*

**Petunjuk:** Bandingkan dengan aturan.

### lt54 · HOTS [perlu diperiksa guru]

> Setiap malam, lampu rumah Pak Sam selalu padam mulai pukul 22.00 sampai pagi. Malam ini pukul 23.00 lampunya menyala.

**Soal:** Kesimpulan paling tepat?

Jawaban:

- ✔ Ada sesuatu yang berbeda malam ini
- Pak Sam pasti sakit *(Belum tentu sakit.)*
- Rumahnya terbakar *(Lampu menyala tidak berarti terbakar.)*

Alasan:

- ✔ Kebiasaan berbeda, tetapi sebabnya belum diketahui.
- Lampu menyala pasti ada pencuri. *(Terlalu jauh.)*

**Petunjuk:** Apa yang bisa dipastikan?

### lt55 · MOTS [perlu diperiksa guru]

> Lima buku dikembalikan ke rak. Rak sejarah bertambah 2, rak sains bertambah 1, sisanya cerita.

**Soal:** Berapa buku cerita dikembalikan?

Jawaban:

- ✔ 2 buku
- 5 buku *(Kurangi yang ke rak lain.)*
- 3 buku *(2 + 1 = 3 sudah ke rak lain.)*

Alasan:

- ✔ 5 dikurangi 2 dan 1.
- Rak cerita selalu paling banyak. *(Dihitung dari sisanya.)*

**Petunjuk:** Jumlahkan dulu.

### lt56 · HOTS [perlu diperiksa guru]

> Semua burung di kebun itu berbulu. Beberapa burung berwarna biru. Ada hewan biru di kebun.

**Soal:** Pernyataan mana yang tepat?

Jawaban:

- ✔ Belum pasti hewan biru itu burung
- Hewan biru itu pasti burung *(Bisa serangga atau lainnya.)*
- Semua burung biru *(Hanya beberapa.)*

Alasan:

- ✔ Hewan biru tidak harus burung.
- Semua yang biru berbulu dan burung. *(Warna tidak menentukan jenis.)*

**Petunjuk:** Bisakah hewan lain biru?

### lt57 · HOTS [perlu diperiksa guru]

> Laporan: jumlah pengunjung taman turun tiap Senin dan naik tiap Minggu selama sebulan.

**Soal:** Rencana mana paling masuk akal untuk penjual es?

Jawaban:

- ✔ Siapkan lebih banyak es pada hari Minggu
- Siapkan paling banyak es pada hari Senin setiap minggu *(Senin justru sepi.)*
- Tutup setiap Minggu *(Minggu ramai.)*

Alasan:

- ✔ Data menunjukkan Minggu paling ramai.
- Penjual mengikuti perasaan saja. *(Data sebulan memberi pola.)*

**Petunjuk:** Lihat polanya.

### lt58 · HOTS [perlu diperiksa guru]

> Di dapur: kompor menyala, panci berisi air mendidih, jendela berembun.

**Soal:** Mengapa jendela berembun?

Jawaban:

- ✔ Uap air dari panci mengembun di jendela
- Air hujan masuk ke dapur lewat celah jendela *(Tidak ada hujan.)*
- Kompor membuat es *(Tidak masuk akal.)*

Alasan:

- ✔ Uap naik lalu menyentuh kaca yang lebih dingin.
- Jendela mengeluarkan air sendiri. *(Air berasal dari uap.)*

**Petunjuk:** Dari mana uap?

### lt59 · HOTS [perlu diperiksa guru]

> Seorang anak datang ke sekolah memakai perban di kaki dan berjalan pelan. Ia tidak ikut olahraga.

**Soal:** Kesimpulan yang paling hati-hati?

Jawaban:

- ✔ Ia mungkin sedang cedera kaki
- Ia pasti malas olahraga *(Perban memberi petunjuk lain.)*
- Ia pura-pura sakit *(Tidak ada bukti pura-pura.)*

Alasan:

- ✔ Perban dan jalan pelan mendukung cedera, tetapi belum pasti.
- Tidak ikut olahraga berarti malas. *(Ada petunjuk lain.)*

**Petunjuk:** Apa yang bisa dilihat?

### lt71 · MOTS [perlu diperiksa guru]

> Di sawah, petani memakai jas hujan dan berteduh di saung.

**Soal:** Apa yang mungkin terjadi?

Jawaban:

- ✔ Sedang hujan
- Terjadi gerhana *(Tidak ada tanda gerhana.)*
- Sawah sedang kering panas *(Jas hujan tidak cocok.)*

Alasan:

- ✔ Jas hujan dan berteduh menandakan hujan.
- Petani selalu berteduh siang hari. *(Jas hujan penting sebagai petunjuk.)*

**Petunjuk:** Untuk apa jas hujan?

### lt72 · MOTS [perlu diperiksa guru]

> Riko tersenyum lebar sambil memegang piala.

**Soal:** Kesimpulan yang wajar?

Jawaban:

- ✔ Riko baru meraih sesuatu dan senang
- Riko sedang sedih *(Senyum lebar bertentangan.)*
- Riko kehilangan piala *(Ia memegang piala.)*

Alasan:

- ✔ Piala dan senyum menandakan keberhasilan.
- Semua yang tersenyum juara. *(Senyum saja belum cukup.)*

**Petunjuk:** Gabungkan dua petunjuk.

### lt73 · HOTS [perlu diperiksa guru]

> Lima anak antre. Fitri di depan Gilang. Hana di depan Fitri. Ivan di belakang Gilang, Joko di belakang Ivan.

**Soal:** Siapa paling depan?

Jawaban:

- ✔ Hana
- Fitri *(Hana di depan Fitri.)*
- Gilang *(Fitri di depan Gilang.)*

Alasan:

- ✔ Urutannya Hana, Fitri, Gilang, Ivan, Joko.
- Yang disebut pertama selalu paling depan. *(Fitri disebut pertama tetapi bukan terdepan.)*

**Petunjuk:** Susun satu per satu.

## Pasar: Timbang Banding (perbandingan, skala, persen, FPB dan KPK)

### r7 · HOTS [perlu diperiksa guru]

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

### r8 · HOTS [perlu diperiksa guru]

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

### r9 · HOTS [perlu diperiksa guru]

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

### r4 · MOTS [perlu diperiksa guru]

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

### r10 · HOTS [perlu diperiksa guru]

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

### r11 · HOTS [perlu diperiksa guru]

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

### s1 · HOTS [perlu diperiksa guru]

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

### mt01 · MOTS [perlu diperiksa guru]

> Harga sepatu Rp200.000 didiskon 25%.

**Soal:** Berapa harga setelah diskon?

Jawaban:

- ✔ Rp150.000
- Rp175.000 *(25% dari 200.000 adalah 50.000, bukan 25.000.)*
- Rp50.000 *(Itu besar diskonnya, bukan harga akhir.)*

Alasan:

- ✔ Diskon 25% dari Rp200.000 adalah Rp50.000.
- Diskon 25% berarti dikurangi Rp25.000. *(Persen dihitung dari harga, bukan rupiah tetap.)*

**Petunjuk:** Hitung seperempat dari harga.

### mt02 · MOTS [perlu diperiksa guru]

> Dari 40 mangga, 15% busuk.

**Soal:** Berapa mangga yang busuk?

Jawaban:

- ✔ 6 mangga
- 15 mangga *(15% berarti 15 dari 100, bukan 15 dari 40.)*
- 34 mangga *(Itu jumlah mangga yang tidak busuk.)*

Alasan:

- ✔ 10% dari 40 adalah 4 dan 5% adalah 2.
- Angka persen selalu sama dengan jumlah benda. *(Persen tergantung jumlah keseluruhan.)*

**Petunjuk:** Cari 10% dulu.

### mt03 · MOTS [perlu diperiksa guru]

> Perbandingan anak laki-laki dan perempuan di klub dagang 3 : 4. Ada 12 anak laki-laki.

**Soal:** Berapa anak perempuan?

Jawaban:

- ✔ 16 anak
- 13 anak *(Selisih bagian tidak sama dengan selisih anak.)*
- 9 anak *(9 adalah jika perempuan lebih sedikit.)*

Alasan:

- ✔ Satu bagian 4 anak, jadi 4 bagian 16 anak.
- Perempuan selalu satu anak lebih banyak. *(Perbandingan bukan selisih tetap.)*

**Petunjuk:** Satu bagian bernilai berapa?

### mt04 · MOTS [perlu diperiksa guru]

> Harga 5 kg beras Rp60.000.

**Soal:** Berapa harga 8 kg beras yang sama?

Jawaban:

- ✔ Rp96.000
- Rp63.000 *(Tambah 3 kg tidak berarti tambah Rp3.000.)*
- Rp480.000 *(Itu 60.000 dikali 8, bukan harga 8 kg.)*

Alasan:

- ✔ Satu kg Rp12.000, lalu dikali 8.
- Harga naik sebesar tambahan beratnya. *(Tiap kg punya harga sendiri.)*

**Petunjuk:** Cari harga 1 kg.

### mt05 · MOTS [perlu diperiksa guru]

> Di peta, 1 cm mewakili 2 km.

**Soal:** Jarak 7,5 cm di peta sama dengan berapa km?

Jawaban:

- ✔ 15 km
- 9,5 km *(Skala dikalikan, bukan ditambahkan.)*
- 3,75 km *(3,75 adalah 7,5 dibagi 2. Tiap cm mewakili 2 km, jadi harus dikalikan.)*

Alasan:

- ✔ 7,5 dikali 2 km.
- 7,5 ditambah 2 km. *(Setiap cm mewakili 2 km.)*

**Petunjuk:** Berapa km untuk tiap cm?

### mt06 · MOTS [perlu diperiksa guru]

> Bilangan 0,75 dan 3/4 ada di label dua toples.

**Soal:** Bagaimana nilai kedua bilangan itu?

Jawaban:

- ✔ Sama besar
- 0,75 lebih besar *(3/4 sama dengan 75 per 100.)*
- 3/4 lebih besar *(0,75 sama dengan 3 bagian dari 4.)*

Alasan:

- ✔ Keduanya sama dengan 75 per 100.
- Desimal selalu lebih besar dari pecahan. *(Bentuk tulisan tidak menentukan nilai.)*

**Petunjuk:** Ubah keduanya menjadi per seratus.

### mt07 · MOTS [perlu diperiksa guru]

> Bu Sari punya untung 20% dari modal Rp50.000.

**Soal:** Berapa uang keseluruhan yang ia terima?

Jawaban:

- ✔ Rp60.000
- Rp70.000 *(20% dari 50.000 adalah 10.000, bukan 20.000.)*
- Rp10.000 *(Itu hanya untungnya.)*

Alasan:

- ✔ Modal Rp50.000 ditambah untung Rp10.000.
- Untung 20% berarti tambah Rp20.000. *(Persen dihitung dari modal.)*

**Petunjuk:** Hitung 20% dari modal.

### mt08 · MOTS [perlu diperiksa guru]

> Lampu toko A menyala tiap 4 menit dan lampu toko B tiap 6 menit. Sekarang keduanya menyala bersamaan.

**Soal:** Setelah berapa menit menyala bersamaan lagi?

Jawaban:

- ✔ 12 menit
- 10 menit *(10 bukan kelipatan 4 dan bukan kelipatan 6.)*
- 24 menit *(24 kelipatan bersama, tetapi bukan yang pertama.)*

Alasan:

- ✔ 12 adalah kelipatan persekutuan terkecil 4 dan 6.
- Waktu bersama selalu hasil kali keduanya. *(Hasil kali belum tentu yang terkecil.)*

**Petunjuk:** Tulis kelipatan 4 dan 6.

### mt09 · MOTS [perlu diperiksa guru]

> Sita punya 24 permen cokelat dan 36 permen susu. Ia ingin membuat bungkusan yang isinya sama, masing-masing berisi kedua jenis permen, tanpa sisa.

**Soal:** Berapa bungkus terbanyak?

Jawaban:

- ✔ 12 bungkus
- 6 bungkus *(6 bisa, tetapi masih ada yang lebih besar.)*
- 60 bungkus *(60 adalah jumlah permen, bukan bungkus.)*

Alasan:

- ✔ 12 adalah faktor persekutuan terbesar 24 dan 36.
- Selisih 36 dan 24 selalu menjadi jawaban terbesar tanpa dicek. *(Selisih perlu dicek apakah membagi keduanya.)*

**Petunjuk:** Cari faktor yang sama.

### mt10 · HOTS [perlu diperiksa guru]

> Toko A memberi diskon 20% untuk tas seharga Rp100.000. Toko B memberi potongan Rp15.000 untuk tas yang sama seharga Rp95.000.

**Soal:** Bagaimana harga akhir di kedua toko?

Jawaban:

- ✔ Sama, Rp80.000
- Toko A lebih murah Rp5.000 *(Harga B adalah 95.000 dikurangi 15.000.)*
- Toko B lebih murah Rp5.000 *(Harga A adalah 100.000 dikurangi 20.000.)*

Alasan:

- ✔ Harga A 100.000 − 20.000 dan B 95.000 − 15.000.
- Diskon persen selalu lebih besar daripada potongan rupiah. *(Besarnya harus dihitung.)*

**Petunjuk:** Hitung harga akhir masing-masing.

### mt11 · HOTS [perlu diperiksa guru]

> Harga baju Rp80.000 naik 25%, lalu turun 20%.

**Soal:** Berapa harga akhirnya?

Jawaban:

- ✔ Rp80.000
- Rp84.000 *(Turun 20% dihitung dari harga yang sudah naik.)*
- Rp76.000 *(Naik dan turun tidak dijumlah begitu.)*

Alasan:

- ✔ Naik menjadi Rp100.000 lalu turun Rp20.000.
- Naik 25 lalu turun 20 berarti naik 5%. *(Persen kedua dihitung dari harga baru.)*

**Petunjuk:** Hitung bertahap.

### mt12 · MOTS [perlu diperiksa guru]

> Resep kue untuk 8 orang memakai 2 kg tepung. Tersedia 5 kg tepung.

**Soal:** Paling banyak untuk berapa orang?

Jawaban:

- ✔ 20 orang
- 11 orang *(Tambah 3 kg tidak berarti tambah 3 orang.)*
- 16 orang *(16 orang hanya memakai 4 kg.)*

Alasan:

- ✔ 5 kg adalah 2,5 kali resep, jadi 2,5 × 8.
- Setiap kg tambahan berarti satu orang. *(Satu kg cukup untuk 4 orang.)*

**Petunjuk:** Satu kg untuk berapa orang?

### mt13 · HOTS [perlu diperiksa guru]

> 12 ekor kambing menghabiskan pakan dalam 15 hari. Lalu 3 kambing dijual sebelum pakan dipakai.

**Soal:** Berapa hari pakan itu cukup?

Jawaban:

- ✔ 20 hari
- 12 hari *(Kambing berkurang, jadi pakan lebih lama.)*
- 18 hari *(Tambah 3 hari tidak sama dengan kurang 3 kambing.)*

Alasan:

- ✔ Persediaan 180 porsi dibagi 9 kambing.
- Kurang 3 kambing berarti tambah 3 hari. *(Hubungannya berbalik, bukan selisih.)*

**Petunjuk:** Berapa porsi pakan seluruhnya?

### mt14 · HOTS [perlu diperiksa guru]

> Skala denah kios 1 : 100. Lantai di denah 5 cm × 4 cm.

**Soal:** Berapa luas sebenarnya?

Jawaban:

- ✔ 20 m²
- 20 cm² *(Itu luas di denah.)*
- 2.000 m² *(Skala dipakai untuk tiap sisi, bukan luas dikali 100.)*

Alasan:

- ✔ Sisi sebenarnya 5 m dan 4 m.
- Luas denah dikali 100 saja. *(Luas membesar 100 kali 100.)*

**Petunjuk:** Ubah tiap sisi dulu.

### mt15 · HOTS [perlu diperiksa guru]

> Rani menabung 40% uang sakunya. Sisanya Rp9.000 dipakai jajan.

**Soal:** Berapa uang saku Rani?

Jawaban:

- ✔ Rp15.000
- Rp22.500 *(9.000 adalah 60%, bukan 40%.)*
- Rp12.600 *(40% tidak ditambahkan pada 9.000.)*

Alasan:

- ✔ 9.000 adalah 60% dari uang saku.
- Uang saku adalah sisa ditambah 40 rupiah. *(40% adalah bagian, bukan rupiah.)*

**Petunjuk:** Berapa persen yang dipakai jajan?

### mt16 · HOTS [perlu diperiksa guru]

> Uang dibagi untuk Ali, Budi, dan Cici dengan perbandingan 2 : 3 : 4. Cici menerima Rp8.000 lebih banyak daripada Ali.

**Soal:** Berapa jumlah uang seluruhnya?

Jawaban:

- ✔ Rp36.000
- Rp72.000 *(Selisih 2 bagian bernilai 8.000, bukan 1 bagian.)*
- Rp17.000 *(Perbandingan bukan jumlah rupiah.)*

Alasan:

- ✔ Satu bagian Rp4.000, totalnya 9 bagian.
- Selisih Rp8.000 adalah nilai satu bagian. *(Selisih Cici dan Ali adalah 2 bagian.)*

**Petunjuk:** Berapa bagian selisih Cici dan Ali?

### mt17 · HOTS [perlu diperiksa guru]

> Toko mengemas 48 apel dan 72 jeruk ke kantong yang isinya sama, tanpa sisa, sebanyak mungkin kantong.

**Soal:** Berapa buah jeruk tiap kantong?

Jawaban:

- ✔ 3 jeruk
- 24 jeruk *(24 adalah jumlah kantong, bukan isi jeruk.)*
- 2 jeruk *(2 adalah isi apel tiap kantong.)*

Alasan:

- ✔ Kantong 24, dan 72 : 24 = 3.
- Tiap kantong berisi 72 dibagi 48. *(Pembaginya adalah jumlah kantong terbanyak, bukan jumlah apel.)*

**Petunjuk:** Cari jumlah kantong dulu.

### mt18 · HOTS [perlu diperiksa guru]

> Harga 1 lusin pensil Rp24.000. Dani membayar Rp50.000 untuk 15 pensil.

**Soal:** Berapa kembalian Dani?

Jawaban:

- ✔ Rp20.000
- Rp26.000 *(Itu kembalian untuk 12 pensil saja.)*
- Rp14.000 *(Harga 15 pensil bukan 36.000.)*

Alasan:

- ✔ Satu pensil Rp2.000, jadi 15 pensil Rp30.000.
- 15 pensil seharga Rp24.000 tambah Rp3.000. *(Tiap pensil berharga Rp2.000.)*

**Petunjuk:** Cari harga satu pensil.

## Pasar: Ukur Lahan (keliling, luas, volume, sudut)

### u7 · HOTS [perlu diperiksa guru]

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

### u2 · MOTS [perlu diperiksa guru]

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

### u3 · MOTS [perlu diperiksa guru]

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

### u8 · HOTS [perlu diperiksa guru]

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

### u9 · MOTS [perlu diperiksa guru]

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

### u6 · HOTS [perlu diperiksa guru]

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

### s2 · HOTS [perlu diperiksa guru]

> Halaman pasar berbentuk persegi panjang 20 m × 15 m. Pagar dipasang di sekelilingnya, kecuali pintu selebar 4 m. Harga pagar Rp10.000 per meter.

**Soal:** Berapa biaya pagar?

Jawaban:

- ✔ Rp660.000
- Rp700.000 *(Pintu 4 m tidak dipagari.)*
- Rp3.000.000 *(300 adalah luas, sedangkan pagar mengikuti keliling.)*

Alasan:

- ✔ Keliling 70 m dikurangi pintu 4 m.
- Luas 300 m² dikali harga. *(Pagar berada di tepi, bukan menutupi seluruh halaman.)*

**Petunjuk:** Pagar mengikuti tepi. Lalu apa yang tidak dipagari?

### mt19 · MOTS [perlu diperiksa guru]

> Persegi panjang 9 cm × 4 cm.

**Soal:** Berapa luasnya?

Jawaban:

- ✔ 36 cm²
- 26 cm *(26 adalah keliling.)*
- 13 cm² *(13 adalah jumlah dua sisi.)*

Alasan:

- ✔ Luas adalah panjang kali lebar.
- Luas adalah panjang tambah lebar. *(Penjumlahan dipakai pada keliling.)*

**Petunjuk:** Hitung kotak satuan.

### mt20 · MOTS [perlu diperiksa guru]

> Persegi bersisi 7 m.

**Soal:** Berapa kelilingnya?

Jawaban:

- ✔ 28 m
- 49 m *(49 m² adalah luas.)*
- 14 m *(Ada empat sisi, bukan dua.)*

Alasan:

- ✔ Empat sisi sama panjang, 4 × 7.
- Keliling adalah sisi kali sisi. *(Itu rumus luas.)*

**Petunjuk:** Berapa sisi persegi?

### mt21 · MOTS [perlu diperiksa guru]

> Segitiga alas 10 cm dan tinggi 6 cm.

**Soal:** Berapa luasnya?

Jawaban:

- ✔ 30 cm²
- 60 cm² *(Segitiga setengah dari persegi panjang.)*
- 16 cm² *(Alas dan tinggi tidak dijumlahkan.)*

Alasan:

- ✔ Setengah dari alas kali tinggi.
- Luas segitiga sama dengan persegi panjang. *(Segitiga hanya setengahnya.)*

**Petunjuk:** Bandingkan dengan persegi panjang.

### mt22 · MOTS [perlu diperiksa guru]

> Kubus dengan rusuk 4 cm.

**Soal:** Berapa volumenya?

Jawaban:

- ✔ 64 cm³
- 16 cm³ *(16 hanya luas satu sisi.)*
- 12 cm³ *(12 adalah jumlah tiga rusuk.)*

Alasan:

- ✔ Rusuk × rusuk × rusuk, yaitu 4 × 4 × 4.
- Rusuk × 3, yaitu 4 × 3. *(Itu menjumlahkan tiga rusuk, hasilnya 12. Volume memakai perkalian panjang, lebar, dan tinggi.)*

**Petunjuk:** Alas lalu tinggi.

### mt23 · MOTS [perlu diperiksa guru]

> Sudut siku-siku dibagi dua sama besar.

**Soal:** Berapa besar tiap sudut?

Jawaban:

- ✔ 45°
- 90° *(90° adalah sudut siku-sikunya.)*
- 30° *(30° muncul jika dibagi tiga.)*

Alasan:

- ✔ 90° dibagi 2.
- Setengah siku selalu 60°. *(Siku-siku hanya 90°.)*

**Petunjuk:** Berapa besar sudut siku?

### mt24 · MOTS [perlu diperiksa guru]

> Persegi panjang kelilingnya 30 cm dan panjangnya 9 cm.

**Soal:** Berapa lebarnya?

Jawaban:

- ✔ 6 cm
- 21 cm *(Dikurangi dua kali panjang, lalu dibagi dua.)*
- 12 cm *(12 adalah dua lebar.)*

Alasan:

- ✔ Panjang + lebar = 15, jadi lebar 6.
- Lebar = keliling dikurangi panjang. *(Keliling memuat dua panjang dan dua lebar.)*

**Petunjuk:** Berapa panjang + lebar?

### mt25 · MOTS [perlu diperiksa guru]

> Lingkaran kolam berjari-jari 7 m. Pakai π = 22/7.

**Soal:** Berapa keliling kolam?

Jawaban:

- ✔ 44 m
- 154 m *(154 adalah luas dalam m².)*
- 22 m *(Itu hanya setengah keliling.)*

Alasan:

- ✔ Keliling 2 × π × r.
- Keliling adalah π × r × r. *(Itu rumus luas.)*

**Petunjuk:** Gunakan dua kali jari-jari.

### mt26 · MOTS [perlu diperiksa guru]

> Sebuah jajargenjang beralas 8 m, tinggi 5 m.

**Soal:** Berapa luasnya?

Jawaban:

- ✔ 40 m²
- 26 m *(26 adalah 2 × (8 + 5). Itu bukan luas.)*
- 20 m² *(Tidak perlu dibagi dua.)*

Alasan:

- ✔ Alas dikali tinggi.
- Luasnya setengah alas kali tinggi. *(Setengah dipakai pada segitiga.)*

**Petunjuk:** Apa rumus jajargenjang?

### mt27 · HOTS [perlu diperiksa guru]

> Lantai 6 m × 5 m dipasang ubin 50 cm × 50 cm. Satu dus berisi 10 ubin.

**Soal:** Berapa dus harus dibeli?

Jawaban:

- ✔ 12 dus
- 3 dus *(30 adalah luas lantai, bukan jumlah ubin.)*
- 120 dus *(120 adalah jumlah ubin.)*

Alasan:

- ✔ 120 ubin dibagi 10.
- Luas 30 m² dibagi 10. *(Satu ubin bukan 1 m².)*

**Petunjuk:** Hitung jumlah ubin dulu.

### mt28 · HOTS [perlu diperiksa guru]

> Halaman berbentuk persegi dengan sisi 12 m. Di tengahnya ada kolam persegi dengan sisi 4 m. Bagian lainnya ditanami rumput.

**Soal:** Berapa luas yang ditanami rumput?

Jawaban:

- ✔ 128 m²
- 144 m² *(Kolam belum dikurangi.)*
- 32 m² *(32 bukan selisih luas.)*

Alasan:

- ✔ Luas halaman 144 dikurangi luas kolam 16.
- Sisi 12 dikurangi 4 lalu dikuadratkan. *(Itu bukan luas daerah di sekeliling kolam.)*

**Petunjuk:** Kurangi luas, bukan sisi.

### mt29 · HOTS [perlu diperiksa guru]

> Taman 20 m × 10 m dipagari dua putaran kawat.

**Soal:** Berapa panjang kawat?

Jawaban:

- ✔ 120 m
- 60 m *(60 baru satu putaran.)*
- 400 m *(400 adalah dua kali luas.)*

Alasan:

- ✔ Keliling 60 m dikali 2.
- Luas 200 m² dikali 2. *(Kawat mengikuti tepi, bukan mengisi.)*

**Petunjuk:** Keliling dulu.

### mt30 · HOTS [perlu diperiksa guru]

> Bak 1 m × 1 m × 1 m diisi dengan ember 10 liter. Air sudah ada 250 liter.

**Soal:** Berapa ember lagi sampai penuh?

Jawaban:

- ✔ 75 ember
- 100 ember *(Air yang sudah ada belum dikurangi.)*
- 25 ember *(25 adalah air yang sudah ada dalam ember.)*

Alasan:

- ✔ 750 liter dibagi 10 liter.
- 1 m³ sama dengan 100 liter. *(1 m³ sama dengan 1.000 liter.)*

**Petunjuk:** Ubah ke liter.

### mt31 · HOTS [perlu diperiksa guru]

> Persegi panjang panjangnya diperbesar dua kali, lebarnya tetap.

**Soal:** Bagaimana luas dan kelilingnya?

Jawaban:

- ✔ Luas dua kali, keliling bertambah kurang dari dua kali
- Keduanya dua kali *(Lebar tidak berubah, jadi keliling tidak dua kali.)*
- Luas tetap, keliling dua kali *(Luas jelas berubah.)*

Alasan:

- ✔ Luas = p × l, sedangkan keliling masih memuat lebar lama.
- Semua ukuran selalu berubah sama. *(Coba dengan angka 3 × 2.)*

**Petunjuk:** Coba dengan angka kecil.

### mt32 · HOTS [perlu diperiksa guru]

> Atap berbentuk trapesium, sisi sejajar 6 m dan 10 m, tinggi 4 m. Satu kaleng cat untuk 8 m².

**Soal:** Berapa kaleng cat dibutuhkan?

Jawaban:

- ✔ 4 kaleng
- 8 kaleng *(Luasnya setengah jumlah sisi sejajar dikali tinggi.)*
- 5 kaleng *(Hitung luas dengan kedua sisi sejajar.)*

Alasan:

- ✔ Luas 32 m² dibagi 8.
- Luas 64 m² dibagi 8. *(Trapesium memakai setengahnya.)*

**Petunjuk:** Hitung luas dulu.

### mt33 · HOTS [perlu diperiksa guru]

> Tiga sudut di satu garis lurus: 30°, x, dan 2x.

**Soal:** Berapa nilai x?

Jawaban:

- ✔ 50°
- 75° *(75° adalah 150 dibagi 2, bukan 3.)*
- 30° *(Coba jumlahkan: 30 + 30 + 60 bukan 180.)*

Alasan:

- ✔ 3x = 150°, jadi x = 150 : 3.
- Sudut garis lurus 360°. *(Garis lurus 180°.)*

**Petunjuk:** Berapa jumlah sudut garis lurus?

### mt34 · HOTS [perlu diperiksa guru]

> Kotak kue berbentuk balok 30 × 20 × 5 cm. Dus besar 60 × 40 × 10 cm.

**Soal:** Berapa kotak kue muat tepat dalam dus besar?

Jawaban:

- ✔ 8 kotak
- 2 kotak *(Setiap sisi dus dua kali.)*
- 4 kotak *(Dua sisi dikali, sisi ketiga terlupa.)*

Alasan:

- ✔ 2 × 2 × 2 kotak.
- Dus dua kali ukuran jadi muat dua. *(Dua kali di tiap sisi.)*

**Petunjuk:** Bandingkan tiap sisi.

### mt35 · HOTS [perlu diperiksa guru]

> Kertas 20 cm × 12 cm dipotong menjadi persegi sisi 4 cm.

**Soal:** Berapa persegi diperoleh?

Jawaban:

- ✔ 15 persegi
- 8 persegi *(8 bukan hasil bagi kedua sisi.)*
- 60 persegi *(60 adalah luas dibagi 4, bukan 16.)*

Alasan:

- ✔ 5 di panjang dan 3 di lebar.
- Luas kertas dibagi 4. *(Luas persegi adalah 16.)*

**Petunjuk:** Berapa muat tiap sisi?

### mt72 · MOTS [perlu diperiksa guru]

> Balok kardus 10 cm × 5 cm × 2 cm.

**Soal:** Berapa volumenya?

Jawaban:

- ✔ 100 cm³
- 17 cm³ *(17 adalah jumlah ketiga ukuran.)*
- 50 cm³ *(50 baru luas alas dalam cm².)*

Alasan:

- ✔ Panjang × lebar × tinggi.
- Panjang + lebar + tinggi. *(Volume memakai perkalian.)*

**Petunjuk:** Alas lalu tinggi.

## Pasar: Langkah Kilat (jarak, waktu, kecepatan)

### k7 · HOTS [perlu diperiksa guru]

> Pak Wira berangkat pukul 06.00 ke pasar sejauh 18 km dengan laju 12 km/jam. Di jalan ia berhenti 15 menit.

**Soal:** Pukul berapa ia tiba?

Jawaban:

- ✔ 07.45
- 07.30 *(Waktu berhenti belum dihitung.)*
- 07.15 *(18 km lebih jauh daripada jarak satu jam.)*

Alasan:

- ✔ Perjalanan 1 jam 30 menit, ditambah berhenti 15 menit.
- 18 − 12 = 6, jadi perjalanannya 1 jam lebih 6 menit. *(Sisa 6 km perlu setengah jam, bukan 6 menit.)*

**Petunjuk:** Cari lama perjalanannya dulu, tanpa waktu berhenti.

### k8 · HOTS [perlu diperiksa guru]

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

### k3 · MOTS [perlu diperiksa guru]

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

### k4 · MOTS [perlu diperiksa guru]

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

### k5 · MOTS [perlu diperiksa guru]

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

### k9 · HOTS [perlu diperiksa guru]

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

### s3 · HOTS [perlu diperiksa guru]

> Gerobak beras harus menempuh 15 km. Selama 1 jam pertama lajunya 5 km/jam. Sisanya ditempuh dengan 10 km/jam.

**Soal:** Berapa lama seluruh perjalanan?

Jawaban:

- ✔ 2 jam
- 1,5 jam *(Seluruh jarak tidak ditempuh dengan 10 km/jam.)*
- 3 jam *(Setelah 1 jam, lajunya berubah.)*

Alasan:

- ✔ 1 jam untuk 5 km, lalu 10 km selama 1 jam.
- Seluruh 15 km dibagi laju tercepat, 10 km/jam. *(Itu menghasilkan 1,5 jam. Pada jam pertama lajunya hanya 5 km/jam.)*

**Petunjuk:** Hitung tiap bagian perjalanan sendiri.

### mt36 · MOTS [perlu diperiksa guru]

> Mobil melaju 60 km/jam selama 2 jam.

**Soal:** Berapa jarak ditempuh?

Jawaban:

- ✔ 120 km
- 30 km *(30 adalah 60 dibagi 2.)*
- 62 km *(Dijumlah tidak benar.)*

Alasan:

- ✔ Jarak = kecepatan × waktu.
- Jarak = kecepatan : waktu. *(Dalam 2 jam jaraknya harus lebih jauh daripada 1 jam, jadi bukan dibagi.)*

**Petunjuk:** Tiap jam 60 km.

### mt37 · MOTS [perlu diperiksa guru]

> Sepeda menempuh 24 km dalam 2 jam.

**Soal:** Berapa kecepatannya?

Jawaban:

- ✔ 12 km/jam
- 48 km/jam *(48 adalah dikali, bukan dibagi.)*
- 22 km/jam *(Dikurangi tidak memberi kecepatan.)*

Alasan:

- ✔ Jarak dibagi waktu.
- Jarak ditambah waktu. *(Satuannya km per jam.)*

**Petunjuk:** Berapa km tiap jam?

### mt38 · MOTS [perlu diperiksa guru]

> Jarak 150 km ditempuh dengan 50 km/jam.

**Soal:** Berapa lama perjalanan?

Jawaban:

- ✔ 3 jam
- 200 jam *(Jarak tidak dijumlahkan.)*
- 100 jam *(Dikurangi tidak memberi waktu.)*

Alasan:

- ✔ 150 : 50 = 3.
- 150 × 50. *(Waktu adalah jarak dibagi kecepatan.)*

**Petunjuk:** Berapa kali 50 dalam 150?

### mt39 · MOTS [perlu diperiksa guru]

> Satu jam setengah ditulis dalam menit.

**Soal:** Berapa menit?

Jawaban:

- ✔ 90 menit
- 150 menit *(1,5 jam bukan 150 menit.)*
- 30 menit *(30 menit baru setengah jam.)*

Alasan:

- ✔ 60 + 30 menit.
- Satu jam 100 menit. *(Satu jam 60 menit.)*

**Petunjuk:** Berapa menit satu jam?

### mt40 · MOTS [perlu diperiksa guru]

> Kecepatan 36 km/jam.

**Soal:** Sama dengan berapa meter per detik?

Jawaban:

- ✔ 10 m/detik
- 36 m/detik *(Satuan harus diubah.)*
- 100 m/detik *(36.000 m dibagi 3.600 detik, bukan 360.)*

Alasan:

- ✔ 36.000 m : 3.600 detik.
- 36 km sama dengan 36 m. *(Ubah km ke meter.)*

**Petunjuk:** Satu jam 3.600 detik.

### mt41 · MOTS [perlu diperiksa guru]

> Kereta berangkat 08.15 dan tiba 10.45.

**Soal:** Berapa lama perjalanan?

Jawaban:

- ✔ 2 jam 30 menit
- 2 jam 15 menit *(Periksa menitnya: 45 − 15.)*
- 3 jam *(08.15 ke 11.15 baru tiga jam.)*

Alasan:

- ✔ Selisih 2 jam dan 30 menit.
- Jam dikurangi saja. *(Menit ikut dihitung.)*

**Petunjuk:** Hitung dari 08.15 ke 10.15 dulu.

### mt42 · MOTS [perlu diperiksa guru]

> Seorang anak berlari 200 m dalam 40 detik.

**Soal:** Berapa meter per detik?

Jawaban:

- ✔ 5 m/detik
- 8 m/detik *(Periksa: 8 × 40 = 320, bukan 200.)*
- 240 m/detik *(Tidak dijumlahkan.)*

Alasan:

- ✔ 200 dibagi 40.
- 200 dikurangi 40. *(Yang dicari jarak tiap detik.)*

**Petunjuk:** Bagi jarak dengan waktu.

### mt43 · MOTS [perlu diperiksa guru]

> Pesawat terbang 900 km dalam 1,5 jam.

**Soal:** Berapa kecepatannya?

Jawaban:

- ✔ 600 km/jam
- 900 km/jam *(900 ditempuh lebih dari 1 jam.)*
- 1.350 km/jam *(Dikali, seharusnya dibagi.)*

Alasan:

- ✔ 900 : 1,5 = 600.
- 900 × 1,5. *(Kecepatan jarak per jam.)*

**Petunjuk:** Bagi dengan waktu.

### mt44 · HOTS [perlu diperiksa guru]

> Mobil A 60 km/jam dan mobil B 40 km/jam berangkat bersamaan dari kota yang sama ke arah berlawanan.

**Soal:** Setelah 2 jam, berapa jarak keduanya?

Jawaban:

- ✔ 200 km
- 40 km *(40 km adalah jika searah.)*
- 100 km *(100 km baru jarak setelah 1 jam.)*

Alasan:

- ✔ Jarak bertambah 100 km tiap jam.
- Ambil selisih kecepatan lalu dikali 2. *(Berlawanan arah berarti dijumlahkan.)*

**Petunjuk:** Gambar dua arah.

### mt45 · HOTS [perlu diperiksa guru]

> Andi berjalan 4 km/jam, dua jam kemudian kakaknya menyusul dengan motor 20 km/jam dari tempat yang sama.

**Soal:** Berapa jam kakak menyusul sejak ia berangkat?

Jawaban:

- ✔ 0,5 jam
- 2 jam *(Dalam 2 jam motor menempuh 40 km, jauh melampaui.)*
- 0,4 jam *(Pakai selisih kecepatan, bukan 20 saja.)*

Alasan:

- ✔ Jarak awal 8 km, tiap jam mendekat 16 km.
- Jarak awal 8 km dibagi 20 km/jam. *(Andi terus berjalan saat dikejar.)*

**Petunjuk:** Pakai selisih kecepatan.

### mt46 · HOTS [perlu diperiksa guru]

> Perjalanan 180 km: setengah jarak ditempuh 45 km/jam dan setengahnya 90 km/jam.

**Soal:** Berapa waktu seluruhnya?

Jawaban:

- ✔ 3 jam
- 2,7 jam *(Rata-rata kecepatan 67,5 tidak berlaku.)*
- 4 jam *(Hitung tiap separuh 90 km.)*

Alasan:

- ✔ 2 jam tambah 1 jam.
- Rata-rata dua kecepatan lalu bagi 180. *(Waktu di kecepatan rendah lebih lama.)*

**Petunjuk:** Bagi jarak per bagian.

### mt47 · HOTS [perlu diperiksa guru]

> Truk berangkat pukul 07.00, melaju 40 km/jam sejauh 100 km, lalu istirahat 45 menit.

**Soal:** Pukul berapa selesai istirahat?

Jawaban:

- ✔ 10.15
- 09.30 *(Itu baru waktu tiba sebelum istirahat.)*
- 10.45 *(Perjalanan 2,5 jam, bukan 3 jam.)*

Alasan:

- ✔ 07.00 + 2 jam 30 menit + 45 menit.
- 07.00 + 100 : 40 jam tanpa istirahat. *(Istirahat dihitung.)*

**Petunjuk:** Hitung waktu tempuh dulu.

### mt48 · HOTS [perlu diperiksa guru]

> Dua kota berjarak 240 km. Bus A 50 km/jam dan bus B 70 km/jam berangkat bersamaan dan saling mendekat.

**Soal:** Setelah berapa jam bertemu?

Jawaban:

- ✔ 2 jam
- 4,8 jam *(Itu jika hanya A yang berjalan.)*
- 12 jam *(Selisih tidak dipakai bila mendekat.)*

Alasan:

- ✔ 240 : (50 + 70).
- 240 : (70 − 50). *(Saling mendekat berarti kecepatan dijumlahkan.)*

**Petunjuk:** Jarak berkurang berapa tiap jam?

### mt49 · HOTS [perlu diperiksa guru]

> Keran A mengisi bak 10 liter per menit, keran B 15 liter per menit. Bak 200 liter masih kosong.

**Soal:** Berapa menit penuh jika keduanya dibuka?

Jawaban:

- ✔ 8 menit
- 20 menit *(Itu hanya keran A.)*
- 13 menit *(Itu kira-kira keran B saja.)*

Alasan:

- ✔ 200 : (10 + 15).
- 200 : (15 − 10). *(Keduanya mengisi, jadi dijumlah.)*

**Petunjuk:** Berapa liter tiap menit?

### mt50 · HOTS [perlu diperiksa guru]

> Dani menempuh rumah ke sekolah 15 menit dengan 12 km/jam. Suatu hari ia ingin tiba dalam 10 menit.

**Soal:** Berapa kecepatannya?

Jawaban:

- ✔ 18 km/jam
- 8 km/jam *(Waktu lebih singkat, jadi harus lebih cepat.)*
- 17 km/jam *(Selisih 5 menit tidak ditambahkan ke km/jam.)*

Alasan:

- ✔ Jarak 3 km dalam 10 menit.
- Kecepatan naik sebesar 5 km/jam karena selisih 5 menit. *(Hubungan waktu dan kecepatan berbalik.)*

**Petunjuk:** Cari jarak dulu.

### mt51 · HOTS [perlu diperiksa guru]

> Seekor siput naik 3 m di siang hari dan turun 1 m di malam hari pada tiang 7 m.

**Soal:** Pada hari keberapa ia mencapai puncak?

Jawaban:

- ✔ Hari ke-3
- Hari ke-4 *(Di hari ketiga ia sampai 7 m sebelum turun.)*
- Hari ke-2 *(Dua hari hanya 5 m.)*

Alasan:

- ✔ Setelah 2 malam posisinya 4 m, lalu naik 3 m.
- 7 dibagi 2 lalu dibulatkan ke atas. *(Setelah sampai puncak ia tidak turun lagi.)*

**Petunjuk:** Hitung tiap hari.

### mt52 · HOTS [perlu diperiksa guru]

> Arloji Rina 5 menit cepat. Perjalanan ke stasiun 25 menit. Kereta berangkat 09.00 waktu benar.

**Soal:** Pukul berapa Rina harus berangkat menurut arlojinya agar tepat?

Jawaban:

- ✔ 08.40
- 08.35 *(08.35 itu waktu benar.)*
- 08.30 *(Arloji cepat menunjukkan waktu lebih besar, jadi 5 menit ditambahkan, bukan dikurangkan.)*

Alasan:

- ✔ Waktu benar 08.35, arlojinya menunjukkan 5 menit lebih.
- 08.35 dikurangi 5 menit. *(Arloji cepat menunjukkan waktu lebih besar.)*

**Petunjuk:** Cari waktu benar dulu.

### mt53 · HOTS [perlu diperiksa guru]

> Mobil butuh 4 jam dengan 60 km/jam. Pada hari macet waktunya 6 jam.

**Soal:** Berapa kecepatan rata-rata hari macet?

Jawaban:

- ✔ 40 km/jam
- 90 km/jam *(Waktu lebih lama berarti lebih lambat.)*
- 50 km/jam *(Kurangi 10 km tidak cocok dengan hitungan jarak.)*

Alasan:

- ✔ Jarak 240 km dibagi 6 jam.
- Tambah 2 jam berarti tambah 30 km/jam. *(Jarak tetap 240 km.)*

**Petunjuk:** Cari jaraknya.

## Pasar: Baca Pola (data, pola, peluang, bilangan)

### v7 · HOTS [perlu diperiksa guru]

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

### v8 · HOTS [perlu diperiksa guru]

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

### v9 · MOTS [perlu diperiksa guru]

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

### v10 · MOTS [perlu diperiksa guru]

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

### v5 · MOTS [perlu diperiksa guru]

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

### v6 · MOTS [perlu diperiksa guru]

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

### mt54 · MOTS [perlu diperiksa guru]

> Data nilai: 7, 8, 8, 9, 10, 8.

**Soal:** Berapa modusnya?

Jawaban:

- ✔ 8
- 9 *(9 hanya muncul sekali.)*
- 10 *(10 adalah nilai tertinggi.)*

Alasan:

- ✔ 8 paling sering muncul.
- Modus adalah nilai terbesar. *(Modus berarti paling sering.)*

**Petunjuk:** Hitung kemunculan.

### mt55 · MOTS [perlu diperiksa guru]

> Data: 5, 9, 3, 7, 6.

**Soal:** Berapa mediannya?

Jawaban:

- ✔ 6
- 3 *(3 hanya data terkecil.)*
- 7 *(Urutkan dulu, baru ambil tengah.)*

Alasan:

- ✔ Urutan 3,5,6,7,9 dan tengahnya 6.
- Median angka di posisi ketiga tanpa diurutkan. *(Data harus diurutkan.)*

**Petunjuk:** Urutkan dulu.

### mt56 · MOTS [perlu diperiksa guru]

> Suhu pagi −3°C, siang naik 10°C.

**Soal:** Berapa suhu siang?

Jawaban:

- ✔ 7°C
- 13°C *(Mulai dari −3, bukan 3.)*
- −13°C *(Naik berarti ditambah.)*

Alasan:

- ✔ −3 + 10 = 7.
- 3 + 10 = 13. *(Tanda negatif tidak boleh hilang.)*

**Petunjuk:** Pakai garis bilangan.

### mt57 · MOTS [perlu diperiksa guru]

> Hasil dari 15 − 22.

**Soal:** Berapa hasilnya?

Jawaban:

- ✔ −7
- 7 *(Dikurangi lebih besar menghasilkan negatif.)*
- −37 *(22 tidak ditambahkan.)*

Alasan:

- ✔ 15 lebih kecil dari 22.
- Urutan pengurangan boleh dibalik. *(Pengurangan tidak komutatif.)*

**Petunjuk:** Mana lebih besar?

### mt58 · MOTS [perlu diperiksa guru]

> Sebuah dadu bersisi enam dilempar sekali.

**Soal:** Peluang muncul bilangan genap?

Jawaban:

- ✔ 1/2
- 1/6 *(1/6 hanya satu sisi.)*
- 2/6 *(Ada tiga sisi genap.)*

Alasan:

- ✔ 2, 4, 6 yaitu 3 dari 6.
- Ada dua hasil, jadi 2/6. *(Yang genap tiga angka.)*

**Petunjuk:** Daftar sisi genap.

### mt59 · MOTS [perlu diperiksa guru]

> Barisan bilangan 5, 10, 15, 20, ...

**Soal:** Suku ke-10 adalah?

Jawaban:

- ✔ 50
- 25 *(25 adalah suku ke-5.)*
- 55 *(55 adalah suku ke-11.)*

Alasan:

- ✔ Suku ke-n = 5 × n.
- Setiap suku tambah 10. *(Tambahnya 5.)*

**Petunjuk:** Bandingkan suku dan nomornya.

### mt60 · MOTS [perlu diperiksa guru]

> Jika x + 7 = 20,

**Soal:** Berapa x?

Jawaban:

- ✔ 13
- 27 *(Tambah 7 dibalik menjadi kurang 7.)*
- 140 *(Bukan dikali.)*

Alasan:

- ✔ 20 − 7.
- 20 + 7. *(Kebalikan tambah adalah kurang.)*

**Petunjuk:** Balik operasinya.

### mt61 · MOTS [perlu diperiksa guru]

> Diagram batang: Januari 30, Februari 45, Maret 40.

**Soal:** Bulan mana penjualan tertinggi?

Jawaban:

- ✔ Februari
- Januari *(30 paling rendah.)*
- Maret *(40 di bawah 45.)*

Alasan:

- ✔ 45 paling besar.
- Bulan terakhir selalu tertinggi. *(Lihat tinggi batang.)*

**Petunjuk:** Bandingkan angka.

### mt62 · MOTS [perlu diperiksa guru]

> Persediaan toko: 0,5 kg, 0,45 kg, 0,6 kg gula.

**Soal:** Mana paling berat?

Jawaban:

- ✔ 0,6 kg
- 0,45 kg *(0,45 bukan lebih besar dari 0,6.)*
- 0,5 kg *(0,5 masih di bawah 0,6.)*

Alasan:

- ✔ 0,60 lebih besar dari 0,50 dan 0,45.
- Angka desimal lebih panjang lebih besar. *(Banyaknya angka tidak menentukan.)*

**Petunjuk:** Samakan jumlah angka.

### mt63 · HOTS [perlu diperiksa guru]

> Rata-rata nilai 4 ulangan Dara 80. Ia ingin rata-rata 82 setelah ulangan ke-5.

**Soal:** Berapa nilai ulangan ke-5?

Jawaban:

- ✔ 90
- 82 *(82 tidak menaikkan rata-rata sebanyak itu.)*
- 86 *(Jumlahnya harus 410.)*

Alasan:

- ✔ 5 × 82 − 4 × 80 = 90.
- Selisih 2 ditambahkan ke 80. *(Rata-rata dihitung dari jumlah.)*

**Petunjuk:** Cari total nilai.

### mt64 · HOTS [perlu diperiksa guru]

> Rata-rata berat 3 anak 30 kg. Satu anak baru masuk sehingga rata-rata 32 kg.

**Soal:** Berapa berat anak baru?

Jawaban:

- ✔ 38 kg
- 34 kg *(Total baru 128, bukan 124.)*
- 32 kg *(Kalau 32, rata-rata naik tidak sampai 32.)*

Alasan:

- ✔ 4 × 32 − 3 × 30 = 38.
- Anak baru sama dengan rata-rata baru. *(Anak baru harus menutupi selisih semua.)*

**Petunjuk:** Cari total berat.

### mt65 · HOTS [perlu diperiksa guru]

> Barisan bilangan: 2, 6, 12, 20, ...

**Soal:** Suku ke-6 adalah?

Jawaban:

- ✔ 42
- 30 *(30 adalah suku ke-5.)*
- 40 *(Selisihnya 4, 6, 8, 10, 12.)*

Alasan:

- ✔ 2, 6, 12, 20, 30, 42.
- Selisih selalu 8. *(Selisih bertambah 2.)*

**Petunjuk:** Tulis selisihnya.

### mt66 · HOTS [perlu diperiksa guru]

> Korek api membentuk persegi berjajar: 1 persegi 4 batang, 2 persegi 7, 3 persegi 10.

**Soal:** Berapa batang untuk 10 persegi?

Jawaban:

- ✔ 31
- 40 *(Persegi berbagi sisi.)*
- 30 *(Tambah 3 per persegi, ditambah 1.)*

Alasan:

- ✔ 3 × 10 + 1.
- 4 × 10 karena tiap persegi 4. *(Sisi bersama dihitung sekali.)*

**Petunjuk:** Apa yang ditambahkan tiap persegi?

### mt67 · HOTS [perlu diperiksa guru]

> Kantong berisi 5 merah, 3 biru, 2 hijau. Satu merah diambil dan tidak dikembalikan.

**Soal:** Peluang berikutnya merah?

Jawaban:

- ✔ 4/9
- 5/10 *(Jumlah sudah berubah.)*
- 4/10 *(Total juga berkurang satu.)*

Alasan:

- ✔ Tersisa 4 merah dari 9.
- Peluang tidak berubah setelah diambil. *(Isi kantong berubah.)*

**Petunjuk:** Hitung sisa kelereng.

### mt68 · HOTS [perlu diperiksa guru]

> Diagram lingkaran: sepak bola 90°, basket 120°, sisanya renang. Total 72 anak.

**Soal:** Berapa anak memilih renang?

Jawaban:

- ✔ 30 anak
- 150 anak *(150° adalah sudut renang, bukan jumlah anak.)*
- 42 anak *(Hitung bagian dari 72.)*

Alasan:

- ✔ Sudut renang 150°, jadi 150/360 × 72.
- 72 − 90 − 120. *(Sudut bukan jumlah anak.)*

**Petunjuk:** Cari sudut renang dulu.

### mt69 · HOTS [perlu diperiksa guru]

> Dua bilangan jumlahnya 50 dan selisihnya 14.

**Soal:** Bilangan yang lebih besar?

Jawaban:

- ✔ 32
- 36 *(36 + 14 = 50, berarti selisih 22.)*
- 18 *(18 adalah yang lebih kecil.)*

Alasan:

- ✔ (50 + 14) : 2.
- 50 dibagi 2 tambah 14. *(Selisih dibagi dua.)*

**Petunjuk:** Bagaimana jika dibuat sama besar?

### mt70 · HOTS [perlu diperiksa guru]

> Umur Ayah 4 kali umur Rudi. 6 tahun lagi jumlah umur mereka 62.

**Soal:** Umur Rudi sekarang?

Jawaban:

- ✔ 10 tahun
- 12 tahun *(Hitung: 5r + 12 = 62.)*
- 8 tahun *(Periksa: 8 + 32 = 40, lalu ditambah 12 menjadi 52, bukan 62.)*

Alasan:

- ✔ 5 kali umur Rudi adalah 62 − 12.
- 62 dibagi 5. *(Kedua orang bertambah 6 tahun.)*

**Petunjuk:** Tulis umur 6 tahun lagi.

### mt71 · MOTS [perlu diperiksa guru]

> Rumus pola: suku ke-n = n × n + 1.

**Soal:** Manakah yang bukan suku pola itu?

Jawaban:

- ✔ 30
- 26 *(26 = 5 × 5 + 1.)*
- 50 *(50 = 7 × 7 + 1.)*

Alasan:

- ✔ 29 bukan kuadrat, jadi 30 tidak muncul.
- Bilangan genap selalu ada dalam pola. *(Periksa apakah angka minus 1 adalah kuadrat.)*

**Petunjuk:** Kurangi 1, lalu cari akarnya.

### mt73 · MOTS [perlu diperiksa guru]

> Data tinggi (cm): 130, 142, 135, 150, 128.

**Soal:** Berapa selisih tertinggi dan terendah?

Jawaban:

- ✔ 22 cm
- 20 cm *(150 dikurangi 128, bukan 130.)*
- 15 cm *(150 dikurangi 135 bukan jangkauan.)*

Alasan:

- ✔ 150 − 128.
- Angka pertama dikurangi angka terakhir. *(Yang dicari nilai tertinggi dan terendah.)*

**Petunjuk:** Cari yang terbesar dan terkecil.

## Laboratorium: Jaring Kehidupan (makhluk hidup)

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
- Ikan tidak memerlukan oksigen. *(Ikan juga memerlukan oksigen untuk menghasilkan tenaga.)*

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

> Belalang daun memiliki tubuh yang bentuk dan warnanya mirip daun tempat ia hinggap.

**Soal:** Apa gunanya?

Jawaban:

- ✔ Menyamarkan diri
- Bernapas lebih cepat *(Bentuk dan warna tubuh tidak membantu bernapas.)*
- Mencerna makanan *(Pencernaan terjadi di dalam tubuh.)*

Alasan:

- ✔ Pemangsa sulit membedakannya dari daun.
- Belalang itu ingin terlihat jelas. *(Justru tubuh yang mirip daun membuatnya sulit terlihat.)*

**Petunjuk:** Apa yang terjadi jika tubuhnya tampak sama dengan daun?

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
- Hanya karbon dioksida *(Karbon dioksida justru dibawa darah dari otot ke paru-paru.)*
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

> Dua daun dari satu tanaman dibandingkan. Daun A dibungkus kertas hitam, daun B dibiarkan terbuka. Setelah beberapa hari, hanya daun B yang mengandung tepung.

**Soal:** Apa yang dibuktikan?

Jawaban:

- ✔ Daun memerlukan cahaya untuk membentuk tepung.
- Daun A tidak punya air. *(Keduanya dari tanaman yang sama.)*
- Kertas hitam memberi racun pada daun. *(Tidak ada keterangan bahwa kertas beracun.)*

Alasan:

- ✔ Yang berbeda hanya terkena cahaya atau tidak.
- Daun A lebih tua sehingga tidak bisa. *(Umur daun tidak disebut berbeda.)*

**Petunjuk:** Apa yang dihalangi kertas hitam?

## Laboratorium: Nyala Kalor (zat dan kalor)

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

### ip31 · MOTS [perlu diperiksa guru]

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
- Rumput mengeluarkan air hujan hari sebelumnya yang disimpan di dalam daunnya. *(Daun tidak menyimpan air hujan lalu mengeluarkannya sebagai embun. Cari sumber air di udara.)*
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

## Laboratorium: Hentak Gaya (gaya, pesawat sederhana)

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

### g4 · MOTS [perlu diperiksa guru]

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

### t2 · MOTS [perlu diperiksa guru]

> Dara meluncurkan mobil mainan dari bidang miring ke lantai yang berbeda: kayu, kain, dan pasir. Ia mengukur jarak luncurnya di lantai.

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

> Ban sepeda diberi alur agar aman di jalan basah.

**Soal:** Bagaimana alur membuat ban lebih aman?

Jawaban:

- ✔ Memperbesar gesekan sehingga ban tidak mudah selip
- Memperkecil gesekan *(Gesekan kecil membuat mudah tergelincir.)*
- Membuat sepeda lebih ringan *(Alur tidak bertujuan mengurangi berat.)*

Alasan:

- ✔ Alur mengalirkan air keluar sehingga ban tetap mencengkeram jalan.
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
- Jumlah klip yang tertarik harus sama pada setiap jarak. *(Jumlah klip yang tertarik justru hasil yang diukur, jadi boleh berbeda.)*

**Petunjuk:** Apa yang diubah dan diukur?

### ip49 · HOTS [perlu diperiksa guru]

> Seorang tukang memindahkan batu besar memakai linggis dengan batu kecil sebagai tumpuan. Batu itu masih terasa terlalu berat untuk diungkit.

**Soal:** Dua perubahan mana yang membantu?

Jawaban:

- ✔ Pakai linggis lebih panjang dan dekatkan tumpuan ke batu besar.
- Pakai linggis yang lebih pendek dan jauhkan tumpuan dari batu besar itu. *(Itu memperpendek lengan kuasa.)*
- Tumpuan dipindah ke bawah tangan. *(Lengan kuasa menjadi hampir nol.)*

Alasan:

- ✔ Lengan kuasa yang panjang membuat gaya yang diperlukan lebih kecil.
- Linggis panjang membuat batu lebih ringan. *(Berat batu tetap.)*

**Petunjuk:** Bagaimana cara membuat jarak tangan ke tumpuan lebih jauh daripada jarak batu ke tumpuan?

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

### ip52 · MOTS [perlu diperiksa guru]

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

## Laboratorium: Kilat Cahaya (cahaya, listrik, bumi dan tata surya)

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

### y3 · MOTS [perlu diperiksa guru]

> Sebuah lampu tidak menyala. Baterainya baru dan lampunya baik, tetapi ada potongan plastik yang terselip di antara ujung kabel dan kutub baterai.

**Soal:** Apa penyebabnya?

Jawaban:

- ✔ Plastik tidak menghantarkan listrik.
- Baterainya terlalu baru. *(Baterai baru justru siap dipakai.)*
- Kabelnya terlalu pendek. *(Kabel pendek tetap bisa menghantarkan listrik.)*

Alasan:

- ✔ Rangkaian tidak tertutup karena ada bahan isolator.
- Plastik membuat arus berjalan terlalu cepat. *(Isolator menghalangi arus, bukan mempercepatnya.)*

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

> Sakelar lampu dimatikan.

**Soal:** Apa yang terjadi pada rangkaian?

Jawaban:

- ✔ Terbuka sehingga arus berhenti
- Tertutup sehingga arus mengalir *(Lampu akan menyala jika tertutup.)*
- Baterai hilang *(Sakelar tidak menghilangkan sumber.)*

Alasan:

- ✔ Jalan arus diputus.
- Sakelar menyimpan arus. *(Sakelar hanya menyambung atau memutus.)*

**Petunjuk:** Apa fungsi sakelar?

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
- Bulan, matahari, bumi; matahari menghalangi bulan. *(Bulan mengelilingi bumi, jadi bulan tidak pernah berada di balik matahari.)*

Alasan:

- ✔ Benda di tengah menghalangi cahaya ke benda berikutnya.
- Matahari padam sebentar. *(Matahari tidak padam saat gerhana.)*

**Petunjuk:** Siapa yang berada di tengah?

### ip64 · HOTS [perlu diperiksa guru]

> Rangkaian A berisi tiga lampu yang disusun seri. Rangkaian B berisi tiga lampu yang disusun paralel. Semua lampu dan baterainya sama.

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
- B jauh lebih dekat ke es sehingga sinar matahari tidak bisa memanaskannya. *(Es bukan penghalang sinar. Perhatikan arah datang sinarnya: tegak atau miring?)*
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

> Lampu baterai di kamar Rudi tidak menyala. Baterainya dipindahkan ke senter, dan senter itu menyala. Lampunya dipasang di rangkaian lain, dan lampu itu juga menyala.

**Soal:** Langkah pemeriksaan mana yang paling masuk akal berikutnya?

Jawaban:

- ✔ Periksa kabel dan sakelar, karena baterai dan lampunya terbukti baik.
- Ganti baterainya berulang kali sampai lampu menyala. *(Baterai terbukti berfungsi di senter.)*
- Ganti lampunya berkali-kali. *(Lampu terbukti menyala di rangkaian lain.)*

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

**Petunjuk:** Jika belahan utara condong ke matahari, ke mana arah condong belahan selatan?

### ip71 · MOTS [perlu diperiksa guru]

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

## Taman Kata: Cermin Makna (sinonim, antonim, kosakata dalam konteks)

### vs1 · MOTS [perlu diperiksa guru]

> Di pintu taman tertulis: "Air kolam ini jernih, sampai ikan di dasarnya tampak satu per satu."

**Soal:** Kata yang paling berlawanan arti dengan "jernih" di kalimat itu adalah …

Jawaban:

- ✔ keruh
- dingin *(Dingin menyatakan suhu, bukan mudah atau tidaknya air ditembus pandang.)*
- dangkal *(Dangkal menyatakan kedalaman. Air dangkal bisa jernih juga.)*

Alasan:

- ✔ Air yang keruh membuat ikan di dasar tidak terlihat.
- Kata keruh sering muncul di dekat kata air. *(Sering berdampingan belum berarti berlawanan arti.)*

**Petunjuk:** Apa yang membuat ikan tidak bisa dilihat?

### vk01 · HOTS [perlu diperiksa guru]

> Rani menangis, tetapi wajahnya berseri-seri. Namanya baru saja disebut sebagai juara.

**Soal:** Perasaan Rani yang paling tepat adalah …

Jawaban:

- ✔ terharu karena sangat senang
- sedih karena kalah dalam lomba *(Ia justru disebut sebagai juara, dan wajahnya berseri-seri.)*
- takut karena namanya dipanggil *(Wajah yang berseri-seri tidak menunjukkan takut.)*

Alasan:

- ✔ Wajah berseri dan kabar juara menunjukkan tangisnya tangis bahagia.
- Setiap orang yang menangis pasti sedang sedih. *(Orang juga bisa menangis karena terharu.)*

**Petunjuk:** Gabungkan dua hal: wajahnya dan kabar yang ia dengar.

### vk02 · MOTS [perlu diperiksa guru]

> Pak Budi dikenal hemat. Uang belanjanya selalu tersisa.

**Soal:** Antonim kata "hemat" adalah …

Jawaban:

- ✔ boros
- pelit *(Pelit masih soal enggan mengeluarkan uang, bukan lawan hemat.)*
- kaya raya *(Kaya menyatakan banyaknya harta, bukan cara memakainya.)*

Alasan:

- ✔ Orang boros menghabiskan uang, berlawanan dengan menyisakannya.
- Orang hemat pasti tidak punya uang. *(Justru uangnya tersisa.)*

**Petunjuk:** Apa yang dilakukan orang yang uangnya cepat habis?

### vk03 · MOTS [perlu diperiksa guru]

> Perpustakaan itu menyediakan buku bacaan untuk segala usia.

**Soal:** Arti kata "menyediakan" yang paling tepat adalah …

Jawaban:

- ✔ menyiapkan agar bisa dipakai
- menjual kepada siapa saja *(Perpustakaan meminjamkan, dan kalimat ini tidak menyebut jual beli.)*
- menulis sendiri *(Buku yang disediakan tidak harus ditulis oleh perpustakaan.)*

Alasan:

- ✔ Buku itu ada di sana supaya pengunjung dapat membacanya.
- Semua kata berawalan me- berarti menjual. *(Awalan me- tidak menentukan arti seperti itu.)*

**Petunjuk:** Apa yang bisa dilakukan pengunjung dengan buku itu?

### vk04 · HOTS [perlu diperiksa guru]

> Lomba ditunda karena hujan. Panitia akan mengadakannya minggu depan.

**Soal:** Kata "ditunda" tidak sama dengan "dibatalkan" karena …

Jawaban:

- ✔ lomba yang ditunda tetap akan diadakan
- lomba yang ditunda tidak akan pernah diadakan *(Itu arti dibatalkan. Teks menyebut minggu depan.)*
- penundaan hanya terjadi karena hujan *(Penundaan bisa disebabkan hal lain juga.)*

Alasan:

- ✔ Kalimat kedua menyebut waktu pengganti.
- Kata "ditunda" lebih pendek daripada "dibatalkan". *(Panjang kata tidak menentukan arti.)*

**Petunjuk:** Baca kalimat kedua. Apakah lombanya hilang?

### vk05 · MOTS [perlu diperiksa guru]

> Jalan menuju desa itu terjal sehingga sepeda harus dituntun.

**Soal:** Arti kata "terjal" adalah …

Jawaban:

- ✔ sangat curam
- sempit dan berkelok-kelok *(Sempit soal lebar jalan. Terjal soal kemiringannya.)*
- ramai oleh kendaraan *(Keramaian tidak ada hubungannya dengan kemiringan jalan.)*

Alasan:

- ✔ Sepeda sampai dituntun karena tanjakannya sangat miring.
- Terjal mirip bunyinya dengan "terjual". *(Bunyi yang mirip tidak memberi arti.)*

**Petunjuk:** Mengapa orang turun dari sepedanya?

### vk06 · HOTS [perlu diperiksa guru]

> Dulu Dimas pemalu. Sekarang ia berani memimpin doa di depan kelas.

**Soal:** Lawan kata "pemalu" yang paling sesuai dengan cerita ini adalah …

Jawaban:

- ✔ percaya diri
- pemarah *(Marah adalah emosi lain, bukan lawan dari malu.)*
- suka bercanda di kelas *(Orang pemalu pun bisa bercanda dengan teman dekat.)*

Alasan:

- ✔ Perubahan Dimas terlihat dari beraninya tampil di depan orang.
- Semua pemimpin doa suka marah. *(Tidak ada bukti soal marah.)*

**Petunjuk:** Sifat apa yang membuat ia berani tampil?

### vk07 · MOTS [perlu diperiksa guru]

> Ibu membeli sayur yang masih segar di pasar pagi.

**Soal:** Antonim "segar" untuk sayuran adalah …

Jawaban:

- ✔ layu
- mentah *(Mentah berarti belum dimasak. Sayur segar juga mentah.)*
- lesu *(Lesu dipakai untuk orang yang kurang bersemangat, bukan sayur.)*

Alasan:

- ✔ Sayur yang lama disimpan daunnya menjadi layu.
- Sayur segar selalu sudah dimasak. *(Sayur di pasar umumnya belum dimasak.)*

**Petunjuk:** Bagaimana rupa daun yang sudah lama dipetik?

### vk08 · HOTS [perlu diperiksa guru]

> "Kakek menanam pohon mangga." "Warga menanam rasa saling percaya."

**Soal:** Pada kalimat kedua, "menanam" berarti …

Jawaban:

- ✔ menumbuhkan sedikit demi sedikit
- mengubur benda di dalam tanah *(Rasa percaya bukan benda yang bisa dikubur.)*
- menjual kepada tetangga *(Rasa percaya tidak diperjualbelikan.)*

Alasan:

- ✔ Rasa percaya tumbuh perlahan seperti tanaman, walau tidak ditaruh di tanah.
- Kata "menanam" selalu berhubungan dengan tanah. *(Kalimat kedua memakai makna kiasan.)*

**Petunjuk:** Apa persamaan pohon dan rasa percaya?

### vk09 · MOTS [perlu diperiksa guru]

> Guru memberi apresiasi kepada murid yang mengembalikan dompet temuannya.

**Soal:** Arti "apresiasi" dalam kalimat itu adalah …

Jawaban:

- ✔ penghargaan
- hukuman ringan *(Mengembalikan dompet adalah perbuatan baik, bukan pelanggaran.)*
- pertanyaan *(Apresiasi bukan meminta keterangan.)*

Alasan:

- ✔ Perbuatan baik murid itu dihargai.
- Setiap yang diberi guru pasti berupa nilai rapor. *(Penghargaan bisa berupa pujian atau hal lain.)*

**Petunjuk:** Apa yang pantas diterima orang jujur?

### vk10 · HOTS [perlu diperiksa guru]

> Sinta berkata, "Soal ini mudah." Beni berkata, "Soal ini gampang." Dodi berkata, "Soal ini rumit."

**Soal:** Siapa yang pendapatnya berbeda arti dari dua yang lain?

Jawaban:

- ✔ Dodi
- Beni *("Gampang" searti dengan "mudah", jadi Beni sependapat dengan Sinta.)*
- Sinta *("Mudah" searti dengan "gampang" yang dipakai Beni.)*

Alasan:

- ✔ "Rumit" berarti sulit, sedangkan "mudah" dan "gampang" searti.
- Dodi bicara paling akhir. *(Urutan bicara tidak menentukan arti kata.)*

**Petunjuk:** Cari dua kata yang bisa saling menggantikan.

### vk11 · MOTS [perlu diperiksa guru]

> Suasana kelas hening ketika ujian berlangsung.

**Soal:** Sinonim "hening" adalah …

Jawaban:

- ✔ sunyi
- bening *(Bening dipakai untuk benda yang tembus pandang.)*
- tertib berbaris *(Tertib berarti teratur. Ruang yang tertib belum tentu tanpa suara.)*

Alasan:

- ✔ Keduanya berarti tidak ada suara.
- Keduanya sama-sama berakhiran -ing. *("Sunyi" tidak berakhiran -ing, dan akhiran bunyi bukan penentu arti.)*

**Petunjuk:** Apa yang kamu dengar saat ujian?

### vk12 · HOTS [perlu diperiksa guru]

> Pedagang itu jujur. Ia memberi tahu pembeli bahwa sebagian apelnya sudah memar.

**Soal:** Perbuatan yang merupakan lawan dari kejujuran itu adalah …

Jawaban:

- ✔ menyembunyikan apel memar di bawah apel bagus
- memberi tahu pembeli lalu menurunkan harga apel yang memar *(Pembeli tahu keadaan apelnya, jadi tidak ada yang ditipu.)*
- menolak menjual apel yang memar *(Tidak menjual juga tidak membohongi pembeli.)*

Alasan:

- ✔ Cacatnya sengaja dibuat tidak diketahui pembeli.
- Apel di bawah selalu lebih murah. *(Letak apel tidak menentukan harganya.)*

**Petunjuk:** Perbuatan mana yang membuat pembeli tertipu?

### vk13 · MOTS [perlu diperiksa guru]

> Banjir itu mengakibatkan sawah gagal panen.

**Soal:** Kata "mengakibatkan" dapat diganti dengan …

Jawaban:

- ✔ menyebabkan
- disebabkan *("Disebabkan" membalik arah: banjir jadi akibat, bukan penyebab.)*
- menghindarkan *(Itu berarti mencegah, berlawanan dengan isi kalimat.)*

Alasan:

- ✔ Banjir adalah penyebab dan gagal panen adalah akibatnya.
- Semua kata berawalan me- sama artinya. *(Awalan yang sama tidak membuat arti sama.)*

**Petunjuk:** Mana penyebab dan mana akibat?

### vk14 · HOTS [perlu diperiksa guru]

> Ayah berpesan, "Jangan berkecil hati. Nilaimu bisa naik kalau terus berlatih."

**Soal:** Ungkapan "berkecil hati" berarti …

Jawaban:

- ✔ merasa kecewa dan kurang bersemangat
- memiliki hati yang ukurannya kecil *(Ini ungkapan, bukan ukuran tubuh.)*
- merasa paling hebat *(Itu lebih dekat dengan besar kepala.)*

Alasan:

- ✔ Ayah menyemangati agar anaknya tidak menyerah.
- Ayah sedang membahas kesehatan jantung. *(Pesannya tentang nilai dan latihan.)*

**Petunjuk:** Perasaan apa yang muncul saat nilai jelek?

### vk15 · MOTS [perlu diperiksa guru]

> Toko itu tutup pada hari libur nasional.

**Soal:** Antonim "tutup" dalam kalimat itu adalah …

Jawaban:

- ✔ buka
- kunci *(Mengunci justru bagian dari menutup.)*
- istirahat *(Istirahat juga berarti berhenti sebentar, bukan lawan tutup.)*

Alasan:

- ✔ Toko yang buka melayani pembeli, kebalikan dari tutup.
- Kunci dipakai untuk menutup, jadi ia lawannya. *(Alat untuk menutup bukan lawan kata.)*

**Petunjuk:** Apa kata di papan pintu toko saat melayani?

### vk16 · MOTS [perlu diperiksa guru]

> Dua warga berdebat. Keduanya akhirnya mufakat untuk bergotong royong hari Minggu.

**Soal:** Arti "mufakat" adalah …

Jawaban:

- ✔ sepakat setelah berunding
- tetap berselisih pendapat *(Mereka akhirnya punya satu rencana bersama.)*
- dipaksa oleh satu pihak *(Kalimat itu menyebut keduanya, tidak ada paksaan.)*

Alasan:

- ✔ Perdebatan berakhir dengan rencana yang disetujui keduanya.
- Gotong royong hanya bisa dilakukan hari Minggu. *(Hari pelaksanaan tidak menjelaskan arti mufakat.)*

**Petunjuk:** Bagaimana akhir perdebatan itu?

### vk17 · HOTS [perlu diperiksa guru]

> Kancil itu lincah, sedangkan kura-kura sebaliknya. Karena itu, kura-kura berangkat jauh lebih pagi.

**Soal:** Kata yang paling tepat menggambarkan kura-kura adalah …

Jawaban:

- ✔ lamban
- gesit *(Gesit searti dengan lincah, padahal kura-kura sebaliknya.)*
- pemalas *(Berangkat lebih pagi justru menunjukkan ia rajin.)*

Alasan:

- ✔ Ia kebalikan dari lincah dan perlu waktu lebih lama di jalan.
- Siapa pun yang berangkat pagi pasti lincah. *(Ia berangkat pagi justru karena geraknya pelan.)*

**Petunjuk:** Apa arti "sebaliknya", dan mengapa ia berangkat pagi?

### vk18 · MOTS [perlu diperiksa guru]

> Iklan berkata: "Harga miring! Semua sepatu dijual murah."

**Soal:** Ungkapan "harga miring" berarti …

Jawaban:

- ✔ harga lebih rendah daripada biasanya
- label harga yang dipasang tidak lurus *(Itu arti harfiah. Iklan memakai kiasan.)*
- harga yang berubah setiap jam *(Teks tidak menyebut harga yang berubah-ubah.)*

Alasan:

- ✔ Kalimat kedua menjelaskannya dengan kata "murah".
- Semua iklan memakai kata miring. *(Tidak semua iklan memakai ungkapan ini.)*

**Petunjuk:** Lihat kalimat kedua iklan itu.

### vk19 · MOTS [perlu diperiksa guru]

> Lani gemar membaca cerita rakyat sebelum tidur.

**Soal:** Sinonim "gemar" adalah …

Jawaban:

- ✔ suka
- hafal *(Orang bisa suka membaca tanpa menghafalnya.)*
- terpaksa *(Terpaksa berarti melakukan sesuatu karena harus, bukan karena senang.)*

Alasan:

- ✔ Keduanya menyatakan rasa senang melakukan sesuatu.
- Keduanya berarti pandai. *(Suka belum tentu pandai.)*

**Petunjuk:** Perasaan Lani terhadap cerita rakyat bagaimana?

### vk20 · MOTS [perlu diperiksa guru]

> "Obat itu manjur. Demam adik turun setelah meminumnya sesuai petunjuk dokter."

**Soal:** Kata "manjur" paling dekat artinya dengan …

Jawaban:

- ✔ ampuh
- mahal *(Teks tidak membicarakan harga.)*
- pahit di lidah *(Rasa obat tidak disebut dan tidak menunjukkan khasiatnya.)*

Alasan:

- ✔ Kalimat kedua menunjukkan obat itu berhasil bekerja.
- Obat yang baik pasti rasanya pahit. *(Rasa tidak menentukan khasiat.)*

**Petunjuk:** Apa yang terjadi pada demam adik?

### vk21 · MOTS [perlu diperiksa guru]

> Jumlah pengunjung taman bertambah pada hari Minggu.

**Soal:** Antonim "bertambah" adalah …

Jawaban:

- ✔ berkurang
- berkumpul *(Berkumpul berarti datang ke satu tempat, bukan soal turun jumlah.)*
- berlipat ganda *(Itu justru bertambah dengan banyak.)*

Alasan:

- ✔ Berkurang berarti jumlahnya menjadi lebih sedikit.
- Berlipat ganda berarti jumlahnya tetap. *(Berlipat ganda berarti menjadi jauh lebih banyak.)*

**Petunjuk:** Apa yang terjadi jika banyak orang pulang?

### vk22 · MOTS [perlu diperiksa guru]

> Nenek menyimpan surat itu dengan cermat, dibungkus plastik agar tidak rusak.

**Soal:** Dalam kalimat ini, "cermat" berarti …

Jawaban:

- ✔ teliti dan hati-hati
- cepat dan terburu-buru *(Membungkus agar tidak rusak dilakukan dengan hati-hati.)*
- diam-diam supaya tidak ketahuan *(Tidak ada petunjuk bahwa suratnya dirahasiakan.)*

Alasan:

- ✔ Nenek memikirkan cara agar surat tidak rusak.
- Plastik selalu dipakai untuk menyembunyikan barang. *(Tujuannya disebut: agar tidak rusak.)*

**Petunjuk:** Mengapa nenek memakai plastik?

### vk23 · HOTS [perlu diperiksa guru]

> "Istana itu megah. Sebaliknya, pondok penjaga di sampingnya …, tetapi selalu rapi."

**Soal:** Kata yang paling tepat untuk mengisi titik-titik adalah …

Jawaban:

- ✔ sederhana
- mewah *(Mewah searti dengan megah, padahal kalimatnya meminta kebalikan.)*
- berantakan *(Kalimat itu menyebut pondoknya selalu rapi.)*

Alasan:

- ✔ Sifatnya harus berlawanan dengan megah dan tetap cocok dengan "rapi".
- Pondok selalu berada di samping istana. *(Letak tidak menentukan sifat yang diminta.)*

**Petunjuk:** Ada dua petunjuk: kata "sebaliknya" dan kata "rapi".

### vk24 · MOTS [perlu diperiksa guru]

> Saat rapat, Tono hanya diam seribu bahasa ketika ditanya siapa yang memecahkan vas.

**Soal:** Ungkapan "diam seribu bahasa" berarti Tono …

Jawaban:

- ✔ sama sekali tidak menjawab
- menjawab memakai banyak bahasa daerah *(Angka seribu di sini hanya penegas.)*
- mengaku dengan suara pelan *(Mengaku berarti bicara, padahal ia diam.)*

Alasan:

- ✔ Ungkapan itu menegaskan bahwa tidak ada kata yang keluar.
- Tono pasti pelakunya. *(Diam belum membuktikan siapa yang memecahkan vas.)*

**Petunjuk:** Berapa kata yang Tono ucapkan?

## Taman Kata: Rantai Analogi (analogi, golongan kata, urutan)

### vs2 · MOTS [perlu diperiksa guru]

> Di jembatan taman tertulis: "Burung : sarang = kuda : …"

**Soal:** Kata yang melengkapi hubungan itu adalah …

Jawaban:

- ✔ kandang
- rumput yang dimakan kuda *(Rumput adalah makanan, bukan tempat tinggal.)*
- pelana *(Pelana dipasang di punggung kuda, bukan rumahnya.)*

Alasan:

- ✔ Pasangan pertama adalah hewan dan tempat tinggalnya.
- Kuda dan rumput sering terlihat bersama. *(Hubungannya harus sama dengan pasangan pertama.)*

**Petunjuk:** Apa hubungan burung dengan sarang?

### vk25 · HOTS [perlu diperiksa guru]

> "Nelayan : jaring" sama polanya dengan pasangan yang mana?

**Soal:** Pilih pasangan yang hubungannya sama.

Jawaban:

- ✔ petani : cangkul
- petani : sawah *(Sawah adalah tempat bekerja, sedangkan jaring adalah alat.)*
- petani : padi *(Padi adalah hasil, sedangkan jaring adalah alat.)*

Alasan:

- ✔ Kedua pasangan berisi pekerja dan alat yang dipakainya.
- Kedua pasangan sama-sama berhubungan dengan air. *(Yang dicocokkan adalah jenis hubungannya.)*

**Petunjuk:** Apa hubungan nelayan dengan jaring? Periksa tiap pilihan.

### vk26 · MOTS [perlu diperiksa guru]

> Apel, jeruk, wortel, mangga.

**Soal:** Kata yang tidak segolongan adalah …

Jawaban:

- ✔ wortel
- jeruk *(Jeruk adalah buah, sama seperti apel dan mangga.)*
- mangga *(Mangga juga buah.)*

Alasan:

- ✔ Tiga kata lain adalah buah, sedangkan wortel adalah sayur umbi.
- Wortel satu-satunya yang berwarna jingga. *(Jeruk juga sering jingga.)*

**Petunjuk:** Mana yang biasanya dimasak sebagai sayur?

### vk27 · MOTS [perlu diperiksa guru]

> Pisau : memotong = sapu : …

**Soal:** Kata yang tepat adalah …

Jawaban:

- ✔ menyapu
- lantai *(Lantai adalah yang dibersihkan, bukan kegunaan.)*
- ijuk *(Ijuk adalah bahan sapu.)*

Alasan:

- ✔ Pasangan pertama adalah alat dan kegunaannya.
- Sapu dibuat dari ijuk. *(Bahan bukan kegunaan.)*

**Petunjuk:** Untuk apa pisau dipakai?

### vk28 · HOTS [perlu diperiksa guru]

> Semua ikan memiliki insang. Paus tidak memiliki insang dan bernapas dengan paru-paru.

**Soal:** Kesimpulan yang sejalan dengan kedua kalimat itu adalah …

Jawaban:

- ✔ Paus bukan ikan.
- Paus adalah ikan yang malas. *(Menurut kalimat pertama, semua ikan memiliki insang. Paus tidak.)*
- Semua hewan di air adalah ikan. *(Paus justru contoh hewan air yang bukan ikan.)*

Alasan:

- ✔ Paus tidak memiliki ciri yang dimiliki semua ikan dalam pernyataan itu.
- Paus hidup di air, sama seperti ikan. *(Tempat hidup sama belum berarti golongannya sama.)*

**Petunjuk:** Apakah paus memenuhi ciri di kalimat pertama?

### vk29 · HOTS [perlu diperiksa guru]

> 2, 4, 8, 14, 22, …

**Soal:** Bilangan berikutnya adalah …

Jawaban:

- ✔ 32
- 30 *(Selisih terakhir 8, jadi selisih berikutnya bukan 8 lagi.)*
- 44 *(Polanya tidak selalu dikali dua: 8 ke 14 bukan. Periksa selisihnya.)*

Alasan:

- ✔ Selisihnya 2, 4, 6, 8, lalu 10.
- Setiap bilangan dua kali bilangan sebelumnya. *(14 bukan dua kali 8.)*

**Petunjuk:** Hitung selisih dua bilangan yang berurutan.

### vk30 · HOTS [perlu diperiksa guru]

> Andi lebih tinggi daripada Bayu. Citra lebih tinggi daripada Andi.

**Soal:** Urutan dari yang paling tinggi adalah …

Jawaban:

- ✔ Citra, Andi, Bayu
- Andi, Citra, Bayu *(Citra lebih tinggi daripada Andi, jadi Citra di depan Andi.)*
- Bayu, Andi, Citra *(Itu urutan dari yang paling pendek.)*

Alasan:

- ✔ Citra di atas Andi, dan Andi di atas Bayu.
- Nama yang disebut pertama pasti paling tinggi. *(Andi disebut pertama tetapi bukan yang tertinggi.)*

**Petunjuk:** Bandingkan dua orang setiap kali, mulai dari Citra.

### vk31 · MOTS [perlu diperiksa guru]

> Kursi, meja, lemari, perabot.

**Soal:** Kata yang menjadi nama golongan bagi yang lain adalah …

Jawaban:

- ✔ perabot
- lemari *(Lemari hanya salah satu jenisnya.)*
- meja *(Meja juga salah satu anggota golongan.)*

Alasan:

- ✔ Kursi, meja, dan lemari semuanya termasuk perabot.
- Lemari paling besar, jadi ia golongannya. *(Ukuran tidak membuat sesuatu menjadi nama golongan.)*

**Petunjuk:** Mana yang bisa dipakai menyebut ketiganya?

### vk32 · HOTS [perlu diperiksa guru]

> Jika hari hujan, halaman basah. Pagi ini halaman tidak basah.

**Soal:** Kesimpulan yang pasti benar adalah …

Jawaban:

- ✔ Pagi ini tidak hujan di halaman itu.
- Pagi ini hujan sangat deras. *(Kalau hujan, halaman akan basah. Nyatanya tidak.)*
- Halaman itu tidak pernah basah. *(Teks hanya membicarakan pagi ini.)*

Alasan:

- ✔ Hujan pasti membasahi halaman, padahal halaman kering.
- Halaman hanya bisa basah karena hujan. *(Halaman bisa juga basah karena disiram. Teks tidak mengatakan hanya hujan penyebabnya.)*

**Petunjuk:** Apa yang terjadi seandainya pagi ini hujan?

### vk33 · MOTS [perlu diperiksa guru]

> Panas : dingin = tinggi : …

**Soal:** Kata yang tepat adalah …

Jawaban:

- ✔ rendah
- besar *(Besar bukan lawan tinggi.)*
- menjulang *(Menjulang searti dengan tinggi.)*

Alasan:

- ✔ Pasangan pertama adalah dua kata yang berlawanan.
- Menjulang juga menggambarkan tinggi, jadi paling cocok. *(Yang diminta hubungan berlawanan.)*

**Petunjuk:** Apa hubungan panas dan dingin?

### vk34 · MOTS [perlu diperiksa guru]

> Telur, ulat, kepompong, …

**Soal:** Tahap berikutnya adalah …

Jawaban:

- ✔ kupu-kupu
- telur lagi tanpa ada hewan dewasa *(Telur dihasilkan oleh hewan dewasa, jadi dewasa muncul dulu.)*
- lebah *(Lebah bukan tahap hidup dari ulat ini.)*

Alasan:

- ✔ Urutannya adalah daur hidup, dan dari kepompong keluar hewan dewasa.
- Kata berikutnya harus diawali huruf k. *(Huruf awal bukan pola daur hidup.)*

**Petunjuk:** Apa yang keluar dari kepompong?

### vk35 · HOTS [perlu diperiksa guru]

> Semua siswa kelas 6 ikut kerja bakti. Lina tidak ikut kerja bakti.

**Soal:** Yang dapat disimpulkan adalah …

Jawaban:

- ✔ Lina bukan siswa kelas 6.
- Lina siswa kelas 6 yang sakit. *(Itu bertentangan dengan kalimat pertama: semua siswa kelas 6 ikut.)*
- Semua yang ikut kerja bakti siswa kelas 6. *(Guru atau warga pun bisa ikut.)*

Alasan:

- ✔ Seandainya Lina kelas 6, ia pasti ikut.
- Lina tidak suka kerja bakti. *(Perasaan Lina tidak disebut.)*

**Petunjuk:** Bagaimana jika Lina murid kelas 6?

### vk36 · MOTS [perlu diperiksa guru]

> Roda : sepeda = sayap : …

**Soal:** Kata yang tepat adalah …

Jawaban:

- ✔ pesawat
- terbang *(Terbang adalah kegiatan, bukan benda yang memiliki sayap.)*
- bulu *(Bulu adalah bagian dari sayap burung.)*

Alasan:

- ✔ Pasangan pertama adalah bagian dan benda yang memilikinya.
- Sayap dipakai untuk terbang. *(Itu hubungan alat dan kegunaan, berbeda dengan pasangan pertama.)*

**Petunjuk:** Roda itu bagian dari apa?

### vk37 · HOTS [perlu diperiksa guru]

> Di rak, buku cerita ada di kiri kamus. Atlas ada di kiri buku cerita.

**Soal:** Benda yang berada paling kanan adalah …

Jawaban:

- ✔ kamus
- atlas *(Atlas ada di kiri buku cerita, jadi ia paling kiri.)*
- buku cerita *(Masih ada kamus di kanannya.)*

Alasan:

- ✔ Urutan dari kiri: atlas, buku cerita, lalu kamus.
- Benda yang disebut terakhir pasti paling kanan. *(Atlas disebut terakhir tetapi ada di paling kiri.)*

**Petunjuk:** Gambarlah tiga kotak dan susun.

### vk38 · MOTS [perlu diperiksa guru]

> Harimau, singa, macan tutul, kambing.

**Soal:** Yang berbeda golongan adalah …

Jawaban:

- ✔ kambing
- singa *(Singa pemakan daging, sama seperti harimau.)*
- macan tutul *(Macan tutul juga pemakan daging.)*

Alasan:

- ✔ Kambing pemakan tumbuhan, yang lain pemakan daging.
- Kambing tidak memiliki kaki empat. *(Kambing berkaki empat, sama seperti yang lain.)*

**Petunjuk:** Lihat makanannya.

### vk39 · HOTS [perlu diperiksa guru]

> Lapar : makan = haus : minum = lelah : …

**Soal:** Kata yang tepat adalah …

Jawaban:

- ✔ istirahat
- bekerja *(Bekerja justru menambah lelah.)*
- mengantuk *(Mengantuk adalah keadaan, bukan tindakan untuk mengatasi lelah.)*

Alasan:

- ✔ Pola itu adalah keadaan tubuh dan tindakan untuk mengatasinya.
- Mengantuk sering datang bersama lelah. *(Yang dicari adalah tindakan penyelesaian.)*

**Petunjuk:** Apa yang dilakukan orang lapar?

### vk40 · MOTS [perlu diperiksa guru]

> Senin, Rabu, Jumat, …

**Soal:** Hari berikutnya menurut pola itu adalah …

Jawaban:

- ✔ Minggu
- Sabtu *(Sabtu tepat sesudah Jumat, tidak ada hari yang dilompati.)*
- Selasa *(Dari Jumat ke Selasa ada tiga hari yang dilompati, bukan satu.)*

Alasan:

- ✔ Polanya melompati satu hari setiap kali.
- Polanya menyebut hari sekolah saja. *(Pola ini dibentuk oleh lompatan hari.)*

**Petunjuk:** Hari apa yang dilompati antara Senin dan Rabu?

### vk41 · HOTS [perlu diperiksa guru]

> Sebagian anggota klub catur juga anggota klub baca. Semua anggota klub baca punya kartu perpustakaan.

**Soal:** Pernyataan yang pasti benar adalah …

Jawaban:

- ✔ Sebagian anggota klub catur punya kartu perpustakaan.
- Semua anggota klub catur punya kartu perpustakaan. *(Hanya sebagian yang juga anggota klub baca.)*
- Semua pemilik kartu adalah anggota klub baca. *(Orang di luar klub baca pun bisa punya kartu.)*

Alasan:

- ✔ Anggota catur yang ikut klub baca pasti punya kartu.
- Pemain catur pasti gemar membaca. *(Hanya sebagian, dan kegemaran tidak disebut.)*

**Petunjuk:** Siapa yang ikut kedua klub?

### vk42 · MOTS [perlu diperiksa guru]

> Benih : tanaman = anak ayam : …

**Soal:** Kata yang tepat adalah …

Jawaban:

- ✔ ayam
- kandang *(Kandang adalah tempat tinggal.)*
- telur *(Telur mendahului anak ayam, sedangkan polanya menuju bentuk dewasa.)*

Alasan:

- ✔ Pasangan pertama adalah bentuk muda dan bentuk setelah tumbuh.
- Telur menetas menjadi anak ayam. *(Urutannya terbalik dari yang diminta.)*

**Petunjuk:** Benih tumbuh menjadi apa?

### vk43 · HOTS [perlu diperiksa guru]

> Empat teman antre: Edo tepat di belakang Fani. Gita paling depan. Hadi paling belakang.

**Soal:** Orang yang berada di urutan kedua adalah …

Jawaban:

- ✔ Fani
- Edo *(Edo di belakang Fani, jadi ia urutan ketiga.)*
- Hadi *(Hadi paling belakang, urutan keempat.)*

Alasan:

- ✔ Urutan dua dan tiga tersisa untuk Fani lalu Edo.
- Nama yang disebut pertama berada di urutan kedua. *(Edo disebut pertama tetapi urutannya ketiga.)*

**Petunjuk:** Isi dulu posisi depan dan belakang.

### vk44 · MOTS [perlu diperiksa guru]

> Kata-kata ini akan diurutkan seperti di kamus: pagi, padi, pahat.

**Soal:** Urutan yang benar adalah …

Jawaban:

- ✔ padi, pagi, pahat
- pagi, padi, pahat *(Huruf ketiga d lebih dulu daripada g.)*
- pahat, padi, pagi *(Huruf h berada setelah d dan g.)*

Alasan:

- ✔ Dua huruf awal sama, jadi huruf ketiga yang dibandingkan.
- Kata terpendek selalu di depan. *(Kamus mengurutkan menurut abjad.)*

**Petunjuk:** Bandingkan huruf ketiganya.

### vk45 · HOTS [perlu diperiksa guru]

> Kode rahasia: KATA ditulis LBUB.

**Soal:** Dengan aturan yang sama, BUKU ditulis …

Jawaban:

- ✔ CVLV
- ATJT *(Itu mundur satu huruf, padahal K menjadi L berarti maju.)*
- CULU *(Hanya huruf pertama dan ketiga yang diubah, padahal semua huruf berubah.)*

Alasan:

- ✔ Setiap huruf diganti huruf sesudahnya dalam abjad.
- Hanya huruf vokal yang diganti. *(K dan T juga berubah.)*

**Petunjuk:** Huruf apa sesudah K?

### vk46 · HOTS [perlu diperiksa guru]

> Lima anak duduk sebaris. Oki di tengah. Putu di ujung kiri. Qori tepat di kanan Oki. Rara tidak di ujung kanan. Satu anak lagi bernama Sari.

**Soal:** Siapa yang duduk di ujung kanan?

Jawaban:

- ✔ Sari
- Qori *(Qori tepat di kanan Oki, yaitu kursi keempat, bukan kelima.)*
- Rara *(Teks menyebut Rara tidak di ujung kanan.)*

Alasan:

- ✔ Kursi lain sudah terisi atau tertutup bagi Rara, tersisa Sari untuk kursi kelima.
- Nama yang disebut terakhir pasti duduk paling kanan. *(Posisi ditentukan oleh petunjuk, bukan urutan penyebutan.)*

**Petunjuk:** Gambar lima kursi dan isi yang sudah pasti.

### vk47 · HOTS [perlu diperiksa guru]

> "Setiap benda logam ditarik magnet," kata Riko. Lalu ia menemukan sendok aluminium yang tidak ditarik magnet.

**Soal:** Temuan itu menunjukkan bahwa …

Jawaban:

- ✔ pernyataan Riko terlalu luas
- magnetnya pasti rusak *(Aluminium memang tidak ditarik magnet.)*
- sendok itu bukan logam *(Aluminium adalah logam.)*

Alasan:

- ✔ Satu contoh yang bertentangan sudah cukup untuk membantah kata "setiap".
- Satu contoh tidak pernah berarti apa-apa. *(Untuk pernyataan "setiap", satu pengecualian sangat berarti.)*

**Petunjuk:** Apa arti kata "setiap"?

### vk48 · MOTS [perlu diperiksa guru]

> Merah, kuning, hijau, cerah.

**Soal:** Kata yang bukan nama warna adalah …

Jawaban:

- ✔ cerah
- kuning *(Kuning adalah nama warna.)*
- hijau *(Hijau adalah nama warna.)*

Alasan:

- ✔ Cerah menggambarkan terang, bukan menamai warna tertentu.
- Cerah adalah warna paling muda. *(Cerah bisa dipakai untuk warna apa pun.)*

**Petunjuk:** Bisakah kamu mengecat dengan "cerah"?

## Taman Kata: Word Spark (kosakata Bahasa Inggris)

### vk49 · HOTS [perlu diperiksa guru]

> Nina wants to borrow a storybook. She does not want to buy it.

**Soal:** Ke mana Nina sebaiknya pergi?

Jawaban:

- ✔ to the library
- to the bookstore *(Di bookstore buku dibeli, padahal Nina tidak mau membeli.)*
- to the bakery *(Bakery menjual roti.)*

Alasan:

- ✔ Borrow berarti meminjam, dan buku dipinjam di library.
- Storybook hanya ada di toko. *(Perpustakaan juga punya buku cerita.)*

**Petunjuk:** Apa bedanya borrow dan buy?

### vk50 · HOTS [perlu diperiksa guru]

> Mother is in the kitchen. She is holding a knife and some carrots.

**Soal:** Kegiatan yang paling mungkin ia lakukan adalah …

Jawaban:

- ✔ preparing food
- washing the car *(Mobil tidak dicuci di dapur dengan pisau.)*
- taking a nap *(Orang yang tidur siang tidak memegang pisau.)*

Alasan:

- ✔ Dapur, pisau, dan wortel menunjukkan ia menyiapkan makanan.
- Knife berarti bantal, jadi ia akan tidur. *(Knife berarti pisau.)*

**Petunjuk:** Gabungkan tempat dan benda yang dipegang.

### vk51 · HOTS [perlu diperiksa guru]

> It is raining. Please take your ______.

**Soal:** Kata yang paling tepat untuk mengisi titik-titik adalah …

Jawaban:

- ✔ umbrella
- sunglasses *(Kacamata hitam dipakai saat terik, bukan hujan.)*
- swimming trunks *(Celana renang tidak melindungi dari hujan.)*

Alasan:

- ✔ Saat raining, orang memerlukan pelindung dari air hujan.
- Semua benda yang bisa dibawa cocok. *(Harus cocok dengan keadaan hujan.)*

**Petunjuk:** Apa arti raining?

### vk52 · HOTS [perlu diperiksa guru]

> You use us to hear. You have two of us. What are we?

**Soal:** Jawaban teka-teki itu adalah …

Jawaban:

- ✔ ears
- eyes *(Jumlahnya dua, tetapi dipakai untuk melihat.)*
- nose *(Hidung hanya satu dan dipakai untuk mencium.)*

Alasan:

- ✔ Hanya telinga yang berjumlah dua dan dipakai untuk mendengar.
- Semua bagian tubuh yang berjumlah dua bisa jadi jawaban. *(Harus juga cocok dengan kegunaannya.)*

**Petunjuk:** Ada dua syarat. Apa saja?

### vk53 · MOTS [perlu diperiksa guru]

> The opposite of "big" is ______.

**Soal:** Lengkapi kalimat itu.

Jawaban:

- ✔ small
- tall *(Tall berarti tinggi.)*
- enormous *(Enormous berarti sangat besar, searti dengan big.)*

Alasan:

- ✔ Small berarti kecil, lawan dari big.
- Tall adalah lawan big karena sama-sama ukuran. *(Sama-sama ukuran belum berarti berlawanan.)*

**Petunjuk:** Big artinya besar. Apa lawannya?

### vk54 · HOTS [perlu diperiksa guru]

> She is a ______. She helps sick people in a hospital.

**Soal:** Kata yang tepat adalah …

Jawaban:

- ✔ nurse
- farmer *(Farmer bekerja di ladang.)*
- firefighter *(Firefighter memadamkan kebakaran.)*

Alasan:

- ✔ Petunjuknya adalah sick people dan hospital.
- Kata she selalu berarti perawat. *(She hanya berarti dia (perempuan).)*

**Petunjuk:** Siapa yang merawat orang sakit?

### vk55 · HOTS [perlu diperiksa guru]

> Yesterday was Wednesday. The test is tomorrow.

**Soal:** Pada hari apa ulangan itu?

Jawaban:

- ✔ Friday
- Thursday *(Thursday adalah hari ini, padahal ulangannya besok.)*
- Tuesday *(Tuesday adalah sehari sebelum Wednesday, sudah lewat.)*

Alasan:

- ✔ Kemarin Rabu, jadi hari ini Kamis dan besok Jumat.
- Tomorrow berarti kemarin. *(Kemarin adalah yesterday.)*

**Petunjuk:** Cari dulu hari ini hari apa.

### vk56 · MOTS [perlu diperiksa guru]

> The soup is very hot. Blow on it before you eat it.

**Soal:** Kata "blow" berarti …

Jawaban:

- ✔ meniup
- membuang ke tempat sampah *(Sup itu masih akan dimakan.)*
- memasak ulang *(Sup sudah panas, tidak perlu dipanaskan lagi.)*

Alasan:

- ✔ Sup panas didinginkan dengan ditiup sebelum dimakan.
- Blow berarti biru. *(Biru adalah blue.)*

**Petunjuk:** Apa yang kamu lakukan pada sup panas?

### vk57 · MOTS [perlu diperiksa guru]

> We have breakfast at six o'clock in the morning.

**Soal:** "Breakfast" artinya …

Jawaban:

- ✔ sarapan
- makan malam *(Makan malam adalah dinner.)*
- waktu istirahat sekolah *(Istirahat adalah break time.)*

Alasan:

- ✔ Breakfast adalah makan pertama di pagi hari.
- Break berarti patah, jadi artinya makanan patah. *(Arti kata gabungan tidak dibaca seperti itu.)*

**Petunjuk:** Apa nama kegiatan makan pada pukul enam pagi?

### vk58 · MOTS [perlu diperiksa guru]

> There are seven colors in a rainbow.

**Soal:** "Rainbow" artinya …

Jawaban:

- ✔ pelangi
- hujan deras *(Hujan deras adalah heavy rain.)*
- awan mendung *(Awan adalah cloud.)*

Alasan:

- ✔ Pelangi dikenal memiliki tujuh warna.
- Rain berarti hujan, jadi rainbow juga hujan. *(Rainbow adalah kata tersendiri.)*

**Petunjuk:** Apa yang punya tujuh warna di langit?

### vk59 · HOTS [perlu diperiksa guru]

> Dina is thirsty. She opens the fridge.

**Soal:** Benda yang paling mungkin ia ambil adalah …

Jawaban:

- ✔ a bottle of water
- a pair of shoes *(Sepatu tidak menghilangkan haus.)*
- a pencil case *(Kotak pensil tidak bisa diminum.)*

Alasan:

- ✔ Thirsty berarti haus, jadi ia mencari minuman.
- Thirsty berarti lapar. *(Lapar adalah hungry.)*

**Petunjuk:** Apa arti thirsty?

### vk60 · MOTS [perlu diperiksa guru]

> My father's sister is my ______.

**Soal:** Lengkapi kalimat itu.

Jawaban:

- ✔ aunt
- uncle *(Uncle adalah paman, laki-laki.)*
- grandmother *(Grandmother adalah nenek.)*

Alasan:

- ✔ Saudara perempuan ayah disebut bibi, yaitu aunt.
- Semua keluarga ayah disebut uncle. *(Uncle hanya untuk paman.)*

**Petunjuk:** Sister berarti saudara perempuan.

### vk61 · HOTS [perlu diperiksa guru]

> The box is very heavy. I cannot ______ it alone.

**Soal:** Kata yang tepat adalah …

Jawaban:

- ✔ lift
- read *(Read berarti membaca.)*
- drink *(Drink berarti minum.)*

Alasan:

- ✔ Benda yang berat sulit diangkat sendirian.
- Heavy berarti menarik untuk dibaca. *(Heavy berarti berat.)*

**Petunjuk:** Apa yang sulit dilakukan pada benda berat?

### vk62 · MOTS [perlu diperiksa guru]

> An elephant has a long trunk.

**Soal:** "Trunk" pada kalimat itu berarti …

Jawaban:

- ✔ belalai
- ekor *(Ekor adalah tail.)*
- gading *(Gading adalah tusk.)*

Alasan:

- ✔ Bagian panjang yang khas pada gajah adalah belalainya.
- Trunk berarti gajah. *(Gajah adalah elephant.)*

**Petunjuk:** Bagian apa yang panjang di wajah gajah?

### vk63 · MOTS [perlu diperiksa guru]

> The shop is closed, so we go home.

**Soal:** Kata "closed" berarti …

Jawaban:

- ✔ tutup
- dekat *(Dekat adalah close tanpa d, dan dibaca berbeda.)*
- murah *(Murah adalah cheap.)*

Alasan:

- ✔ Karena tidak bisa berbelanja, mereka pulang.
- Closed berarti pakaian. *(Pakaian adalah clothes.)*

**Petunjuk:** Mengapa mereka pulang?

### vk64 · MOTS [perlu diperiksa guru]

> I use a ruler to draw a straight line.

**Soal:** "Ruler" pada kalimat itu berarti …

Jawaban:

- ✔ penggaris
- penghapus *(Penghapus adalah eraser.)*
- raja yang berkuasa *(Ruler bisa berarti penguasa, tetapi tidak untuk membuat garis.)*

Alasan:

- ✔ Garis lurus dibuat dengan bantuan penggaris.
- Ruler selalu berarti penguasa. *(Arti kata bergantung pada kalimatnya.)*

**Petunjuk:** Alat apa untuk membuat garis lurus?

### vk65 · HOTS [perlu diperiksa guru]

> Budi wakes up late. He is in a ______ to catch the bus.

**Soal:** Kata yang tepat adalah …

Jawaban:

- ✔ hurry
- holiday *(Orang yang libur tidak perlu mengejar bus.)*
- garden *(Garden berarti kebun, tidak cocok dengan pola kalimat.)*

Alasan:

- ✔ Bangun kesiangan membuat orang terburu-buru.
- In a hurry berarti sedang tidur. *(In a hurry berarti tergesa-gesa.)*

**Petunjuk:** Bagaimana sikap orang yang kesiangan?

### vk66 · MOTS [perlu diperiksa guru]

> The cat is under the table.

**Soal:** "Under" artinya …

Jawaban:

- ✔ di bawah
- di atas *(Di atas adalah on.)*
- di sebelah *(Di sebelah adalah next to.)*

Alasan:

- ✔ Under menunjukkan posisi lebih rendah dari meja.
- Under berarti di dalam. *(Di dalam adalah in.)*

**Petunjuk:** Jika kucing bersembunyi di dekat meja, di bagian mana biasanya ia berada?

### vk67 · MOTS [perlu diperiksa guru]

> A butterfly has beautiful wings.

**Soal:** "Wings" artinya …

Jawaban:

- ✔ sayap
- warna-warni *(Warna-warni adalah colorful.)*
- kaki *(Kaki serangga adalah legs.)*

Alasan:

- ✔ Kupu-kupu memiliki sayap yang indah.
- Wings berarti angin. *(Angin adalah wind.)*

**Petunjuk:** Bagian apa yang dipakai kupu-kupu untuk terbang?

### vk68 · HOTS [perlu diperiksa guru]

> Sari always helps her friends. She is very ______.

**Soal:** Kata yang paling tepat adalah …

Jawaban:

- ✔ kind
- lazy *(Lazy berarti malas, bertentangan dengan suka menolong.)*
- noisy *(Noisy berarti berisik, tidak berhubungan dengan menolong.)*

Alasan:

- ✔ Suka menolong menunjukkan sifat baik hati.
- Semua kata sifat cocok sesudah very. *(Harus cocok dengan kalimat pertama.)*

**Petunjuk:** Sifat apa yang dimiliki penolong?

### vk69 · HOTS [perlu diperiksa guru]

> Rio drinks milk twice a day.

**Soal:** Berapa gelas susu yang ia minum dalam tiga hari, jika sekali minum satu gelas?

Jawaban:

- ✔ six
- five *(Hitung lagi: dua gelas setiap hari selama tiga hari.)*
- three *(Itu kalau ia minum sekali sehari.)*

Alasan:

- ✔ Twice a day berarti dua kali sehari, lalu dikali tiga hari.
- Twice berarti tiga kali. *(Twice berarti dua kali.)*

**Petunjuk:** Berapa kali sehari ia minum?

### vk70 · HOTS [perlu diperiksa guru]

> The road is slippery after the rain. Walk ______.

**Soal:** Kata yang tepat adalah …

Jawaban:

- ✔ carefully
- quickly *(Berjalan cepat di jalan licin berbahaya.)*
- sleepily *(Berjalan sambil mengantuk menambah risiko jatuh.)*

Alasan:

- ✔ Slippery berarti licin, jadi perlu hati-hati.
- Slippery berarti kering. *(Sesudah hujan jalan menjadi licin.)*

**Petunjuk:** Apa arti slippery?

### vk71 · MOTS [perlu diperiksa guru]

> We plant rice in the field.

**Soal:** "Field" artinya …

Jawaban:

- ✔ ladang atau sawah
- halaman buku *(Halaman buku adalah page.)*
- gudang *(Gudang adalah warehouse.)*

Alasan:

- ✔ Padi ditanam di lahan terbuka.
- Field berarti perasaan. *(Perasaan adalah feeling.)*

**Petunjuk:** Di mana petani menanam padi?

### vk72 · HOTS [perlu diperiksa guru]

> Tom does not like sweet food. He says no to the ______.

**Soal:** Makanan yang paling mungkin ia tolak adalah …

Jawaban:

- ✔ cake
- salted fish *(Ikan asin rasanya asin, bukan manis.)*
- fried tofu *(Tahu goreng umumnya gurih.)*

Alasan:

- ✔ Sweet berarti manis, dan kue rasanya manis.
- Sweet berarti asin. *(Asin adalah salty.)*

**Petunjuk:** Mana yang rasanya manis?

### vk73 · MOTS [perlu diperiksa guru]

> Please be quiet. The baby is sleeping.

**Soal:** "Quiet" artinya …

Jawaban:

- ✔ tenang, tidak berisik
- cukup atau lumayan *(Itu quite, ejaannya berbeda.)*
- cepat *(Cepat adalah quick.)*

Alasan:

- ✔ Bayi yang tidur tidak boleh terganggu suara.
- Quiet berarti keluar. *(Keluar adalah out.)*

**Petunjuk:** Apa yang diminta agar bayi tidak bangun?

## Taman Kata: Sentence Shield (kalimat dan bacaan Bahasa Inggris)

### vs3 · HOTS [perlu diperiksa guru]

> A note says: "Dear Dara, I cannot come at three. Let's meet one hour later. From Lia."

**Soal:** Pukul berapa Lia ingin bertemu?

Jawaban:

- ✔ pukul empat
- pukul dua *(Later berarti sesudahnya, bukan sebelumnya.)*
- pukul tiga tepat *(Lia menulis ia tidak bisa datang pukul tiga.)*

Alasan:

- ✔ One hour later berarti satu jam setelah pukul tiga.
- Angka yang disebut di surat pasti jawabannya. *(Pukul tiga justru waktu yang tidak bisa.)*

**Petunjuk:** Apa arti later?

### vk74 · MOTS [perlu diperiksa guru]

> She ______ to school every day.

**Soal:** Kata yang tepat adalah …

Jawaban:

- ✔ goes
- go *(Subjek she memerlukan tambahan -es pada kalimat kebiasaan.)*
- going *(Going memerlukan is di depannya.)*

Alasan:

- ✔ Untuk he, she, it pada kebiasaan, kata kerja mendapat -s atau -es.
- Every day menunjukkan kejadian kemarin. *(Every day berarti setiap hari.)*

**Petunjuk:** Subjeknya she. Apa yang ditambahkan pada go?

### vk75 · MOTS [perlu diperiksa guru]

> They ______ playing football now.

**Soal:** Lengkapi kalimat itu.

Jawaban:

- ✔ are
- is *(Is dipakai untuk he, she, it, bukan they.)*
- am *(Am hanya untuk I.)*

Alasan:

- ✔ They adalah jamak, jadi memakai are.
- Now selalu memakai am. *(Pilihan am, is, are bergantung pada subjek.)*

**Petunjuk:** They berarti mereka.

### vk76 · HOTS [perlu diperiksa guru]

> Andi has a red bag. Beni's bag is blue. Cici's bag is the same color as Andi's.

**Soal:** Warna tas Cici adalah …

Jawaban:

- ✔ red
- blue *(Biru adalah tas Beni, sedangkan Cici sama dengan Andi.)*
- green *(Warna hijau tidak disebut sama sekali.)*

Alasan:

- ✔ "The same color as Andi's" berarti warnanya sama dengan tas Andi.
- Cici disebut setelah Beni, jadi sama dengan Beni. *(Urutan tidak menentukan. Baca frasa "as Andi's".)*

**Petunjuk:** Tas siapa yang warnanya sama dengan tas Cici?

### vk77 · HOTS [perlu diperiksa guru]

> "______ is the ball?" "It is under the chair." "______ put it there?" "Rio did."

**Soal:** Pasangan kata tanya yang tepat adalah …

Jawaban:

- ✔ Where … Who
- What … Who *(Jawaban pertama menyebut letak, jadi bukan what.)*
- Where … When *(Jawaban kedua menyebut orang, bukan waktu.)*

Alasan:

- ✔ Jawaban pertama menyebut letak, jawaban kedua menyebut orang.
- Pertanyaan tentang bola selalu memakai what. *(Kata tanya ditentukan oleh jawabannya.)*

**Petunjuk:** Lihat kedua jawabannya. Masing-masing menjelaskan apa?

### vk78 · HOTS [perlu diperiksa guru]

> The sign says: "Keep off the grass."

**Soal:** Apa yang harus dilakukan pengunjung?

Jawaban:

- ✔ tidak menginjak rumput
- merawat dan menyiram rumput *(Keep off berarti menjauh, bukan merawat.)*
- duduk di atas rumput *(Itu justru yang dilarang.)*

Alasan:

- ✔ Keep off berarti jangan berada di atasnya.
- Keep berarti menyimpan, jadi rumput boleh dibawa pulang. *(Keep off adalah satu ungkapan larangan.)*

**Petunjuk:** Mengapa taman memasang tanda seperti itu?

### vk79 · MOTS [perlu diperiksa guru]

> There ______ three apples on the table.

**Soal:** Lengkapi kalimat itu.

Jawaban:

- ✔ are
- is *(Three apples jamak, jadi bukan is.)*
- has *(Pola ini memakai there is atau there are.)*

Alasan:

- ✔ Benda yang disebut lebih dari satu.
- Table berjumlah satu, jadi memakai is. *(Yang menentukan adalah benda sesudah there, yaitu apples.)*

**Petunjuk:** Berapa jumlah apelnya?

### vk80 · MOTS [perlu diperiksa guru]

> Rudi: "I was sick yesterday, so I stayed at home."

**Soal:** Mengapa Rudi tinggal di rumah?

Jawaban:

- ✔ karena ia sakit kemarin
- karena hari itu libur sekolah *(Libur tidak disebut.)*
- karena ia akan sakit besok *(Yesterday berarti kemarin, sudah terjadi.)*

Alasan:

- ✔ Kata "so" menghubungkan sebab dengan akibatnya.
- Kalimat sesudah "so" adalah penyebab. *(Terbalik: sesudah so adalah akibat.)*

**Petunjuk:** Apa yang disebut sebelum kata so?

### vk81 · HOTS [perlu diperiksa guru]

> "Sinta and I ______ in the same class. Sinta ______ my best friend."

**Soal:** Pasangan kata yang tepat adalah …

Jawaban:

- ✔ are … is
- am … is *("Sinta and I" berjumlah dua orang, jadi tidak memakai am.)*
- are … are *(Kalimat kedua hanya tentang Sinta, satu orang.)*

Alasan:

- ✔ Subjek pertama jamak, subjek kedua tunggal.
- Kalimat yang memuat I selalu memakai am. *("Sinta and I" berarti kami berdua.)*

**Petunjuk:** Hitung jumlah orang pada tiap subjek.

### vk82 · HOTS [perlu diperiksa guru]

> Mira gets up at 5. She takes a bath, then has breakfast. After that, she goes to school.

**Soal:** Apa yang dilakukan Mira tepat sebelum sarapan?

Jawaban:

- ✔ mandi
- pergi ke sekolah *(Itu dilakukan setelah sarapan.)*
- tidur siang *(Tidur siang tidak disebut.)*

Alasan:

- ✔ Kata "then" menunjukkan sarapan dilakukan setelah mandi.
- Kegiatan pertama di teks selalu tepat sebelum sarapan. *(Bangun tidur bukan kegiatan tepat sebelumnya.)*

**Petunjuk:** Perhatikan kata then.

### vk83 · MOTS [perlu diperiksa guru]

> Yesterday we ______ a movie.

**Soal:** Lengkapi kalimat itu.

Jawaban:

- ✔ watched
- watch *(Yesterday menunjukkan waktu lampau.)*
- watching *(Watching memerlukan was atau were.)*

Alasan:

- ✔ Kejadian lampau memakai bentuk -ed pada kata kerja ini.
- We selalu memakai watching. *(Bentuk kata kerja ditentukan oleh waktunya.)*

**Petunjuk:** Yesterday artinya kemarin.

### vk84 · HOTS [perlu diperiksa guru]

> "The museum is open from Tuesday to Sunday."

**Soal:** Pada hari apa museum tutup?

Jawaban:

- ✔ Monday
- Sunday *(Sunday termasuk hari buka.)*
- Tuesday *(Tuesday adalah hari pertama buka.)*

Alasan:

- ✔ Rentang Selasa sampai Minggu hanya tidak mencakup Senin.
- Museum selalu tutup di hari terakhir yang disebut. *("To Sunday" berarti sampai dan termasuk Minggu.)*

**Petunjuk:** Sebutkan tujuh hari, lalu coret yang buka.

### vk85 · MOTS [perlu diperiksa guru]

> This is ______ umbrella.

**Soal:** Kata yang tepat adalah …

Jawaban:

- ✔ an
- a *(Umbrella diawali bunyi vokal.)*
- two *(Umbrella tanpa -s hanya satu.)*

Alasan:

- ✔ Sebelum bunyi vokal dipakai an.
- Semua benda memakai a. *(Bunyi awal kata menentukan a atau an.)*

**Petunjuk:** Bunyi awal umbrella apa?

### vk86 · HOTS [perlu diperiksa guru]

> Ana is taller than Bela. Bela is taller than Citra.

**Soal:** Siapa yang paling pendek?

Jawaban:

- ✔ Citra
- Ana *(Ana lebih tinggi daripada Bela, jadi paling tinggi.)*
- Bela *(Masih ada Citra yang lebih pendek daripada Bela.)*

Alasan:

- ✔ Citra lebih pendek daripada Bela, yang lebih pendek daripada Ana.
- Taller berarti lebih pendek. *(Taller berarti lebih tinggi.)*

**Petunjuk:** Tulis urutan tingginya.

### vk87 · HOTS [perlu diperiksa guru]

> "Can your brother swim?" "No, ______. He is still learning."

**Soal:** Lengkapi jawaban singkat itu.

Jawaban:

- ✔ he can't
- he can *(Jawabannya diawali No dan ia masih belajar.)*
- he isn't *(Pertanyaan diawali can, jadi jawabannya memakai can.)*

Alasan:

- ✔ Kata bantunya can, dalam bentuk tidak karena ia belum bisa.
- Sesudah No selalu memakai isn't. *(Kata bantu mengikuti pertanyaan.)*

**Petunjuk:** Lihat kata pertama pertanyaan, lalu kata No.

### vk88 · MOTS [perlu diperiksa guru]

> A recipe says: "Wash the vegetables before you cut them."

**Soal:** Mana yang harus dilakukan lebih dulu?

Jawaban:

- ✔ mencuci sayur
- memotong sayur *("Before you cut" berarti mencuci dilakukan sebelum memotong.)*
- memasak sayur *(Memasak tidak disebut dalam kalimat itu.)*

Alasan:

- ✔ Before menunjukkan mencuci terjadi lebih awal daripada memotong.
- Yang disebut terakhir dilakukan lebih dulu. *(Lihat arti before, bukan urutan kata saja.)*

**Petunjuk:** Cari kata yang menunjukkan urutan. Apa artinya?

### vk89 · MOTS [perlu diperiksa guru]

> ______ do you live? I live in Bogor.

**Soal:** Kata tanya yang tepat adalah …

Jawaban:

- ✔ Where
- Who *(Who menanyakan orang.)*
- How old *(How old menanyakan umur.)*

Alasan:

- ✔ Jawabannya nama tempat, jadi pertanyaannya where.
- Bogor adalah nama orang. *(Bogor adalah nama kota.)*

**Petunjuk:** Jawabannya berupa apa?

### vk90 · HOTS [perlu diperiksa guru]

> "Although it was raining, Joni went to the field to play."

**Soal:** Apa yang dilakukan Joni?

Jawaban:

- ✔ tetap pergi bermain walaupun hujan
- tidak jadi bermain karena hujan *(Kalimat menyebut ia pergi ke lapangan.)*
- pergi bermain setelah hujan reda *(Tidak disebut hujannya berhenti.)*

Alasan:

- ✔ Although berarti walaupun, menunjukkan hal yang berlawanan.
- Although berarti karena. *(Karena adalah because.)*

**Petunjuk:** Apa arti although?

### vk91 · MOTS [perlu diperiksa guru]

> My bag is ______ than yours.

**Soal:** Lengkapi kalimat itu.

Jawaban:

- ✔ bigger
- big *(Perbandingan dengan than memerlukan akhiran -er.)*
- biggest *(Biggest dipakai untuk yang paling besar.)*

Alasan:

- ✔ Than dipakai untuk membandingkan dua benda.
- Than berarti paling. *(Than berarti daripada.)*

**Petunjuk:** Dua tas dibandingkan.

### vk92 · HOTS [perlu diperiksa guru]

> "No food or drink in the computer room."

**Soal:** Siapa yang melanggar aturan itu?

Jawaban:

- ✔ anak yang minum jus di ruang komputer
- anak yang makan roti di kantin sekolah *(Aturan hanya berlaku di ruang komputer.)*
- anak yang mengetik di ruang komputer *(Mengetik bukan makan atau minum.)*

Alasan:

- ✔ Drink termasuk yang dilarang di ruang itu.
- Aturan itu berlaku di seluruh sekolah. *(Disebut khusus ruang komputer.)*

**Petunjuk:** Di mana dan apa yang dilarang?

### vk93 · MOTS [perlu diperiksa guru]

> He ______ not like milk.

**Soal:** Kata yang tepat adalah …

Jawaban:

- ✔ does
- do *(Subjek he memakai does.)*
- is *(Is tidak dipakai sebelum not like.)*

Alasan:

- ✔ Kalimat negatif untuk he memakai does not.
- Milk tidak bisa dihitung, jadi memakai is. *(Yang menentukan adalah subjek he.)*

**Petunjuk:** Subjeknya he.

### vk94 · HOTS [perlu diperiksa guru]

> Dodi: "I have ten marbles. I give three to Eko and get two from Fajar."

**Soal:** Berapa kelereng Dodi sekarang?

Jawaban:

- ✔ nine
- five *(Dua kelereng dari Fajar menambah, bukan mengurangi.)*
- fifteen *(Tiga kelereng untuk Eko mengurangi, bukan menambah.)*

Alasan:

- ✔ Give mengurangi milik Dodi, sedangkan get menambahnya.
- Give dan get sama artinya. *(Give berarti memberi, get berarti menerima.)*

**Petunjuk:** Apa arti give dan get?

### vk95 · MOTS [perlu diperiksa guru]

> Sit down, ______.

**Soal:** Kata yang membuat perintah itu sopan adalah …

Jawaban:

- ✔ please
- sorry *(Sorry dipakai untuk meminta maaf.)*
- goodbye *(Goodbye dipakai saat berpisah.)*

Alasan:

- ✔ Please berarti tolong atau silakan.
- Sorry berarti silakan. *(Sorry berarti maaf.)*

**Petunjuk:** Kata ajaib untuk meminta dengan sopan.

### vk96 · HOTS [perlu diperiksa guru]

> Eka looks at the clock. "Oh no, the class started ten minutes ago!"

**Soal:** Bagaimana keadaan Eka?

Jawaban:

- ✔ ia terlambat masuk kelas
- ia datang sepuluh menit lebih awal *(Ago menunjukkan sudah lewat.)*
- ia sudah selesai belajar *(Kelas baru dimulai sepuluh menit yang lalu, belum selesai.)*

Alasan:

- ✔ Kelas sudah mulai sepuluh menit yang lalu.
- Ago berarti lagi atau nanti. *(Ago berarti yang lalu.)*

**Petunjuk:** Apa arti ago?

### vk97 · MOTS [perlu diperiksa guru]

> We are happy. ______ smile at our teacher.

**Soal:** Kata ganti yang tepat adalah …

Jawaban:

- ✔ We
- Us *(Us dipakai sebagai objek, bukan subjek.)*
- Our *(Our menunjukkan milik.)*

Alasan:

- ✔ Kata itu menjadi subjek kalimat, jadi dipakai we.
- Smile selalu diawali our. *(Our harus diikuti benda miliknya.)*

**Petunjuk:** Siapa yang tersenyum?

## Kerajaan Nusantara: Peta Buana (peta, wilayah, alam)

### ns1 · HOTS [perlu diperiksa guru]

> Pada peta, jarak dua desa 3 cm. Di sudut peta tertulis skala 1 : 100.000.

**Soal:** Jarak sebenarnya kedua desa adalah …

Jawaban:

- ✔ 3 km
- 300 km *(300.000 cm sama dengan 3 km, bukan 300 km.)*
- 30 meter *(3 cm dikali 100.000 adalah 300.000 cm, jauh lebih dari 30 meter.)*

Alasan:

- ✔ 3 cm dikali 100.000 menjadi 300.000 cm, yaitu 3 km.
- Angka skala dibagi dengan jarak di peta. *(Jarak di peta dikali angka skala.)*

**Petunjuk:** Setiap 1 cm di peta mewakili berapa cm?

### nk01 · MOTS [perlu diperiksa guru]

> Pagi hari, Sari berdiri menghadap matahari terbit.

**Soal:** Arah di sebelah kanan Sari adalah …

Jawaban:

- ✔ selatan
- utara *(Saat menghadap timur, utara berada di sebelah kiri.)*
- barat *(Barat berada di belakang Sari.)*

Alasan:

- ✔ Sari menghadap timur, sehingga kanannya selatan.
- Arah kanan selalu utara. *(Arah kanan bergantung pada arah hadapan.)*

**Petunjuk:** Di mana matahari terbit?

### nk02 · MOTS [perlu diperiksa guru]

> Indonesia dilalui garis khatulistiwa.

**Soal:** Akibat letak itu, Indonesia beriklim …

Jawaban:

- ✔ tropis
- kutub *(Iklim kutub terdapat di sekitar ujung utara dan selatan bumi.)*
- sedang dengan empat musim *(Empat musim terdapat di daerah lintang sedang, jauh dari khatulistiwa.)*

Alasan:

- ✔ Daerah sekitar khatulistiwa mendapat sinar matahari sepanjang tahun.
- Negara kepulauan selalu beriklim kutub. *(Bentuk kepulauan tidak membuat iklim kutub.)*

**Petunjuk:** Apakah di Indonesia ada musim salju?

### nk03 · HOTS [perlu diperiksa guru]

> Di Jakarta pukul 07.00 WIB. Rani menelepon neneknya di Jayapura.

**Soal:** Saat itu di Jayapura pukul …

Jawaban:

- ✔ 09.00 WIT
- 05.00 WIT *(Jayapura ada di timur, jadi waktunya lebih dulu, bukan lebih lambat.)*
- 08.00 WIT *(Selisih satu jam adalah antara WIB dan WITA.)*

Alasan:

- ✔ WIT lebih cepat dua jam daripada WIB.
- Semua kota di Indonesia memakai jam yang sama. *(Indonesia memiliki tiga pembagian waktu.)*

**Petunjuk:** Berapa selisih WIB dengan WIT?

### nk04 · MOTS [perlu diperiksa guru]

> Beni akan berlibur ke daerah di sekitar khatulistiwa pada bulan Januari.

**Soal:** Perlengkapan yang paling perlu dibawa adalah …

Jawaban:

- ✔ pakaian tipis dan payung
- jaket salju yang sangat tebal *(Dataran di sekitar khatulistiwa tidak bersalju.)*
- sepatu untuk berjalan di atas es *(Tidak ada hamparan es di dataran tropis.)*

Alasan:

- ✔ Iklim tropis umumnya hangat dan banyak hujan pada awal tahun di sebagian besar Indonesia.
- Januari berarti musim salju di semua tempat. *(Musim berbeda menurut letak tempat.)*

**Petunjuk:** Bagaimana cuaca di negerimu?

### nk05 · HOTS [perlu diperiksa guru]

> Desa Suka berada di pegunungan yang sejuk. Desa Bahari berada di tepi pantai.

**Soal:** Mata pencaharian yang paling cocok di kedua desa, berurutan, adalah …

Jawaban:

- ✔ petani sayur dan nelayan
- nelayan dan petani sayur *(Urutannya terbalik. Nelayan mencari ikan di laut.)*
- petani garam dan petani teh *(Garam dibuat di pantai, sedangkan teh cocok di pegunungan.)*

Alasan:

- ✔ Suhu sejuk cocok untuk sayur, dan laut menyediakan ikan.
- Semua desa memiliki pekerjaan yang sama. *(Keadaan alam memengaruhi pekerjaan warga.)*

**Petunjuk:** Cocokkan tiap desa dengan keadaan alamnya.

### nk06 · MOTS [perlu diperiksa guru]

> Minyak bumi, batu bara, dan gas alam.

**Soal:** Ketiganya termasuk sumber daya alam yang …

Jawaban:

- ✔ tidak dapat diperbarui
- dapat diperbarui dalam beberapa hari *(Pembentukannya memerlukan waktu jutaan tahun.)*
- dibuat di pabrik dari air laut *(Ketiganya diambil dari dalam bumi.)*

Alasan:

- ✔ Jumlahnya terbatas dan terbentuk sangat lama.
- Ketiganya bisa ditanam kembali seperti padi. *(Bahan tambang tidak bisa ditanam.)*

**Petunjuk:** Bisakah kita menanam batu bara?

### nk07 · HOTS [perlu diperiksa guru]

> Lereng bukit di atas desa digunduli. Saat hujan deras, tanah dan air meluncur ke bawah.

**Soal:** Tindakan yang paling tepat untuk mencegahnya terulang adalah …

Jawaban:

- ✔ menanami lereng dengan pohon kembali
- membuang sampah ke sungai agar air melambat *(Sampah menyumbat sungai dan memperparah banjir.)*
- menebang sisa pohon supaya air cepat turun *(Tanpa akar, tanah makin mudah longsor.)*

Alasan:

- ✔ Akar pohon menahan tanah dan membantu air meresap.
- Pohon membuat hujan berhenti turun. *(Pohon tidak menghentikan hujan, tetapi menahan tanah.)*

**Petunjuk:** Apa yang hilang setelah bukit digunduli?

### nk08 · MOTS [perlu diperiksa guru]

> Warga memakai air sungai, kayu dari kebun yang ditanami lagi, dan bensin untuk motor.

**Soal:** Dari ketiganya, manakah yang paling cepat habis karena tidak bisa terbentuk lagi dalam waktu singkat?

Jawaban:

- ✔ bensin
- kayu dari kebun *(Kayunya ditanam lagi sehingga dapat diperbarui.)*
- air sungai *(Air terisi kembali lewat hujan.)*

Alasan:

- ✔ Bensin berasal dari minyak bumi yang terbentuk sangat lama.
- Semua yang berbentuk cair tidak dapat diperbarui. *(Air juga cair, tetapi terisi lagi.)*

**Petunjuk:** Dari bahan apa bensin dibuat?

### nk09 · HOTS [perlu diperiksa guru]

> Indonesia terdiri atas ribuan pulau yang dipisahkan laut dan selat.

**Soal:** Sarana yang paling penting untuk mengangkut beras dalam jumlah besar antarpulau adalah …

Jawaban:

- ✔ kapal barang
- kereta api *(Kereta tidak bisa menyeberangi laut antarpulau yang tidak berjembatan rel.)*
- sepeda motor *(Muatannya kecil dan tidak bisa melintasi laut.)*

Alasan:

- ✔ Kapal dapat membawa muatan besar melintasi laut.
- Pulau-pulau di Indonesia semuanya tersambung jalan darat. *(Banyak pulau dipisahkan laut.)*

**Petunjuk:** Perhatikan dua syarat: muatan besar dan menyeberang laut.

### nk10 · MOTS [perlu diperiksa guru]

> Dataran rendah yang subur dan cukup air terbentang luas di sebuah daerah.

**Soal:** Tanaman pangan yang paling cocok ditanam di sana adalah …

Jawaban:

- ✔ padi sawah
- teh *(Teh lebih cocok di dataran tinggi yang sejuk.)*
- kaktus *(Kaktus cocok di daerah kering.)*

Alasan:

- ✔ Padi sawah memerlukan banyak air dan lahan datar.
- Padi hanya tumbuh di puncak gunung. *(Padi sawah justru banyak ditanam di dataran rendah.)*

**Petunjuk:** Tanaman apa yang sering digenangi air?

### nk11 · HOTS [perlu diperiksa guru]

> Peta A berskala 1 : 50.000. Peta B berskala 1 : 500.000. Ukuran kertasnya sama.

**Soal:** Peta mana yang memperlihatkan jalan desa lebih rinci?

Jawaban:

- ✔ Peta A
- Peta B *(Pada peta B, 1 cm mewakili jarak lebih jauh sehingga rinciannya berkurang.)*
- Keduanya sama rinci *(Skalanya berbeda sepuluh kali.)*

Alasan:

- ✔ Pada peta A, daerah yang digambar lebih kecil sehingga bisa lebih rinci.
- Angka skala yang lebih besar selalu berarti lebih rinci. *(Justru penyebut yang kecil yang lebih rinci.)*

**Petunjuk:** Bandingkan jarak yang diwakili 1 cm.

### nk12 · MOTS [perlu diperiksa guru]

> Hasil ternak dan sayur dari Thailand dijual ke Indonesia lewat kesepakatan dagang di kawasan.

**Soal:** Kerja sama antarnegara Asia Tenggara seperti ini berlangsung dalam wadah …

Jawaban:

- ✔ ASEAN
- OPEC *(OPEC mengurusi minyak.)*
- Uni Eropa *(Uni Eropa beranggotakan negara di Eropa.)*

Alasan:

- ✔ Thailand dan Indonesia sama-sama anggota perhimpunan Asia Tenggara.
- Setiap jual beli antarnegara hanya boleh lewat PBB. *(Negara dapat bekerja sama lewat perhimpunan kawasan.)*

**Petunjuk:** Di kawasan mana kedua negara berada?

### nk13 · HOTS [perlu diperiksa guru]

> Di musim kemarau panjang, sumur warga mulai kering. Di dekat desa ada hutan di sekitar mata air yang akan ditebang.

**Soal:** Mengapa warga sebaiknya menolak penebangan itu?

Jawaban:

- ✔ hutan membantu menyimpan air tanah bagi mata air
- pohon yang ditebang akan membuat hari lebih pendek *(Panjang hari tidak dipengaruhi penebangan.)*
- hutan membuat air laut menjadi tawar *(Hutan di darat tidak mengubah air laut.)*

Alasan:

- ✔ Akar dan tanah hutan menahan air hujan sehingga meresap.
- Pohon meminum semua air, jadi menebangnya selalu menambah air. *(Tanpa hutan, air hujan lebih banyak mengalir hilang.)*

**Petunjuk:** Dari mana air sumur berasal?

### nk14 · MOTS [perlu diperiksa guru]

> Gunung berapi yang pernah meletus sering meninggalkan abu di lahan sekitarnya.

**Soal:** Manfaat abu itu dalam jangka panjang adalah …

Jawaban:

- ✔ menyuburkan tanah
- mencegah gempa bumi *(Abu tidak menghentikan gempa.)*
- menurunkan permukaan laut *(Abu di lahan tidak berpengaruh pada tinggi laut.)*

Alasan:

- ✔ Abu vulkanik membawa mineral yang diperlukan tanaman.
- Abu gunung langsung menjadi beras. *(Abu hanya membantu tanah, padi tetap harus ditanam.)*

**Petunjuk:** Mengapa banyak petani tinggal di kaki gunung?

### nk15 · HOTS [perlu diperiksa guru]

> Sebuah kota berada di muara sungai besar. Warga di hulu membuang sampah ke sungai.

**Soal:** Siapa yang paling mungkin terkena dampaknya?

Jawaban:

- ✔ warga kota di muara
- hanya orang yang membuang sampah *(Sampah hanyut mengikuti aliran ke tempat lain.)*
- warga di puncak gunung di atas hulu *(Air mengalir turun, bukan naik ke puncak.)*

Alasan:

- ✔ Air sungai mengalir dari hulu menuju muara.
- Sungai mengalir dari muara ke hulu. *(Air mengalir dari tempat tinggi ke rendah.)*

**Petunjuk:** Ke mana air sungai mengalir?

### nk16 · MOTS [perlu diperiksa guru]

> Siti ingin bepergian dari Jayapura ke Papua Nugini tanpa menyeberangi laut.

**Soal:** Apakah itu mungkin?

Jawaban:

- ✔ mungkin, karena kedua wilayah berada di satu pulau
- tidak mungkin, karena dipisahkan samudra *(Keduanya tersambung daratan.)*
- tidak mungkin, karena Papua Nugini ada di Afrika *(Papua Nugini berada di sebelah timur Indonesia.)*

Alasan:

- ✔ Pulau Papua terbagi antara Indonesia dan Papua Nugini.
- Semua negara tetangga Indonesia dapat dicapai lewat darat. *(Banyak yang dipisahkan laut.)*

**Petunjuk:** Bayangkan peta ujung timur Indonesia.

### nk17 · MOTS [perlu diperiksa guru]

> Pada peta ada segitiga merah, garis biru, dan titik hitam, tetapi kotak keterangannya sobek.

**Soal:** Apa akibatnya bagi pembaca peta?

Jawaban:

- ✔ arti simbol sulit diketahui dengan pasti
- jarak antarkota di bumi berubah *(Sobeknya kertas tidak mengubah jarak sebenarnya.)*
- arah mata angin di bumi tertukar *(Arah di bumi tidak berubah.)*

Alasan:

- ✔ Legenda menjelaskan apa yang diwakili tiap simbol.
- Simbol di semua peta selalu sama sehingga legenda tidak berguna. *(Pembuat peta bisa memakai simbol berbeda.)*

**Petunjuk:** Apa isi kotak keterangan pada peta?

### nk18 · HOTS [perlu diperiksa guru]

> Legenda peta: segitiga merah = gunung api, garis biru = sungai. Desa Rimba ada tepat di kaki segitiga merah, di tepi garis biru.

**Soal:** Bencana yang paling perlu diwaspadai warga Desa Rimba adalah …

Jawaban:

- ✔ letusan gunung dan aliran lahar di sungai
- gelombang pasang dari laut *(Peta tidak menunjukkan desa di tepi laut.)*
- badai salju dari puncak gunung *(Indonesia beriklim tropis, badai salju bukan ancaman desa itu.)*

Alasan:

- ✔ Desa dekat gunung api dan sungai dapat dilalui bahan letusan.
- Garis biru berarti jalan raya sehingga aman. *(Legenda menyebut garis biru adalah sungai.)*

**Petunjuk:** Baca kedua simbol di legenda.

### nk19 · MOTS [perlu diperiksa guru]

> Kapal nelayan berlindung dari ombak di laut yang menjorok masuk ke daratan.

**Soal:** Tempat berlindung itu disebut …

Jawaban:

- ✔ teluk
- tanjung *(Tanjung adalah daratan yang menjorok ke laut.)*
- selat *(Selat adalah laut sempit di antara dua daratan.)*

Alasan:

- ✔ Yang menjorok adalah lautnya, dan daratan mengelilinginya.
- Semua bagian laut disebut tanjung. *(Tanjung adalah daratan.)*

**Petunjuk:** Yang menjorok laut atau daratan?

### nk20 · HOTS [perlu diperiksa guru]

> Harga cabai di kota naik setelah jalan dari desa penghasil cabai putus karena longsor.

**Soal:** Penyebab kenaikan harga itu adalah …

Jawaban:

- ✔ pasokan cabai ke kota berkurang
- petani di desa berhenti makan cabai *(Itu tidak menjelaskan mengapa kota kekurangan.)*
- cabai di kota menjadi lebih pedas *(Rasa tidak berhubungan dengan jalan putus.)*

Alasan:

- ✔ Jalan putus menghambat kiriman, sedangkan pembeli tetap banyak.
- Harga selalu naik setiap kali hujan. *(Teks menunjukkan sebabnya adalah jalan yang putus.)*

**Petunjuk:** Apa yang terjadi pada truk pengangkut cabai?

### nk21 · MOTS [perlu diperiksa guru]

> Andi terbang dari Jakarta ke Tokyo dan tetap berada di benua yang sama.

**Soal:** Benua itu adalah …

Jawaban:

- ✔ Asia
- Eropa *(Jepang dan Indonesia tidak berada di Eropa.)*
- Australia *(Tokyo tidak berada di Australia.)*

Alasan:

- ✔ Indonesia dan Jepang sama-sama digolongkan ke Asia.
- Negara yang berbeda selalu berada di benua berbeda. *(Satu benua memuat banyak negara.)*

**Petunjuk:** Cari Jepang dan Indonesia di peta dunia. Benua apa yang memuat keduanya?

### nk22 · MOTS [perlu diperiksa guru]

> Indonesia berada di antara dua benua dan dua samudra.

**Soal:** Keuntungan letak itu bagi perdagangan adalah …

Jawaban:

- ✔ dilalui jalur pelayaran antarnegara
- tidak memiliki laut sama sekali *(Indonesia justru dikelilingi laut.)*
- jauh dari semua negara lain *(Letak di persilangan membuatnya dekat dengan banyak jalur.)*

Alasan:

- ✔ Kapal yang berlayar antara dua samudra melewati perairan Indonesia.
- Letak itu membuat Indonesia tidak perlu berdagang. *(Letak strategis justru memudahkan berdagang.)*

**Petunjuk:** Bayangkan kapal yang lewat dari samudra satu ke samudra lain.

### nk23 · MOTS [perlu diperiksa guru]

> Sebuah kapal berlayar dari pantai timur laut Papua ke arah timur, menjauhi daratan.

**Soal:** Samudra yang ia masuki adalah Samudra …

Jawaban:

- ✔ Pasifik
- Hindia *(Samudra Hindia berada di sebelah barat dan selatan Indonesia.)*
- Atlantik *(Atlantik jauh dari Indonesia.)*

Alasan:

- ✔ Di sebelah timur laut Papua terbentang Samudra Pasifik.
- Semua laut di sekitar Indonesia adalah Samudra Atlantik. *(Atlantik tidak berbatasan dengan Indonesia.)*

**Petunjuk:** Ada dua samudra yang mengapit Indonesia.

### nk24 · HOTS [perlu diperiksa guru]

> Denah: sekolah di utara lapangan. Pasar di timur sekolah. Rumah Edo di selatan pasar, sejajar dengan lapangan.

**Soal:** Dari lapangan, rumah Edo berada di arah …

Jawaban:

- ✔ timur
- barat *(Pasar ada di timur sekolah, jadi rumah di selatan pasar juga di sisi timur.)*
- utara *(Rumah sejajar dengan lapangan, bukan di sebelah utaranya.)*

Alasan:

- ✔ Rumah berada satu garis mendatar dengan lapangan, di selatan pasar.
- Rumah di selatan pasar pasti di selatan lapangan. *(Teks menyebut rumah sejajar dengan lapangan.)*

**Petunjuk:** Gambar sekolah, lapangan, dan pasar dulu.

## Kerajaan Nusantara: Jejak Sejarah (kerajaan dan kemerdekaan)

### ns2 · HOTS [perlu diperiksa guru]

> Sebuah batu bertulis ditemukan. Tulisannya menceritakan seorang raja membangun saluran air untuk rakyat.

**Soal:** Apa yang paling bisa dipelajari dari batu itu?

Jawaban:

- ✔ raja yang disebut di batu itu mengurus pengairan
- semua rakyat pada masa itu bisa menulis *(Satu prasasti tidak menunjukkan kemampuan menulis semua orang.)*
- raja itu masih hidup sekarang *(Prasasti berasal dari masa lampau.)*

Alasan:

- ✔ Prasasti adalah sumber tertulis yang menyebut pekerjaan raja tersebut.
- Setiap batu besar pasti berisi dongeng. *(Prasasti dipakai sebagai sumber sejarah.)*

**Petunjuk:** Apa yang jelas tertulis di batu itu?

### nk25 · HOTS [perlu diperiksa guru]

> Tugu batu yupa di Kalimantan Timur ditulis dengan huruf Pallawa dan bahasa Sanskerta dari India.

**Soal:** Apa yang dapat disimpulkan dari temuan itu?

Jawaban:

- ✔ sudah ada pengaruh budaya India di daerah itu
- semua warga Kalimantan lahir di India *(Huruf dan bahasa bisa dipelajari tanpa lahir di sana.)*
- daerah itu belum pernah berhubungan dengan luar *(Huruf dari India justru menunjukkan hubungan.)*

Alasan:

- ✔ Huruf dan bahasa dari India hanya bisa sampai lewat hubungan antarbangsa.
- Setiap batu tulis di dunia berasal dari India. *(Banyak bangsa punya tulisan sendiri.)*

**Petunjuk:** Dari mana asal huruf dan bahasanya?

### nk26 · MOTS [perlu diperiksa guru]

> Sebuah kerajaan mengandalkan armada kapal, menjaga selat, dan memungut bea dari pedagang.

**Soal:** Kerajaan yang cocok dengan ciri itu disebut kerajaan …

Jawaban:

- ✔ maritim
- agraris *(Kerajaan agraris mengandalkan pertanian.)*
- tambang *(Teks tidak menyebut hasil tambang.)*

Alasan:

- ✔ Sumber kekuatannya ada di laut.
- Setiap kerajaan yang punya raja disebut maritim. *(Maritim berkaitan dengan laut.)*

**Petunjuk:** Dari mana sumber kekuatannya, darat atau laut?

### nk27 · HOTS [perlu diperiksa guru]

> Sriwijaya berada dekat Selat Malaka yang ramai dilalui kapal dagang.

**Soal:** Mengapa letak itu membuat kerajaan menjadi kaya?

Jawaban:

- ✔ kapal dagang singgah dan membayar di pelabuhannya
- selat itu menghasilkan padi dalam jumlah besar *(Selat adalah laut, bukan sawah.)*
- tidak ada kapal asing yang boleh lewat sama sekali *(Kekayaan justru datang dari perdagangan yang ramai.)*

Alasan:

- ✔ Perdagangan yang ramai membawa pemasukan bagi penguasa pelabuhan.
- Laut selalu membuat semua orang kaya tanpa usaha. *(Keuntungan datang dari pengelolaan pelabuhan dan perdagangan.)*

**Petunjuk:** Apa yang dilakukan kapal dagang saat lewat?

### nk28 · MOTS [perlu diperiksa guru]

> Seorang raja dibantu pejabat yang menjalankan urusan pemerintahan. Di Majapahit, Gajah Mada memegang jabatan itu.

**Soal:** Tugas jabatan Gajah Mada paling mirip dengan …

Jawaban:

- ✔ pembantu utama kepala pemerintahan
- pedagang yang berkeliling pulau *(Patih mengurus pemerintahan, bukan berdagang.)*
- pengganti raja saat raja masih memerintah *(Patih membantu raja, bukan menggantikannya.)*

Alasan:

- ✔ Patih menjalankan pemerintahan untuk membantu raja.
- Patih dan raja adalah orang yang sama. *(Gajah Mada adalah patih, sedangkan Hayam Wuruk raja.)*

**Petunjuk:** Gajah Mada raja atau patih?

### nk29 · HOTS [perlu diperiksa guru]

> Gajah Mada bersumpah tidak akan menikmati "palapa" sebelum Nusantara bersatu.

**Soal:** Sikap yang paling tampak dari sumpah itu adalah …

Jawaban:

- ✔ bersungguh-sungguh mengejar tujuan
- mudah menyerah sebelum mencoba *(Ia justru menahan diri sampai tujuannya tercapai.)*
- ingin segera beristirahat *(Ia menunda kesenangannya.)*

Alasan:

- ✔ Ia rela menahan kesenangan pribadi demi tujuan bersama.
- Bersumpah berarti tujuannya sudah tercapai. *(Sumpah diucapkan sebelum tujuan tercapai.)*

**Petunjuk:** Apa yang ia tunda, dan sampai kapan?

### nk30 · MOTS [perlu diperiksa guru]

> Sebuah bangunan batu berundak memiliki banyak stupa dan arca Buddha, dan tiap hari Waisak dipakai untuk upacara.

**Soal:** Apa yang ditunjukkan hal itu tentang candi tersebut sekarang?

Jawaban:

- ✔ peninggalan lama itu masih bermakna bagi umat Buddha
- candi itu baru selesai dibangun tahun lalu *(Candi itu peninggalan masa lampau.)*
- candi itu sekarang menjadi pasar *(Teks menyebut upacara, bukan jual beli.)*

Alasan:

- ✔ Upacara yang masih digelar menunjukkan peninggalan itu tetap dihormati.
- Peninggalan lama tidak boleh dipakai untuk apa pun. *(Sebagian peninggalan masih dipakai dengan hati-hati.)*

**Petunjuk:** Apa yang masih dilakukan orang di sana?

### nk31 · HOTS [perlu diperiksa guru]

> Di Pulau Jawa bagian tengah berdiri Borobudur (Buddha) dan Prambanan (Hindu) dari masa yang berdekatan.

**Soal:** Kesimpulan yang paling masuk akal adalah …

Jawaban:

- ✔ kedua agama berkembang berdampingan di wilayah itu
- hanya satu agama yang pernah ada di wilayah itu *(Dua candi berbeda corak menunjukkan dua agama.)*
- kedua candi dibuat minggu yang sama oleh satu tukang *(Bangunan sebesar itu dibangun bertahun-tahun.)*

Alasan:

- ✔ Dua bangunan besar dengan corak berbeda berasal dari masa yang berdekatan.
- Candi hanya menunjukkan bentuk atap rumah warga. *(Candi adalah bangunan keagamaan.)*

**Petunjuk:** Apa corak masing-masing candi?

### nk32 · MOTS [perlu diperiksa guru]

> Wisatawan mencoret dinding candi untuk menulis namanya.

**Soal:** Perbuatan itu salah terutama karena …

Jawaban:

- ✔ merusak peninggalan sejarah yang sulit dipulihkan
- nama orang tidak boleh ditulis di mana pun *(Menulis nama di buku tulis tidak masalah.)*
- candi akan pindah ke tempat lain *(Coretan tidak memindahkan candi.)*

Alasan:

- ✔ Peninggalan asli tidak dapat dibuat ulang persis.
- Batu tidak bisa rusak sama sekali. *(Coretan dan goresan dapat merusaknya.)*

**Petunjuk:** Bisakah bangunan kuno diganti dengan yang baru?

### nk33 · HOTS [perlu diperiksa guru]

> Agama Islam menyebar di pesisir lebih dulu, di kota-kota pelabuhan yang didatangi pedagang.

**Soal:** Penjelasan yang paling tepat adalah …

Jawaban:

- ✔ pedagang membawa ajaran sambil berdagang
- orang pegunungan dilarang mengikuti ajaran baru *(Teks tidak menyebut larangan seperti itu.)*
- pelabuhan dibangun setelah seluruh pulau memeluk Islam *(Urutannya terbalik dari teks.)*

Alasan:

- ✔ Pelabuhan adalah tempat pertama orang setempat bertemu pedagang dari luar.
- Ajaran hanya bisa menyebar lewat perang. *(Teks menunjukkan peran perdagangan.)*

**Petunjuk:** Siapa yang datang ke pelabuhan?

### nk34 · MOTS [perlu diperiksa guru]

> Di sebuah kota lama ada masjid agung dari masa kesultanan dan makam para sultannya.

**Soal:** Peninggalan itu paling berguna untuk mempelajari …

Jawaban:

- ✔ sejarah kerajaan Islam di daerah itu
- cuaca hari ini di daerah itu *(Peninggalan tidak mencatat cuaca hari ini.)*
- sejarah kerajaan Hindu di daerah itu *(Masjid agung dan makam sultan menunjuk pada kerajaan Islam.)*

Alasan:

- ✔ Bangunan dan makam adalah bukti adanya pemerintahan pada masa itu.
- Masjid tua hanya berguna sebagai tempat parkir. *(Bangunan itu sumber sejarah.)*

**Petunjuk:** Masa apa yang disebut dalam cerita?

### nk35 · HOTS [perlu diperiksa guru]

> Sebelum 1928, banyak organisasi pemuda bergerak sendiri-sendiri menurut daerah asalnya.

**Soal:** Perubahan penting setelah Sumpah Pemuda adalah …

Jawaban:

- ✔ tumbuh tekad bersatu sebagai satu bangsa
- setiap daerah dilarang memakai bahasanya *(Bahasa daerah tetap dipakai. Yang dijunjung adalah bahasa persatuan.)*
- Indonesia langsung merdeka pada hari itu *(Kemerdekaan baru diproklamasikan tahun 1945.)*

Alasan:

- ✔ Ikrarnya menyebut satu tanah air, satu bangsa, dan bahasa persatuan.
- Organisasi daerah berarti bangsanya sudah bersatu. *(Teks menyebut mereka bergerak sendiri-sendiri.)*

**Petunjuk:** Bandingkan sebelum dan sesudah ikrar.

### nk36 · HOTS [perlu diperiksa guru]

> Dalam sebuah rapat, Rina berkata, "Pakai bahasa Indonesia saja supaya teman dari daerah lain mengerti."

**Soal:** Isi Sumpah Pemuda yang paling sesuai dengan ajakan Rina adalah …

Jawaban:

- ✔ menjunjung bahasa persatuan, bahasa Indonesia
- bertumpah darah yang satu, tanah Indonesia *(Isi itu tentang tanah air, bukan bahasa.)*
- menghapus semua bahasa daerah *(Sumpah Pemuda tidak menghapus bahasa daerah.)*

Alasan:

- ✔ Bahasa persatuan dipakai agar orang dari berbagai daerah saling mengerti.
- Bahasa daerah dilarang dipakai di rumah. *(Bahasa daerah tetap boleh dipakai.)*

**Petunjuk:** Ikrar ketiga berbicara tentang apa?

### nk37 · MOTS [perlu diperiksa guru]

> Saat upacara, lagu kebangsaan dinyanyikan. Tono masih berbincang dengan temannya.

**Soal:** Sikap yang seharusnya Tono lakukan adalah …

Jawaban:

- ✔ berdiri tegak dengan sikap hormat
- duduk sambil bercerita pelan *(Bercerita pun mengganggu penghormatan.)*
- berjalan ke kantin lebih dulu *(Upacara belum selesai.)*

Alasan:

- ✔ Lagu kebangsaan adalah simbol kehormatan negara yang perlu dihormati.
- Lagu kebangsaan sama saja dengan lagu hiburan. *(Lagu kebangsaan punya kedudukan khusus.)*

**Petunjuk:** Bagaimana sikapmu saat Indonesia Raya berkumandang?

### nk38 · HOTS [perlu diperiksa guru]

> Urutan peristiwa: Proklamasi, Sumpah Pemuda, berdirinya Budi Utomo.

**Soal:** Urutan dari yang paling awal terjadi adalah …

Jawaban:

- ✔ Budi Utomo, Sumpah Pemuda, Proklamasi
- Sumpah Pemuda, Budi Utomo, Proklamasi *(Budi Utomo berdiri 1908, lebih dulu daripada 1928.)*
- Proklamasi, Sumpah Pemuda, Budi Utomo *(Itu urutan dari yang paling akhir terjadi.)*

Alasan:

- ✔ Tahunnya berturut-turut 1908, 1928, dan 1945.
- Urutan di soal sudah pasti urutan waktunya. *(Soal menyebutnya secara acak.)*

**Petunjuk:** Ingat tahun masing-masing.

### nk39 · MOTS [perlu diperiksa guru]

> Lani mengajari adik-adik tetangga yang belum bisa membaca setiap sore.

**Soal:** Perbuatan Lani paling meneruskan cita-cita …

Jawaban:

- ✔ R.A. Kartini di bidang pendidikan
- Gajah Mada menyatukan wilayah *(Lani tidak sedang menyatukan wilayah.)*
- Diponegoro berperang *(Mengajar membaca bukan peperangan.)*

Alasan:

- ✔ Kartini memperjuangkan kesempatan belajar.
- Siapa pun yang bekerja sore hari meneladani Kartini. *(Yang diteladani adalah isi perjuangannya.)*

**Petunjuk:** Apa yang Lani berikan kepada adik-adik itu?

### nk40 · HOTS [perlu diperiksa guru]

> Dulu banyak anak perempuan tidak disekolahkan. Kartini menulis bahwa perempuan pun perlu belajar.

**Soal:** Wujud meneladani Kartini di kelas adalah …

Jawaban:

- ✔ memberi kesempatan belajar yang sama bagi semua teman
- hanya anak perempuan yang boleh menjawab *(Itu membuat ketidakadilan baru.)*
- memakai kebaya tetapi malas belajar *(Pakaian saja tidak meneruskan cita-citanya.)*

Alasan:

- ✔ Inti perjuangannya adalah kesempatan belajar yang adil.
- Meneladani tokoh cukup dengan menghafal tanggal lahirnya. *(Teladan diwujudkan dalam sikap.)*

**Petunjuk:** Apa yang diperjuangkan Kartini?

### nk41 · MOTS [perlu diperiksa guru]

> Perang yang dipimpin Pangeran Diponegoro dimulai pada 1825 dan berakhir pada 1830.

**Soal:** Berapa lama kira-kira perang itu berlangsung, dan pada abad ke berapa?

Jawaban:

- ✔ lima tahun, abad ke-19
- lima tahun, abad ke-18 *(Tahun 1801 sampai 1900 termasuk abad ke-19.)*
- lima puluh tahun, abad ke-19 *(Selisih 1830 dan 1825 hanya lima tahun.)*

Alasan:

- ✔ 1830 dikurangi 1825 adalah 5, dan tahun 1800-an termasuk abad ke-19.
- Angka 18 pada 1825 berarti abad ke-18. *(Abad dihitung mulai dari tahun 1 sehingga 1800-an masuk abad ke-19.)*

**Petunjuk:** Kurangkan dua tahun itu.

### nk42 · HOTS [perlu diperiksa guru]

> Perlawanan di banyak daerah sebelum abad ke-20 umumnya gagal. Tiap daerah berjuang sendiri.

**Soal:** Pelajaran yang paling tepat adalah …

Jawaban:

- ✔ persatuan membuat perjuangan lebih kuat
- berjuang sebaiknya dihindari selamanya *(Masalahnya bukan berjuang, tetapi tidak bersatu.)*
- tiap daerah lebih baik makin terpisah *(Terpisah justru membuatnya lemah.)*

Alasan:

- ✔ Lawan dapat menghadapi daerah satu per satu jika tidak bersatu.
- Kegagalan itu karena tidak ada orang berani. *(Banyak pejuang berani. Yang kurang adalah persatuan.)*

**Petunjuk:** Apa akibatnya bila berjuang sendiri-sendiri?

### nk43 · MOTS [perlu diperiksa guru]

> Dalam rapat kelas, Edo memaksakan idenya, padahal yang lain belum bicara.

**Soal:** Sila Pancasila yang paling perlu Edo pelajari adalah sila …

Jawaban:

- ✔ keempat, tentang musyawarah
- pertama, tentang ketuhanan *(Masalahnya ada pada cara mengambil keputusan.)*
- ketiga, tentang persatuan *(Persatuan penting, tetapi masalah utamanya cara mengambil keputusan.)*

Alasan:

- ✔ Sila keempat mengajarkan keputusan lewat permusyawaratan.
- Sila keempat berarti yang paling keras suaranya menang. *(Musyawarah menghargai semua suara.)*

**Petunjuk:** Sila mana yang menyebut permusyawaratan?

### nk44 · MOTS [perlu diperiksa guru]

> Dua teman berbeda suku bekerja sama menyiapkan pentas kelas dan saling mengajarkan tarian daerahnya.

**Soal:** Semboyan yang paling tergambar adalah …

Jawaban:

- ✔ Bhinneka Tunggal Ika
- Tut Wuri Handayani *(Semboyan itu berkaitan dengan pendidikan.)*
- Jalesveva Jayamahe *(Itu semboyan Angkatan Laut.)*

Alasan:

- ✔ Mereka berbeda tetapi tetap bersatu.
- Semboyan itu berarti semua tarian harus sama. *(Semboyan itu mengakui perbedaan.)*

**Petunjuk:** Apa yang berbeda dari mereka, dan apa yang tetap mereka lakukan bersama?

### nk45 · HOTS [perlu diperiksa guru]

> Seorang peneliti punya dua sumber: prasasti dari masa kerajaan dan dongeng yang baru ditulis tahun lalu.

**Soal:** Sumber mana yang lebih kuat untuk mengetahui kejadian masa itu, dan mengapa?

Jawaban:

- ✔ prasasti, karena dibuat pada masa yang dekat dengan kejadian
- dongeng baru, karena bahasanya lebih mudah dibaca *(Mudah dibaca tidak menjamin isinya benar.)*
- dongeng baru, karena ditulis paling akhir *(Makin jauh dari kejadian, makin perlu diperiksa.)*

Alasan:

- ✔ Sumber yang sezaman lebih dekat dengan peristiwa yang diceritakan.
- Semua sumber sama kuatnya. *(Sumber harus dinilai asal dan waktunya.)*

**Petunjuk:** Kapan masing-masing dibuat?

### nk46 · MOTS [perlu diperiksa guru]

> Saat pertempuran Surabaya, banyak pemuda biasa ikut melawan walaupun senjata mereka sederhana.

**Soal:** Sikap yang paling tampak dari mereka adalah …

Jawaban:

- ✔ rela berkorban demi kemerdekaan
- mencari keuntungan dari perang *(Mereka mempertaruhkan keselamatan, bukan mencari untung.)*
- tidak peduli pada nasib bangsa *(Ikut melawan menunjukkan kepedulian.)*

Alasan:

- ✔ Mereka tetap berjuang walaupun tahu risikonya besar.
- Senjata sederhana berarti mereka tidak sungguh-sungguh. *(Mereka tetap melawan walaupun kalah alat.)*

**Petunjuk:** Apa yang mereka pertaruhkan?

### nk47 · MOTS [perlu diperiksa guru]

> Proklamasi dibacakan pada 1945, tetapi rakyat masih harus bertempur beberapa tahun sesudahnya.

**Soal:** Artinya kemerdekaan …

Jawaban:

- ✔ perlu dipertahankan setelah diproklamasikan
- tidak pernah benar-benar diproklamasikan *(Proklamasi terjadi, lalu dipertahankan.)*
- selesai dalam satu hari tanpa usaha lagi *(Teks menyebut pertempuran sesudahnya.)*

Alasan:

- ✔ Masih ada pihak yang ingin kembali berkuasa sehingga rakyat melawan.
- Pertempuran terjadi karena rakyat tidak mau merdeka. *(Rakyat justru membela kemerdekaan.)*

**Petunjuk:** Untuk apa rakyat bertempur sesudah 1945?

### nk48 · HOTS [perlu diperiksa guru]

> Dua buku menulis tahun berbeda untuk satu peristiwa.

**Soal:** Langkah terbaik bagi siswa adalah …

Jawaban:

- ✔ memeriksa sumber lain yang tepercaya
- memilih tahun yang angkanya lebih besar *(Besar angka tidak menunjukkan kebenaran.)*
- memilih buku yang sampulnya lebih bagus *(Sampul tidak menjamin isi.)*

Alasan:

- ✔ Membandingkan beberapa sumber membantu menemukan yang keliru.
- Buku tidak mungkin salah. *(Dua tahun berbeda berarti setidaknya satu keliru.)*

**Petunjuk:** Bisakah keduanya benar untuk satu peristiwa?

## Kerajaan Nusantara: Roda Niaga (kegiatan ekonomi)

### ns3 · HOTS [perlu diperiksa guru]

> Bu Sri menanam tomat. Pak Joko membelinya dari Bu Sri lalu menjualnya di pasar. Bu Rina membeli tomat itu untuk dimasak.

**Soal:** Urutan peran mereka adalah …

Jawaban:

- ✔ produsen, distributor, konsumen
- konsumen, distributor, produsen *(Bu Sri menghasilkan tomat, jadi ia produsen.)*
- distributor, produsen, konsumen *(Pak Joko hanya menyalurkan, tidak menanam.)*

Alasan:

- ✔ Yang menanam menghasilkan, yang membeli lalu menjual menyalurkan, yang memasak memakai.
- Siapa pun yang memegang uang adalah produsen. *(Peran ditentukan oleh kegiatannya.)*

**Petunjuk:** Siapa menghasilkan, menyalurkan, dan memakai?

### nk49 · MOTS [perlu diperiksa guru]

> Dina memakan roti yang dibelinya.

**Soal:** Kegiatan Dina adalah …

Jawaban:

- ✔ konsumsi
- produksi *(Produksi berarti menghasilkan barang.)*
- distribusi *(Distribusi berarti menyalurkan barang.)*

Alasan:

- ✔ Memakai atau menghabiskan barang disebut konsumsi.
- Semua kegiatan membeli adalah produksi. *(Produksi menghasilkan, bukan memakai.)*

**Petunjuk:** Apakah Dina membuat atau memakai?

### nk50 · MOTS [perlu diperiksa guru]

> Pabrik mengubah kapas menjadi kain.

**Soal:** Kegiatan pabrik itu adalah …

Jawaban:

- ✔ produksi
- konsumsi *(Pabrik tidak menghabiskan kain untuk dirinya.)*
- distribusi *(Menyalurkan belum terjadi dalam kalimat ini.)*

Alasan:

- ✔ Pabrik mengolah bahan menjadi barang yang lebih berguna.
- Mengubah bahan berarti mengonsumsinya sampai habis tanpa hasil. *(Ada barang baru yang dihasilkan.)*

**Petunjuk:** Apakah muncul barang baru?

### nk51 · MOTS [perlu diperiksa guru]

> Budi punya uang terbatas. Ia perlu buku tulis untuk sekolah besok dan ingin mainan baru.

**Soal:** Pilihan yang paling bijak adalah membeli …

Jawaban:

- ✔ buku tulis dulu
- mainan dulu *(Mainan adalah keinginan yang bisa ditunda.)*
- keduanya dengan berutang *(Berutang untuk keinginan menambah beban.)*

Alasan:

- ✔ Buku tulis adalah kebutuhan yang mendesak.
- Barang yang paling diinginkan selalu yang paling dibutuhkan. *(Keinginan dan kebutuhan bisa berbeda.)*

**Petunjuk:** Mana yang diperlukan besok?

### nk52 · MOTS [perlu diperiksa guru]

> Warung Bu Ani membeli kerupuk dari pembuatnya, lalu menjual kepada anak sekolah.

**Soal:** Saat menjual kerupuk itu, Bu Ani berperan sebagai …

Jawaban:

- ✔ distributor
- produsen *(Kerupuknya dibuat orang lain.)*
- konsumen *(Ia tidak memakan kerupuk yang dijualnya.)*

Alasan:

- ✔ Ia menyalurkan barang dari pembuat ke pembeli.
- Orang yang punya warung selalu produsen. *(Warung bisa hanya menjual barang buatan orang lain.)*

**Petunjuk:** Siapa yang membuat kerupuknya?

### nk53 · HOTS [perlu diperiksa guru]

> Panen mangga sedang melimpah, sedangkan jumlah pembeli tetap.

**Soal:** Yang paling mungkin terjadi pada harga mangga adalah …

Jawaban:

- ✔ turun
- naik tajam *(Barang melimpah mendorong penjual menurunkan harga.)*
- tidak bisa dijual sama sekali *(Pembeli tetap ada.)*

Alasan:

- ✔ Penawaran bertambah sedangkan permintaan tetap.
- Barang banyak selalu membuatnya lebih mahal. *(Biasanya sebaliknya.)*

**Petunjuk:** Bagaimana penjual menarik pembeli bila stok banyak?

### nk54 · MOTS [perlu diperiksa guru]

> Uang dipakai untuk membeli beras.

**Soal:** Fungsi uang dalam kegiatan itu adalah …

Jawaban:

- ✔ alat tukar
- alat menabung *(Uang itu dibelanjakan, bukan disimpan.)*
- bahan makanan *(Uang tidak dimakan.)*

Alasan:

- ✔ Uang ditukarkan dengan barang yang diperlukan.
- Uang hanya berguna untuk disimpan. *(Uang juga dipakai untuk bertransaksi.)*

**Petunjuk:** Apa yang terjadi antara uang dan beras?

### nk55 · HOTS [perlu diperiksa guru]

> Dulu orang menukar ikan dengan beras. Pemilik beras sering tidak sedang membutuhkan ikan.

**Soal:** Uang mengatasi masalah itu karena …

Jawaban:

- ✔ diterima umum untuk ditukar dengan barang apa saja
- dapat dimakan bila ikan habis *(Uang bukan makanan.)*
- membuat semua barang berharga sama *(Harga tiap barang tetap berbeda.)*

Alasan:

- ✔ Orang tidak perlu mencari pasangan tukar yang kebutuhannya cocok.
- Barter selalu lebih mudah daripada memakai uang. *(Teks menunjukkan kesulitan barter.)*

**Petunjuk:** Apa kesulitan pemilik ikan?

### nk56 · MOTS [perlu diperiksa guru]

> Siswa sekolah menabung bersama, membeli alat tulis untuk dijual kepada anggota, lalu membagi sisa hasilnya.

**Soal:** Usaha itu paling mirip dengan …

Jawaban:

- ✔ koperasi sekolah
- bank sentral *(Bank sentral mengatur uang negara.)*
- kantor pajak *(Kantor pajak memungut pajak.)*

Alasan:

- ✔ Dimiliki anggota dan hasilnya dibagi kepada anggota.
- Setiap usaha yang menjual pensil adalah koperasi. *(Yang menentukan adalah kepemilikan oleh anggota.)*

**Petunjuk:** Siapa pemilik dan penerima hasilnya?

### nk57 · HOTS [perlu diperiksa guru]

> Indonesia menjual kopi ke Jepang dan membeli mesin dari Jepang.

**Soal:** Bagi Indonesia, kedua kegiatan itu berurutan adalah …

Jawaban:

- ✔ ekspor dan impor
- impor dan ekspor *(Kopi keluar dari Indonesia, jadi itu ekspor.)*
- konsumsi dan produksi *(Yang dibahas adalah jual beli antarnegara.)*

Alasan:

- ✔ Barang keluar adalah ekspor, barang masuk adalah impor.
- Keduanya disebut ekspor karena ada Jepang. *(Arah barang yang menentukan.)*

**Petunjuk:** Perhatikan arah barang.

### nk58 · MOTS [perlu diperiksa guru]

> Pekerjaan guru, dokter, dan tukang cukur.

**Soal:** Ketiganya menghasilkan …

Jawaban:

- ✔ jasa
- bahan tambang *(Mereka tidak menggali dari bumi.)*
- hasil pertanian *(Mereka tidak bercocok tanam.)*

Alasan:

- ✔ Yang diberikan adalah pelayanan, bukan barang.
- Semua pekerjaan menghasilkan barang. *(Banyak pekerjaan memberikan layanan.)*

**Petunjuk:** Apa yang kamu dapat dari guru?

### nk59 · MOTS [perlu diperiksa guru]

> Lina menabung Rp5.000 setiap hari sekolah. Ia ingin membeli tas seharga Rp60.000.

**Soal:** Berapa hari sekolah yang ia perlukan?

Jawaban:

- ✔ 12 hari
- 6 hari *(Enam hari baru terkumpul Rp30.000.)*
- 55 hari *(Harga tas dibagi tabungan harian, bukan dikurangi.)*

Alasan:

- ✔ Rp60.000 dibagi Rp5.000 adalah 12.
- Menabung tidak perlu dihitung karena uang bertambah sendiri. *(Jumlahnya bertambah sesuai setoran.)*

**Petunjuk:** Berapa kali Rp5.000 untuk mencapai harga tas?

### nk60 · MOTS [perlu diperiksa guru]

> Tono memberi tukang cukur Rp15.000 setelah rambutnya dipotong.

**Soal:** Yang dibeli Tono adalah …

Jawaban:

- ✔ jasa
- barang tambang *(Tidak ada hasil tambang yang dibawa pulang.)*
- hasil pertanian *(Potong rambut bukan hasil panen.)*

Alasan:

- ✔ Ia membayar layanan, bukan benda yang dibawa pulang.
- Setiap pembayaran pasti untuk barang. *(Layanan juga bisa dibayar.)*

**Petunjuk:** Benda apa yang dibawa Tono pulang?

### nk61 · HOTS [perlu diperiksa guru]

> Warga mengeluh jalan desa rusak, tetapi sebagian tidak mau membayar iuran perbaikan yang sudah disepakati.

**Soal:** Akibat yang paling mungkin adalah …

Jawaban:

- ✔ perbaikan tertunda karena dana kurang
- jalan membaik dengan sendirinya *(Perbaikan memerlukan bahan dan tenaga.)*
- iuran bertambah tanpa ada yang membayar *(Itu tidak masuk akal dalam cerita ini.)*

Alasan:

- ✔ Dana yang terkumpul tidak cukup untuk bahan dan tenaga.
- Kesepakatan sudah cukup memperbaiki jalan. *(Kesepakatan harus dijalankan.)*

**Petunjuk:** Dari mana biaya perbaikan?

### nk62 · MOTS [perlu diperiksa guru]

> Agen mengantar air galon dari pabrik ke toko-toko.

**Soal:** Peran agen itu adalah …

Jawaban:

- ✔ distributor
- produsen *(Yang membuat air galon adalah pabrik.)*
- konsumen *(Agen tidak memakai semua air itu sendiri.)*

Alasan:

- ✔ Ia menyalurkan barang dari penghasil ke penjual.
- Siapa pun yang punya truk adalah produsen. *(Truk dipakai untuk menyalurkan.)*

**Petunjuk:** Apakah agen membuat airnya?

### nk63 · HOTS [perlu diperiksa guru]

> Harga telur naik dan uang belanja ibu tetap.

**Soal:** Cara yang paling masuk akal agar kebutuhan gizi tetap terpenuhi adalah …

Jawaban:

- ✔ mengganti sebagian telur dengan tahu dan tempe
- tidak makan sama sekali sampai harga turun *(Tubuh tetap memerlukan makanan.)*
- membeli telur sebanyak mungkin dengan berutang *(Berutang menambah masalah.)*

Alasan:

- ✔ Tahu dan tempe juga sumber protein yang umumnya terjangkau.
- Semua makanan berharga sama. *(Harga tiap makanan berbeda.)*

**Petunjuk:** Makanan apa lagi yang mengandung protein?

### nk64 · MOTS [perlu diperiksa guru]

> Perajin membuat keranjang dari bambu.

**Soal:** Bahan baku yang dipakai adalah …

Jawaban:

- ✔ bambu
- keranjang *(Keranjang adalah hasil produksinya.)*
- pembeli *(Pembeli bukan bahan.)*

Alasan:

- ✔ Bambu diolah menjadi barang.
- Hasil akhir selalu disebut bahan. *(Bahan ada sebelum diolah.)*

**Petunjuk:** Apa yang ada sebelum keranjang jadi?

### nk65 · HOTS [perlu diperiksa guru]

> Dua toko menjual pensil sama. Toko A: Rp2.000 per batang. Toko B: Rp10.000 per 6 batang.

**Soal:** Harga per batang yang lebih murah ada di …

Jawaban:

- ✔ Toko B
- Toko A *(Di Toko B satu batang sekitar Rp1.667, lebih murah daripada Rp2.000.)*
- keduanya sama *(Enam batang di Toko A seharga Rp12.000.)*

Alasan:

- ✔ Enam pensil di B hanya Rp10.000, sedangkan di A Rp12.000.
- Angka harga yang lebih besar selalu lebih mahal per batang. *(Bandingkan jumlah barang yang sama.)*

**Petunjuk:** Hitung harga 6 batang di Toko A.

### nk66 · MOTS [perlu diperiksa guru]

> Sari melihat banyak teman lupa membawa pulpen, lalu ia menjual pulpen dengan harga wajar.

**Soal:** Sikap Sari menunjukkan ciri wirausaha, yaitu …

Jawaban:

- ✔ jeli melihat peluang
- menunggu perintah orang lain *(Ia bertindak atas gagasannya sendiri.)*
- takut mencoba hal baru *(Ia justru mencoba berjualan.)*

Alasan:

- ✔ Ia menjawab kebutuhan yang ia lihat di sekitarnya.
- Wirausaha berarti menjual semahal mungkin. *(Sari memakai harga wajar.)*

**Petunjuk:** Apa yang ia lihat sebelum mulai berjualan?

### nk67 · HOTS [perlu diperiksa guru]

> Rina menjual es. Saat cuaca sejuk selama seminggu, dagangannya banyak tersisa.

**Soal:** Langkah usaha yang paling tepat adalah …

Jawaban:

- ✔ mengurangi persediaan es saat cuaca sejuk
- menggandakan persediaan es *(Sisanya akan makin banyak.)*
- menjual es yang sudah basi *(Itu membahayakan pembeli.)*

Alasan:

- ✔ Persediaan disesuaikan dengan permintaan yang turun.
- Cuaca tidak memengaruhi penjualan apa pun. *(Teks menunjukkan dagangan tersisa saat sejuk.)*

**Petunjuk:** Apa yang berubah saat cuaca sejuk?

### nk68 · MOTS [perlu diperiksa guru]

> Petani garam bekerja di daerah tertentu.

**Soal:** Daerah yang paling cocok adalah …

Jawaban:

- ✔ pantai
- puncak gunung *(Garam laut memerlukan air laut.)*
- hutan lebat *(Penguapan air laut tidak terjadi di hutan.)*

Alasan:

- ✔ Garam dibuat dengan menguapkan air laut.
- Garam tumbuh di pohon. *(Garam ini berasal dari air laut.)*

**Petunjuk:** Dari air apa garam dibuat?

### nk69 · HOTS [perlu diperiksa guru]

> Sebuah desa punya banyak bambu. Warga biasanya menjual batang bambu mentah.

**Soal:** Cara menambah nilai jualnya adalah …

Jawaban:

- ✔ mengolahnya menjadi kerajinan
- membakarnya sampai habis *(Membakar menghilangkan barang yang bisa dijual.)*
- menjualnya setelah dibiarkan lapuk *(Bambu lapuk harganya turun.)*

Alasan:

- ✔ Barang olahan berguna lebih banyak sehingga dihargai lebih tinggi.
- Bahan mentah selalu lebih mahal daripada hasil olahan. *(Olahan yang baik umumnya lebih bernilai.)*

**Petunjuk:** Mana lebih mahal, bambu atau kursi bambu?

### nk70 · HOTS [perlu diperiksa guru]

> Di pasar, penjual mengurangi isi timbangan agar untung lebih besar.

**Soal:** Dampak jangka panjang yang paling mungkin adalah …

Jawaban:

- ✔ pembeli tidak percaya lagi dan pindah
- pembeli makin setia karena ditipu *(Orang menghindari penjual yang curang.)*
- barang di timbangan bertambah sendiri *(Timbangan curang tidak menambah barang.)*

Alasan:

- ✔ Kecurangan yang diketahui merusak kepercayaan.
- Untung dari curang pasti bertahan selamanya. *(Pembeli bisa mengetahuinya dan pergi.)*

**Petunjuk:** Apa yang kamu lakukan bila tahu ditipu?

### nk71 · MOTS [perlu diperiksa guru]

> Lewat aplikasi di ponsel, Ibu memilih sayur, penjual mengirimnya, lalu Ibu membayar.

**Soal:** Apakah itu termasuk pasar?

Jawaban:

- ✔ ya, karena penjual dan pembeli bertransaksi
- tidak, karena tidak ada gedungnya *(Pasar tidak harus berupa gedung.)*
- tidak, karena sayurnya dikirim *(Cara pengiriman tidak menghapus jual belinya.)*

Alasan:

- ✔ Pasar ditandai oleh adanya penawaran dan pembelian.
- Pasar hanya ada bila orang berdiri berhadapan. *(Transaksi juga bisa daring.)*

**Petunjuk:** Apa yang terjadi antara Ibu dan penjual?

### nk72 · MOTS [perlu diperiksa guru]

> Toko mencatat semua uang masuk dan uang keluar setiap hari.

**Soal:** Manfaat utama catatan itu adalah …

Jawaban:

- ✔ mengetahui untung atau rugi
- membuat barang tidak bisa rusak *(Catatan tidak memengaruhi keawetan barang.)*
- membuat barang pasti laku *(Catatan tidak membuat pembeli datang.)*

Alasan:

- ✔ Uang masuk dan keluar dapat dibandingkan.
- Mencatat membuat uang bertambah sendiri. *(Catatan hanya menunjukkan keadaan uang.)*

**Petunjuk:** Apa yang bisa diketahui dari dua angka itu?

## Kerajaan Nusantara: Tali Warga (hidup bermasyarakat)

### nk73 · MOTS [perlu diperiksa guru]

> Jembatan kecil di kampung rusak. Warga sepakat memperbaikinya bersama pada hari libur.

**Soal:** Manfaat utama bekerja bersama itu adalah …

Jawaban:

- ✔ pekerjaan berat lebih cepat selesai
- jembatan tidak akan pernah rusak lagi *(Jembatan tetap perlu dirawat.)*
- warga tidak perlu saling bicara *(Kerja bersama justru perlu bicara.)*

Alasan:

- ✔ Tenaga dan tugas dibagi di antara banyak orang.
- Gotong royong hanya untuk bersenang-senang. *(Tujuannya menyelesaikan pekerjaan bersama.)*

**Petunjuk:** Apa bedanya dengan dikerjakan seorang diri?

### nk74 · MOTS [perlu diperiksa guru]

> Warga berbeda pendapat tentang hari kerja bakti. Mereka berkumpul, saling mendengar, lalu sepakat hari Minggu.

**Soal:** Cara yang mereka pakai adalah …

Jawaban:

- ✔ musyawarah
- paksaan dari yang paling kuat *(Mereka saling mendengar sebelum sepakat.)*
- undian tanpa berbicara *(Teks menyebut mereka berkumpul dan berdiskusi.)*

Alasan:

- ✔ Keputusan diambil bersama setelah bertukar pendapat.
- Rapat berarti satu orang menentukan semuanya. *(Di sini keputusan dibuat bersama.)*

**Petunjuk:** Bagaimana keputusan itu didapat?

### nk75 · MOTS [perlu diperiksa guru]

> Siswa berhak mendapat pelajaran di sekolah.

**Soal:** Contoh kewajiban siswa adalah …

Jawaban:

- ✔ mengerjakan tugas
- mendapat nilai bagus tanpa belajar *(Itu bukan kewajiban dan tidak adil.)*
- menerima buku pinjaman *(Itu termasuk hak.)*

Alasan:

- ✔ Kewajiban adalah hal yang harus dilakukan.
- Kewajiban adalah segala yang diterima. *(Yang diterima adalah hak.)*

**Petunjuk:** Apa yang harus kamu lakukan, bukan terima?

### nk76 · HOTS [perlu diperiksa guru]

> Saat antre di kantin, Doni menyerobot karena merasa paling lapar.

**Soal:** Mengapa perbuatan itu tidak adil?

Jawaban:

- ✔ ia mengambil giliran orang yang datang lebih dulu
- ia seharusnya tidak boleh lapar *(Lapar itu wajar. Yang salah caranya.)*
- antrean hanya berlaku untuk orang dewasa *(Antrean berlaku bagi semua.)*

Alasan:

- ✔ Setiap orang dalam antrean berhak dilayani sesuai urutan.
- Orang yang paling lapar selalu berhak lebih dulu. *(Perasaan sendiri tidak menghapus hak orang lain.)*

**Petunjuk:** Siapa yang dirugikan?

### nk77 · MOTS [perlu diperiksa guru]

> Di kelas ada teman dari berbagai suku dan agama.

**Soal:** Sikap yang tepat adalah …

Jawaban:

- ✔ saling menghormati
- hanya berteman dengan yang sesuku *(Itu memisahkan teman.)*
- mengejek cara ibadah yang berbeda *(Mengejek menyakiti dan memecah persatuan.)*

Alasan:

- ✔ Perbedaan adalah hal wajar yang harus dihargai.
- Semua orang harus dibuat sama. *(Menghormati tidak berarti menyamakan.)*

**Petunjuk:** Ingat semboyan Bhinneka Tunggal Ika.

### nk78 · HOTS [perlu diperiksa guru]

> Tetangga berbeda agama sedang merayakan hari besarnya. Keluarga Ani ingin bersikap baik.

**Soal:** Tindakan yang paling tepat adalah …

Jawaban:

- ✔ menjaga ketenangan dan tidak mengganggu perayaan mereka
- menyalakan musik sangat keras saat mereka beribadah *(Itu mengganggu ibadah.)*
- melarang mereka merayakannya *(Setiap orang berhak menjalankan agamanya.)*

Alasan:

- ✔ Toleransi berarti memberi ruang bagi orang lain beribadah.
- Toleransi berarti harus mengganti agama. *(Menghormati tidak berarti ikut memeluknya.)*

**Petunjuk:** Bagaimana kamu ingin diperlakukan saat hari rayamu?

### nk79 · MOTS [perlu diperiksa guru]

> Di rumah, Rafi belajar berkata "terima kasih" dan "maaf" dari orang tuanya.

**Soal:** Hal itu menunjukkan peran keluarga sebagai …

Jawaban:

- ✔ tempat pendidikan pertama
- tempat jual beli *(Tidak ada transaksi dalam cerita itu.)*
- kantor pemerintahan desa *(Keluarga bukan lembaga pemerintahan.)*

Alasan:

- ✔ Anak pertama kali belajar sikap dari anggota keluarganya.
- Sopan santun hanya bisa diajarkan di sekolah. *(Rumah juga mengajarkannya.)*

**Petunjuk:** Di mana Rafi mempelajarinya?

### nk80 · MOTS [perlu diperiksa guru]

> Pak Made dipilih langsung oleh warga untuk memimpin wilayah di bawah kecamatan.

**Soal:** Jabatan Pak Made adalah …

Jawaban:

- ✔ kepala desa
- camat *(Camat memimpin kecamatan dan tidak dipilih langsung warga.)*
- bupati *(Bupati memimpin kabupaten.)*

Alasan:

- ✔ Desa berada di bawah kecamatan dan pemimpinnya dipilih warga.
- Semua pemimpin di bawah presiden disebut camat. *(Sebutan mengikuti wilayah yang dipimpin.)*

**Petunjuk:** Wilayah apa yang ada di bawah kecamatan?

### nk81 · MOTS [perlu diperiksa guru]

> Urutan wilayah pemerintahan: kabupaten, desa, provinsi, kecamatan.

**Soal:** Urutan dari yang terkecil adalah …

Jawaban:

- ✔ desa, kecamatan, kabupaten, provinsi
- kecamatan, desa, kabupaten, provinsi *(Satu kecamatan membawahi beberapa desa.)*
- desa, kabupaten, kecamatan, provinsi *(Kabupaten lebih luas daripada kecamatan.)*

Alasan:

- ✔ Beberapa desa membentuk kecamatan, beberapa kecamatan membentuk kabupaten.
- Urutan abjad menentukan luas wilayah. *(Luas ditentukan susunan pemerintahannya.)*

**Petunjuk:** Desamu berada di dalam wilayah apa?

### nk82 · MOTS [perlu diperiksa guru]

> Aturan tidak tertulis tentang sopan santun yang hidup di masyarakat.

**Soal:** Contohnya adalah …

Jawaban:

- ✔ memberi salam saat bertamu
- memakai helm menurut undang-undang *(Itu aturan tertulis.)*
- membayar pajak *(Pajak diatur undang-undang.)*

Alasan:

- ✔ Kebiasaan itu dijaga masyarakat tanpa harus ditulis.
- Semua kebiasaan sopan adalah pasal hukum. *(Banyak yang hanya berupa adat kesopanan.)*

**Petunjuk:** Apa yang biasa dilakukan tamu di depan pintu?

### nk83 · MOTS [perlu diperiksa guru]

> Lampu merah menyala. Jalan sepi, dan Pak Anto sedang terburu-buru.

**Soal:** Yang sebaiknya dilakukan adalah berhenti, karena …

Jawaban:

- ✔ aturan melindungi keselamatan semua pemakai jalan
- lampu merah hanya berlaku saat jalan ramai *(Aturan berlaku setiap saat.)*
- terburu-buru boleh mengalahkan aturan *(Terburu-buru justru menambah risiko.)*

Alasan:

- ✔ Bahaya bisa datang tiba-tiba walaupun jalan tampak sepi.
- Aturan hanya berlaku bila ada polisi. *(Aturan tetap berlaku tanpa pengawas.)*

**Petunjuk:** Untuk apa lampu lalu lintas dipasang?

### nk84 · MOTS [perlu diperiksa guru]

> Ketua kelas dipilih lewat pemungutan suara.

**Soal:** Sikap yang baik bagi yang kalah adalah …

Jawaban:

- ✔ menerima hasil dan tetap membantu
- merobek surat suara *(Itu merusak hasil yang sah.)*
- mengajak teman memboikot kelas *(Itu memecah belah.)*

Alasan:

- ✔ Hasil yang jujur mewakili pilihan bersama.
- Yang kalah tidak lagi menjadi anggota kelas. *(Ia tetap bagian dari kelas.)*

**Petunjuk:** Bagaimana agar kelas tetap rukun?

### nk85 · HOTS [perlu diperiksa guru]

> Dalam pemilihan ketua kelas, seorang calon membagikan permen agar dipilih.

**Soal:** Mengapa itu tidak baik?

Jawaban:

- ✔ pilihan jadi dipengaruhi hadiah, bukan kemampuan
- permen selalu membuat gigi sakit *(Masalah utamanya pada cara mendapat suara.)*
- calon ketua tidak boleh punya teman *(Berteman boleh. Membeli pilihan tidak.)*

Alasan:

- ✔ Pemimpin sebaiknya dipilih karena dapat dipercaya bekerja.
- Memberi hadiah adalah cara mengukur kemampuan. *(Hadiah tidak menunjukkan kemampuan memimpin.)*

**Petunjuk:** Apa yang seharusnya menjadi alasan memilih?

### nk86 · MOTS [perlu diperiksa guru]

> Sejak sering bermain gawai, Dito jarang menyapa tetangga dan tidak tahu ada warga yang sakit.

**Soal:** Akibat yang paling tampak adalah …

Jawaban:

- ✔ hubungan Dito dengan lingkungannya berkurang
- tetangga Dito pindah ke luar negeri *(Cerita tidak menyebut kepindahan.)*
- Dito makin akrab dengan semua tetangga *(Ia justru jarang menyapa.)*

Alasan:

- ✔ Interaksi sosial memerlukan sapaan dan perhatian timbal balik.
- Gawai selalu membuat orang lebih peduli pada tetangga. *(Pada cerita ini yang terjadi sebaliknya.)*

**Petunjuk:** Apa yang hilang dari kebiasaan Dito?

### nk87 · MOTS [perlu diperiksa guru]

> Banjir melanda satu kampung. Warga kampung lain mengirim makanan dan selimut.

**Soal:** Nilai yang paling tampak adalah …

Jawaban:

- ✔ kepedulian terhadap sesama
- persaingan antarkampung *(Mereka memberi, bukan berlomba.)*
- mencari keuntungan *(Bantuan itu tidak dijual.)*

Alasan:

- ✔ Mereka menolong tanpa meminta imbalan.
- Menolong hanya perlu untuk keluarga sendiri. *(Warga menolong kampung lain.)*

**Petunjuk:** Mengapa mereka mengirim bantuan?

### nk88 · MOTS [perlu diperiksa guru]

> Sekolah mengadakan hari budaya. Siswa memakai pakaian adat daerah masing-masing dan saling bertanya artinya.

**Soal:** Manfaat utama kegiatan itu adalah …

Jawaban:

- ✔ siswa mengenal dan menghargai budaya lain
- semua siswa akhirnya memakai satu pakaian yang sama *(Tujuannya mengenal perbedaan, bukan menyeragamkan.)*
- siswa bisa menentukan budaya mana yang paling buruk *(Merendahkan budaya lain tidak menghargai.)*

Alasan:

- ✔ Bertanya dan mendengar membuat perbedaan lebih dipahami.
- Pakaian adat hanya boleh dikenal oleh daerah asalnya. *(Mengenal budaya lain justru baik.)*

**Petunjuk:** Mengapa siswa saling bertanya?

### nk89 · HOTS [perlu diperiksa guru]

> Sanggar tari daerah mulai sepi karena anak-anak merasa tarian itu kuno.

**Soal:** Cara terbaik ikut melestarikannya adalah …

Jawaban:

- ✔ mau belajar dan menampilkannya
- melarang semua musik lain *(Melarang yang lain tidak membuat tarian dipelajari.)*
- menyimpan kostumnya tanpa pernah dipakai *(Tarian hidup bila ditarikan.)*

Alasan:

- ✔ Budaya bertahan bila ada generasi yang meneruskannya.
- Budaya akan lestari sendiri tanpa pelaku. *(Tanpa penerus, tarian bisa hilang.)*

**Petunjuk:** Siapa yang akan menarikannya nanti?

### nk90 · MOTS [perlu diperiksa guru]

> Anak membantu orang tua merapikan rumah.

**Soal:** Manfaatnya bagi keluarga adalah …

Jawaban:

- ✔ pekerjaan terasa lebih ringan
- rumah menjadi lebih jauh dari sekolah *(Merapikan rumah tidak mengubah jarak.)*
- anak tidak perlu belajar lagi *(Membantu tidak menggantikan belajar.)*

Alasan:

- ✔ Tugas dibagi sehingga cepat selesai.
- Pekerjaan rumah hanya tugas satu orang. *(Keluarga dapat berbagi tugas.)*

**Petunjuk:** Apa bedanya dikerjakan sendiri dan bersama?

### nk91 · HOTS [perlu diperiksa guru]

> Sebuah pesan berantai mengatakan air sungai desa beracun. Tidak disebutkan siapa yang memeriksanya.

**Soal:** Tindakan paling bijak adalah …

Jawaban:

- ✔ menanyakan ke perangkat desa sebelum menyebarkan
- langsung mengirimnya ke semua grup *(Bila keliru, orang bisa panik.)*
- menambahkan cerita agar lebih meyakinkan *(Itu membuat kabar makin menyesatkan.)*

Alasan:

- ✔ Kabar tanpa sumber perlu diperiksa dulu.
- Pesan yang sering diteruskan pasti benar. *(Banyak diteruskan tidak sama dengan terbukti.)*

**Petunjuk:** Siapa yang tahu keadaan sungai itu?

### nk92 · MOTS [perlu diperiksa guru]

> Sampah di sekolah dipisahkan menjadi organik dan anorganik.

**Soal:** Contoh sampah organik adalah …

Jawaban:

- ✔ sisa sayur
- botol plastik *(Plastik termasuk anorganik.)*
- kaleng bekas *(Logam termasuk anorganik.)*

Alasan:

- ✔ Sisa makhluk hidup mudah terurai.
- Semua sampah kering adalah organik. *(Plastik kering tetap anorganik.)*

**Petunjuk:** Mana yang bisa membusuk?

### nk93 · HOTS [perlu diperiksa guru]

> Taman bermain desa rusak karena sering dipakai tanpa dirawat. Semua warga memakainya.

**Soal:** Siapa yang sebaiknya ikut merawat?

Jawaban:

- ✔ semua warga yang memakainya
- hanya anak yang paling kecil *(Anak kecil tidak mampu memikulnya sendiri.)*
- tidak seorang pun karena milik bersama *(Milik bersama justru tanggung jawab bersama.)*

Alasan:

- ✔ Yang menikmati fasilitas umum ikut bertanggung jawab menjaganya.
- Fasilitas umum dapat memperbaiki dirinya. *(Perlu orang yang merawat.)*

**Petunjuk:** Siapa yang mendapat manfaatnya?

### nk94 · HOTS [perlu diperiksa guru]

> Desa dulu hanya bisa dicapai dengan jalan setapak. Kini ada jalan aspal dan jaringan internet.

**Soal:** Perubahan sosial yang paling mungkin terjadi adalah …

Jawaban:

- ✔ warga lebih mudah berdagang dan mendapat kabar
- warga tidak bisa lagi bertemu siapa pun *(Jalan justru memudahkan pertemuan.)*
- semua kebiasaan lama hilang dalam sehari *(Perubahan umumnya bertahap.)*

Alasan:

- ✔ Jalan dan internet memperluas hubungan warga dengan daerah lain.
- Teknologi tidak memengaruhi cara hidup apa pun. *(Sarana baru mengubah cara berhubungan.)*

**Petunjuk:** Apa yang jadi lebih mudah?

### nk95 · MOTS [perlu diperiksa guru]

> Upacara bendera diikuti seluruh siswa setiap hari Senin.

**Soal:** Sikap yang tepat saat bendera dikibarkan adalah …

Jawaban:

- ✔ berdiri tegak dan khidmat
- bercanda dengan teman *(Itu mengganggu upacara.)*
- duduk sambil makan *(Itu tidak menghormati upacara.)*

Alasan:

- ✔ Sikap itu menunjukkan penghormatan kepada bendera negara.
- Upacara adalah waktu istirahat. *(Upacara adalah kegiatan resmi.)*

**Petunjuk:** Bagaimana cara menunjukkan hormat?

### nk96 · HOTS [perlu diperiksa guru]

> Kelompok belajar Tia hanya mau menerima satu pendapat, yaitu pendapat anak yang paling pandai.

**Soal:** Kerugian cara itu adalah …

Jawaban:

- ✔ gagasan baik dari anggota lain bisa terlewat
- anak pandai jadi lupa membaca *(Itu tidak berhubungan dengan cara memutuskan.)*
- tugas pasti selesai tanpa kesalahan *(Satu orang pun bisa keliru.)*

Alasan:

- ✔ Setiap anggota bisa melihat hal yang tidak dilihat orang lain.
- Orang pandai tidak pernah salah. *(Siapa pun bisa keliru.)*

**Petunjuk:** Apa yang hilang bila yang lain diam?

### nk97 · MOTS [perlu diperiksa guru]

> Dina mendapat tugas piket, tetapi ia pulang lebih dulu tanpa memberi tahu. Teman-temannya bekerja lebih lama.

**Soal:** Cara Dina memperbaikinya adalah …

Jawaban:

- ✔ meminta maaf dan mengganti tugasnya
- pura-pura tidak pernah mendapat jadwal *(Itu menambah ketidakjujuran.)*
- menyalahkan teman yang tetap bekerja *(Mereka justru menanggung bagiannya.)*

Alasan:

- ✔ Ia mengakui kesalahan dan memenuhi tanggung jawab yang ditinggalkan.
- Piket hanya tugas bagi yang mau saja. *(Jadwal piket adalah kesepakatan bersama.)*

**Petunjuk:** Siapa yang menanggung akibatnya?
