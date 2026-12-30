"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Clock,
  FileCheck2,
  Play,
  RotateCcw,
  XCircle,
} from "lucide-react";
import dynamic from "next/dynamic";
import { BankSoalResmiWorkspace } from "@/components/BankSoalResmiWorkspace";
function LoadingPanel() {
  return <p role="status" className="p-4">Memuat latihan JLPT…</p>;
}
const ChoukaiWorkspace = dynamic(() => import("@/components/ChoukaiWorkspace").then(m => m.ChoukaiWorkspace), { loading: LoadingPanel });
const JlptDriveArchivePanel = dynamic(() => import("@/components/JlptDriveArchivePanel").then(m => m.JlptDriveArchivePanel), { loading: LoadingPanel });
const JlptN2TryoutPanel = dynamic(() => import("@/components/JlptN2TryoutPanel").then(m => m.JlptN2TryoutPanel), { loading: LoadingPanel });
const JlptN4TryoutPanel = dynamic(() => import("@/components/JlptN4TryoutPanel").then(m => m.JlptN4TryoutPanel), { loading: LoadingPanel });
const MistakeNotebookPanel = dynamic(() => import("@/components/MistakeNotebookPanel").then(m => m.MistakeNotebookPanel), { loading: LoadingPanel });
const JlptN1Tryout = dynamic(() => import("./JlptN1Tryout"), { loading: LoadingPanel });
const JlptN3Tryout = dynamic(() => import("./JlptN3Tryout"), { loading: LoadingPanel });
const JlptN5Tryout = dynamic(() => import("./JlptN5Tryout"), { loading: LoadingPanel });
import { loadMistakes, recordMistake } from "@/lib/mistakeNotebook";
import {
  generateJlptMockExam,
  type ExamSection,
  type JlptLevel,
  type SimulasiQuestion,
} from "@/lib/jlptExamGenerator";

interface SimulasiHistoryEntry {
  level: JlptLevel;
  correct: number;
  total: number;
  pct: number;
  passed: boolean;
  at: string;
}

const HISTORY_KEY = "ai_sensei_simulasi_history_v1";

const EXAM_PRESETS = [
  { count: 15, minutes: 10, label: "Mini (15 soal · 10 mnt)" },
  { count: 30, minutes: 20, label: "Standar (30 soal · 20 mnt)" },
  { count: 50, minutes: 35, label: "Lengkap (50 soal · 35 mnt)" },
] as const;

