import { describe, expect, it } from "vitest";
import {
  JLPT_N4_INFO_TABLE_ROWS,
  JLPT_N4_TRYOUT_QUESTIONS,
} from "@/data/jlptN4TryoutData";
import {
  formatN4Timer,
  JLPT_N4_MAX_SCORE,
  scoreJlptN4Tryout,
} from "@/lib/jlptN4Scoring";

describe("Original JLPT N4 Tryout (60 questions · 180-point scoring)", () => {
  it("contains 60 valid unique questions across all 3 official sessions", () => {
    expect(JLPT_N4_TRYOUT_QUESTIONS).toHaveLength(60);
    expect(JLPT_N4_INFO_TABLE_ROWS).toHaveLength(4);

    const ids = new Set<string>();
    let moji = 0;
    let bunpouDokkai = 0;
    let choukai = 0;

    for (const q of JLPT_N4_TRYOUT_QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.options).toHaveLength(4);
      expect(q.options).toContain(q.correctAnswer);
      expect(q.explanationId.trim().length).toBeGreaterThan(0);
      if (q.session === "moji_goi") moji += 1;
      if (q.session === "bunpou_dokkai") bunpouDokkai += 1;
      if (q.session === "choukai") {
        choukai += 1;
        expect(q.audioScriptJa?.trim().length).toBeGreaterThan(0);
      }
    }

    expect(moji).toBe(20);
    expect(bunpouDokkai).toBe(25);
    expect(choukai).toBe(15);
  });

  it("scores 180/180 (passed) when all 60 answers are correct", () => {
    const allCorrect = Object.fromEntries(
      JLPT_N4_TRYOUT_QUESTIONS.map((q) => [q.id, q.correctAnswer])
    );
    const res = scoreJlptN4Tryout(JLPT_N4_TRYOUT_QUESTIONS, allCorrect);
    expect(res.totalScore).toBe(JLPT_N4_MAX_SCORE);
    expect(res.gengoDokkaiScore).toBe(120);
    expect(res.choukaiScore).toBe(60);
    expect(res.passed).toBe(true);
  });

  it("fails if total >= 90 but Choukai sectional threshold (< 19/60) is not met", () => {
    const answers: Record<string, string> = {};
    // All 45 Moji/Goi/Bunpou/Dokkai correct = 120/120, but only 4/15 Choukai = 16/60 (< 19)
    for (const q of JLPT_N4_TRYOUT_QUESTIONS) {
      if (q.session !== "choukai") answers[q.id] = q.correctAnswer;
    }
    const choukaiQs = JLPT_N4_TRYOUT_QUESTIONS.filter((q) => q.session === "choukai");
    choukaiQs.slice(0, 4).forEach((q) => {
      answers[q.id] = q.correctAnswer;
    });

    const res = scoreJlptN4Tryout(JLPT_N4_TRYOUT_QUESTIONS, answers);
    expect(res.totalScore).toBe(136);
    expect(res.gengoDokkaiPassed).toBe(true);
    expect(res.choukaiPassed).toBe(false);
    expect(res.passed).toBe(false);
  });

  it("formats timer cleanly", () => {
    expect(formatN4Timer(125 * 60)).toBe("125:00");
    expect(formatN4Timer(9)).toBe("00:09");
  });
});
