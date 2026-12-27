import { readFileSync } from "node:fs";
import { expect, it } from "vitest";
import { BUNPOU_LEVEL_TOTALS, BUNPOU_TOTAL } from "../data/jlptCounts";
import { filterBunpou, mergeBunpou } from "../lib/bunpouCatalog";
import type { GrammarPoint } from "../types/learning";

const data = (level: number): GrammarPoint[] =>
  JSON.parse(readFileSync(`public/data/bunpou-n${level}.json`, "utf8"));
const n3 = data(3);
const book = filterBunpou(n3, "", true);

it("counts each N3 pattern once and keeps the aggregate in sync", () => {
  expect(n3).toHaveLength(BUNPOU_LEVEL_TOTALS[3]);
  expect(n3.filter(g => g.external_id.startsWith("openjlpt-"))).toHaveLength(101);
  expect(mergeBunpou([], [], n3)).toHaveLength(n3.length);
  expect(new Set(n3.map(g => g.id)).size).toBe(n3.length);
  expect(new Set(n3.map(g => g.external_id)).size).toBe(n3.length);
  expect([1, 2, 3, 4, 5].flatMap(data)).toHaveLength(BUNPOU_TOTAL);
});

it("indexes all 85 N3 Bab 1-12 headings with valid pages, readings, and Indonesian explanations", () => {
  expect(book.map(g => g.n3Bab?.number)).toEqual(Array.from({ length: 85 }, (_, i) => i + 1));
  book.forEach((g, i) => {
    expect(g.jlpt_level).toBe(3);
    expect(g.n3Bab!.bab).toBeGreaterThanOrEqual(1);
    expect(g.n3Bab!.bab).toBeLessThanOrEqual(12);
    expect(g.n3Bab!.page).toBeGreaterThanOrEqual(book[i - 1]?.n3Bab?.page ?? 1);
    expect(g.n3Bab!.page).toBeLessThanOrEqual(29);
    const ex = g.examples[0];
    expect(ex.reading.replace(/\([ぁ-んー]+\)/g, "")).toBe(ex.ja);
    for (const s of [g.formation, g.explanation_id, g.meaning_id, ex.id]) {
      expect(s.trim().length).toBeGreaterThan(0);
    }
  });
});

it("filters N3 by #number, bab X, and meaning without mixing levels", () => {
  expect(filterBunpou(n3, "#1", true)[0].n3Bab?.bab).toBe(1);
  expect(filterBunpou(n3, "bab 12", true)).toHaveLength(6);
  expect(filterBunpou(n3, "#85", true)[0].n3Bab?.page).toBe(29);
  expect(filterBunpou(n3, "86", true)).toHaveLength(0);
});
