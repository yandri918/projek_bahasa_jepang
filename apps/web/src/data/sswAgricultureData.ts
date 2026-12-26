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
    titleId: "Pertanian Umum di Jepang & Aturan Karantina (hlm. 1)",
    titleJa: "日本の農業一般と検疫ルール",
    reading: "にほんののうぎょういっぱんとけんえきルール",
    summaryId:
      "Karakteristik geografis & 4 musim pertanian Jepang, ragam produk pertanian utama (padi, sayuran, buah, bunga), serta aturan karantina wajib saat masuk ke Jepang.",
    sections: [
      {
        heading: "1. Karakteristik Pertanian Jepang (4 Musim & Geografis)",
        points: [
          "Jepang memanjang dari utara ke selatan dengan 4 musim yang jelas (semi, panas, gugur, dingin) dan curah hujan tinggi — memungkinkan produksi padi sawah serta beragam sayuran, buah, dan bunga sesuai iklim daerah.",
          "Tanah lahan kering khas Jepang banyak berasal dari abu vulkanik (Andosol / 黒ボク土) yang gembur namun cenderung asam sehingga membutuhkan pengapuran dan kompos.",
          "Pertanian Jepang sangat menekankan mutu, keseragaman ukuran/warna, keamanan pangan (GAP), serta pengiriman sepanjang tahun melalui kombinasi lahan terbuka dan rumah kaca.",
        ],
      },
      {
        heading: "2. Aturan Karantina Hewan & Tumbuhan Masuk Jepang",
        points: [
          "Dilarang keras membawa produk daging, buah segar, tanaman hidup, atau tanah dari luar negeri ke Jepang tanpa pemeriksaan karantina resmi.",
          "Pekerja pertanian wajib menjaga kebersihan sepatu dan pakaian kerja saat masuk Jepang agar tidak membawa hama maupun penyakit tanaman/ternak lintas negara (7 hari sebelum/sesudah masuk hindari kontak dengan ternak/kandang di luar negeri).",
        ],
      },
    ],
    examTipId:
      "Pahami peran 4 musim dan metode budidaya percepatan (sokusei) vs perlambatan (yokusei) yang membuat Jepang bisa memanen sayuran sepanjang tahun.",
  },
  {
    id: "agri-ch2",
    code: "Bab 2",
    titleId: "Pertanaman Umum: Fisiologi, Tanah, Pupuk, Perawatan & Hama (hlm. 2–29)",
    titleJa: "耕種農業全般（生理・土壌・肥料・管理・防除）",
    reading: "こうしゅのうぎょうぜんぱん",
    summaryId:
      "Inti Bab 2 buku asli ASAT: organ tanaman, fotosintesis/respirasi/transpirasi, pembibitan & penjarangan, tanah & rotasi tanaman, pupuk NPK, pemangkasan/penyerbukan, mulsa, dan pengendalian hama/gulma.",
    sections: [
      {
        heading: "1. Organ Tanaman, Fisiologi & Diferensiasi Bunga",
        points: [
          "Organ vegetatif: akar, batang, dan daun. Organ generatif: bunga, buah, dan benih.",
          "Fotosintesis: cahaya matahari + CO₂ + air → karbohidrat + oksigen. Respirasi: membakar karbohidrat → energi (suhu malam terlalu tinggi menguras cadangan nutrisi). Transpirasi: penguapan air lewat stomata daun untuk mengatur suhu dan menarik hara.",
          "Diferensiasi pucuk bunga: dipicu fase tumbuh (tomat), hari pendek (stroberi, krisan), hari panjang (bayam), atau suhu rendah (lobak, kol, brokoli).",
          "3 syarat utama perkecambahan benih: (1) Air, (2) Suhu sesuai, dan (3) Oksigen (bukan CO₂).",
        ],
      },
      {
        heading: "2. Pembibitan, Penjarangan, Bedengan & Pemeliharaan Tanaman",
        points: [
          "Penjarangan (間引き / mabiki): mencabut sebagian tunas/bibit yang tumbuh terlalu rapat agar jarak tanam, cahaya, dan sirkulasi udara optimal.",
          "Pembibitan (育苗 / ikubyou) & Penanaman pindah (定植 / teishoku): membesarkan bibit sehat di pot/tray sebelum dipindahkan ke lahan atau rumah kaca.",
          "Pembentukan bedengan (うね立て / unetate): membuat gundukan tanah untuk memperbaiki drainase (terutama di lahan bermuka air tanah tinggi agar akar tidak busuk).",
          "Pemangkasan tunas samping (わき芽かき), pemangkasan ujung (摘心 / tekishin), pemangkasan daun (摘葉 / tekiyou), penjarangan buah (摘果 / tekika), penyerbukan buatan (人工授粉), perapian ranting (整枝), dan pengikatan ke ajir (誘引).",
          "Setelah panen, lakukan pra-pendinginan (予冷 / yorei) segera untuk menurunkan panas lapang dan menjaga kesegaran hasil panen.",
        ],
      },
      {
        heading: "3. Tanah, Pupuk NPK, Mulsa & Pengendalian Hama/Gulma",
        points: [
          "Tekstur tanah Jepang: pasir, geluh, geluh lempung (liat 25,0–37,5%), dan lempung. Struktur remah (agregat) ideal untuk udara, air, dan hara. Pembajakan memperbaiki sifat fisik tanah (bukan sifat kimia langsung).",
          "pH < 7 asam, pH 7 netral, pH > 7 basa (bayam ideal pH 6,6–7,0). Penanaman berurutan satu famili memicu gangguan tanam berulang (連作障害) — cegah dengan rotasi beda famili.",
          "Pupuk NPK: N (daun/batang), P (bunga/buah/akar), K (batang/akar/mutu). Pupuk kerja cepat efektif ~30 hari; pupuk dasar (元肥) sebelum tanam, pupuk tambahan (追肥) saat tumbuh.",
          "Pemulsaan (マルチ): mulsa bening menaikkan suhu tanah paling tinggi; mulsa hitam paling ampuh menekan gulma. Limbah plastik wajib diserahkan ke pengelola limbah berizin.",
          "Pengendalian hama terpadu: insektisida (serangga), fungisida (jamur/penyakit), herbisida (gulma), serta metode non-kimia seperti perangkap feromon seks, jaring serangga, dan musuh alami.",
        ],
      },
    ],
    examTipId:
      "Soal ASAT sering menanyakan perbedaan penjarangan (間引き), pemangkasan tunas ujung (摘心), penjarangan buah (摘果), dan manfaat mulsa bening vs hitam.",
  },
  {
    id: "agri-ch3",
    code: "Bab 3",
    titleId: "Keselamatan & Kesehatan Kerja (K3), Mesin, BBM, 5S & Tangga (hlm. 30–37)",
    titleJa: "安全衛生・農業機械・農薬・5S・脚立作業",
    reading: "あんぜんえいせい・のうぎょうきかい・のうやく",
    summaryId:
      "Standar keselamatan kerja lapangan ASAT: pengoperasian mesin pertanian, jenis bahan bakar & listrik 200V, penyemprotan pestisida & APD, 5S, serta cara aman memakai tangga berkaki tiga.",
    sections: [
      {
        heading: "1. Mesin Pertanian, Bahan Bakar & Listrik",
        points: [
          "Fungsi mesin: Seeder (penabur benih), Transplanter (penanam bibit), Rotary / Rotary harrow (pembajak & penggembur), Combine (pemanen & perontok padi), Speed sprayer (penyemprot kebun buah), dan Hammer knife (pemotong rumput/gulma).",
          "BBM & Listrik: Bensin campuran (oli + bensin) untuk mesin 2-tak (pemotong rumput); Minyak ringan/solar untuk traktor & combine; Minyak berat untuk pengering gabah & pemanas rumah kaca; Listrik 200V 3-fasa untuk pengering, motor, dan pemanas.",
          "K3 Traktor & Mesin: matikan mesin sebelum isi BBM atau membuka penutup/membersihkan macet; kunci/hubungkan pedal rem kiri-kanan saat berkendara di jalan umum; jangan simpan bensin di tangki polietilen minyak tanah.",
        ],
      },
      {
        heading: "2. Penyemprotan Pestisida Aman & Prosedur APD",
        points: [
          "Waktu semprot terbaik: pagi hari saat angin tenang. Posisi penyemprot wajib MEMBELAKANGI arah angin agar kabut pestisida tidak mengenai wajah/tubuh.",
          "APD wajib: topi, kacamata pelindung, masker khusus pestisida, baju lengan panjang, dan sarung tangan karet.",
          "Urutan higienis setelah menyemprot: (1) Cuci peralatan semprot → (2) Cuci tangan dan kulit terbuka dengan sabun → (3) Berkumur.",
        ],
      },
      {
        heading: "3. Pembenahan 5S & Keselamatan Memakai Tangga (脚立・三脚)",
        points: [
          "5S (整理・整頓・清掃・清潔・躾): pisahkan barang perlu/tidak perlu, tata alat di tempat tetap, bersihkan area kerja agar mencegah terpeleset dan kecelakaan alat tajam.",
          "Tangga berkaki tiga (三脚) di kebun buah: letakkan di tanah rata & stabil, jangan berdiri di anak tangga paling atas, jangan menjulurkan badan terlalu jauh ke samping, dan pastikan pengunci/rantai kaki terpasang.",
          "Cegah heatstroke (熱中症) di musim panas: istirahat berkala di tempat teduh, minum air & garam/elektrolit teratur, dan gunakan topi berventilasi.",
        ],
      },
    ],
    examTipId:
      "Hafalkan pengenceran 1000× (Liter air = mL pestisida), posisi membelakangi angin saat menyemprot, serta mengunci pedal rem kiri-kanan traktor di jalan raya!",
  },
  {
    id: "agri-ch4",
    code: "Bab 4",
    titleId: "Kegiatan Budidaya Padi Sawah & Padi Pakan (hlm. 38–44)",
    titleJa: "稲作作業（水稲栽培・飼料用米・WCS）",
    reading: "いなさくさぎょう・すいとうさいばい",
    summaryId:
      "Tahapan lengkap budidaya padi sawah Jepang dari seleksi benih hingga pengeringan gabah, pascapanen sawah, serta padi pakan ternak (beras pakan & WCS padi).",
    sections: [
      {
        heading: "1. Persiapan Benih & Pembibitan Padi",
        points: [
          "Tipe padi utama Asia: Indica (bulir panjang) dan Japonica (bulir pendek-bulat umum di Jepang). Struktur benih: sekam melindungi beras cokelat (endosperma + embrio).",
          "Seleksi benih dengan air garam (塩水選) untuk memisahkan benih bernas, lalu disinfeksi benih.",
          "Perendaman benih (浸種 / shinsu): 7–10 hari pada suhu air 10–15°C. Penghangatan pertunasan (催芽 / saiga): suhu 30–32°C agar tunas keluar seragam.",
          "Umur bibit tanam: bibit muda (稚苗) 20–25 hari; bibit sedang (中苗) 30–35 hari.",
        ],
      },
      {
        heading: "2. Pengelolaan Sawah, Pemupukan Malai & Pengeringan Gabah",
        points: [
          "Pelumpuran sawah (代かき / shirokaki) sebelum tanam agar permukaan rata, mudah ditanam transplanter, dan menahan air.",
          "Pengeringan tengah (中干し / nakaboshi) di pertengahan fase tumbuh untuk membuang gas beracun, memperkuat akar, dan mengeraskan tanah agar mesin panen tidak amblas.",
          "Pemupukan malai (穂肥 / hogoe): diberikan 15–25 hari sebelum malai keluar. Penyakit utama daun padi: blas (いもち病).",
          "Kadar air gabah saat panen: 20–27% → segera dikeringkan hingga 14–15% agar tahan simpan tanpa berjamur. Setelah panen, bajak jerami ke tanah (pembajakan musim gugur) untuk kesuburan.",
        ],
      },
      {
        heading: "3. Beras Pakan & WCS Padi (Silase Seluruh Tanaman)",
        points: [
          "Beras untuk pakan ternak memilih varietas hasil tinggi, batang kuat tidak mudah rebah, tahan penyakit, dan ukuran bulir besar dengan biaya produksi rendah (tanam benih langsung/jarak lebar & pupuk kandang).",
          "WCS padi (Whole Crop Silage): memanen batang, daun, dan malai bersamaan pada tahap 'matang kuning' lalu difermentasi kedap udara sebagai pakan ternak.",
        ],
      },
    ],
    examTipId:
      "Angka wajib Bab 4: shinsu 7–10 hari (10–15°C), saiga 30–32°C, bibit muda 20–25 hari, hogoe 15–25 hari sebelum malai, kadar air panen 20–27% → kering 14–15%, WCS dipanen tahap matang kuning!",
  },
  {
    id: "agri-ch5",
    code: "Bab 5",
    titleId: "Kegiatan Budidaya Sayuran di Ladang & Benih (hlm. 45–54)",
    titleJa: "露地野菜栽培・分類・種子と播種",
    reading: "ろじやさいさいばい・しゅしとはしゅ",
    summaryId:
      "Taksonomi 11 suku sayuran alami, ciri 10+ sayuran ladang utama, tanaman industri (teh, konnyaku, kacang tanah), manajemen kadar air 35–55%, batas usia benih, benih olahan, dan 3 metode tanam benih.",
    sections: [
      {
        heading: "1. Taksonomi Alami (11 Suku) & Karakteristik Sayuran Ladang",
        points: [
          "11 Suku Alami: Labu-labuan (timun, melon, semangka, labu), Terong-terongan (terong, tomat, paprika, kentang), Bawang (bombai, daun bawang), Kenikir (letus, gobo, shungiku), Bayam (bayam), Kubis (kol, sawi putih, lobak), Adas (wortel), Talas (talas), Padi-padian (jagung), Kangkung (ubi jalar), Mawar (stroberi).",
          "Sayuran Daun: Kol & Sawi putih (iklim sejuk, tanam pindah); Letus (fotoblastik positif, lemah asam, suhu tinggi picu bunga); Bayam (panen 1,5–2 bulan saat tinggi ~25 cm).",
          "Sayuran Akar: Bawang bombai (lapisan daun/batang membentuk bola, tanam pindah); Lobak (tanam langsung, suhu rendah terus-menerus picu bunga); Kentang (tanam umbi bibit); Ubi jalar (tumbuh baik di tanah minim pupuk — terlalu banyak pupuk membuat daun rimbun tapi umbi tidak membesar!); Wortel (tanam langsung, sulit bertunas jika tanah kering).",
          "Sayuran Buah: Tomat (tanam pindah, pangkas tunas samping untuk batang tunggal); Timun (dipanen buah hijau muda panjang ~20 cm); Terong (masa tanam panjang, butuh pemupukan cukup & tiang penopang).",
        ],
      },
      {
        heading: "2. Tanaman Industri, Pakan Silase & Pengelolaan Ladang",
        points: [
          "Tanaman industri: Teh (pohon dipangkas setinggi pinggang agar mudah petik), Konnyaku (dari umbi akar di lahan berdrainase baik/lereng), Kacang tanah (setelah penyerbukan, tangkai putik/ginofor menusuk ke tanah dan membesar menjadi polong!).",
          "Cahaya & Fotosintesis: memiliki titik saturasi cahaya. Butuh cahaya kuat: tomat, melon, jagung, wortel. Tumbuh di cahaya lemah: mitsuba, myoga.",
          "Kadar air tanah optimal: 35–55% (diukur dengan tensiometer dalam % atau nilai pF). Terlalu kering membuat layu; terlalu basah membuat kekurangan oksigen dan akar busuk.",
        ],
      },
      {
        heading: "3. Benih, Batas Usia, Benih Olahan & 3 Cara Tanam",
        points: [
          "Fotoblastik positif (perlu cahaya → tutup tanah tipis!): wortel, letus. Fotoblastik negatif (terhambat cahaya): lobak, tomat, semangka.",
          "Batas usia benih (simpan di suhu rendah & kering): 1–2 tahun (wortel, jagung, bayam); 2–3 tahun (daun bawang, bombai, lobak, kol); 3–4 tahun (tomat, terong).",
          "Benih olahan: Benih dilapisi (coated seed — bulat seragam), Benih telanjang (kulit keras dibuang, mis. bayam), Benih steril, Seed tape (pita benih berjarak tetap), dan Benih F1 (efek heterosis, seragam & kuat).",
          "3 Cara Tanam Benih: Penanaman dalam satu titik/tugal (lobak), Penanaman sesuai jalur/larikan (wortel), dan Penanaman disebar merata (persemaian bawang bombai).",
        ],
      },
    ],
    examTipId:
      "Sering keluar dari Bab 5: tinggi panen bayam ~25 cm, panjang panen timun ~20 cm, ubi jalar jangan terlalu banyak pupuk, ginofor kacang tanah menusuk tanah, serta batas usia benih (1–2 / 2–3 / 3–4 tahun)!",
  },
  {
    id: "agri-ch6",
    code: "Bab 6",
    titleId: "Kegiatan dalam Hortikultura Rumah Kaca & Okulasi (hlm. 55–67)",
    titleJa: "施設園芸・環境管理・養液栽培・接ぎ木",
    reading: "しせつえんげい・かんきょうかんり・つぎき",
    summaryId:
      "Tanaman sayur & bunga rumah kaca, 4 tipe struktur fasilitas, bahan penutup, pengelolaan lingkungan (suhu, kelembapan, cahaya, CO₂), hidroponik, serta teknik pembibitan & sambung pucuk (grafting).",
    sections: [
      {
        heading: "1. Sayuran & Bunga Potong Rumah Kaca",
        points: [
          "Tomat (butuh cahaya kuat, suhu agak tinggi); Stroberi (suku mawar, makin banyak pakai budidaya bangku tinggi agar kerja sambil berdiri, diperbanyak vegetatif lewat geragih/stolon); Timun (bisa berbuah tanpa penyerbukan / partenokarpi, memakai tiang penopang).",
          "Bunga potong fasilitas: Krisan (tanaman hari pendek — disinari lampu malam hari untuk menunda mekar agar pas jadwal panen, diperbanyak setek), Mawar (pohon bunga), dan Lili (dari umbi bunga dengan perlakuan suhu rendah).",
        ],
      },
      {
        heading: "2. Tipe Rumah Kaca, Bahan Penutup & Kontrol Lingkungan",
        points: [
          "4 Tipe Rumah Kaca: Atap dua sisi (両屋根型), Tipe bulat / pipe house (丸屋根型), Tipe three-quarter, dan Tipe Venlo (hemat rangka, sedikit kurang cahaya di sambungan atap).",
          "Bahan penutup: Membran vinil klorida (tembus cahaya & retensi panas tinggi), Membran plastik tegar (tahan >10 tahun), Kain kanreisha (peneduh berventilasi), dan Kain nonwoven (tirai penahan panas malam hari).",
          "Kontrol lingkungan: termometer max-min, kipas sirkulasi, pemanas (ketel minyak berat/listrik), tirai peneduh/penahan panas, serta penambahan CO₂ di pagi hari untuk memacu fotosintesis.",
        ],
      },
      {
        heading: "3. Hidroponik & Sambung Pucuk / Okulasi (接ぎ木)",
        points: [
          "Hidroponik (養液栽培): sistem hiponika (kultur air tanpa media padat) dan kultur rockwool (wol batu) — kontrol nutrisi dan EC larutan secara presisi.",
          "Sambung pucuk / okulasi (接ぎ木): menyambung batang atas (entres/varietas buah unggul) ke batang bawah (rootstock tahan penyakit tanah & suhu rendah) untuk mencegah gangguan tanam berulang pada tomat, timun, terong, dan semangka.",
          "Ciri bibit sehat siap tanam: ruas batang pendek dan kokoh (tidak kurus memanjang/etiolasi), warna daun hijau sehat, perakaran putih kuat, bebas hama & penyakit.",
        ],
      },
    ],
    examTipId:
      "Hafalkan: stroberi diperbanyak dengan geragih (stolon) & budidaya bangku tinggi; timun bersifat partenokarpi; krisan disinari malam untuk menunda bunga; okulasi (接ぎ木) untuk ketahanan penyakit tanah!",
  },
  {
    id: "agri-ch7",
    code: "Bab 7",
    titleId: "Kegiatan Budidaya Pohon Buah (hlm. 68–89)",
    titleJa: "果樹栽培（常緑・落葉・剪定・摘果・袋かけ）",
    reading: "かじゅさいばい・せんてい・てきか・ふくろかけ",
    summaryId:
      "Materi lengkap Bab 7 buku asli ASAT: pohon buah hijau abadi vs peluruh, pH tanah 9 jenis buah, teknik pemangkasan, penyerbukan, penjarangan, pembungkusan kantong, penyimpanan CA apel, giberelin anggur, dan alat kebun buah.",
    sections: [
      {
        heading: "1. Klasifikasi Pohon Buah, pH Ideal & Bentuk Tajuk",
        points: [
          "Pohon buah hijau abadi (常緑果樹 — daerah hangat): Jeruk Unshiu/mikan, sitrus, biwa (loquat). Pohon buah peluruh daun (落葉果樹 — daerah dingin/sejuk): Apel, anggur, pir Jepang (nashi), persik (momo), kesemek (kaki), ceri.",
          "pH tanah ideal buah: Blueberry paling suka asam (pH 4,3–4,8); Jeruk Unshiu (5,5–6,0); Apel, Persik, Pir, Kesemek (6,0–6,5); Anggur menyukai agak netral (6,5–7,0).",
          "Bentuk tajuk: Bentuk berdiri (立木仕立て — apel, jeruk, persik) dan Bentuk rak/para-para (棚仕立て — pir Jepang dan anggur) agar tahan angin topan dan mudah dipanen.",
        ],
      },
      {
        heading: "2. Perawatan Buah: Pangkas, Penjarangan, Pembungkusan & Lembar Reflektif",
        points: [
          "Pemangkasan musim dingin (冬季剪定 — saat dorman/daun gugur) membentuk rangka cabang & mengatur cahaya; Pemangkasan musim panas membuang tunas air (徒長枝) agar sirkulasi udara dan cahaya matahari masuk ke buah.",
          "Penyerbukan buatan (人工授粉) dengan serbuk sari atau lebah (apel, pir) untuk memastikan pembuahan; diikuti Penjarangan bunga/buah (摘花・摘果) agar ukuran buah besar, manis, dan mencegah berbuah selang-seling (隔年結果).",
          "Pembungkusan buah (袋かけ — apel, pir, persik, anggur): melindungi buah dari hama/penyakit, gesekan angin, dan menghasilkan kulit buah mulus cerah. Di kebun apel/jeruk, digelar lembar reflektif (反射シート) di tanah agar bagian bawah buah ikut memerah merata.",
        ],
      },
      {
        heading: "3. Ciri Khas 5 Buah Utama Jepang & Pasca Panen",
        points: [
          "Jeruk Unshiu (温州みかん): panen dengan gunting khusus memotong tangkai 2 kali (二度切り) agar sisa tangkai tidak menusuk dan merusak buah jeruk lain di keranjang!",
          "Apel (りんご): dilakukan pemetikan daun di sekitar buah (葉摘み) dan pemutaran buah (玉回し) agar warna merah merata; disimpan jangka panjang dengan Penyimpanan CA (Controlled Atmosphere — suhu rendah, O₂ rendah, CO₂ tinggi).",
          "Anggur (ぶどう): perlakuan hormon giberelin (ジベレリン処理) dilakukan untuk menghasilkan anggur tanpa biji (種なしぶどう) dan membesarkan ukuran butir.",
          "Pir Jepang (なし) & Persik (もも): ditanam di rak (pir) atau tajuk terbuka (persik), sangat sensitif terhadap memar sehingga saat panen & penyortiran harus ditangani ekstra lembut.",
        ],
      },
    ],
    examTipId:
      "Soal favorit Bab 7: potong tangkai jeruk 2 kali (二度切り), giberelin untuk anggur tanpa biji, penyimpanan CA pada apel, pH blueberry (4,3–4,8 paling asam), dan fungsi pembungkusan buah (袋かけ)!",
  },
  {
    id: "agri-ch8",
    code: "Bab 8",
    titleId: "Rangkuman Angka Penting & Rumus Hitung ASAT",
    titleJa: "重要数値と計算公式まとめ",
    reading: "じゅうようすうちとけいさんこうしきまとめ",
    summaryId:
      "Kumpulan angka suhu, kadar air, persentase tanah, pH, batas usia benih, dan rumus perhitungan pupuk serta pestisida dari seluruh Bab 1–7 ASAT Crop Farming.",
    sections: [
      {
        heading: "Angka Wajib Hafal Menjelang Ujian ASAT",
        points: [
          "Kadar liat tanah geluh lempung: 25,0% – 37,5%.",
          "pH ideal: Blueberry 4,3–4,8 · Jeruk 5,5–6,0 · Apel/Pir/Persik 6,0–6,5 · Anggur 6,5–7,0 · Bayam 6,6–7,0.",
          "Kadar air tanah optimal (tensiometer): 35% – 55%.",
          "Batas usia benih: 1–2 thn (wortel/jagung/bayam) · 2–3 thn (bawang/lobak/kol) · 3–4 thn (tomat/terong).",
          "Panen sayur: tinggi bayam ~25 cm (1,5–2 bln) · panjang timun ~20 cm.",
          "Efek pupuk kerja cepat: ~30 hari · Umur membran plastik tegar rumah kaca: > 10 tahun.",
          "Padi sawah: shinsu 7–10 hari (10–15°C) · saiga 30–32°C · bibit muda 20–25 hari · bibit sedang 30–35 hari · hogoe 15–25 hari sebelum malai · gabah panen 20–27% → kering 14–15%.",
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
