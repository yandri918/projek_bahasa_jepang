import {
  LPK_QUIZ_PACKS,
  type LpkQuizPack,
  type LpkQuizQuestion,
} from "@/data/lpkCurriculumData";
import { PEMULA_FUKUSHUU_EXAMS, type FukushuuQuestion } from "@/data/pemulaFukushuuData";
import { PEMULA_FUKUSHUU_BOOK2_EXAMS } from "@/data/pemulaFukushuu2Data";
import { JFT_PRACTICE_QUESTIONS } from "@/data/jftBasicData";
import { JLPT_N5_TRYOUT_CONFIG } from "@/data/jlptN5TryoutData";
import { JLPT_N4_TRYOUT_QUESTIONS } from "@/data/jlptN4TryoutData";
import { MARUGOTO_KANJI_WORDS, type MarugotoLevel } from "@/data/marugotoKanjiData";

export type GeneratedQuizSource = "default" | "bank_lokal" | "gemini_ai";

export interface GeneratedQuizResult {
  packCode: string;
  source: GeneratedQuizSource;
  poolSize: number;
  quiz: LpkQuizPack;
}

/** Deterministic PRNG (Mulberry32) so a packCode can reproduce/verify its shuffle cleanly. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function shuffleWithRng<T>(items: readonly T[], rng: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** Shuffles the 4 options A/B/C/D and updates correctIndex accurately. */
export function shuffleQuestionOptions(
  q: LpkQuizQuestion,
  rng: () => number
): LpkQuizQuestion {
  const tagged = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.correctIndex,
  }));
  const mixed = shuffleWithRng(tagged, rng);
  const nextCorrect = mixed.findIndex((x) => x.isCorrect);
  return {
    ...q,
    options: [
      mixed[0].text,
      mixed[1].text,
      mixed[2].text,
      mixed[3].text,
    ],
    correctIndex: nextCorrect >= 0 ? nextCorrect : 0,
  };
}

function fromFukushuuList(prefix: string, items: readonly FukushuuQuestion[]): LpkQuizQuestion[] {
  return items.map((q, idx) => ({
    id: `${prefix}-${idx + 1}`,
    promptJa: q.promptJa,
    promptId: q.promptId,
    options: [
      q.options[0] ?? "",
      q.options[1] ?? "",
      q.options[2] ?? "",
      q.options[3] ?? "",
    ],
    correctIndex: q.answerIndex,
    explanationId: q.explanationId,
  }));
}

function buildMarugotoKanjiQuestions(
  levels: readonly MarugotoLevel[],
  rng: () => number
): LpkQuizQuestion[] {
  const words = MARUGOTO_KANJI_WORDS.filter(
    (w) =>
      levels.includes(w.level) &&
      w.kanji.length > 0 &&
      w.reading.length > 0 &&
      w.meaningId.length > 0 &&
      !w.kanji.includes("～")
  );

  if (words.length < 8) return [];

  const questions: LpkQuizQuestion[] = [];
  const sampled = shuffleWithRng(words, rng).slice(0, 24);

  for (const w of sampled) {
    // Alternate between Kanji reading and Kanji meaning
    const askReading = questions.length % 2 === 0;
    const distractorPool = words.filter((other) =>
      askReading
        ? other.reading !== w.reading && other.kanji !== w.kanji
        : other.meaningId !== w.meaningId && other.kanji !== w.kanji
    );
    const distractors = shuffleWithRng(distractorPool, rng)
      .slice(0, 3)
      .map((d) => (askReading ? d.reading : d.meaningId));

    const uniqueOpts = Array.from(
      new Set([askReading ? w.reading : w.meaningId, ...distractors])
    );
    if (uniqueOpts.length !== 4) continue;

    questions.push({
      id: `mrg-${w.no}-${askReading ? "yomi" : "imi"}`,
      promptJa: askReading
        ? `次の漢字の読み方はどれですか。\n【 ${w.kanji} 】`
        : `次のことばの意味はどれですか。\n【 ${w.kanji}（${w.reading}） 】`,
      promptId: askReading
        ? `Pilih cara baca (hiragana) yang tepat untuk Kanji 【${w.kanji}】:`
        : `Pilih arti bahasa Indonesia yang tepat untuk kata 【${w.kanji}】:`,
      options: [uniqueOpts[0], uniqueOpts[1], uniqueOpts[2], uniqueOpts[3]],
      correctIndex: 0,
      explanationId: `${w.kanji} (${w.reading}) = ${w.meaningId} [${w.level} · ${w.topic}].`,
    });
  }

  return questions;
}

function buildN5Pool(): LpkQuizQuestion[] {
  return JLPT_N5_TRYOUT_CONFIG.questions
    .filter(
      (q) =>
        q.session !== "choukai" &&
        !q.showInfoTable &&
        !q.contextJa &&
        q.options.length === 4
    )
    .map((q) => {
      const idx = q.options.indexOf(q.correctAnswer);
      return {
        id: `gen-${q.id}`,
        promptJa: q.promptJa,
        promptId: q.promptId,
        options: [q.options[0], q.options[1], q.options[2], q.options[3]],
        correctIndex: idx >= 0 ? idx : 0,
        explanationId: q.explanationId,
      };
    });
}

function buildN4Pool(): LpkQuizQuestion[] {
  return JLPT_N4_TRYOUT_QUESTIONS.filter(
    (q) =>
      q.session !== "choukai" &&
      !q.showInfoTable &&
      !q.contextJa &&
      q.options.length === 4
  ).map((q) => {
    const idx = q.options.indexOf(q.correctAnswer);
    return {
      id: `gen-${q.id}`,
      promptJa: q.promptJa,
      promptId: q.promptId,
      options: [q.options[0], q.options[1], q.options[2], q.options[3]],
      correctIndex: idx >= 0 ? idx : 0,
      explanationId: q.explanationId,
    };
  });
}

