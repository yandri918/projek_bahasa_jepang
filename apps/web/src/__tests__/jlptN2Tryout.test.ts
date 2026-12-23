import { describe, expect, it } from "vitest";
import {
  JLPT_N2_INFO_TABLE_ROWS,
  JLPT_N2_TRYOUT_QUESTIONS,
} from "@/data/jlptN2TryoutData";
import {
  formatN2Timer,
  JLPT_N2_MAX_SCORE,
  scoreJlptN2Tryout,
} from "@/lib/jlptN2Scoring";

describe("Original JLPT N2 Tryout (60 questions · 3×60=180 scoring)", () => {
  it("contains 60 valid unique questions across all 3 official N2 sections", () => {
    expect(JLPT_N2_TRYOUT_QUESTIONS).toHaveLength(60);
    expect(JLPT_N2_INFO_TABLE_ROWS).toHaveLength(4);

    const ids = new Set<string>();
    let gengo = 0;
    let dokkai = 0;
    let choukai = 0;

    for (const q of JLPT_N2_TRYOUT_QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.options).toHaveLength(4);
      expect(q.options).toContain(q.correctAnswer);
      expect(q.explanationId.trim().length).toBeGreaterThan(0);
      if (q.session === "gengo") gengo += 1;
      if (q.session === "dokkai") dokkai += 1;
      if (q.session === "choukai") {
        choukai += 1;
        expect(q.audioScriptJa?.trim().length).toBeGreaterThan(0);
      }
    }

    expect(gengo).toBe(25);
    expect(dokkai).toBe(20);
    expect(choukai).toBe(15);
  });

  it("scores 180/180 (passed) when all 60 answers are correct", () => {
    const allCorrect = Object.fromEntries(
      JLPT_N2_TRYOUT_QUESTIONS.map((q) => [q.id, q.correctAnswer])
    );
    const res = scoreJlptN2Tryout(JLPT_N2_TRYOUT_QUESTIONS, allCorrect);
    expect(res.totalScore).toBe(JLPT_N2_MAX_SCORE);
    expect(res.sections.map((s) => s.score)).toEqual([60, 60, 60]);
    expect(res.passed).toBe(true);
  });

  it("fails if total >= 90 but one section (Dokkai) is below 19/60", () => {
    const answers: Record<string, string> = {};
    for (const q of JLPT_N2_TRYOUT_QUESTIONS) {
      if (q.session !== "dokkai") answers[q.id] = q.correctAnswer;
    }
    // Only 5/20 dokkai = 15/60 (< 19) -> total = 135 >= 90, but failed!
    const dokkaiQs = JLPT_N2_TRYOUT_QUESTIONS.filter((q) => q.session === "dokkai");
    dokkaiQs.slice(0, 5).forEach((q) => {
      answers[q.id] = q.correctAnswer;
    });

    const res = scoreJlptN2Tryout(JLPT_N2_TRYOUT_QUESTIONS, answers);
    expect(res.totalScore).toBe(135);
    expect(res.sections.find((s) => s.id === "dokkai")?.passed).toBe(false);
    expect(res.passed).toBe(false);
  });

  it("formats timer cleanly", () => {
    expect(formatN2Timer(155 * 60)).toBe("155:00");
    expect(formatN2Timer(45)).toBe("00:45");
  });
});
