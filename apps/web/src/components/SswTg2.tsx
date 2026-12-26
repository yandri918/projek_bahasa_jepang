"use client";

import { useMemo, useState } from "react";
import { manualUrl, tgPacks, type TgSector } from "@/data/sswTg2";
import { SswTg2Lessons } from "./SswTg2Lessons";

const btn="rounded-xl border border-[#08665B]/30 px-4 py-2 text-sm font-semibold disabled:opacity-50";
const primary="rounded-xl bg-[#08665B] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50";

export function SswTg2({sector}:{sector:TgSector}) {
  const packs=useMemo(()=>tgPacks(sector),[sector]);
  const [pack,setPack]=useState(0);
  const [material,setMaterial]=useState(true);
  const [translated,setTranslated]=useState(true);
  const [answers,answer]=useState<Record<string,number>>({});
  const [round,setRound]=useState<number[]>([]);
  const [index,go]=useState(0);
  const current=packs[pack];
  const items=round.map(i=>current.items[i]);
  const question=items[index];
  const chosen=question && answers[question.id];
  const mistakes=round.filter(i=>{
    const q=current.items[i];
    return answers[q.id]!==undefined && answers[q.id]!==q.correct;
  });
  const score=items.filter(q=>answers[q.id]===q.correct).length;
  function start(ids:number[]){
    setRound(ids);
    answer({});
    go(0);
  }
  return <section id="tg2-content" className="scroll-mt-20 space-y-4 rounded-3xl border border-stone-200 bg-white p-5 text-[#192741]">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-lg font-bold">TG2 · {sector==="agriculture"?"耕種農業 · Pertanian":"畜産農業 · Peternakan"}</h2>
      <span className="text-sm font-semibold text-[#08665B]">20 paket · 500 soal</span>
    </div>
    {!round.length && <div className="grid grid-cols-2 gap-2 rounded-xl bg-stone-100 p-1">
      {["Materi pembelajaran","Latihan soal"].map((name,i)=><button key={name} type="button" aria-pressed={material===(i===0)}
        className={material===(i===0)?primary:"rounded-xl p-2 text-sm font-semibold"}
        onClick={()=>setMaterial(i===0)}>{name}</button>)}
    </div>}
    {!round.length &&
      <div className="flex flex-wrap gap-4 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-[#08665B] underline">
        <a target="_blank" rel="noreferrer" href={manualUrl(sector==="agriculture"?"CF":"LF")}>Buku ASAT 2 (PDF Jepang) ↗</a>
        <a target="_blank" rel="noreferrer" href={manualUrl("CMN")}>Manajemen keselamatan (PDF) ↗</a>
        <a target="_blank" rel="noreferrer" href="https://navi.jpagriculture-el.jp/">E-learning TG2 ↗</a>
      </div>
    }
    {material ? <SswTg2Lessons sector={sector} titles={packs.map(p=>p.title)} onPractice={i=>{
      setPack(i); setMaterial(false);
      start(packs[i].items.map((_,n)=>n));
      document.getElementById("tg2-content")?.scrollIntoView();
    }}/> : !round.length ? <>
      <p className="text-sm">Latihan mandiri. Paket 1–12 memuat 60 skenario kerja, masing-masing diuji dari lima sudut. Paket 13–20 menggunakan 40 laporan simulasi dengan lima hitungan per laporan.</p>
      <label className="block text-sm font-bold">Pilih paket
        <select className="mt-2 block w-full rounded-xl border bg-white p-3" value={pack} onChange={e=>setPack(Number(e.target.value))}>
          {packs.map((p,i)=><option key={p.title} value={i}>{i+1}. {p.title}</option>)}
        </select>
      </label>
      <button className={primary} onClick={()=>start(current.items.map((_,i)=>i))}>Mulai 25 soal</button>
    </> : <>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <strong>{pack+1}. {current.title}</strong>
        <button className="underline" onClick={()=>{if(!question || !index && chosen===undefined || window.confirm("Keluar dan hapus jawaban sesi ini?")) start([])}}>Kembali ke paket</button>
      </div>
      {question ? <>
        <div className="flex flex-wrap justify-between gap-2 text-sm">
          <span>Soal {index+1} / {items.length} · {score} benar</span>
          <label><input type="checkbox" checked={translated} onChange={e=>setTranslated(e.target.checked)}/> Terjemahan Indonesia</label>
        </div>
        <progress className="w-full accent-emerald-700" max={items.length} value={index+Number(chosen!==undefined)}/>
        <div aria-live="polite"><p lang="ja" className="text-lg font-bold">{question.prompt[0]}</p>
          {translated && <p className="mt-2 text-sm">{question.prompt[1]}</p>}</div>
        <div className="grid gap-2 sm:grid-cols-2">
          {question.options.map(([jp,id],i)=><button key={question.id+i} disabled={chosen!==undefined}
            className={btn+" text-left disabled:opacity-100 "+(chosen===undefined?"hover:bg-stone-50":i===question.correct?"bg-emerald-100":chosen===i?"bg-red-100":"")}
            onClick={()=>answer({...answers,[question.id]:i})}>
            <span lang="ja">{"ABCD"[i]}. {jp}</span>{translated && <span className="block font-normal">{id}</span>}
          </button>)}
        </div>
        {chosen!==undefined && <div className="space-y-3 rounded-xl bg-stone-50 p-4 text-sm" aria-live="polite">
          <strong>{chosen===question.correct?"Benar":"Belum tepat"} · Kunci {"ABCD"[question.correct]}</strong>
          <p>{question.explanation}</p>
          {current.reference && <a className="block underline" href={current.reference} target="_blank" rel="noreferrer">Buka buku acuan ↗</a>}
          <button className={primary} onClick={()=>go(index+1)}>{index+1===items.length?"Lihat hasil":"Berikutnya"}</button>
        </div>}
      </> : <>
        <h3 className="text-xl font-bold">Skor {Math.round(100*score/items.length)}% · {score} dari {items.length} benar</h3>
        <div className="flex flex-wrap gap-3">
          {mistakes.length>0 && <button className={primary} onClick={()=>start(mistakes)}>Ulangi {mistakes.length} soal salah</button>}
          <button className={btn} onClick={()=>start(current.items.map((_,i)=>i))}>Ulangi satu paket</button>
        </div>
        {mistakes.map(i=><details key={i}><summary className="cursor-pointer text-sm">{current.items[i].prompt[1]}</summary>
          <p className="mt-2 text-sm">{current.items[i].explanation}</p></details>)}
      </>}
    </>}
  </section>;
}
