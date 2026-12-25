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

describe("sswAgricultureData (ASAT Crop Farming)", () => {
  it("activates the agriculture sector in SSW_SECTORS", () => {
    const agri = SSW_SECTORS.find((s) => s.id === "agriculture");
    expect(agri).toBeDefined();
    expect(agri?.status).toBe("active");
  });

  it("provides 3 official verified asat-nca.jp PDF download links", () => {
    expect(AGRI_OFFICIAL_PDFS.length).toBe(3);
    for (const pdf of AGRI_OFFICIAL_PDFS) {
      expect(pdf.url.startsWith("https://asat-nca.jp/id/images/")).toBe(true);
      expect(pdf.url.endsWith(".pdf")).toBe(true);
    }
  });

  it("provides 4 study chapters, 4 calculation formulas, and 36 vocab items", () => {
    expect(AGRI_CHAPTERS.length).toBe(4);
    expect(AGRI_FORMULAS.length).toBe(4);
    expect(AGRI_VOCAB_LIST.length).toBe(36);
    const vocabIds = new Set(AGRI_VOCAB_LIST.map((v) => v.id));
    expect(vocabIds.size).toBe(36);
  });

  it("provides 75 unique CBT questions across 4 packs with valid answer keys", () => {
    expect(AGRI_EXAM_PACKS.length).toBe(4);
    expect(AGRI_CBT_QUESTIONS.length).toBe(75);

    const ids = new Set<string>();
    const packCounts: Record<string, number> = {};

    for (const q of AGRI_CBT_QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      packCounts[q.packId] = (packCounts[q.packId] ?? 0) + 1;

      expect(q.options.length).toBe(4);
      const keys = q.options.map((o) => o.key);
      expect(keys).toEqual(["A", "B", "C", "D"]);
      expect(keys).toContain(q.correctKey);
      expect(q.explanationId.length).toBeGreaterThan(10);
    }

    expect(packCounts).toEqual({
      dasar: 20,
      tanah: 20,
      padi: 20,
      kotoba: 15,
    });
  });
});
