"use client";
import { useLearning } from "@/components/LearningProvider";
import { JftTutor } from "./JftTutor";

import { useUser } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { JFT_SECTION_GUIDES, type JftSectionId } from "@/data/jftBasicData";
import { diagnosticItems, diagnosticResults, restoreDiagnostic, startDiagnostic, type Diagnostic } from "@/lib/jftDiagnostic";

import { recommendIrodori } from "@/lib/jftRecommendations";
import type { IrodoriLesson } from "@/data/irodoriA2Data";

type Props = {
  adaptive: (section: JftSectionId) => void;
  practice: (section: JftSectionId, excluded: string[]) => void;
  doneLessons: string[];
  study: (lesson: IrodoriLesson, questionId: string) => void;
};
const primary = "rounded-xl bg-[#08665B] px-4 py-3 text-sm font-bold text-white disabled:opacity-40";
const secondary = "rounded-xl border border-[#08665B] px-4 py-3 text-sm font-bold text-[#08665B] disabled:opacity-40";
const names = { moji_goi: "Huruf & kosakata", kaiwa: "Percakapan", choukai: "Menyimak", dokkai: "Membaca" };

export function JftDiagnostic(props: Props) {
  const { user, isLoaded } = useUser();
  if (!isLoaded) return <p>Memuat tes diagnostik…</p>;
  const storageKey = "jft-diagnostic-v1:" + (user?.id ?? "guest");
  return <Session key={storageKey} storageKey={storageKey} {...props} />;
}

