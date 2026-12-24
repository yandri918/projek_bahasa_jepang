# AI Sensei

AI Sensei membantu pelajar berbahasa Indonesia mempersiapkan JFT-Basic. Peserta dapat mengerjakan tes awal, melihat kesalahan per kompetensi, lalu membuka bab Irodori A2 yang sesuai.

[Buka aplikasi](https://web-production-e6ce1ae8.up.railway.app/) · [Masuk ke JFT-Basic](https://web-production-e6ce1ae8.up.railway.app/jft-basic) · [Status layanan](https://web-production-e6ce1ae8.up.railway.app/api/health)

## Status fitur

| Status | Fitur | Cakupan dan batasan |
| --- | --- | --- |
| **Ready** | Tes diagnostik JFT-Basic, rekomendasi Irodori A2, dan simulasi CBT internal | Peserta dapat melihat hasil per kompetensi dan membuka bab yang disarankan. Skor CBT hanya untuk latihan dan tidak menentukan kelulusan resmi. |
| **Partial/Local-only** | Penyimpanan hasil diagnostik, progres bab Irodori, dan audio menyimak | Hasil tes dan progres bab tersimpan di browser yang digunakan. Ketersediaan dan kualitas suara Jepang bergantung pada browser dan perangkat. |
| **Planned** | Jalur belajar lengkap JLPT N5–N1 dan sinkronisasi server penuh | Rencana pengembangan mencakup penyempurnaan materi JLPT yang sudah ada dan sinkronisasi seluruh progres belajar antarperangkat. |

## Mulai belajar

1. Masuk dengan akun Clerk, buka **JFT-Basic**, lalu pilih **Tes Diagnostik**.
2. Kerjakan 20 soal tanpa batas waktu. Setiap bagian berisi lima soal. Pastikan perangkat mendukung suara Jepang untuk latihan menyimak.
3. Di halaman hasil, buka ulasan jawaban yang salah. Pertanyaan dan pilihan jawaban menggunakan bahasa Jepang. Ulasan menjelaskan jawaban dalam bahasa Indonesia.
4. Pilih **Pelajari bab** atau **Ulangi bab** untuk membuka materi. Gunakan **Kembali ke hasil diagnostik** untuk memilih rekomendasi lain atau latihan per bagian.

Contohnya, jika peserta keliru membaca 信号 atau membedakan 橋 dan 箸 dalam petunjuk arah, aplikasi menyarankan **Irodori A2-1 Bab 6**. Kedua kesalahan muncul dalam satu rekomendasi dengan tugas yang berbeda.

### Cara kerja rekomendasi

Tes memilih satu soal dari setiap pasangan dalam kumpulan 40 soal. Jika tes diulang, aplikasi menggunakan alternatif dari sesi sebelumnya. Progres dan hasil terakhir tersimpan di browser untuk akun tersebut. Menghapus data situs dapat menghilangkan hasil lokal.

Rekomendasi menggunakan pemetaan soal ke bab yang disusun dalam proyek. Sistem mengutamakan bagian dengan nilai terendah, lalu bab yang mencakup lebih banyak kesalahan. Jika keduanya sama, bab yang belum selesai didahulukan. Halaman menampilkan hingga tiga rekomendasi utama dan menyediakan daftar sisanya. Jika semua jawaban benar, peserta dapat langsung berlatih atau mengikuti simulasi.

### Latihan adaptif

Pilih **Bank Latihan → Latihan Adaptif** untuk sesi campuran berisi 10 soal. Dari hasil diagnostik, pilih satu bagian untuk latihan terfokus. Jika masuk dari bab Irodori yang direkomendasikan, soal pertama mengikuti kompetensi dari kesalahan pertama yang terkait dengan bab tersebut.

Setiap soal utama memiliki satu dari 16 label kompetensi internal. Aplikasi menggabungkan hasil diagnostik terakhir yang tersedia dengan riwayat latihan, lalu menimbang hingga lima jawaban terbaru per kompetensi dalam tiap bagian. Kesalahan meningkatkan prioritas latihan. Aplikasi menyelingi keterampilan lain dan menghindari pengulangan naskah dalam satu sesi. Seluruh 40 alternatif soal diagnostik dikecualikan dari latihan adaptif.

Riwayat latihan menyimpan hingga 500 jawaban yang sudah diperiksa di browser per akun. Sesi aktif berakhir saat peserta meninggalkan menu. Label kompetensi dan asal seri soal masih perlu ditinjau oleh pengajar.

### Tanya AI Sensei

Setelah memeriksa jawaban atau mengumpulkan tes, buka **Tanya AI Sensei** di ulasan diagnostik, paket latihan, latihan adaptif, Trial Irodori, atau CBT. Pilih kosakata, tata bahasa, perbandingan pilihan, contoh kalimat, atau tulis pertanyaan hingga 400 karakter.

Saat peserta bertanya, server mengirim konteks soal, jawaban peserta, kunci, dan pertanyaan ke Gemini. Setiap pertanyaan diproses secara mandiri. Jika Gemini tidak tersedia, panel menampilkan pembahasan bank soal dengan label sumbernya. **Latihan serupa** memakai soal lain dari bank utama dan tidak mengubah nilai sesi.

## Materi JFT-Basic

| Bagian | Soal utama | Paket latihan |
| --- | ---: | ---: |
| 文字と語彙 · Huruf dan kosakata | 250 | 10 |
| 会話と表現 · Percakapan dan ungkapan | 250 | 10 |
| 聴解 · Menyimak | 250 | 10 |
| 読解 · Membaca | 250 | 10 |
| **Total** | **1.000** | **40** |

- **Irodori A2** memuat 36 bab dalam dua buku, A2-1 dan A2-2.
- **Trial Irodori** berisi 60 soal terpisah. Soal diagnostik dan simulasi CBT diambil dari bank utama.
- **Simulasi CBT** menyediakan mode simulasi ujian (50 soal) dan latihan intensif (60 soal dengan navigasi bebas). Keduanya berlangsung 60 menit. Dalam simulasi ujian, bagian yang sudah ditutup terkunci. Soal menyimak dikerjakan berurutan dengan maksimal dua pemutaran per soal. Uji suara Jepang di browser sebelum mulai.
- **Pemulihan sesi** menggunakan penyimpanan lokal per akun di browser yang sama. Waktu tetap berjalan saat halaman ditutup. Jika waktu habis saat halaman tertutup, hasil dihitung saat peserta kembali ke CBT.
- **Skor Simulasi** menggunakan skala internal. Target 200/250 adalah target latihan internal. Skor belum dikalibrasi terhadap ujian resmi dan tidak menentukan kelulusan.
- **Listening** memakai sintesis suara Jepang dari browser. Kualitas suara dapat berbeda antarperangkat. Beberapa pertanyaan berbagi naskah yang sama.

Bank soal memadukan materi bawaan proyek dan soal pengembangan berbantuan AI. Validasi linguistik seluruh butir oleh pengajar masih diperlukan. Rujukan untuk mempelajari format ujian dan kurikulum tersedia di [Japan Foundation](https://www.jpf.go.jp/jft-basic/e/about/) dan [Irodori](https://www.irodori.jpf.go.jp/).

## Menjalankan aplikasi secara lokal

Gunakan Git, Node.js 22 LTS, dan npm. Aplikasi Next.js berada di `apps/web`. Jalankan perintah berikut di PowerShell.

```powershell
git clone https://github.com/yandri918/projek_bahasa_jepang.git
Set-Location projek_bahasa_jepang/apps/web
npm ci
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
```

Isi `.env.local` sesuai [contoh konfigurasi](apps/web/.env.example). Gunakan kredensial pengembangan dan jangan menyimpan nilai rahasia di Git.

| Fitur | Variabel lingkungan |
| --- | --- |
| Autentikasi halaman belajar | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `NEXT_PUBLIC_CLERK_SIGN_IN_URL`, `NEXT_PUBLIC_CLERK_SIGN_UP_URL` |
| PostgreSQL | `DATABASE_URL` |
| Integrasi Supabase | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY` |
| AI Sensei | `GEMINI_API_KEY` |
| Administrasi | `ADMIN_EMAILS`, `ADMIN_API_SECRET` |

Lihat [panduan basis data](db/README.md) dan [migrasi](db/migrations/) untuk fitur yang menggunakan penyimpanan server. Bank soal JFT-Basic dan pemetaan rekomendasi tersedia langsung dalam kode.

```powershell
npm run dev
```

Buka [localhost:3000](http://localhost:3000), lalu masuk untuk mengakses [modul JFT-Basic](http://localhost:3000/jft-basic).

## Pengujian dan build

Jalankan dari `apps/web`.

```powershell
npm test -- jft
npm test
npx tsc --noEmit
npm run build
npm start
```

Untuk memeriksa alur rekomendasi, selesaikan tes dengan satu jawaban salah. Pastikan tombol rekomendasi membuka buku dan bab yang tepat. Kembali ke hasil, muat ulang halaman, lalu periksa apakah hasil tetap tersedia.

## Peta kode

| Kebutuhan | Berkas |
| --- | --- |
| Navigasi dan materi | [Halaman JFT-Basic](apps/web/src/app/jft-basic/page.tsx) |
| Bank soal dan teks Jepang | [jftBasicData.ts](apps/web/src/data/jftBasicData.ts), [jftJapanese.ts](apps/web/src/data/jftJapanese.ts) |
| Pemilihan soal dan hasil diagnostik | [jftDiagnostic.ts](apps/web/src/lib/jftDiagnostic.ts), [JftDiagnostic.tsx](apps/web/src/components/JftDiagnostic.tsx) |
| Pemetaan kesalahan dan isi bab | [jftRecommendations.ts](apps/web/src/lib/jftRecommendations.ts), [irodoriA2Data.ts](apps/web/src/data/irodoriA2Data.ts) |
| Penilaian simulasi | [jftCbtScoring.ts](apps/web/src/lib/jftCbtScoring.ts) |
| Uji otomatis | [Direktori tes](apps/web/src/__tests__/) |

Jika mengganti soal diagnostik, perbarui pasangan ID, pemetaan bab, dan pengujian rekomendasi bersama-sama. Periksa juga pilihan Jepang dan kunci setelah mengubah urutan opsi.

## Deployment Railway

Layanan `web` di lingkungan `production` terhubung ke cabang `main` GitHub. Push ke cabang ini memicu deployment otomatis. Atur variabel produksi di Railway. Setelah build, cocokkan commit deployment dengan GitHub dan periksa [endpoint kesehatan](https://web-production-e6ce1ae8.up.railway.app/api/health).

Respons HTTP 200 dengan `status: ok` menunjukkan aplikasi merespons. Indikator Gemini dan Supabase hanya memeriksa keberadaan konfigurasi. Untuk memverifikasi fitur belajar, masuk melalui browser dan uji alur diagnostik.
