import type { GrammarPoint, KanjiEntry, VocabEntry } from "@/types/learning";

export type JlptDatasetLevel = 1 | 2 | 3 | 4 | 5;

const cache = new Map<string, unknown>();
const inflight = new Map<string, Promise<unknown>>();

async function fetchJsonCached<T>(key: string, url: string, fallbackUrl?: string): Promise<T[]> {
  if (cache.has(key)) {
    return cache.get(key) as T[];
  }
  const existing = inflight.get(key);
  if (existing) {
    return existing as Promise<T[]>;
  }

  const promise = (async () => {
    let res = await fetch(url);
    if (!res.ok && fallbackUrl) {
      res = await fetch(fallbackUrl);
    }
    const data = res.ok ? ((await res.json()) as T[]) : [];
    cache.set(key, data);
    return data;
  })();

  inflight.set(key, promise);
  try {
    return await promise;
  } finally {
    inflight.delete(key);
  }
}

export function loadVocabLevel(level: JlptDatasetLevel): Promise<VocabEntry[]> {
  return fetchJsonCached<VocabEntry>(`vocab:${level}`, `/data/vocab-n${level}.json`);
}

export function loadBunpouLevel(level: JlptDatasetLevel): Promise<GrammarPoint[]> {
  return fetchJsonCached<GrammarPoint>(`bunpou:${level}`, `/data/bunpou-n${level}.json`);
}

export function loadKanjiLevel(
  level: JlptDatasetLevel,
  options?: { lite?: boolean }
): Promise<KanjiEntry[]> {
  const fullKey = `kanji-full:${level}`;
  if (cache.has(fullKey)) {
    return Promise.resolve(cache.get(fullKey) as KanjiEntry[]);
  }

  if (options?.lite) {
    return fetchJsonCached<KanjiEntry>(
      `kanji-lite:${level}`,
      `/data/kanji-n${level}-lite.json`,
      `/data/kanji-n${level}.json`
    );
  }

  return fetchJsonCached<KanjiEntry>(fullKey, `/data/kanji-n${level}.json`);
}

export function clearJlptDataCache(): void {
  cache.clear();
  inflight.clear();
}
