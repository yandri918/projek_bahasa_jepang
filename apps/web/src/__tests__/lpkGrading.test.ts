import { describe, expect, it } from "vitest";
import { GET, POST } from "@/app/api/lpk/records/route";
import { POST as generateQuizPost } from "@/app/api/lpk/generate-quiz/route";
import {
  GET as certGet,
  POST as certPost,
} from "@/app/api/lpk/certificate/route";
import {
  LPK_HOMEWORK_TASKS,
  LPK_LEARNING_STAGES,
  LPK_QUIZ_PACKS,
} from "@/data/lpkCurriculumData";
import {
  buildCustomHomeworkId,
  computeLpkGradeReport,
  encodeCustomHomeworkSubmission,
  extractCustomHomeworkTitle,
  isCustomHomeworkId,
  type LpkStudentRecord,
} from "@/lib/lpkGrading";
import { generateDynamicLpkQuizPack } from "@/lib/lpkQuizGenerator";

describe("LPK Curriculum, Grading Engine & API Auth", () => {
  it("validates 4 learning stages, 4 PR tasks, 3 daily quizzes (20Q each), and 1 final exam (25Q)", () => {
    expect(LPK_LEARNING_STAGES).toHaveLength(4);
    expect(LPK_HOMEWORK_TASKS).toHaveLength(4);
    expect(LPK_QUIZ_PACKS).toHaveLength(4);

    for (const qz of LPK_QUIZ_PACKS) {
      if (qz.kind === "daily_quiz") {
        expect(qz.questions).toHaveLength(20);
      } else {
        expect(qz.questions).toHaveLength(25);
      }
      for (const q of qz.questions) {
        expect(q.options).toHaveLength(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
      }
    }
  });

  it("computes weighted 25% PR + 35% UH + 40% Final Exam grade & pass status", () => {
    const mk = (itemId: string, itemType: LpkStudentRecord["itemType"], score: number): LpkStudentRecord => ({
      clerkUserId: "user_1",
      clerkOrgId: "org_lpk_1",
      studentName: "Ali",
      studentEmail: "ali@example.com",
      itemType,
      itemId,
      submissionText: "ok",
      score,
      feedbackSensei: "Bagus",
      gradedBy: "Sensei",
      gradedAt: "2026-12-23T00:00:00Z",
      updatedAt: "2026-12-23T00:00:00Z",
    });

    const records: LpkStudentRecord[] = [
      mk("lpk-pr-1", "homework", 90),
      mk("lpk-pr-2", "homework", 80),
      mk("lpk-pr-3", "homework", 90),
      mk("lpk-pr-4", "homework", 100), // avg = 90 -> 22.5
      mk("lpk-uh-1", "daily_quiz", 80),
      mk("lpk-uh-2", "daily_quiz", 80),
      mk("lpk-uh-3", "daily_quiz", 80), // avg = 80 -> 28.0
      mk("lpk-ujian-akhir", "final_exam", 90), // 90 -> 36.0 => total = 86.5 -> 87 (A)
    ];

    const report = computeLpkGradeReport(records, "user_1");
    expect(report.prAverage).toBe(90);
    expect(report.uhAverage).toBe(80);
    expect(report.finalExamScore).toBe(90);
    expect(report.weightedFinalScore).toBe(87);
    expect(report.letterGrade).toBe("A");
    expect(report.passed).toBe(true);
    expect(report.certificateNumber).toMatch(/^LPK-AIS-\d{4}-\d{6}$/);
  });

  it("includes custom manual PRs outside the 4 standard stages in the PR average and transcript helpers", () => {
    const customId = buildCustomHomeworkId("PR Tambahan: Kanji Bab 15", "abc12");
    expect(isCustomHomeworkId(customId)).toBe(true);
    expect(customId).toMatch(/^[a-z0-9-]{4,64}$/);

    const encoded = encodeCustomHomeworkSubmission(
      "PR Tambahan: Kanji Bab 15",
      "[Input Manual · PR Kertas / Buku Tulis]"
    );
    expect(
      extractCustomHomeworkTitle({ itemId: customId, submissionText: encoded })
    ).toBe("PR Tambahan: Kanji Bab 15");

    const mk = (
      itemId: string,
      itemType: LpkStudentRecord["itemType"],
      score: number,
      submissionText = "ok"
    ): LpkStudentRecord => ({
      clerkUserId: "user_1",
      clerkOrgId: "org_lpk_1",
      studentName: "Ali",
      studentEmail: "ali@example.com",
      itemType,
      itemId,
      submissionText,
      score,
      feedbackSensei: "Bagus",
      gradedBy: "Sensei",
      gradedAt: "2026-12-23T00:00:00Z",
      updatedAt: "2026-12-23T00:00:00Z",
    });

    const records: LpkStudentRecord[] = [
      mk("lpk-pr-1", "homework", 80),
      mk("lpk-pr-2", "homework", 80),
      mk("lpk-pr-3", "homework", 80),
      mk("lpk-pr-4", "homework", 80),
      mk(customId, "homework", 100, encoded), // 5 PRs total => (320+100)/5 = 84
      mk("lpk-uh-1", "daily_quiz", 80),
      mk("lpk-uh-2", "daily_quiz", 80),
      mk("lpk-uh-3", "daily_quiz", 80),
      mk("lpk-ujian-akhir", "final_exam", 80),
    ];

    const report = computeLpkGradeReport(records, "user_1");
    expect(report.customPrCount).toBe(1);
    expect(report.prTotalCount).toBe(5);
    expect(report.prGradedCount).toBe(5);
    expect(report.prAverage).toBe(84);
  });

  it("rejects unauthenticated requests to /api/lpk/records with 401", async () => {
    const getRes = await GET(new Request("http://localhost:3000/api/lpk/records?scope=me"));
    expect(getRes.status).toBe(401);

    const postRes = await POST(
      new Request("http://localhost:3000/api/lpk/records", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "submit", itemType: "homework", itemId: "lpk-pr-1", submissionText: "test" }),
      })
    );
    expect(postRes.status).toBe(401);

    const genRes = await generateQuizPost(
      new Request("http://localhost:3000/api/lpk/generate-quiz", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quizId: "lpk-uh-1", topicPrompt: "partikel" }),
      })
    );
    expect(genRes.status).toBe(401);

    const certGetRes = await certGet(
      new Request("http://localhost:3000/api/lpk/certificate")
    );
    expect(certGetRes.status).toBe(401);

    const certPostRes = await certPost(
      new Request("http://localhost:3000/api/lpk/certificate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lpkName: "LPK Sakura",
          officialStudentName: "AHMAD FAUZI",
          certificateNumber: "LPK-2026-001",
          published: true,
        }),
      })
    );
    expect(certPostRes.status).toBe(401);
  });

  it("generates dynamic non-static 20Q daily quizzes and 25Q final exams with unique pack codes", () => {
    const uh1A = generateDynamicLpkQuizPack("lpk-uh-1", { seed: "seed-alpha" });
    const uh1B = generateDynamicLpkQuizPack("lpk-uh-1", { seed: "seed-beta" });
    const uh3 = generateDynamicLpkQuizPack("lpk-uh-3", { seed: "seed-gamma" });
    const finalExam = generateDynamicLpkQuizPack("lpk-ujian-akhir", { seed: "seed-delta" });

    expect(uh1A.quiz.questions).toHaveLength(20);
    expect(uh1B.quiz.questions).toHaveLength(20);
    expect(uh3.quiz.questions).toHaveLength(20);
    expect(finalExam.quiz.questions).toHaveLength(25);

    expect(uh1A.packCode).toMatch(/^PKT-UH1-[A-Z0-9]{4}$/);
    expect(uh1A.packCode).not.toBe(uh1B.packCode);
    expect(uh1A.poolSize).toBeGreaterThan(40);
    expect(uh3.poolSize).toBeGreaterThan(60);
    expect(finalExam.poolSize).toBeGreaterThan(60);

    // Ensure different seeds produce different prompt sets/orders
    const promptsA = uh1A.quiz.questions.map((q) => q.promptJa).join("|");
    const promptsB = uh1B.quiz.questions.map((q) => q.promptJa).join("|");
    expect(promptsA).not.toBe(promptsB);

    for (const pack of [uh1A, uh3, finalExam]) {
      for (const q of pack.quiz.questions) {
        expect(q.options).toHaveLength(4);
        expect(q.correctIndex).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex).toBeLessThan(4);
      }
    }
  });
});
