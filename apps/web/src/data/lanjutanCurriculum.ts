import { LANJUTAN_CHAPTERS_A } from "@/data/lanjutanChaptersA";
import { LANJUTAN_CHAPTERS_B } from "@/data/lanjutanChaptersB";
import { LANJUTAN_EXPANSIONS_A } from "@/data/lanjutanExpansionsA";
import { LANJUTAN_EXPANSIONS_B } from "@/data/lanjutanExpansionsB";
import type { LanjutanModuleGroup, PemulaChapter, PemulaChapterExpansion } from "@/types/pemula";

export const LANJUTAN_MODULE_GROUPS: Array<{
  id: LanjutanModuleGroup;
  shortLabel: string;
  description: string;
}> = [
  {
    id: "Potensial & Keadaan (Bab 26–30)",
    shortLabel: "Bab 26–30",
    description: "Penjelasan konteks, bentuk potensial, kebiasaan, hasil keadaan & persiapan.",
  },
  {
    id: "Niat, Saran & Syarat (Bab 31–35)",
    shortLabel: "Bab 31–35",
    description: "Bentuk ajakan, niat, anjuran, rambu perintah/larangan, dan pengandaian-Ba.",
  },
  {
    id: "Pasif, Alasan & Tanya (Bab 36–40)",
    shortLabel: "Bab 36–40",
    description: "Agar/supaya, kalimat pasif, nominalisasi の, alasan ので, dan pertanyaan tertanam.",
  },
  {
    id: "Tujuan, Dugaan & Kontras (Bab 41–45)",
    shortLabel: "Bab 41–45",
    description: "Memberi-menerima sopan, tujuan ために, kelihatannya, mudah/sulit, dan padahal.",
  },
  {
    id: "Kausatif & Keigo Bisnis (Bab 46–50)",
    shortLabel: "Bab 46–50",
    description: "Baru saja/seharusnya, kabar, kausatif, Sonkeigo & Kenjougo wawancara kerja.",
  },
];

const ALL_EXPANSIONS: Record<number, PemulaChapterExpansion> = {
  ...LANJUTAN_EXPANSIONS_A,
  ...LANJUTAN_EXPANSIONS_B,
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

export const LANJUTAN_CHAPTERS: PemulaChapter[] = [
  ...LANJUTAN_CHAPTERS_A,
  ...LANJUTAN_CHAPTERS_B,
].map(mergeChapter);
