import { describe, expect, it } from "vitest";
import { classifyKotobaPos } from "@/lib/kotobaClassifier";
import type { VocabEntry } from "@/types/learning";

function makeVocab(overrides: Partial<VocabEntry>): VocabEntry {
  return {
    id: 1,
    external_id: "v-1",
    jlpt_level: 5,
    word: "猫",
    reading: "ねこ",
    romaji: "neko",
    meanings_id: ["kucing"],
    meanings_en: ["cat"],
    part_of_speech: [],
    example_ja: "",
    example_reading: "",
    example_id: "",
    ...overrides,
  };
}

describe("classifyKotobaPos", () => {
  it("respects explicit part_of_speech tags", () => {
    expect(classifyKotobaPos(makeVocab({ part_of_speech: ["Verb"] }))).toBe("verb");
    expect(classifyKotobaPos(makeVocab({ part_of_speech: ["Kata Sifat"] }))).toBe("adjective");
    expect(classifyKotobaPos(makeVocab({ part_of_speech: ["Noun"] }))).toBe("noun");
    expect(classifyKotobaPos(makeVocab({ part_of_speech: ["Adverb"] }))).toBe("other");
  });

  it("detects verbs from suru ending or English 'to ...' gloss", () => {
    expect(
      classifyKotobaPos(makeVocab({ word: "勉強する", reading: "べんきょうする", meanings_en: ["study"] }))
    ).toBe("verb");
    expect(
      classifyKotobaPos(makeVocab({ word: "食べる", reading: "たべる", meanings_en: ["to eat"] }))
    ).toBe("verb");
  });

  it("defaults regular nouns to noun", () => {
    expect(classifyKotobaPos(makeVocab({ word: "駅", reading: "えき", meanings_en: ["station"] }))).toBe(
      "noun"
    );
  });
});