function Session({ storageKey, practice, doneLessons, study, adaptive }: Props & { storageKey: string }) {
  const learning = useLearning();
  const [test, setTest] = useState<Diagnostic | null>(null);
  const [ready, setReady] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [confirm, setConfirm] = useState(false);
  useEffect(() => {
    try { setTest(restoreDiagnostic(learning.getItem(storageKey))); }
    catch { setSaveError(true); }
    setReady(true);
  }, [storageKey]);

  const index = test?.index;
  const done = test?.done;
  useEffect(() => {
    setAudioError(false);
    return () => { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); };
  }, [index, done]);

  function save(next: Diagnostic) {
    setTest(next);
    try { learning.setItem(storageKey, JSON.stringify(next)); setSaveError(false); }
    catch { setSaveError(true); }
  }

  function play(text: string) {
    setAudioError(false);
    try {
      window.speechSynthesis.cancel();
      const voice = new SpeechSynthesisUtterance(text);
      voice.lang = "ja-JP";
      voice.rate = 0.88;
      voice.onerror = e => {
        if (!["canceled","interrupted"].includes(e.error)) setAudioError(true);
      };
      window.speechSynthesis.speak(voice);
    } catch { setAudioError(true); }
  }

  if (!ready) return <p>Memuat progres…</p>;
  const items = test ? diagnosticItems(test) : [];
  const q = test && items[test.index];
  const sections = test?.done ? diagnosticResults(test) : [];
  const priorities = sections.filter(s => s.priority);
  const recommendations = recommendIrodori(sections, doneLessons);
  const answered = test ? Object.keys(test.answers).length : 0;
  return (
    <section className="space-y-5 rounded-3xl border border-[#E6DFD8] bg-white p-5 text-[#192741] sm:p-7">
      <header>
        <p className="text-xs font-bold uppercase tracking-widest text-[#08665B]">Tes diagnostik JFT-Basic</p>
        <h2 className="mt-2 text-xl font-bold" aria-live="polite">
          {!test ? "Mulai dari kemampuanmu sekarang" : test.done
            ? "Hasil diagnostik · " + sections.reduce((sum,s) => sum+s.correct,0) + "/20 benar"
            : JFT_SECTION_GUIDES.find(g => g.id === items[test.index].section)?.jpTitle + " · 問題 " + (test.index+1) + "/20"}
        </h2>
        <p className="mt-1 text-xs" role="status">{saveError ? "Penyimpanan gagal. Jangan tutup halaman selama tes." :
          "Progres dan hasil terakhir disimpan di browser ini."}</p>
      </header>
      {!test && <>
        <p className="max-w-xl text-sm leading-relaxed">Kerjakan 20 soal tanpa batas waktu, masing-masing lima untuk kosakata, percakapan, menyimak, dan membaca. Siapkan suara bahasa Jepang pada perangkat. Kamu bisa mengubah jawaban sebelum mengumpulkan tes.</p>
        <button className={primary} onClick={() => save(startDiagnostic())}>Mulai tes diagnostik</button>
      </>}
      {test && !test.done && q && <>
        <progress aria-label="Soal terjawab" value={answered} max={items.length} className="h-2 w-full accent-[#08665B]" />
        <p className="text-sm font-bold">回答済み {answered} / 20</p>
        {q.contextJa && <p lang="ja" className="whitespace-pre-line rounded-2xl bg-[#FAF8F3] p-4 text-lg leading-loose">{q.contextJa}</p>}
        <p className="font-semibold">{q.promptJa}</p>
        {q.audioScriptJa && <button className={secondary} onClick={() => play(q.audioScriptJa!)}>音声を聞く</button>}
        {audioError && <p role="alert">Audio gagal diputar. Periksa dukungan suara Jepang di browser, lalu coba lagi. Progres dapat dilanjutkan nanti.</p>}
        <div className="grid gap-2">
          {q.options.map((opt,i) => <button key={opt} aria-pressed={test.answers[q.id] === opt}
            onClick={() => save({...test, answers:{...test.answers,[q.id]:opt}})}
            className="rounded-xl border border-[#E6DFD8] p-3 text-left aria-pressed:border-[#08665B] aria-pressed:bg-[#E6F4EF]">
            <span className="mr-3 font-bold text-[#08665B]">{String.fromCharCode(65+i)}</span>{opt}
          </button>)}
        </div>
        <div className="flex flex-wrap justify-between gap-2">
          <button className={secondary} disabled={!test.index} onClick={() => save({...test,index:test.index-1})}>Sebelumnya</button>
          {test.index < items.length-1 ?
            <button className={primary} disabled={!test.answers[q.id]} onClick={() => save({...test,index:test.index+1})}>Berikutnya</button> :
            <button className={primary} disabled={answered !== items.length} onClick={() => save({...test,done:true})}>Kumpulkan dan lihat hasil</button>}
        </div>
      </>}
      {test?.done && <>
        <p className="text-sm">{priorities.length ? "Prioritas latihan berikutnya — " + priorities.map(s => names[s.id]).join(", ") : "Semua jawaban benar. Lanjutkan dengan latihan atau simulasi ujian berbasis komputer."} Hasil ini hanya menggambarkan sampel soal latihan dan tidak menentukan kelulusan.</p>
        {recommendations.length > 0 && (
          <section className="space-y-3 rounded-2xl bg-[#F1F7F5] p-4">
            <h3 className="text-lg font-bold text-[#08665B]">Rekomendasi Irodori A2</h3>
            <p className="text-sm">Mulai dari bagian terlemah. Bab yang terkait dengan beberapa kesalahan didahulukan.</p>
            <div className="grid gap-3 md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
              {recommendations.slice(0,3).map(({lesson, activities, completed}) => (
                <article key={lesson.id} className="flex flex-col gap-3 rounded-xl bg-white p-4">
                  <p className="text-xs font-bold text-[#08665B]">{lesson.book} · Bab {lesson.lessonNumber} · {activities.length} soal keliru</p>
                  <h4 className="font-bold">{lesson.titleId}</h4>
                  <ul className="mb-2 space-y-2 text-sm">
                    {activities.map(({section,task}) => <li key={task}><strong>{names[section]}</strong> · {task}</li>)}
                  </ul>
                  <button className={primary + " mt-auto"} onClick={() => study(lesson, activities[0].questionId)}>
                    {completed ? "Ulangi" : "Pelajari"} bab {lesson.lessonNumber}
                  </button>
                </article>
              ))}
            </div>
            {recommendations.length > 3 && <details>
              <summary className="cursor-pointer text-sm font-bold">Lihat {recommendations.length-3} bab lainnya</summary>
              {recommendations.slice(3).map(({lesson,activities}) =>
                <button key={lesson.id} onClick={() => study(lesson, activities[0].questionId)} className="block w-full border-t py-3 text-left text-sm">
                  <strong>{lesson.book} · Bab {lesson.lessonNumber} · {lesson.titleId}</strong>
                  {activities.map(a => <span key={a.task} className="block">{a.task}</span>)}
                </button>)}
            </details>}
          </section>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          {sections.map(s => <article key={s.id} className="space-y-3 rounded-2xl border border-[#E6DFD8] p-4">
            <h3 className="font-bold">{names[s.id]} · {s.correct}/{s.total} ({s.percentage}%)</h3>
            {s.priority && <strong className="text-sm text-[#A9583E]">Prioritas latihan</strong>}
            <p className="text-sm">{JFT_SECTION_GUIDES.find(g => g.id === s.id)?.strategyTip}</p>
            {s.mistakes.map(m => <details key={m.id} className="rounded-xl bg-[#FAF8F3] p-3 text-sm">
              <summary className="cursor-pointer font-bold">{m.situation} · {m.promptId}</summary>
              <p lang="ja" className="my-2">{m.contextJa ?? m.audioScriptJa}</p>
              <p>Jawabanmu — {test.answers[m.id]}</p>
              <p className="font-bold text-[#08665B]">Kunci — {m.correctAnswer}</p>
              <p>{m.explanationId}</p><p>{m.distractorNote}</p>
              <JftTutor question={m} picked={test.answers[m.id]} />
            </details>)}
            {s.correct > 0 && <details>
              <summary className="cursor-pointer text-sm font-bold">Ulas jawaban benar ({s.correct})</summary>
              {items.filter(m => m.section === s.id && test.answers[m.id] === m.correctAnswer).map(m =>
                <div key={m.id} className="mt-2 rounded-xl bg-[#FAF8F3] p-3 text-sm">
                  <p lang="ja">{m.contextJa ?? m.audioScriptJa}</p>
                  <p lang="ja">{m.promptJa}</p>
                  <strong>{m.correctAnswer}</strong>
                  <p>{m.explanationId}</p>
                  <JftTutor question={m} picked={test.answers[m.id]} />
                </div>)}
            </details>}
            <div className="flex flex-wrap gap-2">
              <button className={s.priority ? primary : secondary} onClick={() => adaptive(s.id)}>Latihan adaptif · 10 soal</button>
              <button className={secondary} onClick={() => practice(s.id, test.ids)}>Paket 25 soal</button>
            </div>
          </article>)}
        </div>
        {confirm ? <div className="space-y-2">
          <p>Tes baru menggantikan hasil terakhir. Lanjutkan?</p>
          <button className={primary} onClick={() => { save(startDiagnostic(test)); setConfirm(false); }}>Ya, mulai tes baru</button>{" "}
          <button className={secondary} onClick={() => setConfirm(false)}>Batal</button>
        </div> : <button className={secondary} onClick={() => setConfirm(true)}>Ulangi tes diagnostik</button>}
      </>}
    </section>
  );
}
