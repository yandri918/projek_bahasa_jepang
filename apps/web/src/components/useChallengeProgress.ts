"use client";

import { useEffect, useState } from "react";
import { useLearning } from "./LearningProvider";
import { read, rewardOnce, type Answers } from "@/lib/challengeProgress";
export { rewardOnce } from "@/lib/challengeProgress";

export function useChallengeProgress(scope: string) {
  const store = useLearning();
  const key = "ai_sensei_nc_answers_" + scope + "_v1";
  const [answers, update] = useState<Answers>({});
  useEffect(() => { update(read(store, key)); }, [store, key]);

  function save(next: Answers) {
    store.setItem(key, JSON.stringify(next));
    update(next);
  }
  function answer(id: string, choice: string, correct: string) {
    const current = read(store, key);
    if (current[id]) return update(current);
    save({ ...current, [id]: choice });
    if (choice === correct) rewardOnce(store, scope + ":" + id, 5);
  }
  function retry(ids: string[]) {
    const next = read(store, key);
    for (const id of ids) if (next[id] === answers[id]) delete next[id];
    save(next);
  }
  function markUnderstanding(id: string, status: "ulang" | "paham") {
    save({ ...read(store, key), [id]: status });
  }
  return { answers, answer, retry, markUnderstanding };
}
