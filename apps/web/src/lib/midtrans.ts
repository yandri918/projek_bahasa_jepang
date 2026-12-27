import crypto from "node:crypto";
import {
  BILLING_PLANS,
  getBillingPlanById,
  getPlanTierLabel,
  type BillingPlan,
  type PlanTier,
} from "./billingPlans";

export { BILLING_PLANS, getBillingPlanById, getPlanTierLabel, type BillingPlan, type PlanTier };

export function getMidtransConfig() {
  const serverKey = process.env.MIDTRANS_SERVER_KEY?.trim() ?? "";
  const clientKey = process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY?.trim() ?? "";
  const explicitProd = process.env.MIDTRANS_IS_PRODUCTION?.trim().toLowerCase();
  const isProduction =
    explicitProd === "true"
      ? true
      : explicitProd === "false"
        ? false
        : serverKey.startsWith("Mid-server-") && !serverKey.startsWith("SB-");

  return {
    serverKey,
    clientKey,
    isProduction,
    configured: Boolean(serverKey && clientKey),
    snapApiUrl: isProduction
      ? "https://app.midtrans.com/snap/v1/transactions"
      : "https://app.sandbox.midtrans.com/snap/v1/transactions",
    coreApiBaseUrl: isProduction
      ? "https://api.midtrans.com"
      : "https://api.sandbox.midtrans.com",
    snapScriptUrl: isProduction
      ? "https://app.midtrans.com/snap/snap.js"
      : "https://app.sandbox.midtrans.com/snap/snap.js",
  };
}

export function generateMidtransOrderId(planId: string): string {
  const code = planId.replace(/[^a-z0-9]/gi, "").slice(0, 12).toUpperCase();
  const ts = Date.now().toString(36).toUpperCase();
  const rand = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `AIS-${code}-${ts}-${rand}`;
}

export function computeMidtransSignature(params: {
  orderId: string;
  statusCode: string;
  grossAmount: string;
  serverKey: string;
}): string {
  return crypto
    .createHash("sha512")
    .update(`${params.orderId}${params.statusCode}${params.grossAmount}${params.serverKey}`)
    .digest("hex");
}

export function verifyMidtransSignature(params: {
  orderId: string;
  statusCode: string;
  grossAmount: string;
  signatureKey: string;
  serverKey: string;
}): boolean {
  if (
    !params.orderId ||
    !params.statusCode ||
    !params.grossAmount ||
    !params.signatureKey ||
    !params.serverKey
  ) {
    return false;
  }

  const expected = computeMidtransSignature(params);
  const expectedBuf = Buffer.from(expected, "utf8");
  const actualBuf = Buffer.from(params.signatureKey.trim().toLowerCase(), "utf8");

  if (expectedBuf.length !== actualBuf.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export type NormalizedPaymentStatus =
  | "paid"
  | "pending"
  | "expired"
  | "failed"
  | "refunded";

export function mapMidtransTransactionStatus(
  transactionStatus: string,
  fraudStatus?: string | null
): NormalizedPaymentStatus {
  const status = (transactionStatus || "").trim().toLowerCase();
  const fraud = (fraudStatus || "").trim().toLowerCase();

  if (status === "settlement") {
    return "paid";
  }
  if (status === "capture") {
    if (!fraud || fraud === "accept") return "paid";
    if (fraud === "challenge") return "pending";
    return "failed";
  }
  if (status === "pending") {
    return "pending";
  }
  if (status === "expire") {
    return "expired";
  }
  if (status === "refund" || status === "partial_refund" || status === "chargeback") {
    return "refunded";
  }
  return "failed";
}

export function computeNextExpiryDate(
  currentExpiresAt: Date | string | null | undefined,
  durationDays: number,
  now: Date = new Date()
): Date {
  const baseMs = (() => {
    if (!currentExpiresAt) return now.getTime();
    const parsed =
      currentExpiresAt instanceof Date ? currentExpiresAt : new Date(currentExpiresAt);
    if (Number.isNaN(parsed.getTime())) return now.getTime();
    return Math.max(parsed.getTime(), now.getTime());
  })();

  return new Date(baseMs + durationDays * 24 * 60 * 60 * 1000);
}

export interface SnapCreateResponse {
  token: string;
  redirect_url: string;
}

export async function createMidtransSnapTransaction(params: {
  orderId: string;
  plan: BillingPlan;
  customer: {
    firstName: string;
    email: string;
  };
  appOrigin?: string;
}): Promise<SnapCreateResponse> {
  const cfg = getMidtransConfig();
  if (!cfg.serverKey) {
    throw new Error("MIDTRANS_SERVER_KEY belum dikonfigurasi di server.");
  }

  const authHeader = Buffer.from(`${cfg.serverKey}:`).toString("base64");
  const body: Record<string, unknown> = {
    transaction_details: {
      order_id: params.orderId,
      gross_amount: params.plan.amountIdr,
    },
    item_details: [
      {
        id: params.plan.id,
        price: params.plan.amountIdr,
        quantity: 1,
        name: params.plan.name.slice(0, 50),
      },
    ],
    customer_details: {
      first_name: params.customer.firstName.slice(0, 50) || "Pelajar AI Sensei",
      email: params.customer.email || undefined,
    },
    credit_card: {
      secure: true,
    },
  };

  if (params.appOrigin) {
    body.callbacks = {
      finish: `${params.appOrigin}/akun?payment=finish&order_id=${encodeURIComponent(params.orderId)}`,
    };
  }

  const res = await fetch(cfg.snapApiUrl, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      Authorization: `Basic ${authHeader}`,
    },
    body: JSON.stringify(body),
    cache: "no-store",
  });

  const data = (await res.json().catch(() => ({}))) as {
    token?: string;
    redirect_url?: string;
    error_messages?: string[];
  };

  if (!res.ok || !data.token) {
    const msg = data.error_messages?.join("; ") || `Midtrans Snap gagal (HTTP ${res.status})`;
    throw new Error(msg);
  }

  return {
    token: data.token,
    redirect_url: data.redirect_url || "",
  };
}

export interface MidtransStatusResponse {
  order_id?: string;
  status_code?: string;
  gross_amount?: string;
  transaction_id?: string;
  transaction_status?: string;
  fraud_status?: string;
  payment_type?: string;
  status_message?: string;
}

export async function fetchMidtransTransactionStatus(
  orderId: string
): Promise<MidtransStatusResponse> {
  const cfg = getMidtransConfig();
  if (!cfg.serverKey) {
    throw new Error("MIDTRANS_SERVER_KEY belum dikonfigurasi di server.");
  }

  const authHeader = Buffer.from(`${cfg.serverKey}:`).toString("base64");
  const res = await fetch(
    `${cfg.coreApiBaseUrl}/v2/${encodeURIComponent(orderId)}/status`,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Basic ${authHeader}`,
      },
      cache: "no-store",
    }
  );

  const data = (await res.json().catch(() => ({}))) as MidtransStatusResponse;
  if (!res.ok) {
    throw new Error(data.status_message || `Gagal mengecek status Midtrans (HTTP ${res.status})`);
  }
  return data;
}
