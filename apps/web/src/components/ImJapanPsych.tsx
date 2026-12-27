"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUp, ChevronRight } from "lucide-react";
import {
  addDigit, directions, drills, newRounds, practiceSet, roundAt, rounds, roundSeconds, summarize,
  type Drill, type Problem, type QuestionDrill, type Round,
} from "@/lib/imJapanPsych";
import { clockTime } from "@/lib/imJapanPractice";
import { selectionGuide } from "@/data/imJapanSelection";

const primary = "inline-flex items-center justify-center gap-2 rounded-xl bg-[#08665B] px-4 py-3 font-semibold text-white hover:bg-[#065249]";
const back = "rounded-xl border border-stone-300 bg-white px-4 py-3 font-semibold hover:bg-stone-50";
const descriptions: Record<Drill,string> = {
  kraepelin:"Jumlahkan angka dari bawah ke atas. Ganti kolom setiap 15 detik.",
  pauli:"Jumlahkan angka dari atas ke bawah. Lanjutkan kolom yang sama saat interval berganti.",
  series:"Temukan aturan di balik 10 urutan bilangan.",
  visual:"Ikuti perubahan arah pada 10 pola panah.",
  focus:"Cocokkan 10 kode enam digit yang hampir sama.",
  work:"Ambil keputusan dalam 8 situasi di tempat kerja dan asrama.",
  reflection:"Kenali cara kerja Anda lewat 6 pilihan tanpa skor.",
};

function Chart({results}:{results:Round[]}) {
  const {attempted,correct,accuracy,speed,spread} = summarize(results);
  const max = Math.max(1,...results.map(r=>r.attempted));
  return <div className="space-y-4">
    <h3 className="text-lg font-bold">Hasil 90 detik · {correct} benar dari {attempted} jawaban</h3>
    <dl className="grid gap-2 sm:grid-cols-3">
      {[["Kecepatan",speed+" jawaban/menit"],["Ketelitian",accuracy===null?"Belum ada data":accuracy+"%"],
        ["Selisih interval tersibuk dan tersepi",attempted ? spread+" jawaban" : "Belum ada data"]].map(([label,value]) =>
        <div key={label} className="rounded-xl bg-[#EAF4F0] p-3"><dt className="text-xs">{label}</dt><dd className="font-bold">{value}</dd></div>)}
    </dl>
    <figure className="space-y-3">
      <figcaption>Jawaban per 15 detik · <b className="text-[#08665B]">Benar</b> / Total</figcaption>
      {results.map((r,i)=><div key={i} className="flex items-center gap-3 text-xs tabular-nums">
        <span className="w-16">{i*roundSeconds}–{(i+1)*roundSeconds} dtk</span>
        <div className="h-4 flex-1 overflow-hidden rounded-md bg-stone-100" aria-hidden>
          <div className="h-full bg-stone-300" style={{width:r.attempted/max*100+"%"}}>
            <div className="h-full bg-[#08665B]" style={{width:r.attempted?r.correct/r.attempted*100+"%":"0%"}}/>
          </div>
        </div>
        <span className="w-14 text-right"><b>{r.correct}</b> / {r.attempted}</span>
      </div>)}
    </figure>
    <p>Bandingkan panjang batang untuk melihat konsistensi tempo. Perhatikan juga jumlah jawaban benar pada tiap interval.</p>
  </div>;
}

const digit = () => Math.floor(Math.random()*9)+1;
const column = () => Array.from({length:5},digit);
type Run = { start:number; elapsed:number; digits:number[]; results:Round[] };

