"use client";
import { useEffect, useState } from "react";
import type { KanjiEntry } from "@/types/learning";

const pairs = [
  ["日","目","日 memiliki satu garis di tengah, sedangkan 目 memiliki dua."],
  ["木","本","本 memiliki garis pendek di dekat pangkal 木."],
  ["人","入","Pada 人, sapuan ke kiri mulai lebih tinggi. Pada 入, sapuan ke kanan mulai lebih tinggi."],
  ["大","犬","Perhatikan titik kecil di kanan atas 犬."],
  ["土","士","Garis bawah lebih panjang pada 土. Garis atas lebih panjang pada 士."],
  ["未","末","Garis atas lebih pendek pada 未 dan lebih panjang pada 末."],
  ["口","田","Ada tanda silang di dalam 田."],
  ["白","百","百 memiliki satu garis mendatar tambahan di atas 白."],
  ["千","干","Garis pertama 千 miring, sedangkan garis pertama 干 mendatar."],
  ["休","体","Di sebelah kanan 休 ada 木. Di sebelah kanan 体 ada 本."],
  ["待","持","Bagian kiri 待 adalah 彳. Bagian kiri 持 adalah 扌."],
  ["鳥","烏","Perhatikan garis di bagian kepala 鳥 yang tidak ada pada 烏."],
];
type Index = Record<string,{words:string[][];peers:string[]}>;
export function KanjiFocus({kanji:k}:{kanji:KanjiEntry}) {
  const [index,setIndex]=useState<Index>({});
  const [round,setRound]=useState<{options:string[];picked?:string}>();
  useEffect(()=>{
    const controller=new AbortController();
    fetch("/data/kanji-words.json",{signal:controller.signal})
      .then(r=>r.ok?r.json():{}).then(setIndex).catch(()=>{});
    return ()=>controller.abort();
  },[]);
  useEffect(()=>setRound(undefined),[k.character]);
  const entry=index[k.character];
  const pair=pairs.find(([a,b])=>a===k.character||b===k.character);
  const other=pair?.slice(0,2).find(c=>c!==k.character) ?? k.similar_kanji?.[0] ?? entry?.peers[0];
  return <section className="space-y-3 rounded-2xl bg-white p-5 text-sm">
    <h2 className="text-lg font-bold">Kenali bentuk dan kata</h2>
    <p>Radikal <strong className="text-2xl">{k.radical || "—"}</strong>
      {entry?.peers.length ? " · Radikal yang sama juga ada pada "+entry.peers.join("、") : ""}</p>
    <div className="grid gap-2 sm:grid-cols-3">{entry?.words.map(([word,reading,meaning])=>
      <div key={word} className="rounded-xl bg-teal-50 p-3">
        <strong lang="ja" className="text-xl">{word}</strong>
        <p lang="ja">{reading}</p><p>{meaning}</p>
      </div>)}</div>
    {other && (!round ? <button className="font-bold text-teal-800 underline" onClick={()=>
      setRound({options:Math.random()<0.5?[other,k.character]:[k.character,other]})}>Latihan membedakan bentuk</button> :
      <div className="rounded-xl bg-slate-50 p-3">
        <p>Pilih kanji yang baru dipelajari untuk “{k.meanings_id[0]}”.</p>
        {round.options.map(c=><button key={c} className="my-2 mr-2 rounded-xl border bg-white px-5 py-3 text-3xl"
          onClick={()=>setRound({...round,picked:c})}>{c}</button>)}
        {round.picked && <div role="status">
          <strong>{round.picked===k.character?"Benar!":"Coba lagi."}</strong> {pair?.[2] ?? "Perhatikan posisi dan jumlah garis pada "+k.character+" ("+k.stroke_count+" goresan)."}
          <button onClick={()=>setRound(undefined)} className="ml-3 underline">Tutup</button>
        </div>}
      </div>)}
  </section>;
}
