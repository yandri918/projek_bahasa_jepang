import type { GrammarPoint } from "@/types/learning";

function patternKey(pattern: string) {
  return pattern.replace(/[〜~・\s()（）/／]/g, "").toLowerCase();
}

export function mergeBunpou(
  cms: GrammarPoint[], database: GrammarPoint[], bundle: GrammarPoint[]
) {
  const rows = new Map<string, GrammarPoint>();
  for (const item of [...cms, ...database, ...bundle]) {
    const key = patternKey(item.pattern);
    if (!rows.has(key)) rows.set(key, item);
  }
  // Keep editorial overrides and carry the book index across equivalent entries.
  // A legacy OpenJLPT seed can have the same external ID but older translations.
  for (const local of bundle) {
    if (!local.gakushudo) continue;
    const key = patternKey(local.pattern);
    const first = rows.get(key)!;
    if (first === local) continue;
    const useLocal = !cms.includes(first) && first.external_id === local.external_id;
    rows.set(key, useLocal
      ? { ...first, ...local, id: first.id }
      : { ...first, gakushudo: local.gakushudo });
  }
  return [...rows.values()];
}

export function filterBunpou(list: GrammarPoint[], query: string, bookOnly: boolean) {
  const q = query.trim().toLowerCase();
  const number = /^#?\d+$/.test(q) ? Number(q.replace("#", "")) : null;
  const results = list.filter(g => {
    if (bookOnly && !g.gakushudo) return false;
    if (!q) return true;
    if (number !== null && g.jlpt_level === 2) return g.gakushudo?.number === number;
    return [g.pattern, g.meaning_id, g.meaning_en, g.explanation_id, g.formation]
      .some(value => value.toLowerCase().includes(q));
  });
  return bookOnly
    ? results.sort((a, b) => a.gakushudo!.number - b.gakushudo!.number)
    : results;
}
