"use client";

import { useLearning } from "@/components/LearningProvider";
import { useEffect, useState } from "react";
import { useUser } from "@clerk/nextjs";
import type { ReadingQuestion } from "@/lib/newsLesson";

type Word = {word:string; reading:string; meaning_id:string};
const button = "rounded-xl border border-teal-800/25 bg-white px-3 py-2 font-semibold text-teal-900 hover:bg-teal-50 disabled:opacity-50";

export function NewsPractice({quiz, words, speak}: {
  quiz: ReadingQuestion[]; words: Word[]; speak: (s:string)=>void;
}) {
  const learning = useLearning();
  const [answers, select] = useState<Record<number,number>>({});
  const [done, finish] = useState(false);
  const [card, flip] = useState(-1);
  const [best, setBest] = useState<number|null>(null);
  const [status, setStatus] = useState("");
  const {user} = useUser();
  const key = "news_" + quiz.map(q=>q.question+q.options.join("|")+q.answer).join("|")
    .split("").reduce((h,c)=>Math.imul(h ^ c.charCodeAt(0),16777619)>>>0,2166136261);
  const local = key;
  useEffect(()=>{
    let active = true;
    setBest(null);
    if (!user?.id || !quiz.length) return;
    try {
      const value = learning.getItem(local);
      if (value !== null && Number.isInteger(+value)) setBest(+value);
    } catch { /* mode privat */ }
    void learning.loadCloudProgress<{best:number}>(key).then(data=>{
      if (active && data && Number.isInteger(data.best))
        setBest(prev=>Math.max(prev ?? 0,data.best));
    });
    return ()=>{active=false;};
  },[local,key,user?.id,quiz.length]);

  const score = quiz.filter((q,i)=>answers[i]===q.answer).length;
  async function submit() {
    finish(true);
    if (!user?.id) return;
    const value = Math.max(score,best ?? 0);
    setBest(value);
    let saved = false;
    try { learning.setItem(local,String(value)); saved=true; } catch { /* coba server */ }
    setStatus("Menyimpan hasil…");
    const synced = await learning.saveCloudProgress(key,{best:value,total:quiz.length});
    setStatus(synced ? "Hasil tersimpan di akun." : saved ? "Hasil hanya tersimpan di browser ini." : "Hasil belum tersimpan.");
  }
  return <div className="space-y-3 text-sm text-[#192741]">
    {!!words.length && <details className="rounded-2xl bg-white p-4">
      <summary className="cursor-pointer font-bold">Kartu kosakata · {words.length} kata</summary>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">{words.map((w,i)=>
        <div className="flex gap-1" key={i}>
          <button className={button+" flex-1"} aria-expanded={card===i} onClick={()=>flip(card===i?-1:i)}>
            <span lang="ja">{w.word}</span>
            {card===i ? <span className="block text-xs">{w.reading} · {w.meaning_id}</span> : <small className="block">Lihat arti</small>}
          </button>
          <button className={button} onClick={()=>speak(w.reading)}>Dengar</button>
        </div>)}</div>
    </details>}
    {!quiz.length ? <p>Kuis belum tersedia untuk bacaan ini.</p> :
    <div className="space-y-4 rounded-2xl bg-white p-4">
      <div className="flex flex-wrap justify-between gap-2 font-bold">
        <h3>読解 · Latihan membaca</h3>
        <span aria-live="polite">{done ? "Benar "+score : "Terjawab "+Object.keys(answers).length} / {quiz.length}</span>
      </div>
      {quiz.map((q,i)=><fieldset key={i} disabled={done}>
        <legend lang="ja" className="mb-2 font-semibold">{i+1}. {q.question}</legend>
        <div className="grid gap-2 sm:grid-cols-3">{q.options.map((option,j)=>
          <label key={j} className={"flex items-center gap-2 rounded-xl border p-3 "+(done && q.answer===j ? "bg-green-100 border-green-600" : answers[i]===j ? "bg-orange-50 border-orange-500":"cursor-pointer")}>
            <input type="radio" name={key+"-"+i} checked={answers[i]===j} onChange={()=>select({...answers,[i]:j})}/>
            <span lang="ja">{option}</span>
          </label>)}</div>
        {done && <p className="mt-2 leading-relaxed"><strong>{answers[i]===q.answer?"Benar.":"Jawaban yang tepat adalah "+q.options[q.answer]+"."}</strong> {q.explanation}</p>}
      </fieldset>)}
      {done ? <button className={button} onClick={()=>{select({});finish(false);setStatus("");}}>Ulangi latihan</button> :
        <button className={button} disabled={Object.keys(answers).length!==quiz.length} onClick={submit}>Periksa jawaban</button>}
      {best!==null && <p className="text-xs">Terbaik {best}/{quiz.length} · {status}</p>}
    </div>}
  </div>;
}
