import { PEMULA_CHAPTERS_A } from "@/data/pemulaChaptersA";
import { PEMULA_CHAPTERS_B } from "@/data/pemulaChaptersB";
import { PEMULA_EXPANSIONS_A } from "@/data/pemulaExpansionsA";
import { PEMULA_EXPANSIONS_B } from "@/data/pemulaExpansionsB";
import type { PemulaChapter, PemulaChapterExpansion } from "@/types/pemula";

export { PEMULA_MODULE_GROUPS } from "@/data/pemulaGroups";

const ALL_EXPANSIONS: Record<number, PemulaChapterExpansion> = {
  ...PEMULA_EXPANSIONS_A,
  ...PEMULA_EXPANSIONS_B,
};

function mergeChapter(base: PemulaChapter): PemulaChapter {
  const exp = ALL_EXPANSIONS[base.chapter];
  if (!exp) return base;
  return {
    ...base,
    vocab: [...base.vocab, ...exp.extraVocab],
    patterns: exp.extraPatterns ? [...base.patterns, ...exp.extraPatterns] : base.patterns,
    commonMistakes: exp.commonMistakes,
    renshuuDrills: exp.renshuuDrills,
    quiz: [...base.quiz, ...exp.extraQuiz],
  };
}

export const PEMULA_CHAPTERS: PemulaChapter[] = [
  ...PEMULA_CHAPTERS_A,
  ...PEMULA_CHAPTERS_B,
].map(mergeChapter);
