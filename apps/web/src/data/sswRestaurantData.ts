import appliedCases from "./sswRestaurantCases.json";
import { tg1Bank, type AdditionalPackId } from "./sswTg1Applied";
import { RESTAURANT_BANK_ALL } from "./sswRestaurantBank";

const applied = tg1Bank("rp", 6, appliedCases);

export type RestaurantPackId = AdditionalPackId<"rp"> | "rp1" | "rp2" | "rp3" | "rp4" | "rp5" | "rp6";

export interface RestaurantChapter {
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

export interface RestaurantMetricRow {
  topic: string;
  standard: string;
  detail: string;
}

export interface RestaurantVocabItem {
  id: string;
  ja: string;
  reading: string;
  romaji: string;
  meaningId: string;
  category: "bahan" | "masak" | "higiene" | "pelayanan";
  usageId: string;
}

export interface RestaurantQuestion {
  id: string;
  packId: RestaurantPackId;
  subTopic: string;
  questionJa: string;
  questionId: string;
  options: Array<{ key: "A" | "B" | "C" | "D"; textJa: string; textId: string }>;
  correctKey: "A" | "B" | "C" | "D";
  explanationId: string;
}

export const RESTAURANT_OFFICIAL_PDFS = [
  {
    id: "jf-rest-hygiene-id",
    title: "Buku 1 Resmi JF: Higiene Makanan (衛生管理 · Indonesia)",
    subtitle: "日本フードサービス協会 (JF) · Edisi resmi v1.2 untuk SSW 1 Restoran",
    sizeLabel: "1.9 MB",
    url: "https://www.jfnet.or.jp/wp/wp-content/uploads/2025/09/jf_hygiene_controls_text_id_v1.2.pdf",
    highlight: true,
  },
  {
    id: "jf-rest-cooking-id",
    title: "Buku 2 Resmi JF: Persiapan Memasak & Minuman (飲食物調理 · Indonesia)",
    subtitle: "日本フードサービス協会 (JF) · Bahan, musim, teknik potong & memasak v1.1",
    sizeLabel: "2.9 MB",
    url: "https://www.jfnet.or.jp/wp/wp-content/uploads/2025/09/jf_preparation_of_food_and_drink_text_id_v1.1.pdf",
    highlight: true,
  },
  {
    id: "jf-rest-service-id",
    title: "Buku 3 Resmi JF: Pelayanan Pelanggan (接客全般 · Indonesia)",
    subtitle: "日本フードサービス協会 (JF) · Sekkyaku, keigo, alergi & komplain v1.1",
    sizeLabel: "1.6 MB",
    url: "https://www.jfnet.or.jp/wp/wp-content/uploads/2025/09/230808jf_customer_service_text_id_v1.1.pdf",
    highlight: true,
  },
  {
    id: "jf-rest-hygiene-jp",
    title: "Edisi Jepang Asli: 衛生管理 (JP v1.2)",
    subtitle: "Referensi Kanji & furigana asli ujian OTAFF",
    sizeLabel: "1.7 MB",
    url: "https://www.jfnet.or.jp/wp/wp-content/uploads/2025/09/jf_hygiene_controls_text_ja_v1.2.pdf",
  },
  {
    id: "jf-rest-cooking-jp",
    title: "Edisi Jepang Asli: 飲食物調理 (JP v1.1)",
    subtitle: "Referensi Kanji & istilah dapur asli ujian OTAFF",
    sizeLabel: "2.7 MB",
    url: "https://www.jfnet.or.jp/wp/wp-content/uploads/2025/09/jf_preparation_of_food_and_drink_text_ja_v1.1.pdf",
  },
  {
    id: "jf-rest-service-jp",
    title: "Edisi Jepang Asli: 接客全般 (JP v1.1)",
    subtitle: "Referensi Keigo & skenario pelayanan asli ujian OTAFF",
    sizeLabel: "1.5 MB",
    url: "https://www.jfnet.or.jp/wp/wp-content/uploads/2025/09/230808jf_customer_service_text_ja_v1.1.pdf",
  },
];

export const RESTAURANT_EXAM_PACKS: Array<{
  id: RestaurantPackId;
  code: string;
  group: string;
  label: string;
  desc: string;
}> = [
  { id: "rp1", code: "Paket 1", group: "飲食物調理", label: "Bahan, Sayuran, Musim (旬), Ayam & Ikan", desc: "Klasifikasi sayur, musim puncak bahan, bagian ayam & 4 status olahan ikan" },
  { id: "rp2", code: "Paket 2", group: "飲食物調理", label: "Teknik Memasak & Anti-Pencokelatan", desc: "8 teknik masak (やく/にる/むす/たく/あげる/あえる) & rendam garam/cuka/air" },
  { id: "rp3", code: "Paket 3", group: "飲食物調理", label: "16 Teknik Potong Pisau (切り方)", desc: "輪切り, 半月切り, いちょう切り, 千切り, ささがき, かつらむき, 乱切り, dll." },
  { id: "rp4", code: "Paket 4", group: "衛生管理", label: "Higiene Dapur, Suhu & HACCP 3 Kelompok", desc: "Keracunan pangan, Norovirus, suhu simpan/masak, HACCP restoran & alergen" },
  { id: "rp5", code: "Paket 5", group: "接客全般", label: "Pelayanan (接客), Keigo, Meja & Komplain", desc: "7 ungkapan keigo, ojigi, tata meja Jepang, halal/alergi & penanganan komplain" },
  { id: "rp6", code: "Paket 6", group: "K3 & Kotoba", label: "K3 Dapur Restoran & Kosakata OTAFF JP", desc: "Api minyak goreng, keselamatan pisau/gas & istilah Kanji ujian restoran" },
  ...applied.packs,
];

export const RESTAURANT_KEY_METRICS: RestaurantMetricRow[] = [
  { topic: "Klasifikasi Sayuran (野菜の分類)", standard: "根菜類 · 葉茎菜類 · 果菜類 · 果実的野菜", detail: "Akar (wortel/kentang/lobak), Daun-batang (kubis/bawang bombai/bayam), Buah sayur (tomat/timun/terong), Buah-sayuran (semangka/stroberi/melon)" },
  { topic: "Musim Puncak Sayur & Buah (旬)", standard: "Semi · Panas · Gugur · Dingin", detail: "Semi: いちご/そらまめ · Panas: トマト/きゅうり · Gugur: さつまいも/なし · Dingin: はくさい/ブロッコリー" },
  { topic: "Musim Puncak Ikan (魚の旬)", standard: "Semi · Panas · Gugur · Dingin", detail: "Semi: アサリ · Panas: アユ/カツオ/スルメイカ · Gugur: サケ類/カツオ · Dingin: ズワイガニ" },
  { topic: "Bagian Daging Ayam (鶏肉)", standard: "もも · むね · ささみ · てば", detail: "もも (berlemak, padat, gurih/コク), むね (lembut, rendah lemak), ささみ (paling sedikit lemak, ringan), てば (kaya kolagen)" },
  { topic: "4 Status Olahan Ikan (魚の加工状態)", standard: "ラウンド → セミドレス → ドレス → フィレ", detail: "ラウンド (utuh), セミドレス (buang jeroan saja), ドレス (buang kepala+insang+jeroan), フィレ (buang tulang tengah+sirip+ekor)" },
  { topic: "Pencegahan Pencokelatan (褐変防止)", standard: "食塩水 · 酢水 · 水", detail: "Apel/pir → air garam (食塩水); Gobo/renkon/terong → air cuka (酢水); Kentang/ubi/terong → air biasa (水)" },
  { topic: "Menanak Nasi (たく)", standard: "Rendam air → ≥ 98°C selama ≥ 20 mnt", detail: "Beras dicuci, direndam agar menyerap air, lalu ditanak pada suhu ≥ 98°C minimal 20 menit agar pati tergelatinisasi" },
  { topic: "Suhu Goreng & Rebus (あげる/にる)", standard: "Goreng ~180°C · Rebus ~100°C", detail: "あげる memakai minyak banyak (~180°C) agar cepat matang; にる memakai cairan bumbu (kecap/gula/dashi) sekitar 100°C" },
  { topic: "Pemanasan Inti & Norovirus", standard: "Umum 75°C ≥ 1 mnt · Norovirus 85–90°C ≥ 90 dtk", detail: "Pastikan bagian tengah (中心部) makanan benar-benar mencapai suhu aman terutama daging ayam & kerang" },
  { topic: "Suhu Kulkas & Freezer Restoran", standard: "Kulkas ≤ 10°C · Daging/Ikan ≤ 4°C · Freezer ≤ -15°C", detail: "Zona bahaya pertumbuhan bakteri adalah 10°C–60°C (puncak 30–40°C); periksa suhu minimal 2 kali sehari" },
  { topic: "HACCP Restoran (3 Kelompok Menu)", standard: "Kelompok 1 · 2 · 3", detail: "1: Tanpa pemanasan (sashimi/salad), 2: Dipanaskan lalu disajikan hangat (steak/gorengan), 3: Dipanaskan-didinginkan-dipanaskan lagi (kari/sup)" },
  { topic: "7 Ungkapan Pelayanan (接客7大用語)", standard: "いらっしゃいませ ~ ありがとうございました", detail: "いらっしゃいませ / かしこまりました / 少々お待ちください / お待たせいたしました / 申し訳ございません / 恐れ入ります / ありがとうございました" },
  { topic: "Penataan Meja Jepang (和食の配膳)", standard: "Nasi kiri · Sup miso kanan · Sumpit horizontal di depan", detail: "Dari sudut pandang pelanggan: mangkuk nasi (ご飯) di kiri depan, sup miso (味噌汁) di kanan depan, sumpit (箸) melintang di paling depan dengan ujung menunjuk ke kiri" },
  { topic: "K3 Api Minyak Goreng (油火災)", standard: "JANGAN SIRAM AIR! Tutup rapat / APAR", detail: "Menyiram air ke minyak terbakar menyebabkan ledakan percikan api; matikan kompor, tutup wajan dengan tutup/kain basah terperas atau pakai APAR" },
];

export const RESTAURANT_CHAPTERS: RestaurantChapter[] = [
  {
    id: "rest-ch1",
    code: "Bab 1",
    titleId: "Pengetahuan Bahan Makanan, Musim (旬), Daging Ayam & Ikan",
    titleJa: "飲食物調理①：食材の知識・旬・鶏肉・魚",
    reading: "いんしょくぶつちょうり・しょくざいのちしき",
    summaryId:
      "Pilar pertama dari buku 飲食物調理 (Persiapan Memasak & Minuman) membahas pengelompokan sayuran, musim puncak panen (旬 / shun), karakteristik potongan daging ayam, serta 4 tingkat pemrosesan ikan di dapur restoran Jepang.",
    sections: [
      {
        heading: "1.1 Klasifikasi Sayuran (野菜の分類)",
        points: [
          "Sayuran Akar (根菜類 / こんさいるい): bagian akar/umbi di dalam tanah — contoh: にんじん (wortel), じゃがいも (kentang), だいこん (lobak putih), ごぼう (gobo), れんこん (akar teratai).",
          "Sayuran Daun & Batang (葉茎菜類 / ようけいさいるい): bagian daun atau batang — contoh: キャベツ (kubis), たまねぎ (bawang bombai), ほうれんそう (bayam), はくさい (sawi putih), ねぎ (daun bawang).",
          "Sayuran Buah (果菜類 / かさいるい): bagian buah yang diolah sebagai sayur — contoh: トマト (tomat), きゅうり (mentimun), なす (terong), ピーマン (paprika hijau).",
          "Sayuran Berciri Buah (果実的野菜 / かじつてきやさい): secara botani tanaman sayur semusim tetapi dikonsumsi seperti buah manis — contoh: スイカ (semangka), いちご (stroberi), メロン (melon).",
        ],
      },
      {
        heading: "1.2 Musim Puncak Bahan Makanan (旬 / しゅん)",
        points: [
          "Musim Semi (春): いちご (stroberi), そらまめ (kacang fava), たけのこ (rebung), アサリ (kerang asari).",
          "Musim Panas (夏): トマト (tomat), きゅうり (mentimun), なす (terong), アユ (ikan ayu), カツオ (ikan cakalang), スルメイカ (cumi-cumi).",
          "Musim Gugur (秋): さつまいも (ubi jalar), なし (pir), くり (kastanye), サケ類 (ikan salmon), カツオ (cakalang gugur/戻りガツオ).",
          "Musim Dingin (冬): はくさい (sawi putih), ブロッコリー (brokoli), だいこん (lobak), ズワイガニ (kepiting salju/zuwaigani).",
        ],
      },
      {
        heading: "1.3 Karakteristik Potongan Daging Ayam (鶏肉の部位)",
        points: [
          "Paha (もも / Momo): kadar lemak cukup banyak, tekstur daging agak kenyal/padat, cita rasa gurih mendalam (コクがある) — cocok untuk karaage dan teriyaki.",
          "Dada (むね / Mune): daging lembut (やわらかい), rendah lemak, rasa ringan — cocok untuk salad ayam atau ditumis.",
          "Tenderloin/Has Dalam (ささみ / Sasami): lemak paling sedikit di antara semua bagian, rasa sangat ringan (あっさり) dan kaya protein.",
          "Sayap (てば / Teba): kaya kolagen dan gelatin, enak untuk sup atau yakitori.",
        ],
      },
      {
        heading: "1.4 Empat Status Pemrosesan Ikan (魚の加工状態)",
        points: [
          "ラウンド / 丸魚 (Round / Ikan Utuh): ikan segar utuh yang belum mengalami pemotongan atau pembuangan bagian apa pun.",
          "セミドレス (Semi-dress): ikan yang hanya dibuang bagian jeroannya (内臓のみを取り除いた状態).",
          "ドレス (Dress): ikan yang sudah dibuang kepala (頭), insang (えら), dan jeroannya (内臓).",
          "フィレ (Fillet): lanjutan dari dress dengan membuang tulang tengah (中骨), sirip (ひれ), dan ekor (尾) sehingga menjadi potongan daging ikan (3枚おろし).",
        ],
      },
    ],
    examTipId:
      "Soal OTAFF sangat sering menanyakan perbedaan セミドレス (hanya buang jeroan) vs ドレス (buang kepala + insang + jeroan) vs フィレ (buang tulang tengah + sirip + ekor), serta membedakan 果実的野菜 (semangka/stroberi/melon) dari 果菜類 (tomat/timun/terong).",
  },
  {
    id: "rest-ch2",
    code: "Bab 2",
    titleId: "Teknik Memasak, Anti-Pencokelatan & 16 Teknik Potong Pisau",
    titleJa: "飲食物調理②：調理方法・褐変防止・切り方16種",
    reading: "ちょうりほうほう・かっぺんぼうし・きりかた",
    summaryId:
      "Memahami cara mencegah perubahan warna kecokelatan (褐変防止) pada buah/sayur, perbedaan 8 metode memasak utama di Jepang, serta 16 teknik memotong pisau (切り方) yang wajib dikenali dari deskripsi maupun ilustrasi.",
    sections: [
      {
        heading: "2.1 Pencegahan Pencokelatan (褐変防止 / かっぺんぼうし)",
        points: [
          "Air Garam (食塩水 / しょくえんすい): digunakan untuk apel (りんご) dan pir (なし) agar enzim polifenol oksidase tidak bereaksi dengan oksigen.",
          "Air Cuka (酢水 / すみず): digunakan untuk gobo (ごぼう), akar teratai (れんこん), dan terong (なす) untuk menghilangkan rasa sepat/getah (アク抜き) dan mencegah warna menghitam.",
          "Air Biasa (水): digunakan untuk merendam kentang (じゃがいも), ubi jalar (さつまいも), dan terong (なす) agar permukaan potongan tidak bersentuhan langsung dengan udara/oksigen.",
        ],
      },
      {
        heading: "2.2 Delapan Teknik Memasak Utama (調理方法)",
        points: [
          "やく (焼く · Panggang/Bakar): memanaskan bahan dengan api langsung, wajan besi, atau oven suhu tinggi untuk menghasilkan aroma gurih dan warna kecokelatan.",
          "にる (煮る · Rebus Bumbu): memasak bahan dalam air/kaldu dashi berbumbu kecap, gula, atau mirin di sekitar suhu 100°C agar bumbu meresap.",
          "いためる (炒める · Tumis): memasak bahan potong kecil dengan sedikit minyak di wajan panas sambil terus diaduk cepat.",
          "むす (蒸す · Kukus): mematangkan bahan dengan uap air panas (蒸気) tanpa merendamnya di air sehingga bentuk dan nutrisi terjaga.",
          "ゆでる (茹でる · Rebus Air): merebus bahan dalam air panas/mendidih agar empuk dan menghilangkan getah (アク).",
          "たく (炊く · Tanak Nasi): mencuci beras, merendamnya dalam air agar menyerap, lalu memasak pada suhu ≥ 98°C selama ≥ 20 menit.",
          "あげる (揚げる · Goreng): menggoreng bahan dalam minyak banyak bersuhu tinggi (~180°C) dalam waktu singkat.",
          "あえる (和える · Campur/Aduk): mencampur beberapa jenis bahan matang/segar dengan saus atau bumbu (seperti goma-ae/wijen).",
        ],
      },
      {
        heading: "2.3 16 Teknik Potong Pisau (切り方) Wajib Hafal",
        points: [
          "Potongan Melingkar & Kipas: 輪切り (bulat utuh/irisan roda), 半月切り (setengah lingkaran), いちょう切り (seperempat lingkaran/daun ginkgo), 小口切り (irisan tipis bulat dari ujung untuk daun bawang), 斜め切り (irisan serong/miring).",
          "Potongan Persegi & Stik: 短冊切り (persegi panjang tipis ~4–5 cm × 1 cm), 色紙切り (persegi tipis ~3 cm × 3 cm), 拍子木切り (balok panjang/stik ~4–5 cm × 1 cm × 1 cm), 千切り (irisan sangat halus memanjang seperti benang/korek api tipis), しらが (khusus daun bawang putih diiris sehalus rambut).",
          "Potongan Dadu & Cincang: さいの目切り (dadu ~1–1.5 cm), あられ切り (dadu kecil ~5 mm), みじん切り (cincang sangat halus seperti bawang bombai untuk saus).",
          "Potongan Khusus Jepang: ささがき (diserut miring tipis seperti daun bambu sambil diputar, khas gobo), かつらむき (dikupas melingkar tipis menjadi lembaran panjang seperti lobak untuk sashimi), 乱切り (potong acak miring sambil memutar bahan agar luas permukaan besar dan bumbu cepat meresap).",
        ],
      },
    ],
    examTipId:
      "Bedakan さいの目切り (dadu ~1 cm) vs あられ切り (dadu lebih kecil ~5 mm), serta かつらむき (kupas lembaran panjang lobak) vs ささがき (serut tipis gobo seperti daun bambu).",
  },
  {
    id: "rest-ch3",
    code: "Bab 3",
    titleId: "Higiene Dapur Restoran, HACCP 3 Kelompok & K3 Dapur",
    titleJa: "衛生管理・HACCP・厨房の労働安全",
    reading: "えいせいかんり・はさっぷ・ろうどうあんぜん",
    summaryId:
      "Pilar 衛生管理 (Pengelolaan Higiene) mencakup pencegahan keracunan pangan, kontrol suhu, kebersihan pribadi staf dapur, HACCP khusus restoran berbasis 3 kelompok menu, serta keselamatan kerja (K3) di dapur.",
    sections: [
      {
        heading: "3.1 Tiga Prinsip Keracunan Makanan & Bakteri/Virus Utama",
        points: [
          "3 Prinsip Bakteri: つけない (jangan menempelkan — cuci tangan & pisahkan talenan), 増やさない (jangan memperbanyak — simpan ≤ 10°C), やっつける (musnahkan — panaskan inti ≥ 75°C minimal 1 menit).",
          "Norovirus (ノロウイルス): tidak berkembang biak di makanan melainkan di usus manusia; musnah dengan pemanasan inti 85–90°C selama ≥ 90 detik dan disinfeksi natrium hipoklorit (次亜塩素酸ナトリウム) — alkohol tidak efektif!",
          "Bakteri Spora (ウェルシュ菌 / セレウス菌): tahan panas karena membentuk spora (芽胞); cegah dengan mendinginkan cepat makanan porsi besar seperti kari/sup dalam wadah dangkal.",
          "Campylobacter (カンピロバクター) & Salmonella: sering pada daging ayam mentah dan telur; jangan pernah menyajikan daging ayam setengah matang dan pisahkan talenan daging mentah dari salad.",
        ],
      },
      {
        heading: "3.2 HACCP Restoran (3 Kelompok Menu)",
        points: [
          "Kelompok 1 (第1グループ · Tanpa Pemanasan): sashimi, salad, tahu dingin — kontrol utama ada pada suhu dingin (≤ 10°C / ikan ≤ 4°C) dan pencegahan kontaminasi silang.",
          "Kelompok 2 (第2グループ · Dipanaskan lalu Disajikan Hangat): steak, gorengan, tumisan — kontrol utama pada suhu pemanasan inti (≥ 75°C ≥ 1 mnt) dan segera disajikan.",
          "Kelompok 3 (第3グループ · Dipanaskan, Didinginkan, lalu Dipanaskan Ulang): kari, semur, sup — titik paling rawan adalah fase pendinginan cepat agar tidak berlama-lama di zona bahaya 10–60°C.",
        ],
      },
      {
        heading: "3.3 Keselamatan Kerja (K3) di Dapur Restoran",
        points: [
          "Kebakaran Minyak Goreng (油火災): JANGAN PERNAH menyiram air ke minyak panas yang terbakar karena uap air akan meledakkan kobaran api; matikan gas, tutup rapat wajan, atau gunakan APAR (消火器).",
          "Keselamatan Pisau & Alat Iris: bawa pisau dengan ujung mengarah ke bawah dekat tubuh, jangan menaruh pisau di tepi meja atau terendam tak terlihat di bak cuci piring.",
          "Kebocoran Gas & Ventilasi: bila tercium bau gas, jangan menyalakan sakelar listrik/kipas penyedot (percikan listrik memicu ledakan); tutup keran gas dan buka jendela/pintu untuk ventilasi alami.",
        ],
      },
    ],
    examTipId:
      "Soal paling sering keluar di 衛生管理: alkohol tidak mempan membunuh Norovirus (harus natrium hipoklorit & pemanasan 85–90°C ≥ 90 dtk), dan saat bau gas tercium dilarang menekan sakelar listrik/ventilator.",
  },
  {
    id: "rest-ch4",
    code: "Bab 4",
    titleId: "Pelayanan Pelanggan (接客全般), Keigo, Alergi & Komplain",
    titleJa: "接客全般：敬語・配膳・アレルギー・クレーム対応",
    reading: "せっきゃくぜんぱん・けいご・はいぜん・くれーむたいおう",
    summaryId:
      "Pilar 接客全般 (Pelayanan Pelanggan) menguji etika pelayanan restoran Jepang (おもてなし), 7 ungkapan dasar, derajat membungkuk (お辞儀), tata meja Washoku, penanganan alergi/agama/vegetarian, dan langkah menangani komplain.",
    sections: [
      {
        heading: "4.1 Penampilan, Ojigi & 7 Ungkapan Pelayanan (接客7大用語)",
        points: [
          "3 Sudut Ojigi (お辞儀): 会釈 (eshaku · 15°) untuk berpapasan/sapaan ringan, 敬礼 (keirei · 30°) untuk menyambut dan mengantar pelanggan, 最敬礼 (saikeirei · 45°) untuk permintaan maaf mendalam atau terima kasih khusus.",
          "7 Ungkapan Wajib: いらっしゃいませ (selamat datang), かしこまりました (baik, dimengerti), 少々お待ちください (mohon tunggu sebentar), お待たせいたしました (maaf membuat Anda menunggu), 申し訳ございません (mohon maaf sebesar-besarnya), 恐れ入ります (mohon izin/permisi), ありがとうございました (terima kasih banyak).",
          "Konfirmasi Pesanan (復唱 / ふくしょう): selalu ulangi pesanan pelanggan dengan jelas termasuk jumlah dan permintaan khusus untuk mencegah salah antar.",
        ],
      },
      {
        heading: "4.2 Penataan Meja & Layanan Pelanggan Berkebutuhan Khusus",
        points: [
          "Tata Meja Jepang (和食の配膳): dari sisi pelanggan, nasi (ご飯) di kiri depan, sup miso (味噌汁) di kanan depan, lauk utama di kanan belakang, dan sumpit (箸) melintang di paling depan dengan ujung ke kiri.",
          "Alergi Makanan (食物アレルギー): 8 bahan wajib label di Jepang (udang, kepiting, kenari/walnut, gandum, soba, telur, susu, kacang tanah). Jika pelanggan bertanya soal alergen, JANGAN menebak — selalu periksa manual/tanyakan ke dapur atau manajer!",
          "Kebutuhan Agama & Diet: pelanggan Muslim memerlukan makanan Halal (tanpa babi & alkohol/mirin); Vegetarian/Vegan menghindari daging/produk hewani (perhatikan kaldu ikan/dashi!).",
        ],
      },
      {
        heading: "4.3 Penanganan Komplain (クレーム対応)",
        points: [
          "Langkah 1 — Minta Maaf & Dengarkan (謝罪と傾聴): segera ucapkan permintaan maaf atas ketidaknyamanan tanpa memotong pembicaraan atau membantah/mencari alasan.",
          "Langkah 2 — Konfirmasi Fakta & Lapor Atasan (事実確認と報告): catat detail masalah dengan tenang dan segera laporkan kepada manajer/penanggung jawab (責任者).",
          "Langkah 3 — Tindak Lanjut & Pencegahan (再発防止): ganti hidangan/selesaikan masalah sesuai arahan manajer, lalu bagikan kasus ke seluruh tim agar tidak terulang.",
        ],
      },
    ],
    examTipId:
      "Dalam soal layanan alergi & komplain OTAFF, jawaban yang benar selalu: jangan memutuskan atau menebak sendiri, konfirmasi ke dapur/manual/manajer, dan dengarkan keluhan pelanggan dengan permintaan maaf tulus terlebih dahulu.",
  },
];

export const RESTAURANT_VOCAB_LIST: RestaurantVocabItem[] = [
  // Bahan & Musim (10)
  { id: "rv01", ja: "根菜類", reading: "こんさいるい", romaji: "konsairui", meaningId: "Sayuran akar (wortel, kentang, lobak)", category: "bahan", usageId: "Klasifikasi sayuran yang tumbuh di dalam tanah" },
  { id: "rv02", ja: "葉茎菜類", reading: "ようけいさいるい", romaji: "youkeisairui", meaningId: "Sayuran daun & batang (kubis, bayam, bombai)", category: "bahan", usageId: "Bagian daun dan batang yang dikonsumsi" },
  { id: "rv03", ja: "果菜類", reading: "かさいるい", romaji: "kasairui", meaningId: "Sayuran buah (tomat, timun, terong)", category: "bahan", usageId: "Sayuran yang diambil bagian buahnya" },
  { id: "rv04", ja: "果実的野菜", reading: "かじつてきやさい", romaji: "kajitsuteki yasai", meaningId: "Sayuran berciri buah (semangka, stroberi, melon)", category: "bahan", usageId: "Dimakan seperti buah tapi masuk kelompok sayur" },
  { id: "rv05", ja: "旬", reading: "しゅん", romaji: "shun", meaningId: "Musim puncak bahan makanan (paling segar & enak)", category: "bahan", usageId: "Waktu panen terbaik tiap musim (春・夏・秋・冬)" },
  { id: "rv06", ja: "鶏肉", reading: "とりにく", romaji: "toriniku", meaningId: "Daging ayam (もも, むね, ささみ, てば)", category: "bahan", usageId: "Sering ditanyakan perbedaan kadar lemak tiap bagian" },
  { id: "rv07", ja: "内臓", reading: "ないぞう", romaji: "naizou", meaningId: "Jeroan / organ dalam ikan atau hewan", category: "bahan", usageId: "Dibuang pada tahap セミドレス (semi-dress)" },
  { id: "rv08", ja: "中骨", reading: "なかぼね", romaji: "nakabone", meaningId: "Tulang tengah ikan", category: "bahan", usageId: "Dibuang pada tahap フィレ (fillet)" },
  { id: "rv09", ja: "褐変防止", reading: "かっぺんぼうし", romaji: "kappen boushi", meaningId: "Pencegahan pencokelatan bahan makanan", category: "bahan", usageId: "Direndam air garam, air cuka, atau air biasa" },
  { id: "rv10", ja: "食塩水", reading: "しょくえんすい", romaji: "shokuensui", meaningId: "Larutan air garam", category: "bahan", usageId: "Mencegah pencokelatan pada apel dan pir" },

  // Teknik Memasak & Potong (12)
  { id: "rv11", ja: "酢水", reading: "すみず", romaji: "sumizu", meaningId: "Air cuka", category: "masak", usageId: "Mencegah pencokelatan & sepat pada gobo/renkon" },
  { id: "rv12", ja: "調理方法", reading: "ちょうりほうほう", romaji: "chouri houhou", meaningId: "Metode / teknik memasak", category: "masak", usageId: "Meliputi やく, にる, いためる, むす, ゆでる, たく, あげる, あえる" },
  { id: "rv13", ja: "輪切り", reading: "わぎり", romaji: "wagiri", meaningId: "Potongan bulat utuh (irisan roda)", category: "masak", usageId: "Memotong lobak, wortel, atau mentimun melingkar" },
  { id: "rv14", ja: "半月切り", reading: "はんげつぎり", romaji: "hangetsugiri", meaningId: "Potongan setengah lingkaran (bulan sabit)", category: "masak", usageId: "Belah dua memanjang lalu iris melintang" },
  { id: "rv15", ja: "いちょう切り", reading: "いちょうぎり", romaji: "ichougiri", meaningId: "Potongan seperempat lingkaran (daun ginkgo)", category: "masak", usageId: "Belah empat memanjang lalu iris tipis" },
  { id: "rv16", ja: "短冊切り", reading: "たんざくぎり", romaji: "tanzakugiri", meaningId: "Potongan persegi panjang tipis (4–5 × 1 cm)", category: "masak", usageId: "Bentuk seperti kertas puisi tanzaku" },
  { id: "rv17", ja: "拍子木切り", reading: "ひょうしぎぎり", romaji: "hyoushigigiri", meaningId: "Potongan balok stik (~4–5 × 1 × 1 cm)", category: "masak", usageId: "Lebih tebal dari tanzaku seperti balok kayu" },
  { id: "rv18", ja: "千切り", reading: "せんぎり", romaji: "sengiri", meaningId: "Irisan sangat halus memanjang (julienne)", category: "masak", usageId: "Untuk kubis pendamping tonkatsu atau wortel" },
  { id: "rv19", ja: "みじん切り", reading: "みじんぎり", romaji: "mijingiri", meaningId: "Cincang sangat halus", category: "masak", usageId: "Untuk bawang bombai saus atau bawang putih" },
  { id: "rv20", ja: "さいの目切り", reading: "さいのめぎり", romaji: "sainomegiri", meaningId: "Potongan dadu (~1–1,5 cm)", category: "masak", usageId: "Lebih besar dari あられ切り (~5 mm)" },
  { id: "rv21", ja: "ささがき", reading: "ささがき", romaji: "sasagaki", meaningId: "Serut miring tipis seperti daun bambu", category: "masak", usageId: "Teknik khas untuk memotong gobo" },
  { id: "rv22", ja: "かつらむき", reading: "かつらむき", romaji: "katsuramuki", meaningId: "Kupas melingkar tipis menjadi lembaran panjang", category: "masak", usageId: "Biasanya untuk lobak (だいこん) hiasan sashimi" },

  // Higiene & K3 (9)
  { id: "rv23", ja: "衛生管理", reading: "えいせいかんり", romaji: "eisei kanri", meaningId: "Pengelolaan higiene / kebersihan pangan", category: "higiene", usageId: "Salah satu dari 3 pilar utama ujian SSW Restoran" },
  { id: "rv24", ja: "食中毒", reading: "しょくちゅうどく", romaji: "shokuchuudoku", meaningId: "Keracunan makanan", category: "higiene", usageId: "Dicegah dengan 3 prinsip: つけない・増やさない・やっつける" },
  { id: "rv25", ja: "中心部", reading: "ちゅうしんぶ", romaji: "chuushinbu", meaningId: "Bagian inti / tengah makanan", category: "higiene", usageId: "Suhu inti harus ≥ 75°C ≥ 1 menit (Norovirus 85–90°C ≥ 90 dtk)" },
  { id: "rv26", ja: "交差汚染", reading: "こうさおせん", romaji: "kousa osen", meaningId: "Kontaminasi silang", category: "higiene", usageId: "Dicegah dengan memisahkan talenan bahan mentah & siap saji" },
  { id: "rv27", ja: "次亜塩素酸ナトリウム", reading: "じあえんそさんなとりうむ", romaji: "jiaensosan natoriumu", meaningId: "Natrium hipoklorit (disinfektan klorin)", category: "higiene", usageId: "Efektif membunuh Norovirus di dapur/toilet" },
  { id: "rv28", ja: "消費期限", reading: "しょうひきげん", romaji: "shouhi kigen", meaningId: "Batas aman konsumsi (makanan cepat rusak)", category: "higiene", usageId: "Jangan disajikan jika sudah melewati batas ini" },
  { id: "rv29", ja: "賞味期限", reading: "しょうみきげん", romaji: "shoumi kigen", meaningId: "Batas rasa terbaik (best before)", category: "higiene", usageId: "Untuk bahan tahan lama seperti bumbu & kalengan" },
  { id: "rv30", ja: "油火災", reading: "あぶらかさい", romaji: "abura kasai", meaningId: "Kebakaran minyak goreng", category: "higiene", usageId: "Dilarang menyiram air; tutup rapat wajan atau pakai APAR" },
  { id: "rv31", ja: "消火器", reading: "しょうかき", romaji: "shoukaki", meaningId: "Alat Pemadam Api Ringan (APAR)", category: "higiene", usageId: "Wajib tahu lokasi dan cara pakainya di dapur" },

  // Pelayanan / Sekkyaku (9)
  { id: "rv32", ja: "接客全般", reading: "せっきゃくぜんぱん", romaji: "sekkyaku zenpan", meaningId: "Pelayanan pelanggan secara umum", category: "pelayanan", usageId: "Pilar ke-3 ujian resmi OTAFF Restoran" },
  { id: "rv33", ja: "お辞儀", reading: "おじぎ", romaji: "ojigi", meaningId: "Membungkuk memberi hormat (15°/30°/45°)", category: "pelayanan", usageId: "会釈 15° · 敬礼 30° · 最敬礼 45°" },
  { id: "rv34", ja: "配膳", reading: "はいぜん", romaji: "haizen", meaningId: "Menata dan menghidangkan makanan ke meja", category: "pelayanan", usageId: "Washoku: nasi kiri, sup miso kanan, sumpit di depan" },
  { id: "rv35", ja: "復唱", reading: "ふくしょう", romaji: "fukushou", meaningId: "Mengulangi pesanan pelanggan untuk konfirmasi", category: "pelayanan", usageId: "Mencegah salah pesanan atau salah jumlah" },
  { id: "rv36", ja: "食物アレルギー", reading: "しょくもつあれるぎー", romaji: "shokumotsu arerugii", meaningId: "Alergi makanan (8 bahan wajib label)", category: "pelayanan", usageId: "Selalu konfirmasi ke dapur/manual, jangan menebak" },
  { id: "rv37", ja: "クレーム対応", reading: "くれーむたいおう", romaji: "kureemu taiou", meaningId: "Penanganan keluhan / komplain pelanggan", category: "pelayanan", usageId: "Minta maaf dulu, dengarkan, lalu lapor manajer" },
  { id: "rv38", ja: "会計", reading: "かいけい", romaji: "kaikei", meaningId: "Pembayaran di kasir", category: "pelayanan", usageId: "Sebutkan nominal uang diterima & serahkan kembalian dengan dua tangan" },
  { id: "rv39", ja: "責任者", reading: "せきにんしゃ", romaji: "sekininsha", meaningId: "Penanggung jawab / manajer shift", category: "pelayanan", usageId: "Pihak yang wajib segera dihubungi saat ada komplain/insiden" },
  { id: "rv40", ja: "身だしなみ", reading: "みだしなみ", romaji: "midashinami", meaningId: "Kerapian penampilan kerja (seragam, rambut, kuku)", category: "pelayanan", usageId: "Kuku pendek tanpa cat kuku, rambut rapi, seragam bersih" },
];

export const RESTAURANT_CBT_QUESTIONS: RestaurantQuestion[] = [...RESTAURANT_BANK_ALL, ...applied.questions];
