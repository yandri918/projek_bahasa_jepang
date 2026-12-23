export interface LpkQuizQuestion {
  id: string;
  promptJa: string;
  promptId: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationId: string;
}

export interface LpkHomeworkTask {
  id: string;
  stageNum: number;
  title: string;
  chapterRange: string;
  instructionId: string;
  rubricHint: string;
  samplePlaceholder: string;
}

export interface LpkQuizPack {
  id: string;
  stageNum: number;
  kind: "daily_quiz" | "final_exam";
  title: string;
  chapterRange: string;
  passingScore: number;
  questions: LpkQuizQuestion[];
}

export interface LpkLearningStage {
  stageNum: number;
  title: string;
  weeksLabel: string;
  chapterRange: string;
  summaryId: string;
  materialLinks: ReadonlyArray<{ label: string; href: string }>;
  homeworkId: string;
  quizId: string;
}

export const LPK_HOMEWORK_TASKS: readonly LpkHomeworkTask[] = [
  {
    id: "lpk-pr-1",
    stageNum: 1,
    title: "PR 1 · Minna I (Bab 1–12) — Perkenalan & Aktivitas Harian",
    chapterRange: "Minna I · Bab 1–12",
    instructionId:
      "Tulis 5–6 kalimat dalam bahasa Jepang tentang perkenalan diri, jadwal harian (jam & tempat), makanan/hobi kesukaan, serta perbandingan 2 hal (〜より〜のほうが).",
    rubricHint:
      "Penilaian Sensei: ketepatan partikel は・に・で・を・から・まで (45%), kata sifat-i/na & perbandingan (35%), kelengkapan kalimat (20%).",
    samplePlaceholder:
      "はじめまして。アリです。毎朝6時に起きて、学校へ勉強に行きます。日本料理の中でラーメンが一番好きです...",
  },
  {
    id: "lpk-pr-2",
    stageNum: 2,
    title: "PR 2 · Minna I (Bab 13–25) — Percakapan & Permintaan Sopan",
    chapterRange: "Minna I · Bab 13–25",
    instructionId:
      "Buat 3 mini-dialog kehidupan sehari-hari di Jepang menggunakan pola 〜てください, 〜てもいいですか, 〜なければなりません, dan 〜たことがあります atau 〜たら.",
    rubricHint:
      "Penilaian Sensei: ketepatan konjugasi bentuk -te, -nai, & -ta (50%), kewajaran situasi JFT-Basic (30%), ejaan (20%).",
    samplePlaceholder:
      "A: すみません、ここで写真を撮ってもいいですか。\nB: いいえ、ここは撮影禁止ですから、撮ってはいけません...",
  },
  {
    id: "lpk-pr-3",
    stageNum: 3,
    title: "PR 3 · Minna II (Bab 26–50) — Alasan, Saran & Potensial",
    chapterRange: "Minna II · Bab 26–50",
    instructionId:
      "Tulis 5 kalimat menggunakan pola inti Minna II yang sering keluar di JFT-Basic: 〜んです (alasan), bentuk potensial (〜えます/〜られます), 〜ておきます, 〜ほうがいいです, dan 〜ていただけませんか.",
    rubricHint:
      "Penilaian Sensei: ketepatan pola tata bahasa Minna II (50%), kealamian kalimat (30%), pemilihan kosakata A2 (20%).",
    samplePlaceholder:
      "頭が痛いんです。今日は早く休んだほうがいいと思います。あしたの資料はもう準備しておきました...",
  },
  {
    id: "lpk-pr-4",
    stageNum: 4,
    title: "PR 4 · Persiapan JFT-Basic A2 — Karangan Can-Do & Rencana di Jepang",
    chapterRange: "Fokus JFT-Basic A2",
    instructionId:
      "Tulis 1 paragraf (6–8 kalimat) bergaya Can-Do JFT-Basic A2 tentang kehidupan/rencana di Jepang: jadwal kegiatan akhir pekan, hal yang ingin dilakukan (〜たい・〜つもり), dan pesan sopan kepada rekan/teman.",
    rubricHint:
      "Penilaian Sensei: kejelasan komunikasi A2 (40%), variasi pola Minna I–II & kosakata JFT (40%), kerapian kanji/kana (20%).",
    samplePlaceholder:
      "来月日本へ行く予定です。休みの日は近くのスーパーで買い物をしたり、日本の友達と映画を見たりしたいです...",
  },
];

