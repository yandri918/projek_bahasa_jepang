import { describe, expect, it } from "vitest";
import { JFT_PRACTICE_QUESTIONS } from "@/data/jftBasicData";
import {
  buildJftCbtExam,
  formatCbtTimer,
  JFT_CBT_BASE_BONUS,
  JFT_CBT_MAX_SCORE,
  JFT_SIMULATION_TARGET,
  scoreJftCbtExam,
} from "@/lib/jftCbtScoring";

function seededRng(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

describe("JFT-Basic CBT Exam builder & 250-point scoring", () => {
  it("builds a 60-question exam with 15 questions per section in official order", () => {
    const exam = buildJftCbtExam(JFT_PRACTICE_QUESTIONS, seededRng(42));
    expect(exam).toHaveLength(60);

    const sections = exam.map((q) => q.section);
    expect(sections.slice(0, 15).every((s) => s === "moji_goi")).toBe(true);
    expect(sections.slice(15, 30).every((s) => s === "kaiwa")).toBe(true);
    expect(sections.slice(30, 45).every((s) => s === "choukai")).toBe(true);
    expect(sections.slice(45, 60).every((s) => s === "dokkai")).toBe(true);

    const uniqueIds = new Set(exam.map((q) => q.id));
    expect(uniqueIds.size).toBe(60);
  });

  it("scores 250/250 when all 60 answers are correct", () => {
    const exam = buildJftCbtExam(JFT_PRACTICE_QUESTIONS, seededRng(7));
    const allCorrect = Object.fromEntries(exam.map((q) => [q.id, q.correctAnswer]));
    const result = scoreJftCbtExam(exam, allCorrect);

    expect(result.totalScore).toBe(JFT_CBT_MAX_SCORE);
    expect(result.totalCorrect).toBe(60);
    expect(result.targetReached).toBe(true);
    expect(result.sectionScores.map((s) => s.points)).toEqual([45, 60, 60, 75]);
  });

  it("scores base bonus (10/250) when no answers are given", () => {
    const exam = buildJftCbtExam(JFT_PRACTICE_QUESTIONS, seededRng(7));
    const result = scoreJftCbtExam(exam, {});

    expect(result.totalScore).toBe(JFT_CBT_BASE_BONUS);
    expect(result.totalCorrect).toBe(0);
    expect(result.targetReached).toBe(false);
  });

  it("evaluates exact internal target at 200/250", () => {
    const exam = buildJftCbtExam(JFT_PRACTICE_QUESTIONS, seededRng(99));
    // 10 moji (30) + 10 kaiwa (40) + 15 choukai (60) + 12 dokkai (60) + 10 bonus = 200
    const answers200: Record<string, string> = {};
    exam.slice(0, 10).forEach((q) => (answers200[q.id] = q.correctAnswer));
    exam.slice(15, 25).forEach((q) => (answers200[q.id] = q.correctAnswer));
    exam.slice(30, 45).forEach((q) => (answers200[q.id] = q.correctAnswer));
    exam.slice(45, 57).forEach((q) => (answers200[q.id] = q.correctAnswer));

    const atTarget = scoreJftCbtExam(exam, answers200);
    expect(atTarget.totalScore).toBe(JFT_SIMULATION_TARGET);
    expect(atTarget.targetReached).toBe(true);

    // Drop 1 moji (-3 -> 197) -> fail
    delete answers200[exam[0].id];
    const belowTarget = scoreJftCbtExam(exam, answers200);
    expect(belowTarget.totalScore).toBe(197);
    expect(belowTarget.targetReached).toBe(false);
  });

  it("counts unanswered questions in each section and rounds percentages", () => {
    const exam = buildJftCbtExam(JFT_PRACTICE_QUESTIONS, seededRng(42));
    const answers = Object.fromEntries(exam.slice(0, 25).map(q => [q.id, q.correctAnswer]));
    answers[exam[30].id] = "wrong";
    const result = scoreJftCbtExam(exam, answers);
    expect(result.sectionScores.map(s => s.percentage)).toEqual([100, 67, 0, 0]);
  });

  it("formats countdown timer cleanly as MM:SS", () => {
    expect(formatCbtTimer(3600)).toBe("60:00");
    expect(formatCbtTimer(65)).toBe("01:05");
    expect(formatCbtTimer(0)).toBe("00:00");
    expect(formatCbtTimer(-5)).toBe("00:00");
  });
});
