import { describe, expect, it } from "vitest";
import {
  FOOD_CBT_QUESTIONS,
  FOOD_CHAPTERS,
  FOOD_EXAM_PACKS,
  FOOD_KEY_METRICS,
  FOOD_OFFICIAL_PDFS,
  FOOD_VOCAB_LIST,
} from "@/data/sswFoodData";
import { SSW_SECTORS } from "@/data/sswKaigoData";

describe("sswFoodData (OTAFF Pengolahan Makanan — 600 Questions)", () => {
  it("activates the food sector in SSW_SECTORS", () => {
    const sector = SSW_SECTORS.find((s) => s.id === "food");
    expect(sector).toBeDefined();
    expect(sector?.status).toBe("active");
    expect(sector?.badge).toContain("600");
  });

  it("provides official verified otaff.or.jp 2026 PDF download links", () => {
    expect(FOOD_OFFICIAL_PDFS.length).toBe(2);
    for (const pdf of FOOD_OFFICIAL_PDFS) {
      expect(pdf.url.startsWith("https://otaff.or.jp/tokutei/wp-content/uploads/")).toBe(true);
      expect(pdf.url.endsWith(".pdf")).toBe(true);
    }
  });

  it("provides 4 study chapters, 8 key metric rows, and 40 unique vocab items", () => {
    expect(FOOD_CHAPTERS.length).toBe(4);
    expect(FOOD_KEY_METRICS.length).toBe(8);
    expect(FOOD_VOCAB_LIST.length).toBe(40);
    const ids = new Set(FOOD_VOCAB_LIST.map((v) => v.id));
    expect(ids.size).toBe(40);
  });

  it("provides 600 unique CBT questions across 24 packs (25 each) with balanced A/B/C/D keys", () => {
    expect(FOOD_EXAM_PACKS.length).toBe(24);
    expect(FOOD_CBT_QUESTIONS.length).toBe(600);

    const ids = new Set<string>();
    const packCounts: Record<string, number> = {};
    const keyCounts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };

    for (const q of FOOD_CBT_QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      packCounts[q.packId] = (packCounts[q.packId] ?? 0) + 1;
      keyCounts[q.correctKey] += 1;

      expect(q.questionJa.length).toBeGreaterThan(5);
      expect(q.questionId.length).toBeGreaterThan(5);
      expect(q.options.length).toBe(4);
      const keys = q.options.map((o) => o.key);
      expect(keys).toEqual(["A", "B", "C", "D"]);
      expect(keys).toContain(q.correctKey);
      for (const opt of q.options) {
        expect(opt.textJa.length).toBeGreaterThan(0);
        expect(opt.textId.length).toBeGreaterThan(0);
      }
      expect(q.explanationId.length).toBeGreaterThan(10);
    }

    for (const pk of FOOD_EXAM_PACKS) {
      expect(packCounts[pk.id]).toBe(25);
    }

    expect(keyCounts.A).toBeGreaterThanOrEqual(25);
    expect(keyCounts.B).toBeGreaterThanOrEqual(25);
    expect(keyCounts.C).toBeGreaterThanOrEqual(25);
    expect(keyCounts.D).toBeGreaterThanOrEqual(25);
  });
});
