import { describe, expect, it } from "vitest";
import {
  LIVESTOCK_CBT_QUESTIONS,
  LIVESTOCK_CHAPTERS,
  LIVESTOCK_EXAM_PACKS,
  LIVESTOCK_KEY_METRICS,
  LIVESTOCK_OFFICIAL_PDFS,
  LIVESTOCK_VOCAB_LIST,
} from "@/data/sswLivestockData";
import { SSW_SECTORS } from "@/data/sswKaigoData";

describe("sswLivestockData (ASAT Peternakan — 500 Questions)", () => {
  it("activates the livestock sector in SSW_SECTORS", () => {
    const sector = SSW_SECTORS.find((s) => s.id === "livestock");
    expect(sector).toBeDefined();
    expect(sector?.status).toBe("active");
    expect(sector?.badge).toContain("500");
  });

  it("provides official verified asat-nca.jp Livestock PDF download links", () => {
    expect(LIVESTOCK_OFFICIAL_PDFS.length).toBe(2);
    expect(LIVESTOCK_OFFICIAL_PDFS[0].url).toBe("https://asat-nca.jp/id/images/ASAT_LF_id.pdf");
  });

  it("provides 4 study chapters, 7 key metric rows, and 36 unique vocab items", () => {
    expect(LIVESTOCK_CHAPTERS.length).toBe(4);
    expect(LIVESTOCK_KEY_METRICS.length).toBe(7);
    expect(LIVESTOCK_VOCAB_LIST.length).toBe(36);
    const ids = new Set(LIVESTOCK_VOCAB_LIST.map((v) => v.id));
    expect(ids.size).toBe(36);
  });

  it("provides 500 unique CBT questions across 20 packs (25 each) with balanced A/B/C/D keys", () => {
    expect(LIVESTOCK_EXAM_PACKS.length).toBe(20);
    expect(LIVESTOCK_CBT_QUESTIONS.length).toBe(500);

    const ids = new Set<string>();
    const packCounts: Record<string, number> = {};
    const keyCounts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };

    for (const q of LIVESTOCK_CBT_QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      packCounts[q.packId] = (packCounts[q.packId] ?? 0) + 1;
      keyCounts[q.correctKey] += 1;

      expect(q.options.length).toBe(4);
      const keys = q.options.map((o) => o.key);
      expect(keys).toEqual(["A", "B", "C", "D"]);
      expect(keys).toContain(q.correctKey);
      expect(q.explanationId.length).toBeGreaterThan(10);
    }

    for (const pk of LIVESTOCK_EXAM_PACKS) {
      expect(packCounts[pk.id]).toBe(25);
    }

    expect(keyCounts.A).toBeGreaterThanOrEqual(25);
    expect(keyCounts.B).toBeGreaterThanOrEqual(25);
    expect(keyCounts.C).toBeGreaterThanOrEqual(25);
    expect(keyCounts.D).toBeGreaterThanOrEqual(25);
  });
});
