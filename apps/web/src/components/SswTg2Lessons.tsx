"use client";

import { useLearning } from "@/components/LearningProvider";
import { SswCalculator } from "./SswCalculator";

import { useEffect, useMemo, useState } from "react";
import { tgLessons, tgReading } from "@/data/sswTg2Lessons";
import type { TgSector } from "@/data/sswTg2";
import type { FormulaId } from "@/data/sswCalculations";

// Chapter numbers follow the lesson selector, starting at 1.
const shared: Partial<Record<number, FormulaId[]>> = {
  13: ["stock"], 14: ["quality"], 15: ["labor"], 16: ["delivery"],
};
const calculators: Record<TgSector, Partial<Record<number, FormulaId[]>>> = {
  agriculture: { ...shared, 2: ["germination"], 3: ["bag","npk","target"], 10: ["net"] },
  livestock: { ...shared, 1: ["milk"], 3: ["gain"], 4: ["dry","stock"], 5: ["wean"], 7: ["eggs"], 8: ["feed"] },
};

function Japanese({text}:{text:string}) {
  return <span lang="ja" className="leading-[2.2]">
    {text.split(/([一-龯々]+)/).map((part,i)=>i%2
      ? <ruby key={i}>{part}<rt className="text-[0.6em]">{tgReading(text,part)}</rt></ruby>
      : part)}
  </span>;
}

export function SswTg2Lessons({sector,onPractice,titles}:{
  sector:TgSector;onPractice:(index:number)=>void;titles:string[];
}) {
  const learning = useLearning();
  const lessons=useMemo(()=>tgLessons(sector),[sector]);
  const key="ssw-tg2-lessons-v1-"+sector;
  const [chapter,select]=useState(0);
  const [done,setDone]=useState<number[]>([]);
  const [temporary,setTemporary]=useState(false);
  useEffect(()=>{
    try {
      const saved=JSON.parse(learning.getItem(key)??"{}");
      if(lessons[saved.chapter]) select(saved.chapter);
      if(Array.isArray(saved.done)) setDone(lessons.map((_,i)=>i).filter(i=>saved.done.includes(i)));
    } catch {setTemporary(true);}
  },[key,lessons]);
  function update(next:number,completed:number[]){
    select(next);
    setDone(completed);
    try {learning.setItem(key,JSON.stringify({chapter:next,done:completed}));}
    catch {setTemporary(true);}
  }
  const lesson=lessons[chapter];
  const options=calculators[sector][chapter+1];
  const [term,concept,example]=lesson.content;
  const [word,kana,meaning]=term.split(/[（）]/);
  const finished=done.includes(chapter);
  return <div className="space-y-5 text-sm">
    <div>
      <div className="flex flex-wrap justify-between gap-1">
        <strong>{done.length} dari {lessons.length} bab selesai</strong>
        <span className="text-xs text-stone-600">{temporary?"Progres hanya untuk sesi ini":"Progres belajar TG2"}</span>
      </div>
      <progress max={lessons.length} value={done.length} className="h-2 w-full accent-emerald-700"/>
    </div>
    <label className="block font-semibold">Pilih bab
      <select value={chapter} onChange={e=>update(Number(e.target.value),done)} className="mt-2 w-full rounded-xl border bg-white p-3">
        {["Praktik kerja","Latihan hitungan"].map((label,g)=><optgroup key={label} label={label}>
          {lessons.map((l,i)=>Number(!l.source)===g && <option key={i} value={i}>{done.includes(i)?"✓ ":""}{i+1}. {l.title}</option>)}
        </optgroup>)}
      </select>
    </label>
    <article key={chapter} className="space-y-4 leading-relaxed">
      <div>
        <h3 className="text-lg font-bold">{chapter+1}. {lesson.title}</h3>
        <p className="font-semibold text-[#08665B] mt-2 text-base"><ruby lang="ja">{word}<rt className="text-[0.6em]">{kana}</rt></ruby> {meaning}</p>
      </div>
      <p>{concept}</p>
      <div className="rounded-xl bg-emerald-50 p-4">
        <h4 className="mb-1 font-bold text-[#08665B]">Contoh penerapan</h4>
        <p>{example}</p>
      </div>
      {options && <SswCalculator options={options} />}
      {lesson.source && <>
        <h4 className="font-bold">Apa tindakan Anda?</h4>
        <p>Pilih situasi untuk melihat tindakan, tujuan, dan indikator yang perlu diperiksa.</p>
        <div className="divide-y rounded-xl border px-4">
          {lesson.rows.map(([ja,id,...fields])=><details key={ja} className="py-3">
            <summary className="cursor-pointer font-semibold">{id} <span lang="ja" className="font-normal text-stone-600">· <Japanese text={ja}/></span></summary>
            <dl className="mt-3 grid gap-3 sm:grid-cols-3">
              {["Tindakan","Tujuan","Indikator"].map((name,i)=><div key={name}>
                <dt className="font-semibold text-[#08665B]">{name}</dt>
                <dd>{fields[2*i+1]}<span className="block text-stone-600" lang="ja"><Japanese text={fields[2*i]}/></span></dd>
              </div>)}
            </dl>
          </details>)}
        </div>
        <a href={lesson.source.url} target="_blank" rel="noreferrer" className="block text-[#08665B] underline">Buku ASAT 2 · Bagian terkait mulai hlm. {lesson.source.page} (PDF Jepang) ↗</a>
      </>}
      <div className="flex flex-wrap gap-2">
        {lesson.packs.map(i=><button type="button" key={i} onClick={()=>onPractice(i)} className="rounded-xl bg-[#08665B] px-4 py-3 font-semibold text-white">Latihan {i+1} · {titles[i]} →</button>)}
      </div>
    </article>
    <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
      <label className="cursor-pointer font-semibold"><input type="checkbox" className="accent-emerald-700" checked={finished} onChange={()=>update(chapter,finished?done.filter(i=>i!==chapter):[...done,chapter])}/> Tandai selesai</label>
      <div className="flex gap-4">
        {[-1,1].map(step=><button type="button" key={step} disabled={!lessons[chapter+step]} className="font-semibold text-[#08665B] disabled:opacity-30"
          onClick={e=>{update(chapter+step,done);e.currentTarget.closest("section")?.scrollIntoView();}}>
          {step<0?"← Sebelumnya":"Berikutnya →"}
        </button>)}
      </div>
    </div>
  </div>;
}
