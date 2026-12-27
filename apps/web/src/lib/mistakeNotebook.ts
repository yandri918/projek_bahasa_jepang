export type MistakeSource = "belajar" | "bank_soal" | "simulasi";

export interface MistakeEntry {
  id: string;
  source: MistakeSource;
  jlptLevel: 5 | 4 | 3 | 2 | 1;
  categoryLabel: string;
  promptJa: string;
  promptSub?: string;
  passageJa?: string;
  options: string[];
  correctAnswer: string;
  lastWrongAnswer: string;
  explanationId?: string;
  wrongCount: number;
  lastWrongAt: string;
}

export const MISTAKE_STORAGE_KEY = "ai_sensei_mistake_notebook_v1";

type Store = Pick<Storage,"getItem"|"setItem">;
export function loadMistakes(storage:Store): MistakeEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = storage.getItem(MISTAKE_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as MistakeEntry[]) : [];
  } catch {
    return [];
  }
}

function saveMistakes(storage:Store,entries: MistakeEntry[]): void {
  if (typeof window === "undefined") return;
  try {
    storage.setItem(MISTAKE_STORAGE_KEY, JSON.stringify(entries.slice(0, 120)));
  } catch {
    // ignore quota errors
  }
}

export function recordMistake(
  storage:Store,
  input: Omit<MistakeEntry, "wrongCount" | "lastWrongAt">
): MistakeEntry[] {
  const existing = loadMistakes(storage);
  const prev = existing.find((item) => item.id === input.id);
  const nowIso = new Date().toISOString();
  const updated: MistakeEntry = {
    ...input,
    wrongCount: prev ? prev.wrongCount + 1 : 1,
    lastWrongAt: nowIso,
  };
  const next = [updated, ...existing.filter((item) => item.id !== input.id)];
  saveMistakes(storage,next);
  return next;
}

export function markMistakeMastered(storage:Store,id: string): MistakeEntry[] {
  const next = loadMistakes(storage).filter((item) => item.id !== id);
  saveMistakes(storage,next);
  return next;
}

export function clearAllMistakes(storage:Store): void {
  saveMistakes(storage,[]);
}
