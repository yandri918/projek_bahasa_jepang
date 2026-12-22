"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Clock,
  ExternalLink,
  Newspaper,
  RefreshCw,
  Search,
  Sparkles,
  Volume2,
} from "lucide-react";
import type { NhkExtractedVocab, NhkNewsItem } from "@/app/api/nhk-news/route";
import { KOTOBA_POS_META, type KotobaPosFilter } from "@/lib/kotobaClassifier";
import type { SenseiStructuredResponse } from "@/types/learning";

interface NhkApiResponse {
  category: string;
  categoryLabel: string;
  source: "nhk_rss" | "fallback";
  updatedAt: string;
  nextUpdateAt: string;
  intervalHours: number;
  items: NhkNewsItem[];
}

const CATEGORIES = [
  { id: "cat0", label: "Utama (主要)" },
  { id: "cat1", label: "Sosial (社会)" },
  { id: "cat5", label: "Ekonomi (経済)" },
  { id: "cat6", label: "Internasional (国際)" },
  { id: "cat3", label: "Sains & Budaya (科学・文化)" },
] as const;

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

function formatDateId(isoOrRfc: string): string {
  const d = new Date(isoOrRfc);
  if (Number.isNaN(d.getTime())) return isoOrRfc;
  return d.toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function BeritaNhkPage() {
  const [category, setCategory] = useState<string>("cat0");
  const [feed, setFeed] = useState<NhkApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const [vocabFilter, setVocabFilter] = useState<KotobaPosFilter>("all");

  const [aiLoadingId, setAiLoadingId] = useState<string | null>(null);
  const [aiBreakdown, setAiBreakdown] = useState<Record<string, SenseiStructuredResponse>>({});

  const loadFeed = useCallback(async (cat: string, forceRefresh = false) => {
    if (forceRefresh) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }
    try {
      const res = await fetch(
        `/api/nhk-news?category=${encodeURIComponent(cat)}${forceRefresh ? "&refresh=1" : ""}`
      );
      if (res.ok) {
        const data = (await res.json()) as NhkApiResponse;
        setFeed(data);
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    void loadFeed(category, false);
  }, [category, loadFeed]);

  const filteredItems = useMemo(() => {
    const items = feed?.items ?? [];
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.vocab.some(
          (v) =>
            v.word.includes(q) ||
            v.reading.includes(q) ||
            v.meaning_id.toLowerCase().includes(q)
        )
    );
  }, [feed, search]);

  // Gabungkan kosakata unik dari seluruh berita kategori ini
  const aggregatedVocab = useMemo(() => {
    const map = new Map<string, NhkExtractedVocab>();
    for (const item of feed?.items ?? []) {
      for (const v of item.vocab) {
        if (!map.has(v.word)) {
          map.set(v.word, v);
        }
      }
    }
    const all = Array.from(map.values()).sort((a, b) => b.jlpt_level - a.jlpt_level);
    if (vocabFilter === "all") return all;
    return all.filter((v) => v.pos === vocabFilter);
  }, [feed, vocabFilter]);

  const handleAnalyzeArticle = async (item: NhkNewsItem) => {
    if (aiBreakdown[item.id]) return;
    setAiLoadingId(item.id);
    try {
      const res = await fetch("/api/sensei", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Terjemahkan berita NHK berikut ke Bahasa Indonesia yang natural, lalu jelaskan 3-4 kosakata penting dan 1 pola kalimat berita yang dipakai:\n\nJudul: ${item.title}\nRingkasan: ${item.description}`,
          contextType: "grammar_qna",
          targetLevel: 3,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as SenseiStructuredResponse;
        setAiBreakdown((prev) => ({ ...prev, [item.id]: data }));
      }
    } finally {
      setAiLoadingId(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#192741] via-[#10494f] to-[#08665B] p-5 text-white shadow-sm sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
              <Newspaper className="h-3.5 w-3.5 text-[#F6C48B]" />
              NHK News Jepang · Update Otomatis 2 Hari Sekali
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Berita NHK &amp; Kosakata Aktual
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">
              Ikuti berita terkini langsung dari <strong>NHK News Web</strong> sambil menambah kosakata JLPT (N5–N1) yang otomatis diekstrak dari setiap berita, lengkap dengan audio pelafalan dan bedah terjemahan AI Sensei.
            </p>
          </div>

          <div className="w-full rounded-2xl bg-white/12 p-4 backdrop-blur-xs sm:w-72">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-[#F6C48B]" /> Siklus Update
              </span>
              <span className="rounded-full bg-[#F6C48B]/20 px-2 py-0.5 text-[10.5px] text-[#F6C48B]">
                Setiap 48 Jam
              </span>
            </div>
            <div className="mt-2 space-y-1 text-[11px] text-white/85">
              <div>
                Terakhir diperbarui:{" "}
                <strong>{feed ? formatDateId(feed.updatedAt) : "Memuat..."}</strong>
              </div>
              <div>
                Jadwal otomatis berikut:{" "}
                <strong>{feed ? formatDateId(feed.nextUpdateAt) : "—"}</strong>
              </div>
            </div>
            <button
              type="button"
              disabled={refreshing}
              onClick={() => void loadFeed(category, true)}
              className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-white/20 px-3 py-2 text-xs font-bold text-white transition hover:bg-white/30 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
              {refreshing ? "Mengambil Berita Terbaru..." : "Perbarui Manual Sekarang"}
            </button>
          </div>
        </div>
      </section>

      {/* Category Switcher + Search */}
      <section className="rounded-3xl border border-[#192741]/10 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setCategory(c.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  category === c.id
                    ? "bg-[#08665B] text-white shadow-xs"
                    : "bg-[#FAF8F3] text-[#192741]/80 hover:bg-[#08665B]/10"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#192741]/45" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari berita atau kosakata..."
              className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
            />
          </div>
        </div>
      </section>

      {/* Aggregated Vocabulary Bank from Current News */}
      <section className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-[#192741]">
              <BookOpen className="h-4 w-4 text-[#08665B]" />
              Kosakata JLPT dari Berita Edisi Ini ({aggregatedVocab.length} kata)
            </h2>
            <p className="text-[11px] text-[#192741]/60">
              Ketuk kata mana saja untuk mendengarkan pelafalan bahasa Jepang.
            </p>
          </div>
          <div className="flex flex-wrap gap-1">
            {(
              [
                { id: "all", label: "Semua" },
                { id: "noun", label: "Kata Benda" },
                { id: "verb", label: "Kata Kerja" },
                { id: "adjective", label: "Kata Sifat" },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setVocabFilter(f.id)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-bold transition ${
                  vocabFilter === f.id
                    ? "bg-[#192741] text-white"
                    : "bg-[#FAF8F3] text-[#192741]/75 hover:bg-[#08665B]/10"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-2">
          {aggregatedVocab.slice(0, 24).map((v) => {
            const meta = KOTOBA_POS_META[v.pos];
            return (
              <button
                key={v.word}
                type="button"
                onClick={() => speakJa(v.word)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/12 bg-[#FAF8F3] px-3 py-1.5 text-left text-xs transition hover:border-[#08665B]"
              >
                <span className="font-extrabold text-[#192741]">{v.word}</span>
                <span className="text-[11px] text-[#192741]/60">({v.reading})</span>
                <span className="rounded bg-[#08665B]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#08665B]">
                  N{v.jlpt_level}
                </span>
                <span className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}>
                  {meta.labelId}
                </span>
                <span className="font-semibold text-[#08665B]">· {v.meaning_id}</span>
                <Volume2 className="h-3 w-3 text-[#08665B]" />
              </button>
            );
          })}
          {!loading && aggregatedVocab.length === 0 && (
            <div className="text-xs text-[#192741]/60">
              Tidak ada kosakata pada filter kelas kata ini.
            </div>
          )}
        </div>
      </section>

      {/* News List */}
      {loading ? (
        <div className="rounded-3xl border border-[#192741]/10 bg-white p-10 text-center text-sm text-[#192741]/65 shadow-xs">
          Mengambil berita terbaru dari NHK News &amp; mengekstrak kosakata JLPT...
        </div>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const ai = aiBreakdown[item.id];
            const isAnalyzing = aiLoadingId === item.id;

            return (
              <article
                key={item.id}
                className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#192741]/60">
                      <span className="rounded-full bg-[#08665B]/10 px-2.5 py-0.5 font-bold text-[#08665B]">
                        NHK News
                      </span>
                      <span>{formatDateId(item.pubDate)}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#192741]">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-2 text-sm leading-relaxed text-[#192741]/85">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => speakJa(`${item.title}。${item.description}`)}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs font-bold text-[#08665B] hover:border-[#08665B]"
                      title="Dengarkan berita dalam bahasa Jepang"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> Baca
                    </button>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl border border-[#192741]/15 bg-white px-3 py-2 text-xs font-bold text-[#192741] hover:border-[#08665B]"
                      >
                        NHK <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Extracted JLPT Vocab Chips */}
                {item.vocab.length > 0 && (
                  <div className="mt-3.5 border-t border-[#192741]/10 pt-3">
                    <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[#192741]/55">
                      Kosakata Terdeteksi di Berita Ini:
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {item.vocab.map((v) => (
                        <button
                          key={v.word}
                          type="button"
                          onClick={() => speakJa(v.word)}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#FAF8F3] px-2.5 py-1 text-[11.5px] text-[#192741] hover:bg-[#08665B]/10"
                        >
                          <strong>{v.word}</strong>
                          <span className="text-[#192741]/60">({v.reading})</span>
                          <span className="font-bold text-[#08665B]">N{v.jlpt_level}</span>
                          <span className="text-[#192741]/75">— {v.meaning_id}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Sensei Translation & Breakdown */}
                <div className="mt-3.5">
                  {!ai ? (
                    <button
                      type="button"
                      disabled={isAnalyzing}
                      onClick={() => void handleAnalyzeArticle(item)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#08665B]/30 bg-[#08665B]/8 px-3.5 py-2 text-xs font-bold text-[#08665B] transition hover:bg-[#08665B]/15 disabled:opacity-50"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#E77960]" />
                      {isAnalyzing
                        ? "AI Sensei sedang menerjemahkan & membedah berita..."
                        : "Terjemahkan & Bedah Kosakata (AI Sensei)"}
                    </button>
                  ) : (
                    <div className="rounded-2xl border border-[#08665B]/25 bg-[#FAF8F3] p-4 text-xs">
                      <div className="flex items-center justify-between font-bold text-[#08665B]">
                        <span className="inline-flex items-center gap-1">
                          <Sparkles className="h-3.5 w-3.5 text-[#E77960]" /> Terjemahan &amp; Bedah
                          Berita (AI Sensei)
                        </span>
                        <span className="text-[10.5px] text-[#192741]/55">
                          {ai.mode === "gemini" ? "Gemini Live + RAG" : "Mode Lokal"}
                        </span>
                      </div>
                      <p className="mt-2 whitespace-pre-line leading-relaxed text-[#192741]/90">
                        {ai.reason_id}
                      </p>
                    </div>
                  )}
                </div>
              </article>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="rounded-3xl border border-[#192741]/10 bg-white p-8 text-center text-xs text-[#192741]/60">
              Tidak ada berita yang cocok dengan pencarian &ldquo;{search}&rdquo;.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
