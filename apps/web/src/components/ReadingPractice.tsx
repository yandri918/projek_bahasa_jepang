"use client";
import Link from "next/link";
import { useState } from "react";
import { readings, type Reading } from "@/data/gradedReading";
import { useLearning } from "./LearningProvider";

export function ReadingPractice({level}:{level:Reading["level"]}) {
  const store=useLearning();
  const books=readings.filter(r=>r.level===level);
  const key="ai_sensei_dokkai_n"+level+"_v1";
  const [done,save]=useState<string[]>(()=>{
    try{
      const ids=JSON.parse(store.getItem(key)??"[]");
      return books.filter(b=>Array.isArray(ids)&&ids.includes(b.id)).map(b=>b.id);
    } catch{return [];}
  });
  const [book,choose]=useState(books.find(b=>!done.includes(b.id))??books[0]);
  const [picked,pick]=useState<number>();
  const link="rounded-xl border border-teal-700 px-3 py-2 text-sm font-bold text-teal-900";
  return <div className="mt-4 space-y-3">
    <div className="flex flex-wrap gap-2">
      <Link className={link} href={"/simulasi?tab=choukai&level="+level}>Menyimak & berbicara N{level} →</Link>
      <Link className={link} href={"/simulasi?tab=generator&level="+level}>Simulasi acak N{level} →</Link>
    </div>
    <details className="rounded-2xl bg-teal-50 p-4 text-sm">
      <summary className="cursor-pointer font-bold text-teal-900">Latihan membaca N{level} · {done.length}/{books.length} tuntas</summary>
      <div className="my-3 flex flex-wrap gap-2">
        {books.map(b=><button type="button" key={b.id} onClick={()=>{choose(b);pick(undefined);}}
          aria-pressed={book===b} className={book===b?"rounded-xl bg-teal-800 px-3 py-2 text-white":link}>
          {done.includes(b.id)?"✓ ":""}{b.title}</button>)}
      </div>
      <article key={book.id} className="space-y-3 rounded-xl bg-white p-4">
        <p lang="ja" className="text-lg leading-loose">{book.text}</p>
        <details><summary className="cursor-pointer font-bold text-teal-800">Bantuan kosakata</summary>{book.hint}</details>
        <p lang="ja" className="font-bold">{book.question}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {book.options.map((opt,i)=><button type="button" key={opt} lang="ja" disabled={picked!==undefined}
            className={"rounded-xl border p-3 text-left "+(picked===undefined?"hover:bg-teal-50":i===book.answer?"bg-teal-100":i===picked?"bg-orange-100":"")}
            onClick={()=>{
              pick(i);
              if(i===book.answer&&!done.includes(book.id)){
                const next=[...done,book.id];save(next);store.setItem(key,JSON.stringify(next));
              }
            }}>{opt}</button>)}
        </div>
        {picked!==undefined && <div role="status">
          <strong>{picked===book.answer?"Benar!":"Jawaban yang tepat adalah "+book.options[book.answer]+"."}</strong> {book.reason}
          <button className="ml-2 font-bold text-teal-800 underline" onClick={()=>pick(undefined)}>Ulangi</button>
        </div>}
      </article>
    </details>
  </div>;
}
