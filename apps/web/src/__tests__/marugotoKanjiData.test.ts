import { describe, expect, it } from "vitest";
import {
  MARUGOTO_KANJI_WORDS,
  MARUGOTO_LEVELS,
} from "@/data/marugotoKanjiData";

describe("Marugoto Kanji Word List (494 words)", () => {
  it("contains all 494 sequential words across 5 levels", () => {
    expect(MARUGOTO_KANJI_WORDS).toHaveLength(494);
    expect(MARUGOTO_LEVELS).toHaveLength(5);

    MARUGOTO_KANJI_WORDS.forEach((word, idx) => {
      expect(word.no).toBe(idx + 1);
      expect(word.kanji.trim().length).toBeGreaterThan(0);
      expect(word.reading.trim().length).toBeGreaterThan(0);
      expect(word.meaningId.trim().length).toBeGreaterThan(0);
    });
  });

  it("matches exact PDF section counts (65 + 156 + 170 + 89 + 14 = 494)", () => {
    const countBy = (lvl: string) =>
      MARUGOTO_KANJI_WORDS.filter((w) => w.level === lvl).length;

    expect(countBy("入門 (A1)")).toBe(65);
    expect(countBy("初級1 (A2-1)")).toBe(156);
    expect(countBy("初級2 (A2-2)")).toBe(170);
    expect(countBy("初中級 (A2/B1)")).toBe(89);
    expect(countBy("勉強のことば")).toBe(14);
  });
});
