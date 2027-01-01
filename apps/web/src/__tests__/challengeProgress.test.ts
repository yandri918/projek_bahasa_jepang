import { expect, it, vi } from "vitest";
import { mergeLearning, syncable } from "../lib/learningMerge";
import { rewardOnce } from "../lib/challengeProgress";

it("mengunci hadiah per soal dan tidak menggandakan XP bab lama", () => {
  const data = new Map<string, string>();
  const store = {
    getItem: (id: string) => data.get(id) ?? null,
    setItem: (id: string, value: string) => { data.set(id, value); },
    addXp: vi.fn(),
  };
  rewardOnce(store, "mastery:f-1-0", 5);
  rewardOnce(store, "mastery:f-1-0", 5);
  rewardOnce(store, "mastery:f-2-0", 5);
  rewardOnce(store, "legacy", 0);
  rewardOnce(store, "legacy", 15);
  expect(store.addXp.mock.calls).toEqual([[5], [5]]);
});

it("menggabungkan jawaban antarperangkat dan hanya menghapus soal yang diulang", () => {
  const key = "ai_sensei_nc_answers_mastery_v1";
  expect(syncable(key)).toBe(true);
  const merged = mergeLearning('{"a":"A"}', { key, id:"1", before:null, after:'{"b":"B"}' });
  expect(JSON.parse(merged!)).toEqual({a:"A",b:"B"});
  const retry = mergeLearning(merged, { key, id:"2", before:'{"b":"B"}', after:"{}" });
  expect(JSON.parse(retry!)).toEqual({a:"A"});
});
