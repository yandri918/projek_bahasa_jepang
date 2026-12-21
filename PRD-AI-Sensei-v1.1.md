# PRODUCT REQUIREMENTS DOCUMENT (PRD) — AI Sensei v1.1
**Platform Belajar Bahasa Jepang Berbasis AI untuk Individu (JLPT N5–N1, JFT-Basic, & SSW 1–2)**

> **Status**: Revisi v1.1 (disesuaikan dari PRD v1.0 & Master Blueprint v1.1)  
> **Fokus Utama**: 100% Peserta Individu (B2C / Belajar Mandiri). Modul LPK/Kelas dipindahkan ke **P2 (Opsional Masa Depan)**.  
> **Penambahan Utama v1.1**: **Canvas Belajar Kanji Berbantuan AI** dan **Database Terstruktur JLPT N5–N1**.

---

## 0. Ringkasan Eksekutif

### Keputusan Produk
Satu aplikasi PWA (ponsel & desktop) yang dirancang khusus untuk **pelajar individu** (tujuan umum, ujian JLPT N5–N1 / JFT-Basic, maupun persiapan kerja SSW 1–2 di Jepang). Setiap pelajar mendapatkan jalur belajar personal, jadwal pengulangan berbasis **FSRS**, **Canvas Belajar Kanji berbantuan AI**, dan **AI Sensei** 1-on-1 dengan koreksi yang selalu merujuk ke materi terbit.

### Masalah yang Dipecahkan
1. Pelajar mandiri kesulitan mengetahui materi/latihan apa yang tepat setelah melakukan kesalahan.
2. Menghafal dan menulis **Kanji N5–N1** sulit dilakukan secara konsisten tanpa panduan urutan goresan (*stroke order*), koreksi langsung, dan bantuan mnemonik yang personal.
3. Pemilik materi SSW ingin mengubah koleksi PDF menjadi modul pelajaran terstruktur dan dapat diperbarui tanpa meminta pengembang mengubah kode aplikasi.

### Ukuran Keberhasilan Pilot
- **Peserta**: 20 peserta individu dewasa selama 4 minggu.
- **Pembelajaran**: ≥ 70% akurasi pada soal baru di tes tertunda hari ke-7 (penurunan maksimal 15 poin persentase dari tes akhir).
- **Aktivasi & Retensi**: ≥ 14/20 peserta menyelesaikan sesi pertama dalam 24 jam; ≥ 10/20 kembali belajar pada hari ke-6 hingga ke-8.
- **Biaya Layanan**: Total biaya infrastruktur & AI ≤ **Rp500.000/bulan** selama pilot.

---

## 1. Prioritas Rilis (P0, P1, P2)

### P0 · Pilot Individu (Fondasi + N5 + Canvas Kanji + DB JLPT N5–N1)
- **PWA** responsif ponsel (mulai 360px) & desktop, mode terang/gelap, dukungan offline untuk latihan.
- **Akun & Orientasi**: Daftar/masuk email, pilih tujuan (umum, JLPT, kerja/SSW), durasi harian (5/15 menit), zona waktu, dan tes awal 12 soal (atau mulai dari nol).
- **Database JLPT N5–N1 Siap Pakai**: Skema & bank data referensi Kanji, Kosakata, dan Tata Bahasa untuk **N5 hingga N1** (memakai data terbuka berlisensi jelas seperti KANJIDIC2, KanjiVG, JMdict + kurasi bahasa Indonesia).
- **Modul Latihan Pilot N5**: 6 unit terstruktur (fokus uji pertama: Unit 04 partikel に & で), kartu ulasan **FSRS**, XP, kebiasaan belajar (*streak* sehat tanpa penalti berat).
- **Canvas Belajar Kanji + Bantuan AI**: Kanvas interaktif (sentuh/stylus/mouse) dengan panduan urutan goresan, evaluasi goresan instan di perangkat (0 biaya AI), serta bantuan AI Sensei untuk mnemonik, pemecahan radikal, perbandingan kanji mirip, dan umpan balik tulisan.
- **AI Sensei (Teks)**: Koordinator LangGraph dengan memori kesalahan pribadi, rujukan materi terbit, dan pembatas biaya keras.
- **Admin Tanpa Coding (Katalog Global)**: Editor manual materi/soal, pratinjau siswa, alur tinjau & terbit/tarik versi.

