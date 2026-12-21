export type PlacementGroup = "kana" | "kosakata" | "pola_kalimat";

export interface PlacementQuestion {
  id: string;
  group: PlacementGroup;
  promptJa: string;
  promptId: string;
  options: string[];
  correctAnswer: string;
}

export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  // Group 1: Kana (4 soal)
  {
    id: "pl-k1",
    group: "kana",
    promptJa: "あさ",
    promptId: "Bagaimana cara membaca hiragana ini?",
    options: ["asa", "aka", "ata", "ana"],
    correctAnswer: "asa",
  },
  {
    id: "pl-k2",
    group: "kana",
    promptJa: "つくえ",
    promptId: "Bagaimana cara membaca hiragana ini?",
    options: ["tsukue", "sukue", "chikue", "tekue"],
    correctAnswer: "tsukue",
  },
  {
    id: "pl-k3",
    group: "kana",
    promptJa: "ホテル",
    promptId: "Bagaimana cara membaca katakana ini?",
    options: ["hoteru", "hotaru", "hoshiru", "koteru"],
    correctAnswer: "hoteru",
  },
  {
    id: "pl-k4",
    group: "kana",
    promptJa: "コーヒー",
    promptId: "Bagaimana cara membaca katakana ini?",
    options: ["koohii", "kokii", "yuuhii", "koorii"],
    correctAnswer: "koohii",
  },

  // Group 2: Kosakata (4 soal)
  {
    id: "pl-v1",
    group: "kosakata",
    promptJa: "図書館（としょかん）",
    promptId: "Apa arti kosakata ini?",
    options: ["Perpustakaan", "Stasiun", "Rumah sakit", "Kantor pos"],
    correctAnswer: "Perpustakaan",
  },
  {
    id: "pl-v2",
    group: "kosakata",
    promptJa: "毎日（まいにち）",
    promptId: "Apa arti kosakata ini?",
    options: ["Setiap hari", "Besok", "Kemarin", "Minggu depan"],
    correctAnswer: "Setiap hari",
  },
  {
    id: "pl-v3",
    group: "kosakata",
    promptJa: "予約（よやく）",
    promptId: "Apa arti kosakata ini?",
    options: ["Reservasi / pemesanan", "Perjalanan", "Istirahat", "Pertanyaan"],
    correctAnswer: "Reservasi / pemesanan",
  },
  {
    id: "pl-v4",
    group: "kosakata",
    promptJa: "変更（へんこう）",
    promptId: "Apa arti kosakata ini?",
    options: ["Perubahan", "Pengiriman", "Persiapan", "Pengalaman"],
    correctAnswer: "Perubahan",
  },

  // Group 3: Pola Kalimat (4 soal)
  {
    id: "pl-g1",
    group: "pola_kalimat",
    promptJa: "あした学校（　）行きます。",
    promptId: "Pilih partikel yang tepat untuk tujuan pergi.",
    options: ["に", "で", "を", "が"],
    correctAnswer: "に",
  },
  {
    id: "pl-g2",
    group: "pola_kalimat",
    promptJa: "図書館（　）本を読みます。",
    promptId: "Pilih partikel yang tepat untuk lokasi aktivitas membaca.",
    options: ["で", "に", "へ", "は"],
    correctAnswer: "で",
  },
  {
    id: "pl-g3",
    group: "pola_kalimat",
    promptJa: "今、漢字を書いて（　）。",
    promptId: "Lengkapi kalimat untuk menyatakan 'sedang menulis'.",
    options: ["います", "あります", "します", "きます"],
    correctAnswer: "います",
  },
  {
    id: "pl-g4",
    group: "pola_kalimat",
    promptJa: "会議は金曜日に変更（　）。",
    promptId: "Lengkapi kalimat pengumuman 'diputuskan berubah ke hari Jumat'.",
    options: ["になりました", "にしました", "ています", "たいです"],
    correctAnswer: "になりました",
  },
];

export interface GroupRecommendation {
  group: PlacementGroup;
  label: string;
  correct: number;
  total: number;
  tier: "dasar" | "terbimbing" | "lanjut";
  recommendation: string;
}

export function evaluatePlacement(answers: Record<string, string>): GroupRecommendation[] {
  const groups: Array<{ group: PlacementGroup; label: string }> = [
    { group: "kana", label: "Kana (Hiragana & Katakana)" },
    { group: "kosakata", label: "Kosakata (Kotoba)" },
    { group: "pola_kalimat", label: "Pola Kalimat (Bunpou)" },
  ];

  return groups.map(({ group, label }) => {
    const qs = PLACEMENT_QUESTIONS.filter((q) => q.group === group);
    const correct = qs.filter((q) => answers[q.id] === q.correctAnswer).length;

    if (correct <= 1) {
      return {
        group,
        label,
        correct,
        total: qs.length,
        tier: "dasar",
        recommendation: "Mulai dari dasar (pengenalan perlahan + kartu FSRS harian).",
      };
    }
    if (correct <= 3) {
      return {
        group,
        label,
        correct,
        total: qs.length,
        tier: "terbimbing",
        recommendation: "Latihan terbimbing (langsung masuk Unit 04 & latihan 15 menit).",
      };
    }
    return {
      group,
      label,
      correct,
      total: qs.length,
      tier: "lanjut",
      recommendation: "Coba materi berikutnya (siap eksplorasi N4/N3 & Kanji Canvas).",
    };
  });
}
