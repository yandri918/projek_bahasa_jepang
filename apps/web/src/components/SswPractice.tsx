"use client";

import { useEffect, useState } from "react";
import { practiceFor, references, shuffled, type PracticeItem } from "@/data/sswPractice";
import type { SswSectorId } from "@/data/sswKaigoData";

const button = "rounded-xl border border-[#08665B]/30 px-4 py-2 text-sm font-bold hover:bg-[#08665B]/10";
export function SswPractice({sector}:{sector:SswSectorId}) {
  const [items,setItems] = useState<PracticeItem[]>();
  const [failed,setFailed] = useState(false);
  useEffect(()=>{
    if (failed) return;
    let active=true;
    practiceFor(sector).then(data=>{ if(active) setItems(data); })
      .catch(()=>{ if(active) setFailed(true); });
    return ()=>{ active=false; };
  },[sector,failed]);
  const [round,setRound] = useState<PracticeItem[]>([]);
  const [answers,setAnswers] = useState<string[]>([]);
  const [index,setIndex] = useState(0);
  if(failed) return <button className={button} onClick={()=>setFailed(false)}>Latihan gagal dimuat. Coba lagi</button>;
  if(!items) return <p role="status">Memuat latihan tambahan…</p>;
  const q = round[index];
  const selected = answers[index];
  const misses = round.filter((item,i)=>answers[i] && answers[i]!==item.answer);
  function start(pool:PracticeItem[]){
    setRound(shuffled(pool).slice(0,10).map(item=>({...item,choices:shuffled(item.choices)})));
    setAnswers([]);
    setIndex(0);
  }
  return <section className="space-y-4 rounded-3xl border border-[#08665B]/20 bg-white p-5 text-[#192741]">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="font-bold">{sector==="hotel"?"宿泊 · Perhotelan":"Latihan tambahan"} · {items.length} latihan</h2>
      <a className="text-xs font-bold text-[#08665B] underline" href={references[sector]} target="_blank" rel="noreferrer">Referensi bidang ↗</a>
    </div>
    {!round.length ? <>
      {(sector === "agriculture" || sector === "livestock") && (
        <aside className="space-y-2 rounded-xl bg-emerald-50 p-4 text-sm">
          <h3 className="font-bold text-[#08665B]">
            Persiapan TG2 · {sector === "agriculture" ? "Budidaya tanaman (耕種農業)" : "Peternakan (畜産農業)"}
          </h3>
          <p>
            {sector === "agriculture"
              ? "Video dasar membahas budidaya ubi jalar, kentang, kubis, bayam Jepang, tomat, dan mentimun."
              : "Video dasar membahas pemeliharaan ternak, ayam, babi, dan sapi perah."}
            {" "}Portal 全国農業会議所 menyediakan buku berbahasa Indonesia dan latihan TG2 dengan pembahasan. Masuk untuk mengakses latihan di portal.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-semibold text-[#08665B] underline">
            <a href="https://navi.jpagriculture-el.jp/" target="_blank" rel="noreferrer">Lihat daftar materi ↗</a>
            <a href="https://jpagriculture-el.jp/signin/" target="_blank" rel="noreferrer">Masuk atau daftar untuk latihan TG2 ↗</a>
          </div>
        </aside>
      )}
      <p className="text-sm">Pilih sesi berisi maksimal 10 soal acak. Jumlah mencakup beberapa cara menguji istilah yang sama dan variasi angka. Latihan mandiri ini terpisah dari simulasi ujian berbasis komputer.</p>
      <div className="flex flex-wrap gap-2">
        {Array.from(new Set(items.map(item=>item.mode))).map(mode=>{
          const pool=items.filter(item=>item.mode===mode);
          return <button key={mode} className={button} onClick={()=>start(pool)}>{mode} · {pool.length}</button>;
        })}
        <button className="rounded-xl bg-[#08665B] px-4 py-2 text-sm font-bold text-white" onClick={()=>start(items)}>Mulai campuran</button>
      </div>
    </> : <>
      <div className="flex items-center justify-between text-xs font-semibold">
        <span>{q ? q.mode+" · "+(index+1)+" / "+round.length : "Hasil sesi"} · {answers.length-misses.length} benar</span>
        <button className="underline" onClick={()=>setRound([])}>Kembali ke pilihan</button>
      </div>
      <progress className="w-full accent-[#08665B]" value={answers.length} max={round.length}/>
      {q ? <>
        <p className="text-lg font-bold">{q.prompt}</p>
        <p className="text-sm">{q.hint}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {q.choices.map((c,i)=><button key={c} disabled={!!selected} onClick={()=>setAnswers([...answers,c])}
            className={button+" text-left "+(selected && c===q.answer?"bg-emerald-100":selected===c?"bg-red-100":"")}>
            {"ABCD"[i]}. {c}</button>)}
        </div>
        {selected && <div aria-live="polite" className="space-y-3 rounded-xl bg-stone-50 p-4 text-sm">
          <strong>{selected===q.answer?"Benar!":"Belum tepat. Jawaban yang benar adalah "+q.answer+"."}</strong>
          <p>{q.explanation}</p>
          <button className={button} onClick={()=>setIndex(index+1)}>{index+1===round.length?"Lihat hasil":"Berikutnya"}</button>
        </div>}
      </> : <div className="space-y-3">
        <p className="text-xl font-bold">Skor {Math.round(100*(1-misses.length/round.length))}%</p>
        {!!misses.length && <button className={button} onClick={()=>start(misses)}>Ulangi {misses.length} soal yang salah</button>}
        {misses.map(item=><p className="text-sm" key={item.mode+item.prompt}>{item.prompt} → {item.answer}</p>)}
      </div>}
    </>}
  </section>;
}
