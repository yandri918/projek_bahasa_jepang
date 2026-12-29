import { readFileSync } from "node:fs";
import { afterEach, expect, it, vi } from "vitest";
import { generateJlptMockExam, validQuestion } from "@/lib/jlptExamGenerator";
import { clearJlptDataCache } from "@/lib/jlptDataLoader";
import { readings } from "@/data/gradedReading";
import { CHOUKAI_QUESTIONS } from "@/data/choukaiData";
import { speechFeedback } from "@/lib/speechPractice";

afterEach(()=>{clearJlptDataCache();vi.unstubAllGlobals();});
it("compares Japanese speech without punctuation or script differences",()=>{
  expect(speechFeedback("パンです。","ぱん です")).toContain("sesuai");
  expect(speechFeedback("あした","あし")).toContain("berbeda");
  expect(speechFeedback("あした","")).toContain("belum");
});
it("checks every listening and reading item",()=>{
  for(const r of readings){
    expect(r.options[r.answer]).toBeTruthy();
    expect(new Set(r.options).size).toBe(4);
    expect(r.reason.trim()).toBeTruthy();
  }
  for(const q of CHOUKAI_QUESTIONS){
    expect(q.options[q.correctIndex]).toBeTruthy();
    expect(new Set(q.options).size,q.id).toBe(4);
    expect(q.scriptLines.length).toBeGreaterThan(0);
    expect(q.explanationId.trim()).toBeTruthy();
  }
});
it.each([5,4,3,2,1] as const)("builds complete N%i packs with no duplicate prompts",async level=>{
  vi.stubGlobal("fetch",async (url:string)=>({ok:true,json:async()=>JSON.parse(readFileSync("public"+url,"utf8"))}));
  expect(readings.filter(r=>r.level===level)).toHaveLength(2);
  expect(CHOUKAI_QUESTIONS.some(q=>q.jlptLevel===level)).toBe(true);
  for(const size of [15,30,50]){
    const list=await generateJlptMockExam(level,size);
    expect(list).toHaveLength(size);
    expect(new Set(list.map(q=>q.section)).size).toBe(4);
    expect(new Set(list.map(q=>q.promptJa)).size).toBe(size);
    expect(list.every(validQuestion)).toBe(true);
    expect(validQuestion({...list[0],options:["a","a","b","c"]})).toBe(false);
  }
},20000);
