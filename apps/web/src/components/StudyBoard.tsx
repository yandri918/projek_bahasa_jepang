"use client";

import Link from "next/link";
import { useState } from "react";
import { useLearning } from "./LearningProvider";
import {
  defaults, goals, PATH_KEY, readPath, schedule, target, UNIT_KEY, CHAPTER_KEY, chapterProgress,
  type Goal, type Path, type Preferences,
} from "@/lib/studyPath";

const labels = ["Belum mulai", "Sedang belajar", "Selesai"];
const colors = ["bg-slate-100", "bg-amber-50", "bg-emerald-50"];
const field = "mt-1 w-full rounded-xl border border-slate-200 bg-white p-3 font-medium";
const action = "rounded-xl bg-[#08665B] px-4 py-3 text-sm font-bold text-white hover:bg-teal-800";

function today() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset()*60000).toISOString().slice(0,10);
}

function Setup({initial, save, cancel}: {
  initial: Preferences; save: (p:Preferences)=>void; cancel?:()=>void;
}) {
  const [p,set] = useState(initial);
  const {total,weeks,recommended,required,cards} = schedule(p);
  const finish = new Date(Date.parse(p.date) + (weeks*7-1)*86400000)
    .toLocaleDateString("id-ID",{dateStyle:"long",timeZone:"UTC"});
  return <form className="space-y-4" onSubmit={e=>{e.preventDefault(); save(p);}}>
    <h2 className="text-xl font-bold">Susun kurikulum pribadi</h2>
    <p className="text-sm">Baru mulai? Pilih N5 untuk belajar huruf dan percakapan dasar.
      Untuk persiapan kerja, pilih JFT-Basic A2. <Link className="font-bold text-teal-700 underline" href="/tes-awal">Cek level saya</Link></p>
    <div className="grid gap-3 text-sm font-bold sm:grid-cols-2">
      <label>Mulai dari<select className={field} value={p.start} onChange={e=>{
        const start=Number(e.target.value);
        set({...p,start,goal:start && start<target(p.goal) ? ("N"+start) as Goal : p.goal});
      }}>
        <option value={0}>Pemula · belum mengenal kana</option>
        {[5,4,3,2,1].map(n=><option key={n} value={n}>Materi N{n}</option>)}
      </select></label>
      <label>Target<select className={field} value={p.goal} onChange={e=>set({...p,goal:e.target.value as Goal})}>
        {goals.filter(g=>!p.start || target(g)<=p.start).map(g=>
          <option key={g} value={g}>{g==="JFT-A2"?"JFT-Basic A2":"JLPT "+g}</option>)}
      </select></label>
      <label>Menit per hari<select className={field} value={p.minutes} onChange={e=>set({...p,minutes:Number(e.target.value)})}>
        {[15,30,45,60,90,120,180,240].map(m=><option key={m}>{m}</option>)}
      </select></label>
      <label>Hari per minggu<select className={field} value={p.days} onChange={e=>set({...p,days:Number(e.target.value)})}>
        {[1,2,3,4,5,6,7].map(d=><option key={d}>{d}</option>)}
      </select></label>
      <label>Durasi (minggu)<input className={field} type="number" min={1} max={2000}
        placeholder={"Otomatis · "+recommended} value={p.weeks || ""}
        onChange={e=>set({...p,weeks:Number(e.target.value)})}/></label>
      <label>Tanggal mulai<input className={field} type="date" required value={p.date}
        onChange={e=>set({...p,date:e.target.value})}/></label>
    </div>
    <div className="rounded-2xl bg-teal-50 p-4 text-sm text-teal-950" aria-live="polite">
      <strong>{weeks} minggu · {cards.length} tugas · estimasi {total} jam</strong>
      <p>Perkiraan selesai {finish}. Rekomendasi berdasarkan jadwalmu {recommended} minggu.</p>
      {weeks<recommended && <p className="mt-2 font-bold text-amber-900">Waktu belum cukup. Target ini perlu sekitar {required} menit per hari belajar. Kosongkan durasi untuk mengikuti rekomendasi.</p>}
    </div>
    <div className="flex gap-4"><button className={action}>{cancel?"Perbarui kurikulum":"Buat kurikulum & Kanban"}</button>
      {cancel && <button type="button" onClick={cancel}>Batal</button>}
    </div>
  </form>;
}

