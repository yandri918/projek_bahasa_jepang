import fs from "node:fs";
import path from "node:path";
import { IRODORI_A2_LESSONS } from "@/data/irodoriA2Data";
import { LANJUTAN_CHAPTERS } from "@/data/lanjutanCurriculum";
import { PEMULA_CHAPTERS } from "@/data/pemulaCurriculum";
import type { GrammarPoint, KanjiEntry, RagSourceCard, VocabEntry } from "@/types/learning";

interface CorpusCache {
  bunpou: GrammarPoint[];
  vocab: VocabEntry[];
  kanji: KanjiEntry[];
  grammarText: string[];
  patterns: string[];
  kanjiText: string[];
  vocabText: string[];
}

let cachedCorpus: CorpusCache | null = null;

function readJsonSafe<T>(filePath: string): T[] {
  try {
    if (!fs.existsSync(filePath)) return [];
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function getCorpus(): CorpusCache {
  if (cachedCorpus) return cachedCorpus;

  const dataDir = path.join(process.cwd(), "public", "data");
  const levels = [5, 4, 3, 2, 1];

  const bunpou: GrammarPoint[] = [];
  const vocab: VocabEntry[] = [];
  const kanji: KanjiEntry[] = [];

  for (const lvl of levels) {
    bunpou.push(...readJsonSafe<GrammarPoint>(path.join(dataDir, `bunpou-n${lvl}.json`)));
    vocab.push(...readJsonSafe<VocabEntry>(path.join(dataDir, `vocab-n${lvl}.json`)));
    kanji.push(...readJsonSafe<KanjiEntry>(path.join(dataDir, `kanji-n${lvl}.json`)));
  }

  cachedCorpus = {
    bunpou, vocab, kanji,
    patterns: bunpou.map(b=>b.pattern.replace(/[〜~・()（）]/g, "").trim()),
    grammarText: bunpou.map(b=>`${b.pattern} ${b.meaning_id} ${b.meaning_en} ${b.formation}`.toLowerCase()),
    kanjiText: kanji.map(k=>`${k.meanings_id.join(" ")} ${k.onyomi.join(" ")} ${k.kunyomi.join(" ")}`.toLowerCase()),
    vocabText: vocab.map(v=>`${v.word} ${v.reading} ${v.romaji} ${v.meanings_id.join(" ")}`.toLowerCase()),
  };
  return cachedCorpus;
}

const STOPWORDS = new Set([
  "apa",
  "yang",
  "dan",
  "atau",
  "di",
  "ke",
  "dari",
  "untuk",
  "dengan",
  "itu",
  "ini",
  "saya",
  "kamu",
  "aku",
  "tolong",
  "buatkan",
  "jelaskan",
  "contoh",
  "kalimat",
  "bahasa",
  "jepang",
  "beda",
  "bedanya",
  "kenapa",
  "bagaimana",
  "cara",
  "soal",
  "latihan",
  "the",
  "and",
  "for",
]);

function extractKanjiChars(text: string): string[] {
  const matches = text.match(/[\u4e00-\u9faf]/g);
  return matches ? Array.from(new Set(matches)) : [];
}

function extractTokens(text: string): string[] {
  const cleaned = text
    .toLowerCase()
    .replace(/[?!.,。、・「」『』()（）:：〜~]/g, " ")
    .split(/\s+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));
  return Array.from(new Set(cleaned));
}

export function retrieveCurriculumContext(
  query: string,
  targetLevel: 1 | 2 | 3 | 4 | 5 = 4,
  limit = 6
): { cards: RagSourceCard[]; promptBlock: string } {
  const corpus = getCorpus();
  const qLower = query.toLowerCase();
  const kanjiChars = extractKanjiChars(query);
  const tokens = extractTokens(query);

  const scored: Array<{ score: number; card: RagSourceCard }> = [];

  // 1. Score Bunpou (Grammar)
  for (let i=0;i<corpus.bunpou.length;i++) {
    const b=corpus.bunpou[i];
    let score = 0;
    const patClean = corpus.patterns[i];
    if (patClean.length >= 1 && query.includes(patClean)) {
      score += patClean.length >= 2 ? 16 : 6;
    }
    const hay = corpus.grammarText[i];
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 4;
    }
    if (score > 0) {
      // Bonus if within learner's target JLPT level (N5=5 is easiest)
      if (b.jlpt_level >= targetLevel) score += 2;
      scored.push({
        score,
        card: {
          id: `BUNPOU-N${b.jlpt_level}-${b.external_id}`,
          kind: "bunpou",
          jlpt_level: b.jlpt_level,
          title: b.pattern,
          reading: b.formation,
          summary_id: b.meaning_id,
          example_ja: b.examples?.[0]?.ja,
        },
      });
    }
  }

  // 2. Score Kanji
  for (let i=0;i<corpus.kanji.length;i++) {
    const k=corpus.kanji[i];
    let score = 0;
    if (kanjiChars.includes(k.character)) {
      score += 18;
    } else {
      const hay = corpus.kanjiText[i];
      for (const tok of tokens) {
        if (hay.includes(tok)) score += 3;
      }
    }
    if (score > 0) {
      if (k.jlpt_level >= targetLevel) score += 1.5;
      scored.push({
        score,
        card: {
          id: `KANJI-N${k.jlpt_level}-${k.character}`,
          kind: "kanji",
          jlpt_level: k.jlpt_level,
          title: `${k.character} (${k.stroke_count} goresan)`,
          reading: [...k.onyomi.slice(0, 2), ...k.kunyomi.slice(0, 2)].join(" / "),
          summary_id: k.meanings_id.slice(0, 4).join(", "),
        },
      });
    }
  }

  // 3. Score Kotoba (Vocab)
  for (let i=0;i<corpus.vocab.length;i++) {
    const v=corpus.vocab[i];
    let score = 0;
    if (v.word.length >= 2 && query.includes(v.word)) {
      score += 15;
    } else if (v.reading.length >= 2 && query.includes(v.reading)) {
      score += 10;
    } else {
      const hay = corpus.vocabText[i];
      for (const tok of tokens) {
        if (hay.includes(tok)) score += 3;
      }
    }
    if (score > 0) {
      if (v.jlpt_level >= targetLevel) score += 1.5;
      scored.push({
        score,
        card: {
          id: `KOTOBA-N${v.jlpt_level}-${v.external_id}`,
          kind: "vocab",
          jlpt_level: v.jlpt_level,
          title: v.word,
          reading: v.reading,
          summary_id: v.meanings_id.slice(0, 3).join(", "),
          example_ja: v.example_ja || undefined,
        },
      });
    }
  }

  // 4. Score Irodori A2 Situational Lessons
  for (const lesson of IRODORI_A2_LESSONS) {
    let score = 0;
    const hay = `${lesson.topicId} ${lesson.titleJa} ${lesson.titleId} ${lesson.canDo} ${lesson.grammarFocus.join(" ")} ${lesson.keyPhrases
      .map((e) => `${e.ja} ${e.id}`)
      .join(" ")}`.toLowerCase();
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 4;
    }
    if (qLower.includes("irodori") || qLower.includes("roleplay") || qLower.includes("kaiwa")) {
      score += 2;
    }
    if (score > 0) {
      scored.push({
        score,
        card: {
          id: `IRODORI-${lesson.book}-L${lesson.lessonNumber}`,
          kind: "irodori",
          jlpt_level: 4,
          title: `${lesson.titleJa} (${lesson.titleId})`,
          summary_id: lesson.canDo,
          example_ja: lesson.keyPhrases[0]?.ja,
        },
      });
    }
  }

  // 5. Score Paket Pemula & Paket Lanjutan (Minna no Nihongo Shokyuu 1 & 2, Bab 1–50)
  for (const ch of [...PEMULA_CHAPTERS, ...LANJUTAN_CHAPTERS]) {
    let score = 0;
    const isLanjutan = ch.chapter >= 26;
    const hay = `bab ${ch.chapter} minna ${isLanjutan ? "lanjutan honsatsu n4" : "pemula n5"} shokyuu ${ch.titleJa} ${ch.titleId} ${ch.goalId} ${ch.patterns
      .map((p) => `${p.pattern} ${p.meaningId}`)
      .join(" ")} ${ch.vocab.map((v) => `${v.ja} ${v.reading} ${v.id}`).join(" ")}`.toLowerCase();
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 4;
    }
    if (
      qLower.includes("minna") ||
      (isLanjutan ? qLower.includes("lanjutan") || qLower.includes("keigo") : qLower.includes("pemula")) ||
      qLower.includes(`bab ${ch.chapter}`)
    ) {
      score += 4;
    }
    if (score > 0) {
      scored.push({
        score,
        card: {
          id: `${isLanjutan ? "LANJUTAN" : "PEMULA"}-BAB${ch.chapter}`,
          kind: "bunpou",
          jlpt_level: ch.jlptTarget,
          title: `Bab ${ch.chapter}: ${ch.titleId} (${ch.titleJa})`,
          summary_id: `${ch.goalId} | Pola: ${ch.patterns.map((p) => p.pattern).join(", ")}`,
          example_ja: ch.patterns[0]?.exampleJa,
        },
      });
    }
  }

  // Sort by score descending, diversify across kinds, take top N
  scored.sort((a, b) => b.score - a.score);
  const picked: RagSourceCard[] = [];
  const seenIds = new Set<string>();
  const kindCount: Record<string, number> = {};

  for (const item of scored) {
    if (picked.length >= limit) break;
    if (seenIds.has(item.card.id)) continue;
    const kc = kindCount[item.card.kind] ?? 0;
    if (kc >= 3 && scored.length > limit) continue;
    seenIds.add(item.card.id);
    kindCount[item.card.kind] = kc + 1;
    picked.push(item.card);
  }

  // Fallback: if query was very generic, sample 4 representative items at targetLevel
  if (picked.length === 0) {
    const levelBunpou = corpus.bunpou.filter((b) => b.jlpt_level === targetLevel).slice(0, 2);
    const levelVocab = corpus.vocab.filter((v) => v.jlpt_level === targetLevel).slice(0, 2);
    for (const b of levelBunpou) {
      picked.push({
        id: `BUNPOU-N${b.jlpt_level}-${b.external_id}`,
        kind: "bunpou",
        jlpt_level: b.jlpt_level,
        title: b.pattern,
        reading: b.formation,
        summary_id: b.meaning_id,
        example_ja: b.examples?.[0]?.ja,
      });
    }
    for (const v of levelVocab) {
      picked.push({
        id: `KOTOBA-N${v.jlpt_level}-${v.external_id}`,
        kind: "vocab",
        jlpt_level: v.jlpt_level,
        title: v.word,
        reading: v.reading,
        summary_id: v.meanings_id.slice(0, 3).join(", "),
      });
    }
  }

  const promptBlock = picked
    .map(
      (c, i) =>
        `[${i + 1}] (${c.id} | ${c.kind.toUpperCase()} N${c.jlpt_level}) ${c.title}${
          c.reading ? ` [${c.reading}]` : ""
        }: ${c.summary_id}${c.example_ja ? ` | Contoh: ${c.example_ja}` : ""}`
    )
    .join("\n");

  return { cards: picked, promptBlock };
}
