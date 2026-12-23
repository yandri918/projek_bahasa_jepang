import { describe, expect, it } from "vitest";
import { JFT_PRACTICE_QUESTIONS } from "@/data/jftBasicData";
import { JFT_PDF_PACK_VOCAB } from "@/data/jftPdfPackVocab";
import {
  JFT_COUPON_TABLE_ITEMS,
  JFT_PDF_PACK_KAIWA_DOKKAI,
} from "@/data/jftPdfPackKaiwaDokkai";
import { JFT_PDF_PACK2_VOCAB } from "@/data/jftPdfPack2Vocab";
import { JFT_PDF_PACK2_KAIWA_DOKKAI } from "@/data/jftPdfPack2KaiwaDokkai";

describe("JFT-Basic practice bank (307 questions)", () => {
  it("contains PDF pack 1 (132), PDF pack 2 (131), core (44), and 307 total questions", () => {
    expect(JFT_PDF_PACK_VOCAB).toHaveLength(80);
    expect(JFT_PDF_PACK_KAIWA_DOKKAI).toHaveLength(52);
    expect(JFT_PDF_PACK2_VOCAB).toHaveLength(80);
    expect(JFT_PDF_PACK2_KAIWA_DOKKAI).toHaveLength(51);
    expect(JFT_PRACTICE_QUESTIONS).toHaveLength(307);
    expect(JFT_COUPON_TABLE_ITEMS).toHaveLength(15);
  });

  it("has unique IDs and valid correctAnswer in options for every question", () => {
    const ids = new Set<string>();
    for (const q of JFT_PRACTICE_QUESTIONS) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.options.length).toBeGreaterThanOrEqual(3);
      expect(q.options).toContain(q.correctAnswer);
      expect(q.explanationId.trim().length).toBeGreaterThan(0);
    }
  });
});
