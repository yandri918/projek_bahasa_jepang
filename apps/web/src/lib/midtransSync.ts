import type { Pool } from "pg";
import {
  computeNextExpiryDate,
  mapMidtransTransactionStatus,
  type NormalizedPaymentStatus,
} from "./midtrans";

export interface MidtransStatusUpdateInput {
  orderId: string;
  grossAmount?: string | number;
  transactionStatus: string;
  fraudStatus?: string | null;
  transactionId?: string | null;
  paymentType?: string | null;
  rawPayload?: Record<string, unknown>;
}

export interface MidtransStatusUpdateResult {
  found: boolean;
  amountMismatch?: boolean;
  previousStatus?: string;
  newStatus?: NormalizedPaymentStatus;
  subscriptionActivated?: boolean;
  planTier?: string;
  expiresAt?: string | null;
}

/**
 * Idempotently updates payment_transactions and activates/updates clerk_subscriptions
 * inside a PostgreSQL transaction using row-level locking (FOR UPDATE).
 */
export async function applyMidtransStatusUpdate(
  pool: Pool,
  input: MidtransStatusUpdateInput
): Promise<MidtransStatusUpdateResult> {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const txRes = await client.query<{
      order_id: string;
      clerk_user_id: string;
      plan_id: string;
      plan_tier: string;
      duration_days: number;
      gross_amount: number;
      status: string;
    }>(
      `SELECT order_id, clerk_user_id, plan_id, plan_tier, duration_days, gross_amount, status
       FROM payment_transactions
       WHERE order_id = $1
       FOR UPDATE`,
      [input.orderId]
    );

    if (txRes.rows.length === 0) {
      await client.query("ROLLBACK");
      return { found: false };
    }

    const tx = txRes.rows[0];

    if (input.grossAmount !== undefined && input.grossAmount !== null && input.grossAmount !== "") {
      const incomingAmount = Math.round(Number(input.grossAmount));
      if (!Number.isFinite(incomingAmount) || incomingAmount !== tx.gross_amount) {
        await client.query("ROLLBACK");
        return { found: true, amountMismatch: true, previousStatus: tx.status };
      }
    }

    const normalizedStatus = mapMidtransTransactionStatus(
      input.transactionStatus,
      input.fraudStatus
    );

    const alreadyPaid = tx.status === "paid";
    const finalStatus: NormalizedPaymentStatus =
      alreadyPaid && normalizedStatus === "pending" ? "paid" : normalizedStatus;

    await client.query(
      `UPDATE payment_transactions
       SET status = $2,
           midtrans_transaction_id = COALESCE($3, midtrans_transaction_id),
           payment_type = COALESCE($4, payment_type),
           raw_notification = COALESCE($5::jsonb, raw_notification),
           paid_at = CASE WHEN $2 = 'paid' AND paid_at IS NULL THEN NOW() ELSE paid_at END,
           updated_at = NOW()
       WHERE order_id = $1`,
      [
        tx.order_id,
        finalStatus,
        input.transactionId ?? null,
        input.paymentType ?? null,
        input.rawPayload ? JSON.stringify(input.rawPayload) : null,
      ]
    );

    let subscriptionActivated = false;
    let expiresAtIso: string | null = null;

    if (finalStatus === "paid" && !alreadyPaid) {
      const subRes = await client.query<{
        plan: string;
        status: string;
        expires_at: Date | null;
      }>(
        `SELECT plan, status, expires_at
         FROM clerk_subscriptions
         WHERE clerk_user_id = $1
         FOR UPDATE`,
        [tx.clerk_user_id]
      );

      const existing = subRes.rows[0];
      const nextExpiry = computeNextExpiryDate(
        existing?.status === "active" ? existing.expires_at : null,
        tx.duration_days
      );
      expiresAtIso = nextExpiry.toISOString();

      await client.query(
        `INSERT INTO clerk_subscriptions
           (clerk_user_id, plan, status, provider, provider_order_id, expires_at, updated_at)
         VALUES ($1, $2, 'active', 'midtrans', $3, $4, NOW())
         ON CONFLICT (clerk_user_id)
         DO UPDATE SET
           plan = EXCLUDED.plan,
           status = 'active',
           provider = 'midtrans',
           provider_order_id = EXCLUDED.provider_order_id,
           expires_at = EXCLUDED.expires_at,
           updated_at = NOW()`,
        [tx.clerk_user_id, tx.plan_tier, tx.order_id, nextExpiry]
      );

      subscriptionActivated = true;
    } else if (finalStatus === "refunded") {
      await client.query(
        `UPDATE clerk_subscriptions
         SET status = 'refunded', updated_at = NOW()
         WHERE clerk_user_id = $1 AND provider_order_id = $2`,
        [tx.clerk_user_id, tx.order_id]
      );
    }

    await client.query("COMMIT");

    return {
      found: true,
      previousStatus: tx.status,
      newStatus: finalStatus,
      subscriptionActivated,
      planTier: tx.plan_tier,
      expiresAt: expiresAtIso,
    };
  } catch (err) {
    await client.query("ROLLBACK").catch(() => {});
    throw err;
  } finally {
    client.release();
  }
}
