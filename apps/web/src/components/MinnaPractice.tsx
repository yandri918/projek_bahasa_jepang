"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import lessons from "@/data/minnaPractice.json";
import { useChallengeProgress } from "./useChallengeProgress";

const action = "rounded-xl border border-teal-800 px-4 py-2 text-sm font-bold text-teal-900 disabled:opacity-40";

export function MinnaPractice({ book }: { book: "I" | "II" }) {
  const { answers, answer, retry } = useChallengeProgress("minna_" + book);
  const items = book === "I" ? lessons.slice(0, 25) : lessons.slice(25);
  const [chapter, select] = useState<number | null>(null);
  const [review, setReview] = useState<number[]>([]);
  const group = review.length ? items.filter(q => review.includes(q.chapter)) : items;
  const id = (n: number) => "minna-" + n;
  const index = chapter === null ? Math.max(0, group.findIndex(q => !answers[id(q.chapter)]))
    : Math.max(0, group.findIndex(q => q.chapter === chapter));
  const q = group[index];
  const key = id(q.chapter);
  const picked = answers[key];
  const done = items.filter(item => answers[id(item.chapter)]);
  const wrong = done.filter(item => answers[id(item.chapter)] !== item.correct);
  const next = group.slice(index + 1).find(item => !answers[id(item.chapter)]) ??
    group.find(item => !answers[id(item.chapter)]);
  const other = book === "I" ? "lanjutan" : "pemula";
  const panel = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (window.location.hash === "#minna" && panel.current) {
      panel.current.open = true;
      panel.current.scrollIntoView();
    }
  }, []);

  return (
    <details open ref={panel} id="minna" className="scroll-mt-20 rounded-3xl border border-teal-800/20 bg-white p-4 text-[#192741] sm:p-6">
      <summary className="cursor-pointer font-bold text-teal-900">
        Minna no Nihongo {book} · Latihan Bab {items[0].chapter}–{items[24].chapter}
        <span className="mt-1 block text-sm font-normal text-slate-600">
          Satu soal per bab · {done.length}/25 dijawab · {done.length - wrong.length} benar
        </span>
        <progress aria-label="Bab dijawab" className="mt-3 h-2 w-full accent-teal-700" value={done.length} max={25} />
      </summary>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <select aria-label="Pilih bab Minna" className="min-w-0 max-w-full flex-1 rounded-xl border p-3 text-sm"
          value={q.chapter} onChange={e => select(Number(e.target.value))}>
          {group.map(item => {
            const choice = answers[id(item.chapter)];
            return <option key={item.chapter} value={item.chapter}>
              {choice ? choice === item.correct ? "✓ " : "↻ " : ""}Bab {item.chapter} · {item.topic}
            </option>;
          })}
        </select>
        {review.length > 0 && <button type="button" className={action} onClick={() => setReview([])}>Semua bab</button>}
      </div>
      <article key={key} className="mt-4 space-y-4">
        <div className="rounded-2xl bg-teal-50 p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-teal-800">Contoh · {q.topic}</p>
          <p lang="ja" className="my-2 text-lg font-semibold">{q.example}</p>
          <p className="text-sm">{q.meaning}</p>
        </div>
        <p className="text-sm font-semibold">Lengkapi kalimat berikut.</p>
        <p lang="ja" className="text-xl font-bold leading-relaxed">{q.prompt.replace("（　）", picked ? q.correct : "（　）")}</p>
        <details open={!!picked} className="text-sm text-slate-700">
          <summary className="cursor-pointer font-semibold text-teal-800">Petunjuk arti</summary>
          <p className="mt-1">{q.translation}</p>
        </details>
        <div className="grid gap-2 sm:grid-cols-3">
          {q.options.map(opt => (
            <button key={opt} type="button" lang="ja" disabled={!!picked}
              onClick={() => { select(q.chapter); answer(key, opt, q.correct); }}
              className={"rounded-xl border p-3 text-lg font-bold " + (
                picked && opt === q.correct ? "border-teal-700 bg-teal-50 text-teal-900" :
                picked === opt ? "border-rose-500 bg-rose-50 text-rose-900" : "enabled:hover:bg-slate-50"
              )}>
              {picked && opt === q.correct ? "✓ " : picked === opt ? "✗ " : ""}{opt}
            </button>
          ))}
        </div>
        <div role="status" className="text-sm leading-relaxed">
          {picked && <div className="rounded-xl bg-amber-50 p-4">
            <strong>{picked === q.correct ? "Benar!" : "Jawaban yang tepat adalah " + q.correct + "."}</strong>
            <p>{q.why}</p>
            {done.length === 25 && <p className="mt-2 font-bold">Selesai · {25 - wrong.length} dari 25 benar</p>}
          </div>}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" className={action} disabled={!index}
            onClick={() => select(group[index - 1].chapter)}>Sebelumnya</button>
          {picked && next && <button type="button" className={action + " bg-teal-800 !text-white"}
            onClick={() => select(next.chapter)}>Lanjut ke Bab {next.chapter} →</button>}
          {wrong.length > 0 && <button type="button" className={action} onClick={() => {
            setReview(wrong.map(item => item.chapter));
            select(wrong[0].chapter);
            retry(wrong.map(item => id(item.chapter)));
          }}>Ulangi {wrong.length} soal salah</button>}
        </div>
        <p className="text-xs text-slate-600">Latihan adaptasi · Acuan bab dalam PDF Minna no Nihongo {book} 標準問題集, halaman {q.page}.</p>
        <Link className="inline-block text-sm font-bold text-teal-800 underline" href={"/" + other + "#minna"}>
          Buka latihan Minna {book === "I" ? "II (26–50)" : "I (1–25)"}
        </Link>
      </article>
    </details>
  );
}
