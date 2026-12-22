export type JlptLevelNum = 5 | 4 | 3 | 2 | 1;

/**
 * Single source of truth for per-level dataset counts in apps/web/public/data/*.json.
 * Shared across Belajar N5–N1, Latihan & Alat (Kanji Canvas, Flashcard Kotoba, Bank Bunpou),
 * and StudyPlanner so numbers are always 100% consistent.
 */
export const KANJI_LEVEL_TOTALS: Record<JlptLevelNum, number> = {
  5: 152,
  4: 172,
  3: 454,
  2: 768,
  1: 838,
};

export const KOTOBA_LEVEL_TOTALS: Record<JlptLevelNum, number> = {
  5: 851,
  4: 785,
  3: 2334,
  2: 2204,
  1: 3857,
};

export const BUNPOU_LEVEL_TOTALS: Record<JlptLevelNum, number> = {
  5: 81,
  4: 98,
  3: 101,
  2: 123,
  1: 123,
};

export const KANJI_TOTAL = Object.values(KANJI_LEVEL_TOTALS).reduce((a, b) => a + b, 0);
export const KOTOBA_TOTAL = Object.values(KOTOBA_LEVEL_TOTALS).reduce((a, b) => a + b, 0);
export const BUNPOU_TOTAL = Object.values(BUNPOU_LEVEL_TOTALS).reduce((a, b) => a + b, 0);
