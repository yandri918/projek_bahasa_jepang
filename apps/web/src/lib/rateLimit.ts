interface BucketEntry {
  timestamps: number[];
}

const buckets = new Map<string, BucketEntry>();
let lastCleanupAt = Date.now();
const CLEANUP_INTERVAL_MS = 5 * 60 * 1000;

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const realIp = req.headers.get("x-real-ip")?.trim();
  return realIp || "anonymous";
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSec: number;
}

/**
 * Lightweight sliding-window rate limiter per (routeKey, clientIp).
 * Protects Gemini API quotas and external scraping endpoints against abuse/bursts.
 */
export function checkRateLimit(
  routeKey: string,
  req: Request,
  maxRequests: number,
  windowMs: number
): RateLimitResult {
  const now = Date.now();
  const ip = getClientIp(req);
  const key = `${routeKey}:${ip}`;

  if (now - lastCleanupAt > CLEANUP_INTERVAL_MS) {
    for (const [k, v] of buckets.entries()) {
      const fresh = v.timestamps.filter((t) => now - t < windowMs);
      if (fresh.length === 0) {
        buckets.delete(k);
      } else {
        buckets.set(k, { timestamps: fresh });
      }
    }
    lastCleanupAt = now;
  }

  const entry = buckets.get(key);
  const recent = entry ? entry.timestamps.filter((t) => now - t < windowMs) : [];

  if (recent.length >= maxRequests) {
    const oldest = recent[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    buckets.set(key, { timestamps: recent });
    return { allowed: false, remaining: 0, retryAfterSec };
  }

  const nextTimestamps = [...recent, now];
  buckets.set(key, { timestamps: nextTimestamps });
  return {
    allowed: true,
    remaining: Math.max(0, maxRequests - nextTimestamps.length),
    retryAfterSec: 0,
  };
}
