"use client";

import React, { useState } from "react";
import { Send, Sparkles } from "lucide-react";
import type { SenseiStructuredResponse } from "@/types/learning";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  correctedJa?: string;
  sources?: string[];
  mode?: "gemini" | "editorial_fallback";
}

const STARTER_PROMPTS = [
  "Kenapa 学校で行きます salah? Bedanya に dan で apa?",
  "Buatkan 1 contoh kalimat N5 memakai 図書館 dan で.",
  "Bagaimana cara membedakan kanji 待 dan 持?",
];

export default function SenseiPage() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      correctedJa: "こんにちは！AI先生です。",
      text: "Halo! Saya AI Sensei. Tulis kalimat bahasa Jepangmu untuk dikoreksi, atau tanyakan tata bahasa JLPT N5–N1 dan kanji yang sedang kamu pelajari.",
      sources: ["U04-v1"],
    },
  ]);

  const sendMessage = async (promptText: string) => {
    const trimmed = promptText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/sensei", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: trimmed, contextType: "tutor" }),
      });
      const data = (await res.json()) as SenseiStructuredResponse;
      setMessages((prev) => [
        ...prev,
        {
          id: data.feedback_id,
          role: "assistant",
          correctedJa: data.corrected_ja,
          text: data.reason_id,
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
          text: "Koneksi ke AI Sensei terganggu. Kamu tetap bisa melanjutkan latihan lokal dan Kanji Canvas.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-4">
      <div>
        <h1 className="flex items-center gap-2 text-2xl font-bold text-[#192741]">
          <Sparkles className="h-6 w-6 text-[#E77960]" /> AI Sensei (1-on-1)
        </h1>
        <p className="mt-1 text-sm text-[#192741]/70">
          Koreksi bahasa Jepang dengan penjelasan bahasa Indonesia dan rujukan materi terbit.
        </p>
      </div>

      {/* Quick Prompts */}
      <div className="flex flex-wrap gap-2">
        {STARTER_PROMPTS.map((p) => (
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
            className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
              m.role === "user"
                ? "self-end bg-[#08665B] text-white"
                : "self-start border border-[#192741]/10 bg-[#FAF8F3] text-[#192741]"
            }`}
          >
            {m.correctedJa && (
              <div className="mb-1.5 rounded-lg bg-white px-2.5 py-1.5 font-semibold text-[#192741]">
                {m.correctedJa}
              </div>
            )}
            <p>{m.text}</p>
            {m.sources && m.sources.length > 0 && (
              <div className="mt-2 text-[11px] text-[#192741]/55">
                Rujukan: {m.sources.join(", ")}
                {m.mode === "gemini" ? " · Gemini Live" : ""}
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div className="self-start rounded-2xl bg-[#FAF8F3] px-4 py-2.5 text-xs text-[#192741]/60">
            Sensei sedang menyusun penjelasan...
          </div>
        )}
      </div>

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendMessage(input);
        }}
        className="flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Tulis kalimat bahasa Jepang atau pertanyaanmu..."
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