export default function SimulasiJlptPage() {
  const learning = useLearning();
  const [sourceTab, setSourceTab] = useState<
    | "official"
    | "n5_tryout"
    | "n4_tryout"
    | "n3_tryout"
    | "n2_tryout"
    | "n1_tryout"
    | "choukai"
    | "mistakes"
    | "archive"
    | "generator"
  >("official");
  const [mistakeCount, setMistakeCount] = useState(0);
  const [level, setLevel] = useState<JlptLevel>(5);
  const [presetIdx, setPresetIdx] = useState<number>(0);

  const [phase, setPhase] = useState<"setup" | "running" | "result">("setup");
  const [loading, setLoading] = useState(false);
  const [examError,setExamError]=useState("");
  const [questions, setQuestions] = useState<SimulasiQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [onlyWrongReview, setOnlyWrongReview] = useState(false);
  const [history, setHistory] = useState<SimulasiHistoryEntry[]>([]);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get("tab");
      const n=Number(params.get("level"));
      if(Number.isInteger(n)&&n>=1&&n<=5)setLevel(n as JlptLevel);
      if (
        tabParam === "official" ||
        tabParam === "n5_tryout" ||
        tabParam === "n4_tryout" ||
        tabParam === "n3_tryout" ||
        tabParam === "n2_tryout" ||
        tabParam === "n1_tryout" ||
        tabParam === "choukai" ||
        tabParam === "archive" ||
        tabParam === "mistakes" ||
        tabParam === "generator"
      ) {
        setSourceTab(tabParam);
      }
      setMistakeCount(loadMistakes(learning).length);
      const raw = learning.getItem(HISTORY_KEY);
      if (raw) setHistory(JSON.parse(raw) as SimulasiHistoryEntry[]);
    } catch {
      // ignore
    }
  }, []);

  const finishExam = useCallback(
    (qs: SimulasiQuestion[], ans: Record<string, string>, lvl: JlptLevel) => {
      const correct = qs.filter((q) => ans[q.id] === q.correctAnswer).length;
      for (const q of qs) {
        const picked = ans[q.id];
        if (picked && picked !== q.correctAnswer) {
          recordMistake(learning, {
            id: `simulasi:${q.id}`,
            source: "simulasi",
            jlptLevel: lvl,
            categoryLabel: `Simulasi N${lvl} · ${q.section.toUpperCase()}`,
            promptJa: q.promptJa,
            promptSub: q.promptId,
            options: q.options,
            correctAnswer: q.correctAnswer,
            lastWrongAnswer: picked,
            explanationId: q.explanationId,
          });
        }
      }
      const pct = qs.length > 0 ? Math.round((correct / qs.length) * 100) : 0;
      const passed = pct >= 60;
      const entry: SimulasiHistoryEntry = {
        level: lvl,
        correct,
        total: qs.length,
        pct,
        passed,
        at: new Date().toISOString(),
      };
      setHistory((prev) => {
        const next = [entry, ...prev].slice(0, 15);
        try {
          learning.setItem(HISTORY_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      learning.addXp(correct * 5);
      setPhase("result");
    },
    []
  );

  // Countdown timer while running
  useEffect(() => {
    if (phase !== "running") return;
    if (secondsLeft <= 0) {
      finishExam(questions, answers, level);
      return;
    }
    const t = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(t);
  }, [phase, secondsLeft, finishExam, questions, answers, level]);

  const handleStartExam = async () => {
    setExamError("");
    const preset = EXAM_PRESETS[presetIdx];
    setLoading(true);
    try {
      const generated = await generateJlptMockExam(level, preset.count);
      setQuestions(generated);
      setAnswers({});
      setCurrentIdx(0);
      setSecondsLeft(preset.minutes * 60);
      setOnlyWrongReview(false);
      setPhase("running");
    } catch {
      setExamError("Paket soal belum lengkap atau gagal dimuat. Periksa koneksi dan buat paket baru.");
    } finally {
      setLoading(false);
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  const sectionBreakdown = useMemo(() => {
    const sections: Array<{ id: ExamSection; label: string }> = [
      { id: "moji", label: "Bacaan Kanji (Moji)" },
      { id: "goi", label: "Kosakata (Goi)" },
      { id: "bunpou", label: "Tata Bahasa (Bunpou)" },
      { id: "dokkai", label: "Membaca (Pemahaman bacaan)" },
    ];
    return sections.map((sec) => {
      const qs = questions.filter((q) => q.section === sec.id);
      const correct = qs.filter((q) => answers[q.id] === q.correctAnswer).length;
      return {
        ...sec,
        correct,
        total: qs.length,
        pct: qs.length > 0 ? Math.round((correct / qs.length) * 100) : 0,
      };
    });
  }, [questions, answers]);

  // ======================== PHASE 1: SETUP ========================
  if (phase === "setup") {
    return (
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <h1 className="flex items-center gap-2 text-2xl font-bold text-[#192741]">
            <FileCheck2 className="h-6 w-6 text-[#08665B]" />
            Simulasi &amp; Bank Soal Resmi JLPT (N5–N1)
          </h1>
          <p className="mt-1 text-sm text-[#192741]/70">
            Pilih <strong>Bank Soal Resmi (Arsip 2022–2023)</strong> dengan soal asli huruf, kosakata,
            Tata Bahasa, &amp; Susun Bintang ★, atau gunakan <strong>Generator Simulasi Acak</strong>{" "}
            berbasis database lengkap.
          </p>
        </div>

        {/* Source Switcher Tabs */}
        <div className="grid grid-cols-2 gap-2 rounded-2xl border border-[#192741]/12 bg-white p-1.5 shadow-xs sm:grid-cols-3 lg:grid-cols-5">
          <button
            type="button"
            onClick={() => setSourceTab("official")}
            className={`rounded-xl px-2.5 py-2.5 text-xs font-extrabold transition ${
              sourceTab === "official"
                ? "bg-[#08665B] text-white shadow-xs"
                : "text-[#192741]/75 hover:bg-[#FAF8F3]"
            }`}
          >
            Bank Soal (289)
          </button>
          <button
            type="button"
            onClick={() => setSourceTab("n5_tryout")}
            className={`rounded-xl px-2.5 py-2.5 text-xs font-extrabold transition ${
              sourceTab === "n5_tryout"
                ? "bg-[#CC785C] text-white shadow-xs"
                : "bg-[#CC785C]/10 text-[#A9583E] hover:bg-[#CC785C]/18"
            }`}
          >
            Tryout N5 (180pt)
          </button>
          <button
            type="button"
            onClick={() => setSourceTab("n4_tryout")}
            className={`rounded-xl px-2.5 py-2.5 text-xs font-extrabold transition ${
              sourceTab === "n4_tryout"
                ? "bg-[#CC785C] text-white shadow-xs"
                : "bg-[#CC785C]/10 text-[#A9583E] hover:bg-[#CC785C]/18"
            }`}
          >
            Tryout N4 (180pt)
          </button>
          <button
            type="button"
            onClick={() => setSourceTab("n3_tryout")}
            className={`rounded-xl px-2.5 py-2.5 text-xs font-extrabold transition ${
              sourceTab === "n3_tryout"
                ? "bg-[#CC785C] text-white shadow-xs"
                : "bg-[#CC785C]/10 text-[#A9583E] hover:bg-[#CC785C]/18"
            }`}
          >
            Tryout N3 (180pt)
          </button>
          <button
            type="button"
            onClick={() => setSourceTab("n2_tryout")}
            className={`rounded-xl px-2.5 py-2.5 text-xs font-extrabold transition ${
              sourceTab === "n2_tryout"
                ? "bg-[#CC785C] text-white shadow-xs"
                : "bg-[#CC785C]/10 text-[#A9583E] hover:bg-[#CC785C]/18"
            }`}
          >
            Tryout N2 (180pt)
          </button>
          <button
            type="button"
            onClick={() => setSourceTab("n1_tryout")}
            className={`rounded-xl px-2.5 py-2.5 text-xs font-extrabold transition ${
              sourceTab === "n1_tryout"
                ? "bg-[#CC785C] text-white shadow-xs"
                : "bg-[#CC785C]/10 text-[#A9583E] hover:bg-[#CC785C]/18"
            }`}
          >
            Tryout N1 (180pt)
          </button>
          <button
            type="button"
            onClick={() => setSourceTab("choukai")}
            className={`rounded-xl px-2.5 py-2.5 text-xs font-extrabold transition ${
              sourceTab === "choukai"
                ? "bg-[#08665B] text-white shadow-xs"
                : "text-[#192741]/75 hover:bg-[#FAF8F3]"
            }`}
          >
            Menyimak (Audio)
          </button>
          <button
            type="button"
            onClick={() => {
              setMistakeCount(loadMistakes(learning).length);
              setSourceTab("mistakes");
            }}
            className={`rounded-xl px-2.5 py-2.5 text-xs font-extrabold transition ${
              sourceTab === "mistakes"
                ? "bg-[#E77960] text-white shadow-xs"
                : "text-[#192741]/75 hover:bg-[#FAF8F3]"
            }`}
          >
            Kesalahan{mistakeCount > 0 ? ` (${mistakeCount})` : ""}
          </button>
          <button
            type="button"
            onClick={() => setSourceTab("archive")}
            className={`rounded-xl px-2.5 py-2.5 text-xs font-extrabold transition ${
              sourceTab === "archive"
                ? "bg-[#08665B] text-white shadow-xs"
                : "text-[#192741]/75 hover:bg-[#FAF8F3]"
            }`}
          >
            Arsip PDF
          </button>
          <button
            type="button"
            onClick={() => setSourceTab("generator")}
            className={`rounded-xl px-2.5 py-2.5 text-xs font-extrabold transition ${
              sourceTab === "generator"
                ? "bg-[#08665B] text-white shadow-xs"
                : "text-[#192741]/75 hover:bg-[#FAF8F3]"
            }`}
          >
            Generator Acak
          </button>
        </div>

        {sourceTab === "official" ? (
          <BankSoalResmiWorkspace />
        ) : sourceTab === "n5_tryout" ? (
          <JlptN5Tryout />
        ) : sourceTab === "n4_tryout" ? (
          <JlptN4TryoutPanel />
        ) : sourceTab === "n3_tryout" ? (
          <JlptN3Tryout />
        ) : sourceTab === "n2_tryout" ? (
          <JlptN2TryoutPanel />
        ) : sourceTab === "n1_tryout" ? (
          <JlptN1Tryout />
        ) : sourceTab === "choukai" ? (
          <ChoukaiWorkspace />
        ) : sourceTab === "mistakes" ? (
          <MistakeNotebookPanel onCountChange={setMistakeCount} />
        ) : sourceTab === "archive" ? (
          <JlptDriveArchivePanel />
        ) : (
          <>

        <div className="space-y-5 rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-[#192741]/60">
              1. Pilih Level Ujian
            </div>
            <div className="mt-2.5 grid grid-cols-5 gap-2">
              {([5, 4, 3, 2, 1] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevel(lvl)}
                  className={`rounded-2xl border-2 py-3 text-sm font-bold transition ${
                    level === lvl
                      ? "border-[#08665B] bg-[#08665B] text-white"
                      : "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50"
                  }`}
                >
                  N{lvl}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-[#192741]/60">
              2. Pilih Paket Jumlah Soal &amp; Waktu
            </div>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
              {EXAM_PRESETS.map((p, i) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => setPresetIdx(i)}
                  className={`rounded-2xl border-2 p-3.5 text-left text-xs font-bold transition ${
                    presetIdx === i
                      ? "border-[#08665B] bg-[#08665B]/10 text-[#08665B]"
                      : "border-[#192741]/12 bg-[#FAF8F3] text-[#192741]/80 hover:border-[#08665B]/40"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {examError && <p role="alert" className="text-sm text-red-800">{examError}</p>}
          <button
            type="button"
            disabled={loading}
            onClick={handleStartExam}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#08665B] py-3.5 text-sm font-bold text-white shadow-xs transition hover:bg-[#065249] disabled:opacity-50"
          >
            <Play className="h-4 w-4" />
            {loading ? "Menyiapkan Soal Acak..." : `Mulai Simulasi JLPT N${level}`}
          </button>

          <p className="text-center text-[11px] text-[#192741]/55">
            Catatan: Skor simulasi internal digunakan untuk latihan mandiri dan tidak memprediksi
            atau menggantikan hasil kelulusan resmi JLPT.
          </p>
        </div>

        {/* Past Simulation History */}
        {history.length > 0 && (
          <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-bold text-[#192741]">Riwayat Simulasi Terakhir</h2>
            <div className="mt-3 divide-y divide-[#192741]/10">
              {history.slice(0, 5).map((h, i) => (
                <div key={i} className="flex items-center justify-between py-2.5 text-xs">
                  <div>
                    <span className="font-bold text-[#192741]">JLPT N{h.level}</span> ·{" "}
                    <span className="text-[#192741]/65">
                      {h.correct}/{h.total} benar ({new Date(h.at).toLocaleDateString("id-ID")})
                    </span>
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-bold ${
                      h.passed
                        ? "bg-[#08665B]/12 text-[#08665B]"
                        : "bg-[#E77960]/15 text-[#c9563c]"
                    }`}
                  >
                    {h.pct}% · {h.passed ? "Lulus Latihan" : "Perlu Ulasan"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
          </>
        )}
      </div>
    );
  }

  // ======================== PHASE 2: RUNNING EXAM ========================
  if (phase === "running") {
    const q = questions[currentIdx];
    const answeredCount = Object.keys(answers).length;

    return (
      <div className="mx-auto max-w-3xl space-y-5">
        {/* Top Exam Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#192741]/12 bg-white px-5 py-3.5 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="rounded-full bg-[#08665B] px-3 py-1 text-xs font-bold text-white">
              JLPT N{level}
            </span>
            <span className="text-xs font-semibold text-[#192741]/75">
              Terjawab: {answeredCount}/{questions.length}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div
              className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-sm font-bold ${
                secondsLeft < 60
                  ? "bg-[#E77960]/15 text-[#b8462c]"
                  : "bg-[#FAF8F3] text-[#192741]"
              }`}
            >
              <Clock className="h-4 w-4" /> {formatTimer(secondsLeft)}
            </div>
            <button
              type="button"
              onClick={() => finishExam(questions, answers, level)}
              className="rounded-xl bg-[#E77960] px-4 py-1.5 text-xs font-bold text-white hover:bg-[#d1634a]"
            >
              Kumpulkan
            </button>
          </div>
        </div>

        {/* Question Card */}
        {q && (
          <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold uppercase tracking-wide text-[#08665B]">
                {q.sectionLabel}
              </span>
              <span className="text-[#192741]/60">
                Soal {currentIdx + 1} dari {questions.length}
              </span>
            </div>

            <div className="mt-4 text-2xl font-bold leading-snug text-[#192741] sm:text-3xl">
              {q.promptJa}
            </div>
            {q.promptSub && (
              <div className="mt-1.5 text-sm text-[#192741]/65">{q.promptSub}</div>
            )}
            <p className="mt-3 text-xs font-medium text-[#08665B]">{q.promptId}</p>

            <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {q.options.map((opt, idx) => {
                const isPicked = answers[q.id] === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                    className={`flex items-center gap-3 rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-bold transition ${
                      isPicked
                        ? "border-[#08665B] bg-[#08665B] text-white"
                        : "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50"
                    }`}
                  >
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs ${
                        isPicked ? "bg-white/20 text-white" : "bg-white text-[#192741]/70"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="rounded-xl border border-[#192741]/15 px-4 py-2 text-xs font-bold text-[#192741] disabled:opacity-40"
              >
                ← Sebelumnya
              </button>
              {currentIdx + 1 < questions.length ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="rounded-xl bg-[#08665B] px-5 py-2 text-xs font-bold text-white hover:bg-[#065249]"
                >
                  Berikutnya →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => finishExam(questions, answers, level)}
                  className="rounded-xl bg-[#E77960] px-5 py-2 text-xs font-bold text-white hover:bg-[#d1634a]"
                >
                  Selesai &amp; Lihat Pembahasan
                </button>
              )}
            </div>
          </div>
        )}

        {/* Question Number Grid */}
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm">
          <div className="mb-2 text-xs font-semibold text-[#192741]/60">Navigasi Nomor Soal</div>
          <div className="flex flex-wrap gap-1.5">
            {questions.map((item, idx) => {
              const isDone = Boolean(answers[item.id]);
              const isCur = idx === currentIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-8 w-8 rounded-lg text-xs font-bold transition ${
                    isCur
                      ? "bg-[#192741] text-white"
                      : isDone
                        ? "bg-[#08665B]/15 text-[#08665B]"
                        : "bg-[#FAF8F3] text-[#192741]/60 hover:bg-[#192741]/10"
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ======================== PHASE 3: RESULT & REVIEW ========================
  const totalCorrect = questions.filter((q) => answers[q.id] === q.correctAnswer).length;
  const totalPct = questions.length > 0 ? Math.round((totalCorrect / questions.length) * 100) : 0;
  const passed = totalPct >= 60;
  const reviewList = onlyWrongReview
    ? questions.filter((q) => answers[q.id] !== q.correctAnswer)
    : questions;

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Score Summary */}
      <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl ${
                passed ? "bg-[#08665B]/12 text-[#08665B]" : "bg-[#E77960]/15 text-[#c9563c]"
              }`}
            >
              {passed ? <CheckCircle2 className="h-8 w-8" /> : <XCircle className="h-8 w-8" />}
            </div>
            <div>
              <div className="text-xs font-bold uppercase text-[#08665B]">
                Hasil Simulasi JLPT N{level}
              </div>
              <h1 className="text-2xl font-bold text-[#192741]">
                {totalCorrect} / {questions.length} Benar ({totalPct}%)
              </h1>
              <p className="text-xs text-[#192741]/65">
                +{totalCorrect * 5} XP ditambahkan ·{" "}
                {passed ? "Target latihan tercapai (≥ 60%)" : "Perlu penguatan konsep (< 60%)"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPhase("setup")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#065249]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Simulasi Baru
          </button>
        </div>

        {/* Section Breakdown */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          {sectionBreakdown.map((sec) => (
            <div key={sec.id} className="rounded-2xl bg-[#FAF8F3] p-3.5">
              <div className="text-xs font-bold text-[#192741]">{sec.label}</div>
              <div className="mt-1 text-lg font-bold text-[#08665B]">
                {sec.correct}/{sec.total} ({sec.pct}%)
              </div>
              <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#192741]/10">
                <div
                  className="h-full rounded-full bg-[#08665B]"
                  style={{ width: `${sec.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Pembahasan */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-bold text-[#192741]">
            Pembahasan Lengkap ({reviewList.length} soal)
          </h2>
          <label className="flex items-center gap-2 text-xs font-semibold text-[#192741]">
            <input
              type="checkbox"
              checked={onlyWrongReview}
              onChange={(e) => setOnlyWrongReview(e.target.checked)}
              className="h-4 w-4 accent-[#E77960]"
            />
            Tampilkan hanya yang salah
          </label>
        </div>

        {reviewList.map((q) => {
          const userAns = answers[q.id];
          const ok = userAns === q.correctAnswer;
          return (
            <div
              key={q.id}
              className={`rounded-2xl border bg-white p-4 shadow-sm ${
                ok ? "border-[#08665B]/25" : "border-[#E77960]/35"
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#192741]/60">{q.sectionLabel}</span>
                <span className={`font-bold ${ok ? "text-[#08665B]" : "text-[#c9563c]"}`}>
                  {ok ? "Benar" : "Salah"}
                </span>
              </div>
              <div className="mt-1.5 text-lg font-bold text-[#192741]">{q.promptJa}</div>
              <div className="mt-2 flex flex-wrap gap-3 text-xs">
                <span>
                  Jawabanmu: <strong>{userAns ?? "(Tidak dijawab)"}</strong>
                </span>
                <span className="text-[#08665B]">
                  Kunci: <strong>{q.correctAnswer}</strong>
                </span>
              </div>
              <p className="mt-2 rounded-xl bg-[#FAF8F3] p-2.5 text-xs leading-relaxed text-[#192741]/85">
                {q.explanationId}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
