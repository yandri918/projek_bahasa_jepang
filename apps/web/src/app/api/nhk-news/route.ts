import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { classifyKotobaPos, type KotobaPosKey } from "@/lib/kotobaClassifier";
import type { VocabEntry } from "@/types/learning";

export interface NhkExtractedVocab {
  word: string;
  reading: string;
  meaning_id: string;
  jlpt_level: 1 | 2 | 3 | 4 | 5;
  pos: KotobaPosKey;
}

export interface NhkNewsItem {
  id: string;
  title: string;
  description: string;
  link: string;
  pubDate: string;
  category: string;
  vocab: NhkExtractedVocab[];
}

interface CachedFeed {
  fetchedAt: number;
  items: NhkNewsItem[];
  source: "nhk_rss" | "fallback";
}

const VALID_CATEGORIES: Record<string, { label: string; url: string }> = {
  cat0: { label: "Utama (主要)", url: "https://www3.nhk.or.jp/rss/news/cat0.xml" },
  cat1: { label: "Sosial (社会)", url: "https://www3.nhk.or.jp/rss/news/cat1.xml" },
  cat5: { label: "Ekonomi (経済)", url: "https://www3.nhk.or.jp/rss/news/cat5.xml" },
  cat6: { label: "Internasional (国際)", url: "https://www3.nhk.or.jp/rss/news/cat6.xml" },
  cat3: { label: "Sains & Budaya (科学・文化)", url: "https://www3.nhk.or.jp/rss/news/cat3.xml" },
};

// Update otomatis setiap 2 hari (48 jam)
const TWO_DAYS_MS = 48 * 60 * 60 * 1000;
const feedCache = new Map<string, CachedFeed>();

interface IndexedVocab {
  word: string;
  reading: string;
  meaning_id: string;
  jlpt_level: 1 | 2 | 3 | 4 | 5;
  pos: KotobaPosKey;
}

let cachedVocabIndex: IndexedVocab[] | null = null;

function getVocabIndex(): IndexedVocab[] {
  if (cachedVocabIndex) return cachedVocabIndex;
  const dataDir = path.join(process.cwd(), "public", "data");
  const seen = new Set<string>();
  const list: IndexedVocab[] = [];

  // Urutkan N5 -> N1 agar kata dasar yang penting ikut terdeteksi lebih dulu
  for (const lvl of [5, 4, 3, 2, 1] as const) {
    const filePath = path.join(dataDir, `vocab-n${lvl}.json`);
    if (!fs.existsSync(filePath)) continue;
    try {
      const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as VocabEntry[];
      for (const v of raw) {
        const w = (v.word || "").trim();
        // Prioritaskan kata minimal 2 karakter yang mengandung Kanji atau Katakana agar presisi tinggi
        if (w.length < 2) continue;
        if (!/[\u4e00-\u9faf\u30a0-\u30ff]/.test(w)) continue;
        if (seen.has(w)) continue;
        seen.add(w);
        list.push({
          word: w,
          reading: v.reading || w,
          meaning_id: (v.meanings_id && v.meanings_id[0]) || (v.meanings_en && v.meanings_en[0]) || "",
          jlpt_level: lvl,
          pos: classifyKotobaPos(v),
        });
      }
    } catch {
      // skip invalid file
    }
  }

  // Urutkan dari kata terpanjang agar pencocokan lebih spesifik
  list.sort((a, b) => b.word.length - a.word.length);
  cachedVocabIndex = list;
  return list;
}

function extractVocabFromText(text: string, maxItems = 8): NhkExtractedVocab[] {
  const index = getVocabIndex();
  const matched: NhkExtractedVocab[] = [];
  const usedWords = new Set<string>();

  for (const item of index) {
    if (matched.length >= maxItems) break;
    if (usedWords.has(item.word)) continue;
    if (text.includes(item.word)) {
      // Hindari substring yang sudah tercakup dalam kata lebih panjang yang baru saja dicocokkan
      const isSubstringOfMatched = matched.some((m) => m.word.includes(item.word));
      if (isSubstringOfMatched) continue;
      usedWords.add(item.word);
      matched.push(item);
    }
  }

  // Urutkan agar N5/N4/N3 muncul lebih dulu di kartu pelajar
  matched.sort((a, b) => b.jlpt_level - a.jlpt_level);
  return matched;
}

function decodeXmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, "")
    .trim();
}