export const LPK_QUIZ_PACKS: readonly LpkQuizPack[] = [
  {
    id: "lpk-uh-1",
    stageNum: 1,
    kind: "daily_quiz",
    title: "Ulangan Harian 1 (Minna I · Bab 1–12)",
    chapterRange: "Minna I · Bab 1–12",
    passingScore: 75,
    questions: [
      {
        id: "uh1-1",
        promptJa: "毎朝 6時（　）起きて、バス（　）学校へ 行きます。",
        promptId: "Pilih pasangan partikel waktu & sarana transportasi:",
        options: ["に / で", "で / に", "を / で", "が / に"],
        correctIndex: 0,
        explanationId: "Waktu spesifik memakai に (6時に), sarana transportasi memakai で (バスで).",
      },
      {
        id: "uh1-2",
        promptJa: "このかばんは【3,800円】です。",
        promptId: "Cara baca 3,800円 yang benar adalah...",
        options: ["さんぜんはっぴゃくえん", "さんせんはちひゃくえん", "さんぜんはちひゃくえん", "さんせんはっぴゃくえん"],
        correctIndex: 0,
        explanationId: "3,000 = さんぜん, 800 = はっぴゃく → さんぜんはっぴゃくえん.",
      },
      {
        id: "uh1-3",
        promptJa: "わたしの部屋は あまり（きれい）＿＿＿。",
        promptId: "Bentuk negatif sopan untuk kata sifat-na きれい:",
        options: ["きれいじゃありません", "きれくないです", "きれいなくないです", "きれくありません"],
        correctIndex: 0,
        explanationId: "きれい adalah kata sifat-na, sehingga negatifnya きれいじゃありません.",
      },
      {
        id: "uh1-4",
        promptJa: "きのうは とても（あつい）＿＿＿です。",
        promptId: "Bentuk lampau sopan dari kata sifat-i あつい:",
        options: ["あつかった", "あついでした", "あつくでした", "あつかた"],
        correctIndex: 0,
        explanationId: "Kata sifat-i lampau: い→かった (あつかったです).",
      },
      {
        id: "uh1-5",
        promptJa: "バスより 電車のほうが（　　　）。",
        promptId: "Lengkapi kalimat perbandingan (Kereta lebih cepat daripada bus):",
        options: ["はやいです", "はやくないより", "いちばんはやい", "ほどはやい"],
        correctIndex: 0,
        explanationId: "Pola perbandingan 2 benda: AよりBのほうが + kata sifat (はやいです).",
      },
    ],
  },
  {
    id: "lpk-uh-2",
    stageNum: 2,
    kind: "daily_quiz",
    title: "Ulangan Harian 2 (Minna I · Bab 13–25)",
    chapterRange: "Minna I · Bab 13–25",
    passingScore: 75,
    questions: [
      {
        id: "uh2-1",
        promptJa: "ここに 名前を（書く）＿＿＿ください。",
        promptId: "Pilih bentuk -te dari 書く:",
        options: ["書いて", "書きて", "書んで", "書って"],
        correctIndex: 0,
        explanationId: "Kata kerja berakhiran く berubah menjadi いて → 書いてください.",
      },
      {
        id: "uh2-2",
        promptJa: "図書館の中で たばこを（吸う）＿＿＿はいけません。",
        promptId: "Pilih bentuk larangan 〜てはいけません:",
        options: ["吸って", "吸いって", "吸うて", "吸んで"],
        correctIndex: 0,
        explanationId: "吸う → 吸ってはいけません (dilarang merokok).",
      },
      {
        id: "uh2-3",
        promptJa: "あした テストがありますから、今晩 勉強（する）＿＿＿なければなりません。",
        promptId: "Pilih bentuk kewajiban 〜なければなりません:",
        options: ["し", "す", "せ", "さ"],
        correctIndex: 0,
        explanationId: "する → しない → しなければなりません (harus belajar).",
      },
      {
        id: "uh2-4",
        promptJa: "わたしは すしを（食べる）＿＿＿ことがあります。",
        promptId: "Pilih bentuk pengalaman 'pernah makan':",
        options: ["食べた", "食べる", "食べて", "食べ"],
        correctIndex: 0,
        explanationId: "Pola pengalaman memakai V-た + ことがあります → 食べたことがあります.",
      },
      {
        id: "uh2-5",
        promptJa: "雨が（降る）＿＿＿ら、ハイキングは中止になります。",
        promptId: "Pilih bentuk pengandaian 〜たら dari 降る:",
        options: ["降った", "降るた", "降りた", "降って"],
        correctIndex: 0,
        explanationId: "V-た + ら: 降る → 降ったら (kalau turun hujan).",
      },
    ],
  },
  {
    id: "lpk-uh-3",
    stageNum: 3,
    kind: "daily_quiz",
    title: "Ulangan Harian 3 (Minna II · Bab 26–50)",
    chapterRange: "Minna II · Bab 26–50",
    passingScore: 75,
    questions: [
      {
        id: "uh3-1",
        promptJa: "A：どうして早く帰るんですか。\nB：ちょっと 気分が（悪い）＿＿＿んです。",
        promptId: "Pilih bentuk biasa yang tepat sebelum んです:",
        options: ["悪い", "悪いだ", "悪いな", "悪く"],
        correctIndex: 0,
        explanationId: "Kata sifat-i + んです tetap bentuk biasa langsung (悪いんです).",
      },
      {
        id: "uh3-2",
        promptJa: "わたしは 日本語が少し（話す）＿＿＿ます。",
        promptId: "Pilih bentuk potensial ('bisa berbicara'):",
        options: ["話せ", "話され", "話させ", "話し"],
        correctIndex: 0,
        explanationId: "Golongan 1 (u→e + る): 話す → 話せる → 話せます.",
      },
      {
        id: "uh3-3",
        promptJa: "電車の中に 傘を（忘れる）＿＿＿しまいました。",
        promptId: "Pilih bentuk penyesalan 'terlanjur lupa':",
        options: ["忘れて", "忘れる", "忘れた", "忘れ"],
        correctIndex: 0,
        explanationId: "V-て + しまいました menyatakan ketidaksengajaan/penyesalan.",
      },
      {
        id: "uh3-4",
        promptJa: "会議の前に 資料を（コピーする）＿＿＿おきます。",
        promptId: "Pilih pola melakukan persiapan terlebih dahulu (〜ておきます):",
        options: ["コピーして", "コピーし", "コピーした", "コピーする"],
        correctIndex: 0,
        explanationId: "V-て + おきます = menyiapkan/melakukan lebih awal.",
      },
      {
        id: "uh3-5",
        promptJa: "熱がありますから、きょうは 早く（休む）＿＿＿ほうがいいですよ。",
        promptId: "Pilih bentuk saran positif 〜たほうがいいです:",
        options: ["休んだ", "休む", "休んで", "休み"],
        correctIndex: 0,
        explanationId: "Saran positif memakai V-た + ほうがいいです (sebaiknya istirahat).",
      },
    ],
  },
  {
    id: "lpk-ujian-akhir",
    stageNum: 4,
    kind: "final_exam",
    title: "Ujian Akhir Angkatan LPK (Fokus JFT-Basic A2)",
    chapterRange: "Minna I–II & JFT-Basic A2",
    passingScore: 70,
    questions: [
      {
        id: "ua-1",
        promptJa: "【非常口】は どこですか。",
        promptId: "Moji-Goi JFT: Apa arti kanji【非常口】?",
        options: ["Pintu keluar darurat", "Loket tiket", "Pintu masuk utama", "Area merokok"],
        correctIndex: 0,
        explanationId: "非常口 (ひじょうぐち) = pintu keluar darurat.",
      },
      {
        id: "ua-2",
        promptJa: "このお店は【禁煙】ですから、たばこは吸えません。",
        promptId: "Moji-Goi JFT: Apa arti kata【禁煙】?",
        options: ["Dilarang merokok", "Boleh merokok", "Tutup hari Minggu", "Diskon setengah harga"],
        correctIndex: 0,
        explanationId: "禁煙 (きんえん) = dilarang merokok.",
      },
      {
        id: "ua-3",
        promptJa: "このコートはサイズが小さいので、【交換】してもらえますか。",
        promptId: "Moji-Goi JFT: Apa maksud【交換】saat berbelanja?",
        options: ["Menukar barang (ukuran lain)", "Membungkus kado", "Meminta struk belanja", "Membayar dengan uang pas"],
        correctIndex: 0,
        explanationId: "交換 (こうかん) = menukar barang.",
      },
      {
        id: "ua-4",
        promptJa: "書類は 金曜日の17時（　　）提出してください。",
        promptId: "Bunpou JFT: Pilih partikel tenggat waktu ('paling lambat Jumat 17:00'):",
        options: ["までに", "まで", "から", "ながら"],
        correctIndex: 0,
        explanationId: "までに menandai batas tenggat akhir pengumpulan.",
      },
      {
        id: "ua-5",
        promptJa: "A：「すみません、えびアレルギーがあるので、（　　　）。」\n店員：「かしこまりました。」",
        promptId: "Kaiwa JFT: Pilih permintaan sopan kepada pelayan restoran:",
        options: [
          "えび抜きにしていただけますか",
          "えびをたくさん入れてください",
          "えびを食べてしまいました",
          "えびはいくらですか",
        ],
        correctIndex: 0,
        explanationId: "〜抜きにしていただけますか = Bisakah dibuat tanpa (udang)?",
      },
      {
        id: "ua-6",
        promptJa: "A：「まどを開けましょうか。」\nB：「はい、（　　　）。」",
        promptId: "Kaiwa JFT: Pilih respons sopan saat menerima tawaran bantuan:",
        options: ["お願いします", "どういたしまして", "お先に失礼します", "ごちそうさまでした"],
        correctIndex: 0,
        explanationId: "Tawaran 〜ましょうか dijawab sopan dengan はい、お願いします.",
      },
      {
        id: "ua-7",
        promptJa: "毎日 練習すれば、漢字が（書く）＿＿＿ようになります。",
        promptId: "Minna II / JFT: Pilih bentuk potensial sebelum ようになります:",
        options: ["書ける", "書く", "書いた", "書いて"],
        correctIndex: 0,
        explanationId: "Bentuk potensial (書ける) + ようになります = menjadi bisa menulis.",
      },
      {
        id: "ua-8",
        promptJa: "この薬は【毎食後】に1錠ずつ飲んでください。",
        promptId: "Moji-Goi JFT: Kapan obat tersebut harus diminum?",
        options: ["Setiap sesudah makan", "Setiap sebelum makan", "Hanya sebelum tidur", "Hanya saat demam"],
        correctIndex: 0,
        explanationId: "毎食後 (まいしょくご) = setiap selesai makan.",
      },
      {
        id: "ua-9",
        promptJa: "【クリニック案内】土曜：9:00〜13:00 ※初めての方は受付終了の30分前までにお越しください。",
        promptId: "Dokkai JFT: Pasien BARU ingin datang hari Sabtu, paling lambat jam berapa?",
        options: ["12:30", "13:00", "12:00", "13:30"],
        correctIndex: 0,
        explanationId: "Tutup 13:00; pasien baru harus datang 30 menit sebelumnya → 12:30.",
      },
      {
        id: "ua-10",
        promptJa: "【日本語教室】参加費：無料（テキスト代のみ500円）※予約はいりません。",
        promptId: "Dokkai JFT: Pernyataan mana yang BENAR sesuai pengumuman di atas?",
        options: [
          "Tidak perlu reservasi, tetapi ada biaya buku 500 yen",
          "Wajib reservasi telepon dan biaya 0 yen termasuk buku",
          "Biaya 500 yen setiap minggu dan khusus warga lokal",
          "Harus membeli buku sendiri di luar seharga 1.000 yen",
        ],
        correctIndex: 0,
        explanationId: "参加費無料 (gratis ikut), テキスト代のみ500円 (hanya biaya buku 500 yen), 予約はいりません (tanpa reservasi).",
      },
    ],
  },
];

