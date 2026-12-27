import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { ensureClerkProgressSchema, getPostgresPool } from "@/lib/postgres";
import { getMidtransConfig, getPlanTierLabel } from "@/lib/midtrans";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const cfg = getMidtransConfig();
    const pool = getPostgresPool();
    if (!pool) {
      return NextResponse.json(
        {
          subscription: {
            plan: "free",
            planLabel: getPlanTierLabel("free"),
            status: "inactive",
            isActive: false,
            expiresAt: null,
            provider: null,
          },
          transactions: [],
          midtransConfigured: cfg.configured,
          isProduction: cfg.isProduction,
        },
        { status: 200, headers: { "Cache-Control": "no-store" } }
      );
    }

    await ensureClerkProgressSchema(pool);

    const [subRes, txRes] = await Promise.all([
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
    ]);

    const sub = subRes.rows[0];
    const now = Date.now();
    const expiresMs = sub?.expires_at ? new Date(sub.expires_at).getTime() : 0;
    const isActive = Boolean(sub && sub.status === "active" && (!sub.expires_at || expiresMs > now));
    const effectivePlan = isActive && sub ? sub.plan : "free";

    return NextResponse.json(
      {
        subscription: {
          plan: effectivePlan,
          planLabel: getPlanTierLabel(effectivePlan),
          status: isActive ? "active" : sub?.status === "active" ? "expired" : sub?.status ?? "inactive",
          isActive,
          expiresAt: sub?.expires_at ? new Date(sub.expires_at).toISOString() : null,
          provider: sub?.provider ?? null,
          orderId: sub?.provider_order_id ?? null,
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
