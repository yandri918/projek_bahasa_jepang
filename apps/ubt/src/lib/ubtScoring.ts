import type { UbtQuestion, UbtScoreResult, UbtSection, UbtTrack } from "./types";

export const SECTION_LABELS: Record<UbtSection, string> = {
  moji_goi: "Moji & Goi (Kosakata/Kanji)",
  kaiwa: "Kaiwa & Hyogen (Tata Bahasa/Ungkapan)",
  dokkai: "Dokkai (Membaca)",
  choukai: "Choukai (Menyimak)",
  pemula: "Dasar & Pemula (N5 / Minna I)",
  lanjutan: "Lanjutan (N4 / Minna II / Challenge)",
};

export function scoreUbtAttempt(
  questions: UbtQuestion[],
  answers: Record<string, string>,
  track: UbtTrack
): UbtScoreResult {
  const sectionStats: Record<UbtSection, { total: number; correct: number }> = {
    moji_goi: { total: 0, correct: 0 },
    kaiwa: { total: 0, correct: 0 },
    dokkai: { total: 0, correct: 0 },
    choukai: { total: 0, correct: 0 },
    pemula: { total: 0, correct: 0 },
    lanjutan: { total: 0, correct: 0 },
  };

  let answeredCount = 0;
  let correctCount = 0;

  for (const q of questions) {
    const picked = answers[q.id];
    sectionStats[q.section].total += 1;
    if (picked) answeredCount += 1;
    if (picked && picked === q.correctAnswer) {
      correctCount += 1;
      sectionStats[q.section].correct += 1;
    }
  }

  const totalQuestions = questions.length;
  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const scaledScore250 = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 250) : 0;

  let cefrBand: UbtScoreResult["cefrBand"] = "Belum Lulus (<A1)";
  if (scaledScore250 >= 200) cefrBand = "A2.2 (Lulus Standar SSW)";
  else if (scaledScore250 >= 175) cefrBand = "A2.1 (Dasar Lanjutan)";
  else if (scaledScore250 >= 145) cefrBand = "A1 (Dasar)";

  const passedJft = track === "jft" ? scaledScore250 >= 200 : percentage >= 70;

  return {
    totalQuestions,
    answeredCount,
    correctCount,
    percentage,
    scaledScore250,
    cefrBand,
    passedJft,
    sectionStats,
  };
}
