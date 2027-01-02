# Akun dan main bareng

Akun memakai nama samaran yang dipilihkan game (misalnya "Kancil Ceria 47") dan PIN 6 angka. Tidak ada nama asli, email, atau nomor HP. `SERVER` di `prototipe/index.html` sudah diisi dengan project Firebase `negeri-nalar`.

## Memasang server (sekali saja, paket gratis)

1. Buka https://console.firebase.google.com dan buat project. Google Analytics tidak perlu.
2. **Authentication → Sign-in method:** aktifkan **Email/Password** (dipakai di belakang layar untuk nama dan PIN).
3. **Realtime Database → Create database:** pilih lokasi **Singapore**, mode terkunci.
4. Tab **Rules:** tempel isi `server/database.rules.json`, lalu **Publish**.
5. **Project settings → Your apps → Web:** salin `apiKey` dan `databaseURL`, lalu isikan ke `SERVER` (sudah dilakukan). Nilai ini boleh terbaca publik.

## Memasang game

Tautan main (artifact) tidak bisa tersambung ke server, jadi game perlu alamat sendiri: di GitHub, **Settings → Pages → Source: GitHub Actions**, lalu tab **Actions → Pasang game → Run workflow**. Game akan ada di `https://netlix279-debug.github.io/negeri-nalar/`.

## Yang disimpan di server

| Data | Keterangan |
|---|---|
| Nama samaran, PIN | PIN diurus Firebase Authentication |
| Kemajuan | tokoh, kostum, level, koin, segel, lencana, posisi |
| Data belajar | per kompetensi: jumlah benar, salah, dan petunjuk dipakai; soal yang perlu diulang |
| Saat main bareng | nama, tokoh, posisi, pesan siap pilih (dihapus saat keluar ruang) |

Jawaban Balai Cermin tidak dikirim. Pemain bisa menghapus akunnya dari Tas.

## Batas

- Main bareng: pemain berakun otomatis masuk ruang umum (`KCCCR`) dan saling terlihat di wilayah yang sama, dengan nama samaran dan pesan siap pilih. Bisa bersembunyi atau membuat ruang sendiri berkode. Pertarungan masih sendiri-sendiri.
- Paket gratis: 100 sambungan bersamaan, 1 GB simpanan, 10 GB unduhan per bulan.
- PIN 6 angka cukup untuk permainan, bukan untuk menyimpan hal rahasia. Yang lupa nama atau PIN tidak bisa dipulihkan.
- Di HP bersama, ketuk **Keluar dari akun** setelah bermain.

## Sebelum dipakai anak

Data belajar dengan nama samaran bisa tetap dianggap data pribadi anak bila orang di sekitarnya tahu siapa pemiliknya. PP 33/2026 meminta persetujuan orang tua yang diverifikasi. Ini bukan nasihat hukum; cek dulu sebelum dibuka untuk murid.

## Uji

`npx firebase-tools emulators:exec --project demo-kcc "node qa/akun.mjs"`
