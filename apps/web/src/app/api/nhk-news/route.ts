import { NextResponse } from "next/server";
import {
  extractVocabFromText,
  type ExtractedNewsVocab,
} from "@/lib/newsVocabExtractor";

export type NhkExtractedVocab = ExtractedNewsVocab;

export interface NhkNewsItem {
  id: string;
  title: string;
  description: string;
  link: string;
  pubDate: string;
  category: string;
  sourceName: string;
  supportsFullReader: boolean;
  vocab: ExtractedNewsVocab[];
}

interface CachedFeed {
  fetchedAt: number;
  items: NhkNewsItem[];
  source: "live_rss" | "fallback";
}

interface FeedSourceDef {
  label: string;
  sourceName: string;
  url: string;
  supportsFullReader: boolean;
}

const FEED_SOURCES: Record<string, FeedSourceDef> = {
  matcha_easy: {
    label: "MATCHA Easy (Pelajar N5–N3)",
    sourceName: "MATCHA Easy",
    url: "https://matcha-jp.com/easy/feed",
    supportsFullReader: true,
  },
  fnn: {
    label: "FNN Prime Online (Berita Harian N3–N2)",
    sourceName: "FNN Prime Online",
    url: "https://www.fnn.jp/list/feed/rss",
    supportsFullReader: true,
  },
  nippon: {
    label: "Nippon.com (Masyarakat & Budaya N2–N1)",
    sourceName: "Nippon.com",
    url: "https://www.nippon.com/ja/feed/",
    supportsFullReader: true,
  },
  cat0: {
    label: "NHK Utama (主要)",
    sourceName: "NHK News",
    url: "https://www3.nhk.or.jp/rss/news/cat0.xml",
    supportsFullReader: false,
  },
  cat5: {
    label: "NHK Ekonomi (経済)",
    sourceName: "NHK News",
    url: "https://www3.nhk.or.jp/rss/news/cat5.xml",
    supportsFullReader: false,
  },
  cat6: {
    label: "NHK Internasional (国際)",
    sourceName: "NHK News",
    url: "https://www3.nhk.or.jp/rss/news/cat6.xml",
    supportsFullReader: false,
  },
};

// Update otomatis setiap 2 hari (48 jam)
const TWO_DAYS_MS = 48 * 60 * 60 * 1000;
const feedCache = new Map<string, CachedFeed>();

function decodeXmlEntities(input: string): string {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<ruby[^>]*>([\s\S]*?)<\/ruby>/gi, (_m, inner: string) => {
      const cleaned = inner.replace(/<rp[^>]*>[\s\S]*?<\/rp>/gi, "");
      const base = cleaned.replace(/<rt[^>]*>[\s\S]*?<\/rt>/gi, "").replace(/<[^>]+>/g, "");
      return base;
    })
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#(\d+);/g, (_m, code) => String.fromCharCode(Number(code)))
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseRssFeed(xml: string, category: string, def: FeedSourceDef): NhkNewsItem[] {
  const items: NhkNewsItem[] = [];
  const itemMatches = xml.match(/<item[\s\S]*?<\/item>/g) ?? [];

  for (let i = 0; i < Math.min(itemMatches.length, 14); i++) {
    const block = itemMatches[i];
    const titleMatch = block.match(/<title[^>]*>([\s\S]*?)<\/title>/);
    const linkMatch = block.match(/<link[^>]*>([\s\S]*?)<\/link>/);
    const descMatch = block.match(/<description[^>]*>([\s\S]*?)<\/description>/);
    const dateMatch = block.match(/<pubDate[^>]*>([\s\S]*?)<\/pubDate>/);

    const title = titleMatch ? decodeXmlEntities(titleMatch[1]) : "";
    const rawLink = linkMatch ? decodeXmlEntities(linkMatch[1]) : "";
    const link = rawLink.replace(/^http:\/\//i, "https://");
    const description = descMatch ? decodeXmlEntities(descMatch[1]).slice(0, 320) : "";
    const pubDate = dateMatch ? decodeXmlEntities(dateMatch[1]) : new Date().toUTCString();

    if (!title) continue;
    const vocab = extractVocabFromText(`${title} ${description}`, 8);

    items.push({
      id: `${category}-${i}-${Buffer.from(link || title).toString("base64").slice(0, 12)}`,
      title,
      description,
      link,
      pubDate,
      category,
      sourceName: def.sourceName,
      supportsFullReader: def.supportsFullReader,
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
    sourceName: "NHK News",
    supportsFullReader: false,
    vocab: [],
  },
];

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const catParam = searchParams.get("category") ?? "fnn";
  const category = FEED_SOURCES[catParam] ? catParam : "fnn";
  const def = FEED_SOURCES[category];
  const forceRefresh = searchParams.get("refresh") === "1";

  const now = Date.now();
  const cached = feedCache.get(category);

  if (!forceRefresh && cached && now - cached.fetchedAt < TWO_DAYS_MS) {
    return NextResponse.json(
      {
        category,
        categoryLabel: def.label,
        sourceName: def.sourceName,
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
    const res = await fetch(def.url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; AI-Sensei-Nihongo/1.0)",
        Accept: "application/rss+xml, application/xml, text/xml;q=0.9",
      },
      next: { revalidate: 172800 },
    });

    if (!res.ok) {
      throw new Error(`Feed HTTP ${res.status}`);
    }

    const xml = await res.text();
    const parsed = parseRssFeed(xml, category, def);

    if (parsed.length === 0) {
      throw new Error("Feed returned 0 items");
    }

    feedCache.set(category, { fetchedAt: now, items: parsed, source: "live_rss" });

    return NextResponse.json(
      {
        category,
        categoryLabel: def.label,
        sourceName: def.sourceName,
        source: "live_rss",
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
      categoryLabel: def.label,
      sourceName: def.sourceName,
      source: "fallback",
      updatedAt: new Date(now).toISOString(),
      nextUpdateAt: new Date(now + TWO_DAYS_MS).toISOString(),
      intervalHours: 48,
      items: enrichedFallback,
    });
  }
}
