# Wilayah: Perpustakaan Kota (Literasi)

**Kompetensi:** L1 Menemukan gagasan utama, L2 Membedakan fakta dan opini, L3 Menarik kesimpulan
**Penjaga wilayah:** Penjaga Kutipan
**Status:** Draf. Kunci sudah diperiksa ulang oleh Claude (lihat `qa/verifikasi-perpustakaan-kota.md`), tetapi belum diperiksa guru.

Di dalam permainan, tiga misi menjadi soal pembuka segel dan soal Penjaga menjadi jurus melawan Penjaga Kutipan. Alasan hanya ditanyakan setelah jawaban benar (dua pilihan: kunci dan satu pengecoh).

Teks dalam kurung di belakang pilihan yang salah adalah umpan balik yang dilihat pemain. Urutan pilihan diacak di dalam permainan. Isi dokumen ini sama dengan data soal di `prototipe/index.html`. Jika salah satu diubah, ubah juga yang lain, lalu jalankan `node qa/periksa.mjs`.

---

## Misi 1: Papan Pengumuman yang Hilang

**Tujuan:** menemukan gagasan utama (L1).

**Stimulus:**

> Perpustakaan Kota kini buka setiap hari Senin sampai Sabtu. Sejak bulan lalu, jumlah pengunjung anak-anak meningkat karena ada pojok baca dengan buku bergambar. Beberapa orang tua berharap jam buka diperpanjang hingga malam, agar anak-anak bisa membaca sepulang sekolah. Pengelola sedang mempertimbangkan usulan ini, tetapi masih menunggu hasil survei.

**Soal:** Apa gagasan utama teks ini?

- A. Perpustakaan buka setiap hari Senin sampai Sabtu. *(Ini keterangan pembuka. Coba tanyakan: apakah kalimat-kalimat berikutnya menjelaskan hari buka?)*
- B. Pojok baca buku bergambar menarik pengunjung anak-anak. *(Ini penyebab pengunjung bertambah. Itu satu rincian, belum mencakup hal yang dibahas di sisa teks.)*
- C. Pengelola mempertimbangkan usulan perpanjangan jam buka. *(benar)*
- D. Beberapa orang tua tidak setuju dengan jam buka perpustakaan saat ini. *(Teks hanya menyebut harapan beberapa orang tua. Berharap ada tambahan tidak sama dengan tidak setuju.)*

**Alasan (pilihan dua langkah):**

- A. Karena jam buka disebut di kalimat pertama, dan kalimat pertama selalu berisi gagasan utama. *(Gagasan utama tidak selalu ada di kalimat pertama. Letaknya harus diperiksa dari isi, bukan dari urutan.)*
- B. Karena pojok baca adalah bagian yang paling menarik bagi anak-anak. *(Bagian yang paling menarik belum tentu menjadi inti. Cari hal yang dijelaskan oleh kalimat-kalimat lain.)*
- C. Karena kalimat-kalimat lain menjadi latar belakang atau penyebab munculnya usulan itu. *(benar)*
- D. Karena orang tua yang berharap jam buka ditambah pasti tidak menyukai jam buka sekarang. *(Kata "pasti" di sini melompat terlalu jauh. Teks tidak menyebut perasaan orang tua tentang jam buka sekarang.)*

**Kunci:** Jawaban C, Alasan C.

**Umpan balik umum:**
> Gagasan utama adalah hal yang dijelaskan oleh kalimat-kalimat lain. Rincian memberi latar, penyebab, atau contoh. Periksa tiap kalimat: apakah ia menjelaskan sesuatu, atau ia yang dijelaskan?

**Petunjuk:**
1. Jika teks ini dijadikan satu kalimat, apa yang paling penting?
2. Mulailah dengan memberi tanda pada tiap kalimat: mana yang hanya keterangan atau penyebab, dan mana yang dijelaskan oleh kalimat lain?
3. Contoh: "Banyak siswa membawa bekal tanpa sayur. Kantin sekolah kini menambah menu sayur. Sup dan tumis tersedia setiap hari." Kalimat pertama adalah penyebab dan kalimat ketiga adalah rincian. Jadi gagasan utamanya: kantin menambah menu sayur.

---

## Misi 2: Kabar Dari Dua Sumber

**Tujuan:** membedakan fakta dan opini (L2).

**Stimulus:**

> Menurut catatan perpustakaan, 240 anak mengikuti kegiatan membaca bersama pada bulan lalu. Kegiatan ini sebaiknya diadakan setiap minggu, karena hanya kegiatan seperti inilah yang benar-benar membuat anak mau membaca.

