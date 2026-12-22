import fs from "node:fs";
import path from "node:path";
import { classifyKotobaPos, type KotobaPosKey } from "@/lib/kotobaClassifier";
import type { VocabEntry } from "@/types/learning";

export interface ExtractedNewsVocab {
  word: string;
  reading: string;
  meaning_id: string;
  jlpt_level: 1 | 2 | 3 | 4 | 5;
  pos: KotobaPosKey;
}

let cachedVocabIndex: ExtractedNewsVocab[] | null = null;

function getVocabIndex(): ExtractedNewsVocab[] {
  if (cachedVocabIndex) return cachedVocabIndex;
  const dataDir = path.join(process.cwd(), "public", "data");
  const seen = new Set<string>();
  const list: ExtractedNewsVocab[] = [];

  for (const lvl of [5, 4, 3, 2, 1] as const) {
    const filePath = path.join(dataDir, `vocab-n${lvl}.json`);
    if (!fs.existsSync(filePath)) continue;
    try {
      const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as VocabEntry[];
      for (const v of raw) {
        const w = (v.word || "").trim();
        if (w.length < 2) continue;
        if (!/[\u4e00-\u9faf\u30a0-\u30ff]/.test(w)) continue;
        if (seen.has(w)) continue;
        seen.add(w);
        list.push({
          word: w,
          reading: v.reading || w,
          meaning_id:
            (v.meanings_id && v.meanings_id[0]) ||
            (v.meanings_en && v.meanings_en[0]) ||
            "",
          jlpt_level: lvl,
          pos: classifyKotobaPos(v),
        });
      }
    } catch {
      // skip invalid file
    }
  }

  list.sort((a, b) => b.word.length - a.word.length);
  cachedVocabIndex = list;
  return list;
}

export function extractVocabFromText(text: string, maxItems = 10): ExtractedNewsVocab[] {
  const index = getVocabIndex();
  const matched: ExtractedNewsVocab[] = [];
  const usedWords = new Set<string>();

  for (const item of index) {
    if (matched.length >= maxItems) break;
    if (usedWords.has(item.word)) continue;
    if (text.includes(item.word)) {
      const isSubstringOfMatched = matched.some((m) => m.word.includes(item.word));
      if (isSubstringOfMatched) continue;
      usedWords.add(item.word);
      matched.push(item);
    }
  }

  matched.sort((a, b) => b.jlpt_level - a.jlpt_level);
  return matched;
}
