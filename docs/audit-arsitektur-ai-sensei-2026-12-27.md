# Audit arsitektur dan data AI Sensei

27 Desember 2026 · Cabang main · Commit 96e9083 · Aplikasi Next.js di apps/web

## Keputusan

Dahulukan pemisahan data siswa dan keandalan penyimpanan sebelum menjadikan nilai sebagai dasar rekomendasi atau rapor. Pertahankan materi statis yang cocok untuk latihan. Gunakan identitas Clerk dan PostgreSQL yang sudah tersedia untuk riwayat belajar lintas perangkat. Migrasi dapat dimulai dari IM Japan, dilanjutkan SSW dan JFT.

## Cakupan dan kekuatan bukti

- Inventaris 25 halaman dan 17 rute API. Penelusuran terarah dari komponen ke penyimpanan, skema, pengambilan data, perhitungan nilai dan laporan. Lokasi kode berikut relatif terhadap `apps/web/src` kecuali dinyatakan lain.
- Ditemukan 35 berkas aplikasi yang memanggil `localStorage.setItem` dan tujuh berkas pemanggil langsung `saveCloudProgress` di luar definisinya. Angka ini menghitung berkas, bukan persentase fitur. LPK dan Supabase memiliki jalur terpisah.
- Label **DB** di bawah membuktikan jalur baca/tulis dalam kode. Belum ada pemeriksaan isi tabel produksi, sesi siswa sungguhan, keberhasilan migrasi produksi, atau pemulihan cadangan. Sumber aktif dapat berbeda ketika konfigurasi atau kueri gagal.
- Temuan terukur berasal dari pengujian lokal dengan data buatan, aset proyek dan log build Railway untuk deployment `7db9d772-684d-4885-ba69-7f0329626efe`. Tidak ada uji beban produksi atau perubahan aplikasi.

## Peta fitur

| Fitur | Sumber materi / layanan | Catatan aktivitas dan batasannya | Bukti kode |
|---|---|---|---|
| Masuk, halaman utama, akun | Clerk untuk masuk. Dasbor utama juga memeriksa sesi Supabase | Dasbor membaca aktivitas peramban. Akun menggabungkan sebagian nilai terbaik dan bab IM Japan dengan hasil GET PostgreSQL | `app/layout.tsx:85`, `components/HomeDashboardClient.tsx:85–119`, `app/akun/page.tsx:81–151` |
| Progres, rencana, catatan kesalahan | Ringkasan lokal dan bantuan AI | Progres membaca riwayat kanji, latihan terakhir dan kartu. Rencana lokal, catatan kesalahan maksimal 120 entri | `app/progres/page.tsx:21–25`, `components/StudyPlanner.tsx:130–153`, `lib/mistakeNotebook.ts:36` |
| Tes awal, Belajar, Pemula, Lanjutan | Kurikulum dan soal aplikasi | Penempatan, unit dan bab lokal. Skor terbaik Fukushuu Pemula juga memakai DB | `app/tes-awal/page.tsx:35`, `app/belajar/page.tsx:138–174`, `app/pemula/page.tsx:49`, `app/lanjutan/page.tsx:45`, `components/PemulaFukushuuPanel.tsx:132` |
| Kotoba dan Kanji Canvas | Katalog PostgreSQL, CMS, cadangan JSON | Kartu pengulangan dan riwayat goresan tersimpan lokal. Penulisan Supabase bergantung sesi tersendiri. Penjadwalan terinspirasi FSRS sudah ada | `lib/contentCache.ts:323–690`, `app/kotoba/page.tsx:226–230`, `app/kanji/page.tsx:155–172`, `lib/fsrs.ts:33` |
| Bunpou dan admin konten | Supabase grammar_points, PostgreSQL cms_catalog_items, JSON | Konten bersama. Penerbitan materi dan penyimpanan penguasaan siswa merupakan proses terpisah | `app/bunpou/page.tsx:108–194`, `app/api/admin/content/route.ts:206–216,322,440` |
| Simulasi JLPT | Soal lokal dan JSON | Riwayat simulasi umum lokal, maksimal 15 entri. Panel tryout N1–N5 menyimpan skor terbaik ke DB | `app/simulasi/page.tsx:131`, `components/JlptOfficialTryoutPanel.tsx:133`, panel N2 dan N4 |
| JFT-Basic | Paket latihan membaca question_bank PostgreSQL dan memakai bank bawaan jika perlu. Bank bawaan juga diimpor klien | Skor terbaik CBT ke DB. Sesi ujian, diagnostik dan 500 percobaan adaptif terakhir lokal per akun. Progres Irodori memakai kunci lokal umum | `app/jft-basic/page.tsx:43,91,125,160,191`, `lib/contentCache.ts:234–265`, `lib/jftAdaptive.ts:6–26`, `components/JftCbtSimulator.tsx:41–57,159,194` |
| SSW, TG1, TG2 dan kalkulator | TypeScript dan JSON. Perhitungan di peramban | Bab terakhir dan tanda selesai lokal per bidang. Jawaban latihan SSW dan sesi TG2 ada di memori komponen. XP terpisah dari hasil per soal | `app/ssw/page.tsx:121–125`, `components/SswChapterStepper.tsx:62`, `SswTg2Lessons.tsx:45`, `SswPractice.tsx:10–18`, `SswTg2.tsx:12–17` |
| IM Japan | Kurikulum dan arsip daerah statis. Jumlah jadwal aktif diambil dari portal dengan cache 30 menit | Bab Kyoukasho lokal + PostgreSQL. Checklist lokal. Pengumuman daerah baru tetap perlu kurasi | `app/im-japan/page.tsx:74–119`, `components/ImJapanSelection.tsx:95`, `app/api/im-japan/schedule/route.ts` |
| LPK dan sertifikat | PostgreSQL lpk_student_records dan lpk_certificates, salinan lokal | Satu catatan per siswa dan item, satu sertifikat per pengguna. Belum memodelkan riwayat lengkap percobaan atau sertifikat per angkatan | `lib/postgres.ts:55–97`, `app/lpk/page.tsx:110–151,510–555`, `app/api/lpk/certificate/route.ts:201–204` |
| Berita | Umpan dan artikel eksternal dengan cache di proses server | Nilai kuis lokal per akun + DB. Komponen menunjukkan apakah hasil sudah tersimpan di server, lokal atau gagal | `app/api/nhk-news/route.ts:140`, `app/api/news-full/route.ts:137`, `components/NewsPractice.tsx:19–48` |
| AI Sensei, Scan Kanji, Karier, Sumber Belajar | Gemini dan pencarian materi lokal untuk permintaan tertentu | Riwayat scan lokal maksimal 10. Panggilan AI saja tidak menghasilkan riwayat penguasaan kompetensi | `app/api/sensei/route.ts:289,373`, `app/api/scan-kanji/route.ts:161,237`, `app/scan-kanji/page.tsx:201`, `app/karier/page.tsx:99`, `app/sumber-belajar/page.tsx:91` |
| Dokumen Jepang dan harga | Modul formulir dan tampilan paket | Tidak ditemukan alur simpan dokumen ke DB atau baca/tulis langganan aktif di luar definisi tabel dalam sumber yang diperiksa | `app/kk-jepang/page.tsx`, `app/harga/page.tsx`, `lib/postgres.ts:43` |