**Soal:** Kalimat mana yang merupakan fakta?

- A. "Kegiatan ini sebaiknya diadakan setiap minggu." *(Kata "sebaiknya" menunjukkan saran. Orang lain boleh punya saran yang berbeda.)*
- B. "Hanya kegiatan seperti inilah yang benar-benar membuat anak mau membaca." *(Kalimat ini terdengar yakin, tetapi teks tidak memberi bukti bahwa tidak ada kegiatan lain yang berhasil.)*
- C. "240 anak mengikuti kegiatan membaca bersama pada bulan lalu." *(benar)*
- D. Tidak ada yang merupakan fakta. *(Baca lagi dari awal. Ada kalimat yang menyebut dari mana keterangannya berasal.)*

**Alasan (pilihan dua langkah):**

- A. Karena angka dan catatan bisa diperiksa kebenarannya. *(benar)*
- B. Karena kalimat itu terdengar yakin. *(Pendapat pun bisa diucapkan dengan yakin. Nada yakin tidak membuat sesuatu menjadi fakta.)*
- C. Karena kalimat itu menggunakan kata "sebaiknya". *(Kata "sebaiknya" justru menandai saran, bukan fakta.)*
- D. Karena teks tidak memberi sumber yang jelas untuk keterangan itu. *(Teks menyebut catatan perpustakaan. Itu sumber yang bisa diperiksa.)*

**Kunci:** Jawaban C, Alasan A.

**Umpan balik umum:**
> Fakta bisa diperiksa dengan data atau bukti. Opini menunjukkan sikap atau penilaian. Kata seperti "sebaiknya" atau "paling" bisa menjadi tanda opini, tetapi tetap periksa isinya: bisakah dibuktikan?

**Petunjuk:**
1. Bisakah kalimat ini dibuktikan benar atau salah dengan data?
2. Ambil kalimat satu per satu. Untuk tiap kalimat, tanyakan: catatan atau alat apa yang bisa kupakai untuk memeriksanya?
3. Contoh: "Kolam renang sekolah panjangnya 25 meter" adalah fakta, karena bisa diukur. "Kolam renang sekolah adalah yang terbaik di kota" adalah opini, karena "terbaik" bergantung pada penilaian orang.

---

## Misi 3: Siapa yang Datang Paling Awal?

**Tujuan:** menarik kesimpulan (L3).

**Stimulus:**

> Sebuah klub membaca memiliki empat anggota: Rani, Bima, Sita, dan Yoga. Setiap anggota membawa satu buku yang berbeda. Rani tidak membawa buku sejarah. Buku petualangan dibawa oleh anggota yang datang paling awal. Sita datang lebih awal dari Bima, tetapi tidak yang paling awal. Rani datang lebih lambat daripada Yoga. Bima membawa buku puisi.

**Soal:** Kesimpulan apa yang paling didukung oleh teks?

- A. Yoga datang paling awal dan membawa buku petualangan. *(benar)*
- B. Sita datang paling awal dan membawa buku petualangan. *(Teks menyebut Sita tidak datang paling awal. Kesimpulan ini bertentangan dengan keterangan itu.)*
- C. Rani datang paling awal dan membawa buku sejarah. *(Ada dua keterangan yang bertentangan: satu tentang waktu datang Rani, satu tentang bukunya.)*
- D. Bima datang paling awal dan membawa buku puisi. *(Bukunya benar, tetapi periksa waktunya: ada yang datang lebih awal dari Bima.)*

**Alasan (pilihan dua langkah):**

- A. Karena Sita bukan yang paling awal, Bima datang setelah Sita, dan Rani datang setelah Yoga. *(benar)*
- B. Karena Sita datang lebih awal dari Bima, jadi Sita pasti yang paling awal. *(Lebih awal dari satu orang belum berarti paling awal dari semua orang.)*
- C. Karena Rani tidak membawa buku sejarah, jadi Rani pasti datang paling awal. *(Keterangan tentang buku sejarah tidak memberi tahu siapa yang datang lebih dulu.)*
- D. Karena Bima membawa buku puisi, jadi Bima datang paling awal. *(Yang terhubung dengan waktu datang adalah buku petualangan, bukan buku puisi.)*

**Kunci:** Jawaban A, Alasan A.

