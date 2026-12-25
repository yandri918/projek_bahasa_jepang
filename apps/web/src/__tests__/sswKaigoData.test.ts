import { describe, expect, it } from "vitest";
import {
  KAIGO_CHAPTER_1_DIALOGUES,
  KAIGO_CHAPTER_1_QUESTIONS,
  KAIGO_CHAPTER_1_SUBCHAPTERS,
  KAIGO_CHAPTER_1_VOCAB,
  SSW_SECTORS,
} from "@/data/sswKaigoData";
import {
  KAIGO_CHAPTER_2_QUESTIONS,
  KAIGO_CHAPTER_3_QUESTIONS,
  KAIGO_CHAPTER_4_QUESTIONS,
  KAIGO_EXAM_PACKS,
  KAIGO_JAPANESE_EXAM_QUESTIONS,
} from "@/data/sswKaigoExtraBank";
import {
  KAIGO_NIHONGO_PHRASE_SCENES,
  KAIGO_NIHONGO_QUIZ,
  KAIGO_NIHONGO_TOTAL_WORDS,
  KAIGO_NIHONGO_UNITS,
} from "@/data/sswKaigoNihongoData";

describe("SSW Kaigo Bab 1 dataset integrity", () => {
  it("exposes Kaigo as active sector alongside upcoming SSW sectors", () => {
    const kaigo = SSW_SECTORS.find((s) => s.id === "kaigo");
    expect(kaigo?.status).toBe("active");
    expect(SSW_SECTORS.length).toBeGreaterThanOrEqual(5);
  });

  it("contains 4 complete Bab 1 sub-chapters, 24 glossary terms, and 3 dialogues", () => {
    expect(KAIGO_CHAPTER_1_SUBCHAPTERS).toHaveLength(4);
    expect(KAIGO_CHAPTER_1_VOCAB).toHaveLength(24);
    expect(KAIGO_CHAPTER_1_DIALOGUES).toHaveLength(3);
  });

  it("contains 20 unique CBT questions (15 skill + 5 Japanese) with valid answer keys", () => {
    expect(KAIGO_CHAPTER_1_QUESTIONS).toHaveLength(20);
    const skillCount = KAIGO_CHAPTER_1_QUESTIONS.filter((q) => q.part === "skill").length;
    const jpCount = KAIGO_CHAPTER_1_QUESTIONS.filter((q) => q.part === "japanese").length;
    expect(skillCount).toBe(15);
    expect(jpCount).toBe(5);

    const ids = new Set(KAIGO_CHAPTER_1_QUESTIONS.map((q) => q.id));
    expect(ids.size).toBe(20);

    for (const q of KAIGO_CHAPTER_1_QUESTIONS) {
      expect(q.options).toHaveLength(4);
      expect(q.options.some((o) => o.key === q.correctKey)).toBe(true);
      expect(q.explanationId.length).toBeGreaterThan(15);
    }
  });

  it("contains structured Kaigo no Nihongo N4 units (250+ words), scenes, and quiz", () => {
    expect(KAIGO_NIHONGO_UNITS).toHaveLength(13);
    expect(KAIGO_NIHONGO_TOTAL_WORDS).toBeGreaterThanOrEqual(250);
    expect(KAIGO_NIHONGO_PHRASE_SCENES).toHaveLength(5);
    expect(KAIGO_NIHONGO_QUIZ).toHaveLength(8);
    for (const q of KAIGO_NIHONGO_QUIZ) {
      expect(q.options.some((o) => o.key === q.correctKey)).toBe(true);
    }
  });

  it("contains 100 total unique SSW Kaigo CBT questions across 5 Prometric packs", () => {
    expect(KAIGO_EXAM_PACKS).toHaveLength(5);
    const all = [
      ...KAIGO_CHAPTER_1_QUESTIONS,
      ...KAIGO_CHAPTER_2_QUESTIONS,
      ...KAIGO_CHAPTER_3_QUESTIONS,
      ...KAIGO_CHAPTER_4_QUESTIONS,
      ...KAIGO_JAPANESE_EXAM_QUESTIONS,
    ];
    expect(all).toHaveLength(100);
    const ids = new Set(all.map((q) => q.id));
    expect(ids.size).toBe(100);
    for (const q of all) {
      expect(q.options).toHaveLength(4);
      expect(q.options.some((o) => o.key === q.correctKey)).toBe(true);
    }
  });
});