## Prioritas 0 · Ketepatan data

### 1. Progres dua akun dapat tercampur di satu peramban

**Terbukti dalam simulasi lokal.** Halaman IM Japan dijalankan dalam React dan jsdom, dengan respons API buatan dan penyimpanan peramban yang dipertahankan. Sesi A menerima bab 5 dari server. Komponen dilepas dan sesi B menerima daftar kosong. B langsung menampilkan 1/25. Saat B menyelesaikan bab 1, data yang dikirim untuk B adalah `[5,1]`. Tidak ada permintaan ke akun nyata. Ini menunjukkan perilaku komponen jika data lokal masih ada ketika akun berganti, bukan bukti insiden produksi.

Penyebabnya ada di `app/im-japan/page.tsx:74–119`. Aplikasi menggabungkan daftar lokal berkunci tetap dengan data server, lalu mengirim seluruh daftar. Pola kunci tanpa identitas juga terlihat di skor terbaik JFT, beberapa tryout JLPT, catatan LPK lokal, SSW dan checklist. Modul tersebut perlu diuji satu per satu. Sesi JFT dan kuis berita sudah memberi contoh pemisahan per akun.

**Perbaikan pertama.** Tunggu identitas Clerk siap, gunakan kunci berversi per pengguna dan per organisasi jika relevan. Kosongkan state saat identitas berganti. Pisahkan data lama yang tidak jelas pemiliknya dan tawarkan impor eksplisit setelah pratinjau. Jangan otomatis mengunggahnya ke akun pertama yang masuk. Uji A → keluar → B → A di peramban yang sama, termasuk saat koneksi terputus.

### 2. Rapor LPK harus membedakan hasil latihan dan nilai yang disahkan

