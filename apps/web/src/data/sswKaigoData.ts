export type SswSectorId = "kaigo" | "agriculture" | "livestock" | "food" | "restaurant" | "hotel";

export interface SswSectorOverview {
  id: SswSectorId;
  nameId: string;
  nameJa: string;
  reading: string;
  status: "active" | "coming_soon";
  badge: string;
  examSummary: string;
  passingScore: string;
}

export interface KaigoSubChapter {
  id: string;
  code: string;
  titleId: string;
  titleJa: string;
  reading: string;
  summaryId: string;
  keyPoints: Array<{
    termJa: string;
    reading: string;
    termId: string;
    explanationId: string;
  }>;
  examTipId: string;
}

export interface KaigoVocabItem {
  id: string;
  kanji: string;
  reading: string;
  romaji: string;
  meaningId: string;
  category: "konsep" | "etika" | "keselamatan" | "profesi";
  exampleJa: string;
  exampleId: string;
}

export interface KaigoDialogue {
  id: string;
  situationId: string;
  situationJa: string;
  tipId: string;
  lines: Array<{
    speaker: "Kaigo" | "Riyousha" | "Senior";
    ja: string;
    reading: string;
    id: string;
  }>;
}

export interface KaigoQuestion {
  id: string;
  part: "skill" | "japanese";
  subChapterCode: string;
  questionJa: string;
  questionId: string;
  options: Array<{ key: "A" | "B" | "C" | "D"; textJa: string; textId: string }>;
  correctKey: "A" | "B" | "C" | "D";
  explanationId: string;
}

export const SSW_SECTORS: SswSectorOverview[] = [
  {
    id: "kaigo",
    nameId: "Kaigo (Perawatan Lansia)",
    nameJa: "介護",
    reading: "かいご",
    status: "active",
    badge: "33 Paket · 800 Soal CBT",
    examSummary: "Ujian Keterampilan (45 soal · 60 mnt) + Ujian Bahasa Jepang Kaigo (15 soal · 30 mnt)",
    passingScore: "Minimal 60% di masing-masing ujian",
  },
  {
    id: "food",
    nameId: "Pengolahan Makanan & Minuman",
    nameJa: "飲食料品製造業",
    reading: "いんしょくりょうひんせいぞうぎょう",
    status: "active",
    badge: "24 Paket · 600 Soal OTAFF",
    examSummary: "HACCP, higiene pabrik, 5S, alergen, Food Defense, K3 mesin & hitung resep",
    passingScore: "Minimal 65% (OTAFF)",
  },
  {
    id: "restaurant",
    nameId: "Restoran / Food Service",
    nameJa: "外食業",
    reading: "がいしょくぎょう",
    status: "active",
    badge: "24 Paket · 600 Soal OTAFF",
    examSummary: "Higiene makanan, persiapan masakan & 16 teknik potong, serta pelayanan pelanggan (Sekkyaku)",
    passingScore: "Minimal 65% (OTAFF)",
  },
  {
    id: "agriculture",
    nameId: "Pertanian Tanaman (Crop)",
    nameJa: "耕種農業",
    reading: "こうしゅのうぎょう",
    status: "active",
    badge: "TG1 · 600 Soal ASAT + TG2 · 500",
    examSummary: "Budidaya tanaman (Crop Farming), tanah & pupuk, padi/mesin/K3, & 100 Kanji pertanian",
    passingScore: "Standar ASAT (≥ 60%)",
  },
  {
    id: "livestock",
    nameId: "Peternakan (Livestock)",
    nameJa: "畜産農業",
    reading: "ちくさんのうぎょう",
    status: "active",
    badge: "TG1 · 500 Soal ASAT + TG2 · 500",
    examSummary: "Sapi perah & pedaging, peternakan babi, ayam petelur & broiler, biosekuriti & flu burung",
    passingScore: "Standar ASAT (≥ 60%)",
  },
  {
    id: "hotel",
    nameId: "Perhotelan / Akomodasi",
    nameJa: "宿泊",
    reading: "しゅくはく",
    status: "active",
    badge: "20 Paket · 500 Soal CBT",
    examSummary: "Front office, perencanaan & humas, hospitality/keigo, restoran hotel, & keselamatan CAIPT",
    passingScore: "Minimal 65% (CAIPT)",
  },
];