function Paper({up,onExam}:{up:boolean;onExam:(v:boolean)=>void}) {
  const [run,setRun] = useState<Run|null>(null);
  const start = run?.start;
  const interval = run ? roundAt(run.elapsed) : 0;
  const done = interval===rounds;
  const area = useRef<HTMLDivElement>(null);

  function begin() {
    setRun({start:Date.now(), elapsed:0, digits:column(), results:newRounds()});
    onExam(true);
    area.current?.focus();
  }

  const update = useCallback((value?:number) => {
      const now = Date.now();
      const nextDigit = digit();
      const newColumn = column();
      setRun(old=>{
        if(!old) return old;
        const elapsed = Math.max(now-old.start,old.elapsed);
        const current = roundAt(elapsed);
        const changed = current!==roundAt(old.elapsed);
        if(current>=rounds) return {...old,elapsed};
        // A keystroke aimed at an expired column must not count in the new one.
        if(changed && up) return {...old,elapsed,digits:newColumn};
        if(value===undefined) return Math.floor(elapsed/1000)===Math.floor(old.elapsed/1000) ? old : {...old,elapsed};
        const correct = addDigit(old.digits[0],old.digits[1])===value;
        const results = old.results.map((r,i)=> i===current ?
          {attempted:r.attempted+1,correct:r.correct+Number(correct)} : r);
        return {...old,elapsed,results,digits:[...old.digits.slice(1),nextDigit]};
      });
  },[up]);

  useEffect(()=>{
    if (start===undefined || done) return;
    function keydown(e:KeyboardEvent) {
      if(!e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey && /^[0-9]$/.test(e.key)) {
        e.preventDefault();
        update(Number(e.key));
      }
    }
    const timer = window.setInterval(()=>update(),200);
    window.addEventListener("keydown",keydown);
    return ()=>{
      window.clearInterval(timer);
      window.removeEventListener("keydown",keydown);
    };
  },[start,done,update]);

  useEffect(()=>{if(done) onExam(false);},[done,onExam]);

  return <div ref={area} tabIndex={-1} className="space-y-4">
    {!run ? <>
      <p>{descriptions[up?"kraepelin":"pauli"]} Sesi singkat berlangsung 6 × 15 detik dan waktu tetap berjalan jika tab ditinggalkan.</p>
      <div className="rounded-2xl bg-[#FAF9F5] p-4">
        <h4 className="font-bold">Cara mengisi</h4>
        <p>Jumlahkan dua angka hijau dan ketik digit terakhirnya. Contoh, 8 + 7 = 15, jadi tekan <b>5</b>. Jika angka berikutnya 4, hitung 7 + 4 = 11 dan tekan <b>1</b>.</p>
      </div>
      <button type="button" className={primary} onClick={begin}>Mulai 90 detik</button>
    </> : done ? <>
      <Chart results={run.results}/>
      <button type="button" className={primary} onClick={begin}>Coba lagi</button>
    </> : <>
      <div className="flex flex-wrap justify-between gap-2 font-bold">
        <span aria-live="polite">{up ? "Kolom" : "Interval"} {interval+1} dari {rounds} · {run.results[interval].attempted} dijawab</span>
        <span role="timer" className="tabular-nums">Sisa {clockTime(roundSeconds*rounds-Math.floor(run.elapsed/1000))}</span>
      </div>
      <progress aria-label="Waktu interval terpakai" className="block h-2 w-full accent-[#08665B]" max={roundSeconds} value={Math.floor(run.elapsed/1000)%roundSeconds}/>
      <div className="flex items-center justify-center gap-4 sm:gap-8">
        <div className={"flex shrink-0 gap-1 text-center text-xl font-bold " + (up?"flex-col-reverse":"flex-col")}>
          {run.digits.map((n,i)=><span key={i} className={"grid size-10 place-items-center rounded-lg "+(i<2?"bg-[#08665B] text-white":"bg-stone-100 text-stone-600")}>{n}</span>)}
        </div>
        <div className="w-full max-w-60">
          <p className="mb-2 text-center text-xs font-semibold">{up ? "↑ Dari bawah" : "↓ Dari atas"} · {run.digits[0]} + {run.digits[1]}</p>
          <div className="grid grid-cols-3 gap-2">
            {[1,2,3,4,5,6,7,8,9,0].map(n=><button key={n} type="button"
              className={"h-12 touch-manipulation rounded-xl border border-stone-300 bg-white text-lg font-bold active:bg-[#EAF4F0] "+(!n?"col-span-3":"")}
              onClick={()=>update(n)}>{n}</button>)}
          </div>
        </div>
      </div>
      <p className="text-center text-xs">Tekan digit satuan pada layar atau papan ketik.</p>
    </>}
  </div>;
}

function Direction({value}:{value:number}) {
  return <span role="img" aria-label={directions[value]} className="inline-flex size-9 items-center justify-center sm:size-12">
    <ArrowUp aria-hidden className="size-7" strokeWidth={2.5} style={{transform:"rotate("+(value*45)+"deg)"}}/>
  </span>;
}

