"use client";

import React, { useState } from "react";
import {
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Database,
  MessageSquare,
  Mic,
  MicOff,
  PenLine,
  Send,
  Sparkles,
  Volume2,
  XCircle,
} from "lucide-react";
import type {
  AdaptiveQuizItem,
  RagSourceCard,
  SenseiStructuredResponse,
} from "@/types/learning";

type AgentMode = "tutor" | "sakubun" | "roleplay" | "adaptive_quiz";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  correctedJa?: string;
  roleplayReplyJa?: string;
  roleplayReplyId?: string;
  quizItems?: AdaptiveQuizItem[];
  ragSources?: RagSourceCard[];
  sources?: string[];
  mode?: "gemini" | "editorial_fallback";
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
}

const AGENT_MODES: { id: AgentMode; label: string; desc: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "tutor", label: "Tutor Kurikulum (RAG)", desc: "Tanya Bunpou, Kotoba & Kanji sesuai level JLPT", icon: BookOpen },
  { id: "sakubun", label: "Koreksi Sakubun (作文)", desc: "Cek partikel, konjugasi & kealamian kalimatmu", icon: PenLine },
  { id: "roleplay", label: "Roleplay Kaiwa (Irodori)", desc: "Simulasi percakapan situasional di Jepang + Audio", icon: MessageSquare },
  { id: "adaptive_quiz", label: "Generator Soal Adaptif", desc: "Buat 3 soal latihan instan dari kartu RAG", icon: ClipboardCheck },
];

const ROLEPLAY_SCENARIOS = [
  "Di Konbini (Belanja & bayar di kasir)",
  "Di Klinik / Rumah Sakit (Menjelaskan gejala sakit)",
  "Di Kantor Kelurahan / Shiyakusho (Lapor alamat)",
  "Di Tempat Kerja Jepang (Horenso & izin cuti)",
  "Wawancara Kerja / Mensetsu (Perkenalan diri)",
];

const STARTER_PROMPTS: Record<AgentMode, string[]> = {
  tutor: [
    "Jelaskan beda に dan で beserta contoh kalimat N5",
    "Bagaimana cara membedakan kanji 待 dan 持?",
    "Jelaskan pola 〜てみる dan berikan contohnya",
  ],
  sakubun: [
    "昨日、友達と学校で行きました。とても楽しかったです。",
    "明日は雨が降るから、家で日本語を勉強したいです。",
    "すみません、体調が悪いので、今日休んでもいいですか。",
  ],
  roleplay: [
    "すみません、このお弁当を温めてください。",
    "昨日から熱があって、のどが痛いです。",
    "おはようございます。今日の作業を確認してもいいですか。",
  ],
  adaptive_quiz: [
    "Buatkan 3 soal latihan tentang partikel に dan で",
    "Buatkan 3 soal latihan pola 〜たい dan 〜てもいい",
    "Buatkan 3 soal kosakata kehidupan sehari-hari Irodori A2",
  ],
};

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

