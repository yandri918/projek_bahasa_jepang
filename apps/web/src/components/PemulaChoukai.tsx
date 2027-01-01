"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Headphones, Square } from "lucide-react";
import { pemulaChoukai as questions } from "@/data/pemulaChoukai";

const primary = "rounded-xl bg-teal-800 px-5 py-3 text-sm font-bold text-white hover:bg-teal-900";

export function PemulaChoukai() {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [playing, setPlaying] = useState(false);
  const [slow, setSlow] = useState(true);
  const [showText, setShowText] = useState(false);
  const [failed, setFailed] = useState(false);
  const current = useRef<SpeechSynthesisUtterance | null>(null);
  const item = questions[index];
  const answer = answers[index];
  const score = answers.filter((a, i) => a === questions[i].correct).length;
  const done = answers.length === questions.length;

  useEffect(() => () => {
    if (current.current) {
      current.current = null;
      window.speechSynthesis.cancel();
    }
  }, []);

  function stop() {
    if (current.current) {
      current.current = null;
      window.speechSynthesis.cancel();
    }
    setPlaying(false);
  }

  function play() {
    if (playing) return stop();
    setFailed(false);
    try {
      const synth = window.speechSynthesis;
      const speech = new SpeechSynthesisUtterance(item.script);
      speech.lang = "ja-JP";
      speech.rate = slow ? 0.78 : 1;
      const voices = synth.getVoices();
      const japanese = voices.find(v => /^ja([-_]|$)/i.test(v.lang));
      if (japanese) speech.voice = japanese;
      else if (voices.length) throw new Error("No Japanese voice");
      current.current = speech;
      const finish = (event: SpeechSynthesisEvent) => {
        if (current.current !== speech) return;
        current.current = null;
        setPlaying(false);
        if (event.type === "error") setFailed(true);
      };
      speech.onend = finish;
      speech.onerror = finish;
      setPlaying(true);
      synth.speak(speech);
    } catch {
      current.current = null;
      setPlaying(false);
      setFailed(true);
    }
  }

  return (
    <section id="contoh-choukai" className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 text-[#192741] sm:p-7">
      <Link href="/pemula/choukai" className="block rounded-xl bg-[#192741] px-5 py-4 font-bold text-white hover:bg-teal-800">
        Buka 69 soal Choukai gratis →
        <span className="block text-sm font-normal text-white/85">Paket 2, 4, dan 5 · Rekaman Google Drive · Latihan mandiri</span>
      </Link>
      <header className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-xl font-extrabold">Choukai · {item.topic}</h2>
        <span className="text-sm font-semibold">Soal {index + 1} dari {questions.length}</span>
      </header>
      <progress aria-label="Soal dijawab" className="h-2 w-full accent-teal-700" max={questions.length} value={answers.length} />
      <div className="space-y-3 rounded-2xl bg-teal-50 p-4">
        <p className="font-bold">{item.prompt}</p>
        <div className="flex flex-wrap items-center gap-4">
          <button type="button" className={primary + " inline-flex items-center gap-2"} onClick={play}>
            {playing ? <Square size={17}/> : <Headphones size={17}/>}
            {playing ? "Hentikan" : "Putar audio"}
          </button>
          <label className="flex items-center gap-2 text-sm">
            <input className="accent-teal-800" type="checkbox" checked={slow} onChange={e => {stop(); setSlow(e.target.checked);}}/>
            Putar perlahan
          </label>
          {!answer && <button type="button" aria-expanded={showText} className="text-sm font-bold text-teal-900 underline" onClick={() => setShowText(!showText)}>
            {showText ? "Tutup transkrip" : "Lihat transkrip"}
          </button>}
        </div>
        {failed && <p role="alert" className="text-sm text-amber-900">Audio Jepang tidak tersedia. Aktifkan suara bahasa Jepang di perangkat atau gunakan transkrip.</p>}
        {(showText || answer) && <p lang="ja" className="text-lg leading-loose">{item.script}</p>}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {item.choices.map((choice, i) => (
          <button type="button" key={choice} disabled={!!answer} aria-pressed={answer === choice}
            onClick={() => {stop(); setAnswers([...answers, choice]);}}
            className={`rounded-xl border p-4 text-left font-semibold ${answer && choice === item.correct ? "border-teal-700 bg-teal-50 text-teal-900" : answer === choice ? "border-rose-500 bg-rose-50 text-rose-900" : "border-slate-200 enabled:hover:border-teal-700"}`}>
            {String.fromCharCode(65 + i)}. {choice}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {answer && <div className="space-y-3">
          <p className="font-bold">{answer === item.correct ? "Benar!" : "Jawaban yang tepat adalah " + item.correct + "."}</p>
          <p>{item.meaning}</p>
          <p className="text-sm text-slate-700">{item.hint}</p>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
            <strong>{done ? "Skor akhir" : "Jawaban benar"} {score}/{answers.length}</strong>
            <button type="button" className={primary} onClick={() => {
              stop(); setShowText(false); setFailed(false);
              if (done) setAnswers([]);
              setIndex(done ? 0 : index + 1);
            }}>{done ? "Ulangi latihan" : "Soal berikutnya"}</button>
          </div>
        </div>}
      </div>
    </section>
  );
}
