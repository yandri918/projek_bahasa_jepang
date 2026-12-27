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
    const metaRole =
      typeof user?.publicMetadata?.role === "string"
        ? user.publicMetadata.role.toLowerCase()
        : "";
    isAdmin = metaRole === "admin" || isAdminEmail(email);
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
 * Fails open if DATABASE_URL is not configured in local dev.
 */
export async function consumeAiDailyQuota(): Promise<AiQuotaCheckResult> {
  if (process.env.VITEST || !isPaywallEnabled()) {
    return { allowed: true, used: 0, limit: 500, plan: "free" };
  }

  const pool = getPostgresPool();
  if (!pool) {
    return { allowed: true, used: 0, limit: 40, plan: "free" };
  }

  const { userId } = await auth();
  if (!userId) {
    return { allowed: false, used: 0, limit: 0, plan: "free" };
  }

  const entitlement = await resolveUserEntitlement(userId);
  const limit = getAiDailyLimit(entitlement);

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
    plan: entitlement.plan,
  };
}
