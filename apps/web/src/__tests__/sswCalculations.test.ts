import { expect, it } from "vitest";
import { formulas, solveFormula, type FormulaId } from "@/data/sswCalculations";

const examples: Record<FormulaId, number[]> = {
  npk: [100,11,6,8], bag: [20,2,1.6,1.6], target: [0.3,50], dilution: [25000,25],
  germination: [85], net: [8], milk: [21], gain: [24,0.8], dry: [30,30], wean: [83.33333333],
  eggs: [80,5], feed: [1.5], stock: [40,110], quality: [450,90], labor: [12,40,10],
  delivery: [5,7], ingredients: [10,3000], output: [50,25000], detergent: [1.5,45],
  hotel: [75,10000,7500],
};

function results(id:FormulaId, inputs:string[]) {
  const steps = solveFormula(id,inputs);
  if (typeof steps === "string") throw Error(steps);
  return steps.map(step => step[2]);
}

for (const id of Object.keys(examples) as FormulaId[]) {
  it("matches the lesson example for "+id, () => {
    const numbers = results(id, formulas[id].fields.map(f => String(f.initial)));
    expect(numbers).toHaveLength(examples[id].length);
    examples[id].forEach((expected,i) => expect(numbers[i]).toBeCloseTo(expected,6));
  });
}

it("handles decimal commas, exact loads and no sales", () => {
  expect(results("target",["15,5","12.5"])).toEqual([0.125,124]);
  expect(results("delivery",["48","12"])).toEqual([4,0]);
  expect(results("hotel",["40","0","0"])).toEqual([0,0]);
});

it("rejects inconsistent counts, invalid percentages and missing divisors", () => {
  expect(typeof solveFormula("npk",["2","20","50","40","20"])).toBe("string");
  expect(typeof solveFormula("quality",["10","5","6"])).toBe("string");
  expect(typeof solveFormula("target",["15","0"])).toBe("string");
  expect(typeof solveFormula("dilution",["25",""])).toBe("string");
  expect(typeof solveFormula("delivery",["3.5","10"])).toBe("string");
});
