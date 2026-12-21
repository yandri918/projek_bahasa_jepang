import type { GrammarPoint, KanjiEntry, VocabEntry } from "@/types/learning";

export type JlptLevel = 5 | 4 | 3 | 2 | 1;
export type ExamSection = "moji" | "goi" | "bunpou";

export interface SimulasiQuestion {
  id: string;
  section: ExamSection;
  sectionLabel: string;
  promptJa: string;
  promptSub?: string;
  promptId: string;
  options: string[];
  correctAnswer: string;
  explanationId: string;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistractors(pool: string[], correct: string, count: number): string[] {
  const unique = Array.from(new Set(pool.filter((x) => x && x !== correct)));
  return shuffle(unique).slice(0, count);
}

/**
 * Generates an original JLPT-format mock exam (Moji, Goi, Bunpou)
 * from the app's N5–N1 KanjiVG, Kotoba, and Bunpou datasets.
 */
export async function generateJlptMockExam(
  level: JlptLevel,
  totalQuestions: number
): Promise<SimulasiQuestion[]> {
  const [vocabRes, kanjiRes, bunpouRes] = await Promise.all([
    fetch(`/data/vocab-n${level}.json`),
    fetch(`/data/kanji-n${level}.json`),
    fetch(`/data/bunpou-n${level}.json`),
  ]);

  const vocabList: VocabEntry[] = vocabRes.ok ? ((await vocabRes.json()) as VocabEntry[]) : [];
  const kanjiList: KanjiEntry[] = kanjiRes.ok ? ((await kanjiRes.json()) as KanjiEntry[]) : [];
  const bunpouList: GrammarPoint[] = bunpouRes.ok ? ((await bunpouRes.json()) as GrammarPoint[]) : [];

  const mojiTarget = Math.max(3, Math.floor(totalQuestions * 0.34));
  const goiTarget = Math.max(3, Math.floor(totalQuestions * 0.33));
  const bunpouTarget = Math.max(3, totalQuestions - mojiTarget - goiTarget);

  const questions: SimulasiQuestion[] = [];

  // 1. MOJI (Kanji & Bacaan)
  const kanjiWords = shuffle(
    vocabList.filter(
      (v) =>
        v.word &&
        v.reading &&
        v.word !== v.reading &&
        /[\u4e00-\u9faf]/.test(v.word)
    )
  );
  const allReadings = vocabList.map((v) => v.reading).filter(Boolean);

  for (const v of kanjiWords.slice(0, mojiTarget)) {
    const distractors = pickDistractors(allReadings, v.reading, 3);
    if (distractors.length < 3) continue;
    questions.push({
      id: `moji-${level}-${v.external_id}`,
      section: "moji",
      sectionLabel: "Moji (Bacaan Kanji)",
      promptJa: v.word,
      promptId: "Pilih cara baca (hiragana) yang tepat untuk kata di atas:",
      options: shuffle([v.reading, ...distractors]),
      correctAnswer: v.reading,
      explanationId: `${v.word} dibaca「${v.reading}」dan berarti: ${v.meanings_id.join(", ")}.`,
    });
  }

  // Fallback to single kanji readings if vocab had fewer kanji words
  if (questions.length < mojiTarget) {
    const usableKanji = shuffle(
      kanjiList.filter((k) => k.onyomi.length > 0 || k.kunyomi.length > 0)
    );
    const allKanjiReadings = kanjiList
      .map((k) => k.onyomi[0] || k.kunyomi[0])
      .filter(Boolean);
    for (const k of usableKanji) {
      if (questions.length >= mojiTarget) break;
      const ans = k.onyomi[0] || k.kunyomi[0];
      const distractors = pickDistractors(allKanjiReadings, ans, 3);
      if (distractors.length < 3) continue;
      questions.push({
        id: `moji-k-${level}-${k.character}`,
        section: "moji",
        sectionLabel: "Moji (Bacaan Kanji)",
        promptJa: k.character,
        promptId: "Pilih bacaan yang tepat untuk kanji berikut:",
        options: shuffle([ans, ...distractors]),
        correctAnswer: ans,
        explanationId: `Kanji ${k.character} (N${level}) berarti: ${k.meanings_id.join(", ")}.`,
      });
    }
  }

  // 2. GOI (Kosakata & Makna Indonesia)
  const usableVocab = shuffle(
    vocabList.filter((v) => v.word && v.meanings_id && v.meanings_id.length > 0)
  );
  const allMeanings = usableVocab.map((v) => v.meanings_id.slice(0, 2).join(", "));

  let goiCount = 0;
  for (const v of usableVocab) {
    if (goiCount >= goiTarget) break;
    const correct = v.meanings_id.slice(0, 2).join(", ");
    const distractors = pickDistractors(allMeanings, correct, 3);
    if (distractors.length < 3) continue;
    questions.push({
      id: `goi-${level}-${v.external_id}`,
      section: "goi",
      sectionLabel: "Goi (Kosakata)",
      promptJa: v.word,
      promptSub: v.reading !== v.word ? v.reading : undefined,
      promptId: "Apa arti bahasa Indonesia yang paling tepat untuk kosakata ini?",
      options: shuffle([correct, ...distractors]),
      correctAnswer: correct,
      explanationId: `${v.word}（${v.reading}）berarti "${v.meanings_id.join(", ")}".`,
    });
    goiCount++;
  }

  // 3. BUNPOU (Tata Bahasa)
  const usableBunpou = shuffle(
    bunpouList.filter((b) => b.pattern && b.meaning_id && b.meaning_id.length > 0)
  );
  const allPatterns = usableBunpou.map((b) => b.pattern);
  const allBunpouMeanings = usableBunpou.map((b) => b.meaning_id);

  let bunpouCount = 0;
  for (const b of usableBunpou) {
    if (bunpouCount >= bunpouTarget) break;

    const firstEx = b.examples?.[0];
    const cleanPattern = b.pattern.replace(/^[〜~]+/, "").split(/[・/／\s(（]/)[0];

    // If example sentence contains the pattern substring, make a fill-in-the-blank JLPT grammar question!
    if (firstEx?.ja && cleanPattern.length >= 2 && firstEx.ja.includes(cleanPattern)) {
      const blanked = firstEx.ja.replace(cleanPattern, "（　　　）");
      const distractors = pickDistractors(allPatterns, b.pattern, 3);
      if (distractors.length === 3) {
        questions.push({
          id: `bunpou-f-${level}-${b.external_id}`,
          section: "bunpou",
          sectionLabel: "Bunpou (Tata Bahasa)",
          promptJa: blanked,
          promptSub: firstEx.id ? `Arti: ${firstEx.id}` : undefined,
          promptId: "Pilih pola tata bahasa yang paling tepat untuk mengisi bagian kosong:",
          options: shuffle([b.pattern, ...distractors]),
          correctAnswer: b.pattern,
          explanationId: `Kalimat lengkap: ${firstEx.ja} — Pola ${b.pattern} (${b.formation || "N" + level}) berarti "${b.meaning_id}".`,
        });
        bunpouCount++;
        continue;
      }
    }

    // Otherwise test grammar pattern meaning
    const distractors = pickDistractors(allBunpouMeanings, b.meaning_id, 3);
    if (distractors.length < 3) continue;
    questions.push({
      id: `bunpou-m-${level}-${b.external_id}`,
      section: "bunpou",
      sectionLabel: "Bunpou (Tata Bahasa)",
      promptJa: b.pattern,
      promptSub: b.formation ? `Rumus: ${b.formation}` : undefined,
      promptId: "Apa makna / fungsi pola tata bahasa JLPT berikut?",
      options: shuffle([b.meaning_id, ...distractors]),
      correctAnswer: b.meaning_id,
      explanationId: `${b.pattern} berarti "${b.meaning_id}".${
        firstEx?.ja ? ` Contoh: ${firstEx.ja} (${firstEx.id})` : ""
      }`,
    });
    bunpouCount++;
  }

  return questions;
}
