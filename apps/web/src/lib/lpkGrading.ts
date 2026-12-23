import { LPK_HOMEWORK_TASKS, LPK_QUIZ_PACKS } from "@/data/lpkCurriculumData";

export type LpkRecordItemType = "homework" | "daily_quiz" | "final_exam";

export const CUSTOM_HOMEWORK_PREFIX = "lpk-pr-custom-";

export function isCustomHomeworkId(itemId: string): boolean {
  return itemId.startsWith(CUSTOM_HOMEWORK_PREFIX);
}

/**
 * Generates a safe, URL/DB-friendly custom homework ID matching /^[a-z0-9-]{4,64}$/.
 */
export function buildCustomHomeworkId(title: string, nonce?: string): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 28);
  const suffix = (nonce ?? Date.now().toString(36).slice(-5))
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 6);
  const base = slug || "tugas";
  return `${CUSTOM_HOMEWORK_PREFIX}${base}-${suffix || "1"}`;
}

/**
 * Encodes a custom manual homework title & note into submissionText for clean storage.
 */
export function encodeCustomHomeworkSubmission(title: string, note: string): string {
  const cleanTitle = title.trim().replace(/[\r\n\]]+/g, " ").slice(0, 120);
  const cleanNote = note.trim().slice(0, 3500);
  return cleanNote ? `[PR Manual: ${cleanTitle}]\n${cleanNote}` : `[PR Manual: ${cleanTitle}]`;
}

/**
 * Extracts the human-readable title of a custom manual homework from its submissionText.
 */
export function extractCustomHomeworkTitle(rec: Pick<LpkStudentRecord, "itemId" | "submissionText">): string {
  const text = rec.submissionText ?? "";
  const match = text.match(/^\[PR Manual:\s*([^\]]+)\]/);
  if (match && match[1]?.trim()) {
    return match[1].trim();
  }
  return rec.itemId.replace(CUSTOM_HOMEWORK_PREFIX, "PR Manual: ").replace(/-/g, " ");
}

export interface LpkStudentRecord {
  clerkUserId: string;
  clerkOrgId: string | null;
  studentName: string;
  studentEmail: string;
  itemType: LpkRecordItemType;
  itemId: string;
  submissionText: string | null;
  score: number | null;
  feedbackSensei: string | null;
  gradedBy: string | null;
  gradedAt: string | null;
  updatedAt: string;
}

export interface LpkCertificateRecord {
  clerkUserId: string;
  clerkOrgId: string | null;
  lpkName: string;
  lpkCity: string;
  officialStudentName: string;
  studentNis: string;
  cohortLabel: string;
  certificateNumber: string;
  directorName: string;
  senseiName: string;
  issuedDate: string;
  published: boolean;
  issuedBy: string | null;
  updatedAt: string;
}

export interface LpkGradeReport {
  prGradedCount: number;
  prTotalCount: number;
  customPrCount: number;
  prAverage: number;
  uhCompletedCount: number;
  uhTotalCount: number;
  uhAverage: number;
  finalExamScore: number | null;
  weightedFinalScore: number;
  letterGrade: "A" | "B" | "C" | "D";
  predicateLabel: string;
  passed: boolean;
  certificateNumber: string;
}

/**
 * Computes official LPK weighted score:
 * - PR (Homework — 4 standard Minna tasks + any custom manual PRs): 25%
 * - Ulangan Harian (3 packs): 35%
 * - Ujian Akhir: 40%
 * Pass criteria: weightedFinalScore >= 75 AND finalExamScore >= 70.
 */
export function computeLpkGradeReport(
  records: readonly LpkStudentRecord[],
  studentSeed: string
): LpkGradeReport {
  const byId = new Map(records.map((r) => [r.itemId, r]));

  const prScores: number[] = [];
  for (const hw of LPK_HOMEWORK_TASKS) {
    const rec = byId.get(hw.id);
    if (rec && typeof rec.score === "number") prScores.push(rec.score);
  }

  // Include custom/manual PRs created outside the 4 standard curriculum stages
  const customPrRecords = records.filter(
    (r) => r.itemType === "homework" && isCustomHomeworkId(r.itemId)
  );
  for (const rec of customPrRecords) {
    if (typeof rec.score === "number") prScores.push(rec.score);
  }

  const dailyQuizzes = LPK_QUIZ_PACKS.filter((p) => p.kind === "daily_quiz");
  const uhScores: number[] = [];
  for (const qz of dailyQuizzes) {
    const rec = byId.get(qz.id);
    if (rec && typeof rec.score === "number") uhScores.push(rec.score);
  }

  const finalRec = byId.get("lpk-ujian-akhir");
  const finalExamScore =
    finalRec && typeof finalRec.score === "number" ? finalRec.score : null;

  const prTotalCount = LPK_HOMEWORK_TASKS.length + customPrRecords.length;
  const prAverage =
    prTotalCount > 0
      ? Math.round(prScores.reduce((a, b) => a + b, 0) / prTotalCount)
      : 0;
  const uhAverage =
    dailyQuizzes.length > 0
      ? Math.round(uhScores.reduce((a, b) => a + b, 0) / dailyQuizzes.length)
      : 0;

  const weightedFinalScore = Math.round(
    prAverage * 0.25 + uhAverage * 0.35 + (finalExamScore ?? 0) * 0.4
  );

  let letterGrade: "A" | "B" | "C" | "D" = "D";
  let predicateLabel = "Perlu Remedial";
  if (weightedFinalScore >= 85) {
    letterGrade = "A";
    predicateLabel = "Sangat Baik (Siap Berangkat)";
  } else if (weightedFinalScore >= 75) {
    letterGrade = "B";
    predicateLabel = "Baik (Lulus Standar LPK)";
  } else if (weightedFinalScore >= 60) {
    letterGrade = "C";
    predicateLabel = "Cukup (Perlu Pemantapan)";
  }

  const passed =
    weightedFinalScore >= 75 && finalExamScore !== null && finalExamScore >= 70;

  // Deterministic certificate serial from user seed
  let hash = 0;
  for (let i = 0; i < studentSeed.length; i += 1) {
    hash = (hash * 31 + studentSeed.charCodeAt(i)) % 999999;
  }
  const code = String(Math.abs(hash)).padStart(6, "0");
  const year = new Date().getFullYear();

  return {
    prGradedCount: prScores.length,
    prTotalCount,
    customPrCount: customPrRecords.length,
    prAverage,
    uhCompletedCount: uhScores.length,
    uhTotalCount: dailyQuizzes.length,
    uhAverage,
    finalExamScore,
    weightedFinalScore,
    letterGrade,
    predicateLabel,
    passed,
    certificateNumber: `LPK-AIS-${year}-${code}`,
  };
}
