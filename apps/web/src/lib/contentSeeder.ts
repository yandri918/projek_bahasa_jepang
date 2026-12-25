import { readFile } from "fs/promises";
import path from "path";
import type { Pool } from "pg";
import { JFT_PRACTICE_QUESTIONS } from "@/data/jftBasicData";
import { JFT_IRODORI_TRIAL_EXAM } from "@/data/jftIrodoriTrialExam";
import { KANJI_STARTER_DATA } from "@/data/kanjiStarter";
import { KOTOBA_STARTER_DATA } from "@/data/kotobaStarter";
import { buildJftPracticePacks } from "@/lib/jftPracticePacks";
import { classifyKotobaPos } from "@/lib/kotobaClassifier";
import { ensureClerkProgressSchema } from "@/lib/postgres";
import type { KanjiEntry, VocabEntry } from "@/types/learning";

const JLPT_LEVELS = [5, 4, 3, 2, 1] as const;
const BATCH_SIZE = 300;

export interface ContentSeedSummary {
  jftPractice: number;
  jftIrodori: number;
  kotoba: number;
  kanji: number;
  durationMs: number;
}

export interface CatalogDbCounts {
  jftPractice: number;
  jftIrodori: number;
  kotoba: number;
  kanji: number;
  cmsItems: number;
}

function resolvePublicDataPath(filename: string): string {
  return path.join(process.cwd(), "public", "data", filename);
}

