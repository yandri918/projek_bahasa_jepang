"use client";
import { useUser } from "@clerk/nextjs";
import { canPlay, canVisit, examSpecs, makeExam, remaining, restoreExam, type ExamSnapshot } from "@/lib/jftExamSession";
import { JftTutor } from "./JftTutor";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Play,
  RotateCcw,
  ShieldCheck,
  Volume2,
  XCircle,
} from "lucide-react";
import {
  type JftQuestion,
  type JftSectionId,
} from "@/data/jftBasicData";
import { JFT_COUPON_TABLE_ITEMS } from "@/data/jftPdfPackKaiwaDokkai";
import { addUserXpCloud } from "@/lib/accountSync";
import {
  formatCbtTimer,
  JFT_CBT_DURATION_SECONDS,
  JFT_CBT_MAX_SCORE,
  JFT_SIMULATION_TARGET,
  JFT_CBT_SECTION_SPECS,
  scoreJftCbtExam,
} from "@/lib/jftCbtScoring";
import { recordMistake } from "@/lib/mistakeNotebook";
import {
  loadCloudProgress,
  mergeNumericBestScore,
  saveCloudProgress,
} from "@/lib/progressCloudSync";

const CBT_BEST_SCORE_KEY = "ai_sensei_jft_cbt_best_v1";

type CbtPhase = "intro" | "active" | "result";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

export function JftCbtSimulator() {
  const {user, isLoaded} = useUser();
  if (!isLoaded) return <p>Memuat profil…</p>;
  const storageKey = "jft-cbt-session-v1:" + (user?.id ?? "guest");
  return <CbtSession key={storageKey} storageKey={storageKey} />;
}