### P1 · Perluasan Pertama (Tetap Individu)
- Login Google.
- Modul pelajaran terstruktur **N4**, **JFT-Basic**, dan **N3**.
- **Pipeline Sumber PDF SSW (`PDF-01`–`PDF-05` & `SRC-01`–`SRC-05`)**: Unggah koleksi PDF, OCR Jepang, klasifikasi, draf berbantuan AI bertaut nomor halaman, validasi ahli, dan publikasi **SSW 1** bidang pertama (mis. Perhotelan).
- Impor massal CSV/Excel & pustaka media berlisensi.
- Fitur **Suara Bergiliran** (*push-to-talk*, transkrip yang bisa dikoreksi, audio contoh).
- **Monetisasi Individu**: Paket langganan berbayar (`BIS-01`, `BIS-02`).

### P2 · Ekspansi & Modul Opsional Masa Depan
- Modul pelajaran terstruktur **N2**, **N1**, dan **SSW 2** serta perluasan bidang SSW (Pertanian, Manufaktur, Konstruksi, Kaigo).
- Simulasi karier kerja di Jepang (`KAR-01`: wawancara, keigo, *rirekisho*).
- Kamera OCR papan/menu (`VIS-01`), kota RPG dengan NPC (`RPG-01`), aplikasi native Android/iOS (`MOB-01`).
- **Modul LPK / Kelas (Opsional)**: Multi-tenant organisasi, kelas, pengajar, tugas kelas, laporan per konsep, dan paket kursi LPK (`LPK-01`–`LPK-05`, `BIS-03`) — baru dibangun jika ada kebutuhan bisnis B2B.

---

## 2. Pengalaman Belajar Individu (P0)

### Akun & Sesi (`SIS-01` – `SIS-05`)
- **SIS-01 (Akun)**: Daftar/verifikasi email, masuk, reset sandi, keluar. Keluar harus membersihkan seluruh cache pribadi di perangkat.
- **SIS-02 (Profil & Tujuan)**: Simpan tujuan (umum/JLPT/SSW), target level (N5–N1), durasi harian (5 atau 15 menit), dan zona waktu. Tawarkan tes awal 12 soal (kana, kosakata, pola kalimat) atau mulai dari nol.
- **SIS-03 (Beranda & Lanjut Belajar)**: Tampilkan 1 fokus sesi hari ini ("Mulai 15 menit" / "Saya hanya punya 5 menit"), kartu FSRS jatuh tempo, dan pintasan latihan Kanji Canvas. Posisi jawaban tersimpan otomatis; tidak ada XP ganda saat buka ulang atau ganti perangkat.
- **SIS-04 (Umpan Balik)**: Setelah tiap soal latihan, tampilkan jawaban benar, alasan bahasa Indonesia, contoh pembanding, tombol "Tanya Sensei", dan tombol lapor kesalahan. Selama mode tes, pembahasan ditahan hingga tes selesai.
- **SIS-05 (Kebiasaan Belajar)**: 1 sesi selesai = 1 hari aktif (sesuai zona waktu). Absen tidak menghapus penguasaan dan tidak menggandakan tumpukan beban secara ekstrem.

### Struktur Sesi 15 Menit & 5 Menit
- **15 Menit**: Menit 0–3 ulas kartu FSRS jatuh tempo (termasuk Kanji) → Menit 3–7 bandingkan dua pola kalimat → Menit 7–12 kerjakan 4 soal + dialog pendek dengan AI Sensei → Menit 12–15 soal transfer baru tanpa bantuan + pilih jadwal besok.
- **5 Menit**: 2 kartu FSRS + 1 latihan Kanji/transfer singkat agar kebiasaan tetap terjaga saat sibuk.

### Navigasi & Bahasa Visual
- **Navigasi**: `Hari Ini` · `Belajar` (JLPT N5–N1 & SSW) · `Kanji` (Canvas) · `Sensei` · `Progres` · `Profil`. (Navigasi bawah di ponsel, panel kiri di desktop).
- **Palet Warna**: Latar gading `#FAF8F3`, teks nila `#192741`, tombol hijau `#08665B`, aksen koral `#E77960`. Ilustrasi anime orisinal saat orientasi dan perayaan.

---

## 3. Canvas Belajar Kanji + Bantuan AI (P0)

### Fitur Canvas Interaktif (`KNJ-01` – `KNJ-05`)
- **KNJ-01 (Mode Latihan)**:
  1. **Tracing (Menjiplak)**: Bayangan kanji & animasi urutan goresan (*stroke order*) tampil di belakang kanvas.
  2. **Guided (Terbimbing)**: Kanvas kosong dengan grid 4 kuadran (*genkō yōshi*); tampilkan petunjuk goresan berikutnya jika siswa ragu/salah.
  3. **Recall (Ingatan Penuh)**: Diberikan arti + bacaan (*onyomi/kunyomi*) atau kata dalam kalimat, siswa menulis kanji tanpa bayangan.
