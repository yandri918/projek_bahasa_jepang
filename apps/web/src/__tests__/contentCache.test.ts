import { describe, expect, it } from "vitest";
import { buildKanjiSearchText, buildKotobaSearchText } from "@/lib/contentSeeder";
import { CACHE_TAGS, invalidateContentCaches } from "@/lib/contentCache";
import type { KanjiEntry, VocabEntry } from "@/types/learning";

describe("contentSeeder & contentCache utilities", () => {
  it("builds normalized lowercase search text for Kotoba entries", () => {
    const sample: VocabEntry = {
      id: 1,
      external_id: "v-test-1",
      jlpt_level: 5,
      word: "食べる",
      reading: "たべる",
      romaji: "Taberu",
      part_of_speech: ["verb"],
      meanings_id: ["Makan"],
      meanings_en: ["To eat"],
      example_ja: "ご飯を食べる",
      example_reading: "ごはんをたべる",
      example_id: "Makan nasi",
    };

    const text = buildKotobaSearchText(sample);
    expect(text).toContain("食べる");
    expect(text).toContain("たべる");
    expect(text).toContain("taberu");
    expect(text).toContain("makan");
    expect(text).toContain("to eat");
  });

  it("builds normalized lowercase search text for Kanji entries", () => {
    const sample: KanjiEntry = {
      id: 1,
      character: "日",
      jlpt_level: 5,
      stroke_count: 4,
      radical: "日",
      components: [],
      onyomi: ["ニチ", "ジツ"],
      kunyomi: ["ひ", "か"],
      meanings_id: ["Hari", "Matahari"],
      meanings_en: ["Day", "Sun"],
      mnemonic_id: "Matahari",
      similar_kanji: ["目"],
      svg_paths: [],
      examples: [],
    };

    const text = buildKanjiSearchText(sample);
    expect(text).toContain("日");
    expect(text).toContain("ニチ");
    expect(text).toContain("hari");
    expect(text).toContain("matahari");
    expect(text).toContain("sun");
  });

  it("safely no-ops cache invalidation outside Next.js request lifecycle", () => {
    expect(CACHE_TAGS.jft).toBe("jft-questions");
    expect(CACHE_TAGS.kotoba).toBe("catalog-kotoba");
    expect(CACHE_TAGS.kanji).toBe("catalog-kanji");
    expect(() => invalidateContentCaches()).not.toThrow();
  });
});
