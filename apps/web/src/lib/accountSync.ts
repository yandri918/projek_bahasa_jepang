import { getSupabaseClient } from "@/lib/supabase";
import type { FsrsCardState } from "@/types/learning";

export interface AccountProfileRow {
  id: string;
  display_name: string;
  role: string;
  timezone: string;
  daily_minutes: number;
  xp_total: number;
  streak_days: number;
  last_active_date: string | null;
  created_at: string;
}

export interface AccountGoalRow {
  id: number;
  goal_type: "general" | "jlpt" | "jft" | "ssw";
  target_level: string;
  target_ssw_field: string | null;
}

export interface AccountMemoryRow {
  id: number;
  memory_type: string;
  ref_key: string;
  summary_id: string;
  error_count: number;
  confidence: number;
}

export interface FullAccountSnapshot {
  profile: AccountProfileRow | null;
  goal: AccountGoalRow | null;
  kanjiAttemptsCount: number;
  kanjiPassedCount: number;
  avgKanjiAccuracy: number;
  fsrsCardsCount: number;
  fsrsDueCount: number;
  memories: AccountMemoryRow[];
}

export async function fetchFullAccountSnapshot(userId: string): Promise<FullAccountSnapshot> {
  const sb = getSupabaseClient();
  if (!sb) {
    return {
      profile: null,
      goal: null,
      kanjiAttemptsCount: 0,
      kanjiPassedCount: 0,
      avgKanjiAccuracy: 0,
      fsrsCardsCount: 0,
      fsrsDueCount: 0,
      memories: [],
    };
  }

  const [profRes, goalRes, kanjiRes, fsrsRes, memRes] = await Promise.all([
    sb
      .from("profiles")
      .select(
        "id, display_name, role, timezone, daily_minutes, xp_total, streak_days, last_active_date, created_at"
      )
      .eq("id", userId)
      .maybeSingle(),
    sb
      .from("user_goals")
      .select("id, goal_type, target_level, target_ssw_field")
      .eq("user_id", userId)
      .eq("is_active", true)
      .order("id", { ascending: false })
      .limit(1)
      .maybeSingle(),
    sb
      .from("kanji_attempts")
      .select("kanji_id, stroke_accuracy, is_passed")
      .eq("user_id", userId),
    sb
      .from("review_cards")
      .select("id, due_at")
      .eq("user_id", userId),
    sb
      .from("user_memories")
      .select("id, memory_type, ref_key, summary_id, error_count, confidence")
      .eq("user_id", userId)
      .eq("is_active", true)
      .order("updated_at", { ascending: false })
      .limit(20),
  ]);

  const kanjiRows = (kanjiRes.data ?? []) as Array<{
    kanji_id: number;
    stroke_accuracy: number;
    is_passed: boolean;
  }>;
  const passedSet = new Set(kanjiRows.filter((k) => k.is_passed).map((k) => k.kanji_id));
  const avgAcc =
    kanjiRows.length > 0
      ? Math.round(
          kanjiRows.reduce((sum, r) => sum + Number(r.stroke_accuracy || 0), 0) / kanjiRows.length
        )
      : 0;

  const nowMs = Date.now();
  const fsrsRows = (fsrsRes.data ?? []) as Array<{ id: number; due_at: string }>;
  const dueCount = fsrsRows.filter((c) => new Date(c.due_at).getTime() <= nowMs).length;

  return {
    profile: (profRes.data as AccountProfileRow | null) ?? null,
    goal: (goalRes.data as AccountGoalRow | null) ?? null,
    kanjiAttemptsCount: kanjiRows.length,
    kanjiPassedCount: passedSet.size,
    avgKanjiAccuracy: avgAcc,
    fsrsCardsCount: fsrsRows.length,
    fsrsDueCount: dueCount,
    memories: (memRes.data as AccountMemoryRow[]) ?? [],
  };
}

/**
 * Syncs local XP & FSRS review states up to Supabase when the user is signed in.
 */