async function readPublicJsonArray<T>(filename: string): Promise<T[]> {
  try {
    const raw = await readFile(resolvePublicDataPath(filename), "utf8");
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

export function buildKotobaSearchText(item: VocabEntry): string {
  return [
    item.word,
    item.reading,
    item.romaji,
    ...(item.meanings_id ?? []),
    ...(item.meanings_en ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export function buildKanjiSearchText(item: KanjiEntry): string {
  return [
    item.character,
    ...(item.onyomi ?? []),
    ...(item.kunyomi ?? []),
    ...(item.meanings_id ?? []),
    ...(item.meanings_en ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export async function seedJftQuestionsToPostgres(
  pool: Pool
): Promise<{ jftPractice: number; jftIrodori: number }> {
  await ensureClerkProgressSchema(pool);

  const packs = buildJftPracticePacks(JFT_PRACTICE_QUESTIONS, 25);
  const practiceRows: Array<{
    externalId: string;
    examType: string;
    section: string;
    packNumber: number;
    sortOrder: number;
    payload: unknown;
  }> = [];

  for (const pack of packs) {
    pack.questions.forEach((q, idx) => {
      practiceRows.push({
        externalId: `jft_practice:${q.id}`,
        examType: "jft_practice",
        section: q.section,
        packNumber: pack.packNumber,
        sortOrder: pack.globalStart + idx,
        payload: q,
      });
    });
  }

  const irodoriRows = JFT_IRODORI_TRIAL_EXAM.map((q, idx) => ({
    externalId: `jft_irodori:${q.id}`,
    examType: "jft_irodori",
    section: q.section,
    packNumber: 1,
    sortOrder: idx + 1,
    payload: q,
  }));

  const allRows = [...practiceRows, ...irodoriRows];

  for (let i = 0; i < allRows.length; i += BATCH_SIZE) {
    const chunk = allRows.slice(i, i + BATCH_SIZE);
    const values: unknown[] = [];
    const placeholders = chunk.map((row, idx) => {
      const base = idx * 6;
      values.push(
        row.externalId,
        row.examType,
        row.section,
        row.packNumber,
        row.sortOrder,
        JSON.stringify(row.payload)
      );
      return `($${base + 1}, $${base + 2}, $${base + 3}, $${base + 4}, $${base + 5}, $${base + 6}::jsonb, TRUE, NOW())`;
    });

    await pool.query(
      `INSERT INTO question_bank (external_id, exam_type, section, pack_number, sort_order, payload, is_published, updated_at)
       VALUES ${placeholders.join(", ")}
       ON CONFLICT (external_id)
       DO UPDATE SET
         exam_type = EXCLUDED.exam_type,
         section = EXCLUDED.section,
         pack_number = EXCLUDED.pack_number,
         sort_order = EXCLUDED.sort_order,
         payload = EXCLUDED.payload,
         is_published = TRUE,
         updated_at = NOW()`,
      values
    );
  }

  return {
    jftPractice: practiceRows.length,
    jftIrodori: irodoriRows.length,
  };
}

export async function seedKotobaToPostgres(pool: Pool): Promise<number> {
  await ensureClerkProgressSchema(pool);

  const allRows: Array<{
    externalId: string;
    jlptLevel: number;
    word: string;
    reading: string;
    romaji: string;
    posGroup: string;
    searchText: string;
    sortOrder: number;
    payload: VocabEntry;
  }> = [];

  for (const level of JLPT_LEVELS) {
    const jsonRows = await readPublicJsonArray<VocabEntry>(`vocab-n${level}.json`);
    const starterRows = KOTOBA_STARTER_DATA.filter((v) => v.jlpt_level === level);
    const seen = new Set<string>();
    const merged: VocabEntry[] = [];

    for (const item of [...starterRows, ...jsonRows]) {
      const key = item.external_id || `${level}:${item.word}:${item.reading}`;
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push({ ...item, jlpt_level: level, external_id: key });
    }

    merged.forEach((item, idx) => {
      allRows.push({
        externalId: item.external_id,
        jlptLevel: level,
        word: item.word,
        reading: item.reading ?? "",
        romaji: item.romaji ?? "",
        posGroup: classifyKotobaPos(item),
        searchText: buildKotobaSearchText(item),
        sortOrder: idx + 1,
        payload: item,
      });
    });
  }

  for (let i = 0; i < allRows.length; i += BATCH_SIZE) {
    const chunk = allRows.slice(i, i + BATCH_SIZE);
    const values: unknown[] = [];
    const placeholders = chunk.map((row, idx) => {
      const base = idx * 9;
      values.push(
        row.externalId,
        row.jlptLevel,
        row.word,
        row.reading,
        row.romaji,
        row.posGroup,
        row.searchText,
        row.sortOrder,
        JSON.stringify(row.payload)
      );
      return `($${base + 1}, $${base + 2}, $${base + 3}, $${base + 4}, $${base + 5}, $${base + 6}, $${base + 7}, $${base + 8}, $${base + 9}::jsonb, TRUE, NOW())`;
    });

    await pool.query(
      `INSERT INTO catalog_kotoba (external_id, jlpt_level, word, reading, romaji, pos_group, search_text, sort_order, payload, is_published, updated_at)
       VALUES ${placeholders.join(", ")}
       ON CONFLICT (external_id)
       DO UPDATE SET
         jlpt_level = EXCLUDED.jlpt_level,
         word = EXCLUDED.word,
         reading = EXCLUDED.reading,
         romaji = EXCLUDED.romaji,
         pos_group = EXCLUDED.pos_group,
         search_text = EXCLUDED.search_text,
         sort_order = EXCLUDED.sort_order,
         payload = EXCLUDED.payload,
         is_published = TRUE,
         updated_at = NOW()`,
      values
    );
  }

  return allRows.length;
}

export async function seedKanjiToPostgres(pool: Pool): Promise<number> {
  await ensureClerkProgressSchema(pool);

  const allRows: Array<{
    character: string;
    jlptLevel: number;
    strokeCount: number;
    searchText: string;
    sortOrder: number;
    payload: KanjiEntry;
  }> = [];

  const seenChars = new Set<string>();

  for (const level of JLPT_LEVELS) {
    const jsonRows = await readPublicJsonArray<KanjiEntry>(`kanji-n${level}.json`);
    const starterMap = new Map(
      KANJI_STARTER_DATA.filter((k) => k.jlpt_level === level).map((k) => [k.character, k])
    );

    const merged: KanjiEntry[] = jsonRows.map((item) => {
      const starter = starterMap.get(item.character);
      return {
        ...item,
        jlpt_level: level,
        meanings_id:
          starter?.meanings_id && starter.meanings_id.length > 0
            ? starter.meanings_id
            : item.meanings_id && item.meanings_id.length > 0
              ? item.meanings_id
              : item.meanings_en,
        mnemonic_id: starter?.mnemonic_id || item.mnemonic_id || "",
        similar_kanji: starter?.similar_kanji ?? item.similar_kanji ?? [],
        examples: starter?.examples ?? item.examples ?? [],
      };
    });

    // Starter curated entries first, then by stroke count
    merged.sort((a, b) => {
      const aStarter = starterMap.has(a.character) ? 0 : 1;
      const bStarter = starterMap.has(b.character) ? 0 : 1;
      if (aStarter !== bStarter) return aStarter - bStarter;
      return a.stroke_count - b.stroke_count;
    });

    merged.forEach((item, idx) => {
      if (seenChars.has(item.character)) return;
      seenChars.add(item.character);
      allRows.push({
        character: item.character,
        jlptLevel: level,
        strokeCount: item.stroke_count ?? 0,
        searchText: buildKanjiSearchText(item),
        sortOrder: idx + 1,
        payload: item,
      });
    });
  }

  for (let i = 0; i < allRows.length; i += BATCH_SIZE) {
    const chunk = allRows.slice(i, i + BATCH_SIZE);
    const values: unknown[] = [];
    const placeholders = chunk.map((row, idx) => {
      const base = idx * 6;
      values.push(
        row.character,
        row.jlptLevel,
        row.strokeCount,
        row.searchText,
        row.sortOrder,
        JSON.stringify(row.payload)
      );
      return `($${base + 1}, $${base + 2}, $${base + 3}, $${base + 4}, $${base + 5}, $${base + 6}::jsonb, TRUE, NOW())`;
    });

    await pool.query(
      `INSERT INTO catalog_kanji (character, jlpt_level, stroke_count, search_text, sort_order, payload, is_published, updated_at)
       VALUES ${placeholders.join(", ")}
       ON CONFLICT (character)
       DO UPDATE SET
         jlpt_level = EXCLUDED.jlpt_level,
         stroke_count = EXCLUDED.stroke_count,
         search_text = EXCLUDED.search_text,
         sort_order = EXCLUDED.sort_order,
         payload = EXCLUDED.payload,
         is_published = TRUE,
         updated_at = NOW()`,
      values
    );
  }

  return allRows.length;
}

export async function seedAllContentToPostgres(
  pool: Pool,
  scope: "all" | "jft" | "kotoba" | "kanji" = "all"
): Promise<ContentSeedSummary> {
  const startedAt = Date.now();
  let jftPractice = 0;
  let jftIrodori = 0;
  let kotoba = 0;
  let kanji = 0;

  if (scope === "all" || scope === "jft") {
    const jft = await seedJftQuestionsToPostgres(pool);
    jftPractice = jft.jftPractice;
    jftIrodori = jft.jftIrodori;
  }
  if (scope === "all" || scope === "kotoba") {
    kotoba = await seedKotobaToPostgres(pool);
  }
  if (scope === "all" || scope === "kanji") {
    kanji = await seedKanjiToPostgres(pool);
  }

  return {
    jftPractice,
    jftIrodori,
    kotoba,
    kanji,
    durationMs: Date.now() - startedAt,
  };
}

export async function getCatalogDbCounts(pool: Pool): Promise<CatalogDbCounts> {
  await ensureClerkProgressSchema(pool);
  const [jftRes, kotobaRes, kanjiRes, cmsRes] = await Promise.all([
    pool.query<{ exam_type: string; cnt: string }>(
      `SELECT exam_type, COUNT(*)::text AS cnt
       FROM question_bank
       WHERE is_published = TRUE
       GROUP BY exam_type`
    ),
    pool.query<{ cnt: string }>(
      `SELECT COUNT(*)::text AS cnt FROM catalog_kotoba WHERE is_published = TRUE`
    ),
    pool.query<{ cnt: string }>(
      `SELECT COUNT(*)::text AS cnt FROM catalog_kanji WHERE is_published = TRUE`
    ),
    pool.query<{ cnt: string }>(
      `SELECT COUNT(*)::text AS cnt FROM cms_catalog_items WHERE is_published = TRUE`
    ),
  ]);

  let jftPractice = 0;
  let jftIrodori = 0;
  for (const row of jftRes.rows) {
    if (row.exam_type === "jft_practice") jftPractice = Number(row.cnt) || 0;
    if (row.exam_type === "jft_irodori") jftIrodori = Number(row.cnt) || 0;
  }

  return {
    jftPractice,
    jftIrodori,
    kotoba: Number(kotobaRes.rows[0]?.cnt ?? 0),
    kanji: Number(kanjiRes.rows[0]?.cnt ?? 0),
    cmsItems: Number(cmsRes.rows[0]?.cnt ?? 0),
  };
}
