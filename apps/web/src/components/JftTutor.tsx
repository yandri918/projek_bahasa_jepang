"use client";

import { useEffect, useRef, useState } from "react";
import { JFT_PRACTICE_QUESTIONS as bank, type JftQuestion } from "@/data/jftBasicData";
import type { JftTrialQuestion } from "@/data/jftIrodoriTrialExam";
import { diagnosticIds } from "@/lib/jftDiagnostic";
import { byId } from "@/lib/jftAdaptive";

type Props = { question: JftQuestion | JftTrialQuestion; picked?: string };

const chip = "rounded-xl border border-[#08665B]/30 bg-white px-3 py-2 text-xs font-semibold text-[#08665B] hover:bg-[#E6F4EF] disabled:opacity-50";

function similarQuestion(q: Props["question"]) {
  const skill = byId.get(q.id)?.competency.skill;
  const candidates = bank.filter(x => x.section === q.section && x.id !== q.id &&
    !diagnosticIds.has(x.id) && !x.showCouponTable &&
    (!q.contextJa || x.contextJa !== q.contextJa) &&
    (!q.audioScriptJa || x.audioScriptJa !== q.audioScriptJa) &&
    (!("stimulusId" in q && q.stimulusId) || x.stimulusId !== q.stimulusId));
  const direct = candidates.filter(x => x.competency.skill === skill);
  const pool = direct.length ? direct : candidates;
  const keywords = (("topicTag" in q ? q.topicTag : q.situation) + " " + q.promptId)
    .toLowerCase().split(/[^a-z]+/).filter(word => word.length >= 5);
  const matches = pool.filter(x => keywords.some(word => (x.situation + " " + x.promptId).toLowerCase().includes(word)));
  const source = matches.length ? matches : pool;
  return source[Math.floor(Math.random()*source.length)];
}

export function JftTutor({question, picked}: Props) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");
  const [pending, setPending] = useState(false);
  const [extra, setExtra] = useState<ReturnType<typeof similarQuestion>>();
  const [answer, setAnswer] = useState("");
  const [audioFailed, setAudioFailed] = useState(false);
  const request = useRef<AbortController | null>(null);
  const utterance = useRef<SpeechSynthesisUtterance | null>(null);
  useEffect(() => () => {
    request.current?.abort();
    if (utterance.current) window.speechSynthesis?.cancel();
  }, []);
  const why = !picked ? "Bagaimana cara menjawab soal ini?" : picked === question.correctAnswer ?
    "Mengapa jawaban saya benar?" : "Mengapa jawaban saya salah?";

  async function ask(prompt: string) {
    if (pending || !prompt.trim()) return;
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    setReply("");
    setMessage(prompt);
    try {
      const res = await fetch("/api/sensei", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({contextType:"jft_review", questionId:question.id, picked:picked ?? null, prompt}),
        signal: controller.signal,
      });
      if (res.status === 429) {
        setReply("Batas permintaan tercapai. Coba lagi sebentar lagi.");
        return;
      }
      if (!res.ok) throw new Error();
      const data = await res.json();
      if (data.mode !== "gemini" || typeof data.reason_id !== "string") throw new Error();
      setReply(data.reason_id);
    } catch {
      if (!controller.signal.aborted) setReply("AI belum tersedia. Ulasan dari bank soal — " + question.explanationId);
    } finally {
      if (!controller.signal.aborted) setPending(false);
    }
  }

  function listen() {
    if (!extra?.audioScriptJa) return;
    try {
      setAudioFailed(false);
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(extra.audioScriptJa);
      utterance.current = u;
      u.lang = "ja-JP";
      u.rate = 0.88;
      u.onend = () => { utterance.current = null; };
      u.onerror = e => { if (!["canceled","interrupted"].includes(e.error)) setAudioFailed(true); };
      window.speechSynthesis.speak(u);
    } catch { setAudioFailed(true); }
  }

  return <div className="mt-3 text-left text-sm text-[#192741]">
    <button type="button" className={chip} aria-expanded={open} onClick={() => setOpen(!open)}>
      {open ? "Tutup AI Sensei" : "Tanya AI Sensei"}
    </button>
    {open && <div className="mt-2 space-y-3 rounded-xl border border-[#08665B]/20 bg-white p-3">
      <p>Jawabanmu · <strong>{picked ?? "Kosong"}</strong>　Kunci · <strong>{question.correctAnswer}</strong></p>
      <p className="text-xs">Pilih topik atau tulis pertanyaan. Soal dan pilihanmu akan disertakan saat bertanya ke AI.</p>
      <div className="flex flex-wrap gap-2">
        {[[why, why], ["Kosakata","Jelaskan kosakata penting dan cara bacanya."],
          ["Tata bahasa","Jelaskan pola tata bahasa yang relevan."],
          ["Bandingkan pilihan","Bandingkan semua pilihan dan jelaskan perbedaannya."],
          ["Contoh kalimat","Berikan dua contoh kalimat tambahan."]].map(([label, prompt]) =>
          <button type="button" key={label} className={chip} disabled={pending} onClick={() => ask(prompt)}>{label}</button>)}
      </div>
      <form className="flex flex-wrap gap-2" onSubmit={e => {e.preventDefault(); void ask(message.trim());}}>
        <input className="min-w-0 flex-1 rounded-xl border px-3 py-2" aria-label="Pertanyaan tentang soal ini"
          placeholder="Tulis pertanyaanmu…" maxLength={400} value={message} disabled={pending}
          onChange={e => setMessage(e.target.value)} />
        <button className={chip} disabled={pending || !message.trim()}>Kirim</button>
      </form>
      <p role="status" className="whitespace-pre-line">{pending ? "Sensei sedang menjawab…" : reply}</p>
      <button type="button" className={chip} onClick={() => {
        setExtra(similarQuestion(question)); setAnswer(""); setAudioFailed(false);
      }}>Latihan serupa dari bank soal</button>
      {extra && <div className="space-y-2 rounded-xl bg-[#FAF8F3] p-3">
        <div lang="ja" className="space-y-2">
          {extra.visualEmoji && <p>{extra.visualEmoji} {extra.visualCaptionJa}</p>}
          {extra.contextJa && <p className="whitespace-pre-line">{extra.contextJa}</p>}
          {extra.audioScriptJa && <button type="button" className={chip} onClick={listen}>音声を聞く</button>}
          {audioFailed && <p>音声を再生できません。</p>}
          <strong className="block">{extra.promptJa}</strong>
          {extra.options.map(o => <button key={o} type="button" className={chip + " block w-full text-left"}
            aria-pressed={answer===o} disabled={!!answer} onClick={()=>setAnswer(o)}>{o}</button>)}
        </div>
        {answer && <div role="status">
          <p>{answer === extra.correctAnswer ? "Benar" : "Belum tepat"} · Jawabanmu {answer} · Kunci {extra.correctAnswer}</p>
          {extra.audioScriptJa && <p lang="ja">{extra.audioScriptJa}</p>}
          <p>{extra.explanationId}</p>
        </div>}
      </div>}
    </div>}
  </div>;
}
