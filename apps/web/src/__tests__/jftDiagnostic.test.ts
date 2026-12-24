import { describe, expect, it } from "vitest";
import { diagnosticItems, diagnosticResults, restoreDiagnostic, startDiagnostic } from "@/lib/jftDiagnostic";
import { buildJftPracticePacks } from "@/lib/jftPracticePacks";
import { JFT_PRACTICE_QUESTIONS } from "@/data/jftBasicData";

describe("JFT diagnostic", () => {
  it("covers each skill and switches every item on the next attempt", () => {
    const a = startDiagnostic();
    const b = startDiagnostic(a);
    expect(new Set([...a.ids,...b.ids]).size).toBe(40);
    for (const d of [a,b]) {
      for (const s of diagnosticResults(d)) {
        expect(s.total).toBe(5);
        expect(buildJftPracticePacks(JFT_PRACTICE_QUESTIONS).some(p =>
          p.section === s.id && p.questions.every(q => !d.ids.includes(q.id)))).toBe(true);
      }
      for (const q of diagnosticItems(d)) {
        expect(q.audioScriptJa ?? q.contextJa).toBeTruthy();
        expect(q.options).toContain(q.correctAnswer);
      }
    }
  });
  it("preserves the choice index for previously stored Indonesian answers", () => {
    const d = startDiagnostic();
    const q = diagnosticItems(d)[10];
    d.answers[q.id] = q.originalOptions![1];
    expect(restoreDiagnostic(JSON.stringify(d))?.answers[q.id]).toBe(q.options[1]);
  });
  it("resumes, rejects broken sessions, and reports tied weaknesses", () => {
    const d = startDiagnostic();
    const items = diagnosticItems(d);
    d.answers[items[0].id] = items[0].correctAnswer;
    d.index = 1;
    expect(restoreDiagnostic(JSON.stringify(d))).toEqual(d);
    expect(restoreDiagnostic("invalid")).toBeNull();
    expect(restoreDiagnostic(JSON.stringify({...d, done:true}))).toBeNull();
    for (const q of items) d.answers[q.id] = q.correctAnswer;
    d.done = true;
    expect(restoreDiagnostic(JSON.stringify(d))).toEqual(d);
    expect(diagnosticResults(d).some(s => s.priority)).toBe(false);
    for (const i of [10,11,15,16]) {
      const q = items[i];
      d.answers[q.id] = q.options.find(o => o !== q.correctAnswer)!;
    }
    expect(diagnosticResults(d).filter(s => s.priority).map(s => [s.id,s.percentage]))
      .toEqual([["choukai",60],["dokkai",60]]);
  });
});