export const KAIGO_CHAPTER_1_SUBCHAPTERS: KaigoSubChapter[] = [
  {
    id: "kaigo-ch1-1",
    code: "Bab 1.1",
    titleId: "Martabat Manusia & Dukungan Kemandirian",
    titleJa: "人間の尊厳と自立支援",
    reading: "にんげんのそんげんとじりつしえん",
    summaryId:
      "Filosofi inti Kaigo di Jepang bukanlah 'melakukan segalanya untuk lansia', melainkan menghormati martabat pengguna (Riyousha) dan membantu mereka memaksimalkan kemampuan yang masih dimiliki agar hidup mandiri dan bermakna.",
    keyPoints: [
      {
        termJa: "人間の尊厳",
        reading: "にんげんのそんげん",
        termId: "Martabat Manusia",
        explanationId:
          "Setiap lansia memiliki hak asasi, pilihan pribadi, dan nilai diri yang sama meski membutuhkan bantuan fisik atau kognitif.",
      },
      {
        termJa: "自立支援",
        reading: "じりつしえん",
        termId: "Dukungan Kemandirian",
        explanationId:
          "Membantu hanya pada bagian yang tidak mampu dilakukan sendiri; bagian yang masih bisa dilakukan lansia dibiarkan dilakukan sendiri.",
      },
      {
        termJa: "QOL（生活の質）",
        reading: "せいかつのしつ",
        termId: "Kualitas Hidup (Quality of Life)",
        explanationId:
          "Tidak sekadar menjaga lansia tetap hidup secara fisik, tetapi memastikan mereka merasa bahagia, punya hobi, dan hidup sesuai keinginannya.",
      },
      {
        termJa: "ノーマライゼーション",
        reading: "のーまらいぜーしょん",
        termId: "Normalisasi",
        explanationId:
          "Prinsip bahwa lansia atau penyandang disabilitas berhak hidup normal di tengah masyarakat sebagaimana orang lain pada umumnya.",
      },
      {
        termJa: "自己決定",
        reading: "じこけってい",
        termId: "Penentuan Pilihan Sendiri",
        explanationId:
          "Lansia berhak memilih sendiri baju yang dipakai, makanan, atau aktivitas harian. Staf Kaigo memberi informasi dan mendukung keputusannya.",
      },
    ],
    examTipId:
      "Soal SSW sangat sering menjebak dengan pilihan 'staf mengerjakan semuanya agar cepat selesai'. Jawaban yang benar SELALU menghormati pilihan lansia (自己決定) dan mendukung kemampuan sisa (残存機能 / 自立支援).",
  },
  {
    id: "kaigo-ch1-2",
    code: "Bab 1.2",
    titleId: "Etika Profesi, Privasi & Pencegahan Kekerasan",
    titleJa: "職業倫理・プライバシー保護・虐待防止",
    reading: "しょくぎょうりんり・ぷらいばしーほご・ぎゃくたいぼうし",
    summaryId:
      "Pekerja Kaigo wajib menjaga kerahasiaan data pribadi pengguna (bahkan setelah berhenti bekerja), melindungi privasi fisik saat mandi/ganti baju, serta mencegah segala bentuk kekerasan dan pengekangan fisik.",
    keyPoints: [
      {
        termJa: "守秘義務",
        reading: "しゅひぎむ",
        termId: "Kewajiban Menjaga Rahasia",
        explanationId:
          "Dilarang membicarakan nama, penyakit, atau kondisi keluarga lansia di luar tim kerja (termasuk ke teman, keluarga sendiri, atau media sosial). Kewajiban ini tetap berlaku meski sudah resign.",
      },
      {
        termJa: "プライバシーの保護",
        reading: "ぷらいばしーのほご",
        termId: "Perlindungan Privasi",
        explanationId:
          "Selalu ketuk pintu sebelum masuk kamar, tutup tirai/pintu saat membantu ganti baju atau ekskresi, dan jangan membiarkan tubuh lansia terbuka tanpa perlu.",
      },
      {
        termJa: "虐待防止（5類型）",
        reading: "ぎゃくたいぼうし",
        termId: "Pencegahan Kekerasan (5 Jenis)",
        explanationId:
          "5 jenis kekerasan lansia: (1) Fisik/身体的, (2) Psikologis/心理的 (membentak/mengejek), (3) Penelantaran/ネグレクト, (4) Finansial/経済的, (5) Seksual/性的.",
      },
      {
        termJa: "身体拘束の禁止",
        reading: "しんたいこうそくのきんし",
        termId: "Larangan Pengekangan Fisik",
        explanationId:
          "Mengikat ke kursi roda, mengunci kamar dari luar, atau memasang 4 pagar tempat tidur dilarang keras kecuali memenuhi 3 syarat darurat sekaligus: 切迫性 (mendesak), 非代替性 (tak ada alternatif), 一時性 (sementara).",
      },
    ],
    examTipId:
      "Hafalkan 3 syarat pengecualian darurat pengekangan fisik: 切迫性 (Seppakusei), 非代替性 (Hidaitaisei), dan 一時性 (Ichijisei). Juga ingat: memanggil lansia dengan bahasa kasar atau mengabaikan bel panggilan termasuk kekerasan (心理的 / ネグレクト)!",
  },
  {
    id: "kaigo-ch1-3",
    code: "Bab 1.3",
    titleId: "Peran Pekerja Kaigo, Tim Multidisiplin & Catatan",
    titleJa: "介護職の役割と多職種連携・介護記録",
    reading: "かいごしょくのやくわりとたしょくしゅれんけい・かいごきろく",
    summaryId:
      "Perawatan lansia di Jepang dikerjakan secara tim (Team Care). Staf Kaigo tidak boleh melakukan tindakan medis tertentu secara sepihak dan wajib berkomunikasi lewat prinsip Horenso serta catatan objektif.",
    keyPoints: [
      {
        termJa: "多職種連携",
        reading: "たしょくしゅれんけい",
        termId: "Kolaborasi Multidisiplin",
        explanationId:
          "Bekerja sama dengan Dokter (医師), Perawat medis (看護師), Care Manager (介護支援専門員), Terapis fisik PT (理学療法士), Terapis okupasi OT (作業療法士), dan Ahli gizi (管理栄養士).",
      },
      {
        termJa: "報連相（報告・連絡・相談）",
        reading: "ほうれんそう",
        termId: "Lapor, Hubungi, Konsultasi",
        explanationId:
          "Jika terjadi perubahan kondisi lansia (demam, jatuh, tidak nafsu makan), segera lapor ke perawat/atasan dengan fakta yang jelas, jangan mengambil keputusan medis sendiri.",
      },
      {
        termJa: "介護記録（5W1H）",
        reading: "かいごきろく",
        termId: "Catatan Perawatan Objektif",
        explanationId:
          "Catat fakta objektif (kapan, di mana, siapa, apa yang terjadi) segera setelah kejadian, hindari asumsi pribadi. Contoh benar: 'Pukul 12.10 makan 50% nasi', bukan 'Sepertinya sedang sedih'.",
      },
      {
        termJa: "ケアプラン（介護サービス計画）",
        reading: "けあぷらん",
        termId: "Rencana Perawatan (Care Plan)",
        explanationId:
          "Disusun oleh Care Manager (介護支援専門員) berdasarkan kondisi & keinginan lansia. Staf Kaigo melaksanakan perawatan sesuai Care Plan.",
      },
    ],
    examTipId:
      "Di ujian, bedakan tugas profesi: Care Plan dibuat oleh 介護支援専門員 (Care Manager), tindakan medis/suntikan oleh 看護師 (Perawat) atau 医師 (Dokter), latihan jalan dasar oleh PT (理学療法士).",
  },
  {
    id: "kaigo-ch1-4",
    code: "Bab 1.4",
    titleId: "Keselamatan, Pencegahan Infeksi & Body Mechanics",
    titleJa: "安全管理・感染予防・ボディメカニクス",
    reading: "あんぜんかんり・かんせんよぼう・ぼでぃめかにくす",
    summaryId:
      "Menjaga keselamatan lansia (mencegah jatuh, tersedak, infeksi) sekaligus menjaga kesehatan tubuh staf Kaigo sendiri agar tidak mengalami nyeri pinggang (Youtsuu).",
    keyPoints: [
      {
        termJa: "ヒヤリハット",
        reading: "ひやりはっと",
        termId: "Kejadian Nyaris Celaka (Near-Miss)",
        explanationId:
          "Insiden kecil yang hampir menyebabkan kecelakaan (misal lantai licin, lansia hampir terpeleset). WAJIB dicatat & dibagikan ke tim untuk mencegah kecelakaan besar (Hukum Heinrich 1:29:300).",
      },
      {
        termJa: "標準予防策（スタンダードプリコーション）",
        reading: "ひょうじゅんよぼうさく",
        termId: "Kewaspadaan Standar Infeksi",
        explanationId:
          "Menganggap semua darah, cairan tubuh, keringat/sekresi, dan ekskresi berpotensi menularkan infeksi. Wajib cuci tangan 1 perawatan 1 cuci tangan (1ケア1手洗い) & pakai sarung tangan sekali pakai.",
      },
      {
        termJa: "ボディメカニクス",
        reading: "ぼでぃめかにくす",
        termId: "Mekanika Tubuh (Body Mechanics)",
        explanationId:
          "Prinsip mengangkat/memindahkan lansia dengan aman: (1) Lebarkan kuda-kuda kaki (支持基底面を広く), (2) Rendahkan pusat gravitasi dengan menekuk lutut (重心を低く), (3) Dekatkan tubuh ke lansia, (4) Jangan memutar pinggang secara paksa.",
      },
      {
        termJa: "転倒・誤嚥の予防",
        reading: "てんとう・ごえんのよぼう",
        termId: "Pencegahan Jatuh & Tersedak",
        explanationId:
          "Singkirkan kabel/karpet licin untuk mencegah jatuh (転倒); pastikan posisi duduk tegak dan dagu sedikit menunduk saat makan untuk mencegah makanan masuk saluran napas (誤嚥).",
      },
    ],
    examTipId:
      "Prinsip Body Mechanics PASTI keluar di ujian! Ingat kata kuncinya: 支持基底面を広く (perlebar tumpuan kaki), 重心を低く (rendahkan pusat gravitasi), 近づける (dekatkan jarak ke pengguna), 利用者の体を小さくまとめる (kecilkan/rapatkan tubuh pengguna).",
  },
];

