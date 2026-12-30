import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { auth as clerkAuth, currentUser } from "@clerk/nextjs/server";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { CACHE_TAGS, invalidateContentCaches } from "@/lib/contentCache";
import { ensureClerkProgressSchema, getPostgresPool } from "@/lib/postgres";
import { checkRateLimit } from "@/lib/rateLimit";

type ContentKind = "bunpou" | "kotoba" | "kanji";

interface AdminWritePayload {
  kind: ContentKind;
  action?: "upsert" | "toggle_publish" | "delete";
  data: Record<string, unknown>;
}

interface AdminAuthResult {
  authorized: boolean;
  status?: 401 | 403 | 503;
  error?: string;
  actor?: string;
}

export interface CmsCatalogRow {
  external_id: string;
  kind: ContentKind;
  jlpt_level: number;
  title: string;
  payload: Record<string, unknown>;
  is_published: boolean;
  updated_by: string | null;
  updated_at: string;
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

  // Option 2: Verified Clerk Server Session + Admin Role / Allowlist check
  try {
    const session = await clerkAuth();
    const clerkUser = session.userId ? await currentUser() : null;
    if (clerkUser) {
      const clerkEmails = clerkUser.emailAddresses
        .map((e) => e.emailAddress.trim().toLowerCase())
        .filter(Boolean);
      const isClerkRoleAdmin =
        clerkUser.publicMetadata?.role === "admin" ||
        session.orgRole === "org:admin";
      const isClerkAllowlisted = clerkEmails.some((e) => allowedEmails.has(e));
      if (isClerkRoleAdmin || isClerkAllowlisted) {
        return { authorized: true, actor: clerkEmails[0] || clerkUser.id };
      }
      if (!hasSecretConfig && !hasEmailConfig) {
        return {
          authorized: false,
          status: 503,
          error:
            "Autentikasi admin belum dikonfigurasi di server. Set ADMIN_EMAILS atau ADMIN_API_SECRET (minimal 16 karakter) di environment.",
        };
      }
      return {
        authorized: false,
        status: 403,
        error: "Akun Clerk Anda tidak memiliki izin admin untuk mengubah katalog global.",
      };
    }
  } catch {
    // Outside Clerk middleware context (e.g. unit tests) — fall through
  }

