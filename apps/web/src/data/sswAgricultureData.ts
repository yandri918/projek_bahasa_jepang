export type AgriPackId = "dasar" | "tanah" | "padi" | "kotoba";

export interface AgriChapter {
  id: string;
  code: string;
  titleId: string;
  titleJa: string;
  reading: string;
  summaryId: string;
  sections: Array<{
    heading: string;
    points: string[];
  }>;
  examTipId: string;
}

export interface AgriFormulaCard {
  id: string;
  title: string;
  formula: string;
  example: string;
  note: string;
}

export interface AgriVocabItem {
  id: string;
  ja: string;
  reading: string;
  romaji: string;
  meaningId: string;
  category: "kerja" | "sifat" | "istilah";
  usageId: string;
}

export interface AgriQuestion {
  id: string;
  packId: AgriPackId;
  subTopic: string;
  questionId: string;
  questionJa?: string;
  options: Array<{ key: "A" | "B" | "C" | "D"; text: string }>;
  correctKey: "A" | "B" | "C" | "D";
  explanationId: string;
}

export interface AgriOfficialPdf {
  id: string;
  title: string;
  subtitle: string;
  sizeLabel: string;
  url: string;
  highlight?: boolean;
}

export const AGRI_OFFICIAL_PDFS: AgriOfficialPdf[] = [
  {
    id: "asat-cf-id",
    title: "Buku Teks Resmi ASAT Pertanian Tanaman (Crop Farming)",
    subtitle: "耕種農業全般 · Edisi Bahasa Indonesia resmi NCA Jepang",
    sizeLabel: "38.2 MB",
    url: "https://asat-nca.jp/id/images/ASAT_CF_id.pdf",
    highlight: true,
  },
  {
    id: "asat-jp-id",
    title: "Buku Bahasa Jepang Umum Pertanian (ASAT Common Japanese)",
    subtitle: "Kosakata & perintah kerja lapangan pertanian (ID)",
    sizeLabel: "12.7 MB",
    url: "https://asat-nca.jp/id/images/ASAT_JP_id.pdf",
  },
  {
    id: "asat-lf-id",
    title: "Buku Teks Resmi ASAT Peternakan (Livestock Farming)",
    subtitle: "畜産農業全般 · Referensi cabang peternakan (ID)",
    sizeLabel: "36.4 MB",
    url: "https://asat-nca.jp/id/images/ASAT_LF_id.pdf",
  },
];

export const AGRI_EXAM_PACKS: Array<{
  id: AgriPackId;
  code: string;
  label: string;
  desc: string;
}> = [
  {
    id: "dasar",
    code: "Paket 1",
    label: "Dasar Budidaya & Fisiologi",
    desc: "Padi, sayuran, buah, organ tanaman, fotosintesis, perkecambahan & famili",
  },
  {
    id: "tanah",
    code: "Paket 2",
    label: "Tanah, Pupuk & Rumah Kaca",
    desc: "Tekstur tanah, pH, NPK, hitung pupuk, mulsa, irigasi & hidroponik",
  },
  {
    id: "padi",
    code: "Paket 3",
    label: "Padi, Mesin, Pestisida & K3",
    desc: "Pembibitan padi, mesin pertanian, BBM, hitung 1000× & APD semprot",
  },
  {
    id: "kotoba",
    code: "Paket 4",
    label: "Kotoba & Kata Kerja Pertanian",
    desc: "Kata kerja instruksi kerja, warna, ukuran & kondisi lapangan",
  },
];

export const AGRI_CHAPTERS: AgriChapter[] = [
  {
    id: "agri-ch1",
    code: "Bab 1",
    titleId: "Dasar Budidaya & Fisiologi Tanaman",
    titleJa: "作物栽培の基礎と植物生理",
    reading: "さくもつさいばいのきそとしょくぶつせいり",
    summaryId:
      "Klasifikasi tanaman pangan (padi, sayuran, buah), fungsi organ vegetatif vs generatif, fotosintesis, respirasi, transpirasi, syarat perkecambahan, dan pengelompokan famili tanaman untuk rotasi lahan.",
    sections: [
      {
        heading: "1. Padi, Sayuran & Pohon Buah di Jepang",
        points: [
          "Padi budidaya utama di Asia terdiri dari tipe Indica (bulir panjang) dan Japonica (bulir pendek-bulat yang umum di Jepang). Buah padi yang sudah dibuang sekamnya disebut beras (bukan nasi).",
          "Padi pakan ternak meliputi beras pakan (dipilih varietas tahan penyakit & hasil tinggi) dan WCS (Whole Crop Silage — seluruh batang dan bulir difermentasi).",
          "Sayuran dibagi menjadi 3 kelompok berdasarkan bagian yang dimakan: sayuran daun/batang (bayam, kubis), sayuran akar/umbi (lobak, wortel), dan sayuran buah (tomat, mentimun, terong). Dibudidayakan sepanjang tahun lewat metode percepatan (sokusei) dan perlambatan panen (yokusei) di lahan terbuka maupun rumah kaca.",
          "Pohon buah dibagi menjadi: pohon hijau abadi (jeruk Unshiu/mikan, sitrus, biwa/loquat — cocok iklim hangat) dan pohon peluruh daun (apel, anggur, pir — cocok iklim dingin/sejuk).",
        ],
      },
      {
        heading: "2. Organ Tanaman, Fotosintesis & Perkecambahan",
        points: [
          "Organ vegetatif (pertumbuhan badan tanaman): akar, batang, dan daun. Organ generatif (reproduksi): bunga, buah, dan benih.",
          "Fotosintesis mengubah cahaya matahari + CO₂ + air menjadi karbohidrat dan oksigen. Respirasi membakar karbohidrat menjadi energi; suhu malam terlalu tinggi meningkatkan respirasi sehingga cadangan nutrisi menyusut.",
          "Transpirasi adalah penguapan air lewat stomata daun untuk mengatur suhu tanaman dan menarik air beserta unsur hara dari akar.",
          "3 syarat utama perkecambahan benih: (1) Air, (2) Suhu udara sesuai, dan (3) Oksigen (bukan karbon dioksida).",
          "Benih fotoblastik positif memerlukan cahaya untuk berkecambah (contoh: wortel, selada/letus), sedangkan fotoblastik negatif terhambat oleh cahaya. Benih F1 memanfaatkan efek heterosis agar tumbuh seragam dan kuat.",
        ],
      },
      {
        heading: "3. Diferensiasi Bunga & Famili Tanaman (Penting untuk Rotasi)",
        points: [
          "Diferensiasi pucuk bunga ada yang teratur sesuai fase tumbuh (tomat) dan ada yang dipicu faktor lingkungan seperti suhu rendah/panjang hari (lobak, bayam — tanaman hari panjang / gelap pendek).",
          "Famili Terong-terongan (Solanaceae): tomat, terong, kentang, paprika. Famili Labu-labuan (Cucurbitaceae): mentimun, melon, semangka, labu.",
          "Famili Kubis-kubisan (Brassicaceae): lobak, kubis, sawi. Famili Kenikir (Asteraceae): gobo (burdock), selada. Famili Polong-polongan (Fabaceae): kacang tanah, kedelai. Umbi-umbian: konnyaku.",
        ],
      },
    ],
    examTipId:
      "Soal ASAT sering menanyakan 3 syarat perkecambahan (Air, Suhu, Oksigen — bukan CO₂) serta membedakan pohon buah hijau abadi (sitrus/jeruk) vs peluruh (apel/anggur/pir).",
  },
  {
    id: "agri-ch2",
    code: "Bab 2",
    titleId: "Tanah, Pemupukan, Irigasi, Mulsa & Rumah Kaca",
    titleJa: "土壌・肥料・かん水・マルチ・施設園芸",
    reading: "どじょう・ひりょう・かんすい・マルチ・しせつえんげい",
    summaryId:
      "Sifat fisik & kimia tanah Jepang, perhitungan dosis pupuk NPK & pupuk tunggal, teknik pemulsaan, penyiraman hemat air, hingga tipe rumah kaca, membran penutup, dan hidroponik.",
    sections: [
      {
        heading: "1. Struktur, Tekstur & pH Tanah",
        points: [
          "Tekstur tanah Jepang diklasifikasikan berdasarkan kadar liat: pasir, geluh, geluh lempung (liat 25,0–37,5%), dan lempung. Tanah khas dataran tinggi Jepang adalah Andosol (berasal dari abu vulkanik).",
          "Struktur tanah remah (agregat) ideal karena seimbang antara ventilasi udara, daya simpan air, dan penyimpanan unsur hara. Pembajakan memperbaiki sifat fisik tanah (kegemburan & drainase), bukan mengubah sifat kimia secara langsung.",
          "Tanah dengan pH < 7 bersifat asam, pH 7 netral, pH > 7 basa. Bayam menyukai tanah agak netral (pH 6,6–7,0).",
          "Penanaman berurutan dari famili yang sama memicu gangguan tanam berulang (akumulasi patogen spesifik & terkurasnya unsur hara tertentu). Solusinya: penanaman bergilir (rotasi tanaman beda famili).",
        ],
      },
      {
        heading: "2. Unsur Pupuk NPK & Cara Pemupukan",
        points: [
          "3 unsur hara utama pupuk: Nitrogen (N — daun & batang), Fosfor (P — bunga, buah & akar), dan Kalium (K — ketahanan batang, akar & mutu buah).",
          "Pupuk kerja cepat bereaksi segera (efektif sekitar 30 hari), sedangkan pupuk lepas lambat menyediakan nutrisi bertahap dalam jangka panjang.",
          "Pupuk dasar (motogoe) diberikan sebelum penanaman; pupuk tambahan (tsuigi) diberikan saat tanaman sudah tumbuh.",
        ],
      },
      {
        heading: "3. Mulsa, Penyiraman & Rumah Kaca",
        points: [
          "Pemulsaan (mulching) berfungsi mengatur suhu tanah, menjaga kelembapan, dan menekan gulma. Mulsa bening menaikkan suhu tanah paling tinggi; mulsa hitam paling efektif menghambat pertumbuhan gulma. Limbah plastik mulsa wajib diserahkan ke pengelola limbah berizin (dilarang dibakar sembarangan atau dibuang ke sungai).",
          "Penyiraman hemat air dilakukan di pangkal tanaman menggunakan selang tetes (tube penyiram air). Alat lain: sprinkler dan mulut gembor. Kadar air tanah ideal berkisar 35–55% yang diukur memakai tensiometer. Di lahan dengan muka air tanah tinggi, buat bedengan tinggi agar akar tidak busuk.",
          "Tipe rumah kaca: atap kedua sisi, tipe bulat (pipe house), tipe three-quarter, dan tipe Venlo (hemat rangka tapi punya kekurangan sedikit kurang cahaya di area sambungan atap).",
          "Bahan penutup: membran vinil klorida (tembus cahaya & retensi panas tinggi), membran plastik tegar (tahan >10 tahun), kain kanreisha (menghalangi cahaya berlebih namun tetap berventilasi), dan kain nonwoven (tirai retensi panas malam hari).",
          "Hidroponik: sistem hiponika (tanpa media padat) dan kultur rockwool (wol batu). Setelah panen, lakukan pra-pendinginan (yorei) untuk menurunkan panas lapang dan menjaga kesegaran produk.",
        ],
      },
    ],
    examTipId:
      "Wajib kuasai cara membaca rasio NPK di karung pupuk (misal 11-6-8 artinya 11% N, 6% P, 8% K) dan cara menghitung kebutuhan pupuk tunggal seperti Superfosfat!",
  },
  {
    id: "agri-ch3",
    code: "Bab 3",
    titleId: "Budidaya Padi, Mesin Pertanian, BBM, Pestisida & K3",
    titleJa: "水稲栽培・農業機械・農薬と安全作業",
    reading: "すいとうさいばい・のうぎょうきかい・のうやくとあんぜんさぎょう",
    summaryId:
      "Alur budidaya padi sawah Jepang dari perendaman benih hingga pengeringan gabah, pengenalan mesin & bahan bakar, keselamatan traktor, serta perhitungan & prosedur penyemprotan pestisida yang aman.",
    sections: [
      {
        heading: "1. Alur Budidaya Padi Sawah (Suitou)",
        points: [
          "Struktur benih padi: kulit padi (sekam) melindungi beras cokelat yang terdiri atas endosperma (cadangan pati) dan embrio (calon tunas).",
          "Perendaman benih (shinsu): 7–10 hari pada suhu air 10–15°C. Dilanjutkan penghangatan pertunasan (saiga) pada suhu 30–32°C agar tunas keluar seragam.",
          "Umur bibit tanam: bibit muda 20–25 hari, bibit sedang 30–35 hari. Sebelum tanam dilakukan pelumpuran sawah (shirokaki) agar permukaan rata dan menahan air.",
          "Pemupukan malai (hogoe) diberikan 15–25 hari sebelum malai keluar. Penyakit utama daun padi yang sering keluar di ujian: penyakit blas (imochi-byou).",
          "Saat panen, kadar air gabah berada di kisaran 20–27% dan harus segera dikeringkan hingga 14–15% agar tahan disimpan tanpa berjamur.",
        ],
      },
      {
        heading: "2. Mesin Pertanian, Bahan Bakar & Keselamatan",
        points: [
          "Fungsi mesin: Seeder (penabur benih), Transplanter (penanam bibit), Rotary / Rotary harrow (pembajak & penggembur tanah), Combine (pemanen sekaligus perontok padi), Speed sprayer (penyemprot hama kebun buah), dan Hammer knife (pemotong gulma/rumput).",
          "Bahan bakar & listrik: Bensin campuran (oli + bensin) untuk mesin pemotong rumput 2-tak; Minyak ringan / solar untuk traktor dan combine; Minyak berat untuk pengering biji-bijian & pemanas rumah kaca; Listrik 200V tiga fasa untuk mesin pengering, motor penggerak, dan pemanas.",
          "Aturan K3 Mesin: selalu matikan mesin sebelum mengisi bahan bakar atau membuka penutup mesin; sambungkan kunci pedal rem kiri dan kanan traktor saat berkendara di jalan agar tidak tergelincir; dilarang menyimpan bensin di tangki polietilen minyak tanah.",
        ],
      },
      {
        heading: "3. Pestisida, Pengenceran 1000× & Prosedur APD",
        points: [
          "Insektisida untuk membasmi serangga hama; Herbisida untuk membasmi gulma. Metode pengendalian hama non-kimia ramah lingkungan antara lain perangkap feromon seks.",
          "Waktu semprot terbaik: pagi hari saat angin tenang. Posisi penyemprot wajib MEMBELAKANGI arah angin agar kabut pestisida tidak mengenai wajah/tubuh.",
          "APD wajib saat menyemprot: topi, kacamata pelindung, masker khusus pestisida, pakaian lengan panjang, dan sarung tangan karet.",
          "Urutan higienis setelah selesai menyemprot: (1) Cuci peralatan semprot → (2) Cuci tangan dan bagian kulit terbuka dengan sabun → (3) Berkumur.",
        ],
      },
    ],
    examTipId:
      "Hafalkan pengenceran 1000×: cukup ubah Liter air menjadi mL pestisida! Contoh: 25 Liter air → 25 mL pestisida; 40 Liter air → 40 mL pestisida.",
  },
  {
    id: "agri-ch4",
    code: "Bab 4",
    titleId: "Rangkuman Angka Penting & Rumus Hitung ASAT",
    titleJa: "重要数値と計算公式まとめ",
    reading: "じゅうようすうちとけいさんこうしきまとめ",
    summaryId:
      "Kumpulan angka suhu, kadar air, persentase tanah, dan rumus perhitungan pupuk serta pestisida yang paling sering diujikan pada CBT ASAT Crop Farming.",
    sections: [
      {
        heading: "Angka Wajib Hafal Menjelang Ujian",
        points: [
          "Kadar liat tanah geluh lempung: 25,0% – 37,5%.",
          "pH ideal tanaman bayam: 6,6 – 7,0 (sedikit asam hingga netral).",
          "Kadar air tanah optimal (tensiometer): 35% – 55%.",
          "Efek pupuk kerja cepat: langsung bekerja hingga sekitar 30 hari.",
          "Umur pakai membran plastik tegar rumah kaca: lebih dari 10 tahun.",
          "Perendaman benih padi: 7–10 hari pada suhu 10–15°C.",
          "Penghangatan pertunasan padi (saiga): suhu 30–32°C.",
          "Umur bibit padi: bibit muda 20–25 hari; bibit sedang 30–35 hari.",
          "Pemupukan malai (hogoe): 15–25 hari sebelum malai keluar.",
          "Kadar air gabah panen: 20–27% → dikeringkan hingga 14–15%.",
        ],
      },
    ],
    examTipId:
      "Baca satuan dengan teliti pada soal hitung (kg vs gram, Liter vs mL) agar tidak terjebak angka nol!",
  },
];