export async function syncLocalProgressToCloud(userId: string): Promise<{
  syncedFsrs: number;
  syncedXp: number;
}> {
  const sb = getSupabaseClient();
  if (!sb || typeof window === "undefined") {
    return { syncedFsrs: 0, syncedXp: 0 };
  }

  let syncedFsrs = 0;
  let syncedXp = 0;

  // 1. Sync Unit 04 XP if local XP > cloud XP
  try {
    const uRaw = window.localStorage.getItem("ai_sensei_u04_last");
    if (uRaw) {
      const parsed = JSON.parse(uRaw) as { xp?: number };
      const localXp = Number(parsed.xp || 0);
      if (localXp > 0) {
        const { data: prof } = await sb
          .from("profiles")
          .select("xp_total, streak_days")
          .eq("id", userId)
          .maybeSingle();

        const currentXp = Number(prof?.xp_total || 0);
        if (localXp > currentXp) {
          const today = new Date().toISOString().slice(0, 10);
          await sb
            .from("profiles")
            .update({
              xp_total: localXp,
              streak_days: Math.max(1, Number(prof?.streak_days || 0)),
              last_active_date: today,
              updated_at: new Date().toISOString(),
            })
            .eq("id", userId);
          syncedXp = localXp;
        }
      }
    }
  } catch {
    // ignore local parse issues
  }

  // 2. Sync FSRS vocab cards to public.review_cards
  try {
    const fRaw = window.localStorage.getItem("ai_sensei_fsrs_vocab_v1");
    if (fRaw) {
      const cardMap = JSON.parse(fRaw) as Record<string, FsrsCardState>;
      const extIds = Object.keys(cardMap);
      if (extIds.length > 0) {
        const { data: vocabRows } = await sb
          .from("vocab")
          .select("id, external_id")
          .in("external_id", extIds);

        if (vocabRows && vocabRows.length > 0) {
          const upsertRows = vocabRows
            .map((v) => {
              const c = cardMap[v.external_id];
              if (!c) return null;
              return {
                user_id: userId,
                card_type: "vocab",
                ref_id: v.id,
                stability: c.stability,
                difficulty: c.difficulty,
                elapsed_days: c.elapsed_days,
                scheduled_days: c.scheduled_days,
                reps: c.reps,
                lapses: c.lapses,
                state: c.state,
                due_at: c.due_at,
                last_review_at: c.last_review_at,
              };
            })
            .filter((row): row is NonNullable<typeof row> => row !== null);

          if (upsertRows.length > 0) {
            const { error } = await sb
              .from("review_cards")
              .upsert(upsertRows, { onConflict: "user_id,card_type,ref_id" });
            if (!error) syncedFsrs = upsertRows.length;
          }
        }
      }
    }
  } catch {
    // ignore
  }

  return { syncedFsrs, syncedXp };
}

export async function recordKanjiAttemptCloud(params: {
  character: string;
  practiceMode: "tracing" | "guided" | "recall";
  strokeCountDrawn: number;
  strokeAccuracy: number;
  isPassed: boolean;
}) {
  const sb = getSupabaseClient();
  if (!sb) return;
  const { data: auth } = await sb.auth.getUser();
  if (!auth.user) return;

  const { data: kanjiRow } = await sb
    .from("kanji")
    .select("id")
    .eq("character", params.character)
    .maybeSingle();

  if (!kanjiRow) return;

  await sb.from("kanji_attempts").insert({
    user_id: auth.user.id,
    kanji_id: kanjiRow.id,
    client_event_id: crypto.randomUUID(),
    practice_mode: params.practiceMode,
    stroke_count_drawn: params.strokeCountDrawn,
    stroke_accuracy: params.strokeAccuracy,
    is_passed: params.isPassed,
  });
}

export async function recordFsrsCardCloud(externalId: string, card: FsrsCardState) {
  const sb = getSupabaseClient();
  if (!sb) return;
  const { data: auth } = await sb.auth.getUser();
  if (!auth.user) return;

  const { data: vocabRow } = await sb
    .from("vocab")
    .select("id")
    .eq("external_id", externalId)
    .maybeSingle();

  if (!vocabRow) return;

  await sb.from("review_cards").upsert(
    {
      user_id: auth.user.id,
      card_type: "vocab",
      ref_id: vocabRow.id,
      stability: card.stability,
      difficulty: card.difficulty,
      elapsed_days: card.elapsed_days,
      scheduled_days: card.scheduled_days,
      reps: card.reps,
      lapses: card.lapses,
      state: card.state,
      due_at: card.due_at,
      last_review_at: card.last_review_at,
    },
    { onConflict: "user_id,card_type,ref_id" }
  );
}

export async function addUserXpCloud(xpDelta: number) {
  const sb = getSupabaseClient();
  if (!sb || xpDelta <= 0) return;
  const { data: auth } = await sb.auth.getUser();
  if (!auth.user) return;

  const { data: prof } = await sb
    .from("profiles")
    .select("xp_total, streak_days, last_active_date")
    .eq("id", auth.user.id)
    .maybeSingle();

  const today = new Date().toISOString().slice(0, 10);
  const nextStreak =
    prof?.last_active_date === today
      ? Math.max(1, Number(prof?.streak_days || 1))
      : Number(prof?.streak_days || 0) + 1;

  await sb
    .from("profiles")
    .update({
      xp_total: Number(prof?.xp_total || 0) + xpDelta,
      streak_days: nextStreak,
      last_active_date: today,
      updated_at: new Date().toISOString(),
    })
    .eq("id", auth.user.id);
}