Nilai kuis dihitung di klien dan dikirim sebagai angka. Jalur penyimpanan menerima angka yang dibatasi 0–100. Klien menampilkan pesan berhasil setelah fetch tanpa memeriksa konfirmasi penyimpanan. Respons gagal HTTP dapat menghasilkan pesan yang keliru. Lihat `app/lpk/page.tsx:510–550` dan `app/api/lpk/records/route.ts:157–185`.

Untuk nilai yang dipakai dalam rapor, simpan versi soal dan jawaban, hitung nilai di server serta bedakan dari nilai manual pengajar. Tampilkan sukses hanya bila server mengonfirmasi penyimpanan. Jadikan organisasi dan angkatan bagian eksplisit dari kepemilikan laporan serta sertifikat. Periksa konsistensi batas organisasi pada baca, penilaian dan penerbitan sebelum ekspansi ke banyak LPK. Uji dengan dua organisasi fiktif dan skenario siswa berpindah angkatan.

## Prioritas 1 · Sinkronisasi dan laporan

1. **Satu identitas belajar.** Clerk mengidentifikasi pengguna di API progres. Jalur XP, FSRS dan kanji memanggil Supabase Auth dan berhenti jika pengguna Supabase tidak tersedia (`lib/accountSync.ts:227,252,285`, `lib/supabase.ts:1–16`). Tidak ditemukan penghubung sesi di aplikasi. Verifikasi dengan akun Clerk baru di lingkungan uji. Pindahkan catatan belajar ke API terautentikasi yang sama, pertahankan sumber materi yang dibutuhkan. XP perlu dicatat satu kali per aktivitas agar percobaan kirim ulang tidak menambah poin.
2. **Konflik dua perangkat.** POST progres mengganti seluruh JSON per pengguna dan kunci (`app/api/user/progress/route.ts:132–169`). Dua perangkat yang mulai dari bab 1 lalu menambah bab 2 dan 3 secara terpisah dapat berakhir dengan hanya salah satu tambahan. Terapkan operasi gabung di server sesuai jenis data. Pakai nilai tertinggi untuk skor terbaik, catatan per bab untuk penyelesaian, dan versi untuk perubahan yang boleh dibatalkan. Tampilkan status tertunda dan kirim ulang dengan ID operasi yang sama. Pola status awal tersedia di NewsPractice.
3. **Kelengkapan laporan.** API organisasi hanya mengambil 300 baris terbaru dan CSV memakai daftar itu (`app/api/lpk/records/route.ts:94–103`, `app/lpk/page.tsx:137–145,554–555,681–701`). Untuk 40 siswa × 10 tugas unik, 100 dari 400 baris bisa tidak ikut. Ini contoh hitung dari kode. Gunakan pengurutan stabil, paginasi dan ekspor semua halaman sesuai filter. Uji 301 dan 400 baris, termasuk waktu pembaruan sama, tanpa duplikasi.
4. **Cakupan cadangan dan dasbor.** `lib/progressBackup.ts:1–9` memuat tujuh kunci, belum mencakup progres SSW, checklist IM Japan dan riwayat adaptif JFT. Indikator akun mengikuti pembacaan server, bukan konfirmasi tiap perubahan. Tampilkan cakupan cadangan dan waktu sukses terakhir per modul. Pisahkan status lokal, tertunda dan tersinkron.
5. **Sumber materi JFT.** Daftar paket dihitung dari bank lokal, detail dapat berasal dari DB. Riwayat adaptif menyaring ID berdasarkan bank lokal. Bandingkan ID, versi dan jumlah per paket saat publikasi. Uji satu soal baru yang hanya ada di DB agar tidak menghilang dari analisis. Periksa juga peringatan build impor bernama dari `data/jftLife.json` pada `data/jftLife.ts:3`. Gunakan impor default dan verifikasi jumlah soal hasil build.

## Prioritas 2 · Kapasitas dan biaya

