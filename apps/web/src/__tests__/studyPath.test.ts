import { describe, expect, it } from "vitest";
import { defaults, goals, PATH_KEY, readPath, schedule, target } from "@/lib/studyPath";
import { mergeLearning, syncable } from "@/lib/learningMerge";

const plan = { ...defaults, date:"2026-12-29", states:{} };

describe("Kurikulum pribadi", () => {
  it("starts with kana and budgets 150 hours for beginners", () => {
    const result = schedule(plan);
    expect(result.weeks).toBe(40);
    expect(result.total).toBe(150);
    expect(result.cards[0].id).toBe("kana");
    expect(result.cards.at(-1)?.until).toBe(40);
    expect(schedule({...plan,weeks:10}).required).toBe(180);
  });
  it.each(goals)("covers the requested levels for %s", goal => {
    const {cards} = schedule({...plan,goal,weeks:12});
    expect(new Set(cards.map(c=>c.id)).size).toBe(cards.length);
    for (let n=5;n>=target(goal);n--) {
      expect(cards.some(c=>c.unit && c.level==="N"+n && c.href.includes("unit="+c.unit))).toBe(true);
    }
    expect(cards.every(c=>c.from>=1 && c.until>=c.from && c.until<=12)).toBe(true);
    expect(cards.at(-1)?.href).toBe(goal==="JFT-A2"?"/jft-basic":"/simulasi?tab=n"+target(goal)+"_tryout");
  });
  it("skips earlier levels and rejects invalid saved settings",()=>{
    expect(schedule({...plan,start:3,goal:"N2"}).cards[0].level).toBe("N3");
    expect(readPath(JSON.stringify({...plan,start:3}))).toBeNull();
    expect(readPath(JSON.stringify(plan))).toEqual(plan);
  });
  it("preserves independent moves on different devices",()=>{
    expect(syncable(PATH_KEY)).toBe(true);
    const merged=mergeLearning(JSON.stringify({...plan,states:{kana:2}}),{
      key:PATH_KEY,id:"1",before:JSON.stringify(plan),
      after:JSON.stringify({...plan,states:{"review-N5":1}}),
    });
    expect(readPath(merged)?.states).toEqual({kana:2,"review-N5":1});
  });
});
