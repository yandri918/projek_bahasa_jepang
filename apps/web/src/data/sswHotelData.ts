import { HOTEL_BANK_ALL } from "./sswHotelBank";

import { appliedPacks } from "./sswHotelApplied";
export type HotelPackId = `hp${1|2|3|4|5|6|7|8|9|10|11|12|13|14|15|16|17|18|19|20}`;

export interface HotelMetricRow {
  topic: string;
  standard: string;
  detail: string;
}

export interface HotelManualPart {
  id: string;
  partLabel: string;
  titleId: string;
  titleJa: string;
  summaryId: string;
  sections: Array<{
    heading: string;
    points: string[];
  }>;
}

export interface HotelJtaGlossaryItem {
  ja: string;
  reading: string;
  meaningId: string;
  noteId: string;
}

export interface HotelCaiptTrapItem {
  statementJa: string;
  statementId: string;
  isTrue: boolean;
  reasonId: string;
}

export interface HotelQuestion {
  id: string;
  packId: HotelPackId;
  subTopic: string;
  questionJa: string;
  questionId: string;
  options: Array<{ key: "A" | "B" | "C" | "D"; textJa: string; textId: string }>;
  correctKey: "A" | "B" | "C" | "D";
  explanationId: string;
  sourcePage?: string;
}

export const HOTEL_EXAM_PACKS: Array<{
  id: HotelPackId;
  code: string;
  group: string;
  label: string;
  desc: string;
}> = [
  { id: "hp1", code: "Paket 1", group: "フロント業務", label: "Front Office, Reservasi & Check-in/out", desc: "Reservasi, daftar tamu, paspor asing, pembayaran, kunci & manajemen kamar" },
  { id: "hp2", code: "Paket 2", group: "接客・接遇", label: "Hospitality, Keigo Hotel & Komplain", desc: "Etika 3 sudut ojigi, keigo hotel, antar kamar, tamu khusus & penanganan keluhan" },
  { id: "hp3", code: "Paket 3", group: "客室・施設", label: "Housekeeping, Washitsu & Onsen", desc: "Pembersihan kamar, bed making, barang tertinggal, etika onsen & fasilitas gedung" },
  { id: "hp4", code: "Paket 4", group: "レストラン", label: "Layanan Restoran & Banquet Hotel", desc: "Prasmanan sarapan, kaiseki ryokan, table setting Barat, minuman & alergi" },
  { id: "hp5", code: "Paket 5", group: "企画・広報", label: "Perencanaan, Promosi & KPI Hotel", desc: "Tingkat hunian (稼働率), ADR, RevPAR, paket musiman, OTA & ulasan tamu" },
  { id: "hp6", code: "Paket 6", group: "安全・語彙", label: "Darurat, Hukum Penginapan & Kosakata JP", desc: "Evakuasi kebakaran/gempa, 旅館業法, privasi tamu & istilah Kanji CAIPT" },
  ...appliedPacks,
];

