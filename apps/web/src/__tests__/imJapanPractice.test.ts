import { describe, expect, it } from "vitest";
import { assessFitness, clockTime, exams, grade, mathDuration, mathTarget, prepareQuestions, profiles } from "@/lib/imJapanPractice";
import { BACKUP_STORAGE_KEYS } from "@/lib/progressBackup";
import { isBest, mergeLearning } from "@/lib/learningMerge";

describe("IM Japan selection exercises", () => {
  it.each(["math","japanese"] as const)("validates %s prompts, options and review results", id => {
    const {bank,key} = exams[id];
    expect(bank).toHaveLength(id === "math" ? 50 : 30);
    expect(new Set(bank.map(q=>q.prompt)).size).toBe(bank.length);
    const full = prepareQuestions(bank,false);
    expect(full).toHaveLength(bank.length);
    for (const q of full) {
      expect(q.choices).toHaveLength(4);
      expect(new Set(q.choices).size).toBe(4);
      expect(q.choices).toContain(q.answer);
      expect(q.explanation.length).toBeGreaterThan(15);
    }
    const allCorrect = Object.fromEntries(full.map((q,i) => [i,q.answer]));
    expect(grade(full, allCorrect).correct).toBe(full.length);
    const quick = prepareQuestions(bank,true);
    expect(quick).toHaveLength(10);
    for (const topic of new Set(bank.map(q=>q.topic))) {
      expect(quick.filter(q=>q.topic===topic)).toHaveLength(2);
    }
    expect(BACKUP_STORAGE_KEYS).toContain(key);
    expect(isBest(key)).toBe(true);
    expect(mergeLearning("25",{key,id:"test",before:"12",after:"14"})).toEqual("25");
  });

  it("counts blank and incorrect questions separately with a 35/50 target", () => {
    expect(mathDuration).toBe(1800);
    expect(mathTarget).toBe(35);
    const bank = exams.math.bank;
    const answers = Object.fromEntries(bank.slice(0,35).map((q,i)=>[i,q.answer]));
    answers[35] = "wrong";
    const report = grade(bank,answers);
    expect(report).toEqual({correct:35, wrong:1, empty:14, missed:bank.slice(35)});
    expect(clockTime(mathDuration)).toBe("30:00");
    expect(clockTime(59)).toBe("00:59");
  });
});

describe("IM Japan fitness", () => {
  it("includes exact boundaries and reports deficits in seconds and repetitions", () => {
    expect(assessFitness(profiles[0],["15","00","35","25"])).toEqual({reached:3,pace:"05:00",gaps:[0,0,0]});
    expect(assessFitness(profiles[0],["15","01","34","23"])).toMatchObject({reached:0,gaps:[1,1,2]});
    expect(assessFitness(profiles[0],["14","30","40","0"])).toEqual({reached:2,pace:"04:50",gaps:[0,0,25]});
  });
  it("keeps portal targets separate from the practice distance", () => {
    expect(assessFitness(profiles[1],["12","0","35","25"])).toMatchObject({reached:3,pace:"05:00"});
    expect(assessFitness(profiles[2],["11","0","20","15"])).toMatchObject({reached:3,pace:"07:20"});
  });
  it("rejects missing, zero-duration, negative and fractional inputs", () => {
    for (const fields of [["","0","35","25"],["15","60","35","25"],["0","0","0","0"],["15","0","-1","25"],["15","0","35","1.5"]]) {
      expect(assessFitness(profiles[0],fields)).toBeNull();
    }
  });
});
