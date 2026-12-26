import { describe, expect, it } from "vitest";
import {
  AGRI_CBT_QUESTIONS,
  AGRI_CHAPTERS,
  AGRI_EXAM_PACKS,
  AGRI_FORMULAS,
  AGRI_OFFICIAL_PDFS,
  AGRI_VOCAB_LIST,
} from "@/data/sswAgricultureData";
import { SSW_SECTORS } from "@/data/sswKaigoData";

describe("sswAgricultureData (ASAT Crop Farming — 600 Questions)", () => {
  it("activates the agriculture sector in SSW_SECTORS with 600-question badge", () => {
    const agri = SSW_SECTORS.find((s) => s.id === "agriculture");
    expect(agri).toBeDefined();
    expect(agri?.status).toBe("active");
    expect(agri?.badge).toContain("600");
  });

  it("provides 3 official verified asat-nca.jp PDF download links", () => {
    expect(AGRI_OFFICIAL_PDFS.length).toBe(3);
    for (const pdf of AGRI_OFFICIAL_PDFS) {
      expect(pdf.url.startsWith("https://asat-nca.jp/id/images/")).toBe(true);
      expect(pdf.url.endsWith(".pdf")).toBe(true);
    }
  });

  it("provides 8 official ASAT study chapters, 4 calculation formulas, and 136 vocab items (100 Kanji + 36 core)", () => {
    expect(AGRI_CHAPTERS.length).toBe(8);
    expect(AGRI_FORMULAS.length).toBe(4);
    expect(AGRI_VOCAB_LIST.length).toBe(136);
    const kanjiCount = AGRI_VOCAB_LIST.filter((v) => v.category === "kanji").length;
    expect(kanjiCount).toBe(100);
    const vocabIds = new Set(AGRI_VOCAB_LIST.map((v) => v.id));
    expect(vocabIds.size).toBe(136);
  });

  it("provides 600 unique CBT questions across 24 packs (25 each) with balanced A/B/C/D keys", () => {
    expect(AGRI_EXAM_PACKS.length).toBe(24);
    expect(AGRI_CBT_QUESTIONS.length).toBe(600);

    const ids = new Set<string>();
    const packCounts: Record<string, number> = {};
    const keyCounts: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };

    for (const q of AGRI_CBT_QUESTIONS) {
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

    for (const pk of AGRI_EXAM_PACKS) {
      expect(packCounts[pk.id]).toBe(25);
    }

    // Ensure answer distribution is balanced across A, B, C, D
    expect(keyCounts.A).toBeGreaterThanOrEqual(50);
    expect(keyCounts.B).toBeGreaterThanOrEqual(50);
    expect(keyCounts.C).toBeGreaterThanOrEqual(50);
    expect(keyCounts.D).toBeGreaterThanOrEqual(50);
  });
});
