"use client";

import React, { useMemo, useState } from "react";
import {
  BookOpen,
  ExternalLink,
  Globe,
  Search,
  Send,
  Sparkles,
  Volume2,
  Youtube,
} from "lucide-react";
import {
  CATEGORY_LABELS,
  IMMERSION_RESOURCES,
  type ResourceCategory,
} from "@/data/immersionResources";
import type { SenseiStructuredResponse } from "@/types/learning";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

export default function SumberBelajarPage() {
  const [category, setCategory] = useState<ResourceCategory | "all">("all");
  const [search, setSearch] = useState("");

  // Quick "Ask AI Sensei about a phrase heard on YouTube" helper
  const [phraseInput, setPhraseInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiReply, setAiReply] = useState<SenseiStructuredResponse | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return IMMERSION_RESOURCES.filter((r) => {
      if (category !== "all" && r.category !== category) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.descriptionId.toLowerCase().includes(q) ||
        r.levelTag.toLowerCase().includes(q) ||
        r.bestFor.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  const handleAnalyzePhrase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phraseInput.trim() || aiLoading) return;
    setAiLoading(true);
    try {
      const res = await fetch("/api/sensei", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Saya baru mendengar/membaca frasa ini dari YouTube/berita Jepang: "${phraseInput.trim()}". Jelaskan artinya, nuansa pemakaiannya, dan berikan 1 contoh kalimat lain.`,
          contextType: "tutor",
          targetLevel: 4,
        }),
      });
      const data = (await res.json()) as SenseiStructuredResponse;
      setAiReply(data);
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm sm:p-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E77960]/12 px-3 py-1 text-xs font-bold text-[#b8462c]">
          <Youtube className="h-3.5 w-3.5" /> Immersion Hub · YouTube &amp; Sumber Resmi
        </span>
        <h1 className="mt-2.5 text-2xl font-bold text-[#192741]">
          Channel YouTube &amp; Sumber Belajar Bahasa Jepang
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-[#192741]/70">
          Kumpulan channel YouTube terbaik (pengajar Indonesia &amp; penutur asli Jepang), buku
          gratis <strong>Irodori</strong>, berita <strong>NHK Easy</strong>, dan portal resmi ujian
          untuk melengkapi latihan harian Anda.
        </p>

        {/* Quick AI Phrase Analyzer for YouTube Immersion */}
        <div className="mt-4 rounded-2xl border border-[#08665B]/20 bg-[#FAF8F3] p-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#08665B]">
            <Sparkles className="h-3.5 w-3.5 text-[#E77960]" /> Nemu Frasa Baru di YouTube? Bedah
            Langsung dengan AI Sensei (RAG)
          </div>
          <form
            onSubmit={handleAnalyzePhrase}
            className="mt-2.5 flex flex-col gap-2 sm:flex-row"
          >
            <input
              type="text"
              value={phraseInput}
              onChange={(e) => setPhraseInput(e.target.value)}
              placeholder="Ketik kata/frasa yang baru didengar (mis. しょうがない, お疲れ様です, 〜わけじゃない)..."
              className="min-w-0 flex-1 rounded-xl border border-[#192741]/15 bg-white px-3.5 py-2 text-xs text-[#192741] outline-none focus:border-[#08665B]"
            />
            <button
              type="submit"
              disabled={aiLoading || !phraseInput.trim()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-40"
            >
              <Send className="h-3.5 w-3.5" />
              {aiLoading ? "Membedah..." : "Tanya AI Sensei"}
            </button>
          </form>

          {aiReply && (
            <div className="mt-3 rounded-xl border border-[#08665B]/20 bg-white p-3.5 text-xs">
              {aiReply.corrected_ja && (
                <div className="flex items-center justify-between gap-2 font-bold text-[#192741]">
                  <span>{aiReply.corrected_ja}</span>
                  <button
                    type="button"
                    onClick={() => speakJa(aiReply.corrected_ja)}
                    className="rounded-lg bg-[#FAF8F3] p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                    title="Dengar pelafalan"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
              <p className="mt-1.5 whitespace-pre-line leading-relaxed text-[#192741]/85">
                {aiReply.reason_id}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Category Filter & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-white p-3.5 shadow-sm">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setCategory("all")}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              category === "all"
                ? "bg-[#08665B] text-white"
                : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
            }`}
          >
            Semua ({IMMERSION_RESOURCES.length})
          </button>
          {(Object.keys(CATEGORY_LABELS) as ResourceCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? "bg-[#08665B] text-white"
                  : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
              }`}
            >
              {CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#192741]/45" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari channel, JLPT, Irodori..."
            className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
          />
        </div>
      </div>

      {/* Resource Cards Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((item) => {
          const isYoutube = item.category === "youtube-id" || item.category === "youtube-jp";
          return (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm transition hover:border-[#08665B]/40"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-bold ${
                      isYoutube
                        ? "bg-[#E77960]/12 text-[#b8462c]"
                        : "bg-[#08665B]/12 text-[#08665B]"
                    }`}
                  >
                    {isYoutube ? (
                      <Youtube className="h-3 w-3" />
                    ) : item.category === "reading-free" ? (
                      <BookOpen className="h-3 w-3" />
                    ) : (
                      <Globe className="h-3 w-3" />
                    )}
                    {CATEGORY_LABELS[item.category]}
                  </span>
                  <span className="rounded-full bg-[#FAF8F3] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#192741]/70">
                    {item.levelTag}
                  </span>
                </div>

                <h2 className="mt-2.5 text-base font-bold text-[#192741]">{item.name}</h2>
                <div className="text-[11px] text-[#192741]/55">
                  {item.handleOrDomain} · {item.language}
                </div>

                <p className="mt-2 text-xs leading-relaxed text-[#192741]/80">
                  {item.descriptionId}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#192741]/10 pt-3">
                <span className="text-[11px] font-semibold text-[#08665B]">
                  Cocok: {item.bestFor}
                </span>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white transition ${
                    isYoutube
                      ? "bg-[#E77960] hover:bg-[#d3674e]"
                      : "bg-[#08665B] hover:bg-[#065249]"
                  }`}
                >
                  {isYoutube ? "Buka YouTube" : "Buka Situs"}
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
