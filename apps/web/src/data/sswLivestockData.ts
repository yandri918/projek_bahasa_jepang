import appliedCases from "./sswLivestockCases.json";
import { tg1Bank, type AdditionalPackId } from "./sswTg1Applied";
import { LIVESTOCK_BANK_ALL } from "./sswLivestockBank";

const applied = tg1Bank("lp", 6, appliedCases);

export type LivestockPackId = AdditionalPackId<"lp"> | "lp1" | "lp2" | "lp3" | "lp4" | "lp5" | "lp6";

export interface LivestockChapter {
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

export interface LivestockMetricRow {
  animal: string;
  metric: string;
  value: string;
  note: string;
}

export interface LivestockVocabItem {
  id: string;
  ja: string;
  reading: string;
  romaji: string;
  meaningId: string;
  category: "sapi" | "babi" | "ayam" | "umum";
  usageId: string;
}

export interface LivestockQuestion {
  id: string;
  packId: LivestockPackId;
  subTopic: string;
  questionId: string;
  questionJa?: string;
  options: Array<{ key: "A" | "B" | "C" | "D"; text: string }>;
  correctKey: "A" | "B" | "C" | "D";
  explanationId: string;
}

export const LIVESTOCK_OFFICIAL_PDFS = [
  {
    id: "asat-lf-id",
    title: "Buku Teks Resmi ASAT Peternakan (Livestock Farming)",
    subtitle: "畜産農業全般 · Edisi Bahasa Indonesia resmi NCA Jepang",
    sizeLabel: "36.4 MB",
    url: "https://asat-nca.jp/id/images/ASAT_LF_id.pdf",
    highlight: true,
  },
  {
    id: "asat-jp-id",
    title: "Buku Bahasa Jepang Umum Pertanian & Peternakan (ASAT JP)",
    subtitle: "Kosakata & perintah kerja lapangan peternakan (ID)",
    sizeLabel: "12.7 MB",
    url: "https://asat-nca.jp/id/images/ASAT_JP_id.pdf",
  },
];

export const LIVESTOCK_EXAM_PACKS: Array<{
  id: LivestockPackId;
  code: string;
  group: string;
  label: string;
  desc: string;
}> = [
  { id: "lp1", code: "Paket 1", group: "Sapi Perah", label: "Varietas, Fisiologi & Kandang", desc: "Holstein, rumen, suhu nyaman 13–18°C, tambat, free barn & free stall" },
  { id: "lp2", code: "Paket 2", group: "Sapi Perah", label: "Pakan, Pemerahan & Mastitis", desc: "Pakan kasar/konsentrat, silase, pra-pemerahan, dipping, mastitis & limbah" },
  { id: "lp3", code: "Paket 3", group: "Sapi Pedaging", label: "Wagyu, F1, Pedet & Penyakit", desc: "Wagyu, kastrasi Holstein, F1, potong tanduk, urutan pakan pedet & gejala sakit" },
  { id: "lp4", code: "Paket 4", group: "Peternakan Babi", label: "Babi: Manajemen, Reproduksi & K3", desc: "Duroc/Landrace/Yorkshire, 114 hari, estrus 21 hari, suhu & biosekuriti" },
  { id: "lp5", code: "Paket 5", group: "Unggas / Ayam", label: "Ayam Petelur, Broiler & Pakan", desc: "Siklus bertelur, bobot broiler, kandang terbuka/windowless, pencernaan & pakan" },
  { id: "lp6", code: "Paket 6", group: "Unggas & Istilah", label: "Mutu Telur, Flu Burung & Kosakata", desc: "Standar telur baik, flu burung (AI), biosekuriti unggas & istilah JP peternakan" },
  ...applied.packs,
];

export const LIVESTOCK_KEY_METRICS: LivestockMetricRow[] = [
  { animal: "Sapi Perah (Holstein)", metric: "Suhu nyaman / Suhu tubuh normal", value: "13–18°C / 38,5°C", note: "Tidak kuat panas karena fermentasi di rumen" },
  { animal: "Sapi Perah", metric: "Rata-rata produksi susu / Masa hamil", value: "~8.500 kg/thn · ~280–285 hr", note: "Inseminasi buatan pertama sekitar usia 14–15 bulan" },
  { animal: "Sapi Pedaging", metric: "Usia kirim Wagyu vs Blasteran (F1)", value: "Wagyu ~30 bln · F1 ~25 bln (730 kg)", note: "Bobot pedet lahir ~30 kg; potong tanduk ≤ 3 bln; kastrasi 4–5 bln" },
  { animal: "Babi", metric: "Masa hamil / Siklus estrus", value: "114 hari / 21 hari", note: "Bobot lahir ~1,4 kg; sapih 3–4 pekan; kastrasi ≤ 1 pekan" },
  { animal: "Babi", metric: "Suhu minggu ke-1 vs dewasa / Bobot potong", value: "> 30°C vs ~20°C · ~110–115 kg (6 bln)", note: "Karkas ~75 kg (~65%); pejantan matang seksual ~7 bln" },
  { animal: "Ayam Petelur", metric: "Menetas / Mulai banyak bertelur / Afkir", value: "21 hari / ~180 hari / ~2 tahun", note: "Kepadatan kandang baik ~15 ekor/m²; istirahat bertelur 1–3 hari" },
  { animal: "Ayam Pedaging (Broiler)", metric: "Bobot jantan usia 7 minggu", value: "Sekitar 3,3 kg", note: "Tumbuh jauh lebih cepat daripada ayam petelur" },
];

export const LIVESTOCK_CHAPTERS: LivestockChapter[] = [
  {
    id: "lv-ch1",
    code: "Bab 1",
    titleId: "Sapi Perah: Varietas, Kandang, Pakan, Pemerahan & Mastitis",
    titleJa: "乳用牛の飼養管理と搾乳衛生",
    reading: "にゅうようぎゅうのしようかんりとさくにゅうえいせい",
    summaryId:
      "Karakteristik sapi perah Holstein di Jepang, fisiologi 4 lambung (rumen), tipe kandang, manajemen pakan kasar & konsentrat, prosedur pemerahan higienis, hingga pencegahan mastitis dan pengelolaan limbah.",
    sections: [
      {
        heading: "1. Varietas, Fisiologi & Lingkungan Kandang",
        points: [
          "Sebagian besar sapi perah di Jepang adalah varietas Holstein (asal Belanda, corak hitam-putih) dengan produksi rata-rata sekitar 8.500 kg susu/tahun. Peternakan berskala sangat besar disebut Megafarm.",
          "Istilah reproduksi: sapi perah yang baru pertama melahirkan disebut Shosangyuu (初産牛), yang sudah pernah melahirkan sebelumnya disebut Keisangyuu (経産牛). Masa kehamilan ~280–285 hari; inseminasi buatan pertama dilakukan sekitar umur 14–15 bulan.",
          "Sapi memiliki 4 lambung; lambung pertama terbesar adalah rumen (perut beludru / tangki fermentasi) sehingga suhu tubuh normalnya tinggi (38,5°C). Suhu nyaman Holstein 13–18°C (tidak kuat panas); suhu panas menurunkan kualitas susu sehingga perlu kipas, sprinkler, pohon peneduh, dan air minum dingin bersih sepanjang waktu.",
          "3 metode kandang dikurung: kandang tambat (diikat stanchion/tali/rantai per ekor), free barn (bebas tanpa tambat di area luas beratap), dan free stall (bebas bergerak dengan petak istirahat individu).",
        ],
      },
      {
        heading: "2. Pakan Sapi Perah, Silase & Pengelolaan Limbah",
        points: [
          "Pakan sapi perah terdiri dari pakan kasar (silase rumput/jagung/sorgum, rumput kering, WCS/jerami) dan pakan konsentrat (pakan campuran pabrik berbahan utama jagung impor, ampas kedelai, dedak, ampas tahu, BSG, beet pulp).",
          "Sapi cenderung lebih menyukai konsentrat daripada pakan kasar ('makan pilih'). Silase dibuat dengan mencacah halus material lalu memadatkannya kedap udara (vakum tanpa oksigen) di bunker silo, stack silo, atau roll bale.",
          "Limbah kotoran & urin dilarang dibuang ke lapangan terbuka; dibedakan menjadi 3 wujud: materi padat (kotoran + alas kandang tanpa urin untuk kompos), slurry (campuran kotoran + urin), dan materi cair (urin terpisah dari kotoran).",
        ],
      },
      {
        heading: "3. Prosedur Pemerahan Higienis & Mastitis",
        points: [
          "Prinsip pemerahan: inspeksi, bersihkan & sterilkan alat pemerah; sapi dengan sel somatik tinggi atau mastitis (radang ambing akibat bakteri patogen) WAJIB diperah paling belakang.",
          "Pra-pemerahan (dengan strip cup): mendeteksi gumpalan/zat padat susu, membuang susu awal yang rentan kontaminasi bakteri, dan membuang sisa larutan dipping sebelumnya.",
          "Pengelapan ambing: merangsang refleks turunnya susu sekaligus mensterilkan permukaan ambing. Dipping: mencelupkan puting ke cairan kimia pensteril + pelindung (gliserin) untuk membunuh kuman dan melindungi kulit puting.",
          "Hindari overmilking (pemerahan terlalu lama) yang melukai ujung puting. Susu segar langsung didinginkan dalam tangki Bulk Cooler.",
        ],
      },
    ],
    examTipId:
      "Hafalkan angka wajib Sapi Perah: Holstein 13–18°C, suhu tubuh 38,5°C, susu 8.500 kg/tahun, hamil 280–285 hari, dan sapi mastitis diperah belakangan!",
  },
  {
    id: "lv-ch2",
    code: "Bab 2",
    titleId: "Sapi Pedaging: Wagyu, Kastrasi, F1, Pedet & Deteksi Penyakit",
    titleJa: "肉用牛の肥育管理と疾病観察",
    reading: "にくようぎゅうのひいくかんりとしっぺいかんさつ",
    summaryId:
      "Tiga kelompok utama sapi pedaging Jepang, perawatan pedet baru lahir, tujuan potong tanduk & kastrasi, pola pakan penggemukan, serta tanda visual sapi sakit.",
    sections: [
      {
        heading: "1. Tiga Varietas Utama & Masa Penggemukan",
        points: [
          "3 varietas sapi pedaging utama di Jepang: Sapi Hitam Jepang (Wagyu), sapi perah jantan kastrasi (Holstein), dan sapi blasteran Wagyu × Holstein (F1).",
          "Wagyu digemukkan dan dikirim sekitar usia 30 bulan (pakan penggemukan utama: pakan campuran & jerami). Sapi blasteran F1 standar penggemukan mulai usia 7 bulan (~250 kg) dan dikirim usia 25 bulan (~730 kg).",
          "Sapi perah kastrasi diberi silase (padi/rumput/jagung), rumput kering, dan pakan campuran. Bobot merata dicapai lewat manajemen nutrisi tepat dan stabilitas konsumsi agar tidak berebut pakan.",
        ],
      },
      {
        heading: "2. Perawatan Pedet, Potong Tanduk & Kastrasi",
        points: [
          "Bobot pedet saat lahir sekitar 30 kg. Setelah induk menjilatnya, pindahkan pedet ke alas kandang kering dan pasang selimut penghangat bila dingin untuk menjaga suhu tubuh. Pedet mudah sakit (diare/radang paru) sehingga wajib diobservasi, dirawat, dan diobati dini.",
          "Urutan pergantian pakan sejak pedet: Susu Induk (kolostrum) → Susu Pengganti (Calf Milk Replacer) → Susu Afkir → Rumput Kering & Pakan Campuran.",
          "Potong tanduk (dehorning) pada pedet Holstein dilakukan maksimal usia 3 bulan agar tidak melukai pengelola dan mencegah luka akibat saling menanduk. Kastrasi (pengebirian) jantan dilakukan sekitar 4–5 bulan untuk mengurangi persaingan agresif dan memperbaiki mutu daging.",
        ],
      },
      {
        heading: "3. Ciri Visual Sapi Pedaging Sakit",
        points: [
          "Gangguan pencernaan/demam/sakit gigi: tidak mendekat ke wadah pakan, banyak sisa pakan, dan memisahkan diri dari kelompok.",
          "Gangguan pernapasan atau demam: ingus kental berwarna kuning keputihan/kehijauan, hidung kering atau meler tidak normal.",
          "Gejala diare: kotoran kuning keputihan atau cokelat gelap menempel di pangkal hingga seluruh ekor, bulu sekitar ekor rontok/botak.",
        ],
      },
    ],
    examTipId:
      "Bedakan usia potong tanduk (≤ 3 bulan) vs kastrasi sapi pedaging (4–5 bulan), serta usia kirim Wagyu (~30 bulan) vs F1 (~25 bulan, 730 kg)!",
  },
  {
    id: "lv-ch3",
    code: "Bab 3",
    titleId: "Peternakan Babi: Varietas, Reproduksi, Manajemen & Biosekuriti",
    titleJa: "養豚の管理・繁殖・衛生対策",
    reading: "ようとんのかんり・はんしょく・えいせいたいさく",
    summaryId:
      "Tiga varietas babi utama Jepang, 3 sistem manajemen peternakan, angka reproduksi & karkas, kontrol suhu ekstrem anak vs dewasa, dan higienitas kandang babi.",
    sections: [
      {
        heading: "1. Varietas, Sifat & Manajemen Peternakan Babi",
        points: [
          "3 varietas babi paling utama di Jepang: Duroc, Landrace, dan Large Yorkshire. Babi adalah hewan omnivora (pemakan segala); sebagian besar bahan pakannya diimpor.",
          "3 bentuk manajemen peternakan babi: (1) Manajemen Terpadu (dari perkembangbiakan sampai penggemukan), (2) Manajemen Perkembangbiakan (memelihara induk & pejantan untuk mengirim babi bakalan), dan (3) Manajemen Penggemukan (membeli anak babi lalu menggemukkannya).",
          "Istilah penting: Tanebuta (種豚) = babi pejantan indukan (matang seksual ~7 bulan); Hahabuta (母豚) = babi indukan betina (ambing 2 baris kiri-kanan).",
        ],
      },
      {
        heading: "2. Reproduksi, Pertumbuhan & Kontrol Suhu",
        points: [
          "Masa kehamilan babi 114 hari; siklus estrus (birahi) 21 hari (gejala: berbirahi, nafsu makan turun, ekor tegak, vulva bengkak & berlendir).",
          "Bobot lahir anak babi ~1,4 kg. Kecelakaan kematian anak babi paling sering karena tertindih induk saat menyusu. Kastrasi anak babi jantan dilakukan ≤ 1 pekan setelah lahir; penyapihan umur 3–4 pekan.",
          "Anak babi tidak kuat dingin (minggu pertama butuh suhu > 30°C), sedangkan babi bakalan dewasa & indukan tidak kuat panas (suhu ideal ~20°C; panas musim panas menurunkan sperma pejantan).",
          "Babi bakalan dikelola berkelompok (>10 ekor), prinsipnya makan tanpa henti (ad libitum), digemukkan ~6 bulan hingga bobot ~110–115 kg dengan hasil daging karkas (tanpa kepala, 4 kaki, dan jeroan) sekitar 75 kg (~65%).",
        ],
      },
      {
        heading: "3. Pakan, Slurry & Biosekuriti Kandang Babi",
        points: [
          "Simpan pakan di gudang teduh, sejuk, tidak lembap, bebas tikus/burung/serangga; dilarang keras memberi pakan berjamur.",
          "Penyakit babi wajib lapor menurut hukum Jepang: kolera babi (CSF) serta penyakit kuku dan mulut (PMK). Campuran kotoran + urin disebut Slurry; jangan menumpuk kotoran agar bau dan penyakit terkendali.",
          "Tangki disinfeksi pijakan: lumpur/kotoran pada sepatu bot WAJIB dibilas bersih terlebih dahulu sebelum dicelupkan ke larutan disinfektan agar obat tetap efektif.",
        ],
      },
    ],
    examTipId:
      "Hafalkan angka Babi: hamil 114 hari, estrus 21 hari, lahir 1,4 kg, minggu ke-1 > 30°C, dewasa ~20°C, kastrasi ≤ 1 pekan, sapih 3–4 pekan, potong 6 bln (~110–115 kg, karkas 75 kg / 65%)!",
  },
  {
    id: "lv-ch4",
    code: "Bab 4",
    titleId: "Ayam Petelur & Broiler: Kandang, Pakan, Mutu Telur & Flu Burung",
    titleJa: "採卵鶏・ブロイラーの飼養と鳥インフルエンザ対策",
    reading: "さいらんけい・ぶろいらーのしようととりいんふるえんざたいさく",
    summaryId:
      "Siklus hidup ayam petelur & broiler, pola kandang, sistem pencernaan & bahan pakan unggas, standar mutu telur kirim, serta pencegahan dan biosekuriti Flu Burung (AI).",
    sections: [
      {
        heading: "1. Siklus Hidup, Varietas & Tipe Kandang Ayam",
        points: [
          "Telur ayam menetas hari ke-21 (bobot baru menetas ~40 g). 4 tahap pertumbuhan: anak ayam kecil (~270–310 g), sedang (~680 g), besar (~1.300 g), dan dewasa (~1.600–1.750 g).",
          "Ayam petelur (umumnya White Leghorn / hibrida) mulai banyak bertelur usia ~180 hari (baik saat siang hari panjang; beristirahat 1–3 hari setelah bertelur beruntun) dan dijadikan ayam pedaging (afkir) sekitar umur 2 tahun.",
          "Ayam pedaging (Broiler, persilangan White Cornish × White Plymouth Rock) tumbuh jauh lebih cepat dari petelur: bobot jantan usia 7 minggu mencapai sekitar 3,3 kg.",
          "3 tipe pemeliharaan petelur: kandang (cage), kurungan jaring, dan umbaran (tanpa sekat di lantai). 2 pola kandang: tipe terbuka (jendela/korden, terpengaruh cuaca luar) dan tipe tertutup/windowless (tanpa jendela, dinding & atap berinsulasi panas). Kepadatan ideal ~15 ekor/m². Wadah pakan: parit manual vs self-propeller feeder otomatis.",
        ],
      },
      {
        heading: "2. Pencernaan, Bahan Pakan & Kualitas Telur",
        points: [
          "Urutan saluran pencernaan ayam: Paruh → Tembolok → Lambung → Saluran Usus → Usus Buntu → Usus Besar.",
          "Bahan pakan (mayoritas impor): Jagung (sumber energi utama & memberi warna kuning telur cerah), Ampas kedelai (sumber protein nabati, kurang metionin sehingga dipadu tepung ikan), Tepung ikan (protein hewani kaya lisin & metionin), dan Dedak (termasuk degreased rice bran untuk kontrol energi & mikronutrien). Suhu tinggi menurunkan konsumsi pakan.",
          "Standar telur baik: bentuk normal, bersih, cangkang padat-tebal-mulus tanpa retak, putih telur kental menggelembung bebas bercak darah/benda asing. Mutu telur dipengaruhi faktor genetik, pakan, musim, umur ayam, dan lingkungan.",
        ],
      },
      {
        heading: "3. Biosekuriti & Pencegahan Flu Burung (AI)",
        points: [
          "Penyakit menular unggas menurut hukum: kolera unggas, flu burung patogenik tinggi (HPAI / virus AI), Newcastle disease, dan salmonella unggas (disentri anak ayam).",
          "Ciri ayam sakit: bulu menegak, sayap menjuntai, jengger pucat/ungu tua, mata kotor berair, hidung beringus, sering menutup mata, bernapas dengan paruh terbuka.",
          "Pencegahan Flu Burung: pasang jala logam/jaring pencegah burung liar & tikus, disinfeksi tangan/kaki/kendaraan, ganti baju & sepatu khusus tiap kandang, program vaksinasi, serta SEGERA lapor pengelola bila menemukan bangkai burung liar atau rasio kematian ayam harian meningkat ≥ 2 kali lipat.",
        ],
      },
    ],
    examTipId:
      "Hafalkan urutan pencernaan ayam (Paruh → Tembolok → Lambung → Usus → Usus Buntu → Usus Besar) dan 7 langkah pencegahan Flu Burung (termasuk ambang kematian 2× lipat)!",
  },
];

export const LIVESTOCK_VOCAB_LIST: LivestockVocabItem[] = [
  { id: "lv-01", ja: "乳用牛", reading: "にゅうようぎゅう", romaji: "nyuuyougyuu", meaningId: "Sapi perah", category: "sapi", usageId: "Mayoritas di Jepang adalah varietas Holstein" },
  { id: "lv-02", ja: "肉用牛", reading: "にくようぎゅう", romaji: "nikuyougyuu", meaningId: "Sapi pedaging", category: "sapi", usageId: "Wagyu, Holstein kastrasi, dan blasteran F1" },
  { id: "lv-03", ja: "経産牛", reading: "けいさんぎゅう", romaji: "keisangyuu", meaningId: "Sapi yang sudah pernah melahirkan", category: "sapi", usageId: "Lawan dari 初産牛 (baru pertama melahirkan)" },
  { id: "lv-04", ja: "初産牛", reading: "しょさんぎゅう", romaji: "shosangyuu", meaningId: "Sapi yang baru pertama kali melahirkan", category: "sapi", usageId: "Memerlukan pengawasan ekstra saat melahirkan" },
  { id: "lv-05", ja: "子牛", reading: "こうし", romaji: "koushi", meaningId: "Pedet (anak sapi)", category: "sapi", usageId: "Rentan diare & radang paru, perlu alas kering" },
  { id: "lv-06", ja: "第一胃 (ルーメン)", reading: "だいいちい", romaji: "daiichii / ruumen", meaningId: "Rumen (lambung pertama sapi)", category: "sapi", usageId: "Tangki fermentasi pakan kasar sapi" },
  { id: "lv-07", ja: "搾乳", reading: "さくにゅう", romaji: "sakunyuu", meaningId: "Pemerahan susu", category: "sapi", usageId: "Lakukan pra-pemerahan, pengelapan & dipping" },
  { id: "lv-08", ja: "乳房炎", reading: "にゅうぼうえん", romaji: "nyuubouen", meaningId: "Mastitis (radang ambing)", category: "sapi", usageId: "Sapi mastitis wajib diperah paling belakang" },
  { id: "lv-09", ja: "乳熱", reading: "にゅうねつ", romaji: "nyuunetsu", meaningId: "Demam susu (tidak bisa berdiri)", category: "sapi", usageId: "Gangguan metabolisme kalsium pasca melahirkan" },
  { id: "lv-10", ja: "除角", reading: "じょかく", romaji: "jokaku", meaningId: "Potong tanduk (dehorning)", category: "sapi", usageId: "Dilakukan ≤ 3 bulan untuk keselamatan" },
  { id: "lv-11", ja: "去勢", reading: "きょせい", romaji: "kyosei", meaningId: "Kastrasi (pengebirian)", category: "sapi", usageId: "Sapi 4–5 bln; anak babi ≤ 1 pekan" },
  { id: "lv-12", ja: "人工授精", reading: "じんこうじゅせい", romaji: "jinkou jusei", meaningId: "Inseminasi buatan (IB)", category: "sapi", usageId: "Pada sapi betina sekitar umur 14–15 bulan" },
  { id: "lv-13", ja: "粗飼料", reading: "そしりょう", romaji: "soshiryou", meaningId: "Pakan kasar (rumput, silase, jerami)", category: "sapi", usageId: "Penting untuk fungsi fermentasi rumen" },
  { id: "lv-14", ja: "濃厚飼料", reading: "のうこうしりょう", romaji: "noukou shiryou", meaningId: "Pakan konsentrat (jagung, bungkil)", category: "sapi", usageId: "Sapi sering 'makan pilih' konsentrat dulu" },
  { id: "lv-15", ja: "サイレージ", reading: "さいれーじ", romaji: "saireeji", meaningId: "Silase (pakan fermentasi anaerob)", category: "sapi", usageId: "Disimpan kedap udara di bunker silo / roll bale" },
  { id: "lv-16", ja: "バルククーラー", reading: "ばるくくーらー", romaji: "baruku kuuraa", meaningId: "Tangki pendingin susu segar", category: "sapi", usageId: "Menjaga suhu & mutu susu sebelum diangkut" },
  { id: "lv-17", ja: "種豚", reading: "たねぶた", romaji: "tanebuta", meaningId: "Babi pejantan indukan", category: "babi", usageId: "Matang seksual sekitar umur 7 bulan" },
  { id: "lv-18", ja: "母豚", reading: "ははぶた", romaji: "hahabuta", meaningId: "Babi indukan betina", category: "babi", usageId: "Memiliki 2 baris ambing (kiri & kanan)" },
  { id: "lv-19", ja: "肉豚", reading: "にくぶた", romaji: "nikubuta", meaningId: "Babi bakalan / penggemukan", category: "babi", usageId: "Digemukkan ~6 bulan hingga 110–115 kg" },
  { id: "lv-20", ja: "発情", reading: "はつじょう", romaji: "hatsujou", meaningId: "Estrus / masa birahi", category: "babi", usageId: "Siklus estrus babi setiap 21 hari" },
  { id: "lv-21", ja: "分娩", reading: "ぶんべん", romaji: "bunben", meaningId: "Persalinan / melahirkan", category: "babi", usageId: "Masa kehamilan babi 114 hari" },
  { id: "lv-22", ja: "離乳", reading: "りにゅう", romaji: "rinyuu", meaningId: "Penyapihan dari induk", category: "babi", usageId: "Anak babi disapih umur 3–4 pekan" },
  { id: "lv-23", ja: "枝肉", reading: "えだにく", romaji: "edaniku", meaningId: "Daging karkas", category: "babi", usageId: "Tubuh ternak tanpa kepala, 4 kaki & jeroan" },
  { id: "lv-24", ja: "豚熱 (豚コレラ)", reading: "ぶたねつ", romaji: "butanetsu", meaningId: "Kolera babi (CSF)", category: "babi", usageId: "Penyakit menular wajib lapor menurut hukum" },
  { id: "lv-25", ja: "口蹄疫", reading: "こうていえき", romaji: "kouteieki", meaningId: "Penyakit kuku dan mulut (PMK)", category: "babi", usageId: "Menyerang hewan berkuku belah (sapi/babi)" },
  { id: "lv-26", ja: "採卵鶏", reading: "さいらんけい", romaji: "sairankei", meaningId: "Ayam petelur", category: "ayam", usageId: "Banyak bertelur mulai usia ~180 hari" },
  { id: "lv-27", ja: "肉用鶏 (ブロイラー)", reading: "にくようけい", romaji: "nikuyoukei / buroiraa", meaningId: "Ayam pedaging (Broiler)", category: "ayam", usageId: "Jantan usia 7 minggu bobot ~3,3 kg" },
  { id: "lv-28", ja: "孵化", reading: "ふか", romaji: "fuka", meaningId: "Penetasan telur", category: "ayam", usageId: "Telur ayam menetas pada hari ke-21" },
  { id: "lv-29", ja: "平飼い", reading: "ひらがい", romaji: "hiragai", meaningId: "Pemeliharaan umbaran (lantai tanpa sekat)", category: "ayam", usageId: "Ayam bebas bergerak di permukaan lantai kandang" },
  { id: "lv-30", ja: "ウインドウレス鶏舎", reading: "ういんどうれすけいしゃ", romaji: "uindouresu keisha", meaningId: "Kandang ayam tertutup tanpa jendela", category: "ayam", usageId: "Dilengkapi insulasi panas & kontrol cahaya" },
  { id: "lv-31", ja: "鳥インフルエンザ", reading: "とりいんふるえんざ", romaji: "tori infuruenza", meaningId: "Flu burung (Avian Influenza / AI)", category: "ayam", usageId: "Cegah masuknya burung liar dengan jala/jaring" },
  { id: "lv-32", ja: "そ嚢", reading: "そのう", romaji: "sonou", meaningId: "Tembolok ayam", category: "ayam", usageId: "Bagian pencernaan setelah paruh sebelum lambung" },
  { id: "lv-33", ja: "スラリー", reading: "すらりー", romaji: "surarii", meaningId: "Slurry (campuran kotoran + urin)", category: "umum", usageId: "Salah satu dari 3 wujud limbah ternak" },
  { id: "lv-34", ja: "踏込消毒槽", reading: "ふみこみしょうどくそう", romaji: "fumikomi shoudokusou", meaningId: "Tangki disinfeksi pijakan sepatu", category: "umum", usageId: "Bilas lumpur sepatu bot dulu sebelum menginjak" },
  { id: "lv-35", ja: "肥育", reading: "ひいく", romaji: "hiiku", meaningId: "Penggemukan ternak", category: "umum", usageId: "Manajemen nutrisi untuk bobot & mutu daging" },
  { id: "lv-36", ja: "配合飼料", reading: "はいごうしりょう", romaji: "haigou shiryou", meaningId: "Pakan campuran pabrik", category: "umum", usageId: "Campuran sereal (jagung) & bungkil (kedelai)" },
];

export const LIVESTOCK_CBT_QUESTIONS: LivestockQuestion[] = [...LIVESTOCK_BANK_ALL, ...applied.questions];
