# AI Sensei & UBT Sensei

Ekosistem pembelajaran bahasa Jepang dan persiapan kerja ke Jepang (JFT-Basic A2, SSW / Tokutei Ginou, IM Japan, dan JLPT N5–N1) berbahasa Indonesia yang terdiri dari dua aplikasi Next.js terintegrasi:

1. **AI Sensei (`apps/web`)** — [https://www.japanesesensei.online](https://www.japanesesensei.online)
   Platform belajar lengkap: kurikulum Pemula (N5), Lanjutan (N4), Nihongo Challenge, JLPT N5–N1, JFT-Basic A2 (Tes Diagnostik, Irodori A2, Latihan Adaptif, Simulasi), SSW 6 Bidang + TG2, IM Japan, Scan Kanji, Berita NHK, AI Sensei Tutor, autentikasi Clerk, sinkronisasi progres cloud (PostgreSQL), dan pembayaran Midtrans.
2. **UBT Sensei (`apps/ubt`)** — [https://ubt.japanesesensei.online](https://ubt.japanesesensei.online)
   Portal simulasi ujian mode UBT (*Ubiquitous-Based Test*) khusus Pemula (N5), Lanjutan (N4), dan JFT-Basic dengan sistem kelas LPK/Sensei, pelacakan nilai terpusat di PostgreSQL, dan **Signed SSO** satu klik dari akun berbayar AI Sensei.

---

## Arsitektur Monorepo

```text
projek_bahasa_jepang/
├── apps/
│   ├── web/        # Platform belajar utama (www.japanesesensei.online)
│   └── ubt/        # Portal simulasi ujian UBT (ubt.japanesesensei.online)
├── db/             # Panduan & migrasi basis data
└── docs/           # PRD, laporan audit bank soal, dan daftar audio Choukai
```

---

## Fitur Utama

### 1. Platform Belajar (`apps/web`)
- **Jalur Bahasa Bertingkat:** Pemula (Minna I / N5), Lanjutan (Minna II / N4), Nihongo Challenge N4, serta Kanji, Kotoba, Bunpou, dan Simulasi JLPT N5–N1.
- **JFT-Basic A2 & Irodori:** Tes Diagnostik pemetaan kompetensi, rekomendasi bab Irodori A2 (36 bab), Latihan Adaptif, dan Simulasi CBT.
- **Persiapan Kerja Jepang:** SSW / Tokutei Ginou (Kaigo, Pengolahan Makanan, Restoran, Pertanian, Peternakan, Perhotelan + TG2), IM Japan (Kyoukasho, Matematika, Fisik, Wawancara & Psikotes), serta Karier (`Mensetsu`, `Rirekisho`, `Keigo`).
- **Alat Belajar Aktif:** Tes Awal, FSRS kosakata, Scan Kanji, Berita NHK, Tanya AI Sensei (Gemini), sinkronisasi progres lintas perangkat, serta checkout Midtrans.

### 2. Portal Simulasi Ujian (`apps/ubt`)
- **Bank Soal Terstruktur:** **63 paket** (**3.119 soal unik**: 3 paket Free Trial + 60 paket penuh @ 50 soal) di jalur Pemula, Lanjutan, dan JFT-Basic, lengkap dengan **238 soal bergambar** dan **375 audio MP3** neural Jepang (*listening* Choukai).
- **Mode Ujian & Exam Guard:** Timer hitung mundur, navigator nomor soal, *flag* ragu-ragu, batas putar audio Choukai 2×, mode **Layar Penuh**, blokir seleksi/copy/klik kanan soal, serta deteksi pindah tab/keluar layar (`tab_switches`) yang tercatat ke PostgreSQL.
- **Sistem Kelas Sensei & Peserta Mandiri:**
  - **Akses Paket:** 3 paket Free Trial terbuka gratis; 60 paket penuh terkunci dengan **Kode Kelas + Nama Siswa** (`/api/class/join`) atau **Signed SSO** dari `www.japanesesensei.online/akun` (`/api/ubt/sso` → `/api/sso`).
  - **Dashboard Sensei (`/sensei`):** Login Kode Kelas + PIN untuk melihat rekap nilai kelas, kelemahan per seksi, jumlah keluar layar per ujian, kontrol buka paket bertahap, rapor per siswa, serta **Cetak PDF Laporan Kelas / Rapor Siswa** & **Export CSV**.
  - **Riwayat Nilai Peserta (`/riwayat`):** Rekap nilai pribadi siswa, evaluasi seksi, dan Cetak PDF Rapor.
  - **Panel Admin (`/admin`):** Pembuatan dan manajemen kelas, kuota siswa, serta masa berlaku akses.

---

## Menjalankan Secara Lokal

Prasyarat: **Git**, **Node.js 22+**, **npm**, dan (opsional untuk generate ulang MP3) **Python 3.12+ / `uv`**.

### Menjalankan `apps/web`
```powershell
Set-Location apps/web
npm ci
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000).

### Menjalankan `apps/ubt`
```powershell
Set-Location apps/ubt
npm ci
npm run dev
```
Buka [http://localhost:3001](http://localhost:3001).

Untuk membangun ulang bank soal UBT (`apps/ubt/src/data/ubtPackages.json`) dari data terbaru di `apps/web`:
```powershell
Set-Location apps/ubt
npm run build:bank
```

---

## Variabel Lingkungan

| Service | Variabel Utama |
| --- | --- |
| `apps/web` | `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `DATABASE_URL`, `GEMINI_API_KEY`, `MIDTRANS_SERVER_KEY`, `NEXT_PUBLIC_MIDTRANS_CLIENT_KEY`, `UBT_SESSION_SECRET`, `NEXT_PUBLIC_UBT_URL`, `NEXT_PUBLIC_PAYWALL_ENABLED`, `ADMIN_EMAILS`, `ADMIN_API_SECRET` |
| `apps/ubt` | `DATABASE_URL`, `UBT_SESSION_SECRET`, `UBT_ADMIN_KEY`, `NEXT_PUBLIC_UBT_URL` |

> Jangan pernah menyimpan nilai kredensial atau kunci rahasia ke dalam Git. Atur seluruh variabel produksi langsung di Railway Variables.

---

## Pengujian & Build

### `apps/web`
```powershell
Set-Location apps/web
npm test
npx tsc --noEmit
npm run build
```

### `apps/ubt`
```powershell
Set-Location apps/ubt
npm test
npx tsc --noEmit
npm run build
```

---

## Deployment Railway

Proyek Railway `projek-bahasa-jepang` (`production`) menjalankan dua service terpisah dari branch `main` GitHub beserta satu database `Postgres`:
- **Service `web`** (`rootDirectory: apps/web`) → `https://www.japanesesensei.online` (`/api/health`)
- **Service `ubt`** (`rootDirectory: apps/ubt`, `targetPort: 8080`) → `https://ubt.japanesesensei.online` (`/api/health`)
