"use client";
import { JftTutor } from "./JftTutor";

import React, { useMemo, useState } from "react";
import {
  Award,
  CheckCircle2,
  Eye,
  RotateCcw,
  Volume2,
  XCircle,
} from "lucide-react";
import { JFT_SIMULATION_TARGET, summarizeJftSections } from "@/lib/jftCbtScoring";
import type { JftSectionId } from "@/data/jftBasicData";
import { JFT_IRODORI_TRIAL_EXAM } from "@/data/jftIrodoriTrialExam";

const SECTIONS: ReadonlyArray<{
  id: JftSectionId;
  label: string;
  range: string;
}> = [
  { id: "moji_goi", label: "1. Huruf dan Kosakata", range: "No. 1–15" },
  { id: "kaiwa", label: "2. Percakapan dan Ungkapan", range: "No. 16–30" },
  { id: "choukai", label: "3. Menyimak (Audio)", range: "No. 31–45" },
  { id: "dokkai", label: "4. Membaca (Bacaan)", range: "No. 46–60" },
];

function speakJapanese(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  u.rate = 0.88;
  window.speechSynthesis.speak(u);
}

export function JftIrodoriTrialPanel() {
  const [section, setSection] = useState<JftSectionId>("moji_goi");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [showScripts, setShowScripts] = useState<Record<string, boolean>>({});

  const visibleQuestions = useMemo(
    () => JFT_IRODORI_TRIAL_EXAM.filter((q) => q.section === section),
    [section]
  );

  const answeredCount = Object.keys(answers).length;
  const totalCount = JFT_IRODORI_TRIAL_EXAM.length;

  const scoreSummary = useMemo(() => {
    const sections = summarizeJftSections(JFT_IRODORI_TRIAL_EXAM, answers);
    const correct = sections.reduce((sum, section) => sum + section.correct, 0);
    const scale250 = Math.round((correct / totalCount) * 250);
    return { correct, scale250, sections, targetReached: scale250 >= JFT_SIMULATION_TARGET };
  }, [answers, totalCount]);

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setShowScripts({});
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="rounded-3xl border border-[#08665B]/25 bg-[#FAF9F5] p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-0.5 text-[11px] font-bold text-[#08665B]">
              <Award className="h-3.5 w-3.5" /> Kumpulan Soal Terpisah · Berbasis Irodori A2
            </span>
            <h2 className="mt-2 text-xl font-bold text-[#141413]">
              JFT-Basic A2 — Trial Exam Lengkap (60 Soal · 4 Bagian)
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#192741]/75">
              Paket ujian terpisah dari bank latihan umum agar fokus seperti ujian asli: 15 Huruf dan Kosakata,
              15 Percakapan, 15 Menyimak (Audio TTS ja-JP), dan 15 Membaca (poster, tabel, email). Target internal AI Sensei adalah {JFT_SIMULATION_TARGET}/250 poin. Skor Simulasi dihitung dari proporsi jawaban benar dikali 250.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-2xl border border-[#E6DFD8] bg-white px-4 py-2 text-center">
              <div className="text-[10px] font-bold text-[#192741]/55 uppercase">Terjawab</div>
              <div className="text-base font-black text-[#08665B]">
                {answeredCount} / {totalCount}
              </div>
            </div>
            {!submitted ? (
              <button
                type="button"
                onClick={() => setSubmitted(true)}
                className="rounded-2xl bg-[#08665B] px-4 py-3 text-xs font-bold text-white shadow-xs hover:bg-[#065249]"
              >
                Lihat Skor Simulasi
              </button>
            ) : (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 rounded-2xl bg-[#141413] px-4 py-3 text-xs font-bold text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Ulangi Trial Exam
              </button>
            )}
          </div>
        </div>

        {submitted && (
          <div
            className={`mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-4 ${
              scoreSummary.targetReached
                ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                : "border-amber-300 bg-amber-50 text-amber-900"
            }`}
          >
            <div>
              <p className="text-sm font-black">
                Skor Simulasi Irodori {scoreSummary.scale250} / 250 Poin (Benar{" "}
                {scoreSummary.correct}/{totalCount})
              </p>
              <p className="text-xs">
                Target internal {JFT_SIMULATION_TARGET}/250. Skor latihan ini tidak menentukan kelulusan JFT-Basic.
              </p>
            </div>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-black shadow-xs">
              {scoreSummary.targetReached ? "Target internal tercapai" : "Target internal belum tercapai"}
            </span>
            <div className="w-full">
              <h3 className="text-sm font-bold">Penguasaan per bagian</h3>
              <p className="text-xs">Persentase jawaban benar dari seluruh soal, termasuk soal kosong.</p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {scoreSummary.sections.map((sec) => (
                  <div key={sec.id} className="rounded-xl bg-white p-3 text-xs text-[#192741]">
                    <p className="font-bold">{sec.label}</p>
                    <strong className="text-xl">{sec.percentage}%</strong>
                    <p>Benar {sec.correct} / {sec.total} soal</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4-Section Switcher */}
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {SECTIONS.map((s) => {
            const secQs = JFT_IRODORI_TRIAL_EXAM.filter((q) => q.section === s.id);
            const secDone = secQs.filter((q) => Boolean(answers[q.id])).length;
            const active = section === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSection(s.id)}
                className={`rounded-2xl border p-3 text-left transition ${
                  active
                    ? "border-[#08665B] bg-[#08665B] text-white"
                    : "border-[#E6DFD8] bg-white text-[#141413] hover:border-[#08665B]/45"
                }`}
              >
                <div className="text-xs font-bold">{s.label}</div>
                <div className="mt-0.5 text-[11px] opacity-80">
                  {s.range} · {secDone}/{secQs.length} diisi
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Questions List for Active Section */}
      <div className="space-y-4">
        {visibleQuestions.map((q) => {
          const picked = answers[q.id];
          const isCorrect = submitted && picked === q.correctAnswer;
          const scriptVisible = Boolean(showScripts[q.id]) || submitted;

          return (
            <div
              key={q.id}
              className="rounded-3xl border border-[#E6DFD8] bg-white p-5 shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="rounded-full bg-[#F5F0E8] px-3 py-0.5 font-bold text-[#A9583E]">
                  問題 {q.number} {submitted && q.topicTag}
                </span>
                {submitted && (
                  <span
                    className={`font-bold ${
                      isCorrect ? "text-emerald-700" : "text-red-700"
                    }`}
                  >
                    {isCorrect ? "✓ Benar" : "✗ Kurang Tepat"}
                  </span>
                )}
              </div>

              {q.visualEmoji && (
                <div className="mt-3 flex items-center gap-3 rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-2xl shadow-xs">
                    {q.visualEmoji}
                  </div>
                  <p className="text-xs text-[#192741]/80">{submitted && q.visualCaptionId}</p>
                </div>
              )}

              {q.audioScriptJa && (
                <div className="mt-3 rounded-2xl border border-[#08665B]/25 bg-[#08665B]/5 p-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => speakJapanese(q.audioScriptJa!)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#065249]"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> 音声を聞く
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setShowScripts((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="inline-flex items-center gap-1 rounded-xl border border-[#08665B]/30 bg-white px-3 py-2 text-xs font-bold text-[#08665B]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      {scriptVisible ? "スクリプトを隠す" : "スクリプトを見る"}
                    </button>
                  </div>
                  {scriptVisible && (
                    <p className="mt-2.5 rounded-xl bg-white p-3 text-xs leading-relaxed text-[#141413]">
                      {q.audioScriptJa}
                    </p>
                  )}
                </div>
              )}

              {q.contextJa && (
                <div className="mt-3 whitespace-pre-line rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 text-xs leading-relaxed text-[#141413]">
                  {q.contextJa}
                </div>
              )}

              <p className="mt-3 whitespace-pre-line text-sm font-bold text-[#141413]">
                {q.promptJa}
              </p>
              {submitted && <p className="mt-1 text-xs font-medium text-[#08665B]">{q.promptId}</p>}

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, idx) => {
                  const selected = picked === opt;
                  let cls =
                    "border-[#E6DFD8] bg-[#FAF9F5] text-[#141413] hover:border-[#08665B]/50";
                  if (submitted && opt === q.correctAnswer) {
                    cls = "border-emerald-500 bg-emerald-50 text-emerald-900 font-bold";
                  } else if (submitted && selected && opt !== q.correctAnswer) {
                    cls = "border-red-400 bg-red-50 text-red-900";
                  } else if (selected) {
                    cls = "border-[#08665B] bg-[#08665B] text-white font-bold";
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={submitted}
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${cls}`}
                    >
                      <span className="mr-1.5 font-bold">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div
                  className={`mt-3 flex items-start gap-2 rounded-xl p-3 text-xs ${
                    isCorrect
                      ? "bg-emerald-50 text-emerald-900"
                      : "bg-amber-50 text-amber-900"
                  }`}
                >
                  {isCorrect ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                  )}
                  <div>
                    <p className="font-bold">Jawaban Benar: {q.correctAnswer}</p>
                    <p className="mt-0.5">{q.explanationId}</p>
                    <JftTutor question={q} picked={picked} />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