export default function SenseiPage() {
  const [agentMode, setAgentMode] = useState<AgentMode>("tutor");
  const [targetLevel, setTargetLevel] = useState<1 | 2 | 3 | 4 | 5>(4);
  const [scenario, setScenario] = useState(ROLEPLAY_SCENARIOS[0]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [recording, setRecording] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      correctedJa: "こんにちは！AI先生（RAG搭載）です。",
      text: "Halo! Saya AI Sensei dengan Curriculum RAG (mengambil langsung data Bunpou, Kotoba, Kanji N5–N1, dan Irodori A2). Pilih mode di atas: Tutor, Koreksi Sakubun, Roleplay Kaiwa, atau Generator Soal Adaptif!",
      sources: ["AI-Sensei-RAG-v2"],
    },
  ]);

  const handleVoiceInput = () => {
    if (typeof window === "undefined") return;
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => SpeechRecognitionLike }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition;
    if (!SpeechRec) return;

    const rec = new SpeechRec();
    rec.lang = "ja-JP";
    rec.interimResults = false;
    setRecording(true);
    rec.onresult = (ev) => {
      const t = ev.results[0]?.[0]?.transcript ?? "";
      if (t) setInput((prev) => (prev ? `${prev} ${t}` : t));
    };
    rec.onerror = () => setRecording(false);
    rec.onend = () => setRecording(false);
    rec.start();
  };

  const sendMessage = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    const nextHistory = [...messages, userMsg]
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.roleplayReplyJa || m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/sensei", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: trimmed,
          contextType: agentMode,
          targetLevel,
          scenario: agentMode === "roleplay" ? scenario : undefined,
          history: agentMode === "roleplay" ? nextHistory : undefined,
        }),
      });
      const data = (await res.json()) as SenseiStructuredResponse;
      setMessages((prev) => [
        ...prev,
        {
          id: data.feedback_id,
          role: "assistant",
          correctedJa: data.corrected_ja,
          roleplayReplyJa: data.roleplay_reply_ja,
          roleplayReplyId: data.roleplay_reply_id,
          quizItems: data.quiz_items,
          text: data.reason_id,
          ragSources: data.rag_sources,
          sources: data.source_ids,
          mode: data.mode,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          text: "Koneksi ke AI Sensei terganggu. Silakan coba lagi sebentar.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-4">
      {/* Header + Level & Mode Selector */}
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-bold text-[#192741]">
              <Sparkles className="h-6 w-6 text-[#E77960]" /> AI Sensei · Gemini Agent + RAG
            </h1>
            <p className="mt-1 text-xs text-[#192741]/70">
              Terhubung langsung ke <strong>2.211 Kanji</strong>, <strong>6.922 Kotoba</strong>,{" "}
              <strong>Bunpou N5–N1</strong>, dan <strong>36 Bab Irodori A2</strong> sebagai sumber
              RAG terverifikasi.
            </p>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl bg-[#FAF8F3] p-1 text-xs font-bold">
            <span className="px-2 text-[11px] text-[#192741]/60">Target:</span>
            {([5, 4, 3, 2, 1] as const).map((lvl) => (
              <button
                key={lvl}
                type="button"
                onClick={() => setTargetLevel(lvl)}
                className={`rounded-lg px-2.5 py-1 transition ${
                  targetLevel === lvl
                    ? "bg-[#08665B] text-white"
                    : "text-[#192741]/70 hover:text-[#192741]"
                }`}
              >
                N{lvl}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Agent Modes */}
        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {AGENT_MODES.map((m) => {
            const Icon = m.icon;
            const active = agentMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setAgentMode(m.id)}
                className={`rounded-2xl border-2 p-3 text-left transition ${
                  active
                    ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                    : "border-[#192741]/10 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50"
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-bold">
                  <Icon className="h-3.5 w-3.5" /> {m.label}
                </div>
                <div
                  className={`mt-1 text-[10.5px] ${active ? "text-white/85" : "text-[#192741]/60"}`}
                >
                  {m.desc}
                </div>
              </button>
            );
          })}
        </div>

        {agentMode === "roleplay" && (
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl bg-[#FAF8F3] p-3">
            <span className="text-[11px] font-bold text-[#08665B]">Skenario Roleplay:</span>
            {ROLEPLAY_SCENARIOS.map((sc) => (
              <button
                key={sc}
                type="button"
                onClick={() => setScenario(sc)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                  scenario === sc
                    ? "bg-[#192741] text-white"
                    : "bg-white text-[#192741]/75 hover:text-[#192741]"
                }`}
              >
                {sc}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Quick Prompts for Active Mode */}
      <div className="flex flex-wrap gap-2">
        {STARTER_PROMPTS[agentMode].map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => sendMessage(p)}
            className="rounded-full border border-[#192741]/12 bg-white px-3.5 py-1.5 text-xs font-medium text-[#192741]/80 transition hover:border-[#08665B] hover:text-[#08665B]"
          >
            {p}
          </button>
        ))}
      </div>

      {/* Chat Log */}
      <div className="flex min-h-[380px] flex-col gap-3 rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-sm">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`max-w-[90%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              m.role === "user"
                ? "self-end bg-[#08665B] text-white"
                : "self-start border border-[#192741]/10 bg-[#FAF8F3] text-[#192741]"
            }`}
          >
            {/* Roleplay Partner Reply */}
            {m.roleplayReplyJa && (
              <div className="mb-2 rounded-xl border border-[#08665B]/25 bg-white p-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[10px] font-bold uppercase text-[#08665B]">
                      Lawan Bicara (Roleplay)
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[#192741]">
                      {m.roleplayReplyJa}
                    </div>
                    {m.roleplayReplyId && (
                      <div className="mt-0.5 text-xs text-[#192741]/65">{m.roleplayReplyId}</div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJa(m.roleplayReplyJa!)}
                    className="shrink-0 rounded-lg bg-[#FAF8F3] p-2 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                    title="Putar audio Jepang"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Corrected / Highlighted Japanese */}
            {m.correctedJa && (
              <div className="mb-1.5 flex items-center justify-between gap-2 rounded-lg bg-white px-2.5 py-1.5 font-semibold text-[#192741]">
                <span>{m.correctedJa}</span>
                {m.role === "assistant" && (
                  <button
                    type="button"
                    onClick={() => speakJa(m.correctedJa!)}
                    className="shrink-0 rounded p-1 text-[#08665B] hover:bg-[#FAF8F3]"
                    title="Dengar pelafalan"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            )}

            <p className="whitespace-pre-line text-xs leading-relaxed sm:text-sm">{m.text}</p>

            {/* Interactive Adaptive Quiz inside Chat */}
            {m.quizItems && m.quizItems.length > 0 && (
              <div className="mt-3 space-y-2.5">
                {m.quizItems.map((q, qIdx) => {
                  const key = `${m.id}-q${qIdx}`;
                  const picked = quizAnswers[key];
                  const answered = picked !== undefined;
                  return (
                    <div key={key} className="rounded-xl border border-[#192741]/12 bg-white p-3">
                      <div className="text-xs font-bold text-[#192741]">
                        {qIdx + 1}. {q.prompt_ja}
                      </div>
                      <div className="text-[11px] text-[#192741]/60">{q.prompt_id}</div>
                      <div className="mt-2 space-y-1.5">
                        {q.options.map((opt, oIdx) => {
                          const isRight = oIdx === q.correct_index;
                          const isChosen = picked === oIdx;
                          let cls = "border-[#192741]/12 bg-[#FAF8F3] hover:border-[#08665B]";
                          if (answered) {
                            if (isRight) cls = "border-[#08665B] bg-[#08665B]/12 font-bold text-[#08665B]";
                            else if (isChosen) cls = "border-[#c9563c] bg-[#E77960]/12 text-[#b8462c]";
                          }
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              disabled={answered}
                              onClick={() => setQuizAnswers((prev) => ({ ...prev, [key]: oIdx }))}
                              className={`flex w-full items-center justify-between rounded-lg border px-2.5 py-1.5 text-left text-xs ${cls}`}
                            >
                              <span>{opt}</span>
                              {answered && isRight && <CheckCircle2 className="h-3.5 w-3.5 text-[#08665B]" />}
                              {answered && isChosen && !isRight && <XCircle className="h-3.5 w-3.5 text-[#c9563c]" />}
                            </button>
                          );
                        })}
                      </div>
                      {answered && (
                        <div className="mt-2 rounded bg-[#FAF8F3] p-2 text-[11px] text-[#192741]/80">
                          <strong>Pembahasan:</strong> {q.explanation_id}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Verified RAG Source Cards */}
            {m.ragSources && m.ragSources.length > 0 && (
              <div className="mt-2.5 border-t border-[#192741]/10 pt-2">
                <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-[#08665B]">
                  <Database className="h-3 w-3" /> Sumber RAG Terverifikasi ({m.ragSources.length})
                  {m.mode === "gemini" ? " · Gemini 2.5 Flash Live" : " · RAG Lokal"}
                </div>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {m.ragSources.map((src) => (
                    <span
                      key={src.id}
                      className="rounded-lg border border-[#08665B]/20 bg-white px-2 py-0.5 text-[10.5px] text-[#192741]/80"
                      title={src.summary_id}
                    >
                      <strong className="text-[#08665B]">N{src.jlpt_level}</strong> {src.title} —{" "}
                      {src.summary_id.slice(0, 36)}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="self-start rounded-2xl bg-[#FAF8F3] px-4 py-2.5 text-xs text-[#192741]/60">
            AI Sensei sedang mencari referensi kurikulum (RAG) &amp; menyusun jawaban...
          </div>
        )}
      </div>

      {/* Input Bar with Voice Support */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex gap-2"
      >
        <button
          type="button"
          onClick={handleVoiceInput}
          className={`inline-flex items-center justify-center rounded-xl border px-3.5 py-3 transition ${
            recording
              ? "border-[#E77960] bg-[#E77960] text-white"
              : "border-[#192741]/15 bg-white text-[#08665B] hover:border-[#08665B]"
          }`}
          title="Bicara dalam bahasa Jepang (ja-JP)"
        >
          {recording ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            agentMode === "sakubun"
              ? "Tulis kalimat bahasa Jepangmu untuk dikoreksi..."
              : agentMode === "roleplay"
                ? "Balas percakapan dalam bahasa Jepang..."
                : agentMode === "adaptive_quiz"
                  ? "Tulis topik soal yang ingin dilatih (mis. partikel に/で, bentuk て)..."
                  : "Tanyakan Bunpou, Kanji, atau Kotoba JLPT N5–N1..."
          }
          className="flex-1 rounded-xl border border-[#192741]/15 bg-white px-4 py-3 text-sm text-[#192741] outline-none focus:border-[#08665B]"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#065249] disabled:opacity-40"
        >
          <Send className="h-4 w-4" /> Kirim
        </button>
      </form>
    </div>
  );
}
