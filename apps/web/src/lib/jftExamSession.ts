import { JFT_PRACTICE_QUESTIONS as bank, type JftQuestion } from "@/data/jftBasicData";
import { buildJftCbtExam, JFT_CBT_DURATION_SECONDS, JFT_CBT_SECTION_SPECS } from "./jftCbtScoring";

export function examSpecs(strict: boolean) {
  return JFT_CBT_SECTION_SPECS.map((spec,i) => {
    const questionCount = strict ? [13,12,12,13][i] : spec.questionCount;
    return {...spec, questionCount, maxPoints: questionCount * spec.pointsPerQuestion};
  });
}

export function makeExam(strict: boolean) {
  const draw = buildJftCbtExam(bank);
  return examSpecs(strict).flatMap(spec =>
    draw.filter(q => q.section === spec.id).slice(0, spec.questionCount)
  );
}

export function canVisit(strict: boolean, items: JftQuestion[], index: number, target: number) {
  const q = items[index];
  return Boolean(q && items[target] && (!strict ||
    (q.section !== "choukai" && q.section === items[target].section)));
}

export function remaining(deadline: number, now = Date.now()) {
  return Math.max(0, Math.ceil((deadline - now)/1000));
}

export function canPlay(strict: boolean, count: number, busy: boolean) {
  return !busy && (!strict || count < 2);
}

export interface ExamSnapshot {
  strict: boolean;
  deadline: number;
  ids: string[];
  index: number;
  answers: Record<string,string>;
  flagged: Record<string,boolean>;
  plays: Record<string,number>;
}

const lookup = new Map(bank.map(q => [q.id,q]));
export function restoreExam(raw: string | null) {
  if (!raw) return null;
  try {
    const s: ExamSnapshot = JSON.parse(raw);
    const order = examSpecs(s.strict).flatMap(spec => Array(spec.questionCount).fill(spec.id));
    if (typeof s.strict !== "boolean" || !Number.isSafeInteger(s.deadline) ||
        s.deadline <= 0 || s.deadline > Date.now()+JFT_CBT_DURATION_SECONDS*1000 ||
        !Array.isArray(s.ids) || s.ids.length !== order.length || new Set(s.ids).size !== order.length ||
        !Number.isInteger(s.index) || !s.ids[s.index] ||
        !s.ids.every((id,i) => lookup.get(id)?.section === order[i])) return null;
    for (const map of [s.answers,s.flagged,s.plays]) {
      if (!map || typeof map !== "object" || Array.isArray(map) ||
        Object.keys(map).some(id => !s.ids.includes(id))) return null;
    }
    if (Object.entries(s.answers).some(([id,value]) => !lookup.get(id)?.options.includes(value)) ||
        Object.values(s.flagged).some(value => typeof value !== "boolean") ||
        Object.values(s.plays).some(n => !Number.isInteger(n) || n < 0 || (s.strict && n > 2))) return null;
    return {...s, questions:s.ids.map(id => lookup.get(id)!)};
  } catch { return null; }
}
