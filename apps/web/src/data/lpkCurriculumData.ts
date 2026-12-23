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
    title: "PR 1 · Perkenalan Diri & Jadwal Harian",
    chapterRange: "Bab 1–8",
    instructionId:
      "Tulis 5 kalimat dalam bahasa Jepang (Hiragana/Kanji) tentang nama, asal daerah, jam bangun, kegiatan belajar, dan makanan kesukaanmu.",
    rubricHint: "Penilaian Sensei: ketepatan partikel は・に・で・を (50%), kesopanan 〜ます/〜です (30%), kelengkapan 5 kalimat (20%).",
    samplePlaceholder: "はじめまして。アリと申します。インドネシアから来ました。毎朝6時に起きます...",
  },
  {
    id: "lpk-pr-2",
    stageNum: 2,
    title: "PR 2 · Permintaan Sopan & Izin di Kelas/Asrama",
    chapterRange: "Bab 9–17",
    instructionId:
      "Buat 3 mini-dialog sopan menggunakan pola 〜てください, 〜てもいいですか, dan 〜なければなりません dalam situasi asrama LPK.",
    rubricHint: "Penilaian Sensei: konjugasi bentuk -te & -nai (50%), kewajaran konteks asrama (30%), ejaan (20%).",
    samplePlaceholder: "A: すみません、窓を開けてもいいですか。\nB: はい、どうぞ...",
  },
  {
    id: "lpk-pr-3",
    stageNum: 3,
    title: "PR 3 · Laporan Horenso & Keselamatan K3 Pabrik",
    chapterRange: "Bab 18–25 · IM Japan",
    instructionId:
      "Tulis laporan singkat (Horenso) kepada atasan Jepang ketika menemukan mesin berbunyi aneh atau bahan baku hampir habis di lini produksi.",
    rubricHint: "Penilaian Sensei: pembuka sopan 申し訳ありません/失礼します (30%), kejelasan situasi (40%), kosakata K3/kerja (30%).",
    samplePlaceholder: "お疲れ様です。班長、今よろしいでしょうか。3番の機械から変な音がしています...",
  },
  {
    id: "lpk-pr-4",
    stageNum: 4,
    title: "PR 4 · Karangan Motivasi Kerja di Jepang (志望動機)",
    chapterRange: "Review Bab 1–25 · JFT A2",
    instructionId:
      "Tulis 1 paragraf (6–8 kalimat) alasanmu ingin bekerja di Jepang, keahlian yang ingin dipelajari, dan target setelah pulang ke Indonesia.",
    rubricHint: "Penilaian Sensei: alur logis (35%), variasi pola 〜たい・〜と思います・〜ために (40%), kejelasan makna (25%).",
    samplePlaceholder: "私が日本で働きたい理由は、日本の高い技術と安全管理を学びたいからです...",
  },
];