function buildJftPool(): LpkQuizQuestion[] {
  return JFT_PRACTICE_QUESTIONS.filter(
    (q) =>
      q.section !== "choukai" &&
      q.options.length === 4 &&
      !q.showCouponTable &&
      Boolean(q.contextJa)
  ).map((q) => {
    const idx = q.options.indexOf(q.correctAnswer);
    return {
      id: `gen-jft-${q.id}`,
      promptJa: q.contextJa ?? q.promptId,
      promptId: `${q.situation}: ${q.promptId}`,
      options: [q.options[0], q.options[1], q.options[2], q.options[3]],
      correctIndex: idx >= 0 ? idx : 0,
      explanationId: q.explanationId,
    };
  });
}

function deduplicateByPrompt(items: readonly LpkQuizQuestion[]): LpkQuizQuestion[] {
  const seen = new Set<string>();
  const out: LpkQuizQuestion[] = [];
  for (const item of items) {
    const key = item.promptJa.trim();
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

/**
 * Opsi 1: Generates a fresh, non-static LPK quiz pack (20Q for Ulangan Harian, 25Q for Ujian Akhir)
 * from our verified local Minna I-II, JLPT N5-N4, Marugoto Kanji, and JFT-Basic pools.
 * Every pack has a unique packCode (e.g. PKT-UH1-A7F2) for CBT & printable PDF A4 matching.
 */
export function generateDynamicLpkQuizPack(
  quizId: string,
  options?: { seed?: string; topicHint?: string }
): GeneratedQuizResult {
  const basePack =
    LPK_QUIZ_PACKS.find((p) => p.id === quizId) ?? LPK_QUIZ_PACKS[0];
  const rawSeed =
    options?.seed?.trim() ||
    `${quizId}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
  const rng = mulberry32(hashSeed(rawSeed));

  const codeTag =
    basePack.id === "lpk-uh-1"
      ? "UH1"
      : basePack.id === "lpk-uh-2"
        ? "UH2"
        : basePack.id === "lpk-uh-3"
          ? "UH3"
          : "JFT";
  const shortHash = hashSeed(rawSeed).toString(36).toUpperCase().slice(0, 4).padStart(4, "0");
  const packCode = `PKT-${codeTag}-${shortHash}`;

  const fuk1To8 = PEMULA_FUKUSHUU_EXAMS.find((e) => e.id === "fuk-1-8")?.questions ?? [];
  const fuk9To17 = PEMULA_FUKUSHUU_EXAMS.find((e) => e.id === "fuk-9-17")?.questions ?? [];
  const fuk18To25 = PEMULA_FUKUSHUU_EXAMS.find((e) => e.id === "fuk-18-25")?.questions ?? [];
  const fuk1To25 = PEMULA_FUKUSHUU_EXAMS.find((e) => e.id === "fuk-1-25")?.questions ?? [];
  const allMinna2 = PEMULA_FUKUSHUU_BOOK2_EXAMS.flatMap((e) => e.questions);

  let rawPool: LpkQuizQuestion[] = [];

  if (basePack.id === "lpk-uh-1") {
    rawPool = [
      ...fromFukushuuList("g-f1", fuk1To8),
      ...fromFukushuuList("g-f4", fuk1To25),
      ...buildN5Pool(),
      ...buildMarugotoKanjiQuestions(["入門 (A1)"], rng),
    ];
  } else if (basePack.id === "lpk-uh-2") {
    rawPool = [
      ...fromFukushuuList("g-f2", fuk9To17),
      ...fromFukushuuList("g-f3", fuk18To25),
      ...fromFukushuuList("g-f4", fuk1To25),
      ...buildN5Pool(),
      ...buildMarugotoKanjiQuestions(["初級1 (A2-1)"], rng),
    ];
  } else if (basePack.id === "lpk-uh-3") {
    rawPool = [
      ...fromFukushuuList("g-m2", allMinna2),
      ...buildN4Pool(),
      ...buildMarugotoKanjiQuestions(["初級2 (A2-2)"], rng),
    ];
  } else {
    rawPool = [
      ...basePack.questions,
      ...buildJftPool(),
      ...buildN4Pool(),
      ...buildMarugotoKanjiQuestions(["初級1 (A2-1)", "初級2 (A2-2)"], rng),
    ];
  }

  const dedupedPool = deduplicateByPrompt(rawPool);
  const targetCount = basePack.kind === "final_exam" ? 25 : 20;

  // Optional topicHint boosts matching questions to the front of the pool
  const hint = options?.topicHint?.trim().toLowerCase() ?? "";
  let orderedPool = shuffleWithRng(dedupedPool, rng);
  if (hint.length >= 2) {
    const tokens = hint.split(/\s+/).filter((t) => t.length >= 2);
    const matched = orderedPool.filter((q) => {
      const hay = `${q.promptJa} ${q.promptId} ${q.explanationId}`.toLowerCase();
      return tokens.some((tok) => hay.includes(tok));
    });
    const rest = orderedPool.filter((q) => !matched.includes(q));
    orderedPool = [...matched, ...rest];
  }

  const picked = orderedPool
    .slice(0, targetCount)
    .map((q, idx) =>
      shuffleQuestionOptions(
        {
          ...q,
          id: `${packCode.toLowerCase()}-q${idx + 1}`,
        },
        rng
      )
    );

  return {
    packCode,
    source: "bank_lokal",
    poolSize: dedupedPool.length,
    quiz: {
      ...basePack,
      questions: picked,
    },
  };
}
