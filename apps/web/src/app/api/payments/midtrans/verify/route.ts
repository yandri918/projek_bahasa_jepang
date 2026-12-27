import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { ensureClerkProgressSchema, getPostgresPool } from "@/lib/postgres";
import { fetchMidtransTransactionStatus, getMidtransConfig } from "@/lib/midtrans";
import { applyMidtransStatusUpdate } from "@/lib/midtransSync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const cfg = getMidtransConfig();
    if (!cfg.serverKey) {
      return NextResponse.json({ error: "Midtrans belum dikonfigurasi." }, { status: 503 });
    }

    const pool = getPostgresPool();
    if (!pool) {
      return NextResponse.json({ error: "Database belum tersedia." }, { status: 503 });
    }

    const body = (await req.json().catch(() => null)) as { orderId?: unknown } | null;
    const orderId = typeof body?.orderId === "string" ? body.orderId.trim() : "";
    if (!orderId) {
      return NextResponse.json({ error: "orderId wajib diisi." }, { status: 400 });
    }

    await ensureClerkProgressSchema(pool);

    const ownerCheck = await pool.query<{ clerk_user_id: string }>(
      `SELECT clerk_user_id FROM payment_transactions WHERE order_id = $1`,
      [orderId]
    );
    if (ownerCheck.rows.length === 0 || ownerCheck.rows[0].clerk_user_id !== userId) {
      return NextResponse.json({ error: "Transaksi tidak ditemukan." }, { status: 404 });
    }

    const remote = await fetchMidtransTransactionStatus(orderId);
    if (!remote.transaction_status) {
      return NextResponse.json({
        ok: true,
        orderId,
        status: "pending",
        message: remote.status_message || "Menunggu pembayaran.",
      });
    }

    const result = await applyMidtransStatusUpdate(pool, {
      orderId,
      grossAmount: remote.gross_amount,
      transactionStatus: remote.transaction_status,
      fraudStatus: remote.fraud_status ?? null,
      transactionId: remote.transaction_id ?? null,
      paymentType: remote.payment_type ?? null,
      rawPayload: remote as unknown as Record<string, unknown>,
    });

    if (result.amountMismatch) {
      return NextResponse.json({ error: "Nominal transaksi tidak cocok." }, { status: 400 });
    }

    return NextResponse.json(
      {
        ok: true,
        orderId,
        status: result.newStatus,
        subscriptionActivated: Boolean(result.subscriptionActivated),
        planTier: result.planTier,
        expiresAt: result.expiresAt,
      },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Verify error";
    console.error("[midtrans/verify] error:", message);
    return NextResponse.json(
      { error: "Gagal memverifikasi status pembayaran. Coba lagi sebentar." },
      { status: 500 }
    );
  }
}
