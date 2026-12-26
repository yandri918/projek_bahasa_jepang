import { buildJftCbtExam } from "@/lib/jftCbtScoring";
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

describe("JFT-Basic practice bank (1400 questions)", () => {
  it("keeps legacy pack IDs and separates the two questions per new stimulus", () => {
    const bank=JFT_PRACTICE_QUESTIONS;
    const packs=buildJftPracticePacks(bank);
    const old=buildJftPracticePacks(bank.filter(q=>!q.id.startsWith("jft-life-")));
    expect(old).toHaveLength(40);
    expect(packs.slice(0,40)).toEqual(old);
    const fresh=packs.slice(40).flatMap(p=>p.questions);
    expect(fresh).toHaveLength(400);
    expect(new Set(fresh.map(q=>q.stimulusId)).size).toBe(200);
    for (const q of fresh) {
      expect(q.id.startsWith("jft-life-")).toBe(true);
      expect(q.distractorNote.length).toBeGreaterThan(10);
    }
    expect(bank.filter(q=>q.id.startsWith("jft-life-")).every(q=>q.competency.source==="ai")).toBe(true);
  });
  it("contains PDF pack 1 (132), PDF pack 2 (131), PDF pack 3 (50), PDF pack 4 (36), core (49), daily (28), plus (574), life (400), and 1400 total questions", () => {
    expect(JFT_PDF_PACK_VOCAB).toHaveLength(80);
    expect(JFT_PDF_PACK_KAIWA_DOKKAI).toHaveLength(52);
    expect(JFT_PDF_PACK2_VOCAB).toHaveLength(80);
    expect(JFT_PDF_PACK2_KAIWA_DOKKAI).toHaveLength(51);
    expect(JFT_PDF_PACK3).toHaveLength(50);
    expect(JFT_PDF_PACK4).toHaveLength(36);
    expect(JFT_PRACTICE_QUESTIONS).toHaveLength(1400);
    expect(JFT_COUPON_TABLE_ITEMS).toHaveLength(15);
  });

  it("has exactly 350 questions in each of the 4 CBT sections", () => {
    const counts = JFT_PRACTICE_QUESTIONS.reduce<Record<string, number>>((acc, q) => {
      acc[q.section] = (acc[q.section] ?? 0) + 1;
      return acc;
    }, {});
    expect(counts).toEqual({ moji_goi: 350, kaiwa: 350, choukai: 350, dokkai: 350 });
  });

  it("keeps new listening and reading material distinct and playable in practice and CBT", () => {
    const daily = JFT_PRACTICE_QUESTIONS.filter(q => q.id.startsWith("jft-daily-"));
    expect(daily).toHaveLength(28);
    const texts = new Set<string>();
    for (const q of daily) {
      const text = q.section === "choukai" ? q.audioScriptJa : q.contextJa;
      expect(text).toMatch(/[ぁ-んァ-ン一-龯]/);
      expect(new Set(q.options).size).toBe(q.options.length);
      expect(q.distractorNote.trim()).not.toBe("");
      texts.add(text!);
    }
    expect(texts.size).toBe(daily.length);
    for (const section of ["choukai", "dokkai"]) {
      const exam = buildJftCbtExam([...daily, ...JFT_PRACTICE_QUESTIONS.filter(q => !daily.some(item => item.id === q.id))], () => 0.999);
      expect(exam.filter(q => q.section === section).some(q => daily.some(item => item.id === q.id))).toBe(true);
      const packs = buildJftPracticePacks(JFT_PRACTICE_QUESTIONS);
      expect(packs.filter(p => p.section === section).flatMap(p => p.questions)
        .filter(q => daily.some(item => item.id === q.id))).toHaveLength(section === "choukai" ? 16 : 12);
    }
  });

  it("checks every stimulus and avoids repeated texts in CBT", () => {
    const signatures = new Set<string>();
    for (const q of JFT_PRACTICE_QUESTIONS) {
      const stimulus = q.audioScriptJa || q.contextJa || q.visualCaptionId;
      expect(new Set(q.options).size).toBe(q.options.length);
      if (q.section === "choukai") expect(q.audioScriptJa).toMatch(/[ぁ-ん]/);
      if (q.id.startsWith("jft-plus-")) {
        expect(stimulus).toBeTruthy();
        expect(q.distractorNote.trim()).toBeTruthy();
      }
      const sig = JSON.stringify([stimulus, q.promptId, [...q.options].sort()]);
      expect(signatures.has(sig), q.id).toBe(false);
      signatures.add(sig);
    }
    for (const seed of [0, 0.1, 0.3, 0.6, 0.999]) {
      const exam = buildJftCbtExam(JFT_PRACTICE_QUESTIONS, () => seed);
      for (const section of ["kaiwa", "choukai", "dokkai"]) {
        const texts = exam.filter(q => q.section === section).map(q => q.stimulusId || q.audioScriptJa || q.contextJa || q.id);
        expect(new Set(texts).size).toBe(15);
      }
    }
  });

  it("keeps Japanese questions and choices separate from Indonesian review text", () => {
    for (const q of [...JFT_PRACTICE_QUESTIONS, ...JFT_IRODORI_TRIAL_EXAM]) {
      expect(q.promptJa, q.id).toMatch(/[ぁ-んァ-ン一-龯]/);
      const visible = [q.promptJa, q.contextJa, q.audioScriptJa, ...q.options,
        "visualCaptionJa" in q ? q.visualCaptionJa : ""].join(" ");
      const words = visible.match(/[A-Za-z]{2,}/g) ?? [];
      expect(words.filter(w => !["DVD","KUMASUKE","XX","JFT","POP","ATM","cm","ST","kg","CR","AS","AED"].includes(w)), q.id).toEqual([]);
      expect(new Set(q.options).size, q.id).toBe(q.options.length);
      expect(q.options, q.id).toContain(q.correctAnswer);
    }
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

  it("organizes all 1400 questions into neat sequential packs of at most 25 questions matching each section", () => {
    const packs = buildJftPracticePacks(JFT_PRACTICE_QUESTIONS, 25);
    expect(packs).toHaveLength(56);
    let total = 0;
    packs.forEach((p, idx) => {
      expect(p.packNumber).toBe(idx + 1);
      expect(p.questions.length).toBeGreaterThan(0);
      expect(p.questions.length).toBe(25);
      const groups = p.questions.map(q => q.stimulusId || q.id);
      expect(new Set(groups).size).toBe(25);
      expect(p.globalEnd - p.globalStart + 1).toBe(p.questions.length);
      for (const q of p.questions) {
        expect(q.section).toBe(p.section);
      }
      total += p.questions.length;
    });
    expect(total).toBe(1400);
  });
});
