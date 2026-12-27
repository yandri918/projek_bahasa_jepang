import { JFT_PRACTICE_QUESTIONS as bank, type JftSectionId } from "@/data/jftBasicData";
import { diagnosticIds, type Diagnostic } from "./jftDiagnostic";

export type Attempt = { id: string; correct: boolean };
export const byId = new Map(bank.map(q => [q.id, q]));
export const historyKey = (account: string) => "jft-practice-v1:" + account;

export function readAttempts(raw: string | null): Attempt[] {
  try {
    const items = JSON.parse(raw ?? "[]");
    return Array.isArray(items) ? items.filter(a => a && byId.has(a.id) &&
      typeof a.correct === "boolean").slice(-500) : [];
  } catch { return []; }
}

export function recordAttempt(storage:Pick<Storage,"getItem"|"setItem">, account: string, attempt: Attempt) {
  const key = historyKey(account);
  const next = [...readAttempts(storage.getItem(key)), attempt].slice(-500);
  storage.setItem(key, JSON.stringify(next));
  return next;
}

export function evidence(d: Diagnostic | null, history: Attempt[]) {
  const baseline = d?.done ? d.ids.map(id => ({
    id, correct: byId.get(id)?.correctAnswer === d.answers[id],
  })) : [];
  return [...baseline, ...history];
}

function stimulus(id: string) {
  const q = byId.get(id)!;
  return q.stimulusId || q.audioScriptJa || q.contextJa || id;
}

export function nextAdaptive(attempts: Attempt[], session: Attempt[], section?: JftSectionId, focusId?: string) {
  const used = new Set(session.map(a => stimulus(a.id)));
  const recent = new Map<string, number>();
  const outcomes = new Map<string, boolean[]>();
  const skillKey = (q: typeof bank[number]) => q.section + "/" + q.competency.skill;
  attempts.forEach(({id,correct},i) => {
    const q = byId.get(id);
    if (!q) return;
    recent.set(stimulus(id),i);
    const key = skillKey(q);
    outcomes.set(key, [...(outcomes.get(key) ?? []), correct].slice(-5));
  });
  const pool = bank.filter(q => (!section || section === q.section) &&
    !diagnosticIds.has(q.id) && !used.has(stimulus(q.id)));
  const skills = new Map<string, typeof pool>();
  for (const q of pool) {
    const key = skillKey(q);
    const group = skills.get(key) ?? [];
    group.push(q);
    skills.set(key, group);
  }
  const ranked = [...skills].map(([key, choices]) => {
    const results = outcomes.get(key) ?? [];
    const correct = results.filter(Boolean).length;
    const asked = session.filter(a => skillKey(byId.get(a.id)!) === key).length;
    // Smooth tiny samples. Mix in other skills after consecutive practice.
    const score = (results.length - correct + 1) / (results.length + 2) - asked * 0.09;
    return { key, choices, correct, total: results.length, score };
  }).sort((a,b) => b.score - a.score || b.total - a.total);
  if (!ranked.length) return null;
  const focus = focusId ? byId.get(focusId) : undefined;
  const best = (focus && ranked.find(row => row.key === skillKey(focus))) || ranked[0];
  const unseen = best.choices.filter(q => !recent.has(stimulus(q.id)));
  const q = unseen.length ? unseen[Math.floor(Math.random()*unseen.length)] :
    best.choices.sort((a,b) => recent.get(stimulus(a.id))! - recent.get(stimulus(b.id))!)[0];
  return { q, total: best.total, correct: best.correct };
}