export const HOTEL_KEY_METRICS: HotelMetricRow[] = [
  { topic: "5 Mata Uji Resmi CAIPT (宿泊業)", standard: "フロント・企画広報・接客・レストラン・安全衛生", detail: "Front Office, Perencanaan & Humas, Pelayanan/Hospitality, Restoran Hotel, serta Keselamatan & Hukum" },
  { topic: "Daftar Tamu Menginap (宿泊者名簿)", standard: "Wajib simpan 3 tahun (旅館業法)", detail: "Mencatat nama, alamat, pekerjaan; khusus tamu asing non-residen wajib fotokopi paspor & catat kewarganegaraan + nomor paspor" },
  { topic: "Rumus Tingkat Hunian (客室稼働率)", standard: "(Kamar Terjual ÷ Kamar Siap Jual) × 100%", detail: "Indikator utama performa penjualan kamar (Occupancy Rate / OCC)" },
  { topic: "ADR & RevPAR", standard: "ADR = Omzet Kamar ÷ Kamar Terjual", detail: "RevPAR = Omzet Kamar ÷ Total Kamar Siap Jual (atau ADR × Tingkat Hunian)" },
  { topic: "Status Kamar (ルームステータス)", standard: "VD · VC · OD · OC · OOO", detail: "Vacant Dirty, Vacant Clean, Occupied Dirty, Occupied Clean, dan Out of Order (rusak/perbaikan)" },
  { topic: "Barang Tertinggal (忘れ物 / 遺失物)", standard: "Catat tanggal, kamar, barang → simpan aman", detail: "Jangan langsung membuang; lapor atasan/front, konfirmasi privasi sebelum menghubungi tamu" },
  { topic: "Etika Masuk Kamar Tamu", standard: "Ketuk 3× + salam → tunggu respons", detail: "Saat membersihkan kamar kosong/occupied, ketuk perlahan 3 kali, ucapkan salam, dan jaga pintu terbuka dengan ganjal saat membersihkan" },
  { topic: "Tipe Kamar & Tarif", standard: "素泊まり · B&B · 一泊二食 (Half Board)", detail: "素泊まり (kamar saja), B&B (kamar + sarapan), 一泊二食 (kamar + makan malam & sarapan khas ryokan)" },
  { topic: "Etika Pemandian Umum (大浴場/温泉)", standard: "Bilas badan dulu · Handuk jangan masuk air", detail: "Tamu wajib mencuci badan sebelum berendam, ikat rambut panjang, tidak memakai baju renang, dan handuk kecil ditaruh di kepala/pinggir" },
  { topic: "Keselamatan Kebakaran & Gempa", standard: "JANGAN pakai lift · Arahkan ke tangga darurat", detail: "Prioritas utama menyelamatkan nyawa tamu, padamkan api awal jika aman, dan pandu lewat 非常口 (pintu darurat)" },
  { topic: "Privasi Tamu (個人情報保護)", standard: "Dilarang menyebut nomor kamar keras-keras", detail: "Saat check-in tunjuk nomor kamar di kartu tanpa mengucapkannya keras; jangan beri info tamu ke pihak luar tanpa izin" },
  { topic: "Standar Kelulusan CAIPT", standard: "Minimal 65% (Ujian Tulis 30 Soal + Praktek 2 Soal)", detail: "Ujian SSW 1 Perhotelan terdiri dari 30 soal tertulis (CBT) dan 2 soal praktik pelayanan" },
  { topic: "Ukuran Lebar Bed Hotel (ベッドの幅)", standard: "Semi-Double 120 · Double 140 · Queen 160 · King 180 cm", detail: "Tipe kamar: 洋室 (Barat), 和室 (Jepang), 和洋室 (Campuran), Hollywood Twin (2 single dirapatkan), 露天風呂付き客室" },
  { topic: "Jam Check-in / Check-out Umum JP", standard: "IN 14:00–15:00 · OUT 10:00–11:00 (~20 jam)", detail: "Kamar TIDAK otomatis dipakai 24 jam penuh; berbeda tergantung paket menginap" },
  { topic: "5 Cara Komunikasi Tamu Tunarungu", standard: "手話 · 筆談 · ジェスチャー · 口話 · 空書", detail: "Bahasa isyarat, tulisan (筆談), gestur, gerak mulut (口話), dan menulis di udara (空書)" },
  { topic: "Istilah Kuliner Restoran Hotel", standard: "ハイボール · ムニエル · かいせき料理", detail: "Highball = wiski + air soda (炭酸水); Meunière = ikan garam+lada+tepung dipanggang mentega; Kaiseki = course Jepang" },
  { topic: "Posisi Duduk Kehormatan (上座)", standard: "Paling jauh dari pintu / dekat tokonoma", detail: "Penyajian makanan selalu dimulai dari tamu di posisi 上座 (Kamiza); di lift jauh dari panel tombol" },
];