export const AGRI_FORMULAS: AgriFormulaCard[] = [
  {
    id: "f-npk-total",
    title: "1. Hitung Kandungan Unsur NPK (Multi Karung)",
    formula: "Berat Unsur (kg) = Jumlah Karung × Berat/Karung × (% Unsur / 100)",
    example:
      "4 karung × 25 kg pupuk NPK 11-6-8 → Total pupuk 100 kg. Kandungan N = 100 × 11% = 11 kg.",
    note: "Urutan angka selalu N - P - K (Nitrogen - Fosfor - Kalium).",
  },
  {
    id: "f-npk-single",
    title: "2. Hitung Fosfor (P) atau Kalium (K) per Karung",
    formula: "Berat Unsur (kg) = Berat Karung (kg) × (% Unsur / 100)",
    example:
      "1 karung 20 kg rasio 10-8-8 → Fosfor = 20 × 8% = 1,6 kg. Jika 50 kg rasio 10-8-8 → Kalium = 50 × 8% = 4 kg.",
    note: "Cek apakah yang ditanyakan N (angka ke-1), P (angka ke-2), atau K (angka ke-3).",
  },
  {
    id: "f-superfosfat",
    title: "3. Hitung Berat Pupuk Tunggal dari Target Unsur",
    formula: "Berat Pupuk Dibutuhkan (kg) = Target Unsur (kg) ÷ (% Kandungan / 100)",
    example:
      "Butuh 15 kg Fosfor (P) memakai Superfosfat berkadar 30% → 15 ÷ 0,30 = 50 kg pupuk.",
    note: "Jangan terbalik mengalikan! Untuk mencari berat karung pupuk, bagi target unsur dengan persennya.",
  },
  {
    id: "f-pestisida",
    title: "4. Pengenceran Pestisida 1000×",
    formula: "Volume Pestisida (mL) = Volume Air (mL) ÷ Faktor Pengenceran",
    example:
      "25 L air (= 25.000 mL) ÷ 1000 = 25 mL pestisida. Sebaliknya, 0,5 mL pestisida × 1000 = 500 mL air.",
    note: "Trik cepat 1000×: 1 Liter air = 1 mL pestisida (14 L → 14 mL, 40 L → 40 mL).",
  },
];

