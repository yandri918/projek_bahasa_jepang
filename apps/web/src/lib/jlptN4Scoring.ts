export type JlptN4SessionId = "moji_goi" | "bunpou_dokkai" | "choukai";

export interface JlptN4InfoTableRow {
  event: string;
  dayTime: string;
  place: string;
  fee: string;
  note: string;
}

export interface JlptN4Question {
  id: string;
  session: JlptN4SessionId;
  mondaiLabel: string;
  contextJa?: string;
  audioScriptJa?: string;
  visualEmoji?: string;
  visualCaptionId?: string;
  showInfoTable?: boolean;
  promptJa: string;
  promptId: string;
  options: [string, string, string, string];
  correctAnswer: string;
  explanationId: string;
}

export const JLPT_N4_DURATION_SECONDS = 125 * 60; // 30 + 60 + 35 = 125 minutes
export const JLPT_N4_MAX_SCORE = 180;
export const JLPT_N4_PASS_TOTAL = 90;
export const JLPT_N4_MAX_GENGO_DOKKAI = 120;
export const JLPT_N4_PASS_GENGO_DOKKAI = 38;
export const JLPT_N4_MAX_CHOUKAI = 60;
export const JLPT_N4_PASS_CHOUKAI = 19;

export interface JlptN4ScoreResult {
  gengoDokkaiScore: number;
  gengoDokkaiMax: number;
  gengoDokkaiPassed: boolean;
  gengoDokkaiCorrect: number;
  gengoDokkaiTotal: number;
  choukaiScore: number;
  choukaiMax: number;
  choukaiPassed: boolean;
  choukaiCorrect: number;
  choukaiTotal: number;
  mojiGoiCorrect: number;
  mojiGoiTotal: number;
  bunpouDokkaiCorrect: number;
  bunpouDokkaiTotal: number;
  totalScore: number;
  maxScore: number;
  passed: boolean;
}

/**
 * Official JLPT N4 180-point scoring:
 * - Gengo Chishiki (Moji/Goi/Bunpou) + Dokkai: 0..120 (min 38 to pass)
 * - Choukai: 0..60 (min 19 to pass)
 * - Total: 0..180 (min 90 AND both sectional thresholds met)
 */
export function scoreJlptN4Tryout(
  questions: readonly JlptN4Question[],
  answers: Readonly<Record<string, string>>
): JlptN4ScoreResult {
  const mojiQs = questions.filter((q) => q.session === "moji_goi");
  const bunpouQs = questions.filter((q) => q.session === "bunpou_dokkai");
  const choukaiQs = questions.filter((q) => q.session === "choukai");

  const mojiGoiCorrect = mojiQs.filter((q) => answers[q.id] === q.correctAnswer).length;
  const bunpouDokkaiCorrect = bunpouQs.filter((q) => answers[q.id] === q.correctAnswer).length;
  const choukaiCorrect = choukaiQs.filter((q) => answers[q.id] === q.correctAnswer).length;

  const gengoDokkaiCorrect = mojiGoiCorrect + bunpouDokkaiCorrect;
  const gengoDokkaiTotal = mojiQs.length + bunpouQs.length;
  const choukaiTotal = choukaiQs.length;

  const gengoDokkaiScore =
    gengoDokkaiTotal > 0
      ? Math.round((gengoDokkaiCorrect / gengoDokkaiTotal) * JLPT_N4_MAX_GENGO_DOKKAI)
      : 0;
  const choukaiScore =
    choukaiTotal > 0
      ? Math.round((choukaiCorrect / choukaiTotal) * JLPT_N4_MAX_CHOUKAI)
      : 0;

  const totalScore = gengoDokkaiScore + choukaiScore;
  const gengoDokkaiPassed = gengoDokkaiScore >= JLPT_N4_PASS_GENGO_DOKKAI;
  const choukaiPassed = choukaiScore >= JLPT_N4_PASS_CHOUKAI;
  const passed =
    totalScore >= JLPT_N4_PASS_TOTAL && gengoDokkaiPassed && choukaiPassed;

  return {
    gengoDokkaiScore,
    gengoDokkaiMax: JLPT_N4_MAX_GENGO_DOKKAI,
    gengoDokkaiPassed,
    gengoDokkaiCorrect,
    gengoDokkaiTotal,
    choukaiScore,
    choukaiMax: JLPT_N4_MAX_CHOUKAI,
    choukaiPassed,
    choukaiCorrect,
    choukaiTotal,
    mojiGoiCorrect,
    mojiGoiTotal: mojiQs.length,
    bunpouDokkaiCorrect,
    bunpouDokkaiTotal: bunpouQs.length,
    totalScore,
    maxScore: JLPT_N4_MAX_SCORE,
    passed,
  };
}

export function formatN4Timer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
