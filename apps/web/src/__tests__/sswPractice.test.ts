import { it, expect } from "vitest";
import { SSW_SECTORS } from "@/data/sswKaigoData";
import { AGRI_CBT_QUESTIONS } from "@/data/sswAgricultureData";
import { LIVESTOCK_CBT_QUESTIONS } from "@/data/sswLivestockData";
import { questionJaById } from "@/data/sswQuestionJa";
import { practiceFor } from "@/data/sswPractice";

it("connects the new translations to the correct bank",()=>{
  const all = [...AGRI_CBT_QUESTIONS,...LIVESTOCK_CBT_QUESTIONS];
  expect(Object.keys(questionJaById)).toHaveLength(411);
  expect(all.filter(q=>questionJaById[q.id]===q.questionJa)).toHaveLength(411);
  expect(all.every(q=>q.questionJa?.match(/[ぁ-んァ-ン一-龯]/))).toBe(true);
  expect(questionJaById["ag-113"]).toContain("25a");
  expect(questionJaById["lv-150"]).toContain("見回り");
});

it.each(SSW_SECTORS)("checks $id practice",async sector=>{
  expect(sector.status).toBe("active");
  const items=await practiceFor(sector.id);
  console.log(sector.id,items.length,items.filter(i=>i.mode==="Hitungan").length);
  expect(new Set(items.map(i=>i.mode+i.prompt)).size).toBe(items.length);
  for(const q of items) {
    expect(new Set(q.choices).size).toBe(4);
    expect(q.choices).toContain(q.answer);
    expect(q.choices.every(c=>!!c.trim())).toBe(true);
    expect(q.explanation).not.toContain("undefined");
    if(q.mode==="Hitungan"){
      const [a,b]=q.hint.match(/\d+/g)!.map(Number);
      expect(q.hint).not.toMatch(/\b[AB]\b/);
      expect(q.answer).toMatch(/^\d+ /);
      expect([a+b,a*b,a-b,a/b,b-a,b/a]).toContain(parseInt(q.answer));
    }
  }
});