export const AGRI_VOCAB_LIST: AgriVocabItem[] = [
  { id: "av-01", ja: "さわる", reading: "さわる", romaji: "sawaru", meaningId: "Menyentuh", category: "kerja", usageId: "Jangan sentuh mesin saat menyala" },
  { id: "av-02", ja: "つくる", reading: "つくる", romaji: "tsukuru", meaningId: "Membuat / menanam", category: "kerja", usageId: "Membuat bedengan / menanam sayur" },
  { id: "av-03", ja: "つかう", reading: "つかう", romaji: "tsukau", meaningId: "Menggunakan", category: "kerja", usageId: "Menggunakan cangkul atau mesin" },
  { id: "av-04", ja: "あらう", reading: "あらう", romaji: "arau", meaningId: "Mencuci", category: "kerja", usageId: "Mencuci alat semprot & tangan" },
  { id: "av-05", ja: "きをつける", reading: "きをつける", romaji: "ki o tsukeru", meaningId: "Berhati-hati", category: "kerja", usageId: "Hati-hati saat mengoperasikan traktor" },
  { id: "av-06", ja: "とる", reading: "とる", romaji: "toru", meaningId: "Mengambil / memetik / memanen", category: "kerja", usageId: "Memetik buah atau mencabut gulma" },
  { id: "av-07", ja: "きる", reading: "きる", romaji: "kiru", meaningId: "Memotong / memakai baju", category: "kerja", usageId: "切る (memotong tangkai) · 着る (memakai baju kerja)" },
  { id: "av-08", ja: "おく", reading: "おく", romaji: "oku", meaningId: "Meletakkan", category: "kerja", usageId: "Meletakkan keranjang panen di gudang" },
  { id: "av-09", ja: "はこぶ", reading: "はこぶ", romaji: "hakobu", meaningId: "Mengangkut / membawa", category: "kerja", usageId: "Mengangkut peti hasil panen" },
  { id: "av-10", ja: "けす", reading: "けす", romaji: "kesu", meaningId: "Mematikan (mesin/lampu)", category: "kerja", usageId: "Matikan mesin sebelum isi BBM" },
  { id: "av-11", ja: "つける", reading: "つける", romaji: "tsukeru", meaningId: "Menyalakan / memasang", category: "kerja", usageId: "Menyalakan kipas ventilasi rumah kaca" },
  { id: "av-12", ja: "あける", reading: "あける", romaji: "akeru", meaningId: "Membuka", category: "kerja", usageId: "Membuka jendela ventilasi rumah kaca" },
  { id: "av-13", ja: "しめる", reading: "しめる", romaji: "shimeru", meaningId: "Menutup", category: "kerja", usageId: "Menutup pintu gudang / jendela" },
  { id: "av-14", ja: "いれる", reading: "いれる", romaji: "ireru", meaningId: "Memasukkan", category: "kerja", usageId: "Memasukkan sayur ke dalam kotak" },
  { id: "av-15", ja: "だす", reading: "だす", romaji: "dasu", meaningId: "Mengeluarkan", category: "kerja", usageId: "Mengeluarkan bibit dari baki semai" },
  { id: "av-16", ja: "のせる", reading: "のせる", romaji: "noseru", meaningId: "Menaikkan / memuat ke truk", category: "kerja", usageId: "Memuat karung pupuk ke bak truk" },
  { id: "av-17", ja: "おろす", reading: "おろす", romaji: "orosu", meaningId: "Menurunkan barang", category: "kerja", usageId: "Menurunkan kotak panen dari truk" },
  { id: "av-18", ja: "すてる", reading: "すてる", romaji: "suteru", meaningId: "Membuang", category: "kerja", usageId: "Membuang sisa daun rusak ke tempat sampah" },
  { id: "av-19", ja: "かぶる", reading: "かぶる", romaji: "kaburu", meaningId: "Memakai (topi/helm)", category: "kerja", usageId: "Memakai topi pelindung matahari" },
  { id: "av-20", ja: "かける", reading: "かける", romaji: "kakeru", meaningId: "Memakai (kacamata) / menyiram", category: "kerja", usageId: "Memakai kacamata pelindung pestisida" },
  { id: "av-21", ja: "はく", reading: "はく", romaji: "haku", meaningId: "Memakai (sepatu bot / celana)", category: "kerja", usageId: "Memakai sepatu bot karet di sawah" },
  { id: "av-22", ja: "ぬぐ", reading: "ぬぐ", romaji: "nugu", meaningId: "Melepas (pakaian/sepatu/kaus kaki)", category: "kerja", usageId: "Melepas sepatu bot dan kaus kaki kotor" },
  { id: "av-23", ja: "はずす", reading: "はずす", romaji: "hazusu", meaningId: "Melepas (masker/kacamata/pengait)", category: "kerja", usageId: "Melepas masker setelah selesai semprot" },
  { id: "av-24", ja: "あおい / みどり", reading: "あおい / みどり", romaji: "aoi / midori", meaningId: "Biru / Hijau (daun sehat)", category: "sifat", usageId: "Warna daun dan buah muda" },
  { id: "av-25", ja: "きいろい / あかい", reading: "きいろい / あかい", romaji: "kiiroi / akai", meaningId: "Kuning / Merah (matang)", category: "sifat", usageId: "Tomat matang berwarna merah (akai)" },
  { id: "av-26", ja: "しろい / くろい", reading: "しろい / くろい", romaji: "shiroi / kuroi", meaningId: "Putih / Hitam", category: "sifat", usageId: "Mulsa hitam (kuroi maruchi)" },
  { id: "av-27", ja: "おおきい / ちいさい", reading: "おおきい / ちいさい", romaji: "ookii / chiisai", meaningId: "Besar / Kecil", category: "sifat", usageId: "Sortir ukuran buah saat panen" },
  { id: "av-28", ja: "ながい / みじかい", reading: "ながい / みじかい", romaji: "nagai / mijikai", meaningId: "Panjang / Pendek", category: "sifat", usageId: "Panjang mentimun / batang daun bawang" },
  { id: "av-29", ja: "おもい / かるい", reading: "おもい / かるい", romaji: "omoi / karui", meaningId: "Berat / Ringan", category: "sifat", usageId: "Karung pupuk berat (omoi)" },
  { id: "av-30", ja: "あつい / さむい", reading: "あつい / さむい", romaji: "atsui / samui", meaningId: "Panas / Dingin", category: "sifat", usageId: "Suhu di dalam rumah kaca" },
  { id: "av-31", ja: "あぶない", reading: "あぶない", romaji: "abunai", meaningId: "Berbahaya", category: "sifat", usageId: "Peringatan keselamatan mesin (K3)" },
  { id: "av-32", ja: "おおい / すくない", reading: "おおい / すくない", romaji: "ooi / sukunai", meaningId: "Banyak / Sedikit", category: "sifat", usageId: "Jumlah air / hasil panen" },
  { id: "av-33", ja: "あたらしい / ふるい", reading: "あたらしい / ふるい", romaji: "atarashii / furui", meaningId: "Baru / Lama (usang)", category: "sifat", usageId: "Membran rumah kaca baru atau lama" },
  { id: "av-34", ja: "しろかき", reading: "しろかき", romaji: "shirokaki", meaningId: "Pelumpuran sawah sebelum tanam padi", category: "istilah", usageId: "Meratakan lumpur & mencegah air meresap" },
  { id: "av-35", ja: "のうやく", reading: "のうやく", romaji: "nouyaku", meaningId: "Pestisida pertanian", category: "istilah", usageId: "Wajib pakai APD & perhatikan arah angin" },
  { id: "av-36", ja: "ひりょう", reading: "ひりょう", romaji: "hiryou", meaningId: "Pupuk", category: "istilah", usageId: "Pupuk dasar (motogoe) & tambahan (tsuigi)" },
];

