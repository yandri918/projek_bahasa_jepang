import { describe, expect, it } from "vitest";
import {
  RESTAURANT_CBT_QUESTIONS,
  RESTAURANT_CHAPTERS,
  RESTAURANT_EXAM_PACKS,
  RESTAURANT_KEY_METRICS,
  RESTAURANT_OFFICIAL_PDFS,
  RESTAURANT_VOCAB_LIST,
} from "@/data/sswRestaurantData";
import { SSW_SECTORS } from "@/data/sswKaigoData";
import { CURATED_YOUTUBE_VIDEOS } from "@/data/immersionResources";

describe("sswRestaurantData (SSW Restoran / 外食業 OTAFF)", () => {
  it("activates the restaurant sector in SSW_SECTORS", () => {
    const rest = SSW_SECTORS.find((s) => s.id === "restaurant");
    expect(rest).toBeDefined();
    expect(rest?.status).toBe("active");
    expect(rest?.nameJa).toBe("外食業");
  });

  it("provides 6 verified official JF PDF links (3 ID + 3 JP)", () => {
    expect(RESTAURANT_OFFICIAL_PDFS).toHaveLength(6);
    for (const pdf of RESTAURANT_OFFICIAL_PDFS) {
      expect(pdf.url.startsWith("https://www.jfnet.or.jp/")).toBe(true);
      expect(pdf.url.endsWith(".pdf")).toBe(true);
    }
  });

  it("provides 4 structured chapters, 14 key metrics, and 40 unique vocab items", () => {
    expect(RESTAURANT_CHAPTERS).toHaveLength(4);
    expect(RESTAURANT_KEY_METRICS.length).toBeGreaterThanOrEqual(14);
    expect(RESTAURANT_VOCAB_LIST).toHaveLength(40);
    const ids = new Set(RESTAURANT_VOCAB_LIST.map((v) => v.id));
    expect(ids.size).toBe(40);
  });

  it("provides 600 unique bilingual JP+ID CBT questions across 24 packs of 25 with balanced keys", () => {
    expect(RESTAURANT_EXAM_PACKS).toHaveLength(24);
    expect(RESTAURANT_CBT_QUESTIONS).toHaveLength(600);

    const seenIds = new Set<string>();
    const seenPrompts = new Set<string>();
    const keyCounts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };

    for (const pack of RESTAURANT_EXAM_PACKS) {
      const inPack = RESTAURANT_CBT_QUESTIONS.filter((q) => q.packId === pack.id);
      expect(inPack).toHaveLength(25);
    }

    for (const q of RESTAURANT_CBT_QUESTIONS) {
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

    // Balanced A/B/C/D distribution
    for (const k of ["A", "B", "C", "D"]) {
      expect(keyCounts[k]).toBeGreaterThanOrEqual(145);
      expect(keyCounts[k]).toBeLessThanOrEqual(155);
    }
  });

  it("includes 5 curated YouTube videos for ssw-restoran", () => {
    const restVids = CURATED_YOUTUBE_VIDEOS.filter((v) => v.topic === "ssw-restoran");
    expect(restVids).toHaveLength(5);
  });
});
