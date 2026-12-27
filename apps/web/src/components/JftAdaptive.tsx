"use client";
import { useLearning } from "@/components/LearningProvider";
import { JftTutor } from "./JftTutor";

import { useEffect, useState } from "react";
import { JFT_SECTION_GUIDES, type JftSectionId } from "@/data/jftBasicData";
import { JFT_COUPON_TABLE_ITEMS } from "@/data/jftPdfPackKaiwaDokkai";
import { restoreDiagnostic } from "@/lib/jftDiagnostic";
import { byId, evidence, historyKey, nextAdaptive, readAttempts, recordAttempt, type Attempt } from "@/lib/jftAdaptive";

const button = "rounded-xl bg-[#08665B] px-4 py-3 font-bold text-white disabled:opacity-40";
const size = 10;
type Props = { focusId: string; account: string; section?: JftSectionId; diagnostic: () => void };

export function JftAdaptive({account, section, diagnostic, focusId}: Props) {
  const learning = useLearning();
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [session, setSession] = useState<Attempt[]>([]);
  const [item, setItem] = useState<ReturnType<typeof nextAdaptive>>();
  const [choice, setChoice] = useState("");
  const [checked, setChecked] = useState(false);
  const [error, setError] = useState(false);
  const [audioError, setAudioError] = useState(false);
  useEffect(() => {
    let data: Attempt[] = [];
    try {
      data = evidence(restoreDiagnostic(learning.getItem("jft-diagnostic-v1:" + account)),
        readAttempts(learning.getItem(historyKey(account))));
    } catch { setError(true); }
    setAttempts(data);
    setItem(nextAdaptive(data, [], section, focusId));
    return () => window.speechSynthesis?.cancel();
  }, [account, section, focusId]);

  const q = item?.q;
  function check() {
    if (!q || !choice || checked) return;
    const answer = { id:q.id, correct:choice === q.correctAnswer };
    setSession([...session, answer]);
    setAttempts([...attempts, answer]);
    setChecked(true);
    try { recordAttempt(learning, account, answer); } catch { setError(true); }
  }
  function advance(restart = false) {
    window.speechSynthesis?.cancel();
    const current = restart ? [] : session;
    if (restart) setSession([]);
    setItem(current.length === size ? null : nextAdaptive(attempts, current, section));
    setChoice("");
    setChecked(false);
    setAudioError(false);
  }
  function play() {
    if (!q?.audioScriptJa) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(q.audioScriptJa);
      u.lang = "ja-JP";
      u.rate = 0.88;
      u.onerror = e => { if (!["canceled","interrupted"].includes(e.error)) setAudioError(true); };
      window.speechSynthesis.speak(u);
    } catch { setAudioError(true); }
  }
  const groups = new Map<string, Attempt[]>();
  for (const a of session) {
    const question = byId.get(a.id)!;
    const label = JFT_SECTION_GUIDES.find(s=>s.id===question.section)?.jpTitle + " · " + question.competency.label;
    groups.set(label, [...(groups.get(label) ?? []), a]);
  }
  return <section className="space-y-4 rounded-3xl border border-[#E6DFD8] bg-white p-5 text-sm text-[#192741] sm:p-7">
    <h2 className="text-xl font-bold">Latihan adaptif · {section ? JFT_SECTION_GUIDES.find(s => s.id === section)?.jpTitle : "Semua bagian"}</h2>
    <p className="text-xs">{error ? "Riwayat tidak bisa disimpan. Latihan tetap berjalan dalam sesi ini." :
      "Riwayat jawaban tersimpan di browser ini. Keluar dari menu akan mengakhiri sesi."}</p>
    {item === undefined && <p>Menyiapkan soal…</p>}
    {item && q && <>
      <div className="flex items-center justify-between font-bold text-[#08665B]">
        <span>{JFT_SECTION_GUIDES.find(s => s.id === q.section)?.jpTitle}</span>
        <span>問題 {session.length + (checked ? 0 : 1)} / {size}</span>
      </div>
      <progress aria-label="Soal diperiksa" className="w-full accent-[#08665B]" max={size} value={session.length}/>
      <div lang="ja" className="space-y-3 text-base">
        {q.visualEmoji && <p><span className="text-3xl">{q.visualEmoji}</span> {q.visualCaptionJa}</p>}
        {q.contextJa && <p className="whitespace-pre-line rounded-xl bg-[#FAF8F3] p-4 leading-loose">{q.contextJa}</p>}
        {q.showCouponTable && <ul className="grid gap-2 text-xs sm:grid-cols-2">{JFT_COUPON_TABLE_ITEMS.map(c =>
          <li key={c.num}>{c.num} {c.item} · {c.discount} · {c.period}</li>)}</ul>}
        {q.audioScriptJa && <button className={button} onClick={play}>音声を聞く</button>}
        {audioError && <p role="alert">音声を再生できません。日本語の音声設定を確認してください。</p>}
        <p className="font-bold" aria-live="polite">{q.promptJa}</p>
        {q.options.map(o => <button key={o} disabled={checked} aria-pressed={choice===o}
          className="block w-full rounded-xl border border-[#E6DFD8] p-3 text-left aria-pressed:border-[#08665B] aria-pressed:bg-[#E6F4EF]"
          onClick={()=>setChoice(o)}>{o}</button>)}
      </div>
      {!checked ? <button className={button} disabled={!choice} onClick={check}>答えと解説を見る</button> :
        <div className="space-y-2 rounded-xl bg-[#FAF8F3] p-4" role="status">
          <h3 className="font-bold">{choice === q.correctAnswer ? "Benar" : "Belum tepat"} · {q.competency.label}</h3>
          <p>{item.total ? "Sebelum soal ini, kamu menjawab " + item.correct + " dari " + item.total + " soal terakhir dengan benar pada kompetensi ini." : "Soal ini membantu mengukur kemampuan yang belum tercatat."}</p>
          {q.audioScriptJa && <p lang="ja">{q.audioScriptJa}</p>}
          <p>{q.promptId}</p><strong>Kunci jawaban · {q.correctAnswer}</strong>
          <p>{q.explanationId}</p><p>{q.distractorNote}</p>
          <JftTutor key={q.id} question={q} picked={choice} />
          <button className={button} onClick={()=>advance()}>{session.length === size ? "Lihat hasil" : "Soal berikutnya"}</button>
        </div>}
    </>}
    {item === null && <>
      <h3 className="font-bold">Hasil sesi · {session.filter(a=>a.correct).length}/{session.length} benar</h3>
      {[...groups].map(([label, rows]) => <p key={label}>{label} · {rows.filter(a=>a.correct).length}/{rows.length} benar</p>)}
      <p>Sesi berikutnya menyesuaikan latihan dengan lima jawaban terakhir per kompetensi.</p>
      <button className={button} onClick={()=>advance(true)}>Mulai sesi berikutnya</button>
    </>}
    <button className="block font-bold text-[#08665B]" onClick={diagnostic}>Buka Tes Diagnostik</button>
  </section>;
}