**Catatan verifikasi:** Semua susunan urutan datang dan pembagian buku sudah diuji dengan `node qa/periksa.mjs`. Yoga selalu paling awal. Siapa yang datang paling akhir tidak bisa dipastikan (Bima atau Rani), jadi jangan ditanyakan.

**Umpan balik umum:**
> Susun urutan datang terlebih dahulu dengan mencoret nama yang tidak mungkin paling awal. Setelah itu, hubungkan nama yang tersisa dengan bukunya.

**Petunjuk:**
1. Perhatikan keterangan tentang waktu datang. Siapa saja yang tidak mungkin paling awal?
2. Tulis empat nama, lalu coret Sita, karena teks menyebut ia tidak datang paling awal. Lanjutkan dengan keterangan berikutnya.
3. Contoh: Ada Ani, Budi, dan Cici dalam lomba lari. Budi kalah dari Ani. Cici bukan juara satu. Coret Budi, coret Cici. Yang tersisa hanya Ani, jadi Ani juara satu.

---

# Pertarungan: Penjaga Kutipan

Penjaga mengucapkan klaim yang terdengar meyakinkan tetapi tidak didukung bukti. Setiap pertarungan dimulai dengan satu soal dari tiap kompetensi. Ada dua soal per kompetensi, supaya lencana bisa diraih pada sesi kedua dan soal tidak berulang berturut-turut.

---

## Soal Penjaga 1: Taman Baca Melati

**Tujuan:** menemukan gagasan utama (L1).

**Stimulus:**

> Taman baca di Jalan Melati dulu sepi. Pengelola lalu menata ulang ruangannya. Rak dibuat lebih rendah, buku disusun menurut tema, dan lampu diganti dengan yang lebih terang. Setiap sore, seorang relawan membacakan cerita. Berkat perubahan itu, taman baca kini ramai dikunjungi anak-anak.

**Ucapan Penjaga Kutipan:** "Teks ini intinya tentang lampu! Bukankah lampu terang membuat orang mudah membaca?"

**Soal:** Gagasan utama mana yang lebih tepat daripada ucapan Penjaga?

- A. Rak buku di taman baca dibuat lebih rendah daripada sebelumnya. *(Ini sama seperti ucapan Penjaga tentang lampu: hanya satu dari beberapa perubahan.)*
- B. Berbagai perubahan membuat taman baca menjadi ramai. *(benar)*
- C. Seorang relawan membacakan cerita setiap sore. *(Ini satu kegiatan saja. Teks juga membahas hal lain yang ikut berubah.)*
- D. Semua taman baca harus ditata ulang agar ramai. *(Teks hanya bercerita tentang satu taman baca. Kata "semua" dan "harus" terlalu jauh.)*

**Alasan (pilihan dua langkah):**

- A. Karena rak rendah memudahkan anak-anak mengambil buku. *(Ini mungkin benar, tetapi menjelaskan manfaat rak, bukan inti seluruh teks.)*
- B. Karena pernyataan itu mencakup rincian perubahan dan hasilnya. *(benar)*
- C. Karena kegiatan yang disebut waktunya pasti paling penting. *(Keterangan waktu adalah rincian. Adanya waktu tidak membuat suatu kalimat menjadi inti.)*
- D. Karena nasihat untuk banyak tempat lebih penting daripada cerita satu tempat. *(Gagasan utama harus berasal dari isi teks. Teks ini tidak memberi nasihat untuk tempat lain.)*

**Kunci:** Jawaban B, Alasan B.

**Umpan balik umum:**
> Gagasan utama harus bisa memayungi rincian. Coba letakkan tiap rincian (rak, buku, lampu, cerita) di bawah satu pernyataan. Pernyataan mana yang muat untuk semuanya?

**Petunjuk:**
1. Lampu, rak, dan cerita sore adalah bagian dari sesuatu yang lebih besar. Apa itu?
2. Bandingkan keadaan taman baca di kalimat pertama dengan keadaannya di kalimat terakhir.
3. Contoh: "Kebun sekolah dulu gersang. Siswa menanam bunga, membuat pagar, dan menyiram tiap pagi. Kini kebun itu rindang." Bunga dan pagar adalah rincian. Gagasan utamanya: perawatan siswa membuat kebun menjadi rindang.

---

## Soal Penjaga 2: Mata Kelelawar

**Tujuan:** menemukan gagasan utama (L1).

**Stimulus:**

