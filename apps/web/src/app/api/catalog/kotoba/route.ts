import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { getCachedKotobaPage } from "@/lib/contentCache";
import type { KotobaPosFilter } from "@/lib/kotobaClassifier";
import { checkRateLimit } from "@/lib/rateLimit";

const VALID_POS = new Set<KotobaPosFilter>(["all", "noun", "verb", "adjective", "other"]);

export async function GET(request: Request) {
  const rate = checkRateLimit("catalog-kotoba-get", request, 240, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  let userId: string | null = null;
  try {
    const session = await auth();
    userId = session.userId;
  } catch {
    userId = null;
  }
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  const rawLevel = Number.parseInt(url.searchParams.get("level") ?? "5", 10);
  const level = Number.isFinite(rawLevel) && rawLevel >= 1 && rawLevel <= 5 ? rawLevel : 5;

  const rawPos = (url.searchParams.get("pos") ?? "all") as KotobaPosFilter;
  const pos: KotobaPosFilter = VALID_POS.has(rawPos) ? rawPos : "all";

  const query = (url.searchParams.get("q") ?? "").slice(0, 80);
  const rawPage = Number.parseInt(url.searchParams.get("page") ?? "1", 10);
  const page = Number.isFinite(rawPage) && rawPage >= 1 ? rawPage : 1;

  const rawLimit = Number.parseInt(url.searchParams.get("limit") ?? "40", 10);
  const limit = Number.isFinite(rawLimit) ? Math.min(100, Math.max(10, rawLimit)) : 40;

  const result = await getCachedKotobaPage({ level, pos, query, page, limit });
  return NextResponse.json(result, {
    headers: { "Cache-Control": "private, max-age=120" },
  });
}
