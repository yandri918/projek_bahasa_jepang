"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Timer } from "lucide-react";
import { selectionGuide } from "@/data/imJapanSelection";
import type { PracticeItem } from "@/data/imJapanPractice";
import {
  clockTime, exams, grade, mathDuration, mathTarget, prepareQuestions, subjects, type Exam, type Subject,
} from "@/lib/imJapanPractice";
import { ImJapanFitness } from "./ImJapanFitness";
import { ImJapanInterview } from "./ImJapanInterview";
import { ImJapanPsych } from "./ImJapanPsych";
import { useLearning } from "./LearningProvider";

const primary = "inline-flex items-center justify-center gap-2 rounded-xl bg-[#08665B] px-4 py-3 font-semibold text-white hover:bg-[#065249]";
const secondary = "inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-3 font-semibold hover:bg-stone-50 disabled:opacity-50";
const panel = "space-y-4 rounded-3xl border border-[#E6DFD8] bg-white p-4 sm:p-6";
type Mode = "quick" | "full" | "review";
type Session = {
  mode: Mode;
  questions: PracticeItem[];
  deadline: number | null;
  answers: Record<number,string>;
};

function Explanation({ text }: { text: string }) {
  const parts = text.split(/([一-龯ぁ-んァ-ン]+（[ぁ-ん]+）)/u);
  return <p className="mt-1 leading-loose">{parts.map((part,i) => {
    const match = /^(.+)（([ぁ-ん]+)）$/u.exec(part);
    return match ? <ruby key={i} lang="ja">{match[1]}<rt className="text-[0.65em]">{match[2]}</rt></ruby> : part;
  })}</p>;
}

