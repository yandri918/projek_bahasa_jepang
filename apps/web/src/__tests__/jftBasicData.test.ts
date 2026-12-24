import { describe, expect, it } from "vitest";
import { JFT_PRACTICE_QUESTIONS } from "@/data/jftBasicData";
import { JFT_PDF_PACK_VOCAB } from "@/data/jftPdfPackVocab";
import {
  JFT_COUPON_TABLE_ITEMS,
  JFT_PDF_PACK_KAIWA_DOKKAI,
} from "@/data/jftPdfPackKaiwaDokkai";
import { JFT_PDF_PACK2_VOCAB } from "@/data/jftPdfPack2Vocab";
import { JFT_PDF_PACK2_KAIWA_DOKKAI } from "@/data/jftPdfPack2KaiwaDokkai";
import { JFT_PDF_PACK3 } from "@/data/jftPdfPack3";
import { JFT_PDF_PACK4 } from "@/data/jftPdfPack4";
import { JFT_IRODORI_TRIAL_EXAM } from "@/data/jftIrodoriTrialExam";
import {
  JFT_S2_EXPRESSIONS,
  JFT_S2_GRAMMAR_SUMMARY,
  JFT_S2_TIPS,
} from "@/data/jftSession2Summary";
import { buildJftPracticePacks } from "@/lib/jftPracticePacks";

describe("JFT-Basic practice bank (398 questions)", () => {
  it("contains PDF pack 1 (132), PDF pack 2 (131), PDF pack 3 (50), PDF pack 4 (36), core (49), and 398 total questions", () => {
    expect(JFT_PDF_PACK_VOCAB).toHaveLength(80);
    expect(JFT_PDF_PACK_KAIWA_DOKKAI).toHaveLength(52);
    expect(JFT_PDF_PACK2_VOCAB).toHaveLength(80);
    expect(JFT_PDF_PACK2_KAIWA_DOKKAI).toHaveLength(51);
    expect(JFT_PDF_PACK3).toHaveLength(50);
    expect(JFT_PDF_PACK4).toHaveLength(36);
    expect(JFT_PRACTICE_QUESTIONS).toHaveLength(398);
    expect(JFT_COUPON_TABLE_ITEMS).toHaveLength(15);
  });

  it("has at least 15 questions in each of the 4 CBT sections", () => {
    const counts = JFT_PRACTICE_QUESTIONS.reduce<Record<string, number>>((acc, q) => {
      acc[q.section] = (acc[q.section] ?? 0) + 1;
      return acc;
    }, {});
    expect(counts.moji_goi).toBeGreaterThanOrEqual(15);
    expect(counts.kaiwa).toBeGreaterThanOrEqual(15);
    expect(counts.choukai).toBeGreaterThanOrEqual(15);
    expect(counts.dokkai).toBeGreaterThanOrEqual(15);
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

  it("keeps the separate 60-question Irodori Trial Exam balanced (15 per section) with valid answers and Choukai audio scripts", () => {
    expect(JFT_IRODORI_TRIAL_EXAM).toHaveLength(60);
    const counts: Record<string, number> = {};
    const ids = new Set<string>();
    for (const q of JFT_IRODORI_TRIAL_EXAM) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      counts[q.section] = (counts[q.section] ?? 0) + 1;
      expect(q.options).toContain(q.correctAnswer);
      expect(q.explanationId.trim().length).toBeGreaterThan(0);
      if (q.section === "choukai") {
        expect((q.audioScriptJa ?? "").trim().length).toBeGreaterThan(15);
      }
    }
    expect(counts).toEqual({ moji_goi: 15, kaiwa: 15, choukai: 15, dokkai: 15 });
  });

  it("provides complete Session 2 summary (6 tips, 16 core grammar patterns, 12 key expressions)", () => {
    expect(JFT_S2_TIPS).toHaveLength(6);
    expect(JFT_S2_GRAMMAR_SUMMARY).toHaveLength(16);
    expect(JFT_S2_EXPRESSIONS).toHaveLength(12);
  });

  it("organizes all 398 questions into neat sequential packs of at most 25 questions matching each section", () => {
    const packs = buildJftPracticePacks(JFT_PRACTICE_QUESTIONS, 25);
    expect(packs).toHaveLength(17);
    let total = 0;
    packs.forEach((p, idx) => {
      expect(p.packNumber).toBe(idx + 1);
      expect(p.questions.length).toBeGreaterThan(0);
      expect(p.questions.length).toBeLessThanOrEqual(25);
      expect(p.globalEnd - p.globalStart + 1).toBe(p.questions.length);
      for (const q of p.questions) {
        expect(q.section).toBe(p.section);
      }
      total += p.questions.length;
    });
    expect(total).toBe(398);
  });
});
