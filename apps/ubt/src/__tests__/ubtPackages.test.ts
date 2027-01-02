import { describe, expect, it } from "vitest";
import ubtPackages from "../data/ubtPackages.json";
import type { UbtPackage } from "../lib/types";
import { scoreUbtAttempt } from "../lib/ubtScoring";

describe("UBT Packages & Scoring (Audited & Deduplicated)", () => {
  const packages = ubtPackages as UbtPackage[];

  it("memuat paket penuh @ 50 soal per jalur Pemula, Lanjutan, dan JFT-Basic tanpa soal duplikat", () => {
    const full = packages.filter((p) => !p.isTrial);
    expect(full.length).toBeGreaterThanOrEqual(60);
    for (const p of full) {
      expect(p.questions).toHaveLength(50);
    }

    const seenIds = new Set<string>();
    for (const p of packages) {
      for (const q of p.questions) {
        expect(seenIds.has(q.id)).toBe(false);
        seenIds.add(q.id);
      }
    }
  });

  it("memastikan setiap soal di seluruh paket memiliki pilihan valid dan kunci jawaban", () => {
    for (const p of packages) {
      for (const q of p.questions) {
        expect(q.promptJa.trim().length).toBeGreaterThan(0);
        expect(q.choices.length).toBeGreaterThanOrEqual(2);
        expect(q.choices).toContain(q.correctAnswer);
        expect(q.explanationId.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it("menghitung skor skala 250 dan band CEFR JFT-Basic secara akurat", () => {
    const jftPkg = packages.find((p) => p.track === "jft" && !p.isTrial)!;
    const answers40: Record<string, string> = {};
    jftPkg.questions.slice(0, 40).forEach((q) => {
      answers40[q.id] = q.correctAnswer;
    });
    const resPass = scoreUbtAttempt(jftPkg.questions, answers40, "jft");
    expect(resPass.scaledScore250).toBe(200);
    expect(resPass.cefrBand).toBe("A2.2 (Lulus Standar SSW)");
    expect(resPass.passedJft).toBe(true);

    const answers35: Record<string, string> = {};
    jftPkg.questions.slice(0, 35).forEach((q) => {
      answers35[q.id] = q.correctAnswer;
    });
    const resA21 = scoreUbtAttempt(jftPkg.questions, answers35, "jft");
    expect(resA21.scaledScore250).toBe(175);
    expect(resA21.cefrBand).toBe("A2.1 (Dasar Lanjutan)");
    expect(resA21.passedJft).toBe(false);
  });
});
