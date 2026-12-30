import type { JftQuestion, JftSectionId } from "@/data/jftBasicData";

export interface JftCbtSectionSpec {
  id: JftSectionId;
  label: string;
  shortLabel: string;
  jpLabel: string;
  questionCount: number;
  pointsPerQuestion: number;
  maxPoints: number;
}

export const JFT_CBT_DURATION_SECONDS = 60 * 60; // 60 minutes
export const JFT_CBT_BASE_BONUS = 10;
export const JFT_CBT_MAX_SCORE = 250;
export const JFT_SIMULATION_TARGET = 200;

export const JFT_CBT_SECTION_SPECS: readonly JftCbtSectionSpec[] = [
  {
    id: "moji_goi",
    label: "1. Huruf dan Kosakata",
    shortLabel: "Huruf dan Kosakata",
    jpLabel: "文字と語彙",
    questionCount: 15,
    pointsPerQuestion: 3,
    maxPoints: 45,
  },
  {
    id: "kaiwa",
    label: "2. Percakapan dan Ungkapan",
    shortLabel: "Percakapan",
    jpLabel: "会話と表現",
    questionCount: 15,
    pointsPerQuestion: 4,
    maxPoints: 60,
  },
  {
    id: "choukai",
    label: "3. Menyimak (Audio)",
    shortLabel: "Menyimak",
    jpLabel: "聴解",
    questionCount: 15,
    pointsPerQuestion: 4,
    maxPoints: 60,
  },
  {
    id: "dokkai",
    label: "4. Membaca",
    shortLabel: "Membaca",
    jpLabel: "読解",
    questionCount: 15,
    pointsPerQuestion: 5,
    maxPoints: 75,
  },
] as const;

function shuffleCopy<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

/**
 * Builds a 60-question JFT-Basic CBT exam (15 Huruf dan Kosakata, 15 Kaiwa, 15 Choukai, 15 Dokkai)
 * ordered by official section sequence, without mutating the source pool.
 */
export function buildJftCbtExam(
  pool: readonly JftQuestion[],
  rng: () => number = Math.random
): JftQuestion[] {
  const selected: JftQuestion[] = [];
  for (const spec of JFT_CBT_SECTION_SPECS) {
    const bySection = pool.filter((q) => q.section === spec.id);
    const shuffled = shuffleCopy(bySection, rng);
    // Sample at most one item from each recording or shared passage.
    const seen = new Set<string>();
    const unique = shuffled.filter((q) => {
      const stimulus = q.stimulusId || q.audioScriptJa || q.contextJa || q.id;
      if (seen.has(stimulus)) return false;
      seen.add(stimulus);
      return true;
    });
    const draw = unique.slice(0, spec.questionCount);
    if (draw.length < spec.questionCount) {
      draw.push(...shuffled.filter(q => !draw.includes(q)).slice(0, spec.questionCount - draw.length));
    }
    selected.push(...draw);
  }
  return selected;
}

export interface JftCbtSectionScore {
  id: JftSectionId;
  label: string;
  shortLabel: string;
  percentage: number;
  correct: number;
  total: number;
  pointsPerQuestion: number;
  points: number;
  maxPoints: number;
}

export interface JftCbtScoreResult {
  sectionScores: JftCbtSectionScore[];
  baseBonus: number;
  totalScore: number;
  maxScore: number;
  targetScore: number;
  targetReached: boolean;
  totalCorrect: number;
  totalQuestions: number;
}

export function summarizeJftSections(
  questions: readonly Pick<JftQuestion, "id" | "section" | "correctAnswer">[],
  answers: Readonly<Record<string, string>>
) {
  return JFT_CBT_SECTION_SPECS.map((spec) => {
    const items = questions.filter((q) => q.section === spec.id);
    const correct = items.filter((q) => answers[q.id] === q.correctAnswer).length;
    const total = items.length;
    return {
      ...spec, correct, total,
      percentage: total ? Math.round((correct / total) * 100) : 0,
    };
  });
}

/**
 * Internal 250-point JFT-Basic CBT scoring:
 * (moji * 3) + (kaiwa * 4) + (choukai * 4) + (dokkai * 5) + 10 = max 250.
 * Practice target >= 200 / 250.
 */
export function scoreJftCbtExam(
  questions: readonly JftQuestion[],
  answers: Readonly<Record<string, string>>
): JftCbtScoreResult {
  const sectionScores = summarizeJftSections(questions, answers).map((section) => ({
    ...section,
    points: section.correct * section.pointsPerQuestion,
    maxPoints: section.total * section.pointsPerQuestion,
  }));

  const earnedPoints = sectionScores.reduce((sum, s) => sum + s.points, 0);
  // The 50-question simulation has 200 raw points. Preserve the intensive scale.
  const rawMax = sectionScores.reduce((sum, s) => sum + s.maxPoints, 0);
  const weighted = questions.length === 50 && rawMax > 0
    ? Math.round(earnedPoints * (JFT_CBT_MAX_SCORE - JFT_CBT_BASE_BONUS) / rawMax)
    : earnedPoints;
  const totalScore = Math.min(JFT_CBT_MAX_SCORE, weighted + JFT_CBT_BASE_BONUS);
  const totalCorrect = sectionScores.reduce((sum, s) => sum + s.correct, 0);

  return {
    sectionScores,
    baseBonus: JFT_CBT_BASE_BONUS,
    totalScore,
    maxScore: JFT_CBT_MAX_SCORE,
    targetScore: JFT_SIMULATION_TARGET,
    targetReached: totalScore >= JFT_SIMULATION_TARGET,
    totalCorrect,
    totalQuestions: questions.length,
  };
}

export function formatCbtTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
