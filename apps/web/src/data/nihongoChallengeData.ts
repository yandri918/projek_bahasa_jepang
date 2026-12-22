export interface NihongoChallengeCompound {
  word: string;
  reading: string;
  meaningId: string;
}

export interface NihongoChallengeQuiz {
  promptJa: string;
  promptId: string;
  options: string[];
  correctAnswer: string;
  explanationId: string;
}

export interface NihongoChallengeLesson {
  id: string;
  part: "N5" | "N4";
  lessonNumber: number;
  titleJa: string;
  titleReading: string;
  titleId: string;
  kanji: string[];
  themeSummaryId: string;
  jftTip: string;
  compounds: NihongoChallengeCompound[];
  quiz: NihongoChallengeQuiz;
}

export const NIHONGO_CHALLENGE_DRIVE_URL =
  "https://drive.google.com/file/d/1xWWCqEfgqNpGTZrsyAlw5iRxc1_KnONh/view";

/**
 * Complete 31-lesson syllabus (310 Kanji) mapped to
 * "Nihongo Challenge Kanji N4–N5" (Part 1: N5 11 Lessons / 110 Kanji, Part 2: N4 20 Lessons / 200 Kanji)
 * with original Indonesian explanations, JFT-Basic tips, high-frequency compounds, and mini-quizzes.
 */
