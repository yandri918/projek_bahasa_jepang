import { it, expect } from "vitest";
import { AGRI_CBT_QUESTIONS } from "@/data/sswAgricultureData";
import { LIVESTOCK_CBT_QUESTIONS } from "@/data/sswLivestockData";
import { FOOD_CBT_QUESTIONS } from "@/data/sswFoodData";
import { RESTAURANT_CBT_QUESTIONS } from "@/data/sswRestaurantData";

const banks = [
  [AGRI_CBT_QUESTIONS, 300],
  [LIVESTOCK_CBT_QUESTIONS, 150],
  [FOOD_CBT_QUESTIONS, 150],
  [RESTAURANT_CBT_QUESTIONS, 150],
] as const;

it("preserves existing TG1 banks and adds 1550 bilingual items with distinct prompts",()=>{
  const fresh = banks.flatMap(([items,offset])=>{
    expect(items.slice(0,offset).every(q=>!q.id.includes("-case-"))).toBe(true);
    return [...items].slice(offset);
  });
  expect(fresh.length).toBe(1550);
  for (const field of ["id","questionJa","questionId"] as const) {
    expect(new Set(fresh.map(q=>q[field])).size).toBe(1550);
  }
  for(const q of fresh){
    const choices=q.options.map(o=>"text" in o ? o.text.split(" · ") : [o.textJa,o.textId]);
    for(const i of [0,1]){
      const options=choices.map(pair=>pair[i]?.trim());
      expect(options.every(Boolean)).toBe(true);
      expect(new Set(options).size).toBe(4);
      expect(q.explanationId).toContain(options[q.options.findIndex(o=>o.key===q.correctKey)]);
    }
    expect(q.explanationId+q.questionId+q.questionJa).not.toContain("undefined");
  }
});
