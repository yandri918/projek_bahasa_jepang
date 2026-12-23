import { describe, expect, it } from "vitest";
import { PEMULA_FUKUSHUU_EXAMS } from "@/data/pemulaFukushuuData";
import { PEMULA_FUKUSHUU_BOOK2_EXAMS } from "@/data/pemulaFukushuu2Data";

describe("Pemula Fukushuu Exams (Book I Bab 1–25 + Book II Bab 26–50 · 160 questions)", () => {
  it("contains 4 Book I exams (80 Q) and 4 Book II exams (80 Q) with valid options & unique IDs", () => {
    expect(PEMULA_FUKUSHUU_EXAMS).toHaveLength(4);
    expect(PEMULA_FUKUSHUU_BOOK2_EXAMS).toHaveLength(4);

    const allExams = [...PEMULA_FUKUSHUU_EXAMS, ...PEMULA_FUKUSHUU_BOOK2_EXAMS];
    let total = 0;
    const ids = new Set<string>();

    for (const exam of allExams) {
      expect(exam.questions).toHaveLength(20);
      total += exam.questions.length;
      for (const q of exam.questions) {
        expect(ids.has(q.id)).toBe(false);
        ids.add(q.id);
        expect(q.options.length).toBeGreaterThanOrEqual(3);
        expect(q.answerIndex).toBeGreaterThanOrEqual(0);
        expect(q.answerIndex).toBeLessThan(q.options.length);
        expect(q.explanationId.trim().length).toBeGreaterThan(0);
      }
    }

    expect(total).toBe(160);
  });
});
