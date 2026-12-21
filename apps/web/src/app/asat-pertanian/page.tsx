"use client";

import React, { useMemo, useState } from "react";
import {
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  RotateCcw,
  Search,
  Sprout,
  Volume2,
  XCircle,
} from "lucide-react";
import { ASAT_TRACKS, type AsatTrackId } from "@/data/asatData";
import { addUserXpCloud } from "@/lib/accountSync";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

export default function AsatPertanianPage() {
  const [trackId, setTrackId] = useState<AsatTrackId>("crop-tg2");
  const [tab, setTab] = useState<"materi" | "kamus" | "cbt">("materi");
  const [searchTerm, setSearchTerm] = useState("");

  // CBT Quiz State
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const track = useMemo(
    () => ASAT_TRACKS.find((t) => t.id === trackId) ?? ASAT_TRACKS[0],
    [trackId]
  );

  const filteredTerms = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return track.terms;
    return track.terms.filter(
      (t) =>
        t.ja.toLowerCase().includes(q) ||
        t.reading.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
    );
  }, [track.terms, searchTerm]);

  const handleSelectTrack = (id: AsatTrackId) => {
    setTrackId(id);
    setAnswers({});
    setSubmitted(false);
    setSearchTerm("");
  };

  const correctCount = useMemo(() => {
    return track.questions.filter((q) => answers[q.id] === q.correctIndex).length;
  }, [track.questions, answers]);

  const scorePct = Math.round((correctCount / Math.max(track.questions.length, 1)) * 100);

  const handleSubmitCbt = () => {
    setSubmitted(true);
    void addUserXpCloud(30);
  };

  return (
    <div className="space-y-6">
      {/* Header & 4-Track Selector */}
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-1 text-xs font-bold text-[#08665B]">
              <Sprout className="h-3.5 w-3.5" /> ASAT · 農業技能測定試験（全国農業会議所 / NCA）
            </span>
            <h1 className="mt-2.5 text-2xl font-bold text-[#192741]">
              Modul Ujian Pertanian &amp; Peternakan (TG-1 &amp; TG-2)
            </h1>
            <p className="mt-1 max-w-3xl text-sm text-[#192741]/70">
              Persiapan resmi ujian keterampilan <strong>耕種農業 (Pertanian)</strong> dan{" "}
              <strong>畜産農業 (Peternakan)</strong> untuk <strong>Tokutei Ginou 1</strong> dan{" "}
              <strong>Tokutei Ginou 2 (Level Supervisor)</strong> sesuai silabus{" "}
              <code>asat-nca.jp</code>.
            </p>
          </div>
          <a
            href={track.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#08665B]/30 bg-[#08665B]/8 px-3.5 py-2 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/15"
          >
            Situs Resmi NCA (asat-nca.jp) <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 4 Track Buttons */}
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {ASAT_TRACKS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => handleSelectTrack(t.id)}
              className={`rounded-2xl border-2 p-3.5 text-left transition ${
                trackId === t.id
                  ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                  : "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    trackId === t.id
                      ? "bg-white/20 text-white"
                      : t.level === "TG-2"
                        ? "bg-[#E77960]/15 text-[#b8462c]"
                        : "bg-[#08665B]/12 text-[#08665B]"
                  }`}
                >
                  {t.level} · {t.domain}
                </span>
                {t.level === "TG-2" && (
                  <span
                    className={`text-[10px] font-bold ${
                      trackId === t.id ? "text-white/85" : "text-[#b8462c]"
                    }`}
                  >
                    日本語のみ
                  </span>
                )}
              </div>
              <div className="mt-1.5 text-xs font-bold">{t.badge}</div>
              <div
                className={`mt-0.5 text-[10.5px] ${
                  trackId === t.id ? "text-white/85" : "text-[#192741]/60"
                }`}
              >
                {t.titleJa}
              </div>
            </button>
          ))}
        </div>

        {/* Official Exam Spec Bar */}
        <div className="mt-4 grid gap-2 rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4 text-xs sm:grid-cols-3">
          <div>
            <span className="font-bold text-[#08665B]">Format &amp; Durasi:</span>{" "}
            CBT {track.durationMin} menit ({track.questionCountDesc})
          </div>
          <div>
            <span className="font-bold text-[#08665B]">Bahasa Ujian:</span> {track.examLanguage}
          </div>
          <div>
            <span className="font-bold text-[#08665B]">Standar Lulus:</span> ≥ 60% (Kriteria NCA
            {track.level === "TG-2" ? " · ≥80% batas lolos syarat perpanjangan khusus 1 thn" : ""})
          </div>
        </div>

        {/* Sub-Tabs */}
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab("materi")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === "materi"
                ? "bg-[#192741] text-white"
                : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" /> Ringkasan Materi ({track.chapters.length} Bab)
          </button>
          <button
            type="button"
            onClick={() => setTab("kamus")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === "kamus"
                ? "bg-[#192741] text-white"
                : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
            }`}
          >
            <Volume2 className="h-3.5 w-3.5" /> Kamus Istilah &amp; Audio ({track.terms.length})
          </button>
          <button
            type="button"
            onClick={() => setTab("cbt")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              tab === "cbt"
                ? "bg-[#08665B] text-white"
                : "bg-[#08665B]/10 text-[#08665B] hover:bg-[#08665B]/20"
            }`}
          >
            <ClipboardCheck className="h-3.5 w-3.5" /> Simulasi CBT ({track.questions.length} Soal)
          </button>
        </div>
      </div>

      {/* TAB 1: RINGKASAN MATERI RESMI */}
      {tab === "materi" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-[#08665B]/20 bg-[#08665B]/5 p-4 text-xs leading-relaxed text-[#192741]">
            <strong className="text-[#08665B]">Fokus {track.titleId}:</strong> {track.summaryId}
          </div>

          {track.chapters.map((ch) => (
            <div
              key={ch.id}
              className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm"
            >
              <div className="text-xs font-bold text-[#08665B]">{ch.titleJa}</div>
              <h2 className="mt-0.5 text-lg font-bold text-[#192741]">{ch.titleId}</h2>

              <div className="mt-4 space-y-3">
                {ch.points.map((pt, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-4"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold text-[#192741]">{pt.termJa}</div>
                        <div className="text-[11px] text-[#192741]/60">{pt.reading}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakJa(pt.termJa)}
                        className="rounded-lg bg-white p-2 text-[#08665B] shadow-2xs hover:bg-[#08665B] hover:text-white"
                        title="Dengar pelafalan Jepang"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#192741]/85">{pt.detailId}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl border border-[#E77960]/35 bg-[#E77960]/8 p-3 text-xs text-[#192741]">
                <strong className="text-[#b8462c]">Tips Ujian ASAT:</strong> {ch.examTip}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: KAMUS ISTILAH & AUDIO */}
      {tab === "kamus" && (
        <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-base font-bold text-[#192741]">
              Kamus Istilah Lapangan — {track.badge}
            </h2>
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-[#192741]/45" />
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari kanji, hiragana, atau arti..."
                className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pl-9 pr-3 text-xs outline-none focus:border-[#08665B]"
              />
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTerms.map((term, idx) => (
              <div
                key={idx}
                className="flex items-start justify-between gap-2 rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-3.5"
              >
                <div>
                  <span className="rounded-full bg-[#08665B]/12 px-2 py-0.5 text-[10px] font-bold text-[#08665B]">
                    {term.category}
                  </span>
                  <div className="mt-1.5 text-sm font-bold text-[#192741]">{term.ja}</div>
                  <div className="text-[11px] text-[#192741]/60">{term.reading}</div>
                  <div className="mt-1 text-xs font-medium text-[#08665B]">{term.id}</div>
                </div>
                <button
                  type="button"
                  onClick={() => speakJa(term.ja)}
                  className="shrink-0 rounded-lg bg-white p-2 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                  title="Putar suara"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: SIMULASI CBT */}
      {tab === "cbt" && (
        <div className="space-y-4">
          {submitted && (
            <div
              className={`flex flex-wrap items-center justify-between gap-4 rounded-3xl border-2 p-5 ${
                scorePct >= 60
                  ? "border-[#08665B] bg-[#08665B]/8"
                  : "border-[#E77960] bg-[#E77960]/10"
              }`}
            >
              <div className="flex items-center gap-3">
                <Award
                  className={`h-9 w-9 ${scorePct >= 60 ? "text-[#08665B]" : "text-[#c9563c]"}`}
                />
                <div>
                  <div className="text-sm font-bold text-[#192741]">
                    Skor Simulasi {track.badge}: {correctCount}/{track.questions.length} (
                    {scorePct}%)
                  </div>
                  <p className="text-xs text-[#192741]/75">
                    {scorePct >= 60
                      ? "LULUS batas acuan (≥60%)! Pertahankan dan pelajari pembahasan di bawah (+30 XP)."
                      : "Belum mencapai batas acuan 60%. Pelajari kembali pembahasan dan ulangi simulasi."}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSubmitted(false);
                }}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#192741] shadow-2xs hover:bg-[#FAF8F3]"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Ulangi Simulasi
              </button>
            </div>
          )}

          {track.questions.map((q, qIdx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctIndex;
            return (
              <div
                key={q.id}
                className="rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#08665B]/12 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
                    Soal #{qIdx + 1} · {q.category}
                  </span>
                  {q.audioText && (
                    <button
                      type="button"
                      onClick={() => speakJa(q.audioText!)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#E77960] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#d3674e]"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> Putar Audio Soal (ja-JP)
                    </button>
                  )}
                </div>

                <div className="mt-3 text-sm font-bold leading-relaxed text-[#192741]">
                  {q.promptJa}
                </div>
                {q.promptId && (
                  <div className="mt-1 text-xs text-[#192741]/65">{q.promptId}</div>
                )}

                <div className="mt-3 space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const selected = chosen === optIdx;
                    let cls =
                      "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50";
                    if (submitted) {
                      if (optIdx === q.correctIndex) {
                        cls = "border-[#08665B] bg-[#08665B]/12 font-bold text-[#08665B]";
                      } else if (selected) {
                        cls = "border-[#c9563c] bg-[#E77960]/12 text-[#b8462c]";
                      }
                    } else if (selected) {
                      cls = "border-[#08665B] bg-[#08665B] font-bold text-white";
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${cls}`}
                      >
                        <span>
                          {String.fromCharCode(65 + optIdx)}. {opt}
                        </span>
                        {submitted && optIdx === q.correctIndex && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#08665B]" />
                        )}
                        {submitted && selected && optIdx !== q.correctIndex && (
                          <XCircle className="h-4 w-4 shrink-0 text-[#c9563c]" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div
                    className={`mt-3 rounded-xl p-3 text-xs leading-relaxed ${
                      isCorrect
                        ? "bg-[#08665B]/8 text-[#192741]"
                        : "bg-[#E77960]/10 text-[#192741]"
                    }`}
                  >
                    <strong>{isCorrect ? "Benar! " : "Pembahasan: "}</strong>
                    {q.explanationId}
                  </div>
                )}
              </div>
            );
          })}

          {!submitted && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleSubmitCbt}
                disabled={Object.keys(answers).length === 0}
                className="inline-flex items-center gap-2 rounded-2xl bg-[#08665B] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#065249] disabled:opacity-40"
              >
                <ClipboardCheck className="h-4 w-4" /> Periksa Jawaban &amp; Hitung Skor (+30 XP)
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