export const LPK_QUIZ_PACKS: readonly LpkQuizPack[] = [
  {
    id: "lpk-uh-1",
    stageNum: 1,
    kind: "daily_quiz",
    title: "Ulangan Harian 1 (Bab 1–8)",
    chapterRange: "Bab 1–8",
    passingScore: 75,
    questions: [
      {
        id: "uh1-1",
        promptJa: "毎朝 6時（　）起きて、学校（　）行きます。",
        promptId: "Pilih pasangan partikel yang tepat:",
        options: ["に / へ", "で / を", "を / に", "が / で"],
        correctIndex: 0,
        explanationId: "Waktu spesifik memakai に (6時に), arah tujuan memakai へ (学校へ).",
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
        promptJa: "はし（　）ごはん（　）食べます。",
        promptId: "Pilih partikel alat & objek langsung:",
        options: ["で / を", "に / を", "で / が", "を / で"],
        correctIndex: 0,
        explanationId: "Alat makan memakai で (はしで), objek langsung memakai を (ごはんを).",
      },
      {
        id: "uh1-5",
        promptJa: "休みの日は どこ（　）行きませんでした。",
        promptId: "Pilih partikel untuk arti 'tidak pergi ke mana pun':",
        options: ["も", "へ", "に", "を"],
        correctIndex: 0,
        explanationId: "どこも + bentuk negatif = tidak ke mana pun.",
      },
    ],
  },
  {
    id: "lpk-uh-2",
    stageNum: 2,
    kind: "daily_quiz",
    title: "Ulangan Harian 2 (Bab 9–17)",
    chapterRange: "Bab 9–17",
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
        promptJa: "工場の中で たばこを（吸う）＿＿＿はいけません。",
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
        promptJa: "日本へ 技術を（習う）＿＿＿に行きます。",
        promptId: "Pilih bentuk tujuan V-masu + に行きます:",
        options: ["習い", "習う", "習って", "習った"],
        correctIndex: 0,
        explanationId: "Akar bentuk -masu (習います → 習い) + に行きます.",
      },
      {
        id: "uh2-5",
        promptJa: "あしたは 休みですから、早く（起きる）＿＿＿なくてもいいです。",
        promptId: "Pilih bentuk 'tidak perlu bangun pagi':",
        options: ["起き", "起か", "起きら", "起きた"],
        correctIndex: 0,
        explanationId: "Golongan 2: 起きる → 起きない → 起きなくてもいいです.",
      },
    ],
  },
  {
    id: "lpk-uh-3",
    stageNum: 3,
    kind: "daily_quiz",
    title: "Ulangan Harian 3 (Bab 18–25 · IM Japan)",
    chapterRange: "Bab 18–25",
    passingScore: 75,
    questions: [
      {
        id: "uh3-1",
        promptJa: "わたしは 日本へ（行く）＿＿＿ことがあります。",
        promptId: "Pilih bentuk pengalaman 'pernah pergi':",
        options: ["行った", "行く", "行って", "行き"],
        correctIndex: 0,
        explanationId: "Pola pengalaman memakai V-た + ことがあります → 行ったことがあります.",
      },
      {
        id: "uh3-2",
        promptJa: "仕事が終わって、同僚より先に帰るとき何と言いますか。",
        promptId: "Pilih aisatsu etika kerja Jepang yang wajib diucapkan:",
        options: ["お先に失礼します", "ただいま", "いらっしゃいませ", "いただきます"],
        correctIndex: 0,
        explanationId: "お先に失礼します (Permisi, saya pulang duluan) adalah salam wajib di pabrik/kantor Jepang.",
      },
      {
        id: "uh3-3",
        promptJa: "【立入禁止】と書いてあります。どういう意味ですか。",
        promptId: "Apa arti rambu K3【立入禁止】di pabrik?",
        options: ["Dilarang masuk", "Wajib pakai helm", "Pintu darurat", "Area istirahat"],
        correctIndex: 0,
        explanationId: "立入禁止 (たちいりきんし) = Dilarang masuk.",
      },
      {
        id: "uh3-4",
        promptJa: "雨が（降る）＿＿＿ら、試合は中止になります。",
        promptId: "Pilih bentuk pengandaian 〜たら dari 降る:",
        options: ["降った", "降るた", "降りた", "降って"],
        correctIndex: 0,
        explanationId: "V-た + ら: 降る → 降ったら (kalau turun hujan).",
      },
      {
        id: "uh3-5",
        promptJa: "ホウレンソウ (報告・連絡・相談) の中で、仕事が終わった後に上司へ伝えるのはどれですか。",
        promptId: "Dalam prinsip Horenso, melaporkan hasil pekerjaan yang selesai disebut...",
        options: ["報告 (Houkoku)", "相談 (Soudan)", "連絡 (Renraku)", "反省 (Hansei)"],
        correctIndex: 0,
        explanationId: "報告 (ほうこく) adalah melaporkan hasil/progres tugas kepada atasan.",
      },
    ],
  },
  {
    id: "lpk-ujian-akhir",
    stageNum: 4,
    kind: "final_exam",
    title: "Ujian Akhir Angkatan LPK (Komprehensif)",
    chapterRange: "Bab 1–25 · K3 · JFT A2",
    passingScore: 70,
    questions: [
      {
        id: "ua-1",
        promptJa: "きのう 電車の中に 傘を（忘れる）＿＿＿しまいました。",
        promptId: "Pilih bentuk penyesalan 'terlanjur lupa':",
        options: ["忘れて", "忘れる", "忘れた", "忘れ"],
        correctIndex: 0,
        explanationId: "V-て + しまいました menyatakan ketidaksengajaan/penyesalan.",
      },
      {
        id: "ua-2",
        promptJa: "来月から 日本の工場で（働く）＿＿＿つもりです。",
        promptId: "Pilih bentuk rencana 〜つもりです:",
        options: ["働く", "働いて", "働いた", "働き"],
        correctIndex: 0,
        explanationId: "Bentuk kamus + つもりです = berencana bekerja.",
      },
      {
        id: "ua-3",
        promptJa: "熱がありますから、きょうは早く（休む）＿＿＿ほうがいいですよ。",
        promptId: "Pilih bentuk saran positif 〜たほうがいい:",
        options: ["休んだ", "休む", "休んで", "休み"],
        correctIndex: 0,
        explanationId: "Saran positif memakai V-た + ほうがいいです.",
      },
      {
        id: "ua-4",
        promptJa: "【非常口】は どこですか。",
        promptId: "Apa arti kanji【非常口】?",
        options: ["Pintu keluar darurat", "Loket tiket", "Pintu masuk utama", "Ruang ganti"],
        correctIndex: 0,
        explanationId: "非常口 (ひじょうぐち) = pintu darurat.",
      },
      {
        id: "ua-5",
        promptJa: "A：「すみません、ちょっと手伝っていただけませんか。」\nB：「はい、（　　　）。」",
        promptId: "Pilih jawaban paling sopan untuk menyanggupi bantuan:",
        options: ["かしこまりました／いいですよ", "どういたしまして", "お先に失礼します", "ごちそうさまでした"],
        correctIndex: 0,
        explanationId: "かしこまりました / いいですよ digunakan untuk menerima permintaan tolong.",
      },
      {
        id: "ua-6",
        promptJa: "書類は 金曜日の17時（　　）出してください。",
        promptId: "Pilih partikel batas waktu ('paling lambat Jumat 17:00'):",
        options: ["までに", "まで", "から", "ながら"],
        correctIndex: 0,
        explanationId: "までに menandai batas tenggat akhir pengumpulan.",
      },
      {
        id: "ua-7",
        promptJa: "わたしは 日本語が少し（話す）＿＿＿ます。",
        promptId: "Pilih bentuk potensial ('bisa berbicara'):",
        options: ["話せ", "話され", "話させ", "話し"],
        correctIndex: 0,
        explanationId: "話す (golongan 1) → 話せる → 話せます.",
      },
      {
        id: "ua-8",
        promptJa: "機械を使う前に、必ず【安全確認】をしてください。",
        promptId: "Apa maksud【安全確認】?",
        options: ["Pengecekan keselamatan", "Pengiriman barang", "Istirahat makan siang", "Pembersihan asrama"],
        correctIndex: 0,
        explanationId: "安全確認 (あんぜんかくにん) = pengecekan keselamatan kerja.",
      },
      {
        id: "ua-9",
        promptJa: "【5S】の「整理・整頓」の意味として正しいのはどれですか。",
        promptId: "Apa arti Seiri & Seiton dalam budaya pabrik Jepang 5S?",
        options: ["Memilah barang perlu/tidak perlu & menata rapi di tempatnya", "Makan dan tidur tepat waktu", "Datang terlambat dan pulang cepat", "Membeli mesin baru setiap bulan"],
        correctIndex: 0,
        explanationId: "整理 (pilah) dan 整頓 (tata rapi) adalah 2 pilar pertama 5S.",
      },
      {
        id: "ua-10",
        promptJa: "工場でけがをしそうになったとき、すぐ誰に報告しますか。",
        promptId: "Jika hampir mengalami kecelakaan kerja (Hiyari-Hatto), tindakan tepat adalah...",
        options: ["Segera melapor kepada atasan / penanggung jawab (班長/上司)", "Diam saja supaya tidak dimarahi", "Pulang ke asrama tanpa izin", "Menunggu sampai bulan depan"],
        correctIndex: 0,
        explanationId: "Prinsip K3 & Horenso mewajibkan laporan segera (報告) agar kecelakaan nyata dicegah.",
      },
    ],
  },
];