function Questions({type,onExam}:{type:QuestionDrill;onExam:(v:boolean)=>void}) {
  const [items,setItems] = useState<Problem[]>(()=>practiceSet(type));
  const [answers,setAnswers] = useState<string[]>([]);
  const [index,setIndex] = useState(0);
  const reflection = type==="reflection";
  const q = items[index];
  const selected = answers[index];
  if (!q) return <div className="space-y-3">
    <h4 className="text-lg font-bold">{reflection ? "Ringkasan pilihan Anda" :
      items.filter((item,i)=>item.correct===answers[i]).length+" dari "+items.length+" benar"}</h4>
    {items.map((item,i)=><details key={i} className="border-b border-stone-200 pb-2">
      <summary className="cursor-pointer font-semibold">{i+1}. {item.prompt} {reflection ? "" : item.correct===answers[i] ? "✓" : "· Tinjau lagi"}</summary>
      <p>Pilihan Anda · {item.pattern ? directions[+answers[i]] : answers[i]}</p>
      <p>{item.reason}</p>
    </details>)}
    <button type="button" className={primary} onClick={()=>{setIndex(0);setAnswers([]);setItems(practiceSet(type));}}>Ulangi latihan</button>
  </div>;
  return <div className="space-y-4">
    <p className="text-xs font-bold text-[#08665B]">{index+1}/{items.length} · {descriptions[type]}</p>
    <h4 aria-live="polite" className={"text-lg font-bold "+(type==="focus"?"font-mono":"")}>{q.prompt}</h4>
    {q.pattern && <div className="flex items-center justify-center gap-1 rounded-xl bg-[#FAF9F5] p-2 text-[#08665B]">
      {q.pattern.map((n,i)=><Direction value={n} key={i}/>)}<ChevronRight aria-hidden/><b>?</b>
    </div>}
    <div className={q.pattern ? "grid grid-cols-4 gap-2" : "grid gap-2 sm:grid-cols-2"}>
      {q.options.map(option=><button key={option} type="button" disabled={!!selected}
        aria-pressed={selected===option} onClick={()=>{setAnswers([...answers,option]);onExam(true);}}
        className={"rounded-xl border-2 px-1 py-3 font-semibold "+(selected===option?"border-[#08665B] bg-[#EAF4F0]":"border-stone-200 hover:bg-stone-50")+(type==="focus"?" font-mono text-lg":"")}>
        {q.pattern ? <Direction value={Number(option)}/> : option}
      </button>)}
    </div>
    {selected && <div className="space-y-2 rounded-xl bg-[#FAF9F5] p-4" role="status">
      <strong>{reflection ? "Bahan refleksi" : q.correct === selected ? "Benar" : "Jawaban yang disarankan · "+(q.pattern ? directions[Number(q.correct)] : q.correct)}</strong>
      <p>{q.reason}</p>
      <button type="button" className={primary} onClick={()=>{setIndex(index+1);if(index+1===items.length) onExam(false);}}>
        {index+1===items.length ? "Lihat ringkasan" : "Berikutnya"}<ChevronRight className="size-4"/>
      </button>
    </div>}
  </div>;
}

export function ImJapanPsych({onExam}:{onExam:(v:boolean)=>void}) {
  const [type,setType] = useState<Drill|null>(null);
  const [active,setActive] = useState(false);
  const session = useCallback((value:boolean)=>{setActive(value);onExam(value);},[onExam]);
  return <section className="space-y-4 rounded-3xl border border-[#E6DFD8] bg-white p-4 sm:p-6">
    <h2 className="text-xl font-bold">Latihan psikotes</h2>
    {!type ? <>
      <p>Persiapan tambahan untuk peserta IM Japan. Periksa <a className="font-semibold text-[#08665B] underline" href={selectionGuide} target="_blank" rel="noopener noreferrer">tahapan resmi</a> dan pengumuman panitia gelombang Anda.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        {(Object.keys(drills) as Drill[]).map(id=><button key={id} type="button" onClick={()=>setType(id)}
          className="rounded-2xl border border-stone-200 p-4 text-left hover:border-[#08665B] hover:bg-[#FAF9F5]">
          <span className="flex items-center justify-between font-bold text-[#08665B]">{drills[id]}<ChevronRight className="size-4"/></span>
          <span className="mt-1 block text-sm">{descriptions[id]}</span>
        </button>)}
      </div>
    </> : <>
      <h3 className="text-lg font-bold text-[#08665B]">{drills[type]}</h3>
      {type==="pauli" || type==="kraepelin" ? <Paper up={type==="kraepelin"} onExam={session}/> : <Questions type={type} onExam={session}/>}
      <button type="button" className={back} onClick={()=>{
        if(active && !window.confirm("Akhiri latihan dan hapus jawaban sesi ini?")) return;
        session(false);
        setType(null);
      }}>Kembali ke pilihan psikotes</button>
    </>}
    <p className="border-t border-stone-200 pt-3 text-xs text-stone-600">Latihan mandiri versi singkat. Hasil hanya tampil selama sesi ini dan tidak digunakan untuk diagnosis atau prediksi kelulusan.</p>
  </section>;
}