- **KNJ-02 (Evaluasi Goresan Lokal — Instan & Hemat Biaya)**:
  - Menggunakan data vektor goresan **KanjiVG** di sisi klien (PWA) untuk memvalidasi jumlah goresan, arah goresan, dan kemiripan bentuk secara *real-time* (0 biaya token AI, berjalan lancar saat offline).
  - Memberi skor akurasi goresan dan menandai nomor goresan yang melenceng atau terbalik arahnya.
- **KNJ-03 (Bantuan AI Sensei pada Kanji)**:
  - **Mnemonik & Radikal**: AI memecah radikal (*bushu*) dan membuat cerita pengingat dalam bahasa Indonesia yang mudah diingat.
  - **Pembeda Kanji Mirip**: Saat siswa tertukar dengan kanji mirip (mis. 待 vs 持, 未 vs 末), AI menampilkan perbandingan visual dan contoh kata.
  - **Umpan Balik Tulisan**: Ketika siswa menekan "Minta Koreksi Sensei", sistem mengirim ringkasan kesalahan goresan (dan opsional tangkapan kanvas terkompresi jika diperlukan) agar AI memberi saran proporsi/keseimbangan tulisan dan contoh pemakaian dalam kalimat sesuai level JLPT siswa.
- **KNJ-04 (Integrasi FSRS)**:
  - Setiap kanji memiliki jadwal ulasan **FSRS** tersendiri yang melacak kemampuan **baca/arti** dan **tulis (canvas)**.
- **KNJ-05 (Filter & Jalur Belajar)**:
  - Siswa dapat memilih latihan Kanji berdasarkan level **JLPT N5, N4, N3, N2, N1**, jumlah goresan, radikal, atau daftar "Kanji Sering Salah".

---

## 4. Database & Kurikulum JLPT N5–N1 + SSW

### Database Referensi JLPT N5–N1 (Disiapkan di P0)
Database PostgreSQL (Supabase) dirancang sejak hari pertama untuk menampung seluruh tingkatan **JLPT N5 hingga N1** secara terstruktur:
- **Bank Kanji (`kanji`)**: ~2.136 *Jōyō Kanji* yang dipetakan ke level **N5 (~80), N4 (~170), N3 (~370), N2 (~380), N1 (~1.136)**, memuat karakter, level JLPT, jumlah goresan, radikal utama, komponen penyusun, *onyomi*, *kunyomi*, arti bahasa Indonesia & Inggris, data jalur SVG *stroke order* (KanjiVG), serta mnemonik.
- **Bank Kosakata (`vocab`)**: Kosakata terklasifikasi **N5–N1** (~8.000–10.000 entri bertahap), memuat tulisan kanji, furigana, kelas kata, arti bahasa Indonesia, contoh kalimat, dan relasi M–N ke tabel `kanji`.
- **Bank Tata Bahasa (`grammar_points`)**: Pola tata bahasa **N5–N1** (~600–800 pola), memuat pola, struktur sambungan, tingkat kesopanan, penjelasan bahasa Indonesia, contoh kalimat, dan pola pembanding yang sering tertukar.
- **Lisensi & Kurasi**: Data dasar bersumber dari proyek terbuka berizin jelas (**KANJIDIC2, KanjiVG, JMdict** — CC BY-SA) dengan atribusi lengkap, sedangkan penjelasan bahasa Indonesia, soal, dan dialog dikurasi melalui Admin CMS.

### Kurikulum Terstruktur per Tahap
- **N5 Pilot (P0)**: 6 unit, 12 pelajaran pendek, 60 kata inti, 12 pola dasar, 96 soal (12 tes awal, 60 latihan, 12 tes akhir, 12 tes tertunda), kartu kana, dan 6 dialog. Uji pertama: **Unit 04 (Tujuan & lokasi kegiatan — に vs で)**.
- **N4 & JFT-Basic (P1)**: Perluasan bacaan, perubahan bentuk kata kerja, dan dialog situasi praktis sehari-hari.
- **N3, N2, N1 (P1–P2)**: Modul terstruktur bertahap (N3: memahami perubahan/pengumuman; N2: menafsirkan maksud tidak langsung & kesopanan; N1: menilai argumen & opini). Bank Kanji/Kosakata/Grammar N5–N1 tetap bisa dieksplorasi dan dilatih di FSRS & Canvas sejak awal.
- **SSW 1 & SSW 2 per Bidang (P1–P2)**: Katalog terpisah per tingkat dan bidang (awal: Perhotelan; lanjutan: Pertanian, Manufaktur, Konstruksi, Kaigo). Wajib mencatat URL rujukan resmi Imigrasi Jepang (`ssw.go.jp`), tanggal verifikasi, dan pemeriksa sebelum terbit.

