"use client";
import { SpeechPractice } from "./SpeechPractice";

import { useLearning } from "@/components/LearningProvider";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Play,
  Square,
  Volume2,
  XCircle,
} from "lucide-react";
import { AiDeepExplainPanel } from "@/components/AiDeepExplainPanel";
import { CHOUKAI_QUESTIONS, type ChoukaiQuestion } from "@/data/choukaiData";
import { recordMistake } from "@/lib/mistakeNotebook";

type JlptLevel = 5 | 4 | 3 | 2 | 1;

export function ChoukaiWorkspace() {
  const learning = useLearning();
  const [level, setLevel] = useState<JlptLevel>(5);
  const [idx, setIdx] = useState(0);
  const [rate, setRate] = useState<number>(1);
  const [audioError,setAudioError]=useState("");
  const [pause,setPause]=useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState<number>(-1);
  const [showTranscript, setShowTranscript] = useState(false);
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);

  const playback = useRef(0);
  const solved = useRef(new Set<string>());

  const levelQuestions = useMemo(
    () => CHOUKAI_QUESTIONS.filter((q) => q.jlptLevel === level),
    [level]
  );
  const current: ChoukaiQuestion | undefined = levelQuestions[idx];

  const stopAudio = () => {
    playback.current++;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setActiveLineIdx(-1);
  };

  useEffect(() => {
    const n=Number(new URLSearchParams(window.location.search).get("level"));
    if(Number.isInteger(n)&&n>=1&&n<=5)setLevel(n as JlptLevel);
    return () => {
      stopAudio();
    };
  }, []);

  useEffect(() => {
    stopAudio();
    setIdx(0);
    setPicked(null);
    setChecked(false);
    setShowTranscript(false);
    setScore(levelQuestions.filter(q=>solved.current.has(q.id)).length);
  }, [level]);

  const speakUtterance = (
    text: string,
    playbackRate: number,
    pitch: number
  ): Promise<void> =>
    new Promise((resolve) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) {
        resolve();
        return;
      }
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ja-JP";
      u.rate = playbackRate;
      u.pitch = pitch;
      u.onend = () => resolve();
      u.onerror = e => {
        if(e.error!=="canceled" && e.error!=="interrupted") {
          setAudioError("Audio gagal diputar. Periksa suara bahasa Jepang pada perangkat atau buka transkrip.");
          stopAudio();
        }
        resolve();
      };
      window.speechSynthesis.speak(u);
    });

  const playFullChoukai = async (q: ChoukaiQuestion) => {
    if (!("speechSynthesis" in window)) {setAudioError("Audio tidak tersedia. Buka transkrip untuk berlatih.");return;}
    stopAudio();
    setAudioError("");
    const session=playback.current;
    setIsPlaying(true);

    // 1. Opening question (like real JLPT Choukai)
    await speakUtterance(q.questionJa, rate, 1.0);
    if (session!==playback.current) return;

    // 2. Multi-speaker dialogue / monologue
    for (let i = 0; i < q.scriptLines.length; i++) {
      if (session!==playback.current) return;
      setActiveLineIdx(i);
      const line = q.scriptLines[i];
      const pitch =
        line.voiceRole === "female" ? 1.14 : line.voiceRole === "male" ? 0.86 : 1.0;
      await speakUtterance(line.ja, rate, pitch);
      if (pause && session===playback.current) {
        await new Promise(resolve=>setTimeout(resolve,Math.max(2500,line.ja.length*180/rate)));
      }
    }
    if (session!==playback.current) return;

    // 3. Closing question repeat
    setActiveLineIdx(-1);
    await speakUtterance(q.questionJa, rate, 1.0);
    if (session===playback.current) {
      setIsPlaying(false);
    }
  };

  const handlePick = (optIdx: number) => {
    if (!current || checked) return;
    setPicked(optIdx);
    setChecked(true);
    setShowTranscript(true);
    if (optIdx === current.correctIndex) {
      if(solved.current.has(current.id)) return;
      solved.current.add(current.id);
      setScore((s) => s + 1);
      learning.addXp(15);
    } else {
      recordMistake(learning, {
        id: `choukai:${current.id}`,
        source: "simulasi",
        jlptLevel: current.jlptLevel,
        categoryLabel: `Menyimak N${current.jlptLevel} · ${current.categoryLabel}`,
        promptJa: current.questionJa,
        promptSub: current.questionId,
        passageJa: current.scriptLines.map((l) => `${l.speaker}: ${l.ja}`).join("\n"),
        options: current.options,
        correctAnswer: current.options[current.correctIndex],
        lastWrongAnswer: current.options[optIdx],
        explanationId: current.explanationId,
      });
    }
  };

  const goTo = (nextIdx: number) => {
    stopAudio();
    setIdx(nextIdx);
    setPicked(null);
    setChecked(false);
    setShowTranscript(false);
  };

  if (!current) return null;

  return (
    <div className="space-y-5">
      {/* Header & Level Selector */}
      <div className="space-y-4 rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
              <Headphones className="h-3.5 w-3.5" />
              Latihan Menyimak (聴解・Choukai) JLPT N5–N1 · 25 Paket Audio Multi-Suara
            </div>
            <h2 className="mt-1.5 text-lg font-extrabold text-[#192741]">
              Latihan Mendengar (聴解) dengan Audio TTS &amp; Transkrip
            </h2>
            <p className="mt-0.5 text-xs text-[#192741]/65">
              Dengarkan pertanyaan pembuka → dialog antar pembicara → pertanyaan penutup seperti
              ujian JLPT asli. Transkrip otomatis terbuka setelah kamu menjawab.
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF8F3] px-3 py-1.5 text-xs font-bold text-[#08665B]">
            Skor N{level}: {score}/{levelQuestions.length}
          </div>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {([5, 4, 3, 2, 1] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              className={`rounded-2xl border py-2.5 text-center transition ${
                level === lvl
                  ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                  : "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50"
              }`}
            >
              <div className="text-sm font-extrabold">N{lvl}</div>
              <div
                className={`text-[10px] font-semibold ${
                  level === lvl ? "text-[#F6C48B]" : "text-[#192741]/60"
                }`}
              >
                5 soal
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Audio Player & Question Card */}
      <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[#08665B]/10 px-3 py-0.5 text-[11px] font-bold text-[#08665B]">
            N{level} · Soal {idx + 1}/{levelQuestions.length} · {current.categoryLabel}
          </span>
          <span className="text-xs font-semibold text-[#192741]/60">{current.situationId}</span>
        </div>

        {/* Audio Control Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-[#08665B] to-[#192741] p-4 text-white">
          <div className="flex items-center gap-2.5">
            {!isPlaying ? (
              <button
                type="button"
                onClick={() => void playFullChoukai(current)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F6C48B] px-4 py-2.5 text-xs font-extrabold text-[#192741] hover:bg-[#f2b874]"
              >
                <Play className="h-4 w-4 fill-current" /> Putar Audio Soal
              </button>
            ) : (
              <button
                type="button"
                onClick={stopAudio}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E77960] px-4 py-2.5 text-xs font-extrabold text-white"
              >
                <Square className="h-4 w-4 fill-current" /> Hentikan
              </button>
            )}
            <div className="text-xs text-white/85">
              {isPlaying
                ? activeLineIdx >= 0
                  ? `Memutar baris ${activeLineIdx + 1}/${current.scriptLines.length}...`
                  : "Membacakan pertanyaan..."
                : "Klik Putar untuk mendengarkan dialog"}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
            <span className="text-white/70">Kecepatan:</span>
            {[
              { label: "0.75x", val: 0.75 },
              { label: "1×", val: 1 },
              { label: "1.15×", val: 1.15 },
            ].map((sp) => (
              <button
                key={sp.label}
                type="button"
                onClick={() => {stopAudio();setRate(sp.val);}}
                className={`rounded-lg px-2 py-1 transition ${
                  rate === sp.val
                    ? "bg-white text-[#192741]"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                {sp.label}
              </button>
            ))}
            <label className="flex items-center gap-1 p-2">
              <input type="checkbox" checked={pause} onChange={e=>{stopAudio();setPause(e.target.checked);}}/>
              Jeda untuk menirukan
            </label>
            {audioError && <p role="alert">{audioError}</p>}
          </div>
        </div>

        {/* Question Prompt */}
        <div className="mt-5">
          <div className="text-base font-extrabold text-[#192741] sm:text-lg">
            {current.questionJa}
          </div>
          {checked && (
            <div className="mt-0.5 text-xs font-semibold text-[#08665B]">
              {current.questionId}
            </div>
          )}
        </div>

        {/* 4 Options */}
        <div
          className={`mt-4 grid gap-2.5 ${
            current.options.some((o) => o.length > 20) ? "grid-cols-1" : "sm:grid-cols-2"
          }`}
        >
          {current.options.map((opt, optIdx) => {
            const isPicked = picked === optIdx;
            let style =
              "border-[#192741]/15 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/60";
            if (checked && optIdx === current.correctIndex) {
              style = "border-[#08665B] bg-[#08665B]/12 text-[#08665B]";
            } else if (checked && isPicked && optIdx !== current.correctIndex) {
              style = "border-[#E77960] bg-[#E77960]/12 text-[#b8462c]";
            }
            return (
              <button
                key={optIdx}
                type="button"
                disabled={checked}
                onClick={() => handlePick(optIdx)}
                className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left text-sm font-bold transition ${style}`}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-black/8 text-xs font-extrabold">
                  {optIdx + 1}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        {/* Transcript Toggle */}
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setShowTranscript((p) => !p)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#192741]/70 hover:text-[#08665B]"
          >
            {showTranscript ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showTranscript ? "Sembunyikan Transkrip" : "Intip Transkrip Audio"}
          </button>

          {showTranscript && (
            <div className="mt-2.5 space-y-2 rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4">
              {current.scriptLines.map((line, i) => (
                <div
                  key={i}
                  className={`flex items-start justify-between gap-2 rounded-xl p-2.5 text-xs transition ${
                    activeLineIdx === i ? "bg-[#08665B]/12 ring-1 ring-[#08665B]" : "bg-white/85"
                  }`}
                >
                  <div>
                    <span className="inline-block rounded bg-[#192741] px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {line.speaker}
                    </span>
                    <div className="mt-1 text-sm font-bold text-[#192741]">{line.ja}</div>
                    {checked && (
                      <div className="mt-0.5 font-medium text-[#08665B]">{line.id}</div>
                    )}
                    {i===0 && <p className="mt-2 text-xs">Dengarkan lalu tirukan. Browser bisa mengirim audio ke layanan pengenalan suara. Aplikasi tidak menyimpan rekaman. Hasil membandingkan transkrip, termasuk perbedaan ejaan, tanpa menilai aksen atau intonasi.</p>}
                    <SpeechPractice key={current.id+i} text={line.ja} stop={stopAudio}/>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      void speakUtterance(
                        line.ja,
                        rate,
                        line.voiceRole === "female" ? 1.14 : line.voiceRole === "male" ? 0.86 : 1.0
                      )
                    }
                    className="shrink-0 rounded-lg bg-[#FAF8F3] p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                    title="Putar baris ini"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Feedback & Explanation */}
        {checked && (
          <div className="mt-5 space-y-3">
            <div
              className={`rounded-2xl border p-4 ${
                picked === current.correctIndex
                  ? "border-[#08665B]/30 bg-[#08665B]/10"
                  : "border-[#E77960]/35 bg-[#E77960]/10"
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-bold">
                {picked === current.correctIndex ? (
                  <>
                    <CheckCircle2 className="h-5 w-5 text-[#08665B]" />
                    <span className="text-[#08665B]">Benar! (+15 XP)</span>
                  </>
                ) : (
                  <>
                    <XCircle className="h-5 w-5 text-[#c9563c]" />
                    <span className="text-[#c9563c]">
                      Belum tepat. Kunci: ({current.correctIndex + 1}){" "}
                      {current.options[current.correctIndex]}
                    </span>
                  </>
                )}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#192741]">
                {current.explanationId}
              </p>
            </div>

            <AiDeepExplainPanel
              compact
              itemKind="bunpou"
              itemKey={`choukai-${current.id}`}
              title={`Menyimak N${level}: ${current.situationId}`}
              reading={current.questionJa}
              meaningId={current.explanationId}
              jlptLevel={level}
              extra={current.scriptLines.map((l) => `${l.speaker}: ${l.ja}`).join(" | ")}
            />
          </div>
        )}

        {/* Prev / Next */}
        <div className="mt-6 flex items-center justify-between border-t border-[#192741]/10 pt-4">
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => goTo(idx - 1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 px-4 py-2 text-xs font-bold text-[#192741] hover:bg-[#FAF8F3] disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Sebelumnya
          </button>
          <button
            type="button"
            disabled={idx + 1 >= levelQuestions.length}
            onClick={() => goTo(idx + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-40"
          >
            Soal Berikutnya <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
