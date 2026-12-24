import { it, expect } from "vitest";
import { startDiagnostic, diagnosticItems, diagnosticResults } from "@/lib/jftDiagnostic";
import { recommendIrodori } from "@/lib/jftRecommendations";

it("links all 40 diagnostic alternatives and ignores correct answers", () => {
  const first = startDiagnostic();
  for (const d of [first, startDiagnostic(first)]) {
    d.done = true;
    const items = diagnosticItems(d);
    for (const q of items) d.answers[q.id] = q.correctAnswer;
    expect(recommendIrodori(diagnosticResults(d), [])).toEqual([]);
    for (const q of items) {
      d.answers[q.id] = q.options.find(o => o !== q.correctAnswer)!;
      const picks = recommendIrodori(diagnosticResults(d), []);
      expect(picks, q.id).toHaveLength(1);
      expect(picks[0].activities[0].section).toBe(q.section);
      expect(picks[0].priority).toBe(true);
      d.answers[q.id] = q.correctAnswer;
    }
  }
});

it("groups related errors, ranks the weakest skill and keeps completed lessons available", () => {
  const d = startDiagnostic();
  d.ids[1] = "jft-plus-moji_goi-6";
  d.ids[3] = "jft-plus-moji_goi-19";
  const items = diagnosticItems(d);
  d.done = true;
  items.forEach((q,i) => {
    d.answers[q.id] = [1,3,7].includes(i) ? q.options.find(o => o !== q.correctAnswer)! : q.correctAnswer;
  });
  const picks = recommendIrodori(diagnosticResults(d), ["a2-1-l06"]);
  expect(picks).toHaveLength(2);
  expect(picks[0].lesson.id).toBe("a2-1-l06");
  expect(picks[0].activities).toHaveLength(2);
  expect(picks[0].completed).toBe(true);
  expect(picks[1].priority).toBe(false);
});
