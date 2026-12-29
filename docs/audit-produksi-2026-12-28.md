# Audit produksi AI Sensei · 28 Desember 2026

**Keputusan sementara — tunda peluncuran berbayar.** Pemeriksaan lokal mencakup kode, build produksi dan simulasi. Belum ada perubahan di produksi atau transaksi nyata.

| Area | Bukti lokal | Syarat sebelum peluncuran |
|---|---|---|
| Akun dan siswa | API progres mengembalikan 401 tanpa sesi. Tes mencakup GET dan POST, pemisahan penyimpanan akun, pergantian organisasi dan penolakan laporan parsial. | Ulangi dengan dua akun dan dua organisasi uji Clerk serta PostgreSQL staging. Periksa pergantian akun, ekspor, dan pencabutan peran. |
| API dan database | Respons 401 progres memiliki private, no-store dan nosniff. Tes admin mencakup penolakan tanpa autentikasi saat secret dikonfigurasi. DATABASE_URL lokal tidak tersedia. | Validasi hak akses database, penerapan migrasi, cadangan dan pemulihan di staging. Periksa header respons sukses dan rotasi token Mayar yang sempat dibagikan. |
| AI | Sensei, Scan Kanji, pembaca berita dan pembuatan kuis LPK memeriksa kuota sebelum panggilan Gemini. Batas beta 500 permintaan per akun per hari mengikuti angka lama, reset tengah malam WIB. Batas berbayar mengikuti paket. Tanpa penyimpanan kuota, pemeriksaan mengembalikan 503. | Tentukan anggaran beta. Kuota menghitung permintaan, bukan jumlah token atau percobaan ulang penyedia. Batas IP masih per proses. Uji atomisitas di PostgreSQL dan pantau biaya lintas proses. |
| Kapasitas | Simulasi 50 permintaan dengan penghitung tiruan dan sisa kuota 10 menghasilkan 10 izin dan 40 penolakan. Uji HTTP lokal ke /api/health mengalami timeout 7 detik. | Telusuri waktu respons middleware dan server. Setelah stabil, uji beban bertahap di staging dengan data sintetis, ukur p95, tingkat galat dan antrean pool. Belum ada angka kapasitas pengguna. |
| HP | Chrome headless memuat HTML dan CSS hasil build tanpa JavaScript pada 320, 360, 390 dan 430 piksel. Beranda, harga, privasi dan syarat tidak melampaui lebar layar. Setelah AppShell diperbaiki, isi privasi dan syarat langsung tersedia di HTML. | Uji interaksi dengan JavaScript, login, navigasi, latihan, pembayaran dan pemulihan koneksi di perangkat fisik. |
| Komersial | Build menghasilkan 48/48 halaman. Empat halaman publik melewati tenggat 5 detik pada uji HTTP lokal Node 22 dan 25. Penyebab belum dipastikan. | Pastikan halaman publik dan health merespons konsisten. Tunggu verifikasi pembayaran, uji notifikasi berulang, transaksi gagal, kedaluwarsa dan aktivasi akses di sandbox. Jangan aktifkan penjualan sebelum lolos. |

## Pemeriksaan ulang 29 Desember 2026

Dari `apps/web`, jalankan `npm test`, `npm run verify:reliability`, `npm run build`, lalu `npm run verify:http`. Tes HTTP membuka server lokal di localhost port 34871 dan menghentikannya setelah pemeriksaan. Kosongkan port tersebut sebelum pengujian.

Seluruh 202 tes lulus, termasuk kelompok JFT, JLPT dan LPK. Pemeriksaan struktur data mencakup 289 soal, 10.031 kosakata, 683 materi tata bahasa dan 2.384 kanji tanpa kesalahan. Build menghasilkan 48/48 halaman.

Pada Windows dan Node 25.9.0, server yang terikat ke 127.0.0.1 mencatat kegagalan proxy ke localhost dengan ECONNRESET setelah sekitar 30 detik. Masalah ini masih bisa direproduksi pada build sebelumnya. Dengan server dan klien memakai localhost, build terbaru memberikan hasil berikut dalam satu pengujian berurutan.

| Rute | HTTP | Durasi (ms) |
|---|---:|---:|
| /api/health | 200 | 1669 |
| / | 200 | 77 |
| /harga | 200 | 36 |
| /kebijakan-privasi | 200 | 42 |
| /syarat-ketentuan | 200 | 175 |
| /api/user/progress tanpa sesi | 401 | 12 |

Header nosniff terverifikasi di keenam rute dan no-store pada kedua API. Pengujian ini belum mengukur kapasitas staging. Keputusan menunda peluncuran berbayar tetap berlaku.

## Reproduksi awal 28 Desember

Jalankan dari apps/web dengan npm test dan npm run build. Tes lokal 202/202 lulus dalam 47 berkas. Build terakhir mencakup perubahan AppShell setelah tes. Jalankan npm run start -- -H 127.0.0.1 -p 34871 lalu ukur GET /, /harga, /kebijakan-privasi, /syarat-ketentuan dan /api/health. Bandingkan dengan GET /api/user/progress tanpa sesi. Pengujian HTML statis terpisah dari pengujian HTTP.

Audit ini tidak mencakup pengujian penetrasi, sertifikasi kepatuhan, atau validasi infrastruktur produksi.
