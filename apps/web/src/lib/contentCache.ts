import { readFile } from "fs/promises";
import path from "path";
import { revalidateTag, unstable_cache } from "next/cache";
import { JFT_PRACTICE_QUESTIONS, type JftQuestion, type JftSectionId } from "@/data/jftBasicData";
import { JFT_IRODORI_TRIAL_EXAM, type JftTrialQuestion } from "@/data/jftIrodoriTrialExam";
import { KANJI_STARTER_DATA } from "@/data/kanjiStarter";
import { KOTOBA_STARTER_DATA } from "@/data/kotobaStarter";
import { buildJftPracticePacks } from "@/lib/jftPracticePacks";
import { classifyKotobaPos, type KotobaPosFilter } from "@/lib/kotobaClassifier";
import { ensureClerkProgressSchema, getPostgresPool } from "@/lib/postgres";
import type { KanjiEntry, VocabEntry } from "@/types/learning";

export const CACHE_TAGS = {
  jft: "jft-questions",
  kotoba: "catalog-kotoba",
  kanji: "catalog-kanji",
  bunpou: "catalog-bunpou",
} as const;

const CACHE_REVALIDATE_SECONDS = 3600; // 1 hour ISR/Data Cache

export interface JftPackSummary {
  id: string;
  packNumber: number;
  section: JftSectionId;
  sectionIndex: number;
  title: string;
  shortTitle: string;
  sectionLabel: string;
  globalStart: number;
  globalEnd: number;
  questionCount: number;
}

export interface JftPackDetailResponse {
  source: "postgres" | "fallback";
  pack: JftPackSummary | null;
  questions: JftQuestion[];
}

export interface KotobaPageResult {
  source: "postgres" | "fallback";
  level: number;
  pos: KotobaPosFilter;
  query: string;
  page: number;
  limit: number;
  total: number;
  cmsCount: number;
  hasMore: boolean;
  posCounts: Record<KotobaPosFilter, number>;
  items: VocabEntry[];
}

export interface KanjiPageResult {
  source: "postgres" | "fallback";
  level: number;
  query: string;
  page: number;
  limit: number;
  total: number;
  cmsCount: number;
  hasMore: boolean;
  items: KanjiEntry[];
}

const SECTION_META: Record<JftSectionId, { label: string; shortLabel: string }> = {
  moji_goi: { label: "Huruf & Kosakata (Moji・Goi)", shortLabel: "Moji & Goi" },
  kaiwa: { label: "Percakapan & Ungkapan (Kaiwa)", shortLabel: "Kaiwa & Ungkapan" },
  choukai: { label: "Mendengar Audio (Choukai)", shortLabel: "Choukai Audio" },
  dokkai: { label: "Pemahaman Bacaan (Dokkai)", shortLabel: "Dokkai Bacaan" },
};

export function invalidateContentCaches(
  tags: Array<(typeof CACHE_TAGS)[keyof typeof CACHE_TAGS]> = Object.values(CACHE_TAGS)
): void {
  for (const tag of tags) {
    try {
      revalidateTag(tag);
    } catch {
      // Safe no-op outside Next.js request lifecycle (e.g. Vitest or CLI scripts)
    }
  }
}

async function readLocalJson<T>(filename: string): Promise<T[]> {
  try {
    const filePath = path.join(process.cwd(), "public", "data", filename);
    const raw = await readFile(filePath, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as T[]) : [];
  } catch {
    return [];
  }
}

