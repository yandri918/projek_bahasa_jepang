import { describe, expect, it } from "vitest";
import {
  HOTEL_CAIPT_TRAPS,
  HOTEL_CBT_QUESTIONS,
  HOTEL_EXAM_PACKS,
  HOTEL_JTA_GLOSSARY,
  HOTEL_JTA_MANUAL_PARTS,
  HOTEL_KEY_METRICS,
} from "@/data/sswHotelData";
import { SSW_SECTORS } from "@/data/sswKaigoData";
import { CURATED_YOUTUBE_VIDEOS } from "@/data/immersionResources";

describe("sswHotelData (SSW Perhotelan / 宿泊業 CAIPT)", () => {
  it("activates hotel sector with 6-pack 150-question CAIPT badge", () => {
    const hotel = SSW_SECTORS.find((s) => s.id === "hotel");
    expect(hotel).toBeDefined();
    expect(hotel?.status).toBe("active");
    expect(hotel?.nameJa).toBe("宿泊");
    expect(hotel?.badge).toContain("150 Soal");
  });

  it("provides 17 CAIPT metrics, 12 True/False traps, and 4-part JTA manual with 14 glossary items", () => {
    expect(HOTEL_KEY_METRICS.length).toBeGreaterThanOrEqual(17);
    expect(HOTEL_CAIPT_TRAPS).toHaveLength(12);
    expect(HOTEL_JTA_MANUAL_PARTS).toHaveLength(4);
    expect(HOTEL_JTA_GLOSSARY).toHaveLength(14);
  });

  it("provides 150 unique bilingual JP+ID CBT questions across 6 packs of 25 with balanced keys", () => {
    expect(HOTEL_EXAM_PACKS).toHaveLength(6);
    expect(HOTEL_CBT_QUESTIONS).toHaveLength(150);

    const seenIds = new Set<string>();
    const seenPrompts = new Set<string>();
    const keyCounts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };

    for (const pack of HOTEL_EXAM_PACKS) {
      const inPack = HOTEL_CBT_QUESTIONS.filter((q) => q.packId === pack.id);
      expect(inPack).toHaveLength(25);
    }

    for (const q of HOTEL_CBT_QUESTIONS) {
      expect(seenIds.has(q.id)).toBe(false);
      seenIds.add(q.id);
      expect(seenPrompts.has(q.questionJa)).toBe(false);
      seenPrompts.add(q.questionJa);

      expect(q.questionJa.trim().length).toBeGreaterThan(5);
      expect(q.questionId.trim().length).toBeGreaterThan(5);
      expect(q.options).toHaveLength(4);
      for (const opt of q.options) {
        expect(opt.textJa.trim().length).toBeGreaterThan(0);
        expect(opt.textId.trim().length).toBeGreaterThan(0);
      }
      expect(["A", "B", "C", "D"]).toContain(q.correctKey);
      keyCounts[q.correctKey] += 1;
    }

    for (const k of ["A", "B", "C", "D"]) {
      expect(keyCounts[k]).toBeGreaterThanOrEqual(35);
      expect(keyCounts[k]).toBeLessThanOrEqual(40);
    }
  });

  it("includes 5 curated YouTube videos for ssw-hotel", () => {
    const hotelVids = CURATED_YOUTUBE_VIDEOS.filter((v) => v.topic === "ssw-hotel");
    expect(hotelVids).toHaveLength(5);
  });
});
