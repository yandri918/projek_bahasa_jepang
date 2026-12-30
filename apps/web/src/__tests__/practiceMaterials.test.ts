import { readFileSync } from "node:fs";
import { it, expect } from "vitest";
import { KANA_DATA } from "@/data/kanaData";
import paths from "@/data/kanaPaths.json";
import { contrasts } from "@/data/grammarContrasts";
import { createNewFsrsCard } from "@/lib/fsrs";
import { reviewQueue, withContext } from "@/lib/vocabPractice";
import type { VocabEntry, GrammarPoint, KanjiEntry } from "@/types/learning";

function load<T>(name:string):T[] {
  return [5,4,3,2,1].flatMap(n=>JSON.parse(readFileSync("public/data/"+name+"-n"+n+".json","utf8")));
}
it("matches each kana to ordered drawing paths",()=>{
  expect(Object.keys(paths)).toHaveLength(142);
  for(const k of KANA_DATA){
    expect(paths[k.hiragana as keyof typeof paths]).toHaveLength(k.strokesHira);
    expect(paths[k.katakana as keyof typeof paths]).toHaveLength(k.strokesKata);
  }
});
it("matches every grammar comparison to both catalog entries",()=>{
  const patterns=new Set(load<GrammarPoint>("bunpou").map(g=>g.pattern));
  for(const [a,b] of contrasts) for(const p of [a,b]) expect(patterns.has(p),p).toBe(true);
});
it("prioritizes overdue reviews and excludes scheduled future cards",()=>{
  const words=load<VocabEntry>("vocab");
  const [fresh,late,early,future]=words;
  const cards=Object.fromEntries([late,early,future].map((v,i)=>[v.external_id,{
    ...createNewFsrsCard(v.external_id),reps:1,due_at:new Date([200,100,400][i]).toISOString(),
  }]));
  expect(reviewQueue(words.slice(0,4),cards,300)).toEqual([early,late,fresh]);
  const added=words.filter(v=>!v.example_ja && withContext(v).example_ja);
  expect(added.length).toBeGreaterThanOrEqual(13);
  for(const v of added) expect(withContext(v).example_id).toBeTruthy();
});
it("checks compounds and radical families against the kanji catalog",()=>{
  const index=JSON.parse(readFileSync("public/data/kanji-words.json","utf8"));
  const radicals=new Map(load<KanjiEntry>("kanji").map(k=>[k.character,k.radical]));
  for(const [char,radical] of radicals){
    for(const peer of index[char].peers) expect(radicals.get(peer)).toBe(radical);
    for(const [word] of index[char].words) expect(word).toContain(char);
  }
});
