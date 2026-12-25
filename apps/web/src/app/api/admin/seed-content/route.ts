import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { auth as clerkAuth, currentUser } from "@clerk/nextjs/server";
import { invalidateContentCaches } from "@/lib/contentCache";
import { getCatalogDbCounts, seedAllContentToPostgres } from "@/lib/contentSeeder";
import { getPostgresPool } from "@/lib/postgres";
import { checkRateLimit } from "@/lib/rateLimit";

type SeedScope = "all" | "jft" | "kotoba" | "kanji";
const VALID_SCOPES = new Set<SeedScope>(["all", "jft", "kotoba", "kanji"]);

function isSecretMatch(provided: string, expected: string): boolean {
  const a = Buffer.from(provided, "utf8");
  const b = Buffer.from(expected, "utf8");
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

async function verifyAdmin(request: Request): Promise<{ ok: boolean; status?: number; error?: string }> {
  const allowedEmails = new Set(
    (process.env.ADMIN_EMAILS?.trim() ?? "")
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean)
  );
  const adminSecret = process.env.ADMIN_API_SECRET?.trim() ?? "";
  const providedSecret = request.headers.get("x-admin-secret")?.trim() ?? "";

  if (adminSecret.length >= 16 && providedSecret.length > 0) {
    if (isSecretMatch(providedSecret, adminSecret)) return { ok: true };
    return { ok: false, status: 401, error: "Kunci admin (X-Admin-Secret) tidak valid." };
  }

  try {
    const session = await clerkAuth();
    const user = session.userId ? await currentUser() : null;
    if (user) {
      const emails = user.emailAddresses.map((e) => e.emailAddress.trim().toLowerCase());
      const isRoleAdmin =
        user.publicMetadata?.role === "admin" || session.orgRole === "org:admin";
      const isAllowlisted = emails.some((e) => allowedEmails.has(e));
      if (isRoleAdmin || isAllowlisted || (adminSecret.length < 16 && allowedEmails.size === 0)) {
        return { ok: true };
      }
      return { ok: false, status: 403, error: "Akun tidak memiliki izin admin." };
    }
  } catch {
    // ignore
  }

  return { ok: false, status: 401, error: "Autentikasi admin diperlukan." };
}

export async function GET(request: Request) {
  const rate = checkRateLimit("admin-seed-get", request, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  const guard = await verifyAdmin(request);
  if (!guard.ok) {
    return NextResponse.json({ error: guard.error }, { status: guard.status ?? 401 });
  }

  const pool = getPostgresPool();
  if (!pool) {
    return NextResponse.json({
      configured: false,
      counts: { jftPractice: 0, jftIrodori: 0, kotoba: 0, kanji: 0, cmsItems: 0 },
    });
  }

  try {
    const counts = await getCatalogDbCounts(pool);
    return NextResponse.json({ configured: true, counts });
  } catch {
    return NextResponse.json(
      { error: "Gagal membaca statistik PostgreSQL." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const rate = checkRateLimit("admin-seed-post", request, 10, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan sinkronisasi." }, { status: 429 });
  }

  const guard = await verifyAdmin(request);
  if (!guard.ok) {
    return NextResponse.json({ error: guard.error }, { status: guard.status ?? 401 });
  }

  const pool = getPostgresPool();
  if (!pool) {
    return NextResponse.json(
      { error: "DATABASE_URL PostgreSQL belum terkonfigurasi di server." },
      { status: 503 }
    );
  }

  let scope: SeedScope = "all";
  try {
    const body = (await request.json()) as { scope?: string };
    if (body?.scope && VALID_SCOPES.has(body.scope as SeedScope)) {
      scope = body.scope as SeedScope;
    }
  } catch {
    // default "all"
  }

  try {
    const summary = await seedAllContentToPostgres(pool, scope);
    invalidateContentCaches();
    const counts = await getCatalogDbCounts(pool);

    return NextResponse.json({
      ok: true,
      scope,
      summary,
      counts,
      message: `Berhasil sinkron ke PostgreSQL & menyegarkan cache (${summary.durationMs} ms).`,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal melakukan seed data ke PostgreSQL." },
      { status: 500 }
    );
  }
}
