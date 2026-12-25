import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { ensureClerkProgressSchema, getPostgresPool } from "@/lib/postgres";
import { checkRateLimit } from "@/lib/rateLimit";

type CatalogKind = "bunpou" | "kotoba" | "kanji";
const VALID_KINDS = new Set<CatalogKind>(["bunpou", "kotoba", "kanji"]);

interface PublishedCatalogRow {
  external_id: string;
  kind: CatalogKind;
  jlpt_level: number;
  title: string;
  payload: Record<string, unknown>;
  updated_at: string;
}

export async function GET(request: Request) {
  const rate = checkRateLimit("catalog-published-get", request, 180, 60_000);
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
  const kind = url.searchParams.get("kind") as CatalogKind | null;
  if (!kind || !VALID_KINDS.has(kind)) {
    return NextResponse.json({ error: "Parameter kind harus bunpou, kotoba, atau kanji." }, { status: 400 });
  }

  const levelParam = url.searchParams.get("level");
  const levelNum = levelParam ? Number.parseInt(levelParam, 10) : null;

  const pool = getPostgresPool();
  if (!pool) {
    return NextResponse.json({ configured: false, items: [] });
  }

  try {
    await ensureClerkProgressSchema(pool);
    const { rows } =
      kind !== "kanji" && levelNum && levelNum >= 1 && levelNum <= 5
        ? await pool.query<PublishedCatalogRow>(
            `SELECT external_id, kind, jlpt_level, title, payload, updated_at
             FROM cms_catalog_items
             WHERE kind = $1 AND jlpt_level = $2 AND is_published = TRUE
             ORDER BY updated_at DESC
             LIMIT 500`,
            [kind, levelNum]
          )
        : await pool.query<PublishedCatalogRow>(
            `SELECT external_id, kind, jlpt_level, title, payload, updated_at
             FROM cms_catalog_items
             WHERE kind = $1 AND is_published = TRUE
             ORDER BY updated_at DESC
             LIMIT 500`,
            [kind]
          );

    return NextResponse.json({
      configured: true,
      items: rows,
    });
  } catch {
    return NextResponse.json({ configured: true, items: [] });
  }
}