export const KAIGO_CHAPTER_1_VOCAB: KaigoVocabItem[] = [
  {
    id: "kv-01",
    kanji: "利用者",
    reading: "りようしゃ",
    romaji: "riyousha",
    meaningId: "Pengguna layanan / Lansia di panti",
    category: "konsep",
    exampleJa: "利用者さんの気持ちを大切にします。",
    exampleId: "Menghargai perasaan pengguna layanan (lansia).",
  },
  {
    id: "kv-02",
    kanji: "自立支援",
    reading: "じりつしえん",
    romaji: "jiritsu shien",
    meaningId: "Dukungan kemandirian",
    category: "konsep",
    exampleJa: "介護の基本は自立支援です。",
    exampleId: "Dasar dari Kaigo adalah dukungan kemandirian.",
  },
  {
    id: "kv-03",
    kanji: "人間の尊厳",
    reading: "にんげんのそんげん",
    romaji: "ningen no songen",
    meaningId: "Martabat manusia",
    category: "konsep",
    exampleJa: "人間の尊厳を守りながら介助します。",
    exampleId: "Membantu perawatan sambil menjaga martabat manusia.",
  },
  {
    id: "kv-04",
    kanji: "残存機能",
    reading: "ざんぞんきのう",
    romaji: "zanzon kinou",
    meaningId: "Kemampuan/fungsi tubuh yang masih tersisa",
    category: "konsep",
    exampleJa: "利用者の残存機能を生かします。",
    exampleId: "Memanfaatkan kemampuan yang masih dimiliki pengguna.",
  },
  {
    id: "kv-05",
    kanji: "自己決定",
    reading: "じこけってい",
    romaji: "jiko kettei",
    meaningId: "Keputusan/pilihan sendiri",
    category: "konsep",
    exampleJa: "着る服は本人の自己決定を尊重します。",
    exampleId: "Menghormati pilihan sendiri pengguna untuk baju yang dipakai.",
  },
  {
    id: "kv-06",
    kanji: "生活の質",
    reading: "せいかつのしつ",
    romaji: "seikatsu no shitsu (QOL)",
    meaningId: "Kualitas hidup (QOL)",
    category: "konsep",
    exampleJa: "利用者の生活の質を高めるケアを目指します。",
    exampleId: "Bertujuan memberikan perawatan yang meningkatkan QOL pengguna.",
  },
  {
    id: "kv-07",
    kanji: "守秘義務",
    reading: "しゅひぎむ",
    romaji: "shuhi gimu",
    meaningId: "Kewajiban menjaga kerahasiaan",
    category: "etika",
    exampleJa: "退職した後も守秘義務があります。",
    exampleId: "Kewajiban menjaga rahasia tetap berlaku setelah berhenti kerja.",
  },
  {
    id: "kv-08",
    kanji: "個人情報",
    reading: "こじんじょうほう",
    romaji: "kojin jouhou",
    meaningId: "Informasi pribadi",
    category: "etika",
    exampleJa: "個人情報をSNSに載せてはいけません。",
    exampleId: "Tidak boleh mengunggah informasi pribadi ke media sosial.",
  },
  {
    id: "kv-09",
    kanji: "虐待",
    reading: "ぎゃくたい",
    romaji: "gyakutai",
    meaningId: "Kekerasan / Penganiayaan",
    category: "etika",
    exampleJa: "暴言を吐くことも心理的虐待になります。",
    exampleId: "Mengucapkan kata kasar juga termasuk kekerasan psikologis.",
  },
  {
    id: "kv-10",
    kanji: "身体拘束",
    reading: "しんたいこうそく",
    romaji: "shintai kousoku",
    meaningId: "Pengekangan fisik",
    category: "etika",
    exampleJa: "身体拘束は原則として禁止されています。",
    exampleId: "Pengekangan fisik pada prinsipnya dilarang.",
  },
  {
    id: "kv-11",
    kanji: "同意",
    reading: "どうい",
    romaji: "doui",
    meaningId: "Persetujuan",
    category: "etika",
    exampleJa: "介助の前に利用者の同意を得ます。",
    exampleId: "Mendapatkan persetujuan pengguna sebelum membantu.",
  },
  {
    id: "kv-12",
    kanji: "介護福祉士",
    reading: "かいごふくしし",
    romaji: "kaigo fukushishi",
    meaningId: "Care Worker bersertifikat nasional Jepang",
    category: "profesi",
    exampleJa: "将来、介護福祉士の資格を取りたいです。",
    exampleId: "Di masa depan saya ingin mengambil lisensi Kaigo Fukushishi.",
  },
  {
    id: "kv-13",
    kanji: "介護支援専門員",
    reading: "かいごしえんせんもんいん",
    romaji: "kaigo shien senmonin",
    meaningId: "Care Manager (penyusun Care Plan)",
    category: "profesi",
    exampleJa: "介護支援専門員がケアプランを作成します。",
    exampleId: "Care Manager menyusun rencana perawatan (Care Plan).",
  },
  {
    id: "kv-14",
    kanji: "看護師",
    reading: "かんごし",
    romaji: "kangoshi",
    meaningId: "Perawat medis",
    category: "profesi",
    exampleJa: "熱が高いので、すぐに看護師に報告しました。",
    exampleId: "Karena demamnya tinggi, saya segera melapor ke perawat medis.",
  },
  {
    id: "kv-15",
    kanji: "理学療法士",
    reading: "りがくりょうほうし",
    romaji: "rigaku ryouhoushi (PT)",
    meaningId: "Fisioterapis (Physical Therapist)",
    category: "profesi",
    exampleJa: "理学療法士と歩行訓練を行います。",
    exampleId: "Melakukan latihan berjalan bersama fisioterapis.",
  },
  {
    id: "kv-16",
    kanji: "多職種連携",
    reading: "たしょくしゅれんけい",
    romaji: "tashokushu renkei",
    meaningId: "Kerja sama tim multidisiplin",
    category: "profesi",
    exampleJa: "多職種連携で安全なケアを提供します。",
    exampleId: "Menyediakan perawatan aman melalui kolaborasi multidisiplin.",
  },
  {
    id: "kv-17",
    kanji: "介護記録",
    reading: "かいごきろく",
    romaji: "kaigo kiroku",
    meaningId: "Catatan perawatan harian",
    category: "profesi",
    exampleJa: "介護記録は客観的な事実を書きます。",
    exampleId: "Catatan perawatan ditulis berdasarkan fakta objektif.",
  },
  {
    id: "kv-18",
    kanji: "ヒヤリハット",
    reading: "ひやりはっと",
    romaji: "hiyari hatto",
    meaningId: "Kejadian nyaris celaka (near-miss)",
    category: "keselamatan",
    exampleJa: "ヒヤリハット報告書を書いて共有します。",
    exampleId: "Menulis laporan nyaris celaka dan membagikannya ke tim.",
  },
  {
    id: "kv-19",
    kanji: "感染予防",
    reading: "かんせんよぼう",
    romaji: "kansen yobou",
    meaningId: "Pencegahan infeksi",
    category: "keselamatan",
    exampleJa: "手洗いとうがいは感染予防の基本です。",
    exampleId: "Cuci tangan dan berkumur adalah dasar pencegahan infeksi.",
  },
  {
    id: "kv-20",
    kanji: "手指衛生",
    reading: "しゅしえいせい",
    romaji: "shushi eisei",
    meaningId: "Kebersihan tangan (cuci tangan / alkohol)",
    category: "keselamatan",
    exampleJa: "処置の前後に手指衛生を行います。",
    exampleId: "Melakukan kebersihan tangan sebelum dan sesudah tindakan.",
  },
  {
    id: "kv-21",
    kanji: "転倒",
    reading: "てんとう",
    romaji: "tentou",
    meaningId: "Terjatuh (saat berjalan/berdiri)",
    category: "keselamatan",
    exampleJa: "廊下の障害物を片付けて転倒を防ぎます。",
    exampleId: "Membereskan penghalang di lorong untuk mencegah jatuh.",
  },
  {
    id: "kv-22",
    kanji: "誤嚥",
    reading: "ごえん",
    romaji: "goen",
    meaningId: "Tersedak (makanan masuk saluran napas)",
    category: "keselamatan",
    exampleJa: "ゆっくり食べることで誤嚥を予防します。",
    exampleId: "Mencegah tersedak dengan makan secara perlahan.",
  },
  {
    id: "kv-23",
    kanji: "支持基底面",
    reading: "しじきていめん",
    romaji: "shiji kiteimen",
    meaningId: "Bidang tumpuan kaki (Body Mechanics)",
    category: "keselamatan",
    exampleJa: "足を広げて支持基底面を広くします。",
    exampleId: "Melebarkan kaki untuk memperluas bidang tumpuan.",
  },
  {
    id: "kv-24",
    kanji: "腰痛予防",
    reading: "ようつうよぼう",
    romaji: "youtsuu yobou",
    meaningId: "Pencegahan sakit pinggang (staf)",
    category: "keselamatan",
    exampleJa: "ボディメカニクスは腰痛予防に効果的です。",
    exampleId: "Body mechanics efektif untuk mencegah nyeri pinggang.",
  },
];

