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
    if (!local.gakushudo && !local.n3Bab) continue;
    const key = patternKey(local.pattern);
    const first = rows.get(key)!;
    if (first === local) continue;
    const useLocal = !cms.includes(first) && first.external_id === local.external_id;
    const indexFields = {
      ...(local.gakushudo ? { gakushudo: local.gakushudo } : {}),
      ...(local.n3Bab ? { n3Bab: local.n3Bab } : {}),
    };
    rows.set(key, useLocal
      ? { ...first, ...local, id: first.id }
      : { ...first, ...indexFields });
  }
  return [...rows.values()];
}

export function filterBunpou(list: GrammarPoint[], query: string, bookOnly: boolean) {
  const q = query.trim().toLowerCase();
  const number = /^#?\d+$/.test(q) ? Number(q.replace("#", "")) : null;
  const babMatch = /^bab\s*(\d+)$/.exec(q);
  const babNum = babMatch ? Number(babMatch[1]) : null;
  const results = list.filter(g => {
    if (bookOnly) {
      if (g.jlpt_level === 2 && !g.gakushudo) return false;
      if (g.jlpt_level === 3 && !g.n3Bab) return false;
    }
    if (!q) return true;
    if (number !== null && g.jlpt_level === 2) return g.gakushudo?.number === number;
    if (number !== null && g.jlpt_level === 3) return g.n3Bab?.number === number;
    if (babNum !== null && g.jlpt_level === 3) return g.n3Bab?.bab === babNum;
    return [g.pattern, g.meaning_id, g.meaning_en, g.explanation_id, g.formation]
      .some(value => value.toLowerCase().includes(q));
  });
  return bookOnly
    ? results.sort((a, b) => {
        if (a.gakushudo && b.gakushudo) return a.gakushudo.number - b.gakushudo.number;
        if (a.n3Bab && b.n3Bab) return a.n3Bab.number - b.n3Bab.number;
        return 0;
      })
    : results;
}
