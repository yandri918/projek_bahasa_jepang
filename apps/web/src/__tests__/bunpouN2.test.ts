import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { BUNPOU_LEVEL_TOTALS, BUNPOU_TOTAL } from "../data/jlptCounts";
import { filterBunpou, mergeBunpou } from "../lib/bunpouCatalog";
import type { GrammarPoint } from "../types/learning";

const data = (level: number): GrammarPoint[] =>
  JSON.parse(readFileSync(`public/data/bunpou-n${level}.json`, "utf8"));
const n2 = data(2);
const book = filterBunpou(n2, "", true);

it("counts each N2 pattern once and keeps the aggregate in sync", () => {
  expect(n2).toHaveLength(BUNPOU_LEVEL_TOTALS[2]);
  expect(n2.filter(g => g.external_id.startsWith("openjlpt-"))).toHaveLength(123);
  expect(mergeBunpou([], [], n2)).toHaveLength(n2.length);
  expect(new Set(n2.map(g => g.id)).size).toBe(n2.length);
  expect(new Set(n2.map(g => g.external_id)).size).toBe(n2.length);
  expect([1, 2, 3, 4, 5].flatMap(data)).toHaveLength(BUNPOU_TOTAL);
});

it("indexes all 112 headings once with readings and Indonesian explanations", () => {
  expect(book.map(g => g.gakushudo?.number)).toEqual(Array.from({length: 112}, (_, i) => i + 1));
  expect(book.filter(g => g.external_id.startsWith("openjlpt-"))).toHaveLength(26);
  book.forEach((g, i) => {
    expect(g.jlpt_level).toBe(2);
    expect(g.gakushudo!.page).toBeGreaterThanOrEqual(book[i - 1]?.gakushudo?.page ?? 1);
    expect(g.gakushudo!.page).toBeLessThanOrEqual(100);
    const ex = g.examples[0];
    expect(ex.reading).toMatch(/\([ぁ-んー]+\)/);
    expect(ex.reading?.replace(/\([ぁ-んー]+\)/g, "")).toBe(ex.ja);
    for (const s of [g.formation, g.explanation_id, g.meaning_id, g.meaning_en, ex.id]) {
      expect(s.trim().length).toBeGreaterThan(0);
    }
  });
});

it("searches by heading, meaning and form without mixing up similar patterns", () => {
  expect(filterBunpou(n2, "#28", true).map(g => g.pattern)).toEqual(["〜向け"]);
  expect(filterBunpou(n2, "cocok untuk", true)[0].pattern).toBe("〜向き");
  expect(filterBunpou(n2, "86", true)[0].gakushudo?.page).toBe(75);
  expect(filterBunpou(n2, "次第だ", false).length).toBeGreaterThanOrEqual(2);
  expect(filterBunpou(n2, "113", true)).toHaveLength(0);
});

it("keeps the book index alongside CMS overrides and legacy seeds", () => {
  const local = book[5];
  const older = { ...local, gakushudo: undefined, meaning_id: "legacy" };
  const cms = { ...older, external_id: "cms-test", meaning_id: "editor" };
  expect(mergeBunpou([], [older], [local])).toEqual([local]);
  expect(mergeBunpou([cms], [older], [local])).toEqual([{ ...cms, gakushudo: local.gakushudo }]);
});
