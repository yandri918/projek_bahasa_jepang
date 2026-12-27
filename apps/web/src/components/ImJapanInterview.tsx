"use client";

import { useEffect, useRef, useState } from "react";
import { Mic, Volume2 } from "lucide-react";
import { interviewQuestions } from "@/data/imJapanInterview";

const topics = Array.from(new Set(interviewQuestions.map(q => q.topic)));
const field = "mt-1 block w-full min-w-0 rounded-xl border border-stone-300 bg-white p-3 text-base";
const button = "inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2 font-semibold hover:bg-stone-50 disabled:opacity-50";
type Lang = "id" | "ja";
type Dictation = {
  lang: string;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: (e: {results: ArrayLike<ArrayLike<{transcript: string}>>}) => void;
  onerror: () => void;
  onend: () => void;
};

export function ImJapanInterview({onExam}: {onExam:(active:boolean)=>void}) {
  const [index, setIndex] = useState(0);
  const [lang, setLang] = useState<Lang>("id");
  const [drafts, setDrafts] = useState<Record<string,string>>({});
  const [feedback, setFeedback] = useState<{reason:string; correction?:string; ai:boolean} | null>(null);
  const [loading,setLoading] = useState(false);
  const [recording,setRecording] = useState(false);
  const [notice,setNotice] = useState("");
  const request = useRef<AbortController|null>(null);
  const microphone = useRef<Dictation|null>(null);
  const question = interviewQuestions[index];
  const prompt = lang === "id" ? question.idText : question.ja;
  const key = lang + question.id;
  const answer = drafts[key] ?? "";
  const locale = lang === "id" ? "id-ID" : "ja-JP";
  const count = interviewQuestions.filter(q => drafts[lang + q.id]?.trim()).length;
  const busy = loading || recording;

  useEffect(() => {
    onExam(Object.values(drafts).some(d => d.trim().length > 0) || recording);
  }, [drafts, recording, onExam]);

  useEffect(() => () => {
    request.current?.abort();
    const current = microphone.current;
    microphone.current = null;
    current?.abort();
    window.speechSynthesis?.cancel();
  }, []);

  function navigate(next:number, language: Lang = lang) {
    window.speechSynthesis?.cancel();
    setIndex(next);
    setLang(language);
    setNotice("");
    setFeedback(null);
  }

  function edit(value:string) {
    setFeedback(null);
    setDrafts(old => ({...old, [key]:value.slice(0,1200)}));
  }

  function listen() {
    setNotice("");
    if (!window.speechSynthesis) return setNotice("Pemutar suara tidak tersedia. Baca pertanyaan di atas.");
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(prompt);
    speech.lang = locale;
    speech.rate = 0.9;
    speech.onerror = e => {
      if (e.error !== "canceled" && e.error !== "interrupted") setNotice("Suara untuk bahasa ini belum tersedia di perangkat.");
    };
    window.speechSynthesis.speak(speech);
  }

  function dictate() {
    if (microphone.current) {
      microphone.current.stop();
      return;
    }
    const browser = window as typeof window & {
      SpeechRecognition?: new () => Dictation;
      webkitSpeechRecognition?: new () => Dictation;
    };
    const Speech = browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    if (!Speech) return setNotice("Dikte tidak didukung di peramban ini. Silakan ketik jawaban.");
    setNotice("");
    window.speechSynthesis?.cancel();
    try {
      const mic = new Speech();
      microphone.current = mic;
      mic.lang = locale;
      mic.onresult = event => {
        if (microphone.current !== mic) return;
        const transcript = event.results[0]?.[0]?.transcript;
        if (transcript) edit([answer.trim(),transcript].filter(Boolean).join(lang === "ja" ? "" : " "));
      };
      mic.onerror = () => {
        if (microphone.current === mic) setNotice("Suara tidak terbaca. Periksa izin mikrofon atau ketik jawaban.");
      };
      mic.onend = () => {
        if (microphone.current === mic) {
          microphone.current = null;
          setRecording(false);
        }
      };
      setRecording(true);
      mic.start();
    } catch {
      setRecording(false);
      microphone.current = null;
      setNotice("Mikrofon tidak tersedia. Silakan ketik jawaban.");
    }
  }

  async function evaluate() {
    if (busy || !answer.trim()) return;
    const controller = new AbortController();
    request.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 21000);
    setLoading(true);
    setFeedback(null);
    setNotice("");
    try {
      const response = await fetch("/api/sensei", {
        method: "POST", headers: {"Content-Type":"application/json"}, signal:controller.signal,
        body: JSON.stringify({contextType:"im_interview",questionId:question.id,scenario:lang,prompt:answer.trim()}),
      });
      const data = await response.json();
      if (!response.ok || data.mode !== "gemini" || !data.reason_id) throw Error();
      setFeedback({reason:data.reason_id,correction:data.corrected_ja,ai:true});
    } catch {
      setFeedback({reason:question.tip,ai:false});
    } finally {
      window.clearTimeout(timeout);
      setLoading(false);
      request.current = null;
    }
  }

  return <section className="space-y-4 rounded-3xl border border-[#E6DFD8] bg-white p-4 sm:p-6">
    <div className="flex flex-wrap items-center justify-between gap-2">
      <h2 className="text-xl font-bold">Simulasi wawancara IM Japan</h2>
      <span className="rounded-xl bg-[#EAF4F0] px-3 py-2 text-xs font-semibold text-[#08665B]">{count}/{interviewQuestions.length} dijawab · {lang === "id" ? "Indonesia" : "Jepang"}</span>
    </div>
    <div className="grid items-end gap-3 sm:grid-cols-2">
      <label className="min-w-0 font-semibold">Topik
        <select className={field} value={question.topic} disabled={busy}
          onChange={e=>navigate(interviewQuestions.findIndex(q=>q.topic === e.target.value))}>
          {topics.map(topic=><option key={topic}>{topic}</option>)}
        </select>
      </label>
      <label className="font-semibold">Bahasa wawancara
        <select className={field} value={lang} disabled={busy} onChange={e=>navigate(index,e.target.value as Lang)}>
          <option value="id">Bahasa Indonesia</option><option value="ja">Bahasa Jepang</option>
        </select>
      </label>
    </div>
    <div className="rounded-2xl bg-[#FAF9F5] p-4">
      <p className="text-xs font-bold text-[#A9583E]">Pertanyaan {index+1} dari {interviewQuestions.length}</p>
      <h3 lang={lang} className="my-2 text-lg font-bold" aria-live="polite">{prompt}</h3>
      <div className="flex flex-wrap items-center gap-3">
        <button className={button} disabled={recording} onClick={listen} type="button"><Volume2 className="size-4"/>Dengar pertanyaan</button>
        {lang === "ja" && <details key={question.id}><summary className="cursor-pointer font-semibold text-[#08665B]">Lihat arti</summary>{question.idText}</details>}
      </div>
    </div>
    <label className="block font-semibold">Jawaban Anda
      <textarea className={field} lang={lang} rows={4} maxLength={1200} value={answer}
        placeholder={lang === "ja" ? "日本語で答えてください。" : "Ceritakan pengalaman Anda dengan kata-kata sendiri."}
        readOnly={busy} onChange={e=>edit(e.target.value)}/>
    </label>
    <p className="text-xs text-stone-600">Draf tersimpan selama panel ini terbuka. Dikte memakai layanan suara peramban. Ketika Anda meminta evaluasi, teks jawaban dikirim ke AI. Hindari data pribadi.</p>
    <div className="flex flex-wrap gap-2">
      <button className={button} type="button" disabled={loading || (!recording && answer.length>=1200)} onClick={dictate}>
        <Mic className="size-4"/>{recording ? "Akhiri dikte" : "Jawab dengan suara"}
      </button>
      <button type="button" className="rounded-xl bg-[#08665B] px-4 py-2 font-semibold text-white disabled:opacity-50"
        disabled={busy || !answer.trim()} onClick={evaluate}>{loading ? "Meninjau jawaban…" : "Minta evaluasi AI"}</button>
    </div>
    {notice && <p role="status">{notice}</p>}
    {feedback && <div role="status" className="space-y-1 rounded-xl bg-[#EAF4F0] p-4">
      <strong>{feedback.ai ? "Umpan balik AI" : "AI belum tersedia. Gunakan panduan latihan ini."}</strong>
      <p className="whitespace-pre-line">{feedback.reason}</p>
      {feedback.correction && <p lang="ja" className="text-base">{feedback.correction}</p>}
    </div>}
    <details key={key}><summary className="cursor-pointer font-semibold text-[#08665B]">Petunjuk menjawab</summary><p>{question.tip}</p></details>
    <div className="flex flex-wrap justify-between gap-2">
      <button type="button" className={button} disabled={busy || !index} onClick={()=>navigate(index-1)}>Sebelumnya</button>
      <button type="button" className={button} disabled={busy} onClick={()=>navigate((index+1)%interviewQuestions.length)}>
        {index === interviewQuestions.length-1 ? "Kembali ke awal" : "Pertanyaan berikutnya"}
      </button>
    </div>
  </section>;
}