export function StudyBoard({compact=false}:{compact?:boolean}) {
  const store=useLearning();
  const [plan,setPlan]=useState(()=>readPath(store.getItem(PATH_KEY)));
  const [editing,edit]=useState(false);
  const [completed]=useState(()=>{
    try {
      const list=JSON.parse(store.getItem(UNIT_KEY) ?? "[]");
      return new Set<string>(Array.isArray(list)?list:[]);
    } catch { return new Set<string>(); }
  });
  const [chapters]=useState(()=>{
    try {
      const list=JSON.parse(store.getItem(CHAPTER_KEY) ?? "[]");
      return new Set<number>(Array.isArray(list)?list:[]);
    } catch { return new Set<number>(); }
  });
  function persist(next:Path) {
    store.setItem(PATH_KEY,JSON.stringify(next));
    setPlan(next);
    edit(false);
  }
  const panel="rounded-3xl border border-slate-200 bg-white p-4 text-[#192741] shadow-sm sm:p-6";
  if (!plan || editing) return <section className={panel}>
    {compact ? <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h2 className="font-bold">Mulai dari mana?</h2>
        <p className="text-sm">Pilih target dan waktu belajar untuk mendapatkan jadwal pribadi.</p></div>
      <Link className={action} href="/progres">Susun kurikulum →</Link>
    </div> : <Setup initial={plan ?? {...defaults,date:today()}}
      save={p=>persist({...p,states:plan?.states ?? {}})} cancel={plan?()=>edit(false):undefined}/>}
  </section>;

  const {cards,weeks}=schedule(plan);
  const week=Math.floor((Date.parse(today())-Date.parse(plan.date))/604800000)+1;
  const items=cards.map(c=>{
    const progress=c.chapters && chapterProgress(c.chapters,chapters);
    const auto=progress?.done ?? (!!c.unit && completed.has(c.unit));
    const saved=plan.states[c.id];
    return {...c,auto,progress,href:progress?"/pemula?bab="+progress.next:c.href,
      status:auto?2:saved===1 || saved===2?saved:progress?.count?1:0};
  });
  const done=items.filter(c=>c.status===2).length;
  const pct=Math.round(done/items.length*100);
  const next=items.find(c=>c.status===1) ?? items.find(c=>!c.status);
  const move=(id:string,status:number)=>persist({...plan,states:{...plan.states,[id]:status}});
  return <section className={panel}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><p className="text-xs font-bold uppercase tracking-wider text-teal-700">Kurikulum pribadi · {plan.goal}</p>
        <h2 className="mt-1 text-xl font-bold">{week<1?"Mulai "+plan.date:week>weeks?"Jadwal berakhir":"Minggu "+week+" dari "+weeks}</h2>
        <p className="text-sm">{plan.minutes} menit sehari · {plan.days} hari per minggu</p>
      </div>
      {compact ? <Link className={action} href="/progres">Buka Kanban →</Link> :
        <button className="text-sm font-bold text-teal-700 underline" onClick={()=>edit(true)}>Ubah rencana</button>}
    </div>
    <div className="mt-4 flex justify-between text-sm font-semibold" aria-live="polite">
      <span>{done} dari {items.length} tugas selesai</span><span>{pct}%</span>
    </div>
    <progress aria-label="Progres kurikulum" className="my-2 h-2 w-full accent-teal-700" value={done} max={items.length}/>
    {next ? <Link href={next.href} className="block rounded-xl bg-teal-50 p-3 text-sm font-bold text-teal-900"
      onClick={()=>move(next.id,1)}>Lanjut belajar · {next.title} →</Link> :
      <p>Semua tugas selesai! Pilih target berikutnya lewat Ubah rencana.</p>}
    {!compact && <>
      <h3 className="mt-6 font-bold">Papan Kanban</h3>
      <p className="mb-4 text-sm text-slate-600">Buka materi untuk mulai. Unit yang dituntaskan di Belajar otomatis masuk ke Selesai. Gunakan pilihan status untuk tugas lainnya.</p>
      <div className="grid items-start gap-3 lg:grid-cols-3">
        {labels.map((label,i)=>{
          const group=items.filter(c=>c.status===i);
          return <div key={label} className={"min-w-0 rounded-2xl p-3 "+colors[i]}>
            <h4 className="mb-3 flex justify-between text-sm font-bold">{label}<span>{group.length}</span></h4>
            <div className="max-h-[65vh] space-y-3 overflow-y-auto">
              {!group.length && <p className="py-4 text-center text-xs text-slate-600">Belum ada tugas</p>}
              {group.map(c=><article key={c.id} className="rounded-xl bg-white p-3 shadow-sm">
                <p className="text-xs font-semibold text-slate-600">{c.level} · Minggu {c.from}{c.until>c.from?"–"+c.until:""}</p>
                {week>c.until && i!==2 && <p className="text-xs text-amber-800">Lewat jadwal</p>}
                {c.progress && <p className="mt-1 text-xs text-teal-800">{c.progress.count}/5 bab tuntas · Buka bab {c.progress.next}</p>}
                <Link className="my-2 block text-sm font-bold text-teal-800 hover:underline" href={c.href}
                  onClick={()=>{if (!i) move(c.id,1);}}>{c.title} →</Link>
                {c.auto?<span className="text-xs text-teal-800">✓ Materi tuntas</span>:
                  <select aria-label={"Status "+c.title} className="w-full rounded-lg border border-slate-200 p-2 text-xs"
                    value={i} onChange={e=>move(c.id,Number(e.target.value))}>
                    {labels.map((l,index)=><option key={l} value={index}>{l}</option>)}
                  </select>}
              </article>)}
            </div>
          </div>;
        })}
      </div>
    </>}
  </section>;
}
