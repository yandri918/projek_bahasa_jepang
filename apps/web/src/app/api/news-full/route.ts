import { NextResponse } from "next/server";
import {
  extractVocabFromText,
  type ExtractedNewsVocab,
} from "@/lib/newsVocabExtractor";
import { checkRateLimit } from "@/lib/rateLimit";

export interface FullArticleResponse {
  url: string;
  paragraphsWithFurigana: string[];
  paragraphsPlain: string[];
  hasFurigana: boolean;
  totalChars: number;
  vocab: ExtractedNewsVocab[];
}

interface CachedFullArticle {
  fetchedAt: number;
  data: FullArticleResponse;
}

const ALLOWED_HOSTS = new Set([
  "matcha-jp.com",
  "www.matcha-jp.com",
  "www.fnn.jp",
  "fnn.jp",
  "www.nippon.com",
  "nippon.com",
]);

const TWO_DAYS_MS = 48 * 60 * 60 * 1000;
const articleCache = new Map<string, CachedFullArticle>();

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_m, c) => String.fromCharCode(Number(c)))
    .replace(/\s+/g, " ")
    .trim();
}

function parseArticleHtml(html: string): {
  withFurigana: string[];
  plain: string[];
  hasFurigana: boolean;
} {
  // Bersihkan tag non-konten terlebih dahulu
  const cleanedHtml = html
    .replace(/<(script|style|noscript|header|footer|nav|aside|form)[\s\S]*?<\/\1>/gi, " ");

  const rawParagraphs = cleanedHtml.match(/<p[^>]*>[\s\S]*?<\/p>/gi) ?? [];
  const withFurigana: string[] = [];
  const plain: string[] = [];
  let hasFurigana = false;

  const NOISE_RE =
    /(Copyright|©|All Rights Reserved|ログイン|会員登録|利用規約|プライバシーポリシー|Cookie|JavaScript|MATCHA編集部のアカウント|関連記事|おすすめ記事|シェアする|フォローする|メールマガジン)/i;

  for (const pHtml of rawParagraphs) {
    if (/<ruby/i.test(pHtml)) {
      hasFurigana = true;
    }

    const furiText = decodeEntities(
      pHtml
        .replace(/<ruby[^>]*>([\s\S]*?)<\/ruby>/gi, (_m, inner: string) => {
          const noRp = inner.replace(/<rp[^>]*>[\s\S]*?<\/rp>/gi, "");
          const rtMatch = noRp.match(/<rt[^>]*>([\s\S]*?)<\/rt>/i);
          const rt = rtMatch ? rtMatch[1].replace(/<[^>]+>/g, "").trim() : "";
          const base = noRp.replace(/<rt[^>]*>[\s\S]*?<\/rt>/gi, "").replace(/<[^>]+>/g, "").trim();
          return rt ? `${base}(${rt})` : base;
        })
        .replace(/<br\s*\/?>/gi, " ")
        .replace(/<[^>]+>/g, "")
    );

    const plainText = decodeEntities(
      pHtml
        .replace(/<ruby[^>]*>([\s\S]*?)<\/ruby>/gi, (_m, inner: string) => {
          const noRp = inner.replace(/<rp[^>]*>[\s\S]*?<\/rp>/gi, "");
          return noRp.replace(/<rt[^>]*>[\s\S]*?<\/rt>/gi, "").replace(/<[^>]+>/g, "").trim();
        })
        .replace(/<br\s*\/?>/gi, " ")
        .replace(/<[^>]+>/g, "")
    );

    if (plainText.length < 25) continue;
    if (!/[\u3040-\u30ff\u4e00-\u9faf]/.test(plainText)) continue;
    if (NOISE_RE.test(plainText)) continue;
    if (plain.includes(plainText)) continue;

    withFurigana.push(furiText);
    plain.push(plainText);

    if (plain.length >= 25) break;
  }

  return { withFurigana, plain, hasFurigana };
}

export async function GET(req: Request) {
  const rl = checkRateLimit("api:news-full", req, 25, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Permintaan berita terlalu cepat. Coba lagi dalam ${rl.retryAfterSec} detik.` },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }
  const { searchParams } = new URL(req.url);
  const rawUrl = (searchParams.get("url") || "").trim();

  if (!rawUrl) {
    return NextResponse.json({ error: "Parameter url diperlukan." }, { status: 400 });
  }

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(rawUrl);
  } catch {
    return NextResponse.json({ error: "URL tidak valid." }, { status: 400 });
  }

  if (parsedUrl.protocol !== "https:" || !ALLOWED_HOSTS.has(parsedUrl.hostname)) {
    return NextResponse.json(
      { error: "Sumber URL tidak termasuk portal berita yang diizinkan." },
      { status: 403 }
    );
  }

  const cacheKey = parsedUrl.toString();
  const now = Date.now();
  const cached = articleCache.get(cacheKey);
  if (cached && now - cached.fetchedAt < TWO_DAYS_MS) {
    return NextResponse.json(cached.data, {
      headers: { "Cache-Control": "public, s-maxage=172800, stale-while-revalidate=3600" },
    });
  }

  try {
    const res = await fetch(cacheKey, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; AI-Sensei-Nihongo/1.0)",
        Accept: "text/html,application/xhtml+xml",
      },
      next: { revalidate: 172800 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Gagal memuat artikel (HTTP ${res.status}).` },
        { status: 502 }
      );
    }

    const html = await res.text();
    const { withFurigana, plain, hasFurigana } = parseArticleHtml(html);

    const joinedPlain = plain.join(" ");
    const vocab = extractVocabFromText(joinedPlain, 18);

    const data: FullArticleResponse = {
      url: cacheKey,
      paragraphsWithFurigana: withFurigana,
      paragraphsPlain: plain,
      hasFurigana,
      totalChars: joinedPlain.length,
      vocab,
    };

    articleCache.set(cacheKey, { fetchedAt: now, data });

    return NextResponse.json(data, {
      headers: { "Cache-Control": "public, s-maxage=172800, stale-while-revalidate=3600" },
    });
  } catch {
    return NextResponse.json({ error: "Gagal mengambil teks artikel penuh." }, { status: 500 });
  }
}
