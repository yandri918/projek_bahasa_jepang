import { NextResponse } from "next/server";
import { auth as clerkAuth, clerkClient, currentUser } from "@clerk/nextjs/server";
import { isAdminEmail } from "@/lib/aiQuota";
import type { PlanTier } from "@/lib/billingPlans";
import { normalizePlanTier } from "@/lib/entitlements";
import { ensureClerkProgressSchema, getPostgresPool } from "@/lib/postgres";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function verifyAdminSession(): Promise<
  | { ok: true; actor: string }
  | { ok: false; status: 401 | 403; error: string }
> {
  try {
    const session = await clerkAuth();
    if (!session.userId) {
      return { ok: false, status: 401, error: "Autentikasi admin diperlukan." };
    }
    const user = await currentUser();
    if (!user) {
      return { ok: false, status: 401, error: "Sesi Clerk tidak ditemukan." };
    }
    const role = typeof user.publicMetadata?.role === "string" ? user.publicMetadata.role : "";
    const emails = user.emailAddresses
      .map((e) => e.emailAddress.trim().toLowerCase())
      .filter(Boolean);
    if (role === "admin" || emails.some((e) => isAdminEmail(e))) {
      return { ok: true, actor: emails[0] || user.id };
    }
    return { ok: false, status: 403, error: "Akses khusus admin / owner." };
  } catch {
    return { ok: false, status: 401, error: "Gagal memverifikasi sesi admin." };
  }
}