export const KAIGO_CHAPTER_1_DIALOGUES: KaigoDialogue[] = [
  {
    id: "kd-01",
    situationId: "Mengetuk Pintu & Menjaga Privasi Sebelum Masuk Kamar",
    situationJa: "居室に入る前の声かけとプライバシー保護",
    tipId: "Jangan langsung membuka pintu kamar lansia. Selalu ketuk 2–3 kali, sebut nama, dan tunggu jawaban sebelum masuk.",
    lines: [
      {
        speaker: "Kaigo",
        ja: "（コンコン）田中さん、失礼します。入ってもよろしいですか。",
        reading: "たなかさん、しつれいします。はいってもよろしいですか。",
        id: "(Tok tok) Pak/Bu Tanaka, permisi. Bolehkah saya masuk?",
      },
      {
        speaker: "Riyousha",
        ja: "はい、どうぞ。",
        reading: "はい、どうぞ。",
        id: "Ya, silakan.",
      },
      {
        speaker: "Kaigo",
        ja: "おはようございます。今からお着替えのお手伝いをしてもいいですか。",
        reading: "おはようございます。いまからおきがえのおてつだいをしてもいいですか。",
        id: "Selamat pagi. Bolehkah saya membantu ganti baju sekarang?",
      },
      {
        speaker: "Kaigo",
        ja: "カーテンを閉めますね。今日はどちらの服にしますか。",
        reading: "かーてんをしめますね。きょうはどちらのふくにしますか。",
        id: "Saya tutup tirainya ya. Hari ini mau memakai baju yang mana?",
      },
    ],
  },
  {
    id: "kd-02",
    situationId: "Mendukung Kemandirian (Jiritsu Shien) Saat Makan",
    situationJa: "食事の場面での自立支援",
    tipId: "Jangan langsung menyuapi jika lansia masih bisa makan sendiri. Bantu menyiapkan alat/posisi dan dukung dengan sabar.",
    lines: [
      {
        speaker: "Kaigo",
        ja: "佐藤さん、お昼ご飯の時間ですよ。ご自分でスプーンを持てますか。",
        reading: "さとうさん、おひるごはんのじかんですよ。ごじぶんですぷーんをもてますか。",
        id: "Pak/Bu Sato, sudah waktunya makan siang. Apakah bisa memegang sendok sendiri?",
      },
      {
        speaker: "Riyousha",
        ja: "うん、少し時間がかかるけど自分で食べたい。",
        reading: "うん、すこしじかんがかかるけどじぶんでたべたい。",
        id: "Ya, agak lama tapi saya ingin makan sendiri.",
      },
      {
        speaker: "Kaigo",
        ja: "わかりました。ゆっくりで大丈夫ですよ。食べにくい物があったら言ってくださいね。",
        reading: "わかりました。ゆっくりでだいじょうぶですよ。たべにくいものがあったらいってくださいね。",
        id: "Baik. Pelan-pelan saja tidak apa-apa ya. Kalau ada yang sulit dimakan, beri tahu saya ya.",
      },
    ],
  },
  {
    id: "kd-03",
    situationId: "Melaporkan Hiyari Hatto (Nyaris Celaka) ke Senior",
    situationJa: "ヒヤリハットの報告（報連相）",
    tipId: "Segera laporkan kejadian nyaris celaka dengan fakta jelas (waktu, tempat, kondisi) agar tidak terulang.",
    lines: [
      {
        speaker: "Kaigo",
        ja: "先輩、今よろしいでしょうか。ヒヤリハットの報告があります。",
        reading: "せんぱい、いまよろしいでしょうか。ひやりはっとのほうこくがあります。",
        id: "Senior, apakah ada waktu sebentar? Ada laporan Hiyari Hatto (nyaris celaka).",
      },
      {
        speaker: "Senior",
        ja: "はい、どうしましたか。",
        reading: "はい、どうしましたか。",
        id: "Ya, ada apa?",
      },
      {
        speaker: "Kaigo",
        ja: "10時ごろ、食堂の床に水がこぼれていて、鈴木さんが滑りそうになりました。すぐ支えたので怪我はありません。",
        reading: "じゅうじごろ、しょくどうのゆかにみずがこぼれていて、すずきさんがすべりそうになりました。すぐささえたのでけがはありません。",
        id: "Sekitar jam 10, ada air tumpah di lantai ruang makan dan Pak Suzuki hampir terpeleset. Saya langsung menahan beliau jadi tidak ada luka.",
      },
      {
        speaker: "Senior",
        ja: "すぐ報告してくれてありがとう。床を拭いた後、ヒヤリハット報告書にも書いておきましょう。",
        reading: "すぐほうこくしてくれてありがとう。ゆかをふいたあと、ひやりはっとほうこくしょにもかいておきましょう。",
        id: "Terima kasih sudah segera melapor. Setelah lantainya dilap, mari kita tulis juga di formulir laporan Hiyari Hatto.",
      },
    ],
  },
];

