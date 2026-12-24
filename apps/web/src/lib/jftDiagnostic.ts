import { JFT_PRACTICE_QUESTIONS, type JftQuestion } from "@/data/jftBasicData";
import { summarizeJftSections } from "./jftCbtScoring";

export interface Diagnostic {
  ids: string[];
  answers: Record<string, string>;
  index: number;
  done: boolean;
}

const bank = new Map(JFT_PRACTICE_QUESTIONS.map(q => [q.id, q]));
// Pair reading and writing with practical language tasks. Each slot has two alternatives.
const slots = [
  ["moji_goi", 2, 5], ["moji_goi", 6, 11], ["moji_goi", 12, 17],
  ["moji_goi", 19, 22], ["moji_goi", 27, 30],
  ["kaiwa", 3, 5], ["kaiwa", 16, 36], ["kaiwa", 45, 48],
  ["kaiwa", 61, 64], ["kaiwa", 101, 115],
  ["ch", 2, 13], ["ch", 5, 10], ["ch", 6, 12], ["ch", 9, 15], ["ch", 14, 16],
  ["dk", 1, 8], ["dk", 2, 10], ["dk", 3, 12], ["dk", 4, 9], ["dk", 5, 11],
] as const;
const pairs = slots.map(([kind, a, b]) => [a,b].map(n =>
  (kind === "dk" || kind === "ch" ? "jft-daily-" : "jft-plus-") + kind + "-" + n
));

export const diagnosticIds = new Set(pairs.flat());

export function startDiagnostic(previous?: Diagnostic): Diagnostic {
  const ids = pairs.map(([a,b], i) => previous
    ? previous.ids[i] === a ? b : a
    : Math.random() < 0.5 ? a : b);
  return { ids, answers: {}, index: 0, done: false };
}

export function restoreDiagnostic(raw: string | null): Diagnostic | null {
  if (!raw) return null;
  try {
    const d = JSON.parse(raw);
    if (!Array.isArray(d.ids) || d.ids.length !== pairs.length ||
        !pairs.every((pair,i) => pair.includes(d.ids[i])) ||
        !Number.isInteger(d.index) || d.index < 0 || d.index >= pairs.length ||
        typeof d.done !== "boolean" || !d.answers || typeof d.answers !== "object" ||
        Array.isArray(d.answers)) return null;
    // Previously saved answers used Indonesian labels. Keep their original choice index.
    for (const [id, value] of Object.entries(d.answers)) {
      const item = bank.get(id);
      if (!item || typeof value !== "string") return null;
      const oldIndex = item.originalOptions?.indexOf(value) ?? -1;
      if (oldIndex >= 0) d.answers[id] = item.options[oldIndex];
    }
    const valid = Object.entries(d.answers).every(([id,value]) =>
      d.ids.includes(id) && bank.get(id)?.options.includes(value as string));
    if (!valid || (d.done && Object.keys(d.answers).length !== pairs.length)) return null;
    return d;
  } catch { return null; }
}

export function diagnosticItems(d: Diagnostic): JftQuestion[] {
  return d.ids.map(id => bank.get(id)!);
}

export function diagnosticResults(d: Diagnostic) {
  const items = diagnosticItems(d);
  const scores = summarizeJftSections(items, d.answers);
  const min = Math.min(...scores.map(s => s.correct));
  return scores.map(s => ({
    ...s,
    priority: min < s.total && s.correct === min,
    mistakes: items.filter(q => q.section === s.id && d.answers[q.id] !== q.correctAnswer),
  })).sort((a,b) => a.correct - b.correct);
}