export const AGRI_CBT_QUESTIONS: AgriQuestion[] = [
  // ==================== PAKET 1: DASAR BUDIDAYA & FISIOLOGI (20 SOAL) ====================
  {
    id: "ag-p1-01",
    packId: "dasar",
    subTopic: "Klasifikasi Padi",
    questionId: "Dua tipe padi Asia yang paling utama dibudidayakan di dunia, termasuk di Jepang, adalah...",
    options: [
      { key: "A", text: "Indica dan Japonica" },
      { key: "B", text: "Arabica dan Robusta" },
      { key: "C", text: "Andosol dan Venlo" },
      { key: "D", text: "Beras ketan dan gandum" },
    ],
    correctKey: "A",
    explanationId: "Padi Asia secara garis besar terdiri dari tipe Indica (bulir panjang) dan tipe Japonica (bulir pendek-bulat yang umum ditanam di Jepang).",
  },
  {
    id: "ag-p1-02",
    packId: "dasar",
    subTopic: "Produk Padi",
    questionId: "Buah padi yang telah dikupas kulit sekamnya tetapi belum dimasak disebut...",
    options: [
      { key: "A", text: "Nasi" },
      { key: "B", text: "Beras" },
      { key: "C", text: "Jerami" },
      { key: "D", text: "Dedak" },
    ],
    correctKey: "B",
    explanationId: "Buah padi yang dibuang sekamnya adalah beras (beras cokelat/putih), sedangkan nasi adalah beras yang sudah dimasak.",
  },
  {
    id: "ag-p1-03",
    packId: "dasar",
    subTopic: "Padi Pakan Ternak",
    questionId: "Dalam budidaya padi untuk pakan ternak di Jepang, singkatan WCS merujuk pada...",
    options: [
      { key: "A", text: "Water Control System untuk irigasi otomatis" },
      { key: "B", text: "Whole Crop Silage (seluruh batang dan bulir padi difermentasi sebagai pakan)" },
      { key: "C", text: "Winter Crop Selection untuk musim dingin" },
      { key: "D", text: "Weed Control Spray untuk membasmi gulma sawah" },
    ],
    correctKey: "B",
    explanationId: "WCS (Whole Crop Silage) memanfaatkan seluruh bagian tanaman padi yang dipanen lalu difermentasi sebagai pakan ternak.",
  },
  {
    id: "ag-p1-04",
    packId: "dasar",
    subTopic: "Klasifikasi Sayuran",
    questionId: "Berdasarkan bagian tanaman yang dikonsumsi, sayuran secara umum dibagi menjadi tiga kelompok, yaitu...",
    options: [
      { key: "A", text: "Sayuran daun, sayuran akar, dan sayuran buah" },
      { key: "B", text: "Sayuran hijau, sayuran merah, dan sayuran kuning" },
      { key: "C", text: "Sayuran musim semi, musim panas, dan musim salju" },
      { key: "D", text: "Sayuran hidroponik, organik, dan kalengan" },
    ],
    correctKey: "A",
    explanationId: "Klasifikasi standar sayuran dalam ASAT adalah sayuran daun/batang, sayuran akar/umbi, dan sayuran buah.",
  },
  {
    id: "ag-p1-05",
    packId: "dasar",
    subTopic: "Budidaya Sayuran",
    questionId: "Agar konsumen bisa memperoleh sayuran segar sepanjang tahun di Jepang, petani memanfaatkan kombinasi lahan terbuka dan rumah kaca dengan teknik...",
    options: [
      { key: "A", text: "Pembekuan benih dan pengeringan akar" },
      { key: "B", text: "Percepatan panen dan perlambatan panen" },
      { key: "C", text: "Penanaman satu jenis tanpa rotasi" },
      { key: "D", text: "Penghilangan sinar matahari total" },
    ],
    correctKey: "B",
    explanationId: "Budidaya sepanjang tahun dilakukan dengan mengatur waktu tanam/suhu melalui metode percepatan (sokusei) dan perlambatan (yokusei) panen.",
  },
  {
    id: "ag-p1-06",
    packId: "dasar",
    subTopic: "Pohon Buah",
    questionId: "Manakah kelompok pohon buah yang termasuk pohon hijau abadi (evergreen) dan cocok di wilayah beriklim hangat?",
    options: [
      { key: "A", text: "Apel, anggur, dan pir" },
      { key: "B", text: "Jeruk Unshiu (mikan), sitrus, dan loquat (biwa)" },
      { key: "C", text: "Persik, ceri, dan kastanye" },
      { key: "D", text: "Apel, persik, dan kesemek" },
    ],
    correctKey: "B",
    explanationId: "Jeruk Unshiu, kelompok sitrus, dan loquat adalah pohon buah hijau abadi yang tumbuh baik di daerah beriklim hangat.",
  },
  {
    id: "ag-p1-07",
    packId: "dasar",
    subTopic: "Pohon Buah",
    questionId: "Pohon buah peluruh daun (deciduous) yang menggugurkan daunnya saat musim dingin dan cocok di daerah sejuk/dingin adalah...",
    options: [
      { key: "A", text: "Jeruk Unshiu dan lemon" },
      { key: "B", text: "Apel, anggur, dan pir" },
      { key: "C", text: "Mangga dan nanas" },
      { key: "D", text: "Loquat dan jeruk nipis" },
    ],
    correctKey: "B",
    explanationId: "Apel, anggur, dan pir termasuk pohon buah peluruh daun yang memerlukan suhu dingin/sejuk.",
  },
  {
    id: "ag-p1-08",
    packId: "dasar",
    subTopic: "Organ Tanaman",
    questionId: "Yang termasuk organ vegetatif (pertumbuhan badan tanaman) adalah...",
    options: [
      { key: "A", text: "Bunga, buah, dan benih" },
      { key: "B", text: "Akar, batang, dan daun" },
      { key: "C", text: "Kelopak, serbuk sari, dan biji" },
      { key: "D", text: "Buah, akar, dan biji" },
    ],
    correctKey: "B",
    explanationId: "Organ vegetatif terdiri atas akar, batang, dan daun; sedangkan bunga, buah, dan benih adalah organ generatif.",
  },
  {
    id: "ag-p1-09",
    packId: "dasar",
    subTopic: "Organ Tanaman",
    questionId: "Bunga, buah, dan benih pada tanaman budidaya digolongkan sebagai...",
    options: [
      { key: "A", text: "Organ generatif" },
      { key: "B", text: "Organ vegetatif" },
      { key: "C", text: "Organ penguat tanah" },
      { key: "D", text: "Organ transpirasi" },
    ],
    correctKey: "A",
    explanationId: "Bunga, buah, dan benih berfungsi untuk perkembangbiakan sehingga disebut organ generatif.",
  },
  {
    id: "ag-p1-10",
    packId: "dasar",
    subTopic: "Fotosintesis",
    questionId: "Bahan utama yang dibutuhkan tanaman untuk menjalankan proses fotosintesis di daun adalah...",
    options: [
      { key: "A", text: "Oksigen, nitrogen, dan kegelapan" },
      { key: "B", text: "Cahaya matahari, karbon dioksida (CO₂), dan air" },
      { key: "C", text: "Pupuk kalium, garam, dan angin" },
      { key: "D", text: "Suhu dingin, oksigen, dan tanah liat" },
    ],
    correctKey: "B",
    explanationId: "Fotosintesis memanfaatkan energi cahaya matahari untuk mengubah CO₂ dan air menjadi karbohidrat serta melepaskan oksigen.",
  },
  {
    id: "ag-p1-11",
    packId: "dasar",
    subTopic: "Respirasi Tanaman",
    questionId: "Apa dampak yang terjadi pada tanaman apabila suhu malam hari terlalu tinggi?",
    options: [
      { key: "A", text: "Fotosintesis berlangsung dua kali lebih cepat di malam hari" },
      { key: "B", text: "Respirasi meningkat sehingga konsumsi karbohidrat bertambah dan pertumbuhan terganggu" },
      { key: "C", text: "Stomata membeku sehingga air berhenti mengalir" },
      { key: "D", text: "Benih langsung berubah menjadi buah tanpa berbunga" },
    ],
    correctKey: "B",
    explanationId: "Di malam hari tidak ada fotosintesis; jika suhu malam terlalu tinggi, respirasi meningkat tajam dan menghabiskan cadangan karbohidrat tanaman.",
  },
  {
    id: "ag-p1-12",
    packId: "dasar",
    subTopic: "Transpirasi",
    questionId: "Proses penguapan air dari daun melalui stomata yang membantu menjaga suhu daun dan menarik air dari akar disebut...",
    options: [
      { key: "A", text: "Fermentasi" },
      { key: "B", text: "Transpirasi" },
      { key: "C", text: "Heterosis" },
      { key: "D", text: "Pelumpuran" },
    ],
    correctKey: "B",
    explanationId: "Transpirasi adalah penguapan air melalui stomata daun yang berperan mendinginkan tanaman dan mendorong penyerapan air/hara dari akar.",
  },
  {
    id: "ag-p1-13",
    packId: "dasar",
    subTopic: "Perkecambahan",
    questionId: "Tiga syarat utama yang wajib dipenuhi agar benih dapat berkecambah dengan baik adalah...",
    options: [
      { key: "A", text: "Air, suhu udara yang sesuai, dan oksigen" },
      { key: "B", text: "Air, karbon dioksida (CO₂), dan pupuk NPK" },
      { key: "C", text: "Cahaya terik, angin kencang, dan pestisida" },
      { key: "D", text: "Suhu beku, oksigen, dan tanah liat" },
    ],
    correctKey: "A",
    explanationId: "Tiga syarat mutlak perkecambahan adalah air, suhu sesuai, dan oksigen (bukan CO₂).",
  },
  {
    id: "ag-p1-14",
    packId: "dasar",
    subTopic: "Benih Fotoblastik",
    questionId: "Contoh tanaman yang benihnya bersifat fotoblastik positif (memerlukan cahaya untuk berkecambah) sehingga tidak boleh ditutup tanah terlalu tebal adalah...",
    options: [
      { key: "A", text: "Wortel dan selada (letus)" },
      { key: "B", text: "Bawang bombai dan tomat saja" },
      { key: "C", text: "Kentang dan ubi jalar" },
      { key: "D", text: "Apel dan pir" },
    ],
    correctKey: "A",
    explanationId: "Wortel dan selada (letus) termasuk benih fotoblastik positif yang membutuhkan rangsangan cahaya saat berkecambah.",
  },
  {
    id: "ag-p1-15",
    packId: "dasar",
    subTopic: "Benih F1",
    questionId: "Keunggulan utama penggunaan benih hibrida F1 pada pertanian modern adalah memanfaatkan gejala heterosis, yaitu...",
    options: [
      { key: "A", text: "Tanaman tidak membutuhkan air sama sekali" },
      { key: "B", text: "Pertumbuhan lebih kuat, hasil tinggi, dan ukuran panen lebih seragam" },
      { key: "C", text: "Benih keturunan berikutnya pasti identik 100% jika ditanam ulang" },
      { key: "D", text: "Tidak bisa diserang serangga hama apapun" },
    ],
    correctKey: "B",
    explanationId: "Efek heterosis (vigor hibrida) pada benih F1 menghasilkan tanaman yang tumbuh kuat, produktif, dan seragam.",
  },
  {
    id: "ag-p1-16",
    packId: "dasar",
    subTopic: "Diferensiasi Bunga",
    questionId: "Tanaman yang diferensiasi pucuk bunganya dipengaruhi oleh kondisi hari panjang (periode gelap pendek) sehingga mudah berbunga di akhir musim semi/panas adalah...",
    options: [
      { key: "A", text: "Bayam" },
      { key: "B", text: "Tomat" },
      { key: "C", text: "Kentang" },
      { key: "D", text: "Konnyaku" },
    ],
    correctKey: "A",
    explanationId: "Bayam adalah tanaman hari panjang (gelap pendek); diferensiasi bunganya dipicu oleh panjang penyinaran, sedangkan tomat berbunga teratur sesuai fase tumbuh.",
  },
  {
    id: "ag-p1-17",
    packId: "dasar",
    subTopic: "Famili Tanaman",
    questionId: "Kelompok tanaman berikut yang seluruhnya termasuk famili Terong-terongan (Solanaceae) adalah...",
    options: [
      { key: "A", text: "Tomat, terong, dan kentang" },
      { key: "B", text: "Mentimun, semangka, dan melon" },
      { key: "C", text: "Lobak, kubis, dan sawi" },
      { key: "D", text: "Kacang tanah, kedelai, dan buncis" },
    ],
    correctKey: "A",
    explanationId: "Tomat, terong, dan kentang berasal dari satu famili (Terong-terongan), sehingga tidak disarankan ditanam berturut-turut di petak yang sama.",
  },
  {
    id: "ag-p1-18",
    packId: "dasar",
    subTopic: "Famili Tanaman",
    questionId: "Mentimun, melon, dan semangka termasuk dalam satu famili tanaman, yaitu...",
    options: [
      { key: "A", text: "Famili Labu-labuan (Cucurbitaceae)" },
      { key: "B", text: "Famili Kubis-kubisan (Brassicaceae)" },
      { key: "C", text: "Famili Kenikir (Asteraceae)" },
      { key: "D", text: "Famili Polong-polongan (Fabaceae)" },
    ],
    correctKey: "A",
    explanationId: "Mentimun, melon, dan semangka merupakan anggota famili Labu-labuan.",
  },
  {
    id: "ag-p1-19",
    packId: "dasar",
    subTopic: "Famili Tanaman",
    questionId: "Pasangan tanaman dan familinya yang BENAR di bawah ini adalah...",
    options: [
      { key: "A", text: "Lobak → Kubis-kubisan; Gobo → Kenikir; Kacang tanah → Polong-polongan" },
      { key: "B", text: "Lobak → Labu-labuan; Gobo → Polong-polongan; Tomat → Kubis-kubisan" },
      { key: "C", text: "Kentang → Kenikir; Semangka → Terong-terongan; Bayam → Labu-labuan" },
      { key: "D", text: "Kacang tanah → Kubis-kubisan; Melon → Polong-polongan; Terong → Kenikir" },
    ],
    correctKey: "A",
    explanationId: "Lobak termasuk Kubis-kubisan, gobo (burdock) termasuk Kenikir, dan kacang tanah termasuk Polong-polongan.",
  },
  {
    id: "ag-p1-20",
    packId: "dasar",
    subTopic: "Beras Pakan Ternak",
    questionId: "Salah satu kriteria penting dalam memilih varietas padi untuk beras pakan ternak adalah...",
    options: [
      { key: "A", text: "Memiliki daya tahan penyakit yang baik serta hasil panen tinggi" },
      { key: "B", text: "Harus berwarna merah cerah dan berukuran sangat kecil" },
      { key: "C", text: "Hanya bisa ditanam di dalam rumah kaca Venlo" },
      { key: "D", text: "Tidak boleh diberikan air selama masa pertumbuhan" },
    ],
    correctKey: "A",
    explanationId: "Beras pakan ternak diprioritaskan pada varietas yang tahan penyakit dan berproduktivitas tinggi agar efisien secara biaya.",
  },

  // ==================== PAKET 2: TANAH, PUPUK, IRIGASI & RUMAH KACA (20 SOAL) ====================
  {
    id: "ag-p2-01",
    packId: "tanah",
    subTopic: "Tekstur Tanah",
    questionId: "Dalam klasifikasi tekstur tanah di Jepang, tanah 'geluh lempung' memiliki persentase kandungan liat sebesar...",
    options: [
      { key: "A", text: "5,0% – 10,0%" },
      { key: "B", text: "25,0% – 37,5%" },
      { key: "C", text: "60,0% – 75,0%" },
      { key: "D", text: "85,0% – 95,0%" },
    ],
    correctKey: "B",
    explanationId: "Tanah geluh lempung dalam standar tekstur tanah Jepang memiliki proporsi partikel liat antara 25,0% hingga 37,5%.",
  },
  {
    id: "ag-p2-02",
    packId: "tanah",
    subTopic: "Jenis Tanah Jepang",
    questionId: "Tanah berwarna gelap yang banyak tersebar di dataran tinggi Jepang dan berasal dari endapan abu vulkanik disebut...",
    options: [
      { key: "A", text: "Tanah Andosol (Kurobokudo)" },
      { key: "B", text: "Tanah Pasir Pantai" },
      { key: "C", text: "Tanah Gambut Kutub" },
      { key: "D", text: "Tanah Kapur Laut" },
    ],
    correctKey: "A",
    explanationId: "Andosol (tanah abu vulkanik) adalah jenis tanah khas lahan dataran tinggi/ladang di Jepang.",
  },
  {
    id: "ag-p2-03",
    packId: "tanah",
    subTopic: "Struktur Tanah",
    questionId: "Mengapa struktur tanah remah (agregat) dianggap paling ideal untuk budidaya tanaman?",
    options: [
      { key: "A", text: "Karena tanah menjadi sangat keras seperti beton" },
      { key: "B", text: "Karena memiliki ventilasi udara, daya simpan air, dan retensi nutrisi yang seimbang" },
      { key: "C", text: "Karena membuat air hujan langsung menggenang di permukaan" },
      { key: "D", text: "Karena membunuh seluruh mikroorganisme tanah" },
    ],
    correctKey: "B",
    explanationId: "Struktur tanah remah memiliki pori makro (ventilasi & drainase) dan pori mikro (menahan air & hara) secara seimbang.",
  },
  {
    id: "ag-p2-04",
    packId: "tanah",
    subTopic: "pH Tanah",
    questionId: "Tanah yang memiliki nilai pH di bawah 7 disebut tanah asam. Berapakah kisaran pH tanah yang paling cocok untuk pertumbuhan bayam?",
    options: [
      { key: "A", text: "pH 3,5 – 4,5" },
      { key: "B", text: "pH 6,6 – 7,0" },
      { key: "C", text: "pH 8,5 – 9,5" },
      { key: "D", text: "pH 10,0 – 11,0" },
    ],
    correctKey: "B",
    explanationId: "Bayam peka terhadap tanah terlalu asam; kisaran optimalnya adalah pH 6,6–7,0 (agak asam mendekati netral).",
  },
  {
    id: "ag-p2-05",
    packId: "tanah",
    subTopic: "Pembajakan Tanah",
    questionId: "Tujuan utama dilakukannya pembajakan lahan sebelum menanam adalah memperbaiki...",
    options: [
      { key: "A", text: "Sifat fisik tanah (kegemburan, sirkulasi udara, dan drainase)" },
      { key: "B", text: "Kandungan pestisida sintetis di dalam tanah" },
      { key: "C", text: "Warna daun tanaman yang sudah dipanen" },
      { key: "D", text: "Intensitas sinar matahari di dalam rumah kaca" },
    ],
    correctKey: "A",
    explanationId: "Pembajakan memperbaiki sifat fisik tanah (menggemburkan dan melancarkan udara/air), bukan mengubah sifat kimia tanah secara langsung.",
  },
  {
    id: "ag-p2-06",
    packId: "tanah",
    subTopic: "Rotasi Tanaman",
    questionId: "Menanam tanaman dari famili yang sama terus-menerus di lahan yang sama tanpa jeda dapat menyebabkan...",
    options: [
      { key: "A", text: "Hasil panen selalu berlipat ganda setiap musim" },
      { key: "B", text: "Gangguan tanam berulang akibat penumpukan patogen tertentu dan terkurasnya unsur hara spesifik" },
      { key: "C", text: "pH tanah otomatis menjadi 7,0 selamanya" },
      { key: "D", text: "Tidak perlunya penyiraman di musim panas" },
    ],
    correctKey: "B",
    explanationId: "Penanaman berurutan satu famili memicu penyakit tular tanah (patogen meningkat) dan ketimpangan hara; cegah dengan rotasi tanaman.",
  },
  {
    id: "ag-p2-07",
    packId: "tanah",
    subTopic: "Unsur Pupuk Utama",
    questionId: "Tiga unsur hara makro utama (3 elemen pupuk) yang paling dibutuhkan tanaman adalah...",
    options: [
      { key: "A", text: "Nitrogen (N), Fosfor (P), dan Kalium (K)" },
      { key: "B", text: "Oksigen, Karbon, dan Hidrogen" },
      { key: "C", text: "Besi, Seng, dan Tembaga" },
      { key: "D", text: "Natrium, Klorin, dan Merkuri" },
    ],
    correctKey: "A",
    explanationId: "Tiga unsur utama pupuk adalah Nitrogen (N), Fosfor (P), dan Kalium (K).",
  },
  {
    id: "ag-p2-08",
    packId: "tanah",
    subTopic: "Hitung Pupuk NPK",
    questionId: "Seorang petani menyiapkan 4 karung pupuk majemuk seberat 25 kg per karung dengan rasio NPK 11-6-8. Berapakah total berat unsur Nitrogen (N) di dalamnya?",
    options: [
      { key: "A", text: "6 kg" },
      { key: "B", text: "8 kg" },
      { key: "C", text: "11 kg" },
      { key: "D", text: "25 kg" },
    ],
    correctKey: "C",
    explanationId: "Total pupuk = 4 × 25 kg = 100 kg. Rasio N = 11%, sehingga berat Nitrogen = 100 kg × 11% = 11 kg.",
  },
  {
    id: "ag-p2-09",
    packId: "tanah",
    subTopic: "Hitung Pupuk Superfosfat",
    questionId: "Untuk memenuhi kebutuhan 15 kg unsur Fosfor (P) menggunakan pupuk Superfosfat yang berkadar Fosfor 30%, berapa kg pupuk Superfosfat yang diperlukan?",
    options: [
      { key: "A", text: "4,5 kg" },
      { key: "B", text: "30 kg" },
      { key: "C", text: "45 kg" },
      { key: "D", text: "50 kg" },
    ],
    correctKey: "D",
    explanationId: "Berat pupuk = Target Fosfor ÷ Kadar % = 15 kg ÷ 0,30 = 50 kg.",
  },
  {
    id: "ag-p2-10",
    packId: "tanah",
    subTopic: "Hitung Pupuk NPK",
    questionId: "Dalam 1 karung pupuk seberat 20 kg dengan komposisi NPK 10-8-8, berapa kg kandungan unsur Fosfor (P)?",
    options: [
      { key: "A", text: "1,6 kg" },
      { key: "B", text: "2,0 kg" },
      { key: "C", text: "8,0 kg" },
      { key: "D", text: "16,0 kg" },
    ],
    correctKey: "A",
    explanationId: "Angka kedua adalah Fosfor (8%). Jadi kandungan Fosfor = 20 kg × 8% = 1,6 kg.",
  },
  {
    id: "ag-p2-11",
    packId: "tanah",
    subTopic: "Hitung Pupuk NPK",
    questionId: "Dalam 1 karung pupuk seberat 50 kg dengan rasio NPK 10-8-8, berapakah kandungan unsur Kalium (K)?",
    options: [
      { key: "A", text: "2 kg" },
      { key: "B", text: "4 kg" },
      { key: "C", text: "5 kg" },
      { key: "D", text: "8 kg" },
    ],
    correctKey: "B",
    explanationId: "Angka ketiga adalah Kalium (8%). Berat Kalium = 50 kg × 8% = 4 kg.",
  },
  {
    id: "ag-p2-12",
    packId: "tanah",
    subTopic: "Jenis Pupuk",
    questionId: "Ciri khas pupuk kerja cepat dibandingkan pupuk lepas lambat adalah...",
    options: [
      { key: "A", text: "Efeknya langsung terasa setelah aplikasi dan bertahan sekitar 30 hari" },
      { key: "B", text: "Baru mulai bekerja setelah 2 tahun di dalam tanah" },
      { key: "C", text: "Hanya boleh dipakai untuk pohon buah peluruh" },
      { key: "D", text: "Tidak larut dalam air sama sekali" },
    ],
    correctKey: "A",
    explanationId: "Pupuk kerja cepat segera larut dan diserap tanaman dengan durasi efektif sekitar 30 hari.",
  },
  {
    id: "ag-p2-13",
    packId: "tanah",
    subTopic: "Pemulsaan (Mulsa)",
    questionId: "Perbedaan fungsi utama antara mulsa plastik bening dan mulsa plastik hitam adalah...",
    options: [
      { key: "A", text: "Mulsa bening paling efektif menaikkan suhu tanah; mulsa hitam paling efektif menekan gulma" },
      { key: "B", text: "Mulsa bening menurunkan suhu hingga beku; mulsa hitam mempercepat tumbuh gulma" },
      { key: "C", text: "Mulsa hitam hanya untuk atap rumah kaca; mulsa bening untuk membungkus pupuk" },
      { key: "D", text: "Keduanya memiliki fungsi yang 100% identik tanpa perbedaan" },
    ],
    correctKey: "A",
    explanationId: "Mulsa bening meneruskan cahaya sehingga pemanasan tanah tertinggi; mulsa hitam memblokir cahaya sehingga efektif mencegah gulma.",
  },
  {
    id: "ag-p2-14",
    packId: "tanah",
    subTopic: "Limbah Pertanian",
    questionId: "Bagaimana cara penanganan limbah plastik mulsa atau membran rumah kaca bekas yang BENAR sesuai aturan lingkungan di Jepang?",
    options: [
      { key: "A", text: "Dibakar di pinggir sawah agar cepat habis" },
      { key: "B", text: "Dihanyutkan ke saluran irigasi sungai" },
      { key: "C", text: "Dikumpulkan dan diserahkan kepada pengelola/ahli limbah industri berizin" },
      { key: "D", text: "Dikubur dalam-dalam di bawah bedengan sayur" },
    ],
    correctKey: "C",
    explanationId: "Limbah plastik pertanian wajib diserahkan ke pengelola limbah berizin; membakar sembarangan atau membuang ke sungai melanggar hukum.",
  },
  {
    id: "ag-p2-15",
    packId: "tanah",
    subTopic: "Penyiraman & Air Tanah",
    questionId: "Untuk menghemat air saat menyiram tanaman di rumah kaca, penyiraman diarahkan ke pangkal tanaman memakai selang tetes (tube). Berapa kadar air tanah ideal yang diukur dengan tensiometer?",
    options: [
      { key: "A", text: "5% – 15%" },
      { key: "B", text: "35% – 55%" },
      { key: "C", text: "80% – 95%" },
      { key: "D", text: "100% tergenang penuh" },
    ],
    correctKey: "B",
    explanationId: "Kadar air tanah optimal umumnya 35–55% dan dipantau menggunakan alat tensiometer.",
  },
  {
    id: "ag-p2-16",
    packId: "tanah",
    subTopic: "Drainase Lahan",
    questionId: "Pada lahan pertanian yang memiliki permukaan air tanah tinggi dan mudah becek, tindakan budidaya yang tepat adalah...",
    options: [
      { key: "A", text: "Membuat bedengan yang tinggi agar akar mendapat drainase baik" },
      { key: "B", text: "Menanam di dalam lubang sedalam mungkin" },
      { key: "C", text: "Memadatkan tanah dengan alat berat agar air tidak meresap" },
      { key: "D", text: "Menyiram dua kali lebih banyak setiap sore" },
    ],
    correctKey: "A",
    explanationId: "Bedengan tinggi menjauhkan zona perakaran dari genangan air tanah sehingga akar tidak membusuk.",
  },
  {
    id: "ag-p2-17",
    packId: "tanah",
    subTopic: "Tipe Rumah Kaca",
    questionId: "Salah satu kelemahan yang perlu diperhatikan pada rumah kaca tipe Venlo dibandingkan tipe tunggal adalah...",
    options: [
      { key: "A", text: "Bagian sambungan atap (talang) sedikit menghalangi masuknya cahaya matahari" },
      { key: "B", text: "Tidak bisa dipasang jendela ventilasi sama sekali" },
      { key: "C", text: "Hanya bisa dipakai untuk menanam padi sawah" },
      { key: "D", text: "Tidak boleh digunakan di musim dingin" },
    ],
    correctKey: "A",
    explanationId: "Pada rumah kaca tipe Venlo (atap ganda bersambung), area sambungan rangka/talang berpotensi sedikit mengurangi intensitas cahaya.",
  },
  {
    id: "ag-p2-18",
    packId: "tanah",
    subTopic: "Bahan Penutup Rumah Kaca",
    questionId: "Bahan penutup rumah kaca yang memiliki keunggulan daya tembus cahaya tinggi dan retensi panas baik adalah membran vinil klorida, sedangkan kain yang menghalangi cahaya berlebih namun tetap berventilasi disebut...",
    options: [
      { key: "A", text: "Kain kanreisha" },
      { key: "B", text: "Pelat besi bergelombang" },
      { key: "C", text: "Rockwool padat" },
      { key: "D", text: "Kertas koran" },
    ],
    correctKey: "A",
    explanationId: "Kain kanreisha dipakai untuk naungan (mengurangi cahaya terik) sekaligus tetap meloloskan sirkulasi udara; kain nonwoven dipakai sebagai tirai retensi panas.",
  },
  {
    id: "ag-p2-19",
    packId: "tanah",
    subTopic: "Hidroponik",
    questionId: "Budidaya tanaman tanpa tanah menggunakan larutan nutrisi yang tidak memakai media padat disebut sistem hiponika, sedangkan yang memakai media wol batu buatan disebut...",
    options: [
      { key: "A", text: "Kultur rockwool" },
      { key: "B", text: "Shirokaki" },
      { key: "C", text: "Andosol" },
      { key: "D", text: "Pemulsaan hitam" },
    ],
    correctKey: "A",
    explanationId: "Kultur rockwool menggunakan media wol batu buatan untuk menopang akar sekaligus mengalirkan larutan nutrisi hidroponik.",
  },
  {
    id: "ag-p2-20",
    packId: "tanah",
    subTopic: "Pasca Panen",
    questionId: "Tujuan utama dilakukannya pra-pendinginan (pre-cooling / yorei) segera setelah sayuran dipanen adalah...",
    options: [
      { key: "A", text: "Menurunkan suhu panas lapang agar respirasi melambat dan kesegaran tetap terjaga" },
      { key: "B", text: "Membekukan seluruh air dalam sayur hingga menjadi es keras" },
      { key: "C", text: "Menambah kadar pestisida pada permukaan daun" },
      { key: "D", text: "Mempercepat pembusukan agar rasa menjadi asam" },
    ],
    correctKey: "A",
    explanationId: "Pra-pendinginan menurunkan suhu produk pasca panen sehingga laju respirasi berkurang dan kesegaran bertahan lebih lama selama distribusi.",
  },

  // ==================== PAKET 3: PADI, MESIN, BBM, PESTISIDA & K3 (20 SOAL) ====================
  {
    id: "ag-p3-01",
    packId: "padi",
    subTopic: "Struktur Benih Padi",
    questionId: "Bagian di dalam kulit padi adalah beras cokelat yang tersusun atas dua komponen utama, yaitu...",
    options: [
      { key: "A", text: "Endosperma dan embrio" },
      { key: "B", text: "Stomata dan klorofil" },
      { key: "C", text: "Batang dan akar tunggang" },
      { key: "D", text: "Kelopak dan benang sari" },
    ],
    correctKey: "A",
    explanationId: "Beras cokelat tersusun dari endosperma (cadangan makanan/pati) dan embrio (calon tanaman baru).",
  },
  {
    id: "ag-p3-02",
    packId: "padi",
    subTopic: "Perendaman Benih Padi",
    questionId: "Berapa lama waktu dan suhu air yang tepat pada tahap perendaman benih padi sebelum pertunasan?",
    options: [
      { key: "A", text: "1–2 hari pada suhu 50°C" },
      { key: "B", text: "7–10 hari pada suhu 10–15°C" },
      { key: "C", text: "30 hari pada suhu 0°C" },
      { key: "D", text: "6 jam pada suhu 40°C" },
    ],
    correctKey: "B",
    explanationId: "Perendaman benih padi (shinsu) dilakukan selama 7–10 hari dalam air bersuhu 10–15°C agar benih menyerap air merata.",
  },
  {
    id: "ag-p3-03",
    packId: "padi",
    subTopic: "Penghangatan Pertunasan",
    questionId: "Setelah perendaman, tahap penghangatan pertunasan (saiga) benih padi dilakukan pada kisaran suhu...",
    options: [
      { key: "A", text: "10–12°C" },
      { key: "B", text: "20–22°C" },
      { key: "C", text: "30–32°C" },
      { key: "D", text: "55–60°C" },
    ],
    correctKey: "C",
    explanationId: "Penghangatan pertunasan padi dilakukan pada suhu 30–32°C untuk merangsang keluarnya tunas secara serentak.",
  },
  {
    id: "ag-p3-04",
    packId: "padi",
    subTopic: "Pembibitan Padi",
    questionId: "Lama masa pembibitan untuk 'bibit muda' dan 'bibit sedang' pada budidaya padi sawah adalah...",
    options: [
      { key: "A", text: "Bibit muda 5–7 hari; bibit sedang 10–12 hari" },
      { key: "B", text: "Bibit muda 20–25 hari; bibit sedang 30–35 hari" },
      { key: "C", text: "Bibit muda 45–50 hari; bibit sedang 70–80 hari" },
      { key: "D", text: "Bibit muda 90 hari; bibit sedang 120 hari" },
    ],
    correctKey: "B",
    explanationId: "Standar ASAT: bibit muda berumur 20–25 hari dan bibit sedang berumur 30–35 hari.",
  },
  {
    id: "ag-p3-05",
    packId: "padi",
    subTopic: "Pengolahan Sawah",
    questionId: "Proses melumpurkan dan meratakan permukaan tanah sawah yang sudah digenangi air sebelum menanam bibit padi disebut...",
    options: [
      { key: "A", text: "Shirokaki (pelumpuran sawah)" },
      { key: "B", text: "Yorei (pra-pendinginan)" },
      { key: "C", text: "Hidroponik" },
      { key: "D", text: "Mulching" },
    ],
    correctKey: "A",
    explanationId: "Shirokaki adalah proses pelumpuran sawah agar permukaan rata, memudahkan tanam bibit, dan menahan kebocoran air.",
  },
  {
    id: "ag-p3-06",
    packId: "padi",
    subTopic: "Pemupukan Malai",
    questionId: "Kapan waktu yang tepat untuk memberikan pemupukan malai (hogoe) pada tanaman padi?",
    options: [
      { key: "A", text: "15–25 hari sebelum malai keluar" },
      { key: "B", text: "2 hari setelah padi dipanen" },
      { key: "C", text: "Saat benih masih direndam di dalam karung" },
      { key: "D", text: "Pada pertengahan musim dingin bersalju" },
    ],
    correctKey: "A",
    explanationId: "Pemupukan malai diberikan 15–25 hari sebelum keluarnya malai untuk mendukung jumlah dan pengisian bulir gabah.",
  },
  {
    id: "ag-p3-07",
    packId: "padi",
    subTopic: "Panen & Pengeringan Padi",
    questionId: "Gabah padi yang baru dipanen memiliki kadar air sekitar 20–27%. Hingga kadar air berapakah gabah harus dikeringkan agar aman disimpan?",
    options: [
      { key: "A", text: "14% – 15%" },
      { key: "B", text: "30% – 35%" },
      { key: "C", text: "1% – 2%" },
      { key: "D", text: "50% – 60%" },
    ],
    correctKey: "A",
    explanationId: "Gabah panen (20–27% air) wajib dikeringkan hingga 14–15% agar tidak mudah rusak atau berjamur saat disimpan.",
  },
  {
    id: "ag-p3-08",
    packId: "padi",
    subTopic: "Penyakit Padi",
    questionId: "Penyakit jamur utama yang menyerang daun dan leher malai padi serta sering diujikan dalam ASAT adalah...",
    options: [
      { key: "A", text: "Penyakit blas (imochi-byou)" },
      { key: "B", text: "Penyakit malaria daun" },
      { key: "C", text: "Flu burung" },
      { key: "D", text: "Karat besi" },
    ],
    correctKey: "A",
    explanationId: "Penyakit blas (imochi-byou) merupakan penyakit penting pada daun dan malai padi yang dapat menurunkan panen drastis.",
  },
  {
    id: "ag-p3-09",
    packId: "padi",
    subTopic: "Mesin Pertanian",
    questionId: "Mesin pertanian yang digunakan untuk menanam bibit padi atau sayuran secara mekanis di lahan disebut...",
    options: [
      { key: "A", text: "Transplanter" },
      { key: "B", text: "Combine" },
      { key: "C", text: "Hammer knife" },
      { key: "D", text: "Speed sprayer" },
    ],
    correctKey: "A",
    explanationId: "Transplanter adalah mesin penanam bibit; Seeder penabur benih; Combine pemanen & perontok padi.",
  },
  {
    id: "ag-p3-10",
    packId: "padi",
    subTopic: "Mesin Pertanian",
    questionId: "Pasangan nama mesin pertanian dan fungsinya yang TEPAT adalah...",
    options: [
      { key: "A", text: "Combine = panen & merontokkan padi; Rotary = membajak tanah; Speed sprayer = menyemprot pestisida" },
      { key: "B", text: "Combine = menabur benih; Seeder = memotong gulma; Hammer knife = mengeringkan gabah" },
      { key: "C", text: "Rotary = menyemprot pestisida; Transplanter = membajak tanah; Seeder = memanen padi" },
      { key: "D", text: "Speed sprayer = menanam bibit; Hammer knife = mengukur pH tanah; Combine = menyiram tetes" },
    ],
    correctKey: "A",
    explanationId: "Combine untuk panen & perontokan, Rotary/Rotary harrow untuk membajak, Speed sprayer untuk menyemprot hama, dan Hammer knife untuk memotong gulma.",
  },
  {
    id: "ag-p3-11",
    packId: "padi",
    subTopic: "Bahan Bakar Mesin",
    questionId: "Jenis bahan bakar yang umumnya digunakan untuk menggerakkan traktor dan mesin combine adalah...",
    options: [
      { key: "A", text: "Minyak ringan (solar / keiyu)" },
      { key: "B", text: "Bensin campuran oli 2-tak" },
      { key: "C", text: "Gas elpiji rumah tangga" },
      { key: "D", text: "Alkohol murni" },
    ],
    correctKey: "A",
    explanationId: "Traktor dan combine bermesin diesel memakai minyak ringan (solar); pemotong rumput memakai bensin campuran; pengering biji-bijian memakai minyak berat.",
  },
  {
    id: "ag-p3-12",
    packId: "padi",
    subTopic: "Listrik Pertanian",
    questionId: "Sumber listrik 200V tiga fasa di fasilitas pertanian Jepang umumnya digunakan untuk mengoperasikan...",
    options: [
      { key: "A", text: "Mesin pengering biji-bijian, motor penggerak besar, dan pemanas" },
      { key: "B", text: "Senter saku dan jam tangan digital" },
      { key: "C", text: "Pemotong rumput gendong bensin" },
      { key: "D", text: "Gunting pangkas manual" },
    ],
    correctKey: "A",
    explanationId: "Listrik tiga fasa 200V memasok tenaga untuk peralatan berdaya besar seperti pengering biji-bijian, motor penggerak, dan pemanas.",
  },
  {
    id: "ag-p3-13",
    packId: "padi",
    subTopic: "K3 Mesin & BBM",
    questionId: "Manakah tindakan keselamatan kerja (K3) yang BENAR saat menangani traktor dan bahan bakar?",
    options: [
      { key: "A", text: "Menyimpan bensin di dalam jeriken polietilen khusus minyak tanah" },
      { key: "B", text: "Mengisi bahan bakar saat mesin masih menyala agar hemat waktu" },
      { key: "C", text: "Mematikan mesin saat mengisi BBM/membuka tutup mesin, serta menyambung pedal rem kiri-kanan traktor saat berjalan di jalan raya" },
      { key: "D", text: "Membiarkan pedal rem kiri-kanan terpisah saat melaju kencang di jalan aspal" },
    ],
    correctKey: "C",
    explanationId: "Wajib matikan mesin saat isi BBM atau periksa bagian dalam, kunci sambungan pedal rem kiri-kanan saat berkendara di jalan, dan jangan simpan bensin di tangki polietilen minyak tanah.",
  },
  {
    id: "ag-p3-14",
    packId: "padi",
    subTopic: "Jenis Pestisida",
    questionId: "Pestisida yang digunakan khusus untuk membasmi gulma/rumput pengganggu disebut...",
    options: [
      { key: "A", text: "Herbisida" },
      { key: "B", text: "Insektisida" },
      { key: "C", text: "Pupuk dasar" },
      { key: "D", text: "Tensiometer" },
    ],
    correctKey: "A",
    explanationId: "Herbisida membasmi gulma, sedangkan insektisida membasmi serangga hama.",
  },
  {
    id: "ag-p3-15",
    packId: "padi",
    subTopic: "Pengendalian Non-Kimia",
    questionId: "Contoh metode pengendalian hama pertanian tanpa menyemprotkan pestisida kimia adalah pemanfaatan...",
    options: [
      { key: "A", text: "Feromon seks untuk mengganggu perkawinan atau menjebak serangga hama" },
      { key: "B", text: "Minyak berat yang disiram ke seluruh daun" },
      { key: "C", text: "Bensin campuran di saluran irigasi" },
      { key: "D", text: "Membakar plastik mulsa di pinggir kebun" },
    ],
    correctKey: "A",
    explanationId: "Feromon seks merupakan teknik pengendalian hama ramah lingkungan tanpa bahan kimia beracun.",
  },
  {
    id: "ag-p3-16",
    packId: "padi",
    subTopic: "Hitung Pengenceran Pestisida",
    questionId: "Untuk membuat 25 Liter larutan pestisida dengan rasio pengenceran 1000 kali, berapa mL pestisida pekat yang harus dicampurkan?",
    options: [
      { key: "A", text: "2,5 mL" },
      { key: "B", text: "25 mL" },
      { key: "C", text: "250 mL" },
      { key: "D", text: "2.500 mL" },
    ],
    correctKey: "B",
    explanationId: "25 Liter = 25.000 mL. Dibagi 1000 = 25 mL pestisida.",
  },
  {
    id: "ag-p3-17",
    packId: "padi",
    subTopic: "Hitung Pengenceran Pestisida",
    questionId: "Jika petani membutuhkan 40 Liter larutan pestisida dengan pengenceran 1000 kali, berapa mL pestisida yang diperlukan?",
    options: [
      { key: "A", text: "4 mL" },
      { key: "B", text: "14 mL" },
      { key: "C", text: "40 mL" },
      { key: "D", text: "400 mL" },
    ],
    correctKey: "C",
    explanationId: "40 Liter = 40.000 mL ÷ 1000 = 40 mL pestisida.",
  },
  {
    id: "ag-p3-18",
    packId: "padi",
    subTopic: "Hitung Pengenceran Pestisida",
    questionId: "Tersedia 0,5 mL pestisida cair yang harus diencerkan 1000 kali. Berapa mL air yang harus dicampurkan?",
    options: [
      { key: "A", text: "50 mL" },
      { key: "B", text: "500 mL" },
      { key: "C", text: "5.000 mL" },
      { key: "D", text: "5 mL" },
    ],
    correctKey: "B",
    explanationId: "0,5 mL × 1000 = 500 mL air.",
  },
  {
    id: "ag-p3-19",
    packId: "padi",
    subTopic: "Prosedur Semprot Pestisida",
    questionId: "Kapan waktu terbaik menyemprot pestisida dan bagaimana posisi tubuh pekerja terhadap arah angin?",
    options: [
      { key: "A", text: "Siang terik berangin kencang, menghadap arah angin" },
      { key: "B", text: "Pagi hari saat tidak berangin, posisi tubuh membelakangi arah angin" },
      { key: "C", text: "Saat hujan deras agar pestisida cepat larut" },
      { key: "D", text: "Malam hari tanpa masker dan tanpa kacamata" },
    ],
    correctKey: "B",
    explanationId: "Semprot pada pagi hari yang tenang dengan posisi membelakangi arah angin agar kabut obat tidak terhirup atau mengenai mata.",
  },
  {
    id: "ag-p3-20",
    packId: "padi",
    subTopic: "APD & Kebersihan Pasca Semprot",
    questionId: "Setelah selesai menyemprot pestisida dengan APD lengkap (topi, kacamata, masker, baju lengan panjang, sarung tangan karet), urutan kebersihan yang benar adalah...",
    options: [
      { key: "A", text: "Langsung makan siang lalu tidur" },
      { key: "B", text: "Mencuci peralatan semprot → mencuci tangan/kulit dengan sabun → berkumur" },
      { key: "C", text: "Menyimpan alat kotor di dapur lalu mengganti topi saja" },
      { key: "D", text: "Melepas kacamata saat masih menyemprot agar penglihatan jelas" },
    ],
    correctKey: "B",
    explanationId: "Standar K3 pestisida setelah selesai: cuci peralatan semprot, cuci tangan/wajah dengan sabun, lalu berkumur.",
  },

  // ==================== PAKET 4: KOTOBA & KATA KERJA PERTANIAN (15 SOAL) ====================
  {
    id: "ag-p4-01",
    packId: "kotoba",
    subTopic: "Kata Kerja K3",
    questionJa: "うごいている きかいに 「さわらないで」 ください。",
    questionId: "Apa arti kata kerja 「さわる」 dalam instruksi keselamatan mesin di atas?",
    options: [
      { key: "A", text: "Menyentuh" },
      { key: "B", text: "Mencuci" },
      { key: "C", text: "Membuang" },
      { key: "D", text: "Mengangkut" },
    ],
    correctKey: "A",
    explanationId: "さわる (sawaru) = menyentuh. さわらないでください = Tolong jangan menyentuh.",
  },
  {
    id: "ag-p4-02",
    packId: "kotoba",
    subTopic: "Kata Kerja Mesin",
    questionJa: "ねんりょうを いれる まえに、エンジンを 「けして」 ください。",
    questionId: "Apa arti kata kerja 「けす」 pada kalimat instruksi di atas?",
    options: [
      { key: "A", text: "Menyalakan" },
      { key: "B", text: "Mematikan" },
      { key: "C", text: "Membuka" },
      { key: "D", text: "Menaikkan" },
    ],
    correctKey: "B",
    explanationId: "けす (kesu) = mematikan (mesin/lampu). Lawannya adalah つける (tsukeru) = menyalakan.",
  },
  {
    id: "ag-p4-03",
    packId: "kotoba",
    subTopic: "Kata Kerja Rumah Kaca",
    questionJa: "ハウスの まどを 「あけて」 ください。よるに なったら 「しめて」 ください。",
    questionId: "Arti pasangan kata kerja 「あける」 dan 「しめる」 adalah...",
    options: [
      { key: "A", text: "Membuka dan menutup" },
      { key: "B", text: "Memasukkan dan mengeluarkan" },
      { key: "C", text: "Memakai dan melepas" },
      { key: "D", text: "Memotong dan meletakkan" },
    ],
    correctKey: "A",
    explanationId: "あける (akeru) = membuka; しめる (shimeru) = menutup.",
  },
  {
    id: "ag-p4-04",
    packId: "kotoba",
    subTopic: "Kata Kerja Logistik Panen",
    questionJa: "やさいの はこを トラックに 「のせて」 ください。",
    questionId: "Apa arti kata kerja 「のせる」 dan lawannya 「おろす」?",
    options: [
      { key: "A", text: "Menaikkan (memuat) dan menurunkan barang" },
      { key: "B", text: "Mencuci dan mengeringkan" },
      { key: "C", text: "Membuat dan menggunakan" },
      { key: "D", text: "Menyiram dan memanen" },
    ],
    correctKey: "A",
    explanationId: "のせる (noseru) = menaikkan/memuat ke kendaraan; おろす (orosu) = menurunkan barang.",
  },
  {
    id: "ag-p4-05",
    packId: "kotoba",
    subTopic: "Kata Kerja Panen",
    questionJa: "あかい トマトを 「とって」、かごに 「いれて」 ください。",
    questionId: "Arti pasangan kata kerja 「とる」 dan 「いれる」 dalam konteks panen tomat di atas adalah...",
    options: [
      { key: "A", text: "Memetik/mengambil dan memasukkan" },
      { key: "B", text: "Membuang dan mematikan" },
      { key: "C", text: "Melepas dan berhati-hati" },
      { key: "D", text: "Memotong dan menutup" },
    ],
    correctKey: "A",
    explanationId: "とる (toru) = memetik/mengambil; いれる (ireru) = memasukkan.",
  },
  {
    id: "ag-p4-06",
    packId: "kotoba",
    subTopic: "Kata Kerja APD",
    questionId: "Pasangan kata kerja memakai APD yang BENAR dalam bahasa Jepang adalah...",
    options: [
      { key: "A", text: "Topi → かぶる; Kacamata → かける; Sepatu bot → はく" },
      { key: "B", text: "Topi → はく; Kacamata → きる; Sepatu bot → かぶる" },
      { key: "C", text: "Topi → かける; Kacamata → はく; Sepatu bot → かぶる" },
      { key: "D", text: "Topi → ぬぐ; Kacamata → すてる; Sepatu bot → けす" },
    ],
    correctKey: "A",
    explanationId: "かぶる untuk kepala (topi/helm), かける untuk kacamata, はく untuk kaki/bawah (sepatu bot/celana), dan きる untuk atasan/baju.",
  },
  {
    id: "ag-p4-07",
    packId: "kotoba",
    subTopic: "Kata Kerja Melepas APD",
    questionJa: "さぎょうが おわったら、マスクを 「はずして」、くつしたを 「ぬいで」 ください。",
    questionId: "Apa arti 「はずす」 dan 「ぬぐ」 pada kalimat di atas?",
    options: [
      { key: "A", text: "Melepas (masker/pengait) dan melepas (kaus kaki/sepatu)" },
      { key: "B", text: "Memasang (masker) dan mencuci (kaus kaki)" },
      { key: "C", text: "Membuang (masker) dan membeli (kaus kaki)" },
      { key: "D", text: "Menutup (masker) dan membawa (kaus kaki)" },
    ],
    correctKey: "A",
    explanationId: "はずす dipakai untuk melepas masker/kacamata/sabuk; ぬぐ dipakai untuk melepas baju/sepatu/kaus kaki.",
  },
  {
    id: "ag-p4-08",
    packId: "kotoba",
    subTopic: "Kata Kerja Kerja Lapangan",
    questionJa: "おもい ふくろを そうこまで 「はこんで」、そこに 「おいて」 ください。",
    questionId: "Arti 「はこぶ」 dan 「おく」 adalah...",
    options: [
      { key: "A", text: "Mengangkut/membawa dan meletakkan" },
      { key: "B", text: "Memotong dan membuang" },
      { key: "C", text: "Mencuci dan menyalakan" },
      { key: "D", text: "Mengeluarkan dan menyentuh" },
    ],
    correctKey: "A",
    explanationId: "はこぶ (hakobu) = mengangkut/membawa; おく (oku) = meletakkan.",
  },
  {
    id: "ag-p4-09",
    packId: "kotoba",
    subTopic: "Kata Kerja Kebersihan",
    questionJa: "のうやくを つかった あと、てを よく 「あらって」 ください。",
    questionId: "Apa arti 「つかう」 dan 「あらう」 pada kalimat tersebut?",
    options: [
      { key: "A", text: "Menggunakan dan mencuci" },
      { key: "B", text: "Membuat dan membuang" },
      { key: "C", text: "Membuka dan menutup" },
      { key: "D", text: "Menyentuh dan melepas" },
    ],
    correctKey: "A",
    explanationId: "つかう (tsukau) = menggunakan; あらう (arau) = mencuci.",
  },
  {
    id: "ag-p4-10",
    packId: "kotoba",
    subTopic: "Kata Kerja Peringatan",
    questionJa: "あぶないですから、「きをつけて」 ください。",
    questionId: "Apa arti kata sifat 「あぶない」 dan ungkapan 「きをつける」?",
    options: [
      { key: "A", text: "Berbahaya; berhati-hati" },
      { key: "B", text: "Sibuk; cepat-cepat" },
      { key: "C", text: "Berat; meletakkan" },
      { key: "D", text: "Panas; membuka jendela" },
    ],
    correctKey: "A",
    explanationId: "あぶない (abunai) = berbahaya; きをつける (ki o tsukeru) = berhati-hati.",
  },
  {
    id: "ag-p4-11",
    packId: "kotoba",
    subTopic: "Kata Kerja Sampah",
    questionJa: "くさった はっぱは ここに 「すてて」 ください。",
    questionId: "Apa arti kata kerja 「すてる」?",
    options: [
      { key: "A", text: "Membuang" },
      { key: "B", text: "Menanam" },
      { key: "C", text: "Memasukkan" },
      { key: "D", text: "Mengeluarkan" },
    ],
    correctKey: "A",
    explanationId: "すてる (suteru) = membuang (sampah/daun busuk).",
  },
  {
    id: "ag-p4-12",
    packId: "kotoba",
    subTopic: "Kata Sifat Warna",
    questionId: "Manakah padanan warna dalam bahasa Jepang yang seluruhnya BENAR?",
    options: [
      { key: "A", text: "きいろい = kuning; あかい = merah; くろい = hitam; しろい = putih" },
      { key: "B", text: "きいろい = putih; あかい = hitam; くろい = kuning; しろい = merah" },
      { key: "C", text: "みどり = merah; あおい = kuning; しろい = hijau; くろい = biru" },
      { key: "D", text: "あかい = biru; あおい = merah; みどり = hitam; きいろい = hijau" },
    ],
    correctKey: "A",
    explanationId: "きいろい (kuning), あかい (merah), くろい (hitam), しろい (putih), みどり (hijau), あおい (biru).",
  },
  {
    id: "ag-p4-13",
    packId: "kotoba",
    subTopic: "Kata Sifat Ukuran & Berat",
    questionId: "Lawan kata dari 「ながい」 (panjang) dan 「おもい」 (berat) secara berurutan adalah...",
    options: [
      { key: "A", text: "みじかい (pendek) dan かるい (ringan)" },
      { key: "B", text: "おおきい (besar) dan あつい (panas)" },
      { key: "C", text: "ふるい (lama) dan すくない (sedikit)" },
      { key: "D", text: "ちいさい (kecil) dan さむい (dingin)" },
    ],
    correctKey: "A",
    explanationId: "ながい ↔ みじかい (panjang ↔ pendek); おもい ↔ かるい (berat ↔ ringan).",
  },
  {
    id: "ag-p4-14",
    packId: "kotoba",
    subTopic: "Kata Sifat Jumlah & Kondisi",
    questionId: "Arti pasangan kata sifat 「おおい / すくない」 dan 「あたらしい / ふるい」 adalah...",
    options: [
      { key: "A", text: "Banyak / sedikit; baru / lama" },
      { key: "B", text: "Panas / dingin; besar / kecil" },
      { key: "C", text: "Sulit / sibuk; panjang / pendek" },
      { key: "D", text: "Berbahaya / aman; berat / ringan" },
    ],
    correctKey: "A",
    explanationId: "おおい (banyak) ↔ すくない (sedikit); あたらしい (baru) ↔ ふるい (lama/usang).",
  },
  {
    id: "ag-p4-15",
    packId: "kotoba",
    subTopic: "Kata Kerja Memotong & Mengeluarkan",
    questionJa: "はさみで くきを 「きって」、はこから なえを 「だして」 ください。",
    questionId: "Apa arti 「きる」 dan 「だす」 pada instruksi kerja di atas?",
    options: [
      { key: "A", text: "Memotong dan mengeluarkan" },
      { key: "B", text: "Memakai dan memasukkan" },
      { key: "C", text: "Menyentuh dan meletakkan" },
      { key: "D", text: "Menutup dan menaikkan" },
    ],
    correctKey: "A",
    explanationId: "きる (切る) = memotong (dengan gunting/pisau); だす (出す) = mengeluarkan.",
  },
];
