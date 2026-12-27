import { auth, currentUser } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { ensureClerkProgressSchema, getPostgresPool } from "@/lib/postgres";
import {
  createMidtransSnapTransaction,
  generateMidtransOrderId,
  getBillingPlanById,
  getMidtransConfig,
} from "@/lib/midtrans";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json(
        { error: "Silakan masuk terlebih dahulu untuk berlangganan." },
        { status: 401 }
      );
    }

    const cfg = getMidtransConfig();
    if (!cfg.configured) {
      return NextResponse.json(
        { error: "Konfigurasi Midtrans di server belum lengkap." },
        { status: 503 }
      );
    }

    const pool = getPostgresPool();
    if (!pool) {
      return NextResponse.json(
        { error: "Database langganan belum tersedia." },
        { status: 503 }
      );
    }

    const body = (await req.json().catch(() => null)) as { planId?: unknown } | null;
    const planId = typeof body?.planId === "string" ? body.planId.trim() : "";
    const plan = getBillingPlanById(planId);
    if (!plan) {
      return NextResponse.json(
        { error: "Paket langganan tidak valid." },
        { status: 400 }
      );
    }

    await ensureClerkProgressSchema(pool);

    const clerkUser = await currentUser();
    const firstName =
      clerkUser?.firstName ||
      clerkUser?.fullName ||
      clerkUser?.username ||
      "Pelajar AI Sensei";
    const email = clerkUser?.primaryEmailAddress?.emailAddress || "";

    const orderId = generateMidtransOrderId(plan.id);
    const originHeader = req.headers.get("origin")?.trim() || "";
    const appOrigin = originHeader.startsWith("http") ? originHeader : undefined;

    await pool.query(
      `INSERT INTO payment_transactions
         (order_id, clerk_user_id, plan_id, plan_tier, duration_days, gross_amount, status)
       VALUES ($1, $2, $3, $4, $5, $6, 'pending')`,
      [orderId, userId, plan.id, plan.tier, plan.durationDays, plan.amountIdr]
    );

    const snap = await createMidtransSnapTransaction({
      orderId,
      plan,
      customer: { firstName, email },
      appOrigin,
    });

    await pool.query(
      `UPDATE payment_transactions
       SET snap_token = $2,
           snap_redirect_url = $3,
           updated_at = NOW()
       WHERE order_id = $1`,
      [orderId, snap.token, snap.redirect_url]
    );

    return NextResponse.json(
      {
        orderId,
        snapToken: snap.token,
        redirectUrl: snap.redirect_url,
        clientKey: cfg.clientKey,
        snapScriptUrl: cfg.snapScriptUrl,
        isProduction: cfg.isProduction,
        plan: {
          id: plan.id,
          name: plan.name,
          amountIdr: plan.amountIdr,
          durationDays: plan.durationDays,
        },
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal membuat transaksi Midtrans.";
    console.error("[midtrans/checkout] error:", message);
    return NextResponse.json(
      { error: "Gagal memulai pembayaran Midtrans. Coba beberapa saat lagi." },
      { status: 500 }
    );
  }
}
