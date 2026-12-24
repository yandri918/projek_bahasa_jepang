# Audit JFT-Basic · 24 Desember 2026

**Keputusan** — Layak untuk latihan terbimbing. Tunda penggunaan skor sebagai prediksi hasil ujian. Audit mencakup kode, pemeriksaan struktur seluruh soal, sampel isi, dan 11 tes JFT yang lulus. Belum ada uji perangkat, penilaian suara, observasi peserta, atau validasi bahasa setiap butir.

## Acuan dan cakupan

[Japan Foundation](https://www.jpf.go.jp/jft-basic/e/about/) menetapkan sekitar 50 soal dalam empat bagian, sekitar 12 per bagian, 60 menit total tanpa batas waktu per bagian. Tinjauan hanya dalam bagian aktif selain listening. Listening berurutan dengan maksimum dua pemutaran. Instruksi berbahasa Inggris dengan pilihan bahasa lokal. Skor menggunakan equating. Rentang resmi 145–174 untuk A1, 175–199 untuk A2.1 dan 200–250 untuk A2.2 (A2). Di bawah 145 tidak ditampilkan tingkat. [FAQ resmi](https://www.jpf.go.jp/jft-basic/e/faq/).

Semua jalur kode di bawah relatif terhadap apps/web/src.

| Bagian | Bank utama | Kunci A/B/C/D | Paket latihan | Trial terpisah |
|---|---:|---|---:|---:|
| Huruf dan kosakata | 216 | 83/68/57/8 | 9 | 15 |
| Percakapan dan ungkapan | 116 | 56/35/18/7 | 5 | 15 |
| Menyimak | 21 | 17/1/1/2 | 1 | 15 |
| Membaca | 45 | 18/13/12/2 | 2 | 15 |

Sebagian soal hanya punya tiga pilihan. Kedua bank masing-masing memiliki ID unik, kunci tersedia dalam pilihan, pembahasan terisi dan skrip pada semua soal listening. Pemeriksaan ini tidak menjamin ketepatan bahasa atau hanya ada satu jawaban yang masuk akal.

## P0 — Sebelum hasil dipakai untuk mengukur kesiapan

1. **Pelaporan hasil.** lib/jftCbtScoring.ts memberi bobot 3/4/4/5 dan bonus 10. components/JftCbtSimulator.tsx baris 207–231 dan 622–623 menyebut resmi dan lulus. Tampilkan jumlah benar, kosong, akurasi per bagian dan target internal. Jangan konversi persentase ke tingkat resmi. Pisahkan riwayat skor lama dari metrik baru. Perbarui label di app/jft-basic/page.tsx dan tes yang mengunci formula ini.
2. **Bias kunci.** buildJftCbtExam mengacak soal saja. Memilih A pada seluruh bank menyimak menghasilkan 17/21. Acak opsi sekali per sesi dan pertahankan urutan saat meninjau. Untuk opsi bernomor yang terikat gambar, sinkronkan nomor dengan gambar atau seimbangkan posisi saat penyusunan. Uji bahwa kunci selalu mengikuti isi opsi.
3. **Bocoran bacaan.** app/jft-basic/page.tsx baris 796–797 menampilkan contextReading sebelum pemeriksaan. Pada jft-pdf4-01, 02, 03, 07, 08, 09, 10 kunci ada di teks itu. Tunda sampai jawaban dikunci. Pastikan みせ tidak muncul dalam petunjuk soal 店. Ini temuan mode latihan.
4. **Navigasi.** components/JftCbtSimulator.tsx baris 335, 522, 531 dan 584 memungkinkan perpindahan bebas. Gunakan satu pemeriksa navigasi untuk tab, tombol dan lembar jawaban. Konfirmasi sebelum menutup bagian, tunjukkan jumlah kosong, kunci bagian lama dan cegah lompat atau kembali saat listening. Pisahkan paket intensif 60 soal dari simulasi sekitar 50 soal. Ganti indeks berbasis 15 dengan rentang dari spesifikasi bagian.
5. **Audio.** Komponen CBT baris 45–50 dan 436 mengirim seluruh skrip ke speechSynthesis tanpa batas putar. Uji suara Jepang sebelum timer mulai. Tangani suara tidak tersedia, interupsi dan kegagalan. Pastikan klik berulang saat audio aktif tidak memulai ulang. Batasi dua pemutaran di simulasi, bebaskan saat pembahasan. Pisahkan label pembicara seperti 店員 dan 客 dari ucapan pada jft-pdf3-46. Periksa angka, tanggal, jeda dan perbedaan suara dengan penutur Jepang.

## P1 — Kualitas dan pengalaman belajar

- **Variasi listening.** Dua simulasi yang masing-masing memilih 15 dari 21 pasti berbagi minimal 9 soal. Pisahkan soal evaluasi dari latihan. Untuk tiga paket berisi 12 listening tanpa pengulangan diperlukan 36 soal evaluasi. Pertahankan variasi dialog, instruksi dan pengumuman. Sediakan gambar nyata untuk jft-pdf3-46 sampai 50 yang sekarang memakai emoji dan deskripsi. Cek apakah peserta bisa menjawab tanpa mendengar.
- **Pengulangan konten.** Pasangan jft-pdf-vc-4 dan jft-pdf2-vc-4 serta pasangan vc-5 memiliki konteks, pertanyaan, pilihan dan kunci yang sama. Cegah keduanya masuk satu ujian. Pertahankan ID lama untuk riwayat. Untuk bacaan bersama seperti kisah kucing ミケ, kelompokkan pertanyaan dengan teks sumber agar tidak bergantung pada urutan acak.
- **Cakupan materi.** data/irodoriA2Data.ts memuat 36 pelajaran dan 60 frasa kunci. Kaitkan tiap Can-do dengan latihan dan soal evaluasi berbeda. Tandai subjenis soal agar hasil acak tetap mencakup makna, penggunaan, bacaan kanji, tata bahasa, ungkapan, dialog, instruksi, pengumuman dan pencarian informasi. Uji contoh dengan guru sebelum menyatakan kesesuaian tingkat.
- **Tindak lanjut.** app/jft-basic/page.tsx baris 133–145 memakai daftar global untuk paket berikut dan sebelumnya meski filter aktif. Gunakan daftar tersaring. Simpan jawaban latihan dan arahkan kesalahan ke pelajaran terkait. CBT sudah mencatat kesalahan tetapi memakai jlptLevel 4 dan menggabungkan kosong dengan salah. Pisahkan kedua status dan pertahankan konteks JFT.
- **Ketahanan sesi.** CBT menyimpan skor terbaik. Jawaban dan waktu aktif berada di state komponen. Gunakan waktu akhir absolut dan simpan urutan soal, opsi, jawaban, bagian dan jumlah putar. Uji pindah tab, muat ulang, koneksi putus dan pengiriman tepat sekali saat waktu habis. Beri peringatan saat meninggalkan simulasi.

## Verifikasi berikutnya

Jalankan npm.cmd test -- jft dari apps/web. Tambahkan uji interaksi untuk setiap P0. Uji di ponsel Android dan desktop dengan serta tanpa suara Jepang. Minta peserta menyelesaikan satu sesi tanpa bantuan, menemukan kesalahan dan memilih latihan berikutnya. Catat kegagalan audio, sesi terputus, waktu per bagian, soal kosong, serta akurasi soal baru setelah tujuh hari. Pisahkan hasil latihan berbantuan dari evaluasi mandiri.