export async function GET() {
  const gate = await verifyAdminSession();
  if (!gate.ok) {
    return NextResponse.json({ error: gate.error }, { status: gate.status });
  }

  try {
    const client = await clerkClient();
    const userList = await client.users.getUserList({ limit: 100, orderBy: "-created_at" });

    const subMap = new Map<
      string,
      {
        plan: PlanTier;
        status: string;
        provider: string | null;
        expiresAt: string | null;
        updatedAt: string | null;
      }
    >();
    const aiMap = new Map<string, number>();
    let transactions: Array<{
      orderId: string;
      clerkUserId: string;
      email: string;
      planId: string;
      planTier: string;
      grossAmount: number;
      status: string;
      paymentType: string | null;
      paidAt: string | null;
      createdAt: string;
    }> = [];

    const pool = getPostgresPool();
    if (pool) {
      await ensureClerkProgressSchema(pool);
      const today = new Date().toISOString().slice(0, 10);

      const [subRes, aiRes, txRes] = await Promise.all([
        pool.query<{
          clerk_user_id: string;
          plan: string;
          status: string;
          provider: string | null;
          expires_at: string | null;
          updated_at: string | null;
        }>(
          `SELECT clerk_user_id, plan, status, provider, expires_at, updated_at
           FROM clerk_subscriptions`
        ),
        pool.query<{ clerk_user_id: string; used_count: number }>(
          `SELECT clerk_user_id, used_count
           FROM clerk_ai_daily_usage
           WHERE usage_date = $1`,
          [today]
        ),
        pool.query<{
          order_id: string;
          clerk_user_id: string;
          plan_id: string;
          plan_tier: string;
          gross_amount: number;
          status: string;
          payment_type: string | null;
          paid_at: string | null;
          created_at: string;
        }>(
          `SELECT order_id, clerk_user_id, plan_id, plan_tier, gross_amount, status, payment_type, paid_at, created_at
           FROM payment_transactions
           ORDER BY created_at DESC
           LIMIT 100`
        ),
      ]);

      for (const row of subRes.rows) {
        subMap.set(row.clerk_user_id, {
          plan: normalizePlanTier(row.plan),
          status: row.status,
          provider: row.provider,
          expiresAt: row.expires_at ? new Date(row.expires_at).toISOString() : null,
          updatedAt: row.updated_at ? new Date(row.updated_at).toISOString() : null,
        });
      }
      for (const row of aiRes.rows) {
        aiMap.set(row.clerk_user_id, Number(row.used_count) || 0);
      }

      const emailById = new Map<string, string>();
      for (const u of userList.data) {
        const primary =
          u.emailAddresses.find((e) => e.id === u.primaryEmailAddressId)?.emailAddress ??
          u.emailAddresses[0]?.emailAddress ??
          "";
        emailById.set(u.id, primary);
      }

      transactions = txRes.rows.map((t) => ({
        orderId: t.order_id,
        clerkUserId: t.clerk_user_id,
        email: emailById.get(t.clerk_user_id) || t.clerk_user_id,
        planId: t.plan_id,
        planTier: t.plan_tier,
        grossAmount: Number(t.gross_amount) || 0,
        status: t.status,
        paymentType: t.payment_type,
        paidAt: t.paid_at ? new Date(t.paid_at).toISOString() : null,
        createdAt: new Date(t.created_at).toISOString(),
      }));
    }

    const nowMs = Date.now();
    const customers = userList.data.map((u) => {
      const email =
        u.emailAddresses.find((e) => e.id === u.primaryEmailAddressId)?.emailAddress ??
        u.emailAddresses[0]?.emailAddress ??
        "";
      const name = [u.firstName, u.lastName].filter(Boolean).join(" ").trim() || email || u.id;
      const sub = subMap.get(u.id);
      const isNotExpired = !sub?.expiresAt || new Date(sub.expiresAt).getTime() > nowMs;
      const isActivePaid = Boolean(sub && sub.plan !== "free" && sub.status === "active" && isNotExpired);

      return {
        clerkUserId: u.id,
        name,
        email,
        createdAt: new Date(u.createdAt).toISOString(),
        lastSignInAt: u.lastSignInAt ? new Date(u.lastSignInAt).toISOString() : null,
        plan: sub?.plan ?? "free",
        status: isActivePaid ? "active" : sub?.status ?? "inactive",
        provider: sub?.provider ?? null,
        expiresAt: sub?.expiresAt ?? null,
        isActivePaid,
        aiUsedToday: aiMap.get(u.id) ?? 0,
      };
    });

    const totalRevenue = transactions
      .filter((t) => t.status === "settlement" || t.status === "capture" || t.status === "paid")
      .reduce((sum, t) => sum + t.grossAmount, 0);

    return NextResponse.json({
      dbReady: Boolean(pool),
      summary: {
        totalUsers: userList.totalCount ?? customers.length,
        activePaid: customers.filter((c) => c.isActivePaid).length,
        totalRevenue,
      },
      customers,
      transactions,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal memuat data pelanggan.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const gate = await verifyAdminSession();
  if (!gate.ok) {
    return NextResponse.json({ error: gate.error }, { status: gate.status });
  }

  try {
    const body = (await req.json().catch(() => null)) as {
      clerkUserId?: string;
      email?: string;
      plan?: string;
      durationDays?: number;
      status?: string;
    } | null;

    if (!body) {
      return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
    }

    const pool = getPostgresPool();
    if (!pool) {
      return NextResponse.json({ error: "Database PostgreSQL tidak tersedia." }, { status: 503 });
    }
    await ensureClerkProgressSchema(pool);

    let clerkUserId = (body.clerkUserId || "").trim();
    if (!clerkUserId && body.email) {
      const client = await clerkClient();
      const found = await client.users.getUserList({
        emailAddress: [body.email.trim().toLowerCase()],
        limit: 1,
      });
      clerkUserId = found.data[0]?.id ?? "";
    }

    if (!clerkUserId) {
      return NextResponse.json({ error: "User Clerk tidak ditemukan." }, { status: 404 });
    }

    const plan = normalizePlanTier(body.plan);
    const status = plan === "free" || body.status === "inactive" ? "inactive" : "active";
    const days = Math.max(1, Math.min(1095, Number(body.durationDays) || 30));
    const expiresAt =
      status === "active" ? new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString() : null;

    await pool.query(
      `INSERT INTO clerk_subscriptions
         (clerk_user_id, plan, status, provider, provider_order_id, expires_at, updated_at)
       VALUES ($1, $2, $3, 'manual_admin', $4, $5, NOW())
       ON CONFLICT (clerk_user_id)
       DO UPDATE SET
         plan = EXCLUDED.plan,
         status = EXCLUDED.status,
         provider = EXCLUDED.provider,
         provider_order_id = EXCLUDED.provider_order_id,
         expires_at = EXCLUDED.expires_at,
         updated_at = NOW()`,
      [clerkUserId, plan, status, `manual-${gate.actor}-${Date.now()}`, expiresAt]
    );

    return NextResponse.json({
      ok: true,
      clerkUserId,
      plan,
      status,
      expiresAt,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal memperbarui langganan.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