function normalizeCmsKotobaRows(
  rows: Array<{ external_id: string; jlpt_level: number; payload: Record<string, unknown> }>,
  level: number
): VocabEntry[] {
  const result: VocabEntry[] = [];
  rows.forEach((row, idx) => {
    const p = row.payload ?? {};
    const word = String(p.word ?? "").trim();
    if (!word) return;
    const reading = String(p.reading ?? word).trim();
    const meaningsId = Array.isArray(p.meanings_id)
      ? p.meanings_id.map((m) => String(m).trim()).filter(Boolean)
      : String(p.meanings_id ?? "")
          .split(/[;,]/)
          .map((m) => m.trim())
          .filter(Boolean);
    if (meaningsId.length === 0) return;
    result.push({
      id: 900000 + idx,
      external_id: row.external_id,
      jlpt_level: level as 1 | 2 | 3 | 4 | 5,
      word,
      reading,
      romaji: String(p.romaji ?? "").trim(),
      part_of_speech: Array.isArray(p.part_of_speech) ? p.part_of_speech.map(String) : [],
      meanings_id: meaningsId,
      meanings_en: [],
      example_ja: String(p.example_ja ?? "").trim(),
      example_reading: String(p.example_reading ?? "").trim(),
      example_id: String(p.example_id ?? "").trim(),
    });
  });
  return result;
}

async function fetchJftPackSummariesUncached(): Promise<{
  source: "postgres" | "fallback";
  totalPractice: number;
  totalIrodori: number;
  packs: JftPackSummary[];
}> {
  const pool = getPostgresPool();
  if (pool) {
    try {
      await ensureClerkProgressSchema(pool);
      const { rows } = await pool.query<{
        pack_number: number;
        section: JftSectionId;
        cnt: string;
        min_sort: number;
        max_sort: number;
      }>(
        `SELECT pack_number, section, COUNT(*)::text AS cnt,
                MIN(sort_order) AS min_sort, MAX(sort_order) AS max_sort
         FROM question_bank
         WHERE exam_type = 'jft_practice' AND is_published = TRUE
         GROUP BY pack_number, section
         ORDER BY pack_number ASC`
      );

      if (rows.length > 0) {
        const irodoriRes = await pool.query<{ cnt: string }>(
          `SELECT COUNT(*)::text AS cnt
           FROM question_bank
           WHERE exam_type = 'jft_irodori' AND is_published = TRUE`
        );
        const sectionCounter: Record<string, number> = {};
        let totalPractice = 0;
        const packs: JftPackSummary[] = rows.map((r) => {
          const sec = r.section;
          sectionCounter[sec] = (sectionCounter[sec] ?? 0) + 1;
          const count = Number(r.cnt) || 0;
          totalPractice += count;
          const numPad = String(r.pack_number).padStart(2, "0");
          const meta = SECTION_META[sec] ?? { label: sec, shortLabel: sec };
          return {
            id: `jft-pack-${numPad}`,
            packNumber: r.pack_number,
            section: sec,
            sectionIndex: sectionCounter[sec],
            title: `Paket ${numPad} · ${meta.shortLabel} #${sectionCounter[sec]}`,
            shortTitle: `Paket ${numPad}`,
            sectionLabel: meta.label,
            globalStart: Number(r.min_sort) || 1,
            globalEnd: Number(r.max_sort) || count,
            questionCount: count,
          };
        });

        // Older databases still contain only the initial 40 practice packs.
        // Append missing local packs without replacing published questions.
        const published = new Set(packs.map(p=>p.packNumber));
        for (const local of buildJftPracticePacks(JFT_PRACTICE_QUESTIONS)) {
          if (!local.questions[0]?.id.startsWith("jft-life-") || published.has(local.packNumber)) continue;
          const {questions,...meta}=local;
          packs.push({...meta,questionCount:questions.length});
          totalPractice+=questions.length;
        }
        packs.sort((a,b)=>a.packNumber-b.packNumber);
        return {
          source: "postgres",
          totalPractice,
          totalIrodori: Number(irodoriRes.rows[0]?.cnt ?? JFT_IRODORI_TRIAL_EXAM.length),
          packs,
        };
      }
    } catch {
      // Fallback safely below
    }
  }

  const localPacks = buildJftPracticePacks(JFT_PRACTICE_QUESTIONS, 25);
  return {
    source: "fallback",
    totalPractice: JFT_PRACTICE_QUESTIONS.length,
    totalIrodori: JFT_IRODORI_TRIAL_EXAM.length,
    packs: localPacks.map((p) => ({
      id: p.id,
      packNumber: p.packNumber,
      section: p.section,
      sectionIndex: p.sectionIndex,
      title: p.title,
      shortTitle: p.shortTitle,
      sectionLabel: p.sectionLabel,
      globalStart: p.globalStart,
      globalEnd: p.globalEnd,
      questionCount: p.questions.length,
    })),
  };
}

