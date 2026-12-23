export function mergeNumericBestScore(
  localVal: number | null,
  cloudVal: number | null
): number | null {
  if (localVal === null && cloudVal === null) return null;
  if (localVal === null) return cloudVal;
  if (cloudVal === null) return localVal;
  return Math.max(localVal, cloudVal);
}

export function mergeScoreMap(
  localMap: Readonly<Record<string, number>>,
  cloudMap: Readonly<Record<string, number>>
): Record<string, number> {
  const merged: Record<string, number> = { ...localMap };
  for (const [key, val] of Object.entries(cloudMap)) {
    if (typeof val !== "number" || !Number.isFinite(val)) continue;
    const prev = merged[key];
    merged[key] = prev !== undefined ? Math.max(prev, val) : val;
  }
  return merged;
}

export function mergeStringSet(
  localIds: readonly string[],
  cloudIds: readonly string[]
): string[] {
  return Array.from(new Set([...localIds, ...cloudIds]));
}

/**
 * Loads a JSON progress snapshot for the signed-in Clerk user from
 * `/api/user/progress` (backed by Supabase `clerk_user_progress`).
 */
export async function loadCloudProgress<T>(refKey: string): Promise<T | null> {
  if (typeof window === "undefined") return null;
  try {
    const res = await fetch(
      `/api/user/progress?key=${encodeURIComponent(refKey)}`,
      { method: "GET", cache: "no-store" }
    );
    if (!res.ok) return null;
    const json = (await res.json()) as { synced?: boolean; payload?: T | null };
    return json.synced && json.payload ? json.payload : null;
  } catch {
    return null;
  }
}

/**
 * Loads all progress snapshots for the signed-in Clerk user in one request.
 */
export async function loadAllCloudProgress(): Promise<{
  configured: boolean;
  synced: boolean;
  items: Record<string, unknown>;
}> {
  if (typeof window === "undefined") {
    return { configured: false, synced: false, items: {} };
  }
  try {
    const res = await fetch("/api/user/progress", {
      method: "GET",
      cache: "no-store",
    });
    if (!res.ok) return { configured: false, synced: false, items: {} };
    const json = (await res.json()) as {
      configured?: boolean;
      synced?: boolean;
      items?: Record<string, unknown>;
    };
    return {
      configured: Boolean(json.configured),
      synced: Boolean(json.synced),
      items: json.items ?? {},
    };
  } catch {
    return { configured: false, synced: false, items: {} };
  }
}

/**
 * Persists a JSON progress snapshot for the signed-in Clerk user via
 * `/api/user/progress` (backed by Supabase `clerk_user_progress`).
 */
export async function saveCloudProgress<T>(refKey: string, payload: T): Promise<boolean> {
  if (typeof window === "undefined") return false;
  try {
    const res = await fetch("/api/user/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: refKey, payload }),
    });
    if (!res.ok) return false;
    const json = (await res.json()) as { synced?: boolean };
    return Boolean(json.synced);
  } catch {
    return false;
  }
}