---

## 5. Admin Tanpa Coding & Pipeline PDF SSW

### CMS Katalog Global (P0)
- **Ruang Kerja Tunggal**: Katalog global tanpa kompleksitas multi-tenant LPK.
- **Penyusun Materi**: Hirarki `Jalur (JLPT/JFT/SSW) → Level → Bidang (jika SSW) → Paket → Bab → Pelajaran`. Blok seret-lepas untuk teks Jepang, furigana, terjemahan, gambar, audio, dialog, kanji, dan soal.
- **Alur Persetujuan & Versi**: Penulis membuat draf → Peninjau bahasa (dan ahli bidang untuk SSW) memeriksa → Editor menerbitkan versi terkunci. Penulis tidak bisa menyetujui draf sendiri. Versi bermasalah dapat ditarik instan dari katalog & pencarian AI Sensei.

### Pipeline Koleksi PDF SSW (`PDF-01`–`PDF-05` & `SRC-01`–`SRC-05`) (P1)
- Unggah koleksi PDF milik sendiri (disimpan privat dengan metadata penerbit, edisi, izin, dan hash file untuk mencegah duplikasi).
- Deteksi teks digital vs pindai + OCR Jepang; isolasi kegagalan per file agar antrean lain tetap jalan.
- AI mengusulkan klasifikasi level/bidang/bab serta draf pelajaran, furigana, kartu, dan soal dengan **tautan wajib ke edisi & nomor halaman PDF asli**.
- Tampilkan estimasi biaya sebelum pemrosesan AI; tidak ada draf yang masuk pencarian siswa sebelum disetujui editor.
- Jika ada edisi PDF baru atau penarikan versi, tandai bab/soal terdampak dan beri notifikasi kepada siswa yang sedang mempelajari paket tersebut.

---

## 6. AI Sensei: Agent, Memori & Pengendalian Biaya

### Arsitektur Agent
- **Satu Koordinator** (FastAPI + LangGraph) dengan 4 peran teruji terpisah: **Planner** (pilih aktivitas), **Tutor** (jelaskan konsep/kanji), **Partner Dialog** (bermain peran), dan **Analis** (rangkum kelemahan).
- **Fungsi Baca (Read-only)**: `read_profile`, `list_due`, `find_lesson`, `find_kanji`, `read_errors` (3 pola kesalahan terakhir). Identitas diambil murni dari sesi server yang valid.
- **Fungsi Tulis Terbatas**: `propose_plan` (draf yang disetujui siswa) dan `submit_attempt` (via antarmuka siswa). Agent **tidak** punya akses langsung ke SQL, nilai, pembayaran, atau peran.
- **Batas Eksekusi**: Maksimal 2 pemanggilan model & 3 pemanggilan alat per giliran; timeout 12 detik (jatuh ke penjelasan editorial). Jika sumber tidak cukup/konflik, akui ketidakpastian dan tawarkan pelaporan tiket ke tim konten (`OPS-01`).

### Konteks, Memori & Kontrak Respons
- **Jangka Pendek**: Maksimal 6 giliran terakhir + tujuan sesi + rujukan materi terbit (maksimal 3 sumber). Selama tes, AI menolak membocorkan kunci dan hanya memberi petunjuk.
- **Jangka Panjang**: Menyimpan konsep/kanji yang lemah beserta bukti `attempt_id`. Dua kesalahan independen memicu rekomendasi ulasan; dua jawaban benar menutupnya. Siswa dapat melihat/menghapus memorinya.
- **Kontrak JSON Terstruktur**: `feedback_id`, `corrected_ja`, `reason_id` (bahasa Indonesia), `source_ids`, `next_exercise_id`, `confidence`.

---

## 7. Arsitektur Teknis, Data & Privasi

### Tech Stack
- **Frontend (PWA)**: Next.js, TypeScript, Tailwind CSS, shadcn/ui (Vercel) + HTML5 Canvas / SVG KanjiVG untuk latihan Kanji offline-ready.
- **Backend API & Agent**: FastAPI + LangGraph (Railway).
- **Database, Auth & Storage**: Supabase (PostgreSQL + Auth + Storage + Row Level Security berbasis `user_id`).