export const KAIGO_CHAPTER_1_QUESTIONS: KaigoQuestion[] = [
  // === PART 1: UJIAN KETERAMPILAN KAIGO (15 SOAL) ===
  {
    id: "kg-q01",
    part: "skill",
    subChapterCode: "Bab 1.1",
    questionJa: "介護における「自立支援」の考え方として、最も適切なものはどれですか。",
    questionId: "Manakah yang paling tepat sebagai konsep 'Dukungan Kemandirian (Jiritsu Shien)' dalam Kaigo?",
    options: [
      { key: "A", textJa: "安全のため、すべての生活動作を介護職が代わりに行う。", textId: "Demi keamanan, semua aktivitas harian dilakukan oleh staf Kaigo." },
      { key: "B", textJa: "利用者が自分でできることを生かし、できない部分だけを支える。", textId: "Memanfaatkan kemampuan yang masih bisa dilakukan pengguna, dan hanya membantu bagian yang tidak bisa." },
      { key: "C", textJa: "時間を節約するため、介護職のペースで利用者を動かす。", textId: "Menggerakkan pengguna mengikuti kecepatan staf agar hemat waktu." },
      { key: "D", textJa: "失敗を防ぐため、利用者には何もさせない。", textId: "Tidak membiarkan pengguna melakukan apa pun agar tidak gagal." },
    ],
    correctKey: "B",
    explanationId: "Inti 自立支援 (Jiritsu Shien) adalah memaksimalkan kemampuan yang tersisa (残存機能) dan hanya membantu bagian yang sulit dilakukan sendiri oleh pengguna.",
  },
  {
    id: "kg-q02",
    part: "skill",
    subChapterCode: "Bab 1.1",
    questionJa: "利用者の「自己決定」を尊重する対応として、適切なものはどれですか。",
    questionId: "Manakah sikap yang tepat untuk menghormati 'Keputusan Sendiri (Jiko Kettei)' pengguna?",
    options: [
      { key: "A", textJa: "服を選ぶのに時間がかかるので、介護職が勝手に決めて着せる。", textId: "Karena lama memilih baju, staf memutuskan sendiri dan langsung memakaikannya." },
      { key: "B", textJa: "2〜3着の服を見せて、本人が選びやすいように支援する。", textId: "Menunjukkan 2–3 pilihan baju agar pengguna lebih mudah memilih sendiri." },
      { key: "C", textJa: "家族の意見だけを聞いて、本人の希望は確認しない。", textId: "Hanya mendengar pendapat keluarga tanpa menanyakan keinginan pengguna." },
      { key: "D", textJa: "全員同じ服を着るように指示する。", textId: "Memerintahkan semua pengguna memakai baju yang sama." },
    ],
    correctKey: "B",
    explanationId: "Memberikan pilihan yang mudah dipahami (misal 2–3 baju) membantu pengguna mengambil keputusan sendiri (自己決定) tanpa membuat mereka bingung.",
  },
  {
    id: "kg-q03",
    part: "skill",
    subChapterCode: "Bab 1.1",
    questionJa: "「ノーマライゼーション」の説明として、正しいものはどれですか。",
    questionId: "Manakah penjelasan yang benar mengenai 'Normalization (ノーマライゼーション)'?",
    options: [
      { key: "A", textJa: "障害のある人や高齢者は、社会から離れた施設だけで生活するべきだ。", textId: "Lansia dan penyandang disabilitas sebaiknya hanya tinggal di panti yang jauh dari masyarakat." },
      { key: "B", textJa: "障害の有無や年齢にかかわらず、誰もが地域社会で普通に生活できる社会を目指す考え方。", textId: "Konsep mewujudkan masyarakat di mana siapa pun—tanpa memandang usia atau disabilitas—dapat hidup normal di lingkungan masyarakat." },
      { key: "C", textJa: "すべての利用者に同じスケジュールを強制すること。", textId: "Memaksakan jadwal yang seragam kepada seluruh pengguna." },
      { key: "D", textJa: "医療行為を介護職が行うためのルール。", textId: "Aturan agar staf Kaigo dapat melakukan tindakan medis." },
    ],
    correctKey: "B",
    explanationId: "ノーマライゼーション (Normalization) adalah prinsip hak hidup setara dan normal di tengah masyarakat bagi lansia maupun penyandang disabilitas.",
  },
  {
    id: "kg-q04",
    part: "skill",
    subChapterCode: "Bab 1.2",
    questionJa: "介護職の「守秘義務」に関する説明として、正しいものはどれですか。",
    questionId: "Manakah pernyataan yang benar mengenai 'Kewajiban Menjaga Rahasia (Shuhi Gimu)' staf Kaigo?",
    options: [
      { key: "A", textJa: "施設を退職した後は、利用者の情報を話してもよい。", textId: "Setelah berhenti bekerja dari panti, boleh menceritakan informasi pengguna." },
      { key: "B", textJa: "家族や親しい友人になら、利用者の病名を話しても問題ない。", textId: "Tidak masalah menceritakan nama penyakit pengguna kepada keluarga atau teman dekat." },
      { key: "C", textJa: "業務上知り得た利用者の個人情報は、退職後も漏らしてはいけない。", textId: "Informasi pribadi pengguna yang diketahui saat bekerja tidak boleh dibocorkan bahkan setelah resign." },
      { key: "D", textJa: "名前を隠せば、利用者の写真を許可なくSNSに投稿してよい。", textId: "Asal namanya disembunyikan, boleh mengunggah foto pengguna ke SNS tanpa izin." },
    ],
    correctKey: "C",
    explanationId: "守秘義務 (Shuhi Gimu) berlaku selama bekerja DAN tetap berlaku setelah berhenti/resign. Foto atau data pengguna tidak boleh dibagikan ke siapa pun di luar tim tanpa izin.",
  },
  {
    id: "kg-q05",
    part: "skill",
    subChapterCode: "Bab 1.2",
    questionJa: "利用者の着替えを介助するとき、プライバシー保護として適切な行動はどれですか。",
    questionId: "Saat membantu pengguna berganti pakaian, tindakan manakah yang tepat untuk melindungi privasi?",
    options: [
      { key: "A", textJa: "他の人からも見えるようにドアを開けたままにする。", textId: "Membiarkan pintu terbuka agar terlihat orang lain." },
      { key: "B", textJa: "カーテンやドアを閉め、肌の露出を最小限にする。", textId: "Menutup tirai/pintu dan meminimalkan bagian tubuh yang terbuka." },
      { key: "C", textJa: "無言で素早く服を脱がせる。", textId: "Melepas pakaian dengan cepat tanpa berbicara apa pun." },
      { key: "D", textJa: "大きな声で体調の話を廊下からする。", textId: "Membicarakan kondisi tubuh pengguna dengan suara keras dari lorong." },
    ],
    correctKey: "B",
    explanationId: "Menutup pintu/tirai, meminta izin (声かけ), dan meminimalkan paparan tubuh adalah standar wajib perlindungan privasi (プライバシーの保護).",
  },
  {
    id: "kg-q06",
    part: "skill",
    subChapterCode: "Bab 1.2",
    questionJa: "高齢者虐待の種類のうち、利用者のナースコールをわざと無視したり食事を与えなかったりする行為はどれに当たりますか。",
    questionId: "Dalam kategori kekerasan lansia, sengaja mengabaikan bel panggilan (nurse call) atau tidak memberi makan termasuk jenis apa?",
    options: [
      { key: "A", textJa: "経済的虐待", textId: "Kekerasan finansial (Keizaiteki gyakutai)" },
      { key: "B", textJa: "介護放棄（ネグレクト）", textId: "Penelantaran perawatan (Neglect / Kaigo houki)" },
      { key: "C", textJa: "性的虐待", textId: "Kekerasan seksual (Seiteki gyakutai)" },
      { key: "D", textJa: "適切な指導", textId: "Bimbingan yang tepat" },
    ],
    correctKey: "B",
    explanationId: "Mengabaikan kebutuhan dasar seperti makan, kebersihan, atau bel panggilan adalah 介護放棄 / ネグレクト (penelantaran).",
  },
  {
    id: "kg-q07",
    part: "skill",
    subChapterCode: "Bab 1.2",
    questionJa: "やむを得ず身体拘束を行う際に、すべて満たす必要がある「3要件」に含まれないものはどれですか。",
    questionId: "Manakah yang TIDAK termasuk dalam '3 Syarat Darurat' pengecualian pengekangan fisik (Shintai Kousoku)?",
    options: [
      { key: "A", textJa: "切迫性（生命や身体が危険にさらされる可能性が著しく高い）", textId: "Seppakusei (Mendesak / bahaya nyawa atau cedera sangat tinggi)" },
      { key: "B", textJa: "非代替性（身体拘束以外に代替する介護方法がない）", textId: "Hidaitaisei (Tidak ada metode alternatif lain)" },
      { key: "C", textJa: "一時性（身体拘束が一時的なものである）", textId: "Ichijisei (Hanya bersifat sementara)" },
      { key: "D", textJa: "効率性（介護職の業務負担を減らすため）", textId: "Kouritsusei (Efisiensi demi mengurangi beban kerja staf)" },
    ],
    correctKey: "D",
    explanationId: "3 syarat darurat pengekangan fisik adalah 切迫性, 非代替性, dan 一時性. Efisiensi atau alasan staf kurang tenaga (効率性) TIDAK PERNAH boleh menjadi alasan pengekangan fisik.",
  },
  {
    id: "kg-q08",
    part: "skill",
    subChapterCode: "Bab 1.3",
    questionJa: "利用者の心身の状態や希望に合わせて「ケアプラン（介護サービス計画）」を作成する専門職は誰ですか。",
    questionId: "Siapakah tenaga profesional yang bertugas menyusun 'Care Plan (Rencana Layanan Perawatan)'?",
    options: [
      { key: "A", textJa: "介護支援専門員（ケアマネジャー）", textId: "Kaigo Shien Senmonin (Care Manager)" },
      { key: "B", textJa: "管理栄養士", textId: "Ahli Gizi (Kanri Eiyoushi)" },
      { key: "C", textJa: "調理師", textId: "Juru Masak (Chourishi)" },
      { key: "D", textJa: "事務員", textId: "Staf Administrasi (Jimuin)" },
    ],
    correctKey: "A",
    explanationId: "Penyusun Care Plan adalah 介護支援専門員 (Care Manager). Staf Kaigo menjalankan perawatan sehari-hari berdasarkan Care Plan tersebut.",
  },
  {
    id: "kg-q09",
    part: "skill",
    subChapterCode: "Bab 1.3",
    questionJa: "介護記録の書き方として、最も適切なものはどれですか。",
    questionId: "Manakah cara penulisan Catatan Perawatan (Kaigo Kiroku) yang paling tepat?",
    options: [
      { key: "A", textJa: "「たぶんお腹が痛かったと思う」と推測を中心に書く。", textId: "Menulis berdasarkan tebakan seperti 'Mungkin tadi beliau sakit perut'." },
      { key: "B", textJa: "一週間分をまとめて思い出しながら書く。", textId: "Menulis sekaligus seminggu sekali sambil mengingat-ingat." },
      { key: "C", textJa: "「12時15分、主食を半分摂取した」など客観的な事実をすぐ書く。", textId: "Segera menulis fakta objektif seperti 'Pukul 12.15, mengonsumsi separuh makanan pokok'." },
      { key: "D", textJa: "書き間違えた箇所を修正液で消す。", textId: "Menghapus bagian yang salah tulis menggunakan tipe-x (correction fluid)." },
    ],
    correctKey: "C",
    explanationId: "Catatan perawatan adalah dokumen resmi: harus ditulis segera berdasarkan fakta objektif (5W1H). Jika salah tulis di kertas, dicoret dua garis + paraf, DILARANG pakai tipe-x.",
  },
  {
    id: "kg-q10",
    part: "skill",
    subChapterCode: "Bab 1.3",
    questionJa: "利用者が「いつもより顔色が悪く、38.2度の熱がある」ことに気づいたとき、介護職の対応として最も適切なものはどれですか。",
    questionId: "Saat menyadari wajah pengguna lebih pucat dari biasanya dan demam 38,2°C, apa tindakan paling tepat bagi staf Kaigo?",
    options: [
      { key: "A", textJa: "自分の判断で市販の解熱剤を飲ませる。", textId: "Memberikan obat penurun panas atas keputusan sendiri." },
      { key: "B", textJa: "すぐ看護師や上司に報告・相談し、指示を仰ぐ。", textId: "Segera melapor & berkonsultasi ke perawat medis atau atasan untuk meminta instruksi." },
      { key: "C", textJa: "そのままお風呂に入れて体を温める。", textId: "Tetap memandikannya agar tubuh menjadi hangat." },
      { key: "D", textJa: "次のシフトの担当者に任せて何もしない。", textId: "Menyerahkannya ke staf shift berikutnya tanpa melakukan apa-apa." },
    ],
    correctKey: "B",
    explanationId: "Staf Kaigo tidak boleh memberikan obat atau diagnosis sendiri. Prinsip 報連相 (Horenso): segera lapor ke 看護師 (perawat medis) atau atasan.",
  },
  {
    id: "kg-q11",
    part: "skill",
    subChapterCode: "Bab 1.4",
    questionJa: "「ヒヤリハット」を報告・共有する主な目的は何ですか。",
    questionId: "Apa tujuan utama melaporkan dan membagikan kejadian 'Hiyari Hatto (Nyaris Celaka)'?",
    options: [
      { key: "A", textJa: "ミスをした職員を厳しく罰するため。", textId: "Untuk menghukum staf yang melakukan kesalahan secara tegas." },
      { key: "B", textJa: "重大な事故を未然に防ぐため、原因を分析し対策を立てるため。", textId: "Untuk menganalisis penyebab dan menyusun pencegahan agar kecelakaan besar tidak terjadi." },
      { key: "C", textJa: "書類の数を増やすため。", textId: "Untuk memperbanyak jumlah dokumen laporan." },
      { key: "D", textJa: "利用者に注意を促して責任を取らせるため。", textId: "Untuk menyalahkan pengguna atas kelalaiannya." },
    ],
    correctKey: "B",
    explanationId: "Hiyari Hatto BUKAN untuk mencari siapa yang salah/menghukum, melainkan untuk mencegah kecelakaan fatal di masa depan dengan belajar dari insiden kecil.",
  },
  {
    id: "kg-q12",
    part: "skill",
    subChapterCode: "Bab 1.4",
    questionJa: "感染予防の基本である「標準予防策（スタンダードプリコーション）」の考え方として正しいものはどれですか。",
    questionId: "Manakah konsep yang benar dari 'Standard Precautions (標準予防策)' dalam pencegahan infeksi?",
    options: [
      { key: "A", textJa: "感染症と診断された利用者だけに手袋を使う。", textId: "Hanya memakai sarung tangan untuk pengguna yang sudah didiagnosis penyakit menular." },
      { key: "B", textJa: "すべての人の血液・体液・排泄物には感染の危険があると考えて対応する。", textId: "Menganggap darah, cairan tubuh, dan ekskresi SEMUA orang berpotensi menularkan infeksi." },
      { key: "C", textJa: "同じ使い捨て手袋を洗って複数の利用者に使い回す。", textId: "Mencuci sarung tangan sekali pakai lalu memakainya ulang untuk beberapa pengguna." },
      { key: "D", textJa: "手袋をしていれば、外した後の手洗いは不要である。", textId: "Jika sudah memakai sarung tangan, tidak perlu cuci tangan lagi setelah melepasnya." },
    ],
    correctKey: "B",
    explanationId: "Prinsip Standard Precautions: perlakukan cairan tubuh/ekskresi SEMUA orang sebagai potensi sumber infeksi, ganti sarung tangan per pengguna, dan tetap cuci tangan setelah melepas sarung tangan.",
  },
  {
    id: "kg-q13",
    part: "skill",
    subChapterCode: "Bab 1.4",
    questionJa: "ボディメカニクスを活用した介護職の腰痛予防として、適切な姿勢はどれですか。",
    questionId: "Manakah postur yang tepat berdasarkan Body Mechanics untuk mencegah nyeri pinggang pada staf Kaigo?",
    options: [
      { key: "A", textJa: "両足を閉じて立ち、膝を伸ばしたまま腰だけを曲げる。", textId: "Merapatkan kedua kaki dan membungkukkan pinggang dengan lutut lurus." },
      { key: "B", textJa: "利用者から遠く離れて腕の力だけで持ち上げる。", textId: "Berdiri jauh dari pengguna dan mengangkat hanya dengan tenaga lengan." },
      { key: "C", textJa: "足を前後に開いて支持基底面を広くし、膝を曲げて重心を低くする。", textId: "Membuka kaki depan-belakang (memperluas tumpuan) dan menekuk lutut untuk merendahkan pusat gravitasi." },
      { key: "D", textJa: "腰を大きくひねりながら利用者を移動させる。", textId: "Memindahkan pengguna sambil memutar pinggang secara kuat." },
    ],
    correctKey: "C",
    explanationId: "Prinsip dasar Body Mechanics: perlebar tumpuan kaki (支持基底面を広く), tekuk lutut agar pusat gravitasi rendah (重心を低く), dan dekatkan tubuh ke pengguna.",
  },
  {
    id: "kg-q14",
    part: "skill",
    subChapterCode: "Bab 1.4",
    questionJa: "介護職が利用者の移動を介助するとき、ボディメカニクスに沿った動作はどれですか。",
    questionId: "Saat staf Kaigo membantu memindahkan pengguna, gerakan manakah yang sesuai dengan Body Mechanics?",
    options: [
      { key: "A", textJa: "利用者の体を大きく広げてから持ち上げる。", textId: "Merentangkan tubuh pengguna lebar-lebar sebelum mengangkat." },
      { key: "B", textJa: "利用者の腕や足を組むなどして体を小さくまとめる。", textId: "Merapatkan/mengecilkan posisi tubuh pengguna (misal menyilangkan tangan/menekuk lutut) agar gesekan berkurang." },
      { key: "C", textJa: "水平移動のとき、持ち上げずに強く引きずる。", textId: "Saat memindahkan horizontal, menarik paksa kulit pengguna di atas kasur." },
      { key: "D", textJa: "利用者に何も伝えず、急に持ち上げる。", textId: "Mengangkat tiba-tiba tanpa memberi tahu pengguna." },
    ],
    correctKey: "B",
    explanationId: "Mengecilkan/merapatkan posisi tubuh pengguna (利用者の体を小さくまとめる) mengurangi area gesekan sehingga tenaga yang dibutuhkan jauh lebih kecil dan aman.",
  },
  {
    id: "kg-q15",
    part: "skill",
    subChapterCode: "Bab 1.4",
    questionJa: "高齢者の「誤嚥（ごえん）」を予防する食事介助のポイントとして正しいものはどれですか。",
    questionId: "Manakah poin yang benar dalam membantu makan untuk mencegah tersedak (Goen) pada lansia?",
    options: [
      { key: "A", textJa: "あごを上に大きく上げた姿勢で食べてもらう。", textId: "Meminta lansia makan dengan dagu mendongak tinggi ke atas." },
      { key: "B", textJa: "背筋を伸ばし、あごを軽く引いた姿勢でゆっくり食べてもらう。", textId: "Memastikan punggung tegak dan dagu sedikit menunduk sambil makan perlahan." },
      { key: "C", textJa: "口の中に食べ物が残っているうちに次の一口を入れる。", textId: "Memasukkan suapan berikutnya saat makanan masih tersisa di mulut." },
      { key: "D", textJa: "食後すぐに仰向けで寝かせる。", textId: "Langsung membaringkan telentang segera setelah selesai makan." },
    ],
    correctKey: "B",
    explanationId: "Dagu mendongak membuka saluran napas (trakea) sehingga sangat rawan tersedak (誤嚥). Posisi aman adalah duduk tegak, dagu sedikit menunduk (あごを軽く引く), dan pastikan mulut kosong sebelum suapan berikutnya.",
  },

  // === PART 2: UJIAN BAHASA JEPANG KAIGO (5 SOAL) ===
  {
    id: "kg-q16",
    part: "japanese",
    subChapterCode: "Bab 1 · Bahasa Kaigo",
    questionJa: "次の文の「しゅひぎむ」の漢字として正しいものはどれですか。\n「介護職には『しゅひぎむ』があります。」",
    questionId: "Manakah penulisan Kanji yang benar untuk 'しゅひぎむ' (kewajiban menjaga rahasia)?",
    options: [
      { key: "A", textJa: "守秘義務", textId: "守秘義務 (shuhi gimu)" },
      { key: "B", textJa: "手秘義務", textId: "手秘義務" },
      { key: "C", textJa: "守非義務", textId: "守非義務" },
      { key: "D", textJa: "主秘義務", textId: "主秘義務" },
    ],
    correctKey: "A",
    explanationId: "守 (menjaga) + 秘 (rahasia) + 義務 (kewajiban) = 守秘義務 (しゅひぎむ).",
  },
  {
    id: "kg-q17",
    part: "japanese",
    subChapterCode: "Bab 1 · Bahasa Kaigo",
    questionJa: "次の文の「てんとう」の意味として正しいものはどれですか。\n「廊下で『てんとう』しないように気をつけてください。」",
    questionId: "Apakah arti dari kata 'てんとう (転倒)' pada kalimat di atas?",
    options: [
      { key: "A", textJa: "Makanan masuk ke saluran napas (tersedak)", textId: "誤嚥 (ごえん)" },
      { key: "B", textJa: "Terjatuh / terpeleset saat berjalan", textId: "転倒 (てんとう)" },
      { key: "C", textJa: "Menyalakan lampu kamar", textId: "点灯 (bukan konteks keselamatan jatuh)" },
      { key: "D", textJa: "Berganti pakaian", textId: "更衣 (こうい)" },
    ],
    correctKey: "B",
    explanationId: "Dalam konteks keselamatan Kaigo di lorong (廊下), 転倒 (てんとう) berarti terjatuh.",
  },
  {
    id: "kg-q18",
    part: "japanese",
    subChapterCode: "Bab 1 · Bahasa Kaigo",
    questionJa: "利用者の部屋に入るときの声かけとして、最も適切な言葉はどれですか。",
    questionId: "Manakah sapaan (koekake) paling sopan saat hendak masuk ke kamar pengguna?",
    options: [
      { key: "A", textJa: "入るよ！起きてる？", textId: "Aku masuk ya! Sudah bangun?" },
      { key: "B", textJa: "失礼します。入ってもよろしいですか。", textId: "Permisi. Bolehkah saya masuk?" },
      { key: "C", textJa: "邪魔するよ。", textId: "Numpang ganggu ya." },
      { key: "D", textJa: "何も言わずに入る。", textId: "Masuk tanpa berkata apa-apa." },
    ],
    correctKey: "B",
    explanationId: "Selalu gunakan bahasa sopan (丁寧語/敬語) kepada pengguna layanan: 「失礼します。入ってもよろしいですか。」",
  },
  {
    id: "kg-q19",
    part: "japanese",
    subChapterCode: "Bab 1 · Bahasa Kaigo",
    questionJa: "次の介護記録を読んで、正しい内容を選びなさい。\n「14:00 田中様、廊下で足を滑らせたが、職員が支え転倒せず。怪我なし。」",
    questionId: "Baca catatan Kaigo di atas, lalu pilih pernyataan yang sesuai:",
    options: [
      { key: "A", textJa: "田中様は転倒して足を怪我した。", textId: "Pak/Bu Tanaka jatuh dan kakinya terluka." },
      { key: "B", textJa: "田中様は滑りそうになったが、職員が支えたため怪我はなかった。", textId: "Pak/Bu Tanaka terpeleset, tetapi ditahan staf sehingga tidak ada luka." },
      { key: "C", textJa: "田中様は14時に昼食を食べた。", textId: "Pak/Bu Tanaka makan siang pukul 14.00." },
      { key: "D", textJa: "職員が廊下で転倒した。", textId: "Staf yang terjatuh di lorong." },
    ],
    correctKey: "B",
    explanationId: "「転倒せず」(tidak terjatuh) dan 「怪我なし」(tidak ada luka). Ini adalah contoh catatan kejadian Hiyari Hatto.",
  },
  {
    id: "kg-q20",
    part: "japanese",
    subChapterCode: "Bab 1 · Bahasa Kaigo",
    questionJa: "「感染予防のために、ケアの前後に『しゅしえいせい』を行ってください。」\n『しゅしえいせい』は何をすることですか。",
    questionId: "Apakah yang dimaksud dengan 'しゅしえいせい (手指衛生)' pada kalimat di atas?",
    options: [
      { key: "A", textJa: "Mencuci tangan dengan sabun atau membersihkan tangan dengan alkohol", textId: "手洗い・アルコール消毒" },
      { key: "B", textJa: "Membuka jendela kamar", textId: "換気 (かんき)" },
      { key: "C", textJa: "Mengukur suhu tubuh pengguna", textId: "検温 (けんおん)" },
      { key: "D", textJa: "Mengganti sprei tempat tidur", textId: "シーツ交換" },
    ],
    correctKey: "A",
    explanationId: "手指衛生 (しゅしえいせい) adalah kebersihan tangan & jari (cuci tangan dengan sabun/air mengalir atau disinfeksi alkohol).",
  },
];
