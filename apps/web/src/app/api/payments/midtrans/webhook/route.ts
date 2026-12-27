import { NextResponse } from "next/server";
import { ensureClerkProgressSchema, getPostgresPool } from "@/lib/postgres";
import { getMidtransConfig, verifyMidtransSignature } from "@/lib/midtrans";
import { applyMidtransStatusUpdate } from "@/lib/midtransSync";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface MidtransWebhookPayload {
  order_id?: string;
  status_code?: string;
  gross_amount?: string;
  signature_key?: string;
  transaction_status?: string;
  fraud_status?: string;
  transaction_id?: string;
  payment_type?: string;
  [key: string]: unknown;
}

export async function POST(req: Request) {
  try {
    const cfg = getMidtransConfig();
    if (!cfg.serverKey) {
      return NextResponse.json(
        { error: "Midtrans server key is not configured." },
        { status: 503 }
      );
    }

    const payload = (await req.json().catch(() => null)) as MidtransWebhookPayload | null;
    if (!payload || typeof payload !== "object") {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }

    const orderId = String(payload.order_id ?? "").trim();
    const statusCode = String(payload.status_code ?? "").trim();
    const grossAmount = String(payload.gross_amount ?? "").trim();
    const signatureKey = String(payload.signature_key ?? "").trim();
    const transactionStatus = String(payload.transaction_status ?? "").trim();

    const validSignature = verifyMidtransSignature({
      orderId,
      statusCode,
      grossAmount,
      signatureKey,
      serverKey: cfg.serverKey,
    });

    if (!validSignature) {
      return NextResponse.json({ error: "Invalid Midtrans signature." }, { status: 403 });
    }

    const pool = getPostgresPool();
    if (!pool) {
      return NextResponse.json({ error: "Database unavailable." }, { status: 503 });
    }

    await ensureClerkProgressSchema(pool);

    const result = await applyMidtransStatusUpdate(pool, {
      orderId,
      grossAmount,
      transactionStatus,
      fraudStatus: typeof payload.fraud_status === "string" ? payload.fraud_status : null,
      transactionId: typeof payload.transaction_id === "string" ? payload.transaction_id : null,
      paymentType: typeof payload.payment_type === "string" ? payload.payment_type : null,
      rawPayload: payload,
    });

    if (!result.found) {
      // Return 200 for unknown test notifications so Midtrans stops retrying.
      return NextResponse.json({ ok: true, ignored: true }, { status: 200 });
    }

    if (result.amountMismatch) {
      return NextResponse.json({ error: "Gross amount mismatch." }, { status: 400 });
    }

    return NextResponse.json(
      {
        ok: true,
        orderId,
        status: result.newStatus,
        subscriptionActivated: Boolean(result.subscriptionActivated),
      },
      { status: 200 }
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : "Webhook error";
    console.error("[midtrans/webhook] error:", message);
    return NextResponse.json({ error: "Internal webhook error." }, { status: 500 });
  }
}
