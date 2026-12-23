import { describe, expect, it } from "vitest";
import { PEMULA_FUKUSHUU_EXAMS } from "@/data/pemulaFukushuuData";

describe("Pemula Fukushuu Exams (4 exams · 80 questions)", () => {
  it("contains 4 exams with 20 questions each (80 total)", () => {
    expect(PEMULA_FUKUSHUU_EXAMS).toHaveLength(4);
    let total = 0;
    const ids = new Set<string>();

    for (const exam of PEMULA_FUKUSHUU_EXAMS) {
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

    expect(total).toBe(80);
  });
});