function Quiz({ exam, onExam }: { exam: Exam; onExam: (active: boolean) => void }) {
  const store = useLearning();
  const { bank, key } = exams[exam];
  const math = exam === "math";
  const [best,setBest] = useState<number|null>(null);
  const [session,setSession] = useState<Session|null>(null);
  const [index,setIndex] = useState(0);
  const [remaining,setRemaining] = useState(0);
  const [finished,setFinished] = useState(false);
  const [confirming,setConfirming] = useState(false);
  const container = useRef<HTMLElement>(null);
  const deadline = session?.deadline;
  const expired = !!deadline && remaining === 0;
  const showResults = finished || expired;

  useEffect(() => {
    const raw = store.getItem(key);
    if (raw !== null && Number.isInteger(+raw) && +raw >= 0 && +raw <= bank.length) setBest(+raw);
  }, [store,key,bank]);

  useEffect(() => {
    if (!deadline || showResults) return;
    const tick = () => setRemaining(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    const timer = window.setInterval(tick, 500);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [deadline,showResults]);

  useEffect(() => {
    if (!session || !showResults) return;
    onExam(false);
    if (session.mode === "full") {
      const { correct } = grade(session.questions, session.answers);
      const previous = Number(store.getItem(key));
      const next = Math.max(Number.isFinite(previous) ? previous : 0, correct);
      store.setItem(key, String(next));
      setBest(next);
    }
    container.current?.focus();
  }, [session,showResults,store,key,onExam]);

  function start(mode: Mode, items = bank) {
    const timed = math && mode === "full";
    setSession({
      mode,
      questions: prepareQuestions(items, mode === "quick"),
      answers: {},
      deadline: timed ? Date.now() + mathDuration * 1000 : null,
    });
    setRemaining(timed ? mathDuration : 0);
    setIndex(0);
    setFinished(false);
    setConfirming(false);
    onExam(true);
    container.current?.focus();
  }

  if (!session) return <section className={panel} ref={container} tabIndex={-1}>
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-[#A9583E]">{bank.length} contoh soal · 5 topik</p>
        <h2 className="mt-1 text-xl font-bold">{subjects[exam]}</h2>
      </div>
      <p className="rounded-xl bg-[#EAF4F0] px-3 py-2 text-xs font-semibold text-[#08665B]">
        Terbaik paket lengkap · {best === null ? "Belum dicoba" : best + "/" + bank.length}
      </p>
    </div>
    <div className="flex flex-wrap gap-2">
      {Array.from(new Set(bank.map(q => q.topic))).map(topic =>
        <span key={topic} className="rounded-full bg-[#F5F0E8] px-3 py-1 text-xs">{topic}</span>)}
    </div>
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="flex flex-col gap-3 rounded-2xl border border-stone-200 p-4">
        <h3 className="font-bold">Latihan singkat</h3>
        <p className="grow">10 soal acak, dua dari setiap topik. Langsung lihat pembahasan setelah memilih jawaban.</p>
        <button type="button" className={secondary} onClick={() => start("quick")}>Mulai 10 soal</button>
      </div>
      <div className="flex flex-col gap-3 rounded-2xl border border-[#08665B]/25 bg-[#F3F9F7] p-4">
        <h3 className="font-bold">{math ? "Simulasi 30 menit" : "Paket lengkap"}</h3>
        <p className="grow">{math ? "Target minimal 35 dari 50 benar. Waktu dimulai saat Anda menekan tombol dan tetap berjalan jika tab peramban ditinggalkan." : "Kerjakan seluruh 30 soal tanpa batas waktu. Lihat hasil dan pembahasan setelah selesai."}</p>
        <button type="button" className={primary} onClick={() => start("full")}>Mulai {bank.length} soal <ArrowRight aria-hidden className="size-4"/></button>
      </div>
    </div>
    <p className="text-xs text-stone-600">Soal latihan disusun oleh AI Sensei. Paket ini tidak memuat naskah ujian resmi. <a className="font-semibold text-[#08665B] underline" target="_blank" rel="noopener noreferrer" href={selectionGuide}>Lihat acuan materi di IM Japan</a></p>
  </section>;

  const { questions, answers, mode } = session;
  const total = questions.length;
  const quick = mode !== "full";
  const answered = Object.keys(answers).length;
  if (showResults) {
    const { correct, missed, wrong, empty } = grade(questions,answers);
    return <section className={panel} ref={container} tabIndex={-1}>
      <div role="status">
        <p className="font-semibold text-[#08665B]">{expired ? "Waktu habis" : "Selesai"} · {subjects[exam]}</p>
        <h2 className="text-2xl font-bold">{correct} dari {total} benar ({Math.round(correct / total * 100)}%)</h2>
        <p>{wrong} salah · {empty} kosong</p>
        {!quick && math && <p className="mt-2 font-semibold">{correct >= mathTarget ? "Target simulasi tercapai." : "Perlu " + (mathTarget - correct) + " jawaban benar lagi untuk mencapai target."}</p>}
      </div>
      <div className="flex flex-wrap gap-2">
        {missed.length > 0 && <button type="button" className={primary} onClick={() => start("review",missed)}>Ulangi {missed.length} soal yang terlewat atau salah</button>}
        <button type="button" className={secondary} onClick={() => setSession(null)}>Kembali ke pilihan latihan</button>
      </div>
      <h3 className="font-bold">Pembahasan per soal</h3>
      <div className="divide-y divide-stone-200">
        {questions.map((q,i) => {
          const right = answers[i] === q.answer;
          return <details key={q.prompt} className="py-3">
            <summary className="cursor-pointer font-semibold">
              <span className={right ? "text-[#08665B]" : "text-[#9B422B]"}>{i+1}. {right ? "Benar" : answers[i] ? "Salah" : "Kosong"}</span> · {q.prompt}
            </summary>
            <div className="mt-2 space-y-1 rounded-xl bg-[#FAF9F5] p-3">
              {!right && <p>Jawaban Anda <b>{answers[i] ?? "—"}</b></p>}
              <p>Kunci <b>{q.answer}</b></p>
              <Explanation text={q.explanation}/>
            </div>
          </details>;
        })}
      </div>
    </section>;
  }

  const question = questions[index];
  const selected = answers[index];
  const locked = quick && !!selected;
  function move(next: number) {
    setConfirming(false);
    setIndex(next);
    container.current?.focus();
  }
  return <section className={panel} ref={container} tabIndex={-1}>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <span className="font-bold">{subjects[exam]} · {index + 1}/{total}</span>
      {deadline && <span role="timer" aria-label="Sisa waktu" className={"flex items-center gap-1 rounded-full px-3 py-1 font-bold tabular-nums " + (remaining < 120 ? "bg-orange-100 text-orange-900" : "bg-stone-100")}>
        <Timer aria-hidden className="size-4"/>{clockTime(remaining)}
      </span>}
    </div>
    <progress className="block h-2 w-full accent-[#08665B]" value={answered} max={total} aria-label="Soal terjawab"/>
    <div aria-live="polite">
      <p className="text-xs font-semibold text-[#08665B]">{question.topic} · {answered} terjawab</p>
      <h2 className="mt-2 text-lg font-bold leading-relaxed">{question.prompt}</h2>
    </div>
    <div className="grid gap-2 sm:grid-cols-2">
      {question.choices.map((choice,i) => {
        const active = selected === choice;
        const right = locked && choice === question.answer;
        const color = right ? "border-[#08665B] bg-[#EAF4F0]" : active
          ? locked ? "border-[#A9583E] bg-[#FCEEE7]" : "border-[#08665B] bg-[#EAF4F0]"
          : "border-stone-200 bg-white enabled:hover:bg-stone-50";
        return <button type="button" key={choice} aria-pressed={active} disabled={locked}
          className={"flex items-center gap-3 rounded-xl border-2 p-3 text-left text-base " + color}
          onClick={() => {
            if (deadline && Date.now() >= deadline) { setRemaining(0); return; }
            setSession({...session, answers: {...answers, [index]: choice}});
            setConfirming(false);
          }}>
          <span className="text-xs font-bold text-stone-600">{"ABCD"[i]}</span>
          <span lang={math ? "id" : undefined}>{choice}</span>
          {right && <CheckCircle2 aria-hidden className="ml-auto size-4 shrink-0 text-[#08665B]"/>}
        </button>;
      })}
    </div>
    {locked && <div role="status" className="rounded-xl bg-[#FAF9F5] p-4">
      <strong>{selected === question.answer ? "Benar!" : "Jawaban yang tepat adalah " + question.answer}</strong>
      <Explanation text={question.explanation}/>
    </div>}
    <div className="flex flex-wrap justify-between gap-2">
      <button type="button" className={secondary} disabled={index === 0} onClick={() => move(index-1)}><ArrowLeft aria-hidden className="size-4"/> Sebelumnya</button>
      {index < total-1 && <button type="button" className={primary} onClick={() => move(index+1)}>{selected ? "Berikutnya" : "Lewati"} <ArrowRight aria-hidden className="size-4"/></button>}
    </div>
    <details>
      <summary className="cursor-pointer font-semibold">Pilih nomor soal · {total-answered} belum dijawab</summary>
      <div className="mt-3 flex flex-wrap gap-2">
        {questions.map((q,i) => <button type="button" key={q.prompt} aria-current={index===i ? "step" : undefined}
          aria-label={"Soal " + (i+1) + (answers[i] ? ", terjawab" : ", kosong")}
          onClick={() => move(i)}
          className={"size-10 rounded-lg border font-semibold " + (answers[i] ? "bg-[#08665B] text-white " : "bg-white ") + (index===i ? "ring-2 ring-[#CC785C]" : "")}>{i+1}</button>)}
      </div>
    </details>
    {confirming ? <div className="space-y-3 rounded-xl bg-[#F5F0E8] p-4">
      <p role="alert">{total-answered} soal masih kosong. Soal kosong tidak mendapat poin.</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={secondary} onClick={() => move(questions.findIndex((_,i) => !answers[i]))}>Ke soal kosong</button>
        <button type="button" className={primary} onClick={() => setFinished(true)}>Tetap akhiri</button>
      </div>
    </div> : <button type="button" className={answered===total ? primary : "font-semibold text-[#08665B] underline underline-offset-4"}
      onClick={() => answered===total ? setFinished(true) : setConfirming(true)}>Selesai dan lihat hasil</button>}
  </section>;
}

type Props = {
  subject: Subject;
  onSubject: (subject: Subject) => void;
  inExam: boolean;
  onExam: (active: boolean) => void;
};

export function ImJapanPractice({subject,onSubject,inExam,onExam}: Props) {
  return <div className="space-y-4 text-sm leading-relaxed text-[#3D3D3A]">
    <div className="flex flex-wrap gap-2">
      {(Object.keys(subjects) as Subject[]).map(id =>
        <button key={id} type="button" aria-pressed={subject === id}
          onClick={() => {
            if (id === subject || (inExam && !window.confirm("Ganti latihan? Jawaban sesi ini akan hilang."))) return;
            onExam(false);
            onSubject(id);
          }}
          className={"rounded-xl border px-4 py-2 font-semibold " + (subject === id ? "border-[#08665B] bg-[#08665B] text-white" : "bg-white hover:bg-stone-50")}>
          {subjects[id]}
        </button>)}
    </div>
    {subject === "interview" ? <ImJapanInterview onExam={onExam}/> :
      subject === "psych" ? <ImJapanPsych onExam={onExam}/> :
      subject === "fitness" ? <ImJapanFitness/> : <Quiz key={subject} exam={subject} onExam={onExam}/>}
  </div>;
}
