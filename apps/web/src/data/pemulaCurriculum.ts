import { PEMULA_CHAPTERS_A } from "@/data/pemulaChaptersA";
import { PEMULA_CHAPTERS_B } from "@/data/pemulaChaptersB";
import { PEMULA_EXPANSIONS_A } from "@/data/pemulaExpansionsA";
import { PEMULA_EXPANSIONS_B } from "@/data/pemulaExpansionsB";
import type { PemulaChapter, PemulaChapterExpansion, PemulaModuleGroup } from "@/types/pemula";

export const PEMULA_MODULE_GROUPS: Array<{
  id: PemulaModuleGroup;
  shortLabel: string;
  description: string;
}> = [
  {
    id: "Fondasi (Bab 1–5)",
    shortLabel: "Bab 1–5",
    description: "Perkenalan, benda, lokasi, harga, jam, dan perpindahan dasar.",
  },
  {
    id: "Aktivitas & Sifat (Bab 6–10)",
    shortLabel: "Bab 6–10",
    description: "Objek aktivitas, memberi-menerima, kata sifat, kesukaan, dan posisi.",
  },
  {
    id: "Keinginan & Bentuk-Te (Bab 11–15)",
    shortLabel: "Bab 11–15",
    description: "Satuan bilangan, perbandingan, keinginan, bentuk-Te, dan izin/larangan.",
  },
  {
    id: "Bentuk-Nai, Kamus & Ta (Bab 16–20)",
    shortLabel: "Bab 16–20",
    description: "Rangkaian kalimat, kewajiban, hobi, pengalaman, dan bentuk biasa.",
  },
  {
    id: "Bentuk Biasa & Pengandaian (Bab 21–25)",
    shortLabel: "Bab 21–25",
    description: "Pendapat, anak kalimat, waktu/arah, bantuan, dan pengandaian.",
  },
];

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
