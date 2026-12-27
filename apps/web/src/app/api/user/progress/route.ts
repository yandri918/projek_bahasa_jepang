import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { ensureClerkProgressSchema, getPostgresPool } from "@/lib/postgres";
import { checkRateLimit } from "@/lib/rateLimit";

const VALID_KEY_RE = /^[a-zA-Z0-9_.-]{3,80}$/;
const MAX_PAYLOAD_BYTES = 65_536;

async function getVerifiedClerkUserId(): Promise<string | null> {
  try {
    const session = await auth();
    return session.userId ?? null;
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const rate = checkRateLimit("user-progress-get", request, 120, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  const userId = await getVerifiedClerkUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const pool = getPostgresPool();
  if (!pool) {
    return NextResponse.json({
      configured: false,
      synced: false,
      payload: null,
      items: {},
    });
  }

  try {
    await ensureClerkProgressSchema(pool);
  } catch {
    return NextResponse.json({
      configured: true,
      synced: false,
      payload: null,
      items: {},
    });
  }

  const url = new URL(request.url);
  const key = url.searchParams.get("key")?.trim();

  if (key) {
    if (!VALID_KEY_RE.test(key)) {
      return NextResponse.json({ error: "Format progress key tidak valid." }, { status: 400 });
    }

    try {
      const { rows } = await pool.query<{ payload: unknown; updated_at: string }>(
        `SELECT payload, updated_at
         FROM clerk_user_progress
         WHERE clerk_user_id = $1 AND progress_key = $2
         LIMIT 1`,
        [userId, key]
      );

      return NextResponse.json({
        configured: true,
        synced: true,
        key,
        payload: rows[0]?.payload ?? null,
        updatedAt: rows[0]?.updated_at ?? null,
      });
    } catch {
      return NextResponse.json({
        configured: true,
        synced: false,
        payload: null,
      });
    }
  }

  try {
    const { rows } = await pool.query<{ progress_key: string; payload: unknown; updated_at: string }>(
      `SELECT progress_key, payload, updated_at
       FROM clerk_user_progress
       WHERE clerk_user_id = $1`,
      [userId]
    );

    const items: Record<string, unknown> = {};
    for (const row of rows) {
      items[row.progress_key] = row.payload;
    }

    return NextResponse.json({
      configured: true,
      synced: true,
      owner: userId,
      updated: Object.fromEntries(rows.map(row => [row.progress_key, row.updated_at])),
      items,
    });
  } catch {
    return NextResponse.json({
      configured: true,
      synced: false,
      items: {},
    });
  }
}

export async function POST(request: Request) {
  const rate = checkRateLimit("user-progress-post", request, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  const userId = await getVerifiedClerkUserId();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Payload JSON tidak valid." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Body harus berupa objek JSON." }, { status: 400 });
  }

  const { key, payload } = body as { key?: unknown; payload?: unknown };
  if (typeof key !== "string" || !VALID_KEY_RE.test(key)) {
    return NextResponse.json({ error: "Format progress key tidak valid." }, { status: 400 });
  }
  if (!payload || typeof payload !== "object") {
    return NextResponse.json({ error: "Payload progres harus berupa objek." }, { status: 400 });
  }

  const serialized = JSON.stringify(payload);
  if (Buffer.byteLength(serialized, "utf8") > MAX_PAYLOAD_BYTES) {
    return NextResponse.json({ error: "Ukuran data progres melebihi batas." }, { status: 413 });
  }

  const pool = getPostgresPool();
  if (!pool) {
    return NextResponse.json({
      ok: true,
      configured: false,
      synced: false,
    });
  }

  try {
    await ensureClerkProgressSchema(pool);
    await pool.query(
      `INSERT INTO clerk_user_progress (clerk_user_id, progress_key, payload, updated_at)
       VALUES ($1, $2, $3::jsonb, NOW())
       ON CONFLICT (clerk_user_id, progress_key)
       DO UPDATE SET payload = EXCLUDED.payload, updated_at = NOW()`,
      [userId, key, serialized]
    );

    return NextResponse.json({
      ok: true,
      configured: true,
      synced: true,
    });
  } catch {
    return NextResponse.json(
      { ok: false, configured: true, synced: false, error: "Gagal menyimpan progres ke PostgreSQL." },
      { status: 500 }
    );
  }
}
