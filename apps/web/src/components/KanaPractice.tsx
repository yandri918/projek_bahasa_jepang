"use client";
import { useState } from "react";
import type { KanaItem, KanaScript } from "@/data/kanaData";
import paths from "@/data/kanaPaths.json";
import { useLearning } from "./LearningProvider";

const button = "rounded-xl bg-teal-800 px-4 py-2 text-sm font-bold text-white disabled:opacity-40";

export function KanaGuide({glyph}:{glyph:string}) {
  const [step,setStep]=useState(0);
  const strokes=paths[glyph as keyof typeof paths];
  if (!strokes) return null;
  return <div className="mb-4 rounded-2xl bg-teal-50 p-3">
    <div className="flex flex-wrap items-center gap-3">
      <svg className="w-28 rounded-xl bg-white" viewBox="0 0 109 109" aria-label={glyph+" goresan "+(step+1)} role="img">
        <path d="M0 54.5H109 M54.5 0V109" stroke="#cbd5e1" strokeDasharray="3 3"/>
        {strokes.map((d,i)=><path key={i} d={d} fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
          stroke={i===step?"#c2410c":i<step?"#115e59":"#e2e8f0"} pathLength={1} strokeDasharray="1">
          {i===step && <animate key={step} attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;0.7;1" dur="2s" repeatCount="indefinite"/>}
        </path>)}
      </svg>
      <div className="flex-1 text-sm">
        <strong>{glyph} · Goresan {step+1} dari {strokes.length}</strong>
        <p className="my-2">Ikuti garis jingga, lalu tirukan di kanvas.</p>
        <div className="flex flex-wrap gap-1">{strokes.map((_,i)=>
          <button type="button" key={i} aria-pressed={i===step} onClick={()=>setStep(i)}
            className={i===step?button:"rounded-xl bg-white px-4 py-2"}>{i+1}</button>)}</div>
      </div>
    </div>
    <p className="mt-2 text-xs text-slate-600">Adaptasi jalur <a className="underline" href="https://kanjivg.tagaini.net/">KanjiVG</a> © 2009–2011 Ulrich Apel · <a className="underline" href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a></p>
  </div>;
}

export function KanaReading({script,items}:{script:KanaScript;items:KanaItem[]}) {
  const store=useLearning();
  const key="ai_sensei_kana_reading_"+script+"_"+items[0].group;
  const [last,setLast]=useState(()=>{
    try {return String(JSON.parse(store.getItem(key)??"null")?.result??"");} catch{return "";}
  });
  const [deck,setDeck]=useState<KanaItem[]>([]);
  const [missed,setMissed]=useState<KanaItem[]>([]);
  const [index,setIndex]=useState(0);
  const [answer,setAnswer]=useState("");
  const [checked,check]=useState(false);
  const item=deck[index];
  const correct=item && item.romaji.match(/[a-z]+/g)?.includes(answer.trim().toLowerCase());
  function start(list:KanaItem[]){
    const copy=[...list];
    for(let i=copy.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [copy[i],copy[j]]=[copy[j],copy[i]];
    }
    setDeck(copy);setIndex(0);setMissed([]);setAnswer("");check(false);
  }
  return <section className="rounded-2xl bg-white p-4 text-sm">
    <h3 className="font-bold">Tes membaca {script} · {items.length} huruf</h3>
    {!item ? <div className="mt-2 flex flex-wrap items-center gap-3">
      {last && <p>Hasil terakhir {last}</p>}
      <button className={button} onClick={()=>start(items)}>Mulai tes acak</button>
      {!!missed.length && <button className="font-bold text-teal-800" onClick={()=>start(missed)}>Ulangi {missed.length} huruf yang keliru</button>}
    </div> : <form className="mt-3 flex flex-wrap items-center gap-3" onSubmit={e=>{
      e.preventDefault();
      if (!checked) {
        if(!answer.trim()) return;
        if(!correct)setMissed([...missed,item]);
        check(true);
      } else {
        if(index+1===deck.length){
          const result=(deck.length-missed.length)+"/"+deck.length+(missed.length?" · perlu diulang":" · semua benar");
          setLast(result);
          store.setItem(key,JSON.stringify({result,missed:missed.map(m=>m.id)}));
        }
        setIndex(index+1);setAnswer("");check(false);
      }
    }}>
      <span>{index+1}/{deck.length}</span><strong className="text-5xl">{item[script]}</strong>
      <input aria-label="Cara baca dalam romaji" placeholder="Ketik romaji" autoComplete="off" readOnly={checked}
        className="w-36 rounded-xl border p-2" value={answer} onChange={e=>setAnswer(e.target.value)}/>
      <button className={button}>{checked?index+1===deck.length?"Lihat hasil":"Berikutnya":"Periksa"}</button>
      {checked && <p role="status">{correct?"Benar!":"Bacaan yang diharapkan "+item.romaji} · {script==="hiragana"?item.exampleHira.ja:item.exampleKata.ja}</p>}
    </form>}
  </section>;
}
