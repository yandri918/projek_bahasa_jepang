import { expect, it } from "vitest";
import { JFT_PRACTICE_QUESTIONS as bank, JFT_SECTION_GUIDES } from "@/data/jftBasicData";
import { diagnosticIds, startDiagnostic, diagnosticItems } from "@/lib/jftDiagnostic";
import { evidence, nextAdaptive, readAttempts, type Attempt } from "@/lib/jftAdaptive";

it("covers all 1,000 questions with section, source and skill", () => {
  expect(bank).toHaveLength(1000);
  expect(new Set(bank.map(q=>q.competency.skill)).size).toBe(16);
  for (const q of bank) {
    expect(q.competency.label).toBeTruthy();
    expect(q.competency.section).toBe(q.section);
    expect(q.competency.source).toBeTruthy();
  }
});

it("prioritizes a missed listening skill and adapts after five successful attempts", () => {
  const d = startDiagnostic();
  d.done = true;
  for (const q of diagnosticItems(d)) d.answers[q.id] = q.correctAnswer;
  const missed = d.ids[11];
  d.answers[missed] = "wrong";
  const first = nextAdaptive(evidence(d, []), [])!;
  const fromLesson = nextAdaptive(evidence(d, []), [], "moji_goi", d.ids[0])!;
  expect(fromLesson.q.competency.skill).toBe("reading");
  expect(diagnosticIds.has(fromLesson.q.id)).toBe(false);
  expect(first.q.section).toBe("choukai");
  expect(first.q.competency.skill).toBe("time");
  const history = Array.from({length:5},()=>({id:first.q.id, correct:true}));
  expect(nextAdaptive(evidence(d, history), [], "choukai")!.q.competency.skill).not.toBe("time");
});

it("keeps each section playable without reused stimuli or diagnostic questions", () => {
  for (const section of JFT_SECTION_GUIDES) {
    const session: Attempt[] = [];
    const stimuli = new Set<string>();
    for(let i=0;i<10;i++){
      const {q} = nextAdaptive(session, session, section.id)!;
      expect(q.section).toBe(section.id);
      expect(diagnosticIds.has(q.id)).toBe(false);
      stimuli.add(q.stimulusId || q.audioScriptJa || q.contextJa || q.id);
      session.push({id:q.id, correct:i%2===0});
    }
    expect(stimuli.size).toBe(10);
  }
  expect(readAttempts("invalid")).toEqual([]);
  expect(readAttempts('[{"id":"missing","correct":true}]')).toEqual([]);
});