function CbtSession({storageKey}: {storageKey: string}) {
  const [strict, setStrict] = useState(true);
  const [deadline, setDeadline] = useState(0);
  const [plays, setPlays] = useState<Record<string,number>>({});
  const [busy, setBusy] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const audioRef = useRef<SpeechSynthesisUtterance | null>(null);
  const [ready, setReady] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const specs = examSpecs(strict);
  const [phase, setPhase] = useState<CbtPhase>("intro");
  const [questions, setQuestions] = useState<JftQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(JFT_CBT_DURATION_SECONDS);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [reviewFilter, setReviewFilter] = useState<"all" | "wrong" | JftSectionId>("wrong");
  const [confirmSubmit, setConfirmSubmit] = useState<boolean>(false);

  const submittedRef = useRef<boolean>(false);
  const answersRef = useRef<Record<string, string>>({});
  const questionsRef = useRef<JftQuestion[]>([]);

  answersRef.current = answers;
  questionsRef.current = questions;

  useEffect(() => {
    let localVal: number | null = null;
    try {
      const raw = window.localStorage.getItem(CBT_BEST_SCORE_KEY);
      if (raw) {
        const parsed = Number(raw);
        if (Number.isFinite(parsed) && parsed > 0) {
          localVal = parsed;
          setBestScore(parsed);
        }
      }
    } catch {
      // ignore
    }

    let cancelled = false;
    void loadCloudProgress<{ bestScore: number }>(CBT_BEST_SCORE_KEY).then((cloud) => {
      if (cancelled || !cloud || typeof cloud.bestScore !== "number") return;
      const merged = mergeNumericBestScore(localVal, cloud.bestScore);
      if (merged !== null) {
        setBestScore(merged);
        try {
          window.localStorage.setItem(CBT_BEST_SCORE_KEY, String(merged));
        } catch {
          // ignore
        }
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const finalizeExam = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    audioRef.current = null;
    window.speechSynthesis?.cancel();
    setBusy(false);
    try { localStorage.removeItem(storageKey); } catch { setSaveError(true); }
    setConfirmSubmit(false);
    setPhase("result");

    const currentQs = questionsRef.current;
    const currentAns = answersRef.current;
    const result = scoreJftCbtExam(currentQs, currentAns);

    for (const q of currentQs) {
      const picked = currentAns[q.id];
      if (picked !== q.correctAnswer) {
        recordMistake({
          id: `jft-cbt-${q.id}`,
          source: "simulasi",
          jlptLevel: 4,
          categoryLabel: `JFT-Basic CBT · ${q.situation}`,
          promptJa: [q.contextJa ?? q.audioScriptJa ?? q.visualCaptionJa, q.promptJa].filter(Boolean).join("\n"),
          options: q.options,
          correctAnswer: q.correctAnswer,
          lastWrongAnswer: picked ?? "(Belum dijawab)",
          explanationId: q.explanationId,
        });
      }
    }

    setBestScore((prev) => {
      const next = prev !== null ? Math.max(prev, result.totalScore) : result.totalScore;
      try {
        window.localStorage.setItem(CBT_BEST_SCORE_KEY, String(next));
      } catch {
        // ignore
      }
      void saveCloudProgress(CBT_BEST_SCORE_KEY, { bestScore: next });
      return next;
    });

    void addUserXpCloud(result.targetReached ? 80 : 50);
  }, [storageKey]);

  useEffect(() => {
    const saved = (() => {
      try { return restoreExam(localStorage.getItem(storageKey)); }
      catch { setSaveError(true); return null; }
    })();
    if (saved) {
      setStrict(saved.strict);
      setDeadline(saved.deadline);
      setSecondsLeft(remaining(saved.deadline));
      setQuestions(saved.questions);
      setCurrentIndex(saved.index);
      setAnswers(saved.answers);
      setFlagged(saved.flagged);
      setPlays(saved.plays);
      setPhase("active");
    }
    setReady(true);
    return () => {
      audioRef.current = null;
      window.speechSynthesis?.cancel();
    };
  }, [storageKey]);

  useEffect(() => {
    if (phase !== "active" || submittedRef.current) return;
    const data: ExamSnapshot = {
      ids: questions.map(q => q.id), strict, deadline, index: currentIndex, answers, flagged, plays,
    };
    try { localStorage.setItem(storageKey, JSON.stringify(data)); }
    catch { setSaveError(true); }
  }, [storageKey, phase, questions, strict, deadline, currentIndex, answers, flagged, plays]);

  useEffect(() => {
    if (phase !== "active") return;
    const tick = () => {
      const left = remaining(deadline);
      setSecondsLeft(left);
      if (!left) finalizeExam();
    };
    tick();
    const interval = window.setInterval(tick, 500);
    document.addEventListener("visibilitychange", tick);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [phase, deadline, finalizeExam]);

  function stopAudio() {
    audioRef.current = null;
    window.speechSynthesis?.cancel();
    setBusy(false);
    setAudioError(false);
  }

  function playAudio(text: string, id?: string) {
    if (audioRef.current || !canPlay(strict, id ? plays[id] ?? 0 : 0, busy)) return;
    setAudioError(false);
    try {
      const u = new SpeechSynthesisUtterance(text.replace(/(^|\n)(男|女|店員|客|アナウンサー)：/g, "$1"));
      u.lang = "ja-JP";
      u.rate = 0.88;
      audioRef.current = u;
      setBusy(true);
      u.onend = () => {
        if (audioRef.current === u) { audioRef.current = null; setBusy(false); }
      };
      u.onerror = () => {
        if (audioRef.current !== u) return;
        audioRef.current = null;
        setBusy(false);
        setAudioError(true);
        if (id) setPlays(p => ({...p, [id]: Math.max(0,(p[id] ?? 0)-1)}));
      };
      window.speechSynthesis.speak(u);
      if (id) setPlays(p => ({...p,[id]:(p[id] ?? 0)+1}));
    } catch {
      audioRef.current = null;
      setBusy(false);
      setAudioError(true);
    }
  }

  function visit(target: number, sequential = false) {
    if (Date.now() >= deadline) return finalizeExam();
    const current = questions[currentIndex];
    if (!questions[target]) return;
    if (!canVisit(strict, questions, currentIndex, target)) {
      if (!sequential || target !== currentIndex+1) return;
      const crossing = current.section !== questions[target].section;
      if (crossing) {
        const empty = questions.filter(q => q.section === current.section && !answers[q.id]).length;
        if (!window.confirm("Ada " + empty + " soal kosong di bagian ini. Setelah lanjut, bagian ini terkunci. Lanjutkan?")) return;
      } else if (!answers[current.id] && !window.confirm("Jawaban masih kosong. Setelah lanjut, soal ini terkunci. Lanjutkan?")) return;
    }
    if (Date.now() >= deadline) return finalizeExam();
    stopAudio();
    setConfirmSubmit(false);
    setCurrentIndex(target);
  }

  const handleStartExam = () => {
    const nextExam = makeExam(strict);
    stopAudio();
    setPlays({});
    setDeadline(Date.now() + JFT_CBT_DURATION_SECONDS * 1000);
    submittedRef.current = false;
    setQuestions(nextExam);
    setCurrentIndex(0);
    setAnswers({});
    setFlagged({});
    setSecondsLeft(JFT_CBT_DURATION_SECONDS);
    setConfirmSubmit(false);
    setReviewFilter("wrong");
    setPhase("active");
  };

  const currentQuestion = questions[currentIndex];
  const answeredCount = useMemo(
    () => questions.filter((q) => Boolean(answers[q.id])).length,
    [questions, answers]
  );
  const flaggedCount = useMemo(
    () => questions.filter((q) => Boolean(flagged[q.id])).length,
    [questions, flagged]
  );

  const scoreResult = useMemo(
    () => (phase === "result" ? scoreJftCbtExam(questions, answers) : null),
    [phase, questions, answers]
  );

  const reviewQuestions = useMemo(() => {
    if (phase !== "result") return [];
    return questions
      .map((q, idx) => ({ q, num: idx + 1 }))
      .filter(({ q }) => {
        if (reviewFilter === "all") return true;
        if (reviewFilter === "wrong") return answers[q.id] !== q.correctAnswer;
        return q.section === reviewFilter;
      });
  }, [phase, questions, answers, reviewFilter]);

  // ── INTRO SCREEN ──────────────────────────────────────────────────────────────
  if (!ready) return <p>Memuat sesi…</p>;
  if (phase === "intro") {
    return (
      <div className="space-y-6">
        <div className="rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CC785C]/15 px-3 py-1 text-xs font-bold text-[#A9583E]">
                <ShieldCheck className="h-3.5 w-3.5" /> Latihan berbatas waktu
              </span>
              <h2 className="mt-3 text-2xl font-bold text-[#141413]">
                JFT-Basic · 60 menit
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {[true,false].map(mode => (
                  <button key={String(mode)} aria-pressed={mode===strict} onClick={()=>setStrict(mode)}
                    className="rounded-xl border px-4 py-3 text-sm font-bold aria-pressed:bg-[#08665B] aria-pressed:text-white">
                    {mode ? "Simulasi ujian · 50 soal" : "Latihan intensif · 60 soal"}
                  </button>
                ))}
              </div>
              <p className="mt-3 text-sm">{strict
                ? "Tinjau soal hanya di bagian aktif. Saat menyimak, maju berurutan tanpa kembali. Audio maksimal dua kali per soal."
                : "Berpindah bebas antarsoal dan bagian. Audio boleh diputar berulang kali."}</p>
              <p className="mt-2 text-sm">Sesi dilanjutkan otomatis di browser ini. Waktu tetap berjalan saat halaman ditutup.</p>
              <button className="mt-3 font-bold text-[#08665B]" disabled={busy} onClick={()=>playAudio("日本語の音声テストです。よく聞こえますか。")}>
                {busy ? "Memutar…" : "Uji suara Jepang"}
              </button>
              {audioError && <p role="alert">Audio gagal. Periksa suara Jepang di perangkat sebelum mulai.</p>}
            </div>

            {bestScore !== null && (
              <div className="rounded-2xl border border-[#08665B]/20 bg-white px-5 py-3.5 text-center shadow-xs">
                <p className="text-[11px] font-bold tracking-wide text-[#192741]/55 uppercase">
                  Skor terbaik kedua mode
                </p>
                <p className="mt-0.5 text-2xl font-black text-[#08665B]">
                  {bestScore} <span className="text-sm font-semibold text-[#192741]/45">/ {JFT_CBT_MAX_SCORE}</span>
                </p>
                <p className="text-[11px] font-semibold text-[#08665B]">
                  {bestScore >= JFT_SIMULATION_TARGET ? "Target internal tercapai" : `Target internal ≥ ${JFT_SIMULATION_TARGET}`}
                </p>
              </div>
            )}
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {specs.map((spec) => (
              <div
                key={spec.id}
                className="rounded-2xl border border-[#E6DFD8] bg-white p-4"
              >
                <p className="text-xs font-bold text-[#A9583E]">{spec.jpLabel}</p>
                <p className="mt-0.5 text-sm font-bold text-[#141413]">{spec.label}</p>
                <p className="mt-2 text-xs text-[#192741]/70">
                  <strong>{spec.questionCount} soal</strong> · {spec.pointsPerQuestion} poin/soal
                  <br />
                  Maksimal <strong>{spec.maxPoints} poin</strong>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#08665B]/15 bg-[#08665B]/5 p-4 text-xs text-[#192741]/80">
            <div className="space-y-1">
              <p>
                Skor internal = 10 + 240 × proporsi poin berbobot, dibulatkan. Target {JFT_SIMULATION_TARGET}/250. Hasil ini tidak menentukan kelulusan resmi.
              </p>
              <p>
                <strong>Aturan Choukai:</strong> Transkrip audio disembunyikan saat ujian berlangsung dan otomatis dibuka pada layar pembahasan.
              </p>
            </div>
            <button
              type="button"
              onClick={handleStartExam}
              className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#065249]"
            >
              <Play className="h-4 w-4" /> Mulai {strict ? "simulasi ujian" : "latihan intensif"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── ACTIVE EXAM SCREEN ────────────────────────────────────────────────────────
  if (phase === "active" && currentQuestion) {
    const isLowTime = secondsLeft <= 300;
    const activeSectionSpec =
      JFT_CBT_SECTION_SPECS.find((s) => s.id === currentQuestion.section) ??
      JFT_CBT_SECTION_SPECS[0];

    return (
      <div className="space-y-4">
        <p className="text-sm font-bold">{strict ? (currentQuestion.section === "choukai" ? "Menyimak · Setelah lanjut, Anda tidak dapat kembali ke soal ini." : "Simulasi ujian · Bagian sebelumnya terkunci") : "Latihan intensif · Navigasi bebas"}</p>
        {saveError && <p role="alert">Penyimpanan gagal. Jangan tutup halaman ini.</p>}
        {/* Top CBT Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E6DFD8] bg-white px-4 py-3 shadow-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-[#141413] px-2.5 py-1 text-xs font-bold text-white">
              Soal {currentIndex + 1} / {questions.length}
            </span>
            <span className="rounded-lg bg-[#F5F0E8] px-2.5 py-1 text-xs font-bold text-[#A9583E]">
              {activeSectionSpec.jpLabel}
            </span>
            <span className="text-xs text-[#192741]/65">
              Terjawab: <strong>{answeredCount}/{questions.length}</strong>
              {flaggedCount > 0 && ` · Ragu: ${flaggedCount}`}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-bold ${
                isLowTime
                  ? "bg-red-100 text-red-700"
                  : "bg-[#08665B]/10 text-[#08665B]"
              }`}
            >
              <Clock className="h-4 w-4" />
              {formatCbtTimer(secondsLeft)}
            </div>
            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="rounded-xl bg-[#CC785C] px-3.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#A9583E]"
            >
              Kumpulkan Ujian
            </button>
          </div>
        </div>

        {/* Section Quick-Jump Bar */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {specs.map((spec) => {
            const startIdx = questions.findIndex(q => q.section === spec.id);
            const endIdx = startIdx + spec.questionCount;
            const secDone = questions
              .slice(startIdx, endIdx)
              .filter((q) => Boolean(answers[q.id])).length;
            const isCurrentSec = currentQuestion.section === spec.id;
            return (
              <button
                key={spec.id}
                type="button"
                disabled={!canVisit(strict, questions, currentIndex, startIdx)} onClick={() => visit(startIdx)}
                className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                  isCurrentSec
                    ? "border-[#08665B] bg-[#08665B] text-white"
                    : "border-[#E6DFD8] bg-white text-[#192741]/80 hover:border-[#08665B]/40"
                }`}
              >
                <div className="font-bold">{spec.shortLabel}</div>
                <div className={isCurrentSec ? "text-white/80" : "text-[#192741]/55"}>
                  No. {startIdx + 1}–{endIdx} · {secDone}/{spec.questionCount}
                </div>
              </button>
            );
          })}
        </div>

        {/* Confirm Submit Modal Banner */}
        {confirmSubmit && (
          <div className="rounded-2xl border border-[#CC785C] bg-[#FAF9F5] p-4 shadow-sm">
            <p className="text-sm font-bold text-[#141413]">
              Kumpulkan ujian sekarang?
            </p>
            <p className="mt-1 text-xs text-[#192741]/75">
              Kamu sudah menjawab <strong>{answeredCount} dari {questions.length} soal</strong>
              {questions.length - answeredCount > 0
                ? ` (${questions.length - answeredCount} soal masih kosong).`
                : " (semua soal sudah terisi!)."}{" "}
              Sisa waktu: <strong>{formatCbtTimer(secondsLeft)}</strong>.
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={finalizeExam}
                className="rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
              >
                Ya, Kumpulkan &amp; Lihat Skor Simulasi
              </button>
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="rounded-xl border border-[#192741]/15 bg-white px-4 py-2 text-xs font-bold text-[#192741]"
              >
                Lanjut Mengerjakan
              </button>
            </div>
          </div>
        )}

        {/* Main 2-Column CBT Layout: Question Area + LJD Grid */}
        <div className="grid gap-5 lg:grid-cols-[1fr_290px]">
          {/* Question Card */}
          <div className="rounded-3xl border border-[#E6DFD8] bg-white p-5 shadow-xs sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-[#F5F0E8] px-3 py-1 text-xs font-bold text-[#A9583E]">
                問題 {currentIndex + 1}
              </span>
              <button
                type="button"
                disabled={strict && currentQuestion.section === "choukai"}
                onClick={() =>
                  setFlagged((prev) => ({
                    ...prev,
                    [currentQuestion.id]: !prev[currentQuestion.id],
                  }))
                }
                className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                  flagged[currentQuestion.id]
                    ? "border-amber-400 bg-amber-50 text-amber-800"
                    : "border-[#192741]/15 bg-[#FAF9F5] text-[#192741]/70 hover:text-[#192741]"
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                {flagged[currentQuestion.id] ? "Ditandai Ragu" : "Tandai Ragu-ragu"}
              </button>
            </div>

            {/* Visual Illustration */}
            {currentQuestion.visualEmoji && (
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-3.5">
                <span className="text-3xl">{currentQuestion.visualEmoji}</span>
                {currentQuestion.visualCaptionJa && (
                  <p className="text-xs font-medium text-[#192741]/80">
                    {currentQuestion.visualCaptionJa}
                  </p>
                )}
              </div>
            )}

            {/* Audio Player for Choukai (script hidden during exam!) */}
            {currentQuestion.audioScriptJa && (
              <div className="mt-4 rounded-2xl border border-[#08665B]/20 bg-[#08665B]/5 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold text-[#08665B]">
                      聴解
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#192741]/65">
                      音声を聞いて答えてください。{audioError && <span role="alert"> Audio gagal diputar. Silakan coba lagi.</span>}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={!canPlay(strict, plays[currentQuestion.id] ?? 0, busy)}
                    onClick={() => playAudio(currentQuestion.audioScriptJa!,currentQuestion.id)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
                  >
                    <Volume2 className="h-4 w-4" /> 音声を聞く {strict && " · " + (2-(plays[currentQuestion.id] ?? 0)) + " kali tersisa"}
                  </button>
                </div>
              </div>
            )}

            {/* Reading / Context Box */}
            {currentQuestion.contextJa && (
              <div className="mt-4 rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-4">
                <p className="whitespace-pre-line text-base leading-relaxed font-medium text-[#141413]">
                  {currentQuestion.contextJa}
                </p>
              </div>
            )}

            {/* Coupon Table when needed */}
            {currentQuestion.showCouponTable && (
              <div className="mt-4 overflow-x-auto rounded-2xl border border-[#E6DFD8] bg-[#FAF9F5] p-3">
                <p className="mb-2 text-xs font-bold text-[#192741]">
                  スーパーの割引クーポン (①–⑮)
                </p>
                <div className="grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
                  {JFT_COUPON_TABLE_ITEMS.map((c) => (
                    <div
                      key={c.num}
                      className="rounded-lg border border-[#E6DFD8] bg-white px-2.5 py-1.5"
                    >
                      <span className="font-bold text-[#08665B]">{c.num}</span>{" "}
                      <span className="font-medium text-[#141413]">{c.item}</span>{" "}
                      <span className="text-[#A9583E]">· {c.discount}</span>{" "}
                      <span className="text-[#192741]/60">({c.period})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Prompt */}
            <p className="mt-5 text-sm font-bold text-[#141413]">
              {currentIndex + 1}. {currentQuestion.promptJa}
            </p>

            {/* Options */}
            <div className="mt-3 space-y-2.5">
              {currentQuestion.options.map((opt, oIdx) => {
                const selected = answers[currentQuestion.id] === opt;
                const letter = String.fromCharCode(65 + oIdx);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() =>
                      Date.now() >= deadline ? finalizeExam() : setAnswers((prev) => ({
                        ...prev,
                        [currentQuestion.id]: opt,
                      }))
                    }
                    className={`flex w-full items-start gap-3 rounded-2xl border px-4 py-3 text-left text-sm transition ${
                      selected
                        ? "border-[#08665B] bg-[#08665B]/10 font-semibold text-[#141413]"
                        : "border-[#E6DFD8] bg-white text-[#192741]/85 hover:border-[#08665B]/40 hover:bg-[#FAF9F5]"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        selected
                          ? "bg-[#08665B] text-white"
                          : "bg-[#F5F0E8] text-[#192741]/70"
                      }`}
                    >
                      {letter}
                    </span>
                    <span className="leading-snug">{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Prev / Next Footer */}
            <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E6DFD8] pt-4">
              <button
                type="button"
                disabled={!canVisit(strict, questions, currentIndex, currentIndex-1)}
                onClick={() => visit(currentIndex-1)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 px-3.5 py-2 text-xs font-bold text-[#192741] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> Sebelumnya
              </button>

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => visit(currentIndex+1, true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
                >
                  {strict && questions[currentIndex+1].section !== currentQuestion.section ? "Tutup bagian dan lanjut" : "Berikutnya"} <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#CC785C] px-4 py-2 text-xs font-bold text-white hover:bg-[#A9583E]"
                >
                  Selesai &amp; Kumpulkan
                </button>
              )}
            </div>
          </div>

          {/* Lembar Jawab Digital (LJD) 1–60 */}
          <aside className="rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-4 shadow-xs">
            <h3 className="text-xs font-bold tracking-wide text-[#141413] uppercase">
              Lembar Jawab Digital (LJD)
            </h3>
            <div className="mt-2 flex flex-wrap gap-2 text-[11px] text-[#192741]/70">
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-[#08665B]" /> Terjawab
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs bg-amber-400" /> Ragu
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-2.5 w-2.5 rounded-xs border border-[#192741]/20 bg-white" /> Kosong
              </span>
            </div>

            <div className="mt-3 grid grid-cols-6 gap-1.5">
              {questions.map((q, idx) => {
                const isCurrent = idx === currentIndex;
                const isAnswered = Boolean(answers[q.id]);
                const isFlagged = Boolean(flagged[q.id]);
                let cls =
                  "border border-[#E6DFD8] bg-white text-[#192741]/75 hover:border-[#08665B]/50";
                if (isFlagged) {
                  cls = "border border-amber-400 bg-amber-100 text-amber-900 font-bold";
                } else if (isAnswered) {
                  cls = "border border-[#08665B] bg-[#08665B] text-white font-bold";
                }
                if (isCurrent) {
                  cls += " ring-2 ring-[#CC785C] ring-offset-1";
                }
                return (
                  <button
                    key={q.id}
                    type="button"
                    disabled={!canVisit(strict, questions, currentIndex, idx)} onClick={() => visit(idx)}
                    className={`flex h-8 items-center justify-center rounded-lg text-xs transition ${cls}`}
                    title={`Soal ${idx + 1} (${q.section})`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // ── RESULT & REVIEW SCREEN ────────────────────────────────────────────────────
  if (phase === "result" && scoreResult) {
    return (
      <div className="space-y-6">
        {/* Simulation results */}
        <div
          className={`rounded-3xl border p-6 shadow-sm sm:p-7 ${
            scoreResult.targetReached
              ? "border-[#08665B]/30 bg-[#08665B]/8"
              : "border-[#CC785C]/35 bg-[#FAF9F5]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  scoreResult.targetReached
                    ? "bg-[#08665B] text-white"
                    : "bg-[#CC785C] text-white"
                }`}
              >
                <Award className="h-3.5 w-3.5" />
                {scoreResult.targetReached
                  ? "Target internal tercapai"
                  : "Target internal belum tercapai"}
              </span>
              <h2 className="mt-3 text-3xl font-black text-[#141413]">
                {strict ? "Skor Simulasi" : "Skor Intensif"} {scoreResult.totalScore}{" "}
                <span className="text-base font-bold text-[#192741]/55">
                  / {scoreResult.maxScore} Poin
                </span>
              </h2>
              <p className="mt-1 text-xs text-[#192741]/75">
                Target internal AI Sensei {scoreResult.targetScore}/250. Skor latihan ini tidak menentukan kelulusan JFT-Basic.
                <br />Benar <strong>{scoreResult.totalCorrect} / {scoreResult.totalQuestions} soal</strong>{" "}
                · Kosong {questions.length - answeredCount} · Salah {answeredCount - scoreResult.totalCorrect} · Soal yang salah otomatis disimpan ke{" "}
                <strong>Mistake Notebook</strong>.
              </p>
            </div>

            <button
              type="button"
              onClick={handleStartExam}
              className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#065249]"
            >
              <RotateCcw className="h-4 w-4" /> Ulangi mode ini
            </button>
          </div>

          <h3 className="mt-5 text-sm font-bold">Penguasaan per bagian</h3>
          <p className="text-xs">Persentase jawaban benar dari seluruh soal, termasuk soal kosong.</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {scoreResult.sectionScores.map((sec) => (
              <div
                key={sec.id}
                className="rounded-2xl border border-[#E6DFD8] bg-white p-4"
              >
                <p className="text-xs font-bold text-[#192741]/65">{sec.label}</p>
                <p className="mt-1 text-xl font-black text-[#141413]">
                  {sec.percentage}%{" "}
                  <span className="text-xs font-semibold text-[#192741]/45">
                    · {sec.points}/{sec.maxPoints} pt
                  </span>
                </p>
                <p className="text-xs text-[#08665B]">
                  Benar {sec.correct} / {sec.total} soal
                </p>
              </div>
            ))}
          </div>
        </div>

        <button className="font-bold text-[#08665B]" onClick={() => setPhase("intro")}>Pilih mode lain</button>
        {/* Review Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-[#141413]">
            Pembahasan Soal ({reviewQuestions.length} ditampilkan)
          </h3>
          <div className="flex flex-wrap gap-1.5 text-xs font-bold">
            {(
              [
                { id: "wrong", label: "Yang Salah / Kosong" },
                { id: "all", label: "Semua (" + questions.length + ")" },
                { id: "moji_goi", label: "Moji-Goi" },
                { id: "kaiwa", label: "Kaiwa" },
                { id: "choukai", label: "Choukai" },
                { id: "dokkai", label: "Dokkai" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setReviewFilter(tab.id)}
                className={`rounded-lg px-3 py-1.5 transition ${
                  reviewFilter === tab.id
                    ? "bg-[#08665B] text-white"
                    : "bg-[#F5F0E8] text-[#192741]/75 hover:text-[#141413]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Review List */}
        {reviewQuestions.length === 0 ? (
          <div className="rounded-2xl border border-[#08665B]/20 bg-[#08665B]/5 p-5 text-sm font-semibold text-[#08665B]">
            Sempurna! Tidak ada jawaban yang salah pada filter ini.
          </div>
        ) : (
          <div className="space-y-4">
            {reviewQuestions.map(({ q, num }) => {
              const userAns = answers[q.id];
              const isCorrect = userAns === q.correctAnswer;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-[#E6DFD8] bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#A9583E]">
                      No. {num} · {q.situation}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        isCorrect
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-3.5 w-3.5" /> Benar
                        </>
                      ) : (
                        <>
                          <XCircle className="h-3.5 w-3.5" /> Salah
                        </>
                      )}
                    </span>
                  </div>

                  {q.contextJa && (
                    <p className="mt-2 whitespace-pre-line rounded-xl bg-[#FAF9F5] p-3 text-sm text-[#141413]">
                      {q.contextJa}
                    </p>
                  )}

                  {q.audioScriptJa && (
                    <div className="mt-2 rounded-xl bg-[#08665B]/5 p-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#08665B]">
                          Transkrip Audio Choukai:
                        </span>
                        <button
                          type="button"
                          onClick={() => speakJa(q.audioScriptJa!)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#08665B] px-2.5 py-1 text-[11px] font-bold text-white"
                        >
                          <Volume2 className="h-3 w-3" /> Putar
                        </button>
                      </div>
                      <p className="mt-1.5 text-sm text-[#141413]">{q.audioScriptJa}</p>
                    </div>
                  )}

                  <p className="mt-3 text-sm font-bold text-[#141413]">{q.promptJa}</p>
                  <p>{q.promptId}</p>

                  <div className="mt-2 space-y-1 text-xs">
                    <p className={isCorrect ? "text-emerald-700" : "text-red-700"}>
                      Jawabanmu: <strong>{userAns ?? "(Tidak dijawab)"}</strong>
                    </p>
                    {!isCorrect && (
                      <p className="text-emerald-700">
                        Jawaban benar: <strong>{q.correctAnswer}</strong>
                      </p>
                    )}
                  </div>

                  <div className="mt-3 rounded-xl border border-[#E6DFD8] bg-[#FAF9F5] p-3 text-xs leading-relaxed text-[#192741]/85">
                    <p>
                      <strong>Pembahasan:</strong> {q.explanationId}
                    </p>
                    <JftTutor question={q} picked={userAns} />
                    {q.distractorNote && (
                      <p className="mt-1 text-[#A9583E]">
                        <strong>Catatan Jebakan:</strong> {q.distractorNote}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return null;
}
