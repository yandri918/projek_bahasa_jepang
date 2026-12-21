import type { FsrsCardState, FsrsRating } from "@/types/learning";

/**
 * Pure, immutable FSRS-4.5 inspired spaced-repetition scheduler.
 * Matches the column structure of `public.review_cards` in Supabase.
 */
const INITIAL_STABILITY: Record<FsrsRating, number> = {
  1: 0.4,  // Again (~10 min)
  2: 1.0,  // Hard (1 day)
  3: 2.5,  // Good (2-3 days)
  4: 5.5,  // Easy (5-6 days)
};

export function createNewFsrsCard(externalId: string, now = new Date()): FsrsCardState {
  return {
    external_id: externalId,
    stability: 0,
    difficulty: 5.0,
    elapsed_days: 0,
    scheduled_days: 0,
    reps: 0,
    lapses: 0,
    state: 0,
    due_at: now.toISOString(),
    last_review_at: null,
  };
}

function clamp(val: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, val));
}

export function scheduleFsrsCard(
  card: FsrsCardState,
  rating: FsrsRating,
  now = new Date()
): FsrsCardState {
  const prevReview = card.last_review_at ? new Date(card.last_review_at) : now;
  const elapsedDays = Math.max(
    0,
    Math.round((now.getTime() - prevReview.getTime()) / (1000 * 60 * 60 * 24))
  );

  let nextStability: number;
  let nextDifficulty: number;
  let nextState: 0 | 1 | 2 | 3;
  let nextLapses = card.lapses;
  let scheduledDays: number;
  let nextDueMs: number;

  if (card.state === 0 || card.reps === 0) {
    // First review of a new card
    nextStability = INITIAL_STABILITY[rating];
    nextDifficulty = clamp(5.0 - (rating - 3) * 0.7, 1.0, 10.0);

    if (rating === 1) {
      nextState = 1;
      scheduledDays = 0;
      nextDueMs = now.getTime() + 10 * 60 * 1000; // 10 minutes
    } else {
      nextState = 2;
      scheduledDays = Math.max(1, Math.round(nextStability));
      nextDueMs = now.getTime() + scheduledDays * 24 * 60 * 60 * 1000;
    }
  } else {
    // Subsequent review
    nextDifficulty = clamp(card.difficulty - (rating - 3) * 0.55, 1.0, 10.0);

    if (rating === 1) {
      nextLapses += 1;
      nextState = 3;
      nextStability = Math.max(0.4, card.stability * 0.35);
      scheduledDays = 0;
      nextDueMs = now.getTime() + 10 * 60 * 1000; // 10 minutes
    } else {
      const difficultyFactor = Math.max(1.15, 2.6 - nextDifficulty * 0.14);
      const ratingBonus = rating === 2 ? 0.8 : rating === 3 ? 1.0 : 1.35;
      nextStability = Math.max(1, card.stability * difficultyFactor * ratingBonus);
      nextState = 2;
      scheduledDays = Math.max(1, Math.round(nextStability));
      nextDueMs = now.getTime() + scheduledDays * 24 * 60 * 60 * 1000;
    }
  }

  return {
    ...card,
    stability: Number(nextStability.toFixed(4)),
    difficulty: Number(nextDifficulty.toFixed(4)),
    elapsed_days: elapsedDays,
    scheduled_days: scheduledDays,
    reps: card.reps + 1,
    lapses: nextLapses,
    state: nextState,
    due_at: new Date(nextDueMs).toISOString(),
    last_review_at: now.toISOString(),
  };
}

export function formatIntervalLabel(card: FsrsCardState, rating: FsrsRating): string {
  const preview = scheduleFsrsCard(card, rating);
  if (preview.scheduled_days === 0) return "10 mnt";
  if (preview.scheduled_days === 1) return "1 hari";
  if (preview.scheduled_days < 30) return `${preview.scheduled_days} hari`;
  const months = Math.round(preview.scheduled_days / 30);
  return `${months} bln`;
}

export function isCardDue(card: FsrsCardState, now = new Date()): boolean {
  return new Date(card.due_at).getTime() <= now.getTime();
}
