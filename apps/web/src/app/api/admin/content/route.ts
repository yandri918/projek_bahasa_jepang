import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { currentUser } from "@clerk/nextjs/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { checkRateLimit } from "@/lib/rateLimit";

type ContentKind = "bunpou" | "kotoba" | "kanji";

interface AdminWritePayload {
  kind: ContentKind;
  action?: "upsert" | "toggle_publish";
  data: Record<string, unknown>;
}

interface AdminAuthResult {
  authorized: boolean;
  status?: 401 | 403 | 503;
  error?: string;
  actor?: string;
}

const MAX_BULK_KOTOBA_ROWS = 500;

function getServiceClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function getAllowedAdminEmails(): Set<string> {
  const raw = process.env.ADMIN_EMAILS?.trim() ?? "";
  return new Set(
    raw
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean)
  );
}

function isSecretMatch(provided: string, expected: string): boolean {
  const providedBuf = Buffer.from(provided, "utf8");
  const expectedBuf = Buffer.from(expected, "utf8");
  if (providedBuf.length !== expectedBuf.length) {
    return false;
  }
  return timingSafeEqual(providedBuf, expectedBuf);
}

function isAdminAuthConfigured(): boolean {
  const allowedEmails = getAllowedAdminEmails();
  const adminSecret = process.env.ADMIN_API_SECRET?.trim() ?? "";
  return allowedEmails.size > 0 || adminSecret.length >= 16;
}

async function verifyAdminRequest(
  request: Request,
  sb: SupabaseClient | null
): Promise<AdminAuthResult> {
  const allowedEmails = getAllowedAdminEmails();
  const adminSecret = process.env.ADMIN_API_SECRET?.trim() ?? "";
  const hasSecretConfig = adminSecret.length >= 16;
  const hasEmailConfig = allowedEmails.size > 0;

  if (!hasSecretConfig && !hasEmailConfig) {
    return {
      authorized: false,
      status: 503,
      error:
        "Autentikasi admin belum dikonfigurasi di server. Set ADMIN_EMAILS atau ADMIN_API_SECRET (minimal 16 karakter) di environment.",
    };
  }

  // Option 1: Constant-time X-Admin-Secret header check
  const providedSecret = request.headers.get("x-admin-secret")?.trim() ?? "";
  if (hasSecretConfig && providedSecret.length > 0) {
    if (isSecretMatch(providedSecret, adminSecret)) {
      return { authorized: true, actor: "admin-secret" };
    }
    return {
      authorized: false,
      status: 401,
      error: "Kunci admin (X-Admin-Secret) tidak valid.",
    };
  }

  // Option 2: Verified Clerk Server Session + Admin Email/Role check
  try {
    const clerkUser = await currentUser();
    if (clerkUser) {
      const clerkEmails = clerkUser.emailAddresses
        .map((e) => e.emailAddress.trim().toLowerCase())
        .filter(Boolean);
      const isClerkRoleAdmin = clerkUser.publicMetadata?.role === "admin";
      const isClerkAllowlisted = clerkEmails.some((e) => allowedEmails.has(e));
      if (isClerkRoleAdmin || isClerkAllowlisted) {
        return { authorized: true, actor: clerkEmails[0] || clerkUser.id };
      }
      return {
        authorized: false,
        status: 403,
        error: "Akun Clerk Anda tidak memiliki izin admin untuk mengubah katalog global.",
      };
    }
  } catch {
    // Outside Clerk middleware context (e.g. unit tests) — fall through to Bearer JWT check
  }

  // Option 3: Verified Supabase Bearer JWT + Admin Email/Role check
  const authHeader = request.headers.get("authorization") ?? "";
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  const token = match?.[1]?.trim();

  if (!token) {
    return {
      authorized: false,
      status: 401,
      error: "Autentikasi admin diperlukan. Silakan login dengan akun admin terlebih dahulu.",
    };
  }

  if (!sb) {
    return {
      authorized: false,
      status: 503,
      error: "Layanan autentikasi Supabase belum siap di server.",
    };
  }

  const { data, error } = await sb.auth.getUser(token);
  if (error || !data?.user) {
    return {
      authorized: false,
      status: 401,
      error: "Sesi login tidak valid atau sudah kedaluwarsa. Silakan login ulang.",
    };
  }

  const email = data.user.email?.trim().toLowerCase() ?? "";
  const isRoleAdmin = data.user.app_metadata?.role === "admin";
  const isAllowlisted = email.length > 0 && allowedEmails.has(email);

  if (!isRoleAdmin && !isAllowlisted) {
    return {
      authorized: false,
      status: 403,
      error: "Akun Anda tidak memiliki izin admin untuk mengubah katalog global.",
    };
  }

  return { authorized: true, actor: email || data.user.id };
}

