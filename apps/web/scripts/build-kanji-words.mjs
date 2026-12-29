import fs from "node:fs";

const load = name => [5,4,3,2,1].flatMap(n =>
  JSON.parse(fs.readFileSync(`public/data/${name}-n${n}.json`, "utf8")));
const kanji = load("kanji");
const words = load("vocab").filter(v=>v.reading && v.meanings_id[0] && /^[一-龯々]{2,4}$/.test(v.word));
const index = {};
for (const k of kanji) {
  const seen = new Set();
  const matches = words.filter(v=>v.word.includes(k.character) && !seen.has(v.word) && seen.add(v.word));
  const peers = kanji.filter(p=>p.character!==k.character && p.radical===k.radical)
    .sort((a,b)=>Math.abs(a.stroke_count-k.stroke_count)-Math.abs(b.stroke_count-k.stroke_count));
  index[k.character] = {
    words: matches.slice(0,3).map(v=>[v.word,v.reading,v.meanings_id[0]]),
    peers: peers.slice(0,4).map(p=>p.character),
  };
}
fs.writeFileSync("public/data/kanji-words.json",JSON.stringify(index));
console.log(kanji.length,Object.values(index).filter(x=>x.words.length).length);
