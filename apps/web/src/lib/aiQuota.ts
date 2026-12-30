import { auth, currentUser } from "@clerk/nextjs/server";
import { ensureClerkProgressSchema, getPostgresPool } from "./postgres";
import {
  getAiDailyLimit,
  isPaywallEnabled,
  normalizePlanTier,
  type UserEntitlement,
} from "./entitlements";

export function isAdminEmail(email: string | null | undefined): boolean {
  if (!email) return false;
  const raw = process.env.ADMIN_EMAILS?.trim();
  if (!raw) return false;
  const normalized = email.trim().toLowerCase();
  return raw
    .split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean)
    .includes(normalized);
}

export async function resolveUserEntitlement(
  clerkUserId: string
): Promise<UserEntitlement & { expiresAt: string | null }> {
  let isAdmin = false;
  try {
    const user = await currentUser();
    const email = user?.primaryEmailAddress?.emailAddress;
    const allEmails = user?.emailAddresses?.map((e) => e.emailAddress) ?? [];
    const metaRole =
      typeof user?.publicMetadata?.role === "string"
        ? user.publicMetadata.role.toLowerCase()
        : "";
    isAdmin =
      metaRole === "admin" ||
      isAdminEmail(email) ||
      allEmails.some((e) => isAdminEmail(e));
  } catch {
    isAdmin = false;
  }

  const pool = getPostgresPool();
  if (!pool) {
    return { plan: "free", isActive: false, isAdmin, expiresAt: null };
  }

  await ensureClerkProgressSchema(pool);
  const subRes = await pool.query<{
    plan: string;
    status: string;
    expires_at: Date | null;
  }>(
    `SELECT plan, status, expires_at
     FROM clerk_subscriptions
     WHERE clerk_user_id = $1`,
    [clerkUserId]
  );

  const sub = subRes.rows[0];
  const now = Date.now();
  const expiresMs = sub?.expires_at ? new Date(sub.expires_at).getTime() : 0;
  const isActive = Boolean(
    sub && sub.status === "active" && (!sub.expires_at || expiresMs > now)
  );
  const plan = isActive && sub ? normalizePlanTier(sub.plan) : "free";

  return {
    plan,
    isActive,
    isAdmin,
    expiresAt: sub?.expires_at ? new Date(sub.expires_at).toISOString() : null,
  };
}

export interface AiQuotaCheckResult {
  allowed: boolean;
  used: number;
  limit: number;
  plan: string;
}

/**
 * Checks and atomically increments the user's daily AI quota (Jakarta UTC+7 day boundary).
 * Paid calls require persistent accounting, including during beta.
 */
export async function consumeAiDailyQuota(): Promise<AiQuotaCheckResult> {
  const { userId } = await auth();
  if (!userId) {
    return { allowed: false, used: 0, limit: 0, plan: "free" };
  }

  const pool = getPostgresPool();
  if (!pool) throw Error("AI quota storage unavailable");
  const entitlement = isPaywallEnabled() ? await resolveUserEntitlement(userId) : null;
  const limit = entitlement ? getAiDailyLimit(entitlement) : BETA_AI_LIMIT;

  await ensureClerkProgressSchema(pool);

  // Use Asia/Jakarta (WIB) calendar day so Indonesian learners get a clean midnight reset.
  const todayWib = new Date(Date.now() + 7 * 60 * 60 * 1000).toISOString().slice(0, 10);

  const res = await pool.query<{ used_count: number }>(
    `INSERT INTO clerk_ai_daily_usage (clerk_user_id, usage_date, used_count, updated_at)
     VALUES ($1, $2, 1, NOW())
     ON CONFLICT (clerk_user_id, usage_date)
     DO UPDATE SET
       used_count = CASE
         WHEN clerk_ai_daily_usage.used_count < $3 THEN clerk_ai_daily_usage.used_count + 1
         ELSE clerk_ai_daily_usage.used_count
       END,
       updated_at = NOW()
     RETURNING used_count`,
    [userId, todayWib, limit + 1]
  );

  const used = res.rows[0]?.used_count ?? 1;
  const allowed = used <= limit;
  return {
    allowed,
    used: Math.min(used, limit),
    limit,
    plan: entitlement?.plan ?? "free",
  };
}

export const BETA_AI_LIMIT = 500;

export async function checkAiBudget(): Promise<Response | null> {
  try {
    const quota = await consumeAiDailyQuota();
    if (quota.allowed) return null;
    if (!quota.limit) return Response.json({error:"Silakan masuk kembali."},{status:401});
    return Response.json({
      code:"AI_QUOTA_EXCEEDED",
      error:`Kuota AI harian habis (${quota.limit} permintaan). Coba lagi setelah pukul 00.00 WIB.`
    },{status:429});
  } catch {
    return Response.json({error:"Kuota AI belum dapat diperiksa. Coba lagi nanti."},{status:503});
  }
}
