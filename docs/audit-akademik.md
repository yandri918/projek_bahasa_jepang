# Audit akademik AI Sensei

30 Desember 2026 · Data lokal · Status **perlu perbaikan dan tinjauan pengajar**

Pemeriksaan mencakup berkas sumber, bukan salinan basis data produksi, semua variasi soal yang dibuat saat aplikasi berjalan, atau penilaian langsung oleh lembaga ujian. [Daftar temuan per ID](academic-audit.json) memuat jumlah per kelompok, pasangan yang perlu dibandingkan, serta hasil pencarian. Temuan bisa bertumpang tindih.

## Kesesuaian format

[JLPT](https://www.jlpt.jp/reference/pdf/guide_2025.pdf) menetapkan waktu per bagian. Perbandingan ini hanya mengukur jumlah menit, tanpa waktu istirahat.

| Level | Acuan per bagian | Aplikasi | Selisih |
|---|---|---:|---:|
| N1 | 110 + 55 | 165 | 0 |
| N2 | 105 + 50 | 155 | 0 |
| N3 | 30 + 70 + 40 | 140 | 0 |
| N4 | 25 + 55 + 35 | 125 | +10 |
| N5 | 20 + 40 + 30 | 90 | 0 |

Untuk N4, samakan konstanta di jlptN4Scoring.ts, petunjuk di JlptN4TryoutPanel.tsx, dan uji waktu awal. Pastikan waktu tiap bagian juga diterapkan jika mode diklaim meniru ujian. Jangan menyamakan persentase benar dengan [skor berskala JLPT](https://jlpt.jp/e/about/pdf/scaledscore_e.pdf).

[JFT-Basic](https://www.jpf.go.jp/jft-basic/e/about/) menggunakan sekitar 50 soal dalam 60 menit. Mode simulasi berisi 13, 12, 12, dan 13 soal. Mode intensif 60 soal perlu tetap dibedakan. Seluruh 1.400 penanda tinjauan kompetensi masih berstatus pending di jftCompetencies.ts. Nilai ini ditetapkan di kode, sehingga tidak membuktikan riwayat peninjauan manusia. Simpan bukti persetujuan per soal. Gunakan [JF Standard](https://www.jfstandard.jpf.go.jp/) untuk memetakan tugas komunikasi ke kemampuan yang dapat diamati. Keahlian SSW dan IM Japan perlu diperiksa terpisah terhadap acuan masing-masing bidang.

## Hasil dan tindakan

| Aspek | Bukti saat ini | Kriteria penerimaan internal |
|---|---|---|
| Arti kosakata | 9.980 dari 10.031 entri memiliki arti Indonesia. 38 kosong di N2 dan 13 di N3. | Semua makna sesuai bacaan dan konteks. Jangan menebak arti entri tanpa sumber. |
| Kanji | 2.384 karakter unik. Semua memiliki setidaknya satu bacaan. Versi lengkap dan ringan cocok. 11 tanpa Onyomi dan 395 tanpa Kunyomi. | Cocokkan bacaan dengan rujukan per karakter. Satu jenis bacaan boleh kosong. Pertahankan istilah Onyomi dan Kunyomi. |
| Tata bahasa | 683 pola memiliki rumus, arti dan penjelasan. 500 memakai penanda templat. | Periksa fungsi, pembentukan, batas pemakaian dan contoh pembanding. Templat saja tidak membuktikan kesalahan. |
| Contoh | 1.709 pasangan contoh tata bahasa. 7.362 kosakata punya contoh Jepang dan teks pendamping. 206 teks pendamping terdeteksi mengandung kata Inggris. | Pengajar memeriksa kealamian, bacaan, tingkat kesopanan, dan kesetaraan terjemahan. Teks pendamping belum tentu bahasa Indonesia. |
| Soal | 6.106 kemunculan, termasuk pemakaian ulang di LPK. Semua kunci menunjuk opsi yang ada. Satu soal memiliki opsi ganda. | Peninjau mengerjakan tanpa melihat kunci. Syarat lulus berupa tepat satu opsi benar dan tidak ada pilihan identik. |
| Pembahasan | 289 soal arsip dan 12 tes awal tanpa kolom pembahasan tetap. AI sesuai permintaan tidak dihitung sebagai pembahasan yang telah disahkan. | Tiap butir menjelaskan bukti jawaban benar dan alasan alternatif utama keliru. |
| Kesulitan | Label berkas cocok dengan level internal. Belum ada kalibrasi dengan hasil siswa. | Petakan butir ke [kompetensi level](https://www.jlpt.jp/e/about/levelsummary.html). Setelah uji coba, hitung proporsi benar dan korelasi butir dengan skor selain butir itu, per level. Tinjau korelasi negatif dan pengecoh yang tidak pernah dipilih. |
| Duplikasi | 702 kemunculan tambahan pasangan kata dan bacaan, semuanya lintas level. 16 pengulangan bentuk pola. | Tandai pengulangan terencana jika makna atau sasaran berubah. Gabungkan hanya setelah memeriksa riwayat belajar. |
| AI Sensei | Dari delapan pencarian N5, empat cocok di urutan pertama dan tujuh di tiga teratas. 日本語 hanya menemukan kanji penyusunnya. Teks acak mengembalikan empat contoh tanpa hubungan. | Pisahkan contoh umum dari sumber yang relevan. Uji permintaan tanpa bukti agar tidak mengklaim sumber. Uji jawaban model langsung secara terpisah dengan kunci rujukan pengajar. |

JLPT tidak menerbitkan daftar lengkap kata, kanji, dan pola untuk tiap level dalam sistem sekarang. Lihat [panduan JLPT, bagian Q7](https://www.jlpt.jp/e/reference/pdf/guidebook_s_e.pdf). Kriteria di atas adalah usulan kendali mutu internal.

## Sampel untuk diperiksa lebih dulu

- **n2-2023-07-m2-q10** memuat 消失 dua kali. Kunci 損失 sesuai konteks kerugian bagi perusahaan. Bandingkan dengan sumber sebelum mengubah opsi arsip.
- **200184** memuat あひら tanpa konteks. Tahan untuk penelusuran sumber. Hindari pengalihan ID siswa ke materi berbeda.
- **500174** mencampur makna 一日 yang dibaca いちにち dengan tanggal satu yang dibaca ついたち. Pisahkan makna dan bacaan. **300251** mengulang arti hari ini untuk こんにち, tetapi contoh pekerjaan rumah lebih sesuai dengan きょう.
- **200141** menerjemahkan お姉さん menjadi adik. **300542** menerjemahkan 母 sebagai buku. **201033** memuat terjemahan bahasa Inggris. Periksa ulang ketiga pasangan kalimat.
- **belajarUnitsN2N1.ts** mengelompokkan なるべく sebagai bentuk する + べく. Bedakan なるべく yang berarti sedapat mungkin dari すべく yang menyatakan tujuan.
- **ragRetriever.ts** mengambil empat contoh awal ketika tidak ada kecocokan. Jalur cadangan di api/sensei/route.ts dapat menyebut contoh ini relevan. Periksa sebelum memakai respons sebagai bukti akademik.

## Cara mengulang audit

Dari apps/web dalam PowerShell, jalankan perintah berikut. Tes biasa menjaga batas regresi saat ini. Mode ketat menolak kekosongan makna, contoh atau pembahasan, templat terdeteksi, opsi berulang dan selisih waktu. Keduanya tidak menyatakan validitas semantik.

```powershell
$env:AUDIT_OUT = "../../docs/academic-audit.json"
node node_modules/vitest/vitest.mjs run academic
$env:ACADEMIC_STRICT = "1"
node node_modules/vitest/vitest.mjs run academic
Remove-Item Env:ACADEMIC_STRICT, Env:AUDIT_OUT
```

Untuk setiap keputusan editorial, simpan ID, versi, level, kompetensi, rujukan dan halaman, jawaban independen, alasan, nama peninjau, tanggal, serta status. Jika dua peninjau berbeda pendapat, tunda pengesahan sampai pembahasan selesai.
