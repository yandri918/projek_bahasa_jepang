import { describe, expect, it } from "vitest";
import {
  createNewFsrsCard,
  formatIntervalLabel,
  isCardDue,
  scheduleFsrsCard,
} from "@/lib/fsrs";

describe("FSRS scheduler", () => {
  const fixedNow = new Date("2026-01-01T00:00:00.000Z");

  it("creates a new card in state 0 due immediately", () => {
    const card = createNewFsrsCard("kanji-n5-1", fixedNow);
    expect(card.external_id).toBe("kanji-n5-1");
    expect(card.state).toBe(0);
    expect(card.reps).toBe(0);
    expect(card.lapses).toBe(0);
    expect(isCardDue(card, fixedNow)).toBe(true);
  });

  it("schedules 'Again' (1) on new card for 10 minutes without mutating original", () => {
    const card = createNewFsrsCard("kanji-n5-1", fixedNow);
    const next = scheduleFsrsCard(card, 1, fixedNow);

    expect(card.reps).toBe(0); // immutability
    expect(next.reps).toBe(1);
    expect(next.state).toBe(1);
    expect(next.scheduled_days).toBe(0);
    expect(new Date(next.due_at).getTime() - fixedNow.getTime()).toBe(10 * 60 * 1000);
  });

  it("schedules 'Good' (3) and 'Easy' (4) with increasing intervals", () => {
    const card = createNewFsrsCard("vocab-n5-1", fixedNow);
    const good = scheduleFsrsCard(card, 3, fixedNow);
    const easy = scheduleFsrsCard(card, 4, fixedNow);

    expect(good.state).toBe(2);
    expect(good.scheduled_days).toBeGreaterThanOrEqual(2);
    expect(easy.scheduled_days).toBeGreaterThan(good.scheduled_days);
    expect(isCardDue(good, fixedNow)).toBe(false);
  });

  it("increments lapses on 'Again' (1) during subsequent review", () => {
    const card = createNewFsrsCard("vocab-n4-1", fixedNow);
    const reviewed = scheduleFsrsCard(card, 3, fixedNow);
    const later = new Date("2026-01-05T00:00:00.000Z");
    const lapsed = scheduleFsrsCard(reviewed, 1, later);

    expect(lapsed.lapses).toBe(1);
    expect(lapsed.state).toBe(3);
    expect(lapsed.elapsed_days).toBe(4);
    expect(lapsed.scheduled_days).toBe(0);
  });

  it("formats human-readable Indonesian interval labels", () => {
    const card = createNewFsrsCard("vocab-n5-2", fixedNow);
    expect(formatIntervalLabel(card, 1)).toBe("10 mnt");
    expect(formatIntervalLabel(card, 2)).toBe("1 hari");
    expect(formatIntervalLabel(card, 3)).toMatch(/hari$/);
  });
});