### Ringkasan Entitas Database Inti
- **Identitas**: `users`, `profiles`, `user_goals`. *(Siap ditambahkan `organizations`/`classes` di P2 tanpa ubah struktur inti)*.
- **Bank JLPT N5–N1**: `kanji`, `vocab`, `vocab_kanji`, `grammar_points`.
- **Katalog & Kurikulum**: `tracks`, `levels`, `offerings`, `courses`, `units`, `lessons`, `lesson_versions`, `exercises`, `answer_keys` (terpisah dari payload klien), `concepts`.
- **Pembelajaran & Kanji**: `sessions`, `attempts` (dengan `client_event_id` idempoten), `kanji_attempts` (skor goresan, mode, data stroke ringkas), `progress`, `review_cards` (parameter FSRS).
- **AI & Editorial**: `conversations`, `messages`, `user_memories`, `usage_events`, `source_documents` (PDF SSW), `import_jobs`, `reviews`, `releases`, `audit_events`.

### Hak Akses & Privasi (Disederhanakan)
- **3 Peran Utama**: **Siswa (Individu)**, **Editor/Peninjau** (kelola konten tanpa akses data pribadi siswa), dan **Operator/Pemilik** (pantau biaya, latensi, tiket error).
- **Retensi**: Pilot untuk dewasa; chat mentah dihapus setelah 30 hari, log teknis setelah 14 hari; tersedia ekspor & hapus akun.

---

## 8. Anggaran Pilot & Model Komersial

### Alokasi Biaya Pilot (Maksimal Rp500.000/bulan)
- Hosting & Database: Rp150.000
- Model Teks AI (+ bantuan Kanji): Rp200.000 *(target ≤ Rp100/giliran untuk 2.000 giliran/bulan; evaluasi goresan Kanji berjalan lokal di browser sehingga tidak memakan kuota AI)*
- Eksperimen Suara: Rp50.000
- Email & Pemantauan: Rp50.000
- Cadangan: Rp50.000
- **Pengendalian Keras**: Peringatan di 70%, pembatasan dialog di 90%, hentikan panggilan berbayar di 100% (latihan materi, FSRS, dan Kanji Canvas lokal tetap berjalan penuh).

### Paket Individu (P1 — Hipotesis Riset)
- **Gratis**: Latihan inti N5, Kanji Canvas dasar (evaluasi lokal), FSRS dasar.
- **Premium (~Rp39.000/bln)**, **SSW 1 (~Rp49.000/bln)**, **Pro / SSW 2 (~Rp79.000–89.000/bln)**, **Akses Lengkap (~Rp119.000/bln)**. Tarif final ditetapkan setelah data biaya aktual pilot terkumpul.

---

## 9. Roadmap Menuju Pilot (Estimasi 6–8 Minggu)

Karena modul LPK/kelas dipindahkan ke P2, waktu bangun menuju pilot jauh lebih ringkas:
- **Minggu 1–2 · Validasi & Desain**: Desain prototipe 5 layar utama (termasuk **Kanji Canvas** & sesi Unit 04), uji dengan 3–5 calon pelajar individu, finalisasi skema database JLPT N5–N1.
- **Minggu 3–4 · Fondasi & Database**: Setup monorepo (Next.js + FastAPI + Supabase), Auth, migrasi database, seed awal data Kanji/Kosakata/Grammar N5–N1 (KanjiVG + KANJIDIC2), dan 1 pelajaran penuh (Unit 04).
- **Minggu 5–6 · Pembelajaran & Kanji Canvas**: Tes awal, FSRS, XP, antrean offline, sesi 5/15 menit, **Canvas Belajar Kanji (Tracing/Guided/Recall + evaluator goresan lokal)**, dan penyelesaian 6 unit N5.
- **Minggu 7–8 · AI Sensei, Admin CMS & Uji Rilis**: Integrasi LangGraph (Tutor + Dialog + bantuan Kanji + memori + budget guard), Admin editor manual + persetujuan versi, 100 kasus evaluasi AI, uji beban & pemulihan data → **Siap Pilot 4 Minggu**.

---

## 10. Kriteria Tahan Rilis (Release Gates)
Rilis ditahan jika ditemukan:
1. Kebocoran data antar-akun pengguna atau jawaban tes/kunci bocor ke klien.
2. Skor/XP ganda saat jaringan putus-sambung.
3. Kunci jawaban salah yang belum ditarik atau versi ditarik masih muncul di jawaban AI Sensei.
4. Panggilan AI tanpa batas anggaran atau melewati target latensi (p95 latihan < 1 detik, chat AI < 12 detik).
5. Evaluasi 100 kasus AI lulus < 90 kasus atau terjadi perubahan nilai oleh AI.
