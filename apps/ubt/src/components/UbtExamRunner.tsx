"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  Flag,
  Maximize2,
  Printer,
  RotateCcw,
  Volume2,
  XCircle,
} from "lucide-react";
import type { UbtPackage, UbtSection } from "@/lib/types";
import { SECTION_LABELS, scoreUbtAttempt } from "@/lib/ubtScoring";

interface SavedState {
  answers: Record<string, string>;
  flags: Record<string, boolean>;
  remainingSec: number;
  audioPlays: Record<string, number>;
  tabSwitches?: number;
  submitted: boolean;
  completedAt?: string;
}

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export interface ExamRunnerStudentSession {
  studentId?: string;
  studentName: string;
  className: string;
  senseiName: string;
}

export function UbtExamRunner({
  pkg,
  studentSession = null,
}: {
  pkg: UbtPackage;
  studentSession?: ExamRunnerStudentSession | null;
}) {
  const storageKey = `ubt_attempt_v1_${pkg.id}_${studentSession?.studentId ?? "guest"}`;
  const defaultSec = pkg.durationMinutes * 60;

  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const [audioPlays, setAudioPlays] = useState<Record<string, number>>({});
  const [remainingSec, setRemainingSec] = useState(defaultSec);
  const [submitted, setSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<"all" | "wrong">("wrong");
  const [participantName, setParticipantName] = useState(studentSession?.studentName ?? "");
  const [lpkName, setLpkName] = useState(
    studentSession ? `${studentSession.className} · ${studentSession.senseiName}` : ""
  );
  const [completedAt, setCompletedAt] = useState<string>("");
  const [loaded, setLoaded] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [serverSaveState, setServerSaveState] = useState<"idle" | "saving" | "saved" | "local_only">("idle");
  const [tabSwitches, setTabSwitches] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [guardWarning, setGuardWarning] = useState<string | null>(null);
  const lastViolationRef = useRef<number>(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    try {
      if (studentSession) {
        setParticipantName(studentSession.studentName);
        setLpkName(`${studentSession.className} · ${studentSession.senseiName}`);
      } else {
        const profileRaw = localStorage.getItem("ubt_participant_profile_v1");
        if (profileRaw) {
          const prof = JSON.parse(profileRaw) as { name?: string; lpk?: string };
          if (prof.name) setParticipantName(prof.name);
          if (prof.lpk) setLpkName(prof.lpk);
        }
      }
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedState & { completedAt?: string };
        setAnswers(parsed.answers ?? {});
        setFlags(parsed.flags ?? {});
        setAudioPlays(parsed.audioPlays ?? {});
        setTabSwitches(typeof parsed.tabSwitches === "number" ? parsed.tabSwitches : 0);
        setRemainingSec(typeof parsed.remainingSec === "number" ? parsed.remainingSec : defaultSec);
        setSubmitted(Boolean(parsed.submitted));
        if (parsed.completedAt) setCompletedAt(parsed.completedAt);
      }
    } catch {
      // ignore
    }
    setLoaded(true);
  }, [storageKey, defaultSec, studentSession]);

  useEffect(() => {
    if (!loaded || studentSession) return;
    try {
      localStorage.setItem(
        "ubt_participant_profile_v1",
        JSON.stringify({ name: participantName, lpk: lpkName })
      );
    } catch {
      // ignore
    }
  }, [loaded, studentSession, participantName, lpkName]);

  useEffect(() => {
    if (!loaded) return;
    try {
      const state: SavedState = {
        answers,
        flags,
        remainingSec,
        audioPlays,
        tabSwitches,
        submitted,
        completedAt,
      };
      localStorage.setItem(storageKey, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [loaded, storageKey, answers, flags, remainingSec, audioPlays, tabSwitches, submitted, completedAt]);

  useEffect(() => {
    if (!loaded || submitted) return;

    const recordLeave = (reason: string) => {
      const now = Date.now();
      if (now - lastViolationRef.current < 1200) return;
      lastViolationRef.current = now;
      setTabSwitches((prev) => {
        const next = prev + 1;
        setGuardWarning(
          `Peringatan Pengawas UBT: Anda terdeteksi ${reason} (${next}×). Aktivitas ini tercatat ke laporan Sensei.`
        );
        return next;
      });
    };

    const onVisibility = () => {
      if (document.hidden) recordLeave("berpindah tab / aplikasi");
    };
    const onBlur = () => {
      recordLeave("keluar dari jendela ujian");
    };
    const onFullscreenChange = () => {
      const active = Boolean(document.fullscreenElement);
      setIsFullscreen(active);
      if (!active) recordLeave("keluar dari mode layar penuh");
    };

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("blur", onBlur);
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("fullscreenchange", onFullscreenChange);
    };
  }, [loaded, submitted]);

  const enterFullscreen = async () => {
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      }
    } catch {
      // ignore if browser blocks
    }
  };

  const submitExam = () => {
    stopAllAudio();
    if (document.fullscreenElement && document.exitFullscreen) {
      void document.exitFullscreen().catch(() => undefined);
    }
    setSubmitted(true);
    setCompletedAt(
      new Date().toLocaleString("id-ID", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    );
    if (studentSession) {
      setServerSaveState("saving");
      const usedSec = Math.max(0, defaultSec - remainingSec);
      fetch("/api/attempts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          packageId: pkg.id,
          answers,
          durationSec: usedSec,
          tabSwitches,
        }),
      })
        .then((r) => r.json())
        .then((d: { saved?: boolean }) => {
          setServerSaveState(d.saved ? "saved" : "local_only");
        })
        .catch(() => setServerSaveState("local_only"));
    } else {
      setServerSaveState("local_only");
    }
  };

  useEffect(() => {
    if (!loaded || submitted) return;
    const timer = setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          submitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [loaded, submitted]);

  const result = useMemo(
    () => scoreUbtAttempt(pkg.questions, answers, pkg.track),
    [pkg.questions, answers, pkg.track]
  );

  const q = pkg.questions[idx];
  const playsUsed = q ? (audioPlays[q.id] ?? 0) : 0;
  const maxAudioPlays = 2;

  const stopAllAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsAudioPlaying(false);
  };

  useEffect(() => {
    stopAllAudio();
    return () => {
      stopAllAudio();
    };
  }, [idx]);

  const handlePlayAudio = () => {
    if (!q) return;
    const text = q.audioText || q.promptJa;
    if (!submitted && q.section === "choukai" && playsUsed >= maxAudioPlays) return;

    stopAllAudio();
    setAudioPlays((prev) => ({ ...prev, [q.id]: (prev[q.id] ?? 0) + 1 }));

    if (q.audioUrl && typeof Audio !== "undefined") {
      const audio = new Audio(q.audioUrl);
      audioRef.current = audio;
      setIsAudioPlaying(true);
      audio.onended = () => {
        setIsAudioPlaying(false);
      };
      audio.onerror = () => {
        setIsAudioPlaying(false);
        speakJa(text);
      };
      audio.play().catch(() => {
        setIsAudioPlaying(false);
        speakJa(text);
      });
      return;
    }

    speakJa(text);
  };

  const handleReset = () => {
    stopAllAudio();
    setAnswers({});
    setFlags({});
    setAudioPlays({});
    setRemainingSec(defaultSec);
    setSubmitted(false);
    setIdx(0);
    try {
      localStorage.removeItem(storageKey);
    } catch {
      // ignore
    }
  };

  const handleExportCsv = () => {
    const rows = [
      ["No", "ID", "Seksi", "Jawaban Siswa", "Kunci", "Status"],
      ...pkg.questions.map((item, i) => {
        const picked = answers[item.id] ?? "-";
        const status = picked === item.correctAnswer ? "BENAR" : "SALAH";
        return [String(i + 1), item.id, item.section, picked, item.correctAnswer, status];
      }),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `hasil-${pkg.id}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (submitted) {
    const usedSec = Math.max(0, defaultSec - remainingSec);
    const reviewItems = pkg.questions
      .map((item, i) => ({ item, num: i + 1, picked: answers[item.id] }))
      .filter((r) => (reviewFilter === "wrong" ? r.picked !== r.item.correctAnswer : true));

    return (
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 print:max-w-none print:p-0">
        <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-teal-600"
          >
            <ArrowLeft className="h-4 w-4" /> Kembali ke Katalog UBT
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            {serverSaveState === "saved" && (
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800">
                Tersimpan ke Rekap Sensei
              </span>
            )}
            {serverSaveState === "saving" && (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600">
                Menyimpan nilai...
              </span>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2 text-xs font-bold text-white hover:bg-teal-600"
            >
              <Printer className="h-4 w-4" /> Download PDF Laporan
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-700 hover:border-teal-600"
            >
              <Download className="h-4 w-4" /> Ekspor CSV
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
            >
              <RotateCcw className="h-4 w-4" /> Ulangi Ujian
            </button>
          </div>
        </div>

        {/* Participant Identity Bar for Official PDF Report */}
        <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs sm:grid-cols-2 print:hidden">
          <div>
            <label className="block text-[11px] font-bold text-slate-500">
              Nama Peserta (untuk PDF Laporan)
            </label>
            <input
              type="text"
              value={participantName}
              onChange={(e) => setParticipantName(e.target.value)}
              placeholder="Contoh: Budi Santoso"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-900 focus:border-teal-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-slate-500">
              Kelas / Asal LPK (opsional)
            </label>
            <input
              type="text"
              value={lpkName}
              onChange={(e) => setLpkName(e.target.value)}
              placeholder="Contoh: LPK Sakura / Angkatan 12"
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-1.5 text-xs text-slate-900 focus:border-teal-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Score Summary Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5 print:border-slate-300 print:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                Laporan Hasil Resmi UBT Sensei
              </span>
              <h1 className="mt-1 text-2xl font-extrabold text-slate-900">{pkg.title}</h1>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
                <span>
                  <strong>Peserta:</strong> {participantName.trim() || "Peserta UBT"}
                </span>
                {lpkName.trim() && (
                  <span>
                    <strong>LPK / Kelas:</strong> {lpkName.trim()}
                  </span>
                )}
                <span>
                  <strong>Kode Paket:</strong> {pkg.id}
                </span>
                <span>
                  <strong>Durasi Terpakai:</strong> {formatTime(usedSec)}
                </span>
                {completedAt && (
                  <span>
                    <strong>Selesai:</strong> {completedAt}
                  </span>
                )}
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-black text-slate-900">
                {result.scaledScore250} <span className="text-base font-bold text-slate-400">/ 250</span>
              </div>
              <div
                className={`mt-1 inline-block rounded-full px-3 py-0.5 text-xs font-bold ${
                  result.passedJft
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                {pkg.track === "jft" ? result.cefrBand : `${result.percentage}% Benar`}
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl bg-slate-50 p-3.5">
              <div className="text-xs font-semibold text-slate-500">Jawaban Benar</div>
              <div className="mt-1 text-xl font-extrabold text-slate-900">
                {result.correctCount} / {result.totalQuestions} ({result.percentage}%)
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5">
              <div className="text-xs font-semibold text-slate-500">Soal Terjawab</div>
              <div className="mt-1 text-xl font-extrabold text-slate-900">
                {result.answeredCount} / {result.totalQuestions}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5">
              <div className="text-xs font-semibold text-slate-500">Status Target</div>
              <div className="mt-1 text-xl font-extrabold text-teal-700">
                {result.passedJft ? "Lulus Target" : "Perlu Latihan Lagi"}
              </div>
            </div>
          </div>

          {/* Per-section breakdown */}
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {(Object.keys(result.sectionStats) as UbtSection[])
              .filter((sec) => result.sectionStats[sec].total > 0)
              .map((sec) => {
                const st = result.sectionStats[sec];
                return (
                  <div key={sec} className="rounded-xl border border-slate-200 p-3 text-xs">
                    <div className="font-bold text-slate-700">{SECTION_LABELS[sec]}</div>
                    <div className="mt-1 text-sm font-extrabold text-teal-700">
                      {st.correct} / {st.total}
                    </div>
                  </div>
                );
              })}
          </div>
        </div>

        {/* Detailed Review */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4 print:border-slate-300 print:shadow-none">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-slate-900">Pembahasan Jawaban</h2>
            <div className="flex gap-2 print:hidden">
              <button
                type="button"
                onClick={() => setReviewFilter("wrong")}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  reviewFilter === "wrong"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                Salah / Kosong ({result.totalQuestions - result.correctCount})
              </button>
              <button
                type="button"
                onClick={() => setReviewFilter("all")}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold ${
                  reviewFilter === "all"
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                Semua ({result.totalQuestions})
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {reviewItems.map(({ item, num, picked }) => {
              const ok = picked === item.correctAnswer;
              return (
                <div
                  key={item.id}
                  className={`break-inside-avoid rounded-xl border p-4 space-y-2 ${
                    ok ? "border-emerald-200 bg-emerald-50/40" : "border-rose-200 bg-rose-50/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-bold text-slate-500">
                      No. {num} · {SECTION_LABELS[item.section]}
                    </span>
                    {ok ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-rose-600" />
                    )}
                  </div>
                  <p className="whitespace-pre-line text-sm font-bold text-slate-900" lang="ja">
                    {item.promptJa}
                  </p>
                  <div className="text-xs space-y-1">
                    <p>
                      <span className="font-semibold text-slate-500">Jawaban Anda: </span>
                      <span className={ok ? "font-bold text-emerald-700" : "font-bold text-rose-700"} lang="ja">
                        {picked ?? "(Tidak dijawab)"}
                      </span>
                    </p>
                    {!ok && (
                      <p>
                        <span className="font-semibold text-slate-500">Kunci Benar: </span>
                        <span className="font-bold text-emerald-700" lang="ja">
                          {item.correctAnswer}
                        </span>
                      </p>
                    )}
                    <p className="pt-1 text-slate-700">{item.explanationId}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      {/* UBT Top Exam Bar */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-slate-900 px-4 py-3 text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-700"
            >
              Keluar
            </Link>
            <div>
              <h1 className="text-sm font-extrabold">{pkg.title}</h1>
              <p className="text-[11px] text-slate-300">
                Soal {idx + 1} dari {pkg.questions.length} · Terjawab {result.answeredCount}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {!isFullscreen && (
              <button
                type="button"
                onClick={() => void enterFullscreen()}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-bold text-slate-200 hover:bg-slate-700"
              >
                <Maximize2 className="h-3.5 w-3.5" /> Layar Penuh
              </button>
            )}
            <div
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-mono font-bold ${
                remainingSec < 300 ? "bg-rose-600 text-white" : "bg-slate-800 text-teal-300"
              }`}
            >
              <Clock className="h-4 w-4" />
              {formatTime(remainingSec)}
            </div>
            <button
              type="button"
              onClick={submitExam}
              className="rounded-lg bg-teal-600 px-4 py-1.5 text-xs font-extrabold text-white hover:bg-teal-500"
            >
              Selesai Ujian
            </button>
          </div>
        </div>
      </header>

      {guardWarning && (
        <div className="border-b border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-bold text-rose-800">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
              {guardWarning}
            </span>
            <div className="flex items-center gap-2">
              {!isFullscreen && (
                <button
                  type="button"
                  onClick={() => void enterFullscreen()}
                  className="rounded-lg bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-rose-700"
                >
                  Kembali Layar Penuh
                </button>
              )}
              <button
                type="button"
                onClick={() => setGuardWarning(null)}
                className="text-[11px] underline"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* UBT Main Exam Workspace */}
      <main className="mx-auto grid w-full max-w-6xl flex-1 gap-5 p-4 lg:grid-cols-[1fr_290px]">
        {/* Question Card */}
        <section
          onCopy={(e) => e.preventDefault()}
          onCut={(e) => e.preventDefault()}
          onContextMenu={(e) => e.preventDefault()}
          className="select-none rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex flex-col justify-between space-y-5"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">
                No. {idx + 1} · {SECTION_LABELS[q.section]}
              </span>
              <button
                type="button"
                onClick={() => setFlags((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-xs font-bold transition ${
                  flags[q.id]
                    ? "border-amber-500 bg-amber-50 text-amber-800"
                    : "border-slate-200 bg-white text-slate-600 hover:border-amber-400"
                }`}
              >
                <Flag className="h-3.5 w-3.5" />
                {flags[q.id] ? "Ditandai Ragu" : "Tandai Ragu"}
              </button>
            </div>

            {q.passageJa && (
              <div className="max-h-56 overflow-y-auto rounded-xl border-l-4 border-teal-600 bg-teal-50/50 p-4 text-sm leading-loose text-slate-800 whitespace-pre-line" lang="ja">
                {q.passageJa}
              </div>
            )}

            {q.image && (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={q.image} alt={q.promptJa} className="mx-auto max-h-52 object-contain" />
              </div>
            )}

            {(q.audioUrl || q.audioText || q.section === "choukai") && (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!submitted && q.section === "choukai" && playsUsed >= maxAudioPlays}
                    onClick={handlePlayAudio}
                    className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-40"
                  >
                    <Volume2 className="h-4 w-4" />{" "}
                    {isAudioPlaying ? "Memutar Audio..." : "Putar Audio Soal"}
                  </button>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      q.audioUrl
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-200 text-slate-600"
                    }`}
                  >
                    {q.audioUrl ? "Audio MP3" : "TTS Browser"}
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  {q.section === "choukai"
                    ? `Batas UBT: ${playsUsed} / ${maxAudioPlays} kali putar`
                    : `Diputar ${playsUsed}×`}
                </span>
              </div>
            )}

            <div>
              <p className="whitespace-pre-line text-lg font-bold leading-relaxed text-slate-900" lang="ja">
                {q.promptJa}
              </p>
              {q.promptId && <p className="mt-1 text-xs text-slate-500">{q.promptId}</p>}
            </div>

            <div className="grid gap-2.5 pt-2">
              {q.choices.map((choice, ci) => {
                const active = answers[q.id] === choice;
                return (
                  <button
                    key={choice}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: choice }))}
                    className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-base font-semibold transition ${
                      active
                        ? "border-teal-700 bg-teal-50 text-teal-950 ring-2 ring-teal-600/20"
                        : "border-slate-200 bg-white text-slate-800 hover:border-teal-600"
                    }`}
                    lang="ja"
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold ${
                        active ? "bg-teal-700 text-white" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {String.fromCharCode(65 + ci)}
                    </span>
                    <span>{choice}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-4">
            <button
              type="button"
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-slate-700 hover:border-teal-600 disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" /> Sebelumnya
            </button>
            {idx + 1 < pkg.questions.length ? (
              <button
                type="button"
                onClick={() => setIdx((i) => Math.min(pkg.questions.length - 1, i + 1))}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800"
              >
                Berikutnya <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={submitExam}
                className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-5 py-2 text-xs font-extrabold text-white hover:bg-teal-500"
              >
                Kumpulkan Jawaban
              </button>
            )}
          </div>
        </section>

        {/* Question Navigator Sidebar */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm space-y-4 h-fit">
          <div>
            <h2 className="text-sm font-extrabold text-slate-900">Navigator Nomor Soal</h2>
            <p className="text-xs text-slate-500">Klik nomor untuk berpindah cepat.</p>
          </div>
          <div className="grid grid-cols-5 gap-1.5">
            {pkg.questions.map((item, i) => {
              const isCurrent = i === idx;
              const isAnswered = Boolean(answers[item.id]);
              const isFlagged = Boolean(flags[item.id]);
              let cls = "border-slate-200 bg-slate-50 text-slate-700";
              if (isFlagged) cls = "border-amber-400 bg-amber-100 text-amber-900";
              else if (isAnswered) cls = "border-emerald-500 bg-emerald-100 text-emerald-900";
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setIdx(i)}
                  className={`rounded-lg border py-2 text-xs font-bold transition ${cls} ${
                    isCurrent ? "ring-2 ring-slate-900" : ""
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <div className="space-y-1.5 border-t border-slate-100 pt-3 text-[11px] text-slate-600">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-emerald-200 border border-emerald-500" /> Dijawab ({result.answeredCount})
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-amber-200 border border-amber-400" /> Ragu-ragu ({Object.values(flags).filter(Boolean).length})
            </div>
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded bg-slate-100 border border-slate-300" /> Belum Dijawab ({pkg.questions.length - result.answeredCount})
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}
