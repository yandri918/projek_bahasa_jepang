import appliedCases from "./sswAgricultureCases.json";
import { tg1Bank, type AdditionalPackId } from "./sswTg1Applied";
import { AGRI_BANK_1 } from "./sswAgricultureBank1";
import { AGRI_BANK_2 } from "./sswAgricultureBank2";
import { AGRI_BANK_3 } from "./sswAgricultureBank3";
import { AGRI_BANK_4 } from "./sswAgricultureBank4";
import { AGRI_VOCAB_100_KANJI } from "./sswAgricultureVocab100";

const applied = tg1Bank("p", 12, appliedCases);

export type AgriPackId = AdditionalPackId<"p">
  | "p1"
  | "p2"
  | "p3"
  | "p4"
  | "p5"
  | "p6"
  | "p7"
  | "p8"
  | "p9"
  | "p10"
  | "p11"
  | "p12";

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
  category: "kerja" | "sifat" | "istilah" | "kanji";
  usageId: string;
}

export interface AgriQuestion {
  id: string;
  packId: AgriPackId;
  subTopic: string;
  questionId: string;
  questionJa?: string;
  colorSwatch?: { hex: string; borderHex?: string };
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
  group: string;
  label: string;
  desc: string;
}> = [
  { id: "p1", code: "Paket 1", group: "Dasar Budidaya", label: "Padi, Sayur & Pohon Buah", desc: "Tipe padi, WCS, 3 kelompok sayur, pohon buah hijau abadi vs peluruh" },
  { id: "p2", code: "Paket 2", group: "Dasar Budidaya", label: "Organ & Fisiologi Tanaman", desc: "Organ vegetatif/generatif, fotosintesis, respirasi, transpirasi & stomata" },
  { id: "p3", code: "Paket 3", group: "Dasar Budidaya", label: "Perkecambahan, F1 & Famili", desc: "3 syarat kecambah, fotoblastik, heterosis F1, vernalisasi & famili rotasi" },
  { id: "p4", code: "Paket 4", group: "Tanah & Fasilitas", label: "Tanah, Tekstur, pH & Bajak", desc: "Geluh lempung, Andosol, struktur remah, pH bayam, EC & rotasi lahan" },
  { id: "p5", code: "Paket 5", group: "Tanah & Fasilitas", label: "Pupuk NPK & Latihan Hitung", desc: "NPK, hitung multi karung, Superfosfat, Urea, pupuk dasar & tambahan" },
  { id: "p6", code: "Paket 6", group: "Tanah & Fasilitas", label: "Mulsa, Irigasi & Rumah Kaca", desc: "Mulsa bening/hitam, tensiometer, tipe Venlo, kanreisha, hidroponik & yorei" },
  { id: "p7", code: "Paket 7", group: "Padi, Mesin & K3", label: "Budidaya Padi Sawah (Suitou)", desc: "Benih, perendaman, saiga, bibit muda/sedang, shirokaki, gabah & blas" },
  { id: "p8", code: "Paket 8", group: "Padi, Mesin & K3", label: "Mesin, BBM, Listrik & K3", desc: "Seeder, transplanter, combine, solar/bensin, 200V & K3 traktor/PTO" },
  { id: "p9", code: "Paket 9", group: "Padi, Mesin & K3", label: "Pestisida, Hitung 1000× & APD", desc: "Insektisida/herbisida, feromon, hitung 500–2000×, arah angin & APD" },
  { id: "p10", code: "Paket 10", group: "Bahasa Jepang", label: "Kata Kerja Lapangan & APD", desc: "25 kata kerja wajib ASAT JP: さわる, けす, のせる, かぶる, はく, はずす" },
  { id: "p11", code: "Paket 11", group: "Teknis Lanjutan", label: "Grafting, Terowongan & Pangkas", desc: "Budidaya terowongan, sambung pucuk, stroberi, pemangkasan, & alat ukur" },
  { id: "p12", code: "Paket 12", group: "Bahasa Jepang", label: "Alat, Tanaman & Situasi Kerja", desc: "Bagian tanaman, alat kebun, APD, istilah BBM & etika komunikasi kerja" },
  ...applied.packs,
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

const AGRI_VOCAB_CORE: AgriVocabItem[] = [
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

export const AGRI_VOCAB_LIST: AgriVocabItem[] = [
  ...AGRI_VOCAB_100_KANJI,
  ...AGRI_VOCAB_CORE,
];

export const AGRI_CBT_QUESTIONS: AgriQuestion[] = [
  ...AGRI_BANK_1,
  ...AGRI_BANK_2,
  ...AGRI_BANK_3,
  ...AGRI_BANK_4,
  ...applied.questions,
];