export const LPK_LEARNING_STAGES: readonly LpkLearningStage[] = [
  {
    stageNum: 1,
    title: "Tahap 1 · Fondasi Bahasa & Partikel Inti",
    weeksLabel: "Minggu 1–4",
    chapterRange: "Bab 1–8",
    summaryId: "Kuasai Hiragana/Katakana, angka, jam, partikel dasar, dan kalimat sopan harian.",
    materialLinks: [
      { label: "Paket Pemula Bab 1–8", href: "/pemula" },
      { label: "Kanji Canvas N5", href: "/kanji" },
    ],
    homeworkId: "lpk-pr-1",
    quizId: "lpk-uh-1",
  },
  {
    stageNum: 2,
    title: "Tahap 2 · Konjugasi -te/-nai & Komunikasi Asrama",
    weeksLabel: "Minggu 5–8",
    chapterRange: "Bab 9–17",
    summaryId: "Kuasai bentuk -te, permintaan sopan, larangan, kewajiban, dan kosakata kehidupan di Jepang.",
    materialLinks: [
      { label: "Paket Pemula Bab 9–17", href: "/pemula" },
      { label: "Flashcard Kotoba FSRS", href: "/kotoba" },
    ],
    homeworkId: "lpk-pr-2",
    quizId: "lpk-uh-2",
  },
  {
    stageNum: 3,
    title: "Tahap 3 · Budaya Kerja Jepang, K3/5S & Horenso",
    weeksLabel: "Minggu 9–12",
    chapterRange: "Bab 18–25 · IM Japan",
    summaryId: "Persiapan mental kerja pabrik: Aisatsu, 5S, rambu K3, Horenso, dan bentuk biasa/pengandaian.",
    materialLinks: [
      { label: "Kyoukasho IM Japan (25 Bab)", href: "/im-japan" },
      { label: "Bank Bunpou N5–N4", href: "/bunpou" },
    ],
    homeworkId: "lpk-pr-3",
    quizId: "lpk-uh-3",
  },
  {
    stageNum: 4,
    title: "Tahap 4 · Ujian Akhir Angkatan & Siap CBT JFT-Basic",
    weeksLabel: "Minggu 13–16",
    chapterRange: "Komprehensif · JFT A2",
    summaryId: "Latihan karangan motivasi kerja, Ujian Akhir Angkatan LPK, dan pemantapan CBT 250 poin.",
    materialLinks: [
      { label: "Simulasi CBT JFT-Basic (250pt)", href: "/jft-basic" },
      { label: "Tryout Resmi JLPT N4 (180pt)", href: "/simulasi?tab=n4_tryout" },
    ],
    homeworkId: "lpk-pr-4",
    quizId: "lpk-ujian-akhir",
  },
];
