import { describe, expect, it } from "vitest";
import { JLPT_N1_TRYOUT_CONFIG } from "@/data/jlptN1TryoutData";
import { JLPT_N3_TRYOUT_CONFIG } from "@/data/jlptN3TryoutData";
import { JLPT_N5_TRYOUT_CONFIG } from "@/data/jlptN5TryoutData";
import {
  formatOfficialTimer,
  scoreOfficialTryout,
} from "@/lib/jlptOfficialScoring";
import {
  mergeNumericBestScore,
  mergeScoreMap,
  mergeStringSet,
} from "@/lib/progressCloudSync";

describe("Tryout JLPT N5 & N3 (60Q each · 180pt official scoring)", () => {
  it("validates N5 Tryout (60Q, 120+60 scoring, pass >= 80)", () => {
    const cfg = JLPT_N5_TRYOUT_CONFIG;
    expect(cfg.questions).toHaveLength(60);
    const ids = new Set<string>();
    for (const q of cfg.questions) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.options).toHaveLength(4);
      expect(q.options).toContain(q.correctAnswer);
    }

    const allRight = Object.fromEntries(cfg.questions.map((q) => [q.id, q.correctAnswer]));
    const res = scoreOfficialTryout(cfg, allRight);
    expect(res.totalScore).toBe(180);
    expect(res.passed).toBe(true);

    // Fails if total >= 80 but Choukai < 19
    const noChoukai = Object.fromEntries(
      cfg.questions.filter((q) => q.session !== "choukai").map((q) => [q.id, q.correctAnswer])
    );
    const failRes = scoreOfficialTryout(cfg, noChoukai);
    expect(failRes.totalScore).toBe(120);
    expect(failRes.passed).toBe(false);
  });

  it("validates N3 Tryout (60Q, 3x60 scoring, pass >= 95 & min 19 each)", () => {
    const cfg = JLPT_N3_TRYOUT_CONFIG;
    expect(cfg.questions).toHaveLength(60);
    const ids = new Set<string>();
    for (const q of cfg.questions) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.options).toHaveLength(4);
      expect(q.options).toContain(q.correctAnswer);
    }

    const allRight = Object.fromEntries(cfg.questions.map((q) => [q.id, q.correctAnswer]));
    const res = scoreOfficialTryout(cfg, allRight);
    expect(res.totalScore).toBe(180);
    expect(res.buckets.map((b) => b.score)).toEqual([60, 60, 60]);
    expect(res.passed).toBe(true);

    // Fails if total >= 95 but Dokkai < 19
    const noDokkai = Object.fromEntries(
      cfg.questions.filter((q) => q.session !== "dokkai").map((q) => [q.id, q.correctAnswer])
    );
    const failRes = scoreOfficialTryout(cfg, noDokkai);
    expect(failRes.totalScore).toBe(120);
    expect(failRes.passed).toBe(false);
  });

  it("validates N1 Tryout (60Q, 3x60 scoring, pass >= 100 & min 19 each)", () => {
    const cfg = JLPT_N1_TRYOUT_CONFIG;
    expect(cfg.questions).toHaveLength(60);
    const ids = new Set<string>();
    for (const q of cfg.questions) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.options).toHaveLength(4);
      expect(q.options).toContain(q.correctAnswer);
    }

    const allRight = Object.fromEntries(cfg.questions.map((q) => [q.id, q.correctAnswer]));
    const res = scoreOfficialTryout(cfg, allRight);
    expect(res.totalScore).toBe(180);
    expect(res.buckets.map((b) => b.score)).toEqual([60, 60, 60]);
    expect(res.passed).toBe(true);

    // Fails if total >= 100 but Choukai < 19
    const noChoukai = Object.fromEntries(
      cfg.questions.filter((q) => q.session !== "choukai").map((q) => [q.id, q.correctAnswer])
    );
    const failRes = scoreOfficialTryout(cfg, noChoukai);
    expect(failRes.totalScore).toBe(120);
    expect(failRes.passed).toBe(false);
  });

  it("formats official timer cleanly", () => {
    expect(formatOfficialTimer(90 * 60)).toBe("90:00");
    expect(formatOfficialTimer(140 * 60)).toBe("140:00");
  });
});

describe("Cloud Progress Sync merge helpers", () => {
  it("merges best numeric scores immutably keeping the highest value", () => {
    expect(mergeNumericBestScore(null, null)).toBeNull();
    expect(mergeNumericBestScore(180, null)).toBe(180);
    expect(mergeNumericBestScore(null, 210)).toBe(210);
    expect(mergeNumericBestScore(190, 225)).toBe(225);
    expect(mergeNumericBestScore(240, 200)).toBe(240);
  });

  it("merges score maps and string sets cleanly", () => {
    expect(mergeScoreMap({ a: 80, b: 60 }, { b: 95, c: 100 })).toEqual({
      a: 80,
      b: 95,
      c: 100,
    });
    expect(mergeStringSet(["1", "2"], ["2", "3"])).toEqual(["1", "2", "3"]);
  });
});
