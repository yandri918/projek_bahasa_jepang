export type OfficialTryoutSectionId =
  | "moji_goi"
  | "bunpou_dokkai"
  | "gengo"
  | "dokkai"
  | "choukai";

export interface OfficialInfoTableRow {
  col1: string;
  col2: string;
  col3: string;
  col4: string;
  col5: string;
}

export interface OfficialTryoutQuestion {
  id: string;
  session: OfficialTryoutSectionId;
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

export interface OfficialTryoutConfig {
  level: 5 | 3 | 1;
  title: string;
  subtitle: string;
  storageKey: string;
  durationMinutes: number;
  passTotal: number;
  scoringMode: "two_bucket_120_60" | "three_bucket_60_60_60";
  infoTableTitle: string;
  infoTableHeaders: [string, string, string, string, string];
  infoTableRows: readonly OfficialInfoTableRow[];
  sessions: ReadonlyArray<{
    id: OfficialTryoutSectionId;
    title: string;
    shortTitle: string;
    jpTitle: string;
    startIndex: number;
    count: number;
  }>;
  questions: readonly OfficialTryoutQuestion[];
}

export interface OfficialBucketScore {
  id: string;
  label: string;
  correct: number;
  total: number;
  score: number;
  maxScore: number;
  minPass: number;
  passed: boolean;
}

export interface OfficialTryoutScoreResult {
  buckets: OfficialBucketScore[];
  totalScore: number;
  maxScore: number;
  passTotal: number;
  totalCorrect: number;
  totalQuestions: number;
  passed: boolean;
}

/**
 * Official JLPT 180-point scoring:
 * - N5/N4 ("two_bucket_120_60"): Gengo+Dokkai 120pt (min 38) + Choukai 60pt (min 19); pass total N5>=80, N4>=90
 * - N3/N2 ("three_bucket_60_60_60"): Gengo 60pt + Dokkai 60pt + Choukai 60pt (min 19 each); pass total N3>=95, N2>=90
 */
export function scoreOfficialTryout(
  config: Pick<OfficialTryoutConfig, "scoringMode" | "passTotal" | "questions">,
  answers: Readonly<Record<string, string>>
): OfficialTryoutScoreResult {
  const qs = config.questions;

  const buckets: OfficialBucketScore[] =
    config.scoringMode === "two_bucket_120_60"
      ? (() => {
          const gdQs = qs.filter((q) => q.session !== "choukai");
          const ckQs = qs.filter((q) => q.session === "choukai");
          const gdCorrect = gdQs.filter((q) => answers[q.id] === q.correctAnswer).length;
          const ckCorrect = ckQs.filter((q) => answers[q.id] === q.correctAnswer).length;
          const gdScore = gdQs.length > 0 ? Math.round((gdCorrect / gdQs.length) * 120) : 0;
          const ckScore = ckQs.length > 0 ? Math.round((ckCorrect / ckQs.length) * 60) : 0;
          return [
            {
              id: "gengo_dokkai",
              label: "言語知識（文字・語彙・文法）+ 読解",
              correct: gdCorrect,
              total: gdQs.length,
              score: gdScore,
              maxScore: 120,
              minPass: 38,
              passed: gdScore >= 38,
            },
            {
              id: "choukai",
              label: "聴解（Menyimak）",
              correct: ckCorrect,
              total: ckQs.length,
              score: ckScore,
              maxScore: 60,
              minPass: 19,
              passed: ckScore >= 19,
            },
          ];
        })()
      : (
          [
            { id: "gengo", label: "言語知識（文字・語彙・文法）" },
            { id: "dokkai", label: "読解（Membaca）" },
            { id: "choukai", label: "聴解（Menyimak）" },
          ] as const
        ).map((spec) => {
          const secQs = qs.filter((q) => q.session === spec.id);
          const correct = secQs.filter((q) => answers[q.id] === q.correctAnswer).length;
          const score = secQs.length > 0 ? Math.round((correct / secQs.length) * 60) : 0;
          return {
            id: spec.id,
            label: spec.label,
            correct,
            total: secQs.length,
            score,
            maxScore: 60,
            minPass: 19,
            passed: score >= 19,
          };
        });

  const totalScore = buckets.reduce((sum, b) => sum + b.score, 0);
  const totalCorrect = buckets.reduce((sum, b) => sum + b.correct, 0);
  const passed =
    totalScore >= config.passTotal && buckets.every((b) => b.passed);

  return {
    buckets,
    totalScore,
    maxScore: 180,
    passTotal: config.passTotal,
    totalCorrect,
    totalQuestions: qs.length,
    passed,
  };
}

export function formatOfficialTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