export const HOTEL_CAIPT_TRAPS: HotelCaiptTrapItem[] = [
  {
    statementJa: "チェックインより24時間まで、客室を利用することができる。",
    statementId: "Kamar hotel dapat digunakan selama 24 jam penuh terhitung sejak jam check-in.",
    isTrue: false,
    reasonId: "SALAH (×). Standar umum di Jepang adalah check-in 14:00/15:00 dan check-out 10:00/11:00 keesokan hari (~20 jam), tergantung paket.",
  },
  {
    statementJa: "宿泊施設で現金支払の時、各国の通貨で精算することが可能である。",
    statementId: "Saat membayar tunai di penginapan Jepang, tamu bisa membayar dengan mata uang negara masing-masing.",
    isTrue: false,
    reasonId: "SALAH (×). Pembayaran tunai di Jepang menggunakan Yen Jepang (kecuali ada layanan penukaran uang terpisah).",
  },
  {
    statementJa: "避難口は2ヵ所以上でなければならない。",
    statementId: "Pintu darurat evakuasi (避難口) wajib tersedia di 2 lokasi atau lebih.",
    isTrue: true,
    reasonId: "BENAR (○). Jalur evakuasi wajib minimal 2 rute berbeda dan harus dipahami staf sebelum bertugas.",
  },
  {
    statementJa: "メタサーチでは、ホームページのプランが自動的に掲載される。",
    statementId: "Di metasearch (Trivago/Google Hotels), paket dari situs resmi hotel otomatis tampil sendiri.",
    isTrue: false,
    reasonId: "SALAH (×). Paket web hotel tidak muncul otomatis di metasearch; perlu integrasi/kontrak khusus.",
  },
  {
    statementJa: "従業員の個人SNSであれば、勤務している宿泊施設で知り得た情報を流してもよい。",
    statementId: "Boleh membagikan informasi hotel/tamu di media sosial pribadi milik pegawai.",
    isTrue: false,
    reasonId: "SALAH (×). Melanggar kewajiban kerahasiaan (守秘義務) dan perlindungan data pribadi.",
  },
  {
    statementJa: "お泊まりいただいたお客様に対して、お客様の同意を得た上でイベント情報を送付しても良い。",
    statementId: "Boleh mengirim info acara/promosi ke tamu yang pernah menginap jika sudah mendapat persetujuan mereka.",
    isTrue: true,
    reasonId: "BENAR (○). Kunci utamanya adalah persetujuan eksplisit (同意) dari tamu terlebih dahulu.",
  },
  {
    statementJa: "会釈でも常に45度の角度でするべきである。",
    statementId: "Saat melakukan salam membungkuk Eshaku (会釈), sudutnya harus selalu 45 derajat.",
    isTrue: false,
    reasonId: "SALAH (×). Eshaku = 15°, Keirei = 30°, dan Saikeirei = 45°.",
  },
  {
    statementJa: "お年寄りのお客様は、「おじいちゃん」「おばあちゃん」と呼ぶ。",
    statementId: "Tamu lanjut usia sebaiknya dipanggil 'Ojiichan' atau 'Obaachan' (kakek/nenek).",
    isTrue: false,
    reasonId: "SALAH (×). Semua tamu tanpa memandang usia wajib dipanggil 「お客様」 atau dengan nama belakang + 様.",
  },
  {
    statementJa: "聴覚障害のお客様とのコミュニケーションには、手話・筆談・ジェスチャー・口話・空書の五つの手段がある。",
    statementId: "Ada 5 cara komunikasi dengan tamu tunarungu: bahasa isyarat, tulisan, gestur, gerak mulut, dan menulis di udara.",
    isTrue: true,
    reasonId: "BENAR (○). Kelima metode tersebut adalah standar komunikasi inklusif CAIPT.",
  },
  {
    statementJa: "お客様が呼んでいなければ、注文を聞きにいってはならない。",
    statementId: "Jika tamu restoran belum memanggil, staf tidak boleh mendatangi untuk menanyakan pesanan.",
    isTrue: false,
    reasonId: "SALAH (×). Tergantung situasi (mis. tamu sudah menutup menu/melihat sekeliling), staf boleh proaktif menghampiri dengan sopan.",
  },
  {
    statementJa: "魚に塩と胡椒をし、小麦粉をまぶし、バターで焼き上げたものは「ムニエル」という料理である。",
    statementId: "Ikan yang dibumbui garam-merica, dibalur tepung terigu, lalu dipanggang mentega disebut Meunière (ムニエル).",
    isTrue: true,
    reasonId: "BENAR (○). Begitu pula Highball (ハイボール) adalah campuran wiski dan air soda (炭酸水).",
  },
  {
    statementJa: "有給休暇は入社した月から使用可能である。",
    statementId: "Cuti berbayar (有給休暇) dapat langsung digunakan sejak bulan pertama masuk kerja.",
    isTrue: false,
    reasonId: "SALAH (×). Menurut UU Ketenagakerjaan Jepang, hak cuti berbayar baru muncul setelah bekerja 6 bulan terus-menerus dengan kehadiran ≥ 80%.",
  },
];