export const LPK_LEARNING_STAGES: readonly LpkLearningStage[] = [
  {
    stageNum: 1,
    title: "Tahap 1 · Minna no Nihongo I (Bab 1–12)",
    weeksLabel: "Minggu 1–4",
    chapterRange: "Minna I · Bab 1–12",
    summaryId:
      "Fondasi Minna I awal: Hiragana/Katakana, angka, jam, partikel dasar, kata sifat-i/na, dan perbandingan.",
    materialLinks: [
      { label: "Kurikulum Minna I (Bab 1–12)", href: "/pemula" },
      { label: "Kanji Canvas N5", href: "/kanji" },
    ],
    homeworkId: "lpk-pr-1",
    quizId: "lpk-uh-1",
  },
  {
    stageNum: 2,
    title: "Tahap 2 · Minna no Nihongo I (Bab 13–25)",
    weeksLabel: "Minggu 5–8",
    chapterRange: "Minna I · Bab 13–25",
    summaryId:
      "Lanjutan Minna I: bentuk -te, izin/larangan, bentuk -nai, bentuk kamus, pengalaman (-ta koto), dan pengandaian (-tara).",
    materialLinks: [
      { label: "Minna I Bab 13–25 & Fukushuu", href: "/pemula" },
      { label: "Flashcard Kotoba FSRS", href: "/kotoba" },
    ],
    homeworkId: "lpk-pr-2",
    quizId: "lpk-uh-2",
  },
  {
    stageNum: 3,
    title: "Tahap 3 · Minna no Nihongo II (Bab 26–50)",
    weeksLabel: "Minggu 9–12",
    chapterRange: "Minna II · Bab 26–50",
    summaryId:
      "Penguasaan Minna II (setara A2/N4): 〜んです, bentuk potensial, 〜てしまいます/おきます, saran 〜ほうがいい, pasif, kausatif, & keigo dasar.",
    materialLinks: [
      { label: "Ujian Fukushuu Minna II (Bab 26–50)", href: "/pemula" },
      { label: "Bank Bunpou N4", href: "/bunpou" },
    ],
    homeworkId: "lpk-pr-3",
    quizId: "lpk-uh-3",
  },
  {
    stageNum: 4,
    title: "Tahap 4 · Pemantapan & Ujian Akhir Fokus JFT-Basic A2",
    weeksLabel: "Minggu 13–16",
    chapterRange: "Fokus JFT-Basic A2",
    summaryId:
      "Pemantapan penuh JFT-Basic A2: 362 bank soal, Irodori A2, Marugoto 494 Kanji, Ujian Akhir LPK, dan Simulasi CBT Resmi 250 Poin.",
    materialLinks: [
      { label: "Bank 362 Soal & CBT JFT-Basic (250pt)", href: "/jft-basic" },
      { label: "Tryout Resmi JLPT N4 (180pt)", href: "/simulasi?tab=n4_tryout" },
    ],
    homeworkId: "lpk-pr-4",
    quizId: "lpk-ujian-akhir",
  },
];