function parseNhkRss(xml: string, category: string): NhkNewsItem[] {
  const items: NhkNewsItem[] = [];
  const itemMatches = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];

  for (let i = 0; i < Math.min(itemMatches.length, 15); i++) {
    const block = itemMatches[i];
    const titleMatch = block.match(/<title>([\s\S]*?)<\/title>/);
    const linkMatch = block.match(/<link>([\s\S]*?)<\/link>/);
    const descMatch = block.match(/<description>([\s\S]*?)<\/description>/);
    const dateMatch = block.match(/<pubDate>([\s\S]*?)<\/pubDate>/);

    const title = titleMatch ? decodeXmlEntities(titleMatch[1]) : "";
    const rawLink = linkMatch ? decodeXmlEntities(linkMatch[1]) : "";
    const link = rawLink.replace(/^http:\/\//i, "https://");
    const description = descMatch ? decodeXmlEntities(descMatch[1]) : "";
    const pubDate = dateMatch ? decodeXmlEntities(dateMatch[1]) : new Date().toUTCString();

    if (!title) continue;
    const vocab = extractVocabFromText(`${title} ${description}`, 8);

    items.push({
      id: `${category}-${i}-${Buffer.from(link || title).toString("base64").slice(0, 10)}`,
      title,
      description,
      link,
      pubDate,
      category,
      vocab,
    });
  }

  return items;
}

const FALLBACK_ITEMS: NhkNewsItem[] = [
  {
    id: "fallback-1",
    title: "外国人労働者の受け入れ拡大 日本語教育の支援強化へ",
    description:
      "政府は人手不足が続く分野で外国人労働者の受け入れを広げるとともに、生活や仕事に必要な日本語教育の支援を強化する方針です。",
    link: "https://www3.nhk.or.jp/news/",
    pubDate: new Date().toUTCString(),
    category: "cat0",
    vocab: [],
  },
  {
    id: "fallback-2",
    title: "全国の天気 広い範囲で晴れ 熱中症や体調管理に注意",
    description:
      "気象庁によると、きょうは全国的に気温が上がる見込みで、こまめな水分補給など体調管理に注意が必要です。",
    link: "https://www3.nhk.or.jp/news/",
    pubDate: new Date().toUTCString(),
    category: "cat0",
    vocab: [],
  },
];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const catParam = searchParams.get("category") ?? "cat0";
  const category = VALID_CATEGORIES[catParam] ? catParam : "cat0";
  const forceRefresh = searchParams.get("refresh") === "1";

  const now = Date.now();
  const cached = feedCache.get(category);

  if (!forceRefresh && cached && now - cached.fetchedAt < TWO_DAYS_MS) {
    return NextResponse.json(
      {
        category,
        categoryLabel: VALID_CATEGORIES[category].label,
        source: cached.source,
        updatedAt: new Date(cached.fetchedAt).toISOString(),
        nextUpdateAt: new Date(cached.fetchedAt + TWO_DAYS_MS).toISOString(),
        intervalHours: 48,
        items: cached.items,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=172800, stale-while-revalidate=3600",
        },
      }
    );
  }

  try {
    const res = await fetch(VALID_CATEGORIES[category].url, {
      headers: {
        "User-Agent": "AI-Sensei-Nihongo/1.0 (+https://web-production-e6ce1ae8.up.railway.app)",
        Accept: "application/rss+xml, application/xml, text/xml;q=0.9",
      },
      next: { revalidate: 172800 },
    });

    if (!res.ok) {
      throw new Error(`NHK RSS HTTP ${res.status}`);
    }

    const xml = await res.text();
    const parsed = parseNhkRss(xml, category);

    if (parsed.length === 0) {
      throw new Error("NHK RSS returned 0 items");
    }

    feedCache.set(category, { fetchedAt: now, items: parsed, source: "nhk_rss" });

    return NextResponse.json(
      {
        category,
        categoryLabel: VALID_CATEGORIES[category].label,
        source: "nhk_rss",
        updatedAt: new Date(now).toISOString(),
        nextUpdateAt: new Date(now + TWO_DAYS_MS).toISOString(),
        intervalHours: 48,
        items: parsed,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=172800, stale-while-revalidate=3600",
        },
      }
    );
  } catch {
    const enrichedFallback = FALLBACK_ITEMS.map((item) => ({
      ...item,
      vocab: extractVocabFromText(`${item.title} ${item.description}`, 8),
    }));

    return NextResponse.json({
      category,
      categoryLabel: VALID_CATEGORIES[category].label,
      source: "fallback",
      updatedAt: new Date(now).toISOString(),
      nextUpdateAt: new Date(now + TWO_DAYS_MS).toISOString(),
      intervalHours: 48,
      items: enrichedFallback,
    });
  }
}