> Anggapan bahwa kelelawar itu buta ternyata keliru. Kelelawar memiliki mata yang berfungsi. Beberapa jenis pemakan buah bahkan mengandalkan penglihatan untuk mencari makan. Banyak jenis lain memakai pantulan suara saat terbang malam, tetapi mereka tetap bisa melihat.

**Ucapan Penjaga Kutipan:** "Gagasan utama selalu ada di kalimat terakhir! Jadi intinya adalah pantulan suara."

**Soal:** Apa gagasan utama teks itu sebenarnya?

- A. Kelelawar sebenarnya tidak buta dan bisa melihat. *(benar)*
- B. Banyak kelelawar memakai pantulan suara saat terbang malam. *(Ini yang diinginkan Penjaga. Pantulan suara hanya muncul di satu kalimat, dan kalimat itu kembali membahas hal lain.)*
- C. Beberapa kelelawar mencari buah dengan penglihatannya. *(Ini contoh. Tanyakan: contoh ini dipakai untuk mendukung pernyataan apa?)*
- D. Kelelawar memiliki penglihatan paling tajam di antara semua hewan. *(Teks tidak membandingkan kelelawar dengan hewan lain.)*

**Alasan (pilihan dua langkah):**

- A. Karena kalimat-kalimat lain menjelaskan atau mendukung pernyataan itu. *(benar)*
- B. Karena gagasan utama selalu terletak di kalimat terakhir dalam sebuah teks. *(Gagasan utama bisa ada di awal, tengah, atau akhir. Periksa isinya, bukan letaknya.)*
- C. Karena contoh tentang makanan paling mudah diingat. *(Mudah diingat tidak sama dengan menjadi inti teks.)*
- D. Karena pernyataan yang paling hebat pasti menjadi inti teks. *(Pernyataan yang terdengar hebat tetap harus didukung isi teks.)*

**Kunci:** Jawaban A, Alasan A.

**Umpan balik umum:**
> Jangan menentukan gagasan utama dari letak kalimat. Cari pernyataan yang didukung oleh kalimat-kalimat lain.

**Petunjuk:**
1. Hal apa yang dibahas berulang kali dari awal sampai akhir?
2. Ambil kalimat kedua. Kalimat itu menjelaskan pernyataan yang mana?
3. Contoh: "Semut ternyata hewan yang rapi bekerja sama. Ada yang mencari makan. Ada yang menjaga sarang." Kalimat kedua dan ketiga adalah contoh. Gagasan utamanya ada di awal: semut bekerja sama.

---

## Soal Penjaga 3: Buku Paling Seru

**Tujuan:** membedakan fakta dan opini (L2).

**Stimulus:**

> Buku "Jejak di Pulau Karang" terbit pada tahun 2019. Buku itu terdiri atas 96 halaman. Ceritanya paling seru di antara semua buku di rak ini. Bulan lalu, buku itu dipinjam 14 kali menurut catatan perpustakaan.

**Ucapan Penjaga Kutipan:** "Buku ini paling seru. Itu fakta, sebab banyak yang meminjamnya!"

**Soal:** Kalimat mana yang merupakan opini?

- A. "Buku itu terbit pada tahun 2019." *(Tahun terbit bisa dilihat di halaman depan buku. Jadi ini bisa diperiksa.)*
- B. "Buku itu terdiri atas 96 halaman." *(Jumlah halaman bisa dihitung. Jadi ini bisa diperiksa.)*
- C. "Ceritanya paling seru di antara semua buku di rak ini." *(benar)*
- D. "Bulan lalu, buku itu dipinjam 14 kali menurut catatan perpustakaan." *(Jumlah peminjaman bisa dicocokkan dengan catatan itu.)*

**Alasan (pilihan dua langkah):**

- A. Karena tahun terbit sudah lewat, jadi tidak bisa diperiksa lagi. *(Kejadian yang sudah lewat tetap bisa diperiksa lewat catatan.)*
- B. Karena setiap kalimat yang memuat angka adalah pendapat. *(Justru angka sering bisa diperiksa dengan menghitung atau melihat catatan.)*
- C. Karena seru atau tidaknya cerita bergantung pada penilaian tiap orang. *(benar)*
- D. Karena jumlah peminjam membuktikan seberapa seru cerita di dalam sebuah buku. *(Orang meminjam buku karena banyak sebab, misalnya tugas sekolah. Jumlah peminjam tidak mengukur keseruan.)*

**Kunci:** Jawaban C, Alasan C.

