import { expect, it } from "vitest";
import { tgPacks } from "@/data/sswTg2";
import cases from "@/data/sswTg2Cases.json";
import { tgLessons, tgReading } from "@/data/sswTg2Lessons";

for (const sector of ["agriculture","livestock"] as const) {
  const packs=tgPacks(sector);
  it(sector+" links every practice pack to its lesson",()=>{
    const lessons=tgLessons(sector);
    expect(lessons).toHaveLength(16);
    expect(lessons.flatMap(l=>l.packs)).toEqual(packs.map((_,i)=>i));
    lessons.forEach((lesson,i)=>{
      expect(lesson.content.every(s=>s.length>10)).toBe(true);
      if(i<12){
        expect(lesson.title).toBe(packs[i].title);
        expect(lesson.rows).toHaveLength(5);
        expect(lesson.source?.url).toBe(packs[i].reference);
      }
    });
  });
  it(sector+" TG2 has 20 bilingual packs and unambiguous option keys",()=>{
    expect(packs).toHaveLength(20);
    const all=packs.flatMap(p=>p.items);
    expect(new Set(all.map(q=>q.id)).size).toBe(500);
    for (const language of [0,1]){
      expect(new Set(all.map(q=>q.prompt[language])).size).toBe(500);
      for(const q of all){
        expect(new Set(q.options.map(o=>o[language])).size).toBe(4);
        expect(q.options.every(o=>!!o[language]?.trim())).toBe(true);
      }
    }
    for(const p of packs) {
      expect(p.items).toHaveLength(25);
      for(const q of p.items) expect(q.explanation).toContain(q.options[q.correct][1]);
    }
  });
  it(sector+" matches every scenario to its bilingual answer",()=>{
    cases[sector].forEach(({rows},n)=>{
      for(const [i,q] of packs[n].items.entries()){
        const [from,to]=[[0,2],[2,4],[4,6],[6,0],[4,2]][Math.floor(i/5)];
        const row=rows.find(r=>q.prompt[0].startsWith("「"+r[from]+"」"))!;
        expect(q.options[q.correct]).toEqual(row.slice(to,to+2));
      }
    });
  });
  it(sector+" report answers match displayed input values",()=>{
    packs.slice(12).forEach(({items},p)=>items.forEach((q,i)=>{
      const [,a,b,c,d]=q.prompt[1].match(/\d+/g)!.map(Number);
      const expected=p<2?[a+b,a+b-c,b-c,a+b-c*2,d-(a+b-c)]
        :p<4?[a-b-c,b/a*100,c/a*100,(a-b-c)/a*100,a-b]
        :p<6?[a*b,c/a/b,c/b,c/a,c+c/a]
        :[Math.floor(a/b),a%b,Math.ceil(a/b),a-2*b,Math.ceil(a/b)*b-a];
      expect(parseFloat(q.options[q.correct][1])).toBeCloseTo(expected[Math.floor(i/5)]);
    }));
  });
}

it("covers all Japanese case fields with hiragana readings",()=>{
  for(const lesson of [...tgLessons("agriculture"),...tgLessons("livestock")]){
    expect(lesson.content[0]).toMatch(/^.+（[ぁ-ん]+）/);
    for(const text of lesson.rows.flat()){
      for(const word of text.match(/[一-龯々]+/g)??[]){
        expect(tgReading(text,word),text).toMatch(/^[ぁ-ん]+$/);
      }
    }
  }
  expect(tgReading("明け方","方")).toBe("がた");
  expect(tgReading("光の方","方")).toBe("ほう");
  expect(tgReading("水位が下がる","下")).toBe("さ");
  expect(tgReading("給餌器の下","下")).toBe("した");
});
