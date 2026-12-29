import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { ensureClerkProgressSchema, getPostgresPool } from "@/lib/postgres";
import { getMidtransConfig, getPlanTierLabel } from "@/lib/midtrans";
import { BETA_AI_LIMIT, resolveUserEntitlement } from "@/lib/aiQuota";
import { isPaywallEnabled, getAiDailyLimit } from "@/lib/entitlements";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const cfg = getMidtransConfig();
    const entitlement = await resolveUserEntitlement(userId);
    const aiLimit = isPaywallEnabled() ? getAiDailyLimit(entitlement) : BETA_AI_LIMIT;
    const pool = getPostgresPool();
    if (!pool) {
      return NextResponse.json(
        {
          subscription: {
            plan: entitlement.plan,
            planLabel: entitlement.isAdmin ? "Admin / Owner (Akses Penuh)" : getPlanTierLabel(entitlement.plan),
            status: entitlement.isActive || entitlement.isAdmin ? "active" : "inactive",
            isActive: entitlement.isActive,
            isAdmin: entitlement.isAdmin,
            expiresAt: entitlement.expiresAt,
            provider: null,
          },
          aiQuota: { used: 0, limit: aiLimit },
          transactions: [],
          midtransConfigured: cfg.configured,
          isProduction: cfg.isProduction,
        },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    await ensureClerkProgressSchema(pool);

    const todayWib = new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);

    const [subRes, txRes, usageRes] = await Promise.all([
      pool.query<{
        plan: string;
        status: string;
        provider: string | null;
        provider_order_id: string | null;
        expires_at: Date | null;
      }>(
        `SELECT plan, status, provider, provider_order_id, expires_at
         FROM clerk_subscriptions
         WHERE clerk_user_id = $1`,
        [userId]
      ),
      pool.query<{
        order_id: string;
        plan_id: string;
        plan_tier: string;
        gross_amount: number;
        status: string;
        payment_type: string | null;
        paid_at: Date | null;
        created_at: Date;
      }>(
        `SELECT order_id, plan_id, plan_tier, gross_amount, status, payment_type, paid_at, created_at
         FROM payment_transactions
         WHERE clerk_user_id = $1
         ORDER BY created_at DESC
         LIMIT 10`,
        [userId]
      ),
      pool.query<{ used_count: number }>(
        `SELECT used_count
         FROM clerk_ai_daily_usage
         WHERE clerk_user_id = $1 AND usage_date = $2`,
        [userId, todayWib]
      ),
    ]);

    const sub = subRes.rows[0];
    const aiUsed = usageRes.rows[0]?.used_count ?? 0;

    return NextResponse.json(
      {
        subscription: {
          plan: entitlement.plan,
          planLabel: entitlement.isAdmin
            ? "Admin / Owner (Akses Penuh)"
            : getPlanTierLabel(entitlement.plan),
          status: entitlement.isActive
            ? "active"
            : sub?.status === "active"
              ? "expired"
              : sub?.status ?? "inactive",
          isActive: entitlement.isActive,
          isAdmin: entitlement.isAdmin,
          expiresAt: entitlement.expiresAt,
          provider: sub?.provider ?? null,
          orderId: sub?.provider_order_id ?? null,
        },
        aiQuota: {
          used: Math.min(aiUsed, aiLimit),
          limit: aiLimit,
        },
        transactions: txRes.rows.map((r) => ({
          orderId: r.order_id,
          planId: r.plan_id,
          planTier: r.plan_tier,
          grossAmount: r.gross_amount,
          status: r.status,
          paymentType: r.payment_type,
          paidAt: r.paid_at ? new Date(r.paid_at).toISOString() : null,
          createdAt: new Date(r.created_at).toISOString(),
        })),
        midtransConfigured: cfg.configured,
        isProduction: cfg.isProduction,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Subscription fetch error";
    console.error("[payments/subscription] error:", message);
    return NextResponse.json(
      { error: "Gagal memuat status langganan." },
      { status: 500 }
    );
  }
}