export const HOTEL_JTA_MANUAL_PARTS: HotelManualPart[] = [
  {
    id: "jta-part-1",
    partLabel: "Bagian I · 生活編",
    titleId: "Panduan Hidup & Administrasi di Jepang (Manual Resmi 観光庁)",
    titleJa: "日本で暮らし、働くために",
    summaryId:
      "Bekal wajib bagi pekerja SSW Perhotelan sejak mendarat di Jepang: izin tinggal, sewa apartemen, pendaftaran penduduk, asuransi, bank, HP, sampah, rumah sakit, remitansi, dan kesiapsiagaan bencana.",
    sections: [
      {
        heading: "1. Status Tinggal SSW 1 (在留資格) & Pendaftaran Penduduk (住民登録)",
        points: [
          "SSW 1 Perhotelan (特定技能1号・宿泊): masa tinggal diperpanjang tiap 1 tahun/6 bulan/4 bulan hingga total maksimal 5 tahun; syarat bahasa JLPT N4 atau JFT-Basic A2; pada dasarnya tidak membawa keluarga.",
          "Wajib lapor alamat (住民登録) ke kantor kota/kelurahan (市区町村) dalam 14 hari sejak menetap sambil membawa Zairyu Card & paspor; telat tanpa alasan sah berisiko denda hingga pencabutan izin tinggal.",
          "Asuransi Sosial (社会保険): di perusahaan/korporasi atau usaha tertentu ≥ 5 karyawan tetap wajib ikut Asuransi Kesehatan & Pensiun Kesejahteraan (premi 50% perusahaan, 50% pekerja dipotong gaji). Jika tidak wajib, daftar Asuransi Kesehatan Nasional & Pensiun Nasional (usia 20–60 thn) di balai kota.",
        ],
      },
      {
        heading: "2. Sewa Rumah (部屋探し), Bank, HP & Pengiriman Uang",
        points: [
          "Sewa Rumah: pahami 敷金 (uang jaminan/deposit, dikembalikan saat keluar setelah potong biaya perbaikan) vs 礼金 (uang terima kasih ke pemilik, TIDAK kembali), biasanya masing-masing 1–2 bulan sewa; perlu 連帯保証人 (penjamin) atau perusahaan penjamin, serta 原状回復義務 (kewajiban mengembalikan kondisi rumah).",
          "Bank & HP: buka rekening pada hari kerja dengan Zairyu Card, stempel/inkan, & ID karyawan. DILARANG KERAS menjual, membeli, atau meminjamkan rekening bank maupun kartu SIM ke orang lain (tindak pidana!).",
          "Pengiriman Uang ke Luar Negeri (海外送金): gunakan rekening pribadi lewat bank/ATM/aplikasi resmi; dilarang mengirim uang atas nama orang lain.",
        ],
      },
      {
        heading: "3. Pemilahan Sampah, Rumah Sakit & Siaga Bencana (防災)",
        points: [
          "Sampah: pisahkan sesuai aturan kota tempat tinggal — Sampah mudah terbakar (dapur/kertas), tidak mudah terbakar (kaca/keramik/logam/elektronik kecil), daur ulang/資源 (botol PET, kaleng, kardus, kain), dan sampah besar/粗大ごみ (furnitur, sepeda).",
          "Rumah Sakit: selalu bawa kartu asuransi kesehatan (tanpa kartu bayar 100%); RS besar ≥ 500 tempat tidur biasanya meminta surat rujukan (紹介状); isi formulir gejala (問診票) dan tebus resep (処方箋) di apotek.",
          "Siaga Bencana: siapkan stok air & makanan minimal 3 hari, pasang penahan furnitur agar tidak jatuh, hafalkan 2–3 rute evakuasi (避難経路), dan siapkan tas darurat (senter, baterai, radio, helm, sarung tangan, toilet darurat).",
        ],
      },
    ],
  },
  {
    id: "jta-part-2",
    partLabel: "Bagian II · 業務編",
    titleId: "Standar Kerja, Shift, 5 Bidang Tugas & Hak Pekerja Hotel",
    titleJa: "宿泊業で働くための知識・ノウハウ",
    summaryId:
      "Etika profesional di hotel dan ryokan Jepang berdasarkan buku resmi Japan Tourism Agency (観光庁): salam & keigo, penampilan, siklus kerja 24 jam, rapat serah terima, detail 5 tugas, keluhan, dan cuti.",
    sections: [
      {
        heading: "1. Salam, Keigo Dasar & Penampilan (身だしなみ)",
        points: [
          "Keigo wajib di hotel: makan → 召し上がる (hormat) / いただく (merendah); pergi/datang → いらっしゃる / 参る; melihat → ご覧になる / 拝見する.",
          "Cek penampilan sebelum shift (di depan cermin / saling cek dengan rekan): seragam bersih & disetrika, rambut rapi, kuku pendek, napas segar, janggut rapi (pria), bebas bau badan, sepatu bersih (khusus ryokan perhatikan kerapian kimono/yukata staf).",
          "Siklus Kerja 24 Jam (シフト制): pahami jadwal shift pagi (早番), shift akhir (遅番), dan shift malam (夜勤); datang lebih awal, aktif berbagi 5W1H saat rapat serah terima (引き継ぎ), dan jangan ragu melaporkan kesalahan maupun usulan perbaikan.",
        ],
      },
      {
        heading: "2. Poin Kunci 5 Bidang Tugas Penginapan (観光庁)",
        points: [
          "Front Office: kuitansi (領収書) bernilai ≥ ¥50.000 wajib ditempeli materai pendapatan (収入印紙); fasilitas onsen memungut pajak onsen (入湯税) biasanya untuk usia SMP ke atas; tamu asing non-residen wajib fotokopi paspor; shift malam umumnya dijaga minimal 2 staf.",
          "Perencanaan & Humas: dilarang menggunakan data pribadi reservasi (nama/email/telepon) untuk promosi acara tanpa persetujuan terpisah; dilarang memakai foto/video promosi yang memuat wajah tamu tanpa izin.",
          "Pelayanan Pelanggan & Restoran: DILARANG menolak tamu disabilitas yang membawa anjing penolong (補助犬: anjing pemandu/pendengar/asisten); di restoran cek alergi & pantangan, tolak alkohol untuk usia < 20 tahun & pengemudi, serta segera ganti sumpit/sendok yang jatuh ke lantai.",
          "Tugas Terkait (関連業務): toko suvenir (wajib cek usia ≥ 20 tahun untuk rokok/alkohol) serta inspeksi/penggantian amenitas kamar (selalu minta izin jika ada tamu, siapkan TV berteks untuk tamu tunarungu & penempatan barang mudah dijangkau untuk pengguna kursi roda).",
        ],
      },
      {
        heading: "3. Keluhan Pelanggan & Hak Istirahat / Cuti (休憩・休暇)",
        points: [
          "Penanganan Keluhan (クレーム): jika kelalaian kita, segera minta maaf tulus; meski bukan salah kita, jangan berdebat di tempat — dengarkan alasan tamu lalu konsultasikan dengan atasan/rekan untuk solusi (perbaikan alat atau pindah kamar).",
          "Hak Pekerja: jam kerja, waktu istirahat, dan hari libur tertulis di kontrak kerja dilindungi oleh UU Standar Ketenagakerjaan (労働基準法), UU Upah Minimum (最低賃金法), dan UU K3 (労働安全衛生法). Jika ingin mengambil cuti di luar shift, konsultasikan lebih awal ke atasan.",
        ],
      },
    ],
  },
  {
    id: "jta-part-3",
    partLabel: "Bagian III · キャリア編",
    titleId: "Pengembangan Karier & Aturan Pindah Kerja SSW Perhotelan",
    titleJa: "宿泊業でのキャリア形成",
    summaryId:
      "Peluang karier jangka panjang SDM asing di industri pariwisata Jepang beserta batasan resmi perpindahan tempat kerja untuk pemegang visa SSW 1.",
    sections: [
      {
        heading: "1. Peran Strategis SDM Asing & Contoh Langkah Karier Senior",
        points: [
          "Industri penginapan Jepang sangat membutuhkan perspektif staf asing untuk melayani wisatawan mancanegara (inbound): pembuatan situs/pamflet multibahasa, perbaikan papan petunjuk (signage), hingga perencanaan acara.",
          "Contoh jenjang karier nyata senior asing (dari manual 観光庁): Sekolah Bahasa Jepang → Lulus JLPT N2 & Ujian SSW Perhotelan → Staf Front Office & Restoran → Instruktur Karyawan Baru → Target Manajer Hotel (dapat lanjut ke SSW 2 Perhotelan!).",
        ],
      },
      {
        heading: "2. Aturan Pindah Kerja (転職) Pemegang SSW 1",
        points: [
          "Pindah kerja hanya diperbolehkan dalam bidang industri yang SAMA (dari penginapan ke fasilitas penginapan lain).",
          "Wajib memastikan perusahaan tujuan memenuhi syarat hukum penerimaan SSW (dapat dikonfirmasi ke perusahaan atau Organisasi Pendukung Terdaftar / 登録支援機関).",
          "Diskusikan lebih awal dengan atasan saat ini mengenai tanggal berhenti, pembayaran gaji terakhir, dan sisa hari cuti agar disepakati bersama secara baik.",
        ],
      },
    ],
  },
  {
    id: "jta-part-4",
    partLabel: "Bagian IV · 資料編",
    titleId: "Nomor Darurat & Saluran Bantuan Bahasa Asing di Jepang",
    titleJa: "役立つ情報・緊急連絡先",
    summaryId:
      "Daftar kontak darurat penting dan saluran konsultasi resmi multibahasa (termasuk Bahasa Indonesia) yang wajib disimpan setiap pekerja SSW di Jepang.",
    sections: [
      {
        heading: "1. Nomor Darurat Nasional Jepang",
        points: [
          "119 — Ambulans (sakit/cedera mendadak) & Pemadam Kebakaran: sebutkan 「救急です」(ambulans) atau 「火事です」(kebakaran), lokasi, situasi, nama, & nomor telepon. Jika kesulitan bahasa Jepang, gunakan aplikasi terjemahan atau minta bantuan orang sekitar.",
          "110 — Polisi (kecelakaan lalu lintas atau kejahatan): pindah ke tempat aman dulu, sebutkan 「事故です」(kecelakaan) atau 「事件です」(kejahatan), lokasi, ciri pelaku (jika kejahatan), nama, & nomor kontak.",
        ],
      },
      {
        heading: "2. Saluran Konsultasi Medis & Imigrasi Multibahasa",
        points: [
          "AMDA International Medical Information Center (Konsultasi & terjemahan medis telepon): 03-6233-9266 (Senin–Jumat 10:00–15:00, tutup hari libur & 29 Des–3 Jan).",
          "Pusat Dukungan Konsultasi Terpadu Orang Asing (Imigrasi & Izin Tinggal): 03-3202-5535 / 03-5155-4039 — tersedia layanan Bahasa Indonesia (Selasa), Inggris, Mandarin, Vietnam, dll.",
          "Pusat Konsultasi Saitama (048-833-3296) & Hamamatsu One-Stop Center (053-458-2170) untuk panduan imigrasi, ketenagakerjaan, dan kehidupan sehari-hari.",
        ],
      },
    ],
  },
];