export const getCachedJftPackSummaries = unstable_cache(
  fetchJftPackSummariesUncached,
  ["jft-pack-summaries-v2"],
  { revalidate: CACHE_REVALIDATE_SECONDS, tags: [CACHE_TAGS.jft] }
);

async function fetchJftPackQuestionsUncached(packNumber: number): Promise<JftPackDetailResponse> {
  const summaries = await fetchJftPackSummariesUncached();
  const packMeta = summaries.packs.find((p) => p.packNumber === packNumber) ?? null;

  const pool = getPostgresPool();
  if (pool && summaries.source === "postgres") {
    try {
      await ensureClerkProgressSchema(pool);
      const { rows } = await pool.query<{ payload: JftQuestion }>(
        `SELECT payload
         FROM question_bank
         WHERE exam_type = 'jft_practice' AND pack_number = $1 AND is_published = TRUE
         ORDER BY sort_order ASC`,
        [packNumber]
      );
      if (rows.length > 0) {
        return {
          source: "postgres",
          pack: packMeta,
          questions: rows.map((r) => r.payload),
        };
      }
    } catch {
      // Fallback below
    }
  }

  const localPack = buildJftPracticePacks(JFT_PRACTICE_QUESTIONS, 25).find(
    (p) => p.packNumber === packNumber
  );
  return {
    source: "fallback",
    pack: localPack
      ? {
          id: localPack.id,
          packNumber: localPack.packNumber,
          section: localPack.section,
          sectionIndex: localPack.sectionIndex,
          title: localPack.title,
          shortTitle: localPack.shortTitle,
          sectionLabel: localPack.sectionLabel,
          globalStart: localPack.globalStart,
          globalEnd: localPack.globalEnd,
          questionCount: localPack.questions.length,
        }
      : null,
    questions: localPack?.questions ?? [],
  };
}

export function getCachedJftPackQuestions(packNumber: number): Promise<JftPackDetailResponse> {
  const cached = unstable_cache(
    async () => fetchJftPackQuestionsUncached(packNumber),
    ["jft-pack-detail-v2", String(packNumber)],
    { revalidate: CACHE_REVALIDATE_SECONDS, tags: [CACHE_TAGS.jft] }
  );
  return cached();
}

async function fetchJftIrodoriUncached(): Promise<{
  source: "postgres" | "fallback";
  questions: JftTrialQuestion[];
}> {
  const pool = getPostgresPool();
  if (pool) {
    try {
      await ensureClerkProgressSchema(pool);
      const { rows } = await pool.query<{ payload: JftTrialQuestion }>(
        `SELECT payload
         FROM question_bank
         WHERE exam_type = 'jft_irodori' AND is_published = TRUE
         ORDER BY sort_order ASC`
      );
      if (rows.length > 0) {
        return { source: "postgres", questions: rows.map((r) => r.payload) };
      }
    } catch {
      // Fallback below
    }
  }
  return { source: "fallback", questions: JFT_IRODORI_TRIAL_EXAM };
}

export const getCachedJftIrodoriQuestions = unstable_cache(
  fetchJftIrodoriUncached,
  ["jft-irodori-v1"],
  { revalidate: CACHE_REVALIDATE_SECONDS, tags: [CACHE_TAGS.jft] }
);