**Umpan balik umum:**
> Untuk tiap kalimat, tanyakan: adakah cara memeriksanya yang memberi hasil sama bagi semua orang? Jika hasilnya bergantung pada selera, kalimat itu opini.

**Petunjuk:**
1. Kalimat mana yang jawabannya bisa berbeda untuk orang yang berbeda?
2. Mulai dari kalimat pertama. Bagaimana cara memeriksa tahun terbit? Lakukan hal yang sama untuk kalimat lain.
3. Contoh: "Tas ini beratnya 2 kilogram" bisa ditimbang, jadi fakta. "Tas ini paling keren" bergantung selera, jadi opini, walaupun banyak orang membelinya.

---

## Soal Penjaga 4: Lokakarya Hari Sabtu

**Tujuan:** membedakan fakta dan opini (L2).

**Stimulus:**

> Menurut daftar hadir, hanya 12 anak datang ke lokakarya menulis pada hari Sabtu. Lokakarya itu membosankan. Lokakarya berikutnya pasti lebih menyenangkan. Seharusnya semua peserta diberi hadiah.

**Ucapan Penjaga Kutipan:** "Ada kata "hanya" di kalimat pertama. Berarti kalimat itu pasti opini!"

**Soal:** Kalimat mana yang sebenarnya merupakan fakta?

- A. "Lokakarya itu membosankan." *(Membosankan atau tidak bergantung pada perasaan tiap peserta.)*
- B. "Hanya 12 anak datang ke lokakarya menulis pada hari Sabtu." *(benar)*
- C. "Lokakarya berikutnya pasti lebih menyenangkan." *(Ini perkiraan tentang hal yang belum terjadi, dan "menyenangkan" bergantung pada penilaian orang.)*
- D. "Seharusnya semua peserta diberi hadiah." *(Kata "seharusnya" di sini menunjukkan saran atau keinginan penulis.)*

**Alasan (pilihan dua langkah):**

- A. Karena orang yang hadir pasti sependapat tentang acaranya. *(Orang yang hadir di acara yang sama bisa punya pendapat berbeda.)*
- B. Karena jumlah anak yang datang bisa dicocokkan dengan daftar hadir. *(benar)*
- C. Karena kata "pasti" menunjukkan bahwa kalimat itu sudah terbukti. *(Kata "pasti" hanya menunjukkan keyakinan penulis. Buktinya tetap harus dicari.)*
- D. Karena memberi hadiah adalah perbuatan baik. *(Perbuatan baik pun tetap bisa berupa saran. Yang ditanyakan adalah apa yang bisa dibuktikan.)*

**Kunci:** Jawaban B, Alasan B.

**Umpan balik umum:**
> Satu kata tidak cukup untuk menentukan fakta atau opini. Periksa isi kalimatnya: adakah data atau catatan yang bisa dipakai untuk membuktikannya?

**Petunjuk:**
1. Jangan terpaku pada satu kata. Lihat apa yang bisa dibuktikan.
2. Cari keterangan sumber di dalam teks. Kalimat mana yang memakai sumber itu?
3. Contoh: "Hanya ada dua kursi di ruang ini" memuat kata "hanya", tetapi bisa dihitung. Jadi kalimat itu fakta. "Kursi ini nyaman" bergantung pada orang, jadi opini.

---

## Soal Penjaga 5: Lantai yang Basah

**Tujuan:** menarik kesimpulan (L3).

**Stimulus:**

> Pukul 15.00, lantai ruang baca kering. Pukul 16.00, lantai di bawah jendela yang terbuka sudah basah. Lantai di bagian lain tetap kering. Di luar, jalan dan halaman juga basah, padahal sebelumnya kering. Bima terakhir terlihat di ruang itu kemarin.

**Ucapan Penjaga Kutipan:** "Pasti Bima menumpahkan air! Ia sering ceroboh."

**Soal:** Kesimpulan apa yang paling didukung oleh teks?

- A. Bima menumpahkan air di dekat jendela. *(Periksa kapan Bima terakhir terlihat di ruang itu. Apakah cocok dengan waktu lantai menjadi basah?)*
- B. Atap bocor di seluruh ruang baca. *(Jika seluruh atap bocor, bagian lantai lain juga akan basah. Teks menyebut sebaliknya.)*
- C. Air hujan masuk lewat jendela yang terbuka. *(benar)*
- D. Semua buku di ruang baca menjadi rusak karena lantainya basah. *(Teks tidak menyebut keadaan buku sama sekali.)*

**Alasan (pilihan dua langkah):**