export const HOTEL_JTA_GLOSSARY: HotelJtaGlossaryItem[] = [
  { ja: "健康保険", reading: "けんこうほけん", meaningId: "Asuransi Kesehatan", noteId: "Sistem asuransi publik untuk meringankan biaya pengobatan saat sakit/cedera" },
  { ja: "厚生年金保険", reading: "こうせいねんきんほけん", meaningId: "Asuransi Pensiun Kesejahteraan", noteId: "Program pensiun bagi karyawan perusahaan; iuran dibagi 50:50" },
  { ja: "国民年金保険", reading: "こくみんねんきんほけん", meaningId: "Asuransi Pensiun Nasional", noteId: "Wajib bagi seluruh penduduk di Jepang berusia 20–60 tahun" },
  { ja: "控除", reading: "こうじょ", meaningId: "Potongan / Pengurangan", noteId: "Pengurangan nominal tertentu (mis. pajak/asuransi dari gaji atau biaya dari deposit)" },
  { ja: "最低賃金法", reading: "さいていちんぎんほう", meaningId: "UU Upah Minimum", noteId: "Hukum yang mewajibkan pemberi kerja membayar upah minimal sesuai standar prefektur" },
  { ja: "処方箋", reading: "しょほうせん", meaningId: "Resep Dokter", noteId: "Dokumen dari dokter berisi jenis dan dosis obat untuk ditebus di apotek" },
  { ja: "収入印紙", reading: "しゅうにゅういんし", meaningId: "Materai Pendapatan", noteId: "Materai resmi pemerintah yang ditempel pada kuitansi ≥ ¥50.000" },
  { ja: "賃貸借契約", reading: "ちんたいしゃくけいやく", meaningId: "Perjanjian Sewa Rumah", noteId: "Kontrak resmi antara penyewa dan pemilik properti saat menyewa apartemen" },
  { ja: "入湯税", reading: "にゅうとうぜい", meaningId: "Pajak Pemandian Air Panas (Onsen)", noteId: "Pajak daerah bagi tamu yang menggunakan fasilitas sumber air panas" },
  { ja: "補助犬", reading: "ほじょけん", meaningId: "Anjing Penolong (Disabilitas)", noteId: "Anjing pemandu tunanetra/pendengar/asisten; hotel dilarang menolak" },
  { ja: "問診票", reading: "もんしんひょう", meaningId: "Formulir Kuesioner Medis", noteId: "Lembar isian nama, usia, gejala, dan riwayat alergi saat berobat di RS" },
  { ja: "連帯保証人", reading: "れんたいほしょうにん", meaningId: "Penjamin Bersama", noteId: "Pihak yang menanggung sewa/ganti rugi jika penyewa gagal bayar" },
  { ja: "労働基準法", reading: "ろうどうきじゅんほう", meaningId: "UU Standar Ketenagakerjaan", noteId: "Aturan standar minimum jam kerja, lembur, istirahat, dan cuti pekerja" },
  { ja: "労働安全衛生法", reading: "ろうどうあんぜんえいせいほう", meaningId: "UU Keselamatan & Kesehatan Kerja (K3)", noteId: "Hukum untuk menjamin keselamatan, kesehatan, dan lingkungan kerja nyaman" },
];

export const HOTEL_CBT_QUESTIONS: HotelQuestion[] = HOTEL_BANK_ALL;