async function fetchKotobaPageUncached(
  level: number,
  pos: KotobaPosFilter,
  query: string,
  page: number,
  limit: number
): Promise<KotobaPageResult> {
  const cleanQuery = query.trim().toLowerCase();
  const safePage = Math.max(1, page);
  const safeLimit = Math.min(100, Math.max(10, limit));
  const offset = (safePage - 1) * safeLimit;

  const pool = getPostgresPool();
  if (pool) {
    try {
      await ensureClerkProgressSchema(pool);

      const posCountsRes = await pool.query<{ pos_group: string; cnt: string }>(
        `SELECT pos_group, COUNT(*)::text AS cnt
         FROM catalog_kotoba
         WHERE jlpt_level = $1 AND is_published = TRUE
         GROUP BY pos_group`,
        [level]
      );

      const totalDbForLevel = posCountsRes.rows.reduce((sum, r) => sum + (Number(r.cnt) || 0), 0);

      if (totalDbForLevel > 0) {
        const cmsRes = await pool.query<{
          external_id: string;
          jlpt_level: number;
          payload: Record<string, unknown>;
        }>(
          `SELECT external_id, jlpt_level, payload
           FROM cms_catalog_items
           WHERE kind = 'kotoba' AND jlpt_level = $1 AND is_published = TRUE
           ORDER BY updated_at DESC
           LIMIT 200`,
          [level]
        );
        const cmsItemsAll = normalizeCmsKotobaRows(cmsRes.rows, level);

        const posCounts: Record<KotobaPosFilter, number> = {
          all: totalDbForLevel + cmsItemsAll.length,
          noun: 0,
          verb: 0,
          adjective: 0,
          other: 0,
        };
        for (const r of posCountsRes.rows) {
          if (r.pos_group in posCounts) {
            posCounts[r.pos_group as KotobaPosFilter] += Number(r.cnt) || 0;
          }
        }
        for (const item of cmsItemsAll) {
          posCounts[classifyKotobaPos(item)] += 1;
        }

        const cmsFiltered = cmsItemsAll.filter((v) => {
          if (pos !== "all" && classifyKotobaPos(v) !== pos) return false;
          if (!cleanQuery) return true;
          return (
            v.word.toLowerCase().includes(cleanQuery) ||
            v.reading.toLowerCase().includes(cleanQuery) ||
            v.romaji.toLowerCase().includes(cleanQuery) ||
            v.meanings_id.some((m) => m.toLowerCase().includes(cleanQuery))
          );
        });

        const whereParts = ["jlpt_level = $1", "is_published = TRUE"];
        const params: unknown[] = [level];
        if (pos !== "all") {
          params.push(pos);
          whereParts.push(`pos_group = $${params.length}`);
        }
        if (cleanQuery) {
          params.push(`%${cleanQuery}%`);
          whereParts.push(`search_text LIKE $${params.length}`);
        }
        const whereSql = whereParts.join(" AND ");

        const countRes = await pool.query<{ cnt: string }>(
          `SELECT COUNT(*)::text AS cnt FROM catalog_kotoba WHERE ${whereSql}`,
          params
        );
        const dbTotal = Number(countRes.rows[0]?.cnt ?? 0);
        const combinedTotal = cmsFiltered.length + dbTotal;

        // Slice CMS items first, then DB items for the current page
        const cmsSlice = cmsFiltered.slice(offset, offset + safeLimit);
        const remainingLimit = safeLimit - cmsSlice.length;
        const dbOffset = Math.max(0, offset - cmsFiltered.length);

        let dbItems: VocabEntry[] = [];
        if (remainingLimit > 0 && dbOffset < dbTotal) {
          const dataParams = [...params, remainingLimit, dbOffset];
          const dataRes = await pool.query<{ payload: VocabEntry }>(
            `SELECT payload
             FROM catalog_kotoba
             WHERE ${whereSql}
             ORDER BY sort_order ASC
             LIMIT $${dataParams.length - 1} OFFSET $${dataParams.length}`,
            dataParams
          );
          dbItems = dataRes.rows.map((r) => r.payload);
        }

        const items = [...cmsSlice, ...dbItems];
        return {
          source: "postgres",
          level,
          pos,
          query,
          page: safePage,
          limit: safeLimit,
          total: combinedTotal,
          cmsCount: cmsItemsAll.length,
          hasMore: offset + items.length < combinedTotal,
          posCounts,
          items,
        };
      }
    } catch {
      // Fallback safely to local JSON below
    }
  }

  // Fallback: read static public/data/vocab-n{level}.json on the server
  const jsonRows = await readLocalJson<VocabEntry>(`vocab-n${level}.json`);
  const starterRows = KOTOBA_STARTER_DATA.filter((v) => v.jlpt_level === level);
  const seen = new Set<string>();
  const allRows: VocabEntry[] = [];
  for (const r of [...starterRows, ...jsonRows]) {
    const k = `${r.word}|${r.reading}`;
    if (seen.has(k)) continue;
    seen.add(k);
    allRows.push(r);
  }

  const posCounts: Record<KotobaPosFilter, number> = {
    all: allRows.length,
    noun: 0,
    verb: 0,
    adjective: 0,
    other: 0,
  };
  for (const v of allRows) posCounts[classifyKotobaPos(v)] += 1;

  const filtered = allRows.filter((v) => {
    if (pos !== "all" && classifyKotobaPos(v) !== pos) return false;
    if (!cleanQuery) return true;
    return (
      v.word.toLowerCase().includes(cleanQuery) ||
      v.reading.toLowerCase().includes(cleanQuery) ||
      v.romaji.toLowerCase().includes(cleanQuery) ||
      v.meanings_id.some((m) => m.toLowerCase().includes(cleanQuery)) ||
      v.meanings_en.some((m) => m.toLowerCase().includes(cleanQuery))
    );
  });

  const items = filtered.slice(offset, offset + safeLimit);
  return {
    source: "fallback",
    level,
    pos,
    query,
    page: safePage,
    limit: safeLimit,
    total: filtered.length,
    cmsCount: 0,
    hasMore: offset + items.length < filtered.length,
    posCounts,
    items,
  };
}

