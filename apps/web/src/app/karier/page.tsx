"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useState } from "react";
import {
  Briefcase,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Volume2,
} from "lucide-react";
import { RirekishoGenerator } from "@/components/RirekishoGenerator";
import { KkJepangGenerator } from "@/components/KkJepangGenerator";
import {
  MENSETSU_QUESTIONS,
  SSW_FIELDS,
  type SswFieldId,
} from "@/data/karierData";
import type { SenseiStructuredResponse } from "@/types/learning";

function speakJapanese(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

export default function KarierPage() {
  const learning = useLearning();
  const [tab, setTab] = useState<"rirekisho" | "kk" | "mensetsu">("rirekisho");
  const [fieldId, setFieldId] = useState<SswFieldId>("perhotelan");

  // Mensetsu State
  const [qIdx, setQIdx] = useState(0);
  const [studentAnswer, setStudentAnswer] = useState("");
  const [showSample, setShowSample] = useState(false);
  const [recording, setRecording] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [senseiLoading, setSenseiLoading] = useState(false);
  const [mensetsuReply, setMensetsuReply] = useState<SenseiStructuredResponse | null>(null);

  const selectedField = SSW_FIELDS.find((f) => f.id === fieldId) ?? SSW_FIELDS[0];
  const currentQ = MENSETSU_QUESTIONS[qIdx];

  const handleVoiceInput = () => {
    if (typeof window === "undefined") return;
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike })
        .webkitSpeechRecognition;

    if (!SpeechRec) {
      setVoiceNotice(
        "Browser ini belum mendukung rekaman suara otomatis. Silakan ketik jawabanmu langsung di kotak teks."
      );
      return;
    }

    setVoiceNotice(null);
    const rec = new SpeechRec();
    rec.lang = "ja-JP";
    rec.interimResults = false;
    setRecording(true);

    rec.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? "";
      if (transcript) {
        setStudentAnswer((prev) => (prev ? `${prev} ${transcript}` : transcript));
      }
    };
    rec.onerror = () => {
      setVoiceNotice("Izin mikrofon ditolak atau tidak terdengar. Lanjutkan lewat teks.");
      setRecording(false);
    };
    rec.onend = () => {
      setRecording(false);
    };
    rec.start();
  };

  const handleEvaluateMensetsu = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentAnswer.trim() || senseiLoading) return;
    setSenseiLoading(true);
    try {
      const res = await fetch("/api/sensei", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Evaluasi jawaban wawancara kerja Jepang (${selectedField.labelId}) untuk pertanyaan "${currentQ.questionJa}": "${studentAnswer.trim()}"`,
          contextType: "mensetsu",
          careerContext: {
            fieldId: selectedField.labelId,
            fieldJa: selectedField.labelJa,
            questionJa: currentQ.questionJa,
            studentAnswer: studentAnswer.trim(),
          },
        }),
      });
      const data = (await res.json()) as SenseiStructuredResponse;
      setMensetsuReply(data);
      learning.addXp(20);
    } finally {
      setSenseiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-6 shadow-sm print:hidden">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-1 text-xs font-bold text-[#08665B]">
              <Briefcase className="h-3.5 w-3.5" /> Karier di Jepang · Magang · TG (SSW) · Gijinkoku
            </span>
            <h1 className="mt-2.5 text-2xl font-bold text-[#192741]">
              Generator Rirekisho (履歴書) &amp; Simulator Wawancara (面接)
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-[#192741]/70">
              Susun <strong>履歴書</strong> sesuai standar visa Jepang (<strong>Magang</strong>,{" "}
              <strong>Tokutei Ginou / TG</strong>, atau <strong>Gijinkoku</strong>) siap cetak PDF,
              serta latih wawancara kerja dengan koreksi Keigo dari AI Sensei.
            </p>
          </div>

          <div className="flex gap-1.5 rounded-xl bg-[#FAF8F3] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setTab("rirekisho")}
              className={`rounded-lg px-4 py-2 transition ${
                tab === "rirekisho"
                  ? "bg-[#08665B] text-white shadow-xs"
                  : "text-[#192741]/70 hover:text-[#192741]"
              }`}
            >
              Rirekisho (Magang · TG · Gijinkoku)
            </button>
            <button
              type="button"
              onClick={() => setTab("kk")}
              className={`rounded-lg px-4 py-2 transition ${
                tab === "kk"
                  ? "bg-[#08665B] text-white shadow-xs"
                  : "text-[#192741]/70 hover:text-[#192741]"
              }`}
            >
              KK Jepang (戸籍謄本)
            </button>
            <button
              type="button"
              onClick={() => setTab("mensetsu")}
              className={`rounded-lg px-4 py-2 transition ${
                tab === "mensetsu"
                  ? "bg-[#08665B] text-white shadow-xs"
                  : "text-[#192741]/70 hover:text-[#192741]"
              }`}
            >
              Simulator Wawancara (7 Soal)
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: RIREKISHO 3-TEMPLATE GENERATOR */}
      {tab === "rirekisho" && <RirekishoGenerator />}

      {/* TAB 2: KK JEPANG (戸籍謄本) GENERATOR */}
      {tab === "kk" && <KkJepangGenerator />}

      {/* TAB 3: SIMULATOR WAWANCARA MENSETSU */}
      {tab === "mensetsu" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#192741]/10 bg-white p-3.5 shadow-sm">
            <span className="text-xs font-bold text-[#192741]/60">Bidang Wawancara:</span>
            {SSW_FIELDS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFieldId(f.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  fieldId === f.id
                    ? "bg-[#08665B] text-white"
                    : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
                }`}
              >
                {f.labelId}
              </button>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-[270px_1fr]">
            <div className="flex flex-col gap-2">
              {MENSETSU_QUESTIONS.map((q, idx) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => {
                    setQIdx(idx);
                    setStudentAnswer("");
                    setMensetsuReply(null);
                    setShowSample(false);
                  }}
                  className={`rounded-2xl border p-3.5 text-left transition ${
                    idx === qIdx
                      ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                      : "border-[#192741]/12 bg-white text-[#192741] hover:border-[#08665B]/40"
                  }`}
                >
                  <div
                    className={`text-[10px] font-bold ${
                      idx === qIdx ? "text-white/80" : "text-[#08665B]"
                    }`}
                  >
                    Pertanyaan #{q.order}
                  </div>
                  <div className="mt-0.5 text-xs font-bold">{q.category}</div>
                </button>
              ))}
            </div>

            <div className="rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="rounded-full bg-[#08665B]/12 px-3 py-0.5 text-xs font-bold text-[#08665B]">
                    Pewawancara · {selectedField.labelJa}
                  </span>
                  <h2 className="mt-3 text-2xl font-bold text-[#192741]">
                    {currentQ.questionJa}
                  </h2>
                  <div className="mt-1 text-xs text-[#192741]/60">
                    {currentQ.questionReading}
                  </div>
                  <div className="mt-1.5 text-sm font-semibold text-[#08665B]">
                    {currentQ.questionId}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => speakJapanese(currentQ.questionJa)}
                  className="shrink-0 rounded-xl bg-[#FAF8F3] p-3 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                  title="Dengar pertanyaan pewawancara"
                >
                  <Volume2 className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 rounded-2xl border border-[#E77960]/30 bg-[#E77960]/8 p-3.5 text-xs leading-relaxed text-[#192741]">
                <strong className="text-[#b8462c]">Etika Wawancara Jepang:</strong>{" "}
                {currentQ.etiquetteTip}
              </div>

              <form onSubmit={handleEvaluateMensetsu} className="mt-5 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#192741]">
                    Jawabanmu (Bahasa Jepang / Romaji)
                  </label>
                  <button
                    type="button"
                    onClick={handleVoiceInput}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                      recording
                        ? "bg-[#E77960] text-white"
                        : "border border-[#192741]/15 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]"
                    }`}
                  >
                    {recording ? (
                      <>
                        <MicOff className="h-3.5 w-3.5" /> Mendengarkan (ja-JP)...
                      </>
                    ) : (
                      <>
                        <Mic className="h-3.5 w-3.5 text-[#08665B]" /> Rekam Suara (ja-JP)
                      </>
                    )}
                  </button>
                </div>

                {voiceNotice && <p className="text-xs text-[#c9563c]">{voiceNotice}</p>}

                <textarea
                  rows={4}
                  value={studentAnswer}
                  onChange={(e) => setStudentAnswer(e.target.value)}
                  placeholder="Tulis atau ucapkan jawabanmu di sini (mis. はじめまして。...と申します。)"
                  className="w-full rounded-2xl border border-[#192741]/15 bg-[#FAF8F3] p-4 text-sm text-[#192741] outline-none focus:border-[#08665B]"
                />

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setShowSample((prev) => !prev)}
                    className="text-xs font-bold text-[#192741]/70 hover:text-[#08665B]"
                  >
                    {showSample ? "Sembunyikan Contoh Jawaban" : "Lihat Contoh Jawaban Keigo"}
                  </button>
                  <button
                    type="submit"
                    disabled={senseiLoading || !studentAnswer.trim()}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-40"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {senseiLoading ? "Menilai..." : "Nilai & Koreksi AI Sensei (+20 XP)"}
                  </button>
                </div>
              </form>

              {showSample && (
                <div className="mt-4 rounded-2xl bg-[#FAF8F3] p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs font-bold text-[#08665B]">
                      Contoh Jawaban Sopan (Standar Wawancara Jepang)
                    </div>
                    <button
                      type="button"
                      onClick={() => speakJapanese(currentQ.sampleAnswerJa)}
                      className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#08665B]"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> Shadowing Audio
                    </button>
                  </div>
                  <p className="mt-2 text-sm font-bold text-[#192741]">
                    {currentQ.sampleAnswerJa}
                  </p>
                  <p className="mt-1 text-xs text-[#192741]/60">{currentQ.sampleAnswerReading}</p>
                  <p className="mt-1.5 text-xs text-[#08665B]">{currentQ.sampleAnswerId}</p>
                </div>
              )}

              {mensetsuReply && (
                <div className="mt-5 rounded-2xl border border-[#08665B]/25 bg-[#08665B]/5 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#08665B]">
                      <Sparkles className="h-4 w-4 text-[#E77960]" /> Koreksi AI Sensei
                    </div>
                    {mensetsuReply.corrected_ja && (
                      <button
                        type="button"
                        onClick={() => speakJapanese(mensetsuReply.corrected_ja)}
                        className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#08665B]"
                      >
                        <Volume2 className="h-3.5 w-3.5" /> Dengar Versi Alami
                      </button>
                    )}
                  </div>
                  {mensetsuReply.corrected_ja && (
                    <div className="mt-2 rounded-xl bg-white p-3 text-sm font-bold text-[#192741]">
                      {mensetsuReply.corrected_ja}
                    </div>
                  )}
                  <p className="mt-2 text-xs leading-relaxed text-[#192741]/90">
                    {mensetsuReply.reason_id}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