| Bukti | Dampak yang perlu diukur | Langkah berikutnya |
|---|---|---|
| First Load JS dari build produksi. SSW 588 kB, JFT 493 kB, LPK 397 kB, simulasi 279 kB, IM Japan 217 kB, progres 114 kB | Beban awal perangkat seluler. Angka ini bukan durasi muat atau ukuran seluruh aset | Pisahkan modul SSW per sektor dan latihan JFT per mode. Bandingkan keluaran build dan waktu interaktif di perangkat yang sama. TG2 sudah menggunakan impor dinamis di `app/ssw/page.tsx:60` |
| `lib/ragRetriever.ts:14–44,109–252` membaca 15 JSON saat pertama digunakan, lalu menelusuri korpus untuk setiap pencarian | 12.941 entri dari tiga jenis JSON, 8.458.070 byte sebelum diparsing, ditambah materi lain. Pencarian sinkron memakai waktu proses server | Ukur latensi pencarian terpisah dari Gemini. Uji indeks kata dan kanji dalam memori sebelum memutuskan layanan baru |
| `lib/postgres.ts:10–29` memakai pool maksimum 10 koneksi per proses, waktu tunggu 5 detik. Inisialisasi skema berjalan saat dibutuhkan | Jumlah koneksi bertambah bersama proses. Belum ada bukti batas ini terlampaui | Catat waktu tunggu pool, jumlah proses dan batas DB. Pindahkan perubahan skema ke migrasi berversi. Verifikasi skema aktual sebelum menghapus inisialisasi lama |
| GET semua progres mengambil seluruh payload per akun, termasuk kuis berita. Batas 65.536 byte berlaku per kunci | Ukuran respons akun tumbuh mengikuti jumlah kunci | Ambil ringkasan yang ditampilkan saja. Ukur jumlah baris dan byte per respons. Gunakan riwayat terpisah untuk jawaban |
| `lib/rateLimit.ts:29–62` membatasi berdasarkan IP dalam memori proses. Cache berita juga per proses | Banyak siswa pada satu jaringan dapat berbagi batas. Beberapa proses memiliki hitungan berbeda | Ukur respons 429 per kelas dan biaya AI per pengguna. Terapkan kuota per akun dengan penghitung bersama jika memakai beberapa proses |
| `app/api/health/route.ts:5–28` memeriksa keberadaan konfigurasi tertentu dan mengembalikan OK | Situs dapat terlihat sehat saat penyimpanan gagal | Pisahkan pemeriksaan proses dan kesiapan layanan. Tambahkan pemeriksaan DB ringan dengan batas waktu serta metrik kegagalan simpan dan pemakaian data cadangan |

**Pengukuran lokal pencarian.** Satu proses Node, fungsi `retrieveCurriculumContext(query, 4, 6)`, tanpa jaringan dan tanpa Gemini. Panggilan pertama 153,7 ms. Seratus panggilan berurutan setelah pemanasan menghasilkan median 18,4 ms dan persentil ke-95 27,7 ms. Lima pertanyaan diulang bergiliran tentang は dan が, 食べる, てください, kalimat tempat kerja, serta 駅 dan 電車. Hasil ini tidak menetapkan kapasitas pengguna serentak.

## Tahapan implementasi dan syarat selesai

1. **IM Japan sebagai uji awal.** Pisahkan penyimpanan per akun, tampilkan status penyimpanan, lalu uji dua akun satu perangkat dan satu akun dua perangkat. Akun B pada simulasi harus hanya mengirim `[1]`. Terapkan aturan sama ke catatan lokal LPK dan skor lain.
2. **Rapor dan sinkronisasi.** Uji kegagalan jaringan, pergantian organisasi, kirim ulang dan ekspor lebih dari 300 baris. Data yang diakui tersimpan harus muncul kembali di perangkat kedua. Verifikasi DB di lingkungan uji dengan identitas dan data sintetis.
3. **Riwayat jawaban.** Mulai dengan SSW dan JFT. Catat ID percobaan unik, ID pengguna dari sesi server, modul, ID dan versi soal, kompetensi, pilihan, kebenaran yang dihitung server, durasi dan waktu. Simpan ringkasan terpisah untuk dasbor. Pertahankan skor terbaik lama sebagai ringkasan. Jangan merekayasa riwayat per soal dari skor agregat.
4. **Pembelajaran adaptif.** Gunakan kembali `lib/jftAdaptive.ts` dan `lib/fsrs.ts`. Uji rekomendasi dengan kumpulan jawaban tetap, topik minim data, pengulangan dan soal baru. Ukur hasil belajar sebelum menyebut persentase sebagai prediksi kelulusan.
5. **Uji kapasitas di staging.** Simulasikan satu kelas, beberapa kelas dan jam mulai CBT serentak. Bandingkan waktu respons p50/p95, tingkat gagal simpan, 429, koneksi menunggu, memori dan biaya model. Hindari pengujian beban di produksi.

## Verifikasi yang dijalankan

Di `apps/web`, `npm run verify:reliability` melaporkan 289 soal berkas bank JLPT, 10.031 kosakata, 526 bunpou dan 2.384 kanji, nol kesalahan struktur yang diperiksa. Angka 289 tidak mencakup seluruh bank SSW dan JFT. `npm test` lulus 157 tes dalam 35 berkas. `tsc --noEmit --incremental false --pretty false` selesai dengan kode 0. Simulasi dua akun dan pengukuran pencarian dijalankan terpisah dari suite tersebut. Pemeriksaan otomatis ini tidak mengukur ketepatan seluruh isi pelajaran.
