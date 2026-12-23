import { describe, expect, it } from "vitest";
import {
  IM_AISATSU_LIST,
  IM_HORENSO_SCENARIOS,
  IM_SAFETY_VOCAB,
} from "@/data/imJapanAisatsuSafety";
import {
  IM_FUKUSHUU_QUIZ,
  IM_JAPAN_CHAPTERS,
  IM_PHASE_GROUPS,
} from "@/data/imJapanCurriculum";

describe("IM Japan Kyoukasho curriculum integrity", () => {
  it("contains all 25 sequential chapters across 5 phases", () => {
    expect(IM_JAPAN_CHAPTERS).toHaveLength(25);
    expect(IM_PHASE_GROUPS).toHaveLength(5);

    IM_JAPAN_CHAPTERS.forEach((ch, idx) => {
      expect(ch.chapter).toBe(idx + 1);
      expect(ch.patterns.length).toBeGreaterThan(0);
      expect(ch.vocab.length).toBeGreaterThan(0);
      expect(ch.dialogue.length).toBeGreaterThan(0);
      expect(ch.quiz.length).toBeGreaterThan(0);
      for (const q of ch.quiz) {
        expect(q.answerIndex).toBeGreaterThanOrEqual(0);
        expect(q.answerIndex).toBeLessThan(q.options.length);
      }
    });
  });

  it("includes complete Aisatsu, K3/5S, Horenso, and Fukushuu quiz sets", () => {
    expect(IM_AISATSU_LIST.length).toBeGreaterThanOrEqual(16);
    expect(IM_SAFETY_VOCAB.length).toBeGreaterThanOrEqual(24);
    expect(IM_HORENSO_SCENARIOS.length).toBeGreaterThanOrEqual(8);
    expect(IM_FUKUSHUU_QUIZ.length).toBeGreaterThanOrEqual(12);

    for (const q of IM_FUKUSHUU_QUIZ) {
      expect(q.answerIndex).toBeGreaterThanOrEqual(0);
      expect(q.answerIndex).toBeLessThan(q.options.length);
    }
  });
});
