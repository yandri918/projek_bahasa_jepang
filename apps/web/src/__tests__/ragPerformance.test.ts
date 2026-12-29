import {it,expect} from "vitest";
import {retrieveCurriculumContext as search} from "@/lib/ragRetriever";

it("preserves ranked curriculum results across repeated searches",()=>{
  const queries=["食べる","日本語 学校","belajar bahasa Jepang","〜ている","kaiwa restoran","水"];
  const run=()=>queries.map(q=>search(q));
  const reference=run();
  expect(reference.every(r=>r.cards.length>0)).toBe(true);
  const times=[];
  for(let i=0;i<9;i++){
    const start=performance.now();
    const results=run();
    times.push((performance.now()-start)/queries.length);
    expect(results).toEqual(reference);
  }
  console.log("Median ms per query",times.sort((a,b)=>a-b)[4]);
});
