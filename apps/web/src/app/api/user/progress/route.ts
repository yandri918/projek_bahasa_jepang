import { NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { checkRateLimit } from "@/lib/rateLimit";

const VALID_KEY_RE = /^[a-zA-Z0-9_.-]{3,80}$/;
const MAX_PAYLOAD_BYTES = 65_536;

function getServiceSupabase(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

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

  const sb = getServiceSupabase();
  if (!sb) {
    return NextResponse.json({
      configured: false,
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

    const { data, error } = await sb
      .from("clerk_user_progress")
      .select("payload, updated_at")
      .eq("clerk_user_id", userId)
      .eq("progress_key", key)
      .maybeSingle();

    if (error) {
      return NextResponse.json({
        configured: true,
        synced: false,
        payload: null,
      });
    }

    return NextResponse.json({
      configured: true,
      synced: true,
      key,
      payload: data?.payload ?? null,
      updatedAt: data?.updated_at ?? null,
    });
  }

  const { data, error } = await sb
    .from("clerk_user_progress")
    .select("progress_key, payload")
    .eq("clerk_user_id", userId);

  if (error) {
    return NextResponse.json({
      configured: true,
      synced: false,
      items: {},
    });
  }

  const items: Record<string, unknown> = {};
  for (const row of data ?? []) {
    if (typeof row.progress_key === "string") {
      items[row.progress_key] = row.payload;
    }
  }

  return NextResponse.json({
    configured: true,
    synced: true,
    items,
  });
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

  const sb = getServiceSupabase();
  if (!sb) {
    return NextResponse.json({
      ok: true,
      configured: false,
      synced: false,
    });
  }

  const { error } = await sb.from("clerk_user_progress").upsert(
    {
      clerk_user_id: userId,
      progress_key: key,
      payload,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "clerk_user_id,progress_key" }
  );

  if (error) {
    return NextResponse.json(
      { ok: false, configured: true, synced: false, error: "Gagal menyimpan progres ke database." },
      { status: 500 }
    );
  }

  return NextResponse.json({
    ok: true,
    configured: true,
    synced: true,
  });
}
