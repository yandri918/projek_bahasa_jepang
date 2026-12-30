import { PEMULA_FUKUSHUU_EXAMS, type FukushuuQuestion } from "@/data/pemulaFukushuuData";
import { PEMULA_FUKUSHUU_BOOK2_EXAMS } from "@/data/pemulaFukushuu2Data";
import { coreQuestions } from "./jftCoreQuestions";
import { japaneseQuestion } from "./jftJapanese";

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

function fromFukushuu(prefix: string, items: readonly FukushuuQuestion[]): LpkQuizQuestion[] {
  return items.map((q, idx) => ({
    id: `${prefix}-${idx + 1}`,
    promptJa: q.promptJa,
    promptId: q.promptId,
    options: [
      q.options[0] ?? "",
      q.options[1] ?? "",
      q.options[2] ?? "",
      q.options[3] ?? "",
    ],
    correctIndex: q.answerIndex,
    explanationId: q.explanationId,
  }));
}

const fuk1To8 = PEMULA_FUKUSHUU_EXAMS.find((e) => e.id === "fuk-1-8")?.questions ?? [];
const fuk9To17 = PEMULA_FUKUSHUU_EXAMS.find((e) => e.id === "fuk-9-17")?.questions ?? [];
const fuk18To25 = PEMULA_FUKUSHUU_EXAMS.find((e) => e.id === "fuk-18-25")?.questions ?? [];
const fuk2Final = PEMULA_FUKUSHUU_BOOK2_EXAMS.find((e) => e.id === "fuk2-26-50")?.questions ?? [];

const jftExtra15: LpkQuizQuestion[] = coreQuestions.map(japaneseQuestion).filter(
  (q) =>
    q.section !== "choukai" &&
    q.options.length === 4 &&
    !q.showCouponTable &&
    Boolean(q.contextJa)
)
  .slice(0, 15)
  .map((q, idx) => ({
    id: `ua-jft-${idx + 1}`,
    promptJa: q.contextJa ?? "",
    promptId: q.promptJa,
    options: [q.options[0], q.options[1], q.options[2], q.options[3]],
    correctIndex: Math.max(0, q.options.indexOf(q.correctAnswer)),
    explanationId: q.explanationId,
  }));

export const LPK_QUIZ_PACKS: readonly LpkQuizPack[] = [
  {
    id: "lpk-uh-1",
    stageNum: 1,
    kind: "daily_quiz",
    title: "Ulangan Harian 1 (Minna I · Bab 1–8)",
    chapterRange: "Minna I · Bab 1–8 · 20 Soal",
    passingScore: 75,
    questions: fromFukushuu("uh1", fuk1To8),
  },
  {
    id: "lpk-uh-2",
    stageNum: 2,
    kind: "daily_quiz",
    title: "Ulangan Harian 2 (Minna I · Bab 9–25)",
    chapterRange: "Minna I · Bab 9–25 · 20 Soal",
    passingScore: 75,
    questions: fromFukushuu("uh2", [...fuk9To17.slice(0, 10), ...fuk18To25.slice(0, 10)]),
  },
  {
    id: "lpk-uh-3",
    stageNum: 3,
    kind: "daily_quiz",
    title: "Ulangan Harian 3 (Minna II · Bab 26–50)",
    chapterRange: "Minna II · Bab 26–50 · 20 Soal",
    passingScore: 75,
    questions: fromFukushuu("uh3", fuk2Final),
  },
  {
    id: "lpk-ujian-akhir",
    stageNum: 4,
    kind: "final_exam",
    title: "Ujian Akhir Angkatan LPK (Fokus JFT-Basic A2)",
    chapterRange: "Minna I–II & JFT-Basic A2 · 25 Soal",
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
      ...jftExtra15,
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
      { label: "Latihan Menulis Kanji N5", href: "/kanji" },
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
      { label: "Minna I Bab 13–25 & Pengulangan", href: "/pemula" },
      { label: "Kartu Kosakata kartu hafalan", href: "/kotoba" },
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
      { label: "Ujian Pengulangan Minna II (Bab 26–50)", href: "/pemula" },
      { label: "Tata Bahasa N4", href: "/bunpou" },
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
      "Pemantapan penuh JFT-Basic A2: bank 1.400 soal, Irodori A2, Marugoto 494 Kanji, Ujian Akhir LPK, dan Simulasi CBT 250 Poin.",
    materialLinks: [
      { label: "Bank 1.400 Soal & ujian berbasis komputer JFT-Basic (250pt)", href: "/jft-basic" },
      { label: "Simulasi JLPT N4 Sesuai Format Ujian", href: "/simulasi?tab=n4_tryout" },
    ],
    homeworkId: "lpk-pr-4",
    quizId: "lpk-ujian-akhir",
  },
];