  if (!hasSecretConfig && !hasEmailConfig) {
    return {
      authorized: false,
      status: 503,
      error:
        "Autentikasi admin belum dikonfigurasi di server. Set ADMIN_EMAILS atau ADMIN_API_SECRET (minimal 16 karakter) di environment.",
    };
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
  const pool = getPostgresPool();
  const sb = getServiceClient();
  const configured = Boolean(sb);
  const authConfigured = isAdminAuthConfigured();

  // Preserve exact response shape when no DB backend is configured (unit tests)
  if (!pool && !sb) {
    return NextResponse.json({
      supabaseAdminReady: false,
      authConfigured,
      authorized: false,
    });
  }

  let authorized = false;
  let actor: string | null = null;
  if (pool || (configured && authConfigured)) {
    const authRes = await verifyAdminRequest(request, sb);
    authorized = authRes.authorized;
    actor = authRes.actor ?? null;
  }

  let items: CmsCatalogRow[] = [];
  if (pool && authorized) {
    try {
      await ensureClerkProgressSchema(pool);
      const { rows } = await pool.query<CmsCatalogRow>(
        `SELECT external_id, kind, jlpt_level, title, payload, is_published, updated_by, updated_at
         FROM cms_catalog_items
         ORDER BY updated_at DESC
         LIMIT 100`
      );
      items = rows;
    } catch {
      items = [];
    }
  }

  return NextResponse.json({
    supabaseAdminReady: configured,
    postgresReady: Boolean(pool),
    storageMode: pool ? "postgres" : "supabase",
    authConfigured: authConfigured || Boolean(pool),
    authorized,
    actor,
    items,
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

    const pool = getPostgresPool();
    const sb = getServiceClient();

    if (!pool && !sb) {
      return NextResponse.json(
        {
          savedToSupabase: false,
          savedToPostgres: false,
          message:
            "Database belum terhubung di environment ini. Materi tetap divalidasi dan siap diekspor sebagai SQL.",
        },
        { status: 200 }
      );
    }

    const authRes = await verifyAdminRequest(request, sb);
    if (!authRes.authorized) {
      return NextResponse.json(
        { error: authRes.error || "Akses ditolak." },
        { status: authRes.status ?? 401 }
      );
    }

    const auditActor = authRes.actor ?? "unknown-admin";

    // === RAILWAY POSTGRESQL PRIMARY BACKEND ===
    if (pool) {
      await ensureClerkProgressSchema(pool);

      if (body.action === "toggle_publish") {
        const externalId = String(body.data.external_id ?? "").trim();
        const nextPub = Boolean(body.data.is_published);
        if (!externalId) {
          return NextResponse.json({ error: "external_id wajib diisi." }, { status: 422 });
        }
        await pool.query(
          `UPDATE cms_catalog_items SET is_published = $1, updated_by = $2, updated_at = NOW() WHERE external_id = $3`,
          [nextPub, auditActor, externalId]
        );
        invalidateContentCaches([CACHE_TAGS.kotoba, CACHE_TAGS.kanji, CACHE_TAGS.bunpou]);
        return NextResponse.json({ savedToPostgres: true, savedToSupabase: true, id: externalId });
      }

      if (body.action === "delete") {
        const externalId = String(body.data.external_id ?? "").trim();
        if (!externalId) {
          return NextResponse.json({ error: "external_id wajib diisi." }, { status: 422 });
        }
        await pool.query(`DELETE FROM cms_catalog_items WHERE external_id = $1`, [externalId]);
        invalidateContentCaches([CACHE_TAGS.kotoba, CACHE_TAGS.kanji, CACHE_TAGS.bunpou]);
        return NextResponse.json({ savedToPostgres: true, deleted: true, id: externalId });
      }

      if (body.kind === "bunpou") {
        const d = body.data;
        const pattern = String(d.pattern ?? "").trim();
        const meaningId = String(d.meaning_id ?? "").trim();
        const jlptLevel = Number(d.jlpt_level ?? 5);
        if (!pattern || !meaningId || !Number.isInteger(jlptLevel) || jlptLevel < 1 || jlptLevel > 5) {
          return NextResponse.json(
            { error: "Pola, arti bahasa Indonesia, dan level JLPT (1-5) wajib diisi." },
            { status: 422 }
          );
        }
        const externalId =
          String(d.external_id ?? "").trim() ||
          `cms-bp-n${jlptLevel}-${sanitizeSlug(meaningId) || Date.now()}`;
        const isPublished = Boolean(d.is_published ?? true);

        await pool.query(
          `INSERT INTO cms_catalog_items (external_id, kind, jlpt_level, title, payload, is_published, updated_by, updated_at)
           VALUES ($1, 'bunpou', $2, $3, $4::jsonb, $5, $6, NOW())
           ON CONFLICT (external_id)
           DO UPDATE SET jlpt_level = EXCLUDED.jlpt_level, title = EXCLUDED.title, payload = EXCLUDED.payload, is_published = EXCLUDED.is_published, updated_by = EXCLUDED.updated_by, updated_at = NOW()`,
          [externalId, jlptLevel, `${pattern} — ${meaningId}`, JSON.stringify(d), isPublished, auditActor]
        );
        invalidateContentCaches([CACHE_TAGS.bunpou]);
        return NextResponse.json({ savedToPostgres: true, savedToSupabase: true, id: externalId });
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

        let count = 0;
        for (let idx = 0; idx < items.length; idx += 1) {
          const item = items[idx];
          const word = String(item.word ?? "").trim();
          const reading = String(item.reading ?? word).trim();
          const jlptLevel = Number(item.jlpt_level ?? 5);
          const meaningsId = Array.isArray(item.meanings_id)
            ? item.meanings_id.map((m) => String(m).trim()).filter(Boolean)
            : String(item.meanings_id ?? "")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean);
          if (!word || meaningsId.length === 0 || !Number.isInteger(jlptLevel) || jlptLevel < 1 || jlptLevel > 5) {
            continue;
          }
          const externalId =
            String(item.external_id ?? "").trim() ||
            `cms-v-n${jlptLevel}-${Date.now()}-${idx}`;
          await pool.query(
            `INSERT INTO cms_catalog_items (external_id, kind, jlpt_level, title, payload, is_published, updated_by, updated_at)
             VALUES ($1, 'kotoba', $2, $3, $4::jsonb, TRUE, $5, NOW())
             ON CONFLICT (external_id)
             DO UPDATE SET jlpt_level = EXCLUDED.jlpt_level, title = EXCLUDED.title, payload = EXCLUDED.payload, updated_by = EXCLUDED.updated_by, updated_at = NOW()`,
            [
              externalId,
              jlptLevel,
              `${word} (${reading}) — ${meaningsId.join(", ")}`,
              JSON.stringify({ ...item, word, reading, jlpt_level: jlptLevel, meanings_id: meaningsId }),
              auditActor,
            ]
          );
          count += 1;
        }

        if (count === 0) {
          return NextResponse.json(
            { error: "Minimal 1 baris valid (kata, level JLPT 1-5, & arti) diperlukan." },
            { status: 422 }
          );
        }
        invalidateContentCaches([CACHE_TAGS.kotoba]);
        return NextResponse.json({ savedToPostgres: true, savedToSupabase: true, count });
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
        const externalId = `cms-kanji-${character}`;
        const isPublished = Boolean(d.is_published ?? true);

        await pool.query(
          `INSERT INTO cms_catalog_items (external_id, kind, jlpt_level, title, payload, is_published, updated_by, updated_at)
           VALUES ($1, 'kanji', 5, $2, $3::jsonb, $4, $5, NOW())
           ON CONFLICT (external_id)
           DO UPDATE SET title = EXCLUDED.title, payload = EXCLUDED.payload, is_published = EXCLUDED.is_published, updated_by = EXCLUDED.updated_by, updated_at = NOW()`,
          [
            externalId,
            `${character} — ${meaningsId.join(", ") || "Kurasi Kanji"}`,
            JSON.stringify(d),
            isPublished,
            auditActor,
          ]
        );
        invalidateContentCaches([CACHE_TAGS.kanji]);
        return NextResponse.json({ savedToPostgres: true, savedToSupabase: true, id: externalId });
      }

      return NextResponse.json({ error: "Jenis konten tidak dikenali." }, { status: 400 });
    }

    // === LEGACY SUPABASE FALLBACK ===
    if (body.kind === "bunpou") {
      const d = body.data;
      const pattern = String(d.pattern ?? "").trim();
      const meaningId = String(d.meaning_id ?? "").trim();
      const jlptLevel = Number(d.jlpt_level ?? 5);
      if (!pattern || !meaningId || !Number.isInteger(jlptLevel) || jlptLevel < 1 || jlptLevel > 5) {
        return NextResponse.json(
          { error: "Pola, arti bahasa Indonesia, dan level JLPT (1-5) wajib diisi." },
          { status: 422 }
        );
      }

      const externalId =
        String(d.external_id ?? "").trim() ||
        `cms-n${jlptLevel}-${sanitizeSlug(meaningId) || Date.now()}`;

      const { error } = await sb!.from("grammar_points").upsert(
        {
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
        },
        { onConflict: "external_id" }
      );
      if (error) {
        return NextResponse.json({ error: "Gagal menyimpan materi bunpou ke database." }, { status: 500 });
      }
      return NextResponse.json({ savedToSupabase: true, id: externalId });
    }

    return NextResponse.json({ error: "Jenis konten tidak dikenali." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }
}