function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
}

export async function GET(request: Request) {
  const sb = getServiceClient();
  const configured = Boolean(sb);
  const authConfigured = isAdminAuthConfigured();

  let authorized = false;
  if (configured && authConfigured) {
    const auth = await verifyAdminRequest(request, sb);
    authorized = auth.authorized;
  }

  return NextResponse.json({
    supabaseAdminReady: configured,
    authConfigured,
    authorized,
  });
}

export async function POST(request: Request) {
  const rate = checkRateLimit("admin-content", request, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan. Coba lagi sebentar." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      }
    );
  }

  try {
    const body = (await request.json()) as AdminWritePayload;
    if (!body?.kind || !body?.data) {
      return NextResponse.json({ error: "Payload tidak lengkap." }, { status: 422 });
    }

    const sb = getServiceClient();
    if (!sb) {
      return NextResponse.json(
        {
          savedToSupabase: false,
          message:
            "SUPABASE_SERVICE_ROLE_KEY belum diisi di apps/web/.env.local. Materi tetap divalidasi dan siap diekspor sebagai SQL.",
        },
        { status: 200 }
      );
    }

    const auth = await verifyAdminRequest(request, sb);
    if (!auth.authorized) {
      return NextResponse.json(
        { error: auth.error || "Akses ditolak." },
        { status: auth.status ?? 401 }
      );
    }

    const auditActor = auth.actor ?? "unknown-admin";

    if (body.kind === "bunpou") {
      const d = body.data;
      const pattern = String(d.pattern ?? "").trim();
      const meaningId = String(d.meaning_id ?? "").trim();
      const jlptLevel = Number(d.jlpt_level ?? 5);
      if (
        !pattern ||
        !meaningId ||
        !Number.isInteger(jlptLevel) ||
        jlptLevel < 1 ||
        jlptLevel > 5
      ) {
        return NextResponse.json(
          { error: "Pola, arti bahasa Indonesia, dan level JLPT (1-5) wajib diisi." },
          { status: 422 }
        );
      }

      const externalId =
        String(d.external_id ?? "").trim() ||
        `cms-n${jlptLevel}-${sanitizeSlug(meaningId) || Date.now()}`;

      const row = {
        external_id: externalId,
        jlpt_level: jlptLevel,
        pattern,
        formation: String(d.formation ?? "").trim(),
        politeness_level: String(d.politeness_level ?? "polite"),
        meaning_id: meaningId,
        meaning_en: String(d.meaning_en ?? "").trim(),
        explanation_id: String(d.explanation_id ?? "").trim(),
        examples: Array.isArray(d.examples) ? d.examples : [],
        confused_with: Array.isArray(d.confused_with) ? d.confused_with : [],
        source: String(d.source ?? "Admin-CMS"),
        license: String(d.license ?? "Internal-Editorial"),
        is_published: Boolean(d.is_published ?? true),
      };

      const { error } = await sb
        .from("grammar_points")
        .upsert(row, { onConflict: "external_id" });

      if (error) {
        console.error("[admin/content] bunpou upsert failed:", error.message);
        return NextResponse.json(
          { error: "Gagal menyimpan materi bunpou ke database." },
          { status: 500 }
        );
      }

      await sb.from("audit_events").insert({
        action: "admin_upsert_bunpou",
        target_table: "grammar_points",
        target_id: externalId,
        reason: `Admin CMS (${auditActor})`,
      });

      return NextResponse.json({ savedToSupabase: true, id: externalId });
    }

    if (body.kind === "kotoba") {
      const items = Array.isArray(body.data.items)
        ? (body.data.items as Array<Record<string, unknown>>)
        : [body.data];

      if (items.length > MAX_BULK_KOTOBA_ROWS) {
        return NextResponse.json(
          { error: `Maksimal ${MAX_BULK_KOTOBA_ROWS} baris kosakata per impor.` },
          { status: 422 }
        );
      }

      const rows = items.map((item, idx) => {
        const word = String(item.word ?? "").trim();
        const reading = String(item.reading ?? word).trim();
        const jlptLevel = Number(item.jlpt_level ?? 5);
        const externalId =
          String(item.external_id ?? "").trim() ||
          `cms-v-n${jlptLevel}-${Date.now()}-${idx}`;
        return {
          external_id: externalId,
          jlpt_level: jlptLevel,
          word,
          reading,
          romaji: String(item.romaji ?? "").trim() || null,
          part_of_speech: Array.isArray(item.part_of_speech) ? item.part_of_speech : [],
          meanings_id: Array.isArray(item.meanings_id)
            ? item.meanings_id
            : String(item.meanings_id ?? "")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean),
          meanings_en: Array.isArray(item.meanings_en) ? item.meanings_en : [],
          example_ja: String(item.example_ja ?? "").trim() || null,
          example_reading: String(item.example_reading ?? "").trim() || null,
          example_id: String(item.example_id ?? "").trim() || null,
          source: String(item.source ?? "Admin-CMS"),
          license: String(item.license ?? "Internal-Editorial"),
          is_published: Boolean(item.is_published ?? true),
        };
      });

      const validRows = rows.filter(
        (r) =>
          r.word.length > 0 &&
          r.meanings_id.length > 0 &&
          Number.isInteger(r.jlpt_level) &&
          r.jlpt_level >= 1 &&
          r.jlpt_level <= 5
      );
      if (validRows.length === 0) {
        return NextResponse.json(
          { error: "Minimal 1 baris valid (kata, level JLPT 1-5, & arti) diperlukan." },
          { status: 422 }
        );
      }

      const { error } = await sb
        .from("vocab")
        .upsert(validRows, { onConflict: "external_id" });

      if (error) {
        console.error("[admin/content] kotoba upsert failed:", error.message);
        return NextResponse.json(
          { error: "Gagal menyimpan kosakata ke database." },
          { status: 500 }
        );
      }

      await sb.from("audit_events").insert({
        action: "admin_upsert_kotoba",
        target_table: "vocab",
        target_id: `${validRows.length}_rows`,
        reason: `Admin CMS (${auditActor})`,
      });

      return NextResponse.json({ savedToSupabase: true, count: validRows.length });
    }

    if (body.kind === "kanji") {
      const d = body.data;
      const character = String(d.character ?? "").trim();
      if (!character || character.length > 4) {
        return NextResponse.json(
          { error: "Karakter kanji wajib diisi (1-4 karakter)." },
          { status: 422 }
        );
      }

      const meaningsId = String(d.meanings_id ?? "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const similarKanji = String(d.similar_kanji ?? "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const { error } = await sb
        .from("kanji")
        .update({
          meanings_id: meaningsId,
          mnemonic_id: String(d.mnemonic_id ?? "").trim() || null,
          similar_kanji: similarKanji,
          is_published: Boolean(d.is_published ?? true),
          updated_at: new Date().toISOString(),
        })
        .eq("character", character);

      if (error) {
        console.error("[admin/content] kanji update failed:", error.message);
        return NextResponse.json(
          { error: "Gagal memperbarui kurasi kanji di database." },
          { status: 500 }
        );
      }

      await sb.from("audit_events").insert({
        action: "admin_update_kanji",
        target_table: "kanji",
        target_id: character,
        reason: `Admin CMS (${auditActor})`,
      });

      return NextResponse.json({ savedToSupabase: true, id: character });
    }

    return NextResponse.json({ error: "Jenis konten tidak dikenali." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }
}
