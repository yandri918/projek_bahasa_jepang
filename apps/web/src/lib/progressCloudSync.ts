import { getSupabaseClient } from "@/lib/supabase";

const MODULE_MEMORY_TYPE = "module_progress";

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
 * Loads a JSON-serialized progress snapshot from Supabase `user_memories`
 * for the currently signed-in user. Returns null silently when offline/guest.
 */
export async function loadCloudProgress<T>(refKey: string): Promise<T | null> {
  try {
    const sb = getSupabaseClient();
    if (!sb) return null;
    const { data: auth } = await sb.auth.getUser();
    if (!auth.user) return null;

    const { data, error } = await sb
      .from("user_memories")
      .select("summary_id")
      .eq("user_id", auth.user.id)
      .eq("memory_type", MODULE_MEMORY_TYPE)
      .eq("ref_key", refKey)
      .eq("is_active", true)
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle();

    if (error || !data?.summary_id) return null;
    return JSON.parse(data.summary_id) as T;
  } catch {
    return null;
  }
}

/**
 * Persists a JSON-serialized progress snapshot to Supabase `user_memories`
 * for the currently signed-in user. Never throws; returns false when guest/offline.
 */
export async function saveCloudProgress<T>(refKey: string, payload: T): Promise<boolean> {
  try {
    const sb = getSupabaseClient();
    if (!sb) return false;
    const { data: auth } = await sb.auth.getUser();
    if (!auth.user) return false;

    const serialized = JSON.stringify(payload);
    const nowIso = new Date().toISOString();

    const { data: existing } = await sb
      .from("user_memories")
      .select("id")
      .eq("user_id", auth.user.id)
      .eq("memory_type", MODULE_MEMORY_TYPE)
      .eq("ref_key", refKey)
      .limit(1)
      .maybeSingle();

    if (existing?.id) {
      const { error } = await sb
        .from("user_memories")
        .update({
          summary_id: serialized,
          is_active: true,
          updated_at: nowIso,
        })
        .eq("id", existing.id);
      return !error;
    }

    const { error } = await sb.from("user_memories").insert({
      user_id: auth.user.id,
      memory_type: MODULE_MEMORY_TYPE,
      ref_key: refKey,
      summary_id: serialized,
      error_count: 0,
      confidence: 1,
      is_active: true,
    });
    return !error;
  } catch {
    return false;
  }
}
