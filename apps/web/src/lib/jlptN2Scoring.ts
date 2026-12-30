export type JlptN2SessionId = "gengo" | "dokkai" | "choukai";

export interface JlptN2InfoTableRow {
  course: string;
  schedule: string;
  target: string;
  fee: string;
  note: string;
}

export interface JlptN2Question {
  id: string;
  session: JlptN2SessionId;
  mondaiLabel: string;
  contextJa?: string;
  audioScriptJa?: string;
  showInfoTable?: boolean;
  promptJa: string;
  promptId: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanationId: string;
}

export const JLPT_N2_DURATION_SECONDS = 155 * 60; // 105m + 50m = 155 minutes
export const JLPT_N2_MAX_SCORE = 180;
export const JLPT_N2_PASS_TOTAL = 90;
export const JLPT_N2_SECTION_MAX = 60;
export const JLPT_N2_SECTION_PASS = 19;

export interface JlptN2SectionScore {
  id: JlptN2SessionId;
  label: string;
  correct: number;
  total: number;
  score: number;
  maxScore: number;
  passed: boolean;
}

export interface JlptN2ScoreResult {
  sections: JlptN2SectionScore[];
  totalScore: number;
  maxScore: number;
  totalCorrect: number;
  totalQuestions: number;
  passed: boolean;
}

/**
 * Official JLPT N2 180-point scoring:
 * - Gengo Chishiki (Moji/Goi/Bunpou): 0..60 (min 19)
 * - Dokkai: 0..60 (min 19)
 * - Choukai: 0..60 (min 19)
 * - Total: 0..180 (min 90 AND all 3 sections >= 19)
 */
export function scoreJlptN2Tryout(
  questions: readonly JlptN2Question[],
  answers: Readonly<Record<string, string>>
): JlptN2ScoreResult {
  const specs: ReadonlyArray<{ id: JlptN2SessionId; label: string }> = [
    { id: "gengo", label: "言語知識（文字・語彙・文法）" },
    { id: "dokkai", label: "読解（Membaca）" },
    { id: "choukai", label: "聴解（Menyimak）" },
  ];

  const sections: JlptN2SectionScore[] = specs.map((spec) => {
    const qs = questions.filter((q) => q.session === spec.id);
    const correct = qs.filter((q) => answers[q.id] === q.correctAnswer).length;
    const score =
      qs.length > 0 ? Math.round((correct / qs.length) * JLPT_N2_SECTION_MAX) : 0;
    return {
      id: spec.id,
      label: spec.label,
      correct,
      total: qs.length,
      score,
      maxScore: JLPT_N2_SECTION_MAX,
      passed: score >= JLPT_N2_SECTION_PASS,
    };
  });

  const totalScore = sections.reduce((sum, s) => sum + s.score, 0);
  const totalCorrect = sections.reduce((sum, s) => sum + s.correct, 0);
  const allSectionsPassed = sections.every((s) => s.passed);
  const passed = totalScore >= JLPT_N2_PASS_TOTAL && allSectionsPassed;

  return {
    sections,
    totalScore,
    maxScore: JLPT_N2_MAX_SCORE,
    totalCorrect,
    totalQuestions: questions.length,
    passed,
  };
}

export function formatN2Timer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