- A. Karena orang yang sering ceroboh pasti menjadi penyebab setiap kejadian seperti ini. *(Kebiasaan seseorang bukan bukti bahwa ia melakukannya kali ini.)*
- B. Karena lantai yang basah selalu berarti atap bocor. *(Lantai bisa basah karena banyak hal. Kata "selalu" membuat alasan ini keliru.)*
- C. Karena bagian luar ikut basah dan di dalam hanya bawah jendela yang basah. *(benar)*
- D. Karena air di lantai pasti merusak semua benda di ruangan. *(Ini dugaan yang berlebihan. Teks tidak memberi bukti tentang kerusakan.)*

**Kunci:** Jawaban C, Alasan C.

**Umpan balik umum:**
> Kesimpulan yang kuat cocok dengan semua keterangan dalam teks. Jika satu keterangan saja bertentangan, kesimpulan itu perlu diganti.

**Petunjuk:**
1. Bagian mana saja yang basah, dan bagian mana yang tetap kering?
2. Coba uji tuduhan Penjaga: kapan Bima terakhir terlihat, dan kapan lantai menjadi basah?
3. Contoh: Tanah di bawah keran basah, tanah lain kering, dan keran masih menetes. Kesimpulannya: air berasal dari keran. Jika hujan penyebabnya, seluruh tanah akan basah.

---

## Soal Penjaga 6: Catatan Peminjaman

**Tujuan:** menarik kesimpulan (L3).

**Stimulus:**

> Minggu lalu, anak-anak meminjam 45 buku cerita, 20 buku sains, dan 15 buku sejarah. Minggu ini, mereka meminjam 45 buku cerita, 30 buku sains, dan 15 buku sejarah.

**Ucapan Penjaga Kutipan:** "Buku sains naik! Bulan depan buku sains pasti mengalahkan semua buku lain."

**Soal:** Kesimpulan mana yang didukung oleh catatan itu?

- A. Bulan depan buku sains akan paling banyak dipinjam. *(Catatan hanya memuat dua minggu. Teks tidak memberi tahu apa yang terjadi bulan depan.)*
- B. Anak-anak tidak menyukai buku sejarah. *(Masih ada 15 buku sejarah yang dipinjam tiap minggu. Catatan juga tidak menjelaskan perasaan anak-anak.)*
- C. Minggu ini buku sains paling banyak dipinjam. *(Bandingkan lagi angka ketiga jenis buku pada minggu ini.)*
- D. Dari minggu lalu ke minggu ini, hanya peminjaman buku sains yang naik. *(benar)*

**Alasan (pilihan dua langkah):**

- A. Karena sesuatu yang naik minggu ini akan terus naik. *(Kenaikan satu kali belum menunjukkan apa yang akan terjadi selanjutnya.)*
- B. Karena angka yang paling kecil berarti tidak ada yang suka. *(Angka kecil tidak sama dengan nol, dan jumlah pinjaman bukan ukuran rasa suka.)*
- C. Karena yang kenaikannya terbesar pasti jumlahnya juga terbesar. *(Kenaikan dan jumlah adalah dua hal berbeda. Periksa jumlah tiap jenis buku.)*
- D. Karena angka buku sains berubah dari 20 ke 30, sedangkan angka lainnya tetap. *(benar)*

**Kunci:** Jawaban D, Alasan D.

**Umpan balik umum:**
> Bandingkan angka jenis buku yang sama pada dua minggu itu. Simpulkan hanya yang terlihat dari catatan, jangan menambah ramalan atau perasaan.

**Petunjuk:**
1. Catatan ini memuat waktu apa saja? Apakah ada keterangan tentang bulan depan?
2. Mulai dari buku cerita: berapa minggu lalu, dan berapa minggu ini? Lakukan juga untuk dua jenis lainnya.
3. Contoh: Senin terjual 10 roti dan 5 susu. Selasa terjual 10 roti dan 8 susu. Kesimpulan yang didukung: penjualan susu naik. "Besok susu pasti habis" tidak didukung.

---

## Catatan Umum untuk Wilayah Ini

- Semua teks stimulus harus dibaca oleh guru atau ahli materi untuk memastikan tingkat bacanya sesuai usia 10–12 tahun.
- Untuk misi 3, kunci jawaban diuji dengan menyusun semua kemungkinan, bukan hanya satu kemungkinan.
- Penjaga Kutipan hanya menyajikan argumen yang sudah diperiksa sebagai tidak didukung bukti.