export const NIHONGO_CHALLENGE_LESSONS: NihongoChallengeLesson[] = [
  // ===================== PART 1: N5 (11 BAB · 110 KANJI) =====================
  {
    id: "nc-n5-01",
    part: "N5",
    lessonNumber: 1,
    titleJa: "絵からできた漢字 1",
    titleReading: "えからできたかんじ 1",
    titleId: "Kanji Piktograf 1 (Alam & Hari)",
    kanji: ["山", "川", "田", "日", "月", "火", "水", "木", "金", "土"],
    themeSummaryId:
      "10 kanji dasar yang berasal dari gambar alam dan menjadi inti penamaan hari dalam seminggu (月〜日).",
    jftTip:
      "Wajib kuasai pembacaan 7 hari (月曜日〜日曜日) dan tanggal — hampir selalu keluar di Choukai & Dokkai JFT-Basic.",
    compounds: [
      { word: "火山", reading: "かざん", meaningId: "gunung berapi" },
      { word: "水曜日", reading: "すいようび", meaningId: "hari Rabu" },
      { word: "土曜日", reading: "どようび", meaningId: "hari Sabtu" },
    ],
    quiz: {
      promptJa: "ゴミは【木曜日】に出してください。",
      promptId: "Apa bacaan dan arti【木曜日】?",
      options: ["もくようび (Hari Kamis)", "かようび (Hari Selasa)", "きんようび (Hari Jumat)", "どようび (Hari Sabtu)"],
      correctAnswer: "もくようび (Hari Kamis)",
      explanationId: "木 (pohon/kayu) + 曜日 = 木曜日 (もくようび) yang berarti hari Kamis.",
    },
  },
  {
    id: "nc-n5-02",
    part: "N5",
    lessonNumber: 2,
    titleJa: "数字",
    titleReading: "すうじ",
    titleId: "Angka Dasar (1–10)",
    kanji: ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十"],
    themeSummaryId:
      "Angka 1 sampai 10 yang dipakai untuk tanggal, jumlah benda (〜つ), orang (一人・二人), dan jam.",
    jftTip:
      "Hati-hati perubahan bunyi khusus seperti 一日 (ついたち/いちにち), 二十日 (はつか), dan 四時 (よじ).",
    compounds: [
      { word: "一人", reading: "ひとり", meaningId: "satu orang / sendirian" },
      { word: "三日", reading: "みっか", meaningId: "tanggal 3 / 3 hari" },
      { word: "八百屋", reading: "やおや", meaningId: "toko sayur & buah" },
    ],
    quiz: {
      promptJa: "来月の【七日】に会議があります。",
      promptId: "Bagaimana cara membaca【七日】?",
      options: ["なのか", "しちにち", "むいか", "ようか"],
      correctAnswer: "なのか",
      explanationId: "Tanggal 7 / 7 hari dibaca なのか (bukan しちにち).",
    },
  },
  {
    id: "nc-n5-03",
    part: "N5",
    lessonNumber: 3,
    titleJa: "数字と記号",
    titleReading: "すうじときごう",
    titleId: "Angka Besar, Harga & Posisi",
    kanji: ["百", "千", "万", "円", "年", "上", "下", "中", "半", "分"],
    themeSummaryId:
      "Kanji harga (円・百・千・万), waktu (年・半・分), serta posisi dasar (上・下・中).",
    jftTip:
      "Di JFT-Basic sering muncul jebakan bunyi: 三百 (さんびゃく), 六百 (ろっぴゃく), 三千 (さんぜん), 一分 (いっぷん).",
    compounds: [
      { word: "三千円", reading: "さんぜんえん", meaningId: "3.000 yen" },
      { word: "半分", reading: "はんぶん", meaningId: "setengah / separuh" },
      { word: "地下鉄", reading: "ちかてつ", meaningId: "kereta bawah tanah" },
    ],
    quiz: {
      promptJa: "このお弁当は【五百円】です。",
      promptId: "Berapa harga yang tertulis pada【五百円】?",
      options: ["500 yen (ごひゃくえん)", "5.000 yen (ごせんえん)", "50 yen (ごじゅうえん)", "50.000 yen (ごまんえん)"],
      correctAnswer: "500 yen (ごひゃくえん)",
      explanationId: "五 (5) + 百 (100) + 円 (yen) = ごひゃくえん (500 yen).",
    },
  },
  {
    id: "nc-n5-04",
    part: "N5",
    lessonNumber: 4,
    titleJa: "絵からできた漢字 2",
    titleReading: "えからできたかんじ 2",
    titleId: "Kanji Piktograf 2 (Manusia & Tubuh)",
    kanji: ["人", "子", "女", "男", "目", "口", "耳", "手", "足", "力"],
    themeSummaryId:
      "Kanji orang dan bagian tubuh dasar yang sering muncul pada papan fasilitas umum dan kesehatan.",
    jftTip:
      "Perhatikan gabungan praktis: 入口 (いりぐち), 出口 (でぐち), 手紙 (てがみ), 上手 (じょうず), 下手 (へた).",
    compounds: [
      { word: "入口", reading: "いりぐち", meaningId: "pintu masuk" },
      { word: "手紙", reading: "てがみ", meaningId: "surat" },
      { word: "男女", reading: "だんじょ", meaningId: "pria dan wanita" },
    ],
    quiz: {
      promptJa: "駅【南口】で待っています。",
      promptId: "Apa arti akhiran【〜口】pada papan stasiun?",
      options: ["Pintu keluar / gerbang", "Loket tiket", "Peron kereta", "Ruang tunggu"],
      correctAnswer: "Pintu keluar / gerbang",
      explanationId: "口 (ぐち) pada nama stasiun berarti pintu keluar/masuk (contoh: 東口, 南口).",
    },
  },
  {
    id: "nc-n5-05",
    part: "N5",
    lessonNumber: 5,
    titleJa: "絵からできた漢字 3",
    titleReading: "えからできたかんじ 3",
    titleId: "Kanji Piktograf 3 (Keluarga & Sekolah)",
    kanji: ["父", "母", "先", "生", "学", "校", "友", "本", "毎", "何"],
    themeSummaryId:
      "Kanji inti seputar keluarga, sekolah, dan frekuensi harian (毎日・毎週・毎年).",
    jftTip:
      "Bedakan bacaan 生 pada 先生 (せんせい), 学生 (がくせい), 誕生日 (たんじょうび), dan 生活 (せいかつ).",
    compounds: [
      { word: "毎日", reading: "まいにち", meaningId: "setiap hari" },
      { word: "小学校", reading: "しょうがっこう", meaningId: "sekolah dasar (SD)" },
      { word: "友達", reading: "ともだち", meaningId: "teman" },
    ],
    quiz: {
      promptJa: "【毎週】日曜日に日本語を勉強します。",
      promptId: "Apa arti【毎週】?",
      options: ["Setiap minggu (まいしゅう)", "Minggu lalu (せんしゅう)", "Minggu depan (らいしゅう)", "Minggu ini (こんしゅう)"],
      correctAnswer: "Setiap minggu (まいしゅう)",
      explanationId: "毎 (setiap) + 週 (minggu) = まいしゅう (setiap minggu).",
    },
  },
  {
    id: "nc-n5-06",
    part: "N5",
    lessonNumber: 6,
    titleJa: "方角",
    titleReading: "ほうがく",
    titleId: "Arah Mata Angin & Letak",
    kanji: ["前", "後", "外", "左", "右", "東", "西", "南", "北", "名"],
    themeSummaryId:
      "Kanji arah dan posisi yang wajib dikuasai untuk membaca peta, petunjuk jalan, dan formulir nama.",
    jftTip:
      "Sangat sering diujikan di Choukai petunjuk arah: 右に曲がる (belok kanan), 左側 (sisi kiri), 名前 (nama).",
    compounds: [
      { word: "名前", reading: "なまえ", meaningId: "nama" },
      { word: "右側", reading: "みぎがわ", meaningId: "sisi kanan" },
      { word: "外国人", reading: "がいこくじん", meaningId: "orang asing" },
    ],
    quiz: {
      promptJa: "次の角を【左】に曲がってください。",
      promptId: "Ke arah mana Anda harus berbelok?",
      options: ["Kiri (ひだり)", "Kanan (みぎ)", "Lurus ke depan (まえ)", "Kembali ke belakang (うしろ)"],
      correctAnswer: "Kiri (ひだり)",
      explanationId: "左 dibaca ひだり (kiri), sedangkan 右 dibaca みぎ (kanan).",
    },
  },
  {
    id: "nc-n5-07",
    part: "N5",
    lessonNumber: 7,
    titleJa: "絵からできた漢字 4",
    titleReading: "えからできたかんじ 4",
    titleId: "Kanji Piktograf 4 (Hewan, Cuaca & Kendaraan)",
    kanji: ["牛", "馬", "魚", "貝", "雨", "天", "気", "車", "門", "午"],
    themeSummaryId:
      "Kanji makanan laut/daging, cuaca, kendaraan, serta AM/PM (午前・午後).",
    jftTip:
      "Di JFT-Basic sering keluar 午前 (AM) vs 午後 (PM), 天気予報 (prakiraan cuaca), dan 牛乳 (susu sapi).",
    compounds: [
      { word: "午前", reading: "ごぜん", meaningId: "pagi / AM (00:00–12:00)" },
      { word: "天気", reading: "てんき", meaningId: "cuaca" },
      { word: "牛乳", reading: "ぎゅうにゅう", meaningId: "susu sapi" },
    ],
    quiz: {
      promptJa: "病院の受付は【午前】9時からです。",
      promptId: "Pukul berapa pendaftaran rumah sakit dibuka?",
      options: ["09:00 pagi (AM)", "09:00 malam (PM)", "12:00 siang", "19:00 sore"],
      correctAnswer: "09:00 pagi (AM)",
      explanationId: "午前 (ごぜん) berarti sebelum tengah hari (AM), sedangkan 午後 (ごご) adalah PM.",
    },
  },
  {
    id: "nc-n5-08",
    part: "N5",
    lessonNumber: 8,
    titleJa: "形容詞",
    titleReading: "けいようし",
    titleId: "Kata Sifat Dasar (Berpasangan)",
    kanji: ["大", "小", "高", "安", "新", "古", "長", "多", "少", "早"],
    themeSummaryId:
      "5 pasang kata sifat antonim dasar (besar-kecil, mahal-murah, baru-lama, banyak-sedikit, panjang-cepat).",
    jftTip:
      "Perhatikan 安い (murah) juga membentuk kata 安心 (lega/tenang) dan 安全 (aman) yang sangat sering muncul di pabrik/SSW.",
    compounds: [
      { word: "安全", reading: "あんぜん", meaningId: "keselamatan / aman" },
      { word: "新聞", reading: "しんぶん", meaningId: "koran / surat kabar" },
      { word: "高校", reading: "こうこう", meaningId: "SMA" },
    ],
    quiz: {
      promptJa: "この店は野菜がとても【安い】です。",
      promptId: "Apa arti【安い】pada kalimat tersebut?",
      options: ["Murah (やすい)", "Mahal (たかい)", "Segar (しんせん)", "Baru (あたらしい)"],
      correctAnswer: "Murah (やすい)",
      explanationId: "安い (やすい) artinya murah, lawan katanya adalah 高い (たかい / mahal).",
    },
  },
  {
    id: "nc-n5-09",
    part: "N5",
    lessonNumber: 9,
    titleJa: "動詞",
    titleReading: "どうし",
    titleId: "Kata Kerja Harian Inti",
    kanji: ["行", "来", "食", "見", "入", "出", "立", "書", "言", "飲"],
    themeSummaryId:
      "10 kata kerja aksi paling sering dipakai dalam percakapan, rambu larangan, dan instruksi.",
    jftTip:
      "Perhatikan papan larangan di Jepang: 立入禁止 (たちいりきんし = Dilarang Masuk), 飲食禁止 (Dilarang Makan & Minum).",
    compounds: [
      { word: "立入禁止", reading: "たちいりきんし", meaningId: "dilarang masuk" },
      { word: "飲み物", reading: "のみもの", meaningId: "minuman" },
      { word: "食べ物", reading: "たべもの", meaningId: "makanan" },
    ],
    quiz: {
      promptJa: "図書館の中で【飲食】しないでください。",
      promptId: "Apa yang dilarang di dalam perpustakaan?",
      options: ["Makan dan minum", "Berbicara keras", "Memotret buku", "Berlari"],
      correctAnswer: "Makan dan minum",
      explanationId: "飲 (minum) + 食 (makan) = 飲食 (いんしょく), makan dan minum.",
    },
  },
  {
    id: "nc-n5-10",
    part: "N5",
    lessonNumber: 10,
    titleJa: "組み合わせ漢字 1",
    titleReading: "くみあわせかんじ 1",
    titleId: "Kanji Gabungan 1 (Komunikasi & Waktu)",
    kanji: ["話", "読", "語", "間", "聞", "買", "休", "時", "週", "道"],
    themeSummaryId:
      "Kanji gabungan radikal (seperti 言 untuk bahasa/bicara dan 門 untuk waktu/mendengar).",
    jftTip:
      "Sering keluar di jadwal toko/kantor: 営業時間 (jam buka), 休み (libur), 休憩時間 (jam istirahat).",
    compounds: [
      { word: "時間", reading: "じかん", meaningId: "waktu / jam" },
      { word: "買い物", reading: "かいもの", meaningId: "berbelanja" },
      { word: "電話", reading: "でんわ", meaningId: "telepon" },
    ],
    quiz: {
      promptJa: "明日は店が【休み】です。",
      promptId: "Apa kondisi toko besok?",
      options: ["Tutup / libur (やすみ)", "Buka setengah hari", "Sedang diskon", "Pindah lokasi"],
      correctAnswer: "Tutup / libur (やすみ)",
      explanationId: "休み (やすみ) berarti libur / tutup untuk toko atau kantor.",
    },
  },
  {
    id: "nc-n5-11",
    part: "N5",
    lessonNumber: 11,
    titleJa: "組み合わせ漢字 2",
    titleReading: "くみあわせかんじ 2",
    titleId: "Kanji Gabungan 2 (Kota & Transportasi)",
    kanji: ["今", "会", "社", "店", "駅", "花", "国", "白", "空", "電"],
    themeSummaryId:
      "Kanji tempat umum, kantor, stasiun, dan kata majemuk teknologi (電車・電話・電気・空港).",
    jftTip:
      "Perhatikan 空港 (くうこう = bandara), 会社 (かいしゃ = perusahaan), dan 今月/今週/今年.",
    compounds: [
      { word: "会社", reading: "かいしゃ", meaningId: "perusahaan" },
      { word: "電車", reading: "でんしゃ", meaningId: "kereta listrik" },
      { word: "空港", reading: "くうこう", meaningId: "bandara" },
    ],
    quiz: {
      promptJa: "【駅前】に新しいコンビニができました。",
      promptId: "Di mana minimarket baru itu dibuka?",
      options: ["Di depan stasiun (えきまえ)", "Di dalam kantor", "Di bandara", "Di taman bunga"],
      correctAnswer: "Di depan stasiun (えきまえ)",
      explanationId: "駅 (stasiun) + 前 (depan) = 駅前 (えきまえ / depan stasiun).",
    },
  },

  // ===================== PART 2: N4 (20 BAB · 200 KANJI) =====================
  {
    id: "nc-n4-01",
    part: "N4",
    lessonNumber: 1,
    titleJa: "住所",
    titleReading: "じゅうしょ",
    titleId: "Alamat & Pembagian Wilayah Jepang",
    kanji: ["住", "所", "京", "都", "府", "県", "市", "区", "町", "村"],
    themeSummaryId:
      "10 kanji wajib untuk menulis alamat di Jepang (1都1道2府43県: 市・区・町・村) serta formulir administrasi.",
    jftTip:
      "Wajib hafal 住所 (じゅうしょ = alamat) dan 市役所 (しやくしょ = balai kota) — sangat sering muncul di Dokkai JFT-Basic & kehidupan SSW!",
    compounds: [
      { word: "住所", reading: "じゅうしょ", meaningId: "alamat tempat tinggal" },
      { word: "市役所", reading: "しやくしょ", meaningId: "kantor balai kota" },
      { word: "都道府県", reading: "とどうふけん", meaningId: "prefektur di Jepang" },
    ],
    quiz: {
      promptJa: "この紙に名前と【住所】を書いてください。",
      promptId: "Informasi apa yang diminta pada kata【住所】?",
      options: ["Alamat (じゅうしょ)", "Nomor telepon", "Tanggal lahir", "Tempat kerja"],
      correctAnswer: "Alamat (じゅうしょ)",
      explanationId: "住 (tinggal) + 所 (tempat) = 住所 (じゅうしょ / alamat).",
    },
  },
  {
    id: "nc-n4-02",
    part: "N4",
    lessonNumber: 2,
    titleJa: "形容詞 1",
    titleReading: "けいようし 1",
    titleId: "Kata Sifat 1 (Terang–Gelap, Jauh–Dekat, Berat–Ringan)",
    kanji: ["明", "暗", "遠", "近", "強", "弱", "重", "軽", "太", "細"],
    themeSummaryId:
      "5 pasang kata sifat N4 penting untuk menggambarkan jarak, kekuatan, berat paket, dan ukuran.",
    jftTip:
      "Perhatikan bacaan khusus: 明日 (あした/あす), 最近 (さいきん = akhir-akhir ini), 勉強 (べんきょう = belajar).",
    compounds: [
      { word: "最近", reading: "さいきん", meaningId: "akhir-akhir ini" },
      { word: "重い", reading: "おもい", meaningId: "berat" },
      { word: "強い風", reading: "つよいかぜ", meaningId: "angin kencang" },
    ],
    quiz: {
      promptJa: "荷物が【重い】ので、手伝ってください。",
      promptId: "Mengapa pembicara meminta bantuan?",
      options: ["Karena barangnya berat (おもい)", "Karena barangnya tipis", "Karena tempatnya jauh", "Karena ruangannya gelap"],
      correctAnswer: "Karena barangnya berat (おもい)",
      explanationId: "重い (おもい) berarti berat, lawan katanya 軽い (かるい / ringan).",
    },
  },
  {
    id: "nc-n4-03",
    part: "N4",
    lessonNumber: 3,
    titleJa: "形容詞 2",
    titleReading: "けいようし 2",
    titleId: "Kata Sifat 2 (Khusus, Praktis, Ramah, Mendesak)",
    kanji: ["特", "別", "有", "便", "利", "不", "切", "元", "好", "急"],
    themeSummaryId:
      "Kanji pembentuk kata sifat-na inti N4: 特別, 便利, 不便, 親切, 大切, 元気, 有名, dan 急行.",
    jftTip:
      "Sangat sering keluar di rambu/papan: 急行 (kereta ekspres), 切符 (tiket), 郵便局 (kantor pos), 不注意 (kurang hati-hati).",
    compounds: [
      { word: "便利", reading: "べんり", meaningId: "praktis / nyaman" },
      { word: "親切", reading: "しんせつ", meaningId: "ramah / baik hati" },
      { word: "特急", reading: "とっきゅう", meaningId: "kereta ekspres terbatas" },
    ],
    quiz: {
      promptJa: "ここは駅に近くてとても【便利】です。",
      promptId: "Apa arti【便利】?",
      options: ["Praktis / strategis (べんり)", "Tidak praktis (ふべん)", "Terkenal (ゆうめい)", "Mendesak (きゅう)"],
      correctAnswer: "Praktis / strategis (べんり)",
      explanationId: "便利 (べんり) berarti praktis/nyaman; lawannya 不便 (ふべん).",
    },
  },
  {
    id: "nc-n4-04",
    part: "N4",
    lessonNumber: 4,
    titleJa: "形容詞 3",
    titleReading: "けいようし 3",
    titleId: "Kata Sifat 3 (Ukuran, Baik–Buruk & Warna)",
    kanji: ["低", "広", "短", "良", "悪", "正", "変", "赤", "青", "黒"],
    themeSummaryId:
      "Kanji sifat kualitas (良い・悪い・正しい・変な) dan warna utama (赤・青・黒) untuk mendeskripsikan barang.",
    jftTip:
      "Di JFT-Basic sering muncul 正月 (tahun baru), 変更 (へんこう = perubahan jadwal), dan 青信号 (lampu lalu lintas hijau).",
    compounds: [
      { word: "変更", reading: "へんこう", meaningId: "perubahan (jadwal/aturan)" },
      { word: "お正月", reading: "おしょうがつ", meaningId: "Tahun Baru Jepang" },
      { word: "広い部屋", reading: "ひろいへや", meaningId: "kamar yang luas" },
    ],
    quiz: {
      promptJa: "会議の時間が【変更】になりました。",
      promptId: "Apa yang terjadi pada jadwal rapat?",
      options: ["Mengalami perubahan (へんこう)", "Dibatalkan permanen", "Sudah selesai", "Diperpanjang 2 jam"],
      correctAnswer: "Mengalami perubahan (へんこう)",
      explanationId: "変 (ubah) + 更 = 変更 (へんこう), kata kunci super penting di Choukai & Dokkai JFT!",
    },
  },
  {
    id: "nc-n4-05",
    part: "N4",
    lessonNumber: 5,
    titleJa: "趣味",
    titleReading: "しゅみ",
    titleId: "Hobi, Musik, Foto & Perjalanan",
    kanji: ["映", "画", "音", "楽", "歌", "写", "真", "旅", "世", "界"],
    themeSummaryId:
      "Kanji hobi dan rekreasi: 映画 (film), 音楽 (musik), 写真 (foto), 旅行 (wisata), 世界 (dunia).",
    jftTip:
      "Perhatikan 楽しい (たのしい = menyenangkan) vs 楽な (らくな = mudah/nyaman), dan 歌手 (かしゅ = penyanyi).",
    compounds: [
      { word: "映画館", reading: "えいがかん", meaningId: "bioskop" },
      { word: "写真", reading: "しゃしん", meaningId: "foto" },
      { word: "旅行", reading: "りょこう", meaningId: "perjalanan wisata" },
    ],
    quiz: {
      promptJa: "美術館の中で【写真】を撮らないでください。",
      promptId: "Apa yang dilarang di dalam museum seni?",
      options: ["Mengambil foto (しゃしん)", "Mendengarkan musik", "Menonton film", "Bernyanyi"],
      correctAnswer: "Mengambil foto (しゃしん)",
      explanationId: "写真 (しゃしん) artinya foto; 写真を撮る = memotret.",
    },
  },
  {
    id: "nc-n4-06",
    part: "N4",
    lessonNumber: 6,
    titleJa: "仕事",
    titleReading: "しごと",
    titleId: "Pekerjaan, Profesi & Industri",
    kanji: ["仕", "事", "銀", "員", "医", "者", "働", "屋", "産", "業"],
    themeSummaryId:
      "Kanji profesi dan tempat kerja inti bagi peserta JFT-Basic / SSW: 仕事, 銀行, 店員, 医者, 働く, 産業.",
    jftTip:
      "Akhiran 〜員 (pegawai/staf: 会社員, 店員, 駅員) dan 〜屋 (toko: 本屋, 花屋, パン屋) sangat produktif di ujian.",
    compounds: [
      { word: "会社員", reading: "かいしゃいん", meaningId: "karyawan perusahaan" },
      { word: "お土産", reading: "おみやげ", meaningId: "oleh-oleh" },
      { word: "営業時間", reading: "えいぎょうじかん", meaningId: "jam operasional" },
    ],
    quiz: {
      promptJa: "分からないことは【店員】に聞いてください。",
      promptId: "Kepada siapa Anda harus bertanya?",
      options: ["Pegawai toko (てんいん)", "Dokter (いしゃ)", "Petugas bank (ぎんこういん)", "Manajer pabrik"],
      correctAnswer: "Pegawai toko (てんいん)",
      explanationId: "店 (toko) + 員 (staf) = 店員 (てんいん / pegawai toko).",
    },
  },
  {
    id: "nc-n4-07",
    part: "N4",
    lessonNumber: 7,
    titleJa: "自然",
    titleReading: "しぜん",
    titleId: "Alam, Laut, Salju & Topan",
    kanji: ["林", "森", "地", "池", "海", "洋", "雪", "光", "台", "風"],
    themeSummaryId:
      "Kanji bentang alam dan cuaca ekstrem di Jepang seperti 台風 (topan), 地震 (gempa), dan 雪 (salju).",
    jftTip:
      "Wajib kenal kosakata bencana & pengumuman JFT: 台風 (たいふう = topan), 地下 (ちか = bawah tanah), 洋服 (pakaian gaya Barat).",
    compounds: [
      { word: "台風", reading: "たいふう", meaningId: "angin topan" },
      { word: "地図", reading: "ちず", meaningId: "peta" },
      { word: "海外", reading: "かいがい", meaningId: "luar negeri" },
    ],
    quiz: {
      promptJa: "明日、【台風】が近づくので注意してください。",
      promptId: "Bencana cuaca apa yang akan mendekat besok?",
      options: ["Angin topan (たいふう)", "Hujan salju lebat", "Gempa bumi", "Gelombang panas"],
      correctAnswer: "Angin topan (たいふう)",
      explanationId: "台 + 風 = 台風 (たいふう / topan). Sangat sering muncul pada pengumuman kereta/kerja.",
    },
  },
  {
    id: "nc-n4-08",
    part: "N4",
    lessonNumber: 8,
    titleJa: "季節",
    titleReading: "きせつ",
    titleId: "Empat Musim & Suhu Udara",
    kanji: ["季", "節", "春", "夏", "秋", "冬", "暑", "寒", "暖", "涼"],
    themeSummaryId:
      "4 musim Jepang (春夏秋冬) dan 4 kata sifat suhu (panas, dingin, hangat, sejuk).",
    jftTip:
      "Bedakan 暑い (あつい = panas cuaca/udara) dengan 熱い (panas benda/air). Keduanya dibaca あつい!",
    compounds: [
      { word: "季節", reading: "きせつ", meaningId: "musim" },
      { word: "夏休み", reading: "なつやすみ", meaningId: "libur musim panas" },
      { word: "暖かい", reading: "あたたかい", meaningId: "hangat (cuaca)" },
    ],
    quiz: {
      promptJa: "9月になって、夜はずいぶん【涼しく】なりました。",
      promptId: "Bagaimana cuaca malam di bulan September?",
      options: ["Menjadi sejuk (すずしく)", "Menjadi sangat panas", "Menjadi sangat dingin", "Menjadi lembap"],
      correctAnswer: "Menjadi sejuk (すずしく)",
      explanationId: "涼しい (すずしい) artinya sejuk/adem, khas awal musim gugur.",
    },
  },
  {
    id: "nc-n4-09",
    part: "N4",
    lessonNumber: 9,
    titleJa: "体",
    titleReading: "からだ",
    titleId: "Tubuh, Kesehatan & Klinik",
    kanji: ["体", "頭", "顔", "首", "心", "声", "病", "薬", "科", "内"],
    themeSummaryId:
      "Kanji bagian tubuh dan medis: 病院 (rumah sakit), 薬局 (apotek), 内科 (poli penyakit dalam), 安心 (tenang).",
    jftTip:
      "Di JFT-Basic sering ada skenario ke klinik: 頭が痛い (sakit kepala), 薬を飲む (minum obat), 内科 (poli dalam).",
    compounds: [
      { word: "病院", reading: "びょういん", meaningId: "rumah sakit" },
      { word: "薬局", reading: "やっきょく", meaningId: "apotek" },
      { word: "内科", reading: "ないか", meaningId: "poli penyakit dalam" },
    ],
    quiz: {
      promptJa: "食後にこの【薬】を飲んでください。",
      promptId: "Apa yang harus diminum setelah makan?",
      options: ["Obat (くすり)", "Air hangat", "Vitamin khusus", "Susu"],
      correctAnswer: "Obat (くすり)",
      explanationId: "薬 (くすり) berarti obat. Di Jepang, minum obat memakai kata kerja 飲む (のむ).",
    },
  },
  {
    id: "nc-n4-10",
    part: "N4",
    lessonNumber: 10,
    titleJa: "時",
    titleReading: "とき",
    titleId: "Waktu, Bagian Hari & Frekuensi",
    kanji: ["朝", "昼", "夜", "夕", "方", "晩", "計", "曜", "以", "度"],
    themeSummaryId:
      "Bagian hari (朝・昼・夕方・夜・晩), jam (時計), serta batas perbandingan (以上・以下・以内).",
    jftTip:
      "Perhatikan 以上 (いじょう = lebih dari / atau lebih), 以下 (いか = kurang dari), dan 今度 (こんど = lain kali / kali ini).",
    compounds: [
      { word: "昼休み", reading: "ひるやすみ", meaningId: "istirahat siang" },
      { word: "夕方", reading: "ゆうがた", meaningId: "sore menjelang petang" },
      { word: "以上", reading: "いじょう", meaningId: "di atas / sekian (penutup)" },
    ],
    quiz: {
      promptJa: "3日【以内】にメールで返事をください。",
      promptId: "Kapan batas waktu membalas email?",
      options: ["Dalam waktu 3 hari (いない)", "Setelah 3 hari (いご)", "Lebih dari 3 hari (いじょう)", "Tepat 3 hari lagi"],
      correctAnswer: "Dalam waktu 3 hari (いない)",
      explanationId: "以 + 内 = 以内 (いない / dalam batas waktu tersebut).",
    },
  },
  {
    id: "nc-n4-11",
    part: "N4",
    lessonNumber: 11,
    titleJa: "動詞 1",
    titleReading: "どうし 1",
    titleId: "Kata Kerja 1 (Gerakan, Pinjam–Meminjamkan, Mulai–Selesai)",
    kanji: ["止", "歩", "走", "起", "持", "待", "借", "貸", "始", "終"],
    themeSummaryId:
      "10 kata kerja aksi harian yang sering muncul di instruksi kerja, perpustakaan, dan jadwal acara.",
    jftTip:
      "Jangan tertukar 借りる (かりる = meminjam) vs 貸す (かす = meminjamkan), serta 中止 (ちゅうし = dibatalkan).",
    compounds: [
      { word: "中止", reading: "ちゅうし", meaningId: "dibatalkan (acara)" },
      { word: "持ち物", reading: "もちもの", meaningId: "barang bawaan" },
      { word: "開始", reading: "かいし", meaningId: "dimulai" },
    ],
    quiz: {
      promptJa: "雨の場合は、イベントは【中止】になります。",
      promptId: "Apa yang terjadi jika hujan turun?",
      options: ["Acara dibatalkan (ちゅうし)", "Acara dipindah ke dalam", "Acara dimulai lebih awal", "Acara ditunda 1 jam"],
      correctAnswer: "Acara dibatalkan (ちゅうし)",
      explanationId: "中 + 止 = 中止 (ちゅうし), sangat sering muncul di poster acara JFT-Basic.",
    },
  },
  {
    id: "nc-n4-12",
    part: "N4",
    lessonNumber: 12,
    titleJa: "家族",
    titleReading: "かぞく",
    titleId: "Keluarga & Hubungan Kerabat",
    kanji: ["家", "族", "私", "自", "親", "両", "兄", "弟", "姉", "妹"],
    themeSummaryId:
      "Kanji anggota keluarga inti (両親, 兄弟, 姉妹) serta kata diri sendiri (自分, 自転車).",
    jftTip:
      "Ingat perbedaan sebutan keluarga sendiri (兄・姉・父・母) vs keluarga orang lain (お兄さん・お姉さん).",
    compounds: [
      { word: "家族", reading: "かぞく", meaningId: "keluarga" },
      { word: "両親", reading: "りょうしん", meaningId: "kedua orang tua" },
      { word: "自転車", reading: "じてんしゃ", meaningId: "sepeda" },
    ],
    quiz: {
      promptJa: "毎日【自転車】で会社に通っています。",
      promptId: "Dengan apa pembicara pergi bekerja?",
      options: ["Sepeda (じてんしゃ)", "Mobil (じどうしゃ)", "Kereta listrik", "Jalan kaki"],
      correctAnswer: "Sepeda (じてんしゃ)",
      explanationId: "自 + 転 + 車 = 自転車 (じてんしゃ / sepeda), sedangkan 自動車 adalah mobil.",
    },
  },
  {
    id: "nc-n4-13",
    part: "N4",
    lessonNumber: 13,
    titleJa: "生活",
    titleReading: "せいかつ",
    titleId: "Kehidupan Sehari-hari, Barang & Pakaian",
    kanji: ["活", "回", "主", "色", "形", "品", "民", "服", "犬", "同"],
    themeSummaryId:
      "Kanji kehidupan sosial: 生活 (kehidupan), 商品 (produk), 洋服 (pakaian), 同じ (sama), 回数 (jumlah kali).",
    jftTip:
      "Perhatikan 食品 (しょくひん = bahan makanan), 市民 (しみん = warga kota), dan 今回 (こんかい = kali ini).",
    compounds: [
      { word: "生活", reading: "せいかつ", meaningId: "kehidupan sehari-hari" },
      { word: "食品", reading: "しょくひん", meaningId: "produk makanan" },
      { word: "同じ", reading: "おなじ", meaningId: "sama" },
    ],
    quiz: {
      promptJa: "日本の【生活】にはもう慣れましたか。",
      promptId: "Apa arti【生活】?",
      options: ["Kehidupan sehari-hari (せいかつ)", "Pekerjaan (しごと)", "Cuaca (てんき)", "Pakaian (ようふく)"],
      correctAnswer: "Kehidupan sehari-hari (せいかつ)",
      explanationId: "生 + 活 = 生活 (せいかつ / kehidupan sehari-hari).",
    },
  },
  {
    id: "nc-n4-14",
    part: "N4",
    lessonNumber: 14,
    titleJa: "食べ物",
    titleReading: "たべもの",
    titleId: "Makanan, Bahan Masakan & Rasa",
    kanji: ["米", "料", "理", "肉", "鳥", "野", "菜", "茶", "飯", "味"],
    themeSummaryId:
      "Kanji menu restoran & supermarket: 料理, 野菜, 牛肉, 鳥肉, ご飯, お茶, 味, 料金.",
    jftTip:
      "Kanji 料 juga membentuk 料金 (りょうきん = biaya/tarif) dan 無料 (むりょう = gratis) yang sangat sering muncul di Dokkai!",
    compounds: [
      { word: "野菜", reading: "やさい", meaningId: "sayuran" },
      { word: "料理", reading: "りょうり", meaningId: "masakan" },
      { word: "料金", reading: "りょうきん", meaningId: "biaya / tarif" },
    ],
    quiz: {
      promptJa: "入場【料金】は大人500円です。",
      promptId: "Apa arti【料金】pada tiket tersebut?",
      options: ["Biaya / tarif masuk (りょうきん)", "Menu makanan", "Jam buka", "Diskon"],
      correctAnswer: "Biaya / tarif masuk (りょうきん)",
      explanationId: "料 + 金 = 料金 (りょうきん / biaya atau tarif).",
    },
  },
  {
    id: "nc-n4-15",
    part: "N4",
    lessonNumber: 15,
    titleJa: "部首",
    titleReading: "ぶしゅ",
    titleId: "Kanji Berdasarkan Radikal (Orang, Jalan, Air)",
    kanji: ["代", "使", "作", "化", "信", "進", "送", "返", "洗", "注"],
    themeSummaryId:
      "Kanji aksi penting di kantor & kehidupan: 使う (memakai), 作る (membuat), 送る (mengirim), 返す (mengembalikan), 注意 (perhatian).",
    jftTip:
      "Wajib kenali papan 注意 (ちゅうい = Perhatian!), 注文 (ちゅうもん = Pesanan), dan 返信 (へんしん = Balasan pesan).",
    compounds: [
      { word: "注意", reading: "ちゅうい", meaningId: "perhatian / peringatan" },
      { word: "注文", reading: "ちゅうもん", meaningId: "memesan (makanan/barang)" },
      { word: "洗濯", reading: "せんたく", meaningId: "mencuci pakaian" },
    ],
    quiz: {
      promptJa: "床が滑りやすいので【注意】してください。",
      promptId: "Apa maksud papan bertuliskan【注意】?",
      options: ["Harap berhati-hati (ちゅうい)", "Dilarang lewat", "Sedang dibersihkan", "Silakan antre"],
      correctAnswer: "Harap berhati-hati (ちゅうい)",
      explanationId: "注 + 意 = 注意 (ちゅうい / perhatian / harap berhati-hati).",
    },
  },
  {
    id: "nc-n4-16",
    part: "N4",
    lessonNumber: 16,
    titleJa: "場所",
    titleReading: "ばしょ",
    titleId: "Tempat, Gedung & Fasilitas Umum",
    kanji: ["場", "建", "物", "院", "館", "堂", "室", "工", "図", "号"],
    themeSummaryId:
      "Kanji bangunan & fasilitas umum: 場所, 建物, 病院, 図書館, 食堂, 教室, 工場, 会議室.",
    jftTip:
      "Akhiran 〜場 (tempat: 工場, 駐車場, 会場), 〜館 (gedung: 図書館, 美術館), 〜室 (ruang: 会議室, 事務室).",
    compounds: [
      { word: "場所", reading: "ばしょ", meaningId: "lokasi / tempat" },
      { word: "食堂", reading: "しょくどう", meaningId: "kantin / ruang makan" },
      { word: "工場", reading: "こうじょう", meaningId: "pabrik" },
    ],
    quiz: {
      promptJa: "昼ご飯は会社の【食堂】で食べます。",
      promptId: "Di mana pembicara makan siang?",
      options: ["Di kantin perusahaan (しょくどう)", "Di ruang rapat", "Di pabrik", "Di perpustakaan"],
      correctAnswer: "Di kantin perusahaan (しょくどう)",
      explanationId: "食 + 堂 = 食堂 (しょくどう / kantin atau rumah makan).",
    },
  },
  {
    id: "nc-n4-17",
    part: "N4",
    lessonNumber: 17,
    titleJa: "交通",
    titleReading: "こうつう",
    titleId: "Transportasi, Naik–Turun & Keberangkatan",
    kanji: ["交", "通", "動", "乗", "降", "運", "転", "帰", "発", "着"],
    themeSummaryId:
      "Kanji transportasi & perjalanan: 交通, 乗る (naik), 降りる (turun), 運転 (menyetir), 出発 (berangkat), 到着 (tiba).",
    jftTip:
      "Sangat sering muncul pada jadwal kereta/bus JFT: 発 (はつ = berangkat) dan 着 (ちゃく = tiba), serta 乗り換え (transit).",
    compounds: [
      { word: "出発", reading: "しゅっぱつ", meaningId: "keberangkatan" },
      { word: "到着", reading: "とうちゃく", meaningId: "kedatangan / tiba" },
      { word: "運転", reading: "うんてん", meaningId: "mengemudi" },
    ],
    quiz: {
      promptJa: "バスは8時に駅前を【出発】します。",
      promptId: "Apa arti【出発】?",
      options: ["Berangkat (しゅっぱつ)", "Tiba (とうちゃく)", "Berhenti sementara", "Transit / pindah bus"],
      correctAnswer: "Berangkat (しゅっぱつ)",
      explanationId: "出 + 発 = 出発 (しゅっぱつ / berangkat); lawannya 到着 (とうちゃく / tiba).",
    },
  },
  {
    id: "nc-n4-18",
    part: "N4",
    lessonNumber: 18,
    titleJa: "学校 1",
    titleReading: "がっこう 1",
    titleId: "Sekolah, Belajar & Riset 1",
    kanji: ["漢", "字", "文", "教", "勉", "習", "英", "考", "研", "究"],
    themeSummaryId:
      "Kanji kegiatan belajar: 漢字, 作文, 教室, 勉強, 練習 (latihan), 復習 (mengulang), 研究 (riset).",
    jftTip:
      "Kenali perbedaan 練習 (れんしゅう = latihan), 予習 (よしゅう = persiapan sebelum kelas), dan 復習 (ふくしゅう = review).",
    compounds: [
      { word: "練習", reading: "れんしゅう", meaningId: "latihan" },
      { word: "教室", reading: "きょうしつ", meaningId: "ruang kelas" },
      { word: "文化", reading: "ぶんか", meaningId: "budaya" },
    ],
    quiz: {
      promptJa: "毎日少しずつ漢字を【練習】しています。",
      promptId: "Apa arti【練習】?",
      options: ["Berlatih (れんしゅう)", "Mengajar (おしえる)", "Meneliti (けんきゅう)", "Menguji (しけん)"],
      correctAnswer: "Berlatih (れんしゅう)",
      explanationId: "練 + 習 = 練習 (れんしゅう / latihan).",
    },
  },
  {
    id: "nc-n4-19",
    part: "N4",
    lessonNumber: 19,
    titleJa: "学校 2",
    titleReading: "がっこう 2",
    titleId: "Ujian, Pertanyaan & Dokumen 2",
    kanji: ["問", "題", "試", "験", "質", "合", "答", "用", "紙", "意"],
    themeSummaryId:
      "Kanji ujian & administrasi: 問題 (soal/masalah), 試験 (ujian), 質問 (pertanyaan), 合格 (lulus), 用紙 (formulir), 意味 (arti).",
    jftTip:
      "Sangat berguna saat mengisi dokumen di Jepang: 申込用紙 (formulir pendaftaran), 都合 (tsugou = kecocokan jadwal), 意見 (pendapat).",
    compounds: [
      { word: "試験", reading: "しけん", meaningId: "ujian" },
      { word: "質問", reading: "しつもん", meaningId: "pertanyaan" },
      { word: "合格", reading: "ごうかく", meaningId: "lulus ujian" },
    ],
    quiz: {
      promptJa: "分からないことがあれば、いつでも【質問】してください。",
      promptId: "Apa yang dipersilakan untuk dilakukan jika ada yang tidak dimengerti?",
      options: ["Bertanya (しつもん)", "Mengisi formulir", "Menjawab soal", "Mengulang ujian"],
      correctAnswer: "Bertanya (しつもん)",
      explanationId: "質 + 問 = 質問 (しつもん / pertanyaan).",
    },
  },
  {
    id: "nc-n4-20",
    part: "N4",
    lessonNumber: 20,
    titleJa: "動詞 2",
    titleReading: "どうし 2",
    titleId: "Kata Kerja 2 (Buka–Tutup, Kumpul, Jelaskan, Pikir)",
    kanji: ["引", "開", "閉", "去", "死", "集", "知", "売", "説", "思"],
    themeSummaryId:
      "10 kata kerja penting terakhir di level N4: 引く (tarik), 開ける/閉める (buka/tutup), 集まる (berkumpul), 説明する (menjelaskan).",
    jftTip:
      "Perhatikan papan pintu: 引く (ひく = TARIK) vs 押す (おす = DORONG), serta お知らせ (pengumuman) dan 説明会 (sesi penjelasan).",
    compounds: [
      { word: "説明", reading: "せつめい", meaningId: "penjelasan" },
      { word: "お知らせ", reading: "おしらせ", meaningId: "pengumuman / pemberitahuan" },
      { word: "引っ越し", reading: "ひっこし", meaningId: "pindah rumah" },
    ],
    quiz: {
      promptJa: "ドアに【引く】と書いてあります。",
      promptId: "Bagaimana cara membuka pintu tersebut?",
      options: ["Ditarik (ひく)", "Didorong (おす)", "Digeser ke samping", "Otomatis terbuka"],
      correctAnswer: "Ditarik (ひく)",
      explanationId: "引く (ひく) berarti menarik, sedangkan 押す (おす) berarti mendorong.",
    },
  },
];
