import type { LearningStore } from "@/lib/learningStore";

type Store = Pick<LearningStore, "getItem" | "setItem" | "addXp">;
export type Answers = Record<string, string>;
const rewards = "ai_sensei_nc_rewards_v1";

export function read(store: Store, key: string): Answers {
  try {
    const value = JSON.parse(store.getItem(key) ?? "{}");
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return Object.fromEntries(Object.entries(value).filter((entry): entry is [string,string] =>
        typeof entry[1] === "string"));
    }
  } catch { /* Ignore invalid legacy data. */ }
  return {};
}

export function rewardOnce(store: Store, id: string, xp: number) {
  const claimed = read(store, rewards);
  if (claimed[id]) return;
  store.setItem(rewards, JSON.stringify({ ...claimed, [id]: "yes" }));
  if (xp > 0) store.addXp(xp);
}