export function getCachedKotobaPage(params: {
  level: number;
  pos: KotobaPosFilter;
  query: string;
  page: number;
  limit: number;
}): Promise<KotobaPageResult> {
  const cached = unstable_cache(
    async () =>
      fetchKotobaPageUncached(params.level, params.pos, params.query, params.page, params.limit),
    [
      "catalog-kotoba-page-v1",
      String(params.level),
      params.pos,
      params.query.trim().toLowerCase(),
      String(params.page),
      String(params.limit),
    ],
    { revalidate: CACHE_REVALIDATE_SECONDS, tags: [CACHE_TAGS.kotoba] }
  );
  return cached();
}

async function fetchKanjiPageUncached(
  level: number,
  query: string,
  page: number,
  limit: number
): Promise<KanjiPageResult> {
  const cleanQuery = query.trim().toLowerCase();
  const safePage = Math.max(1, page);
  const safeLimit = Math.min(100, Math.max(10, limit));
  const offset = (safePage - 1) * safeLimit;

  const pool = getPostgresPool();
  if (pool) {
    try {
      await ensureClerkProgressSchema(pool);

      const levelTotalRes = await pool.query<{ cnt: string }>(
        `SELECT COUNT(*)::text AS cnt
         FROM catalog_kanji
         WHERE jlpt_level = $1 AND is_published = TRUE`,
        [level]
      );
      const levelTotal = Number(levelTotalRes.rows[0]?.cnt ?? 0);

      if (levelTotal > 0) {
        const cmsRes = await pool.query<{ payload: Record<string, unknown> }>(
          `SELECT payload
           FROM cms_catalog_items
           WHERE kind = 'kanji' AND is_published = TRUE
           ORDER BY updated_at DESC
           LIMIT 500`
        );
        const cmsKanjiMap = new Map<
          string,
          { meanings_id: string[]; mnemonic_id: string; similar_kanji: string[] }
        >();
        for (const row of cmsRes.rows) {
          const p = row.payload ?? {};
          const ch = String(p.character ?? "").trim();
          if (!ch) continue;
          cmsKanjiMap.set(ch, {
            meanings_id: String(p.meanings_id ?? "")
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
            mnemonic_id: String(p.mnemonic_id ?? "").trim(),
            similar_kanji: String(p.similar_kanji ?? "")
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean),
          });
        }

        const whereParts = ["jlpt_level = $1", "is_published = TRUE"];
        const params: unknown[] = [level];
        if (cleanQuery) {
          params.push(`%${cleanQuery}%`);
          whereParts.push(`search_text LIKE $${params.length}`);
        }
        const whereSql = whereParts.join(" AND ");

        const countRes = await pool.query<{ cnt: string }>(
          `SELECT COUNT(*)::text AS cnt FROM catalog_kanji WHERE ${whereSql}`,
          params
        );
        const total = Number(countRes.rows[0]?.cnt ?? 0);

        const dataParams = [...params, safeLimit, offset];
        const dataRes = await pool.query<{ payload: KanjiEntry }>(
          `SELECT payload
           FROM catalog_kanji
           WHERE ${whereSql}
           ORDER BY sort_order ASC
           LIMIT $${dataParams.length - 1} OFFSET $${dataParams.length}`,
          dataParams
        );

        const items = dataRes.rows.map((r) => {
          const item = r.payload;
          const cms = cmsKanjiMap.get(item.character);
          if (!cms) return item;
          return {
            ...item,
            meanings_id: cms.meanings_id.length > 0 ? cms.meanings_id : item.meanings_id,
            mnemonic_id: cms.mnemonic_id || item.mnemonic_id,
            similar_kanji: cms.similar_kanji.length > 0 ? cms.similar_kanji : item.similar_kanji,
          };
        });

        return {
          source: "postgres",
          level,
          query,
          page: safePage,
          limit: safeLimit,
          total,
          cmsCount: cmsKanjiMap.size,
          hasMore: offset + items.length < total,
          items,
        };
      }
    } catch {
      // Fallback below
    }
  }

  // Fallback: read static public/data/kanji-n{level}.json on the server
  const jsonRows = await readLocalJson<KanjiEntry>(`kanji-n${level}.json`);
  const starterMap = new Map(
    KANJI_STARTER_DATA.filter((k) => k.jlpt_level === level).map((k) => [k.character, k])
  );
  const merged = jsonRows.map((item) => {
    const starter = starterMap.get(item.character);
    return {
      ...item,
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

  const filtered = merged.filter((k) => {
    if (!cleanQuery) return true;
    return (
      k.character.includes(cleanQuery) ||
      k.meanings_id.some((m) => m.toLowerCase().includes(cleanQuery)) ||
      k.meanings_en.some((m) => m.toLowerCase().includes(cleanQuery)) ||
      k.onyomi.some((r) => r.includes(cleanQuery)) ||
      k.kunyomi.some((r) => r.includes(cleanQuery))
    );
  });

  const items = filtered.slice(offset, offset + safeLimit);
  return {
    source: "fallback",
    level,
    query,
    page: safePage,
    limit: safeLimit,
    total: filtered.length,
    cmsCount: 0,
    hasMore: offset + items.length < filtered.length,
    items,
  };
}

export function getCachedKanjiPage(params: {
  level: number;
  query: string;
  page: number;
  limit: number;
}): Promise<KanjiPageResult> {
  const cached = unstable_cache(
    async () => fetchKanjiPageUncached(params.level, params.query, params.page, params.limit),
    [
      "catalog-kanji-page-v1",
      String(params.level),
      params.query.trim().toLowerCase(),
      String(params.page),
      String(params.limit),
    ],
    { revalidate: CACHE_REVALIDATE_SECONDS, tags: [CACHE_TAGS.kanji] }
  );
  return cached();
}
