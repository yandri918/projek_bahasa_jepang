"use client";

import { NewsPractice } from "@/components/NewsPractice";
import { featuredLesson as lesson } from "@/lib/newsLesson";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Clock,
  ExternalLink,
  FileText,
  GraduationCap,
  Newspaper,
  RefreshCw,
  Search,
  Sparkles,
  Square,
  Volume2,
} from "lucide-react";
import type { FullArticleResponse } from "@/app/api/news-full/route";
import type { NhkExtractedVocab, NhkNewsItem } from "@/app/api/nhk-news/route";
import type { NhkReaderResult } from "@/app/api/nhk-reader/route";
import { KOTOBA_POS_META, type KotobaPosFilter } from "@/lib/kotobaClassifier";

interface NewsApiResponse {
  category: string;
  categoryLabel: string;
  sourceName: string;
  source: "live_rss" | "fallback";
  updatedAt: string;
  nextUpdateAt: string;
  intervalHours: number;
  items: NhkNewsItem[];
}

const NEWS_SOURCES = [
  {
    id: "matcha_easy",
    badge: "N5–N3 · Full + Furigana",
    title: "MATCHA Easy",
    desc: "Artikel penuh bergaya やさしい日本語 & budaya Jepang.",
  },
  {
    id: "fnn",
    badge: "N3–N2 · Berita Harian Full",
    title: "FNN Prime Online",
    desc: "Berita harian aktual Fuji TV Jepang, padat & lengkap.",
  },
  {
    id: "nippon",
    badge: "N2–N1 · Artikel Mendalam",
    title: "Nippon.com",
    desc: "Liputan masyarakat, ekonomi & kebijakan Jepang penuh.",
  },
  {
    id: "cat0",
    badge: "NHK RSS + AI Easy Reader",
    title: "NHK News Utama",
    desc: "Headline resmi NHK dengan bedah Easy Japanese AI.",
  },
] as const;

const NHK_SUB_CATS = [
  { id: "cat0", label: "NHK Utama (主要)" },
  { id: "cat5", label: "NHK Ekonomi (経済)" },
  { id: "cat6", label: "NHK Internasional (国際)" },
] as const;

function speakJa(text: string, rate = 0.88) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = rate;
  window.speechSynthesis.speak(utter);
}

function stopSpeak() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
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

export default function BeritaJepangPage() {
  const [category, setCategory] = useState<string>("fnn");
  const [feed, setFeed] = useState<NewsApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [search, setSearch] = useState<string>("");
  const [vocabFilter, setVocabFilter] = useState<KotobaPosFilter>("all");
  const [showFurigana, setShowFurigana] = useState<boolean>(true);

  // Full Article Reader State (MATCHA Easy, FNN, Nippon.com)
  const [fullLoadingId, setFullLoadingId] = useState<string | null>(null);
  const [fullMap, setFullMap] = useState<Record<string, FullArticleResponse>>({});
  const [openFullIds, setOpenFullIds] = useState<Record<string, boolean>>({});

  // AI Sensei Easy Reader & Translation State
  const [aiLoadingId, setAiLoadingId] = useState<string | null>(null);
  const [aiMap, setAiMap] = useState<Record<string, NhkReaderResult>>({});
  const [openAiIds, setOpenAiIds] = useState<Record<string, boolean>>({});

  const latestFeed = React.useRef(0);
  const loadFeed = useCallback(async (cat: string, forceRefresh = false) => {
    const request = ++latestFeed.current;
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
        const data = (await res.json()) as NewsApiResponse;
        if(request===latestFeed.current) setFeed(data);
      } else if(request===latestFeed.current) setFeed(null);
    } catch {
      if(request===latestFeed.current) setFeed(null);
    } finally {
      if(request!==latestFeed.current) return;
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

  async function getArticle(item: NhkNewsItem) {
    if (fullMap[item.id]) return fullMap[item.id];
    try {
      const res = await fetch("/api/news-full?url="+encodeURIComponent(item.link), {signal:AbortSignal.timeout(12000)});
      if (res.ok) {
        const article = await res.json() as FullArticleResponse;
        setFullMap(prev=>({...prev,[item.id]:article}));
        return article;
      }
    } catch { /* Gunakan ringkasan RSS jika artikel tidak tersedia. */ }
    return undefined;
  }

  const handleOpenFullArticle = async (item: NhkNewsItem) => {
    if (fullMap[item.id]) {
      setOpenFullIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
      return;
    }
    setOpenFullIds((prev) => ({ ...prev, [item.id]: true }));
    setFullLoadingId(item.id);
    try {
      await getArticle(item);
    } finally {
      setFullLoadingId(null);
    }
  };

  const handleOpenAiReader = async (item: NhkNewsItem) => {
    if (aiMap[item.id]?.mode==="gemini") {
      setOpenAiIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
      return;
    }
    setOpenAiIds((prev) => ({ ...prev, [item.id]: true }));
    setAiLoadingId(item.id);
    try {
      const fullLoaded = fullMap[item.id] ?? (item.supportsFullReader && item.description.trim().length < 100
        ? await getArticle(item) : undefined);
      const textBody = fullLoaded?.paragraphsPlain.slice(0, 4).join("\n") || item.description;

      const res = await fetch("/api/nhk-reader", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: item.id,
          title: item.title,
          description: textBody.slice(0,6000),
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as NhkReaderResult;
        setAiMap((prev) => ({ ...prev, [item.id]: data }));
      }
    } catch {
      // Panel menampilkan opsi untuk mencoba lagi.
    } finally {
      setAiLoadingId(null);
    }
  };

  const isNhkSelected = category.startsWith("cat");

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <section className="rounded-3xl bg-gradient-to-br from-[#192741] via-[#10494f] to-[#08665B] p-5 text-white shadow-sm sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">
              <Newspaper className="h-3.5 w-3.5 text-[#F6C48B]" />
              日本語で読む · Bahasa Jepang sehari-hari
            </div>
            <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Belajar dari berita Jepang
            </h1>
            <p className="mt-1.5 text-xs leading-relaxed text-white/85 sm:text-sm">
              Pilih berita dari MATCHA Easy, FNN, Nippon.com, atau NHK. Baca versi sederhana, pelajari kosakata, lalu uji pemahamanmu dalam bahasa Jepang.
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
                <strong>{feed?.source==="live_rss" ? formatDateId(feed.updatedAt) : "—"}</strong>
              </div>
              <div>
                Jadwal otomatis berikut:{" "}
                <strong>{feed?.source==="live_rss" ? formatDateId(feed.nextUpdateAt) : "—"}</strong>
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

      <details className="rounded-3xl border border-teal-800/20 bg-teal-50 p-5 text-sm text-[#192741]">
        <summary className="cursor-pointer font-bold text-teal-900">
          Latihan pilihan · 食べ物 · {lesson.title} · 3 soal
        </summary>
        <div className="mt-4 space-y-4">
          <p>Adaptasi untuk belajar bahasa Jepang sehari-hari dari <a href={lesson.url} target="_blank" rel="noreferrer" className="underline">Nippon.com ↗</a></p>
          <div className="flex flex-wrap items-center gap-4">
            <label><input type="checkbox" checked={showFurigana} onChange={e=>setShowFurigana(e.target.checked)}/> Furigana</label>
            <button className="rounded-lg bg-teal-800 px-3 py-2 text-white" onClick={()=>speakJa(lesson.plain,0.78)}>Dengar pelan</button>
            <button onClick={stopSpeak}>Hentikan</button>
          </div>
          <p className="text-base leading-loose" lang="ja">{showFurigana?lesson.ruby:lesson.plain}</p>
          <details><summary className="cursor-pointer font-semibold">Terjemahan dan pola kalimat</summary>
            <p className="my-2">{lesson.translation}</p><p>{lesson.grammar}</p>
          </details>
          <NewsPractice quiz={lesson.quiz} words={lesson.words} speak={speakJa}/>
        </div>
      </details>
      {!loading && (!feed || feed.source==="fallback") && <p role="status" className="rounded-xl bg-amber-50 p-4 text-sm">
        Sumber belum dapat diperbarui. {feed?.items.length ? "Menampilkan artikel tersimpan." : "Buka latihan pilihan di atas atau coba sumber lain."}
      </p>}

      {/* 4 Multi-Source Cards */}
      <section className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {NEWS_SOURCES.map((src) => {
          const active = src.id === "cat0" ? isNhkSelected : category === src.id;
          return (
            <button
              key={src.id}
              type="button"
              onClick={() => setCategory(src.id)}
              className={`rounded-2xl border p-4 text-left transition ${
                active
                  ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                  : "border-[#192741]/10 bg-white text-[#192741] hover:border-[#08665B]/45"
              }`}
            >
              <span
                className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-bold ${
                  active ? "bg-white/20 text-[#F6C48B]" : "bg-[#08665B]/10 text-[#08665B]"
                }`}
              >
                {src.badge}
              </span>
              <div className="mt-1.5 text-sm font-extrabold">{src.title}</div>
              <p
                className={`mt-0.5 text-[11px] leading-relaxed ${
                  active ? "text-white/80" : "text-[#192741]/65"
                }`}
              >
                {src.desc}
              </p>
            </button>
          );
        })}
      </section>

      {/* Sub-Category (NHK) + Search Bar */}
      <section className="rounded-3xl border border-[#192741]/10 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {isNhkSelected ? (
              NHK_SUB_CATS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    category === c.id
                      ? "bg-[#192741] text-white"
                      : "bg-[#FAF8F3] text-[#192741]/80 hover:bg-[#08665B]/10"
                  }`}
                >
                  {c.label}
                </button>
              ))
            ) : (
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#08665B]">
                <FileText className="h-4 w-4" />
                {feed?.categoryLabel ?? "Memuat sumber..."} — Klik{" "}
                <strong>Baca Artikel Penuh</strong> di tiap kartu untuk membaca teks lengkap.
              </div>
            )}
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

      {/* Aggregated Vocabulary Bank from Current Feed */}
      <section className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-[#192741]">
              <BookOpen className="h-4 w-4 text-[#08665B]" />
              Kosakata JLPT Edisi Ini ({aggregatedVocab.length} kata)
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
                <span
                  className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}
                >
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
          Mengambil berita terbaru &amp; mengekstrak kosakata JLPT...
        </div>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const fullArticle = fullMap[item.id];
            const isFullOpen = !!openFullIds[item.id];
            const isLoadingFull = fullLoadingId === item.id;

            const aiReader = aiMap[item.id];
            const isAiOpen = !!openAiIds[item.id];
            const isLoadingAi = aiLoadingId === item.id;

            return (
              <article
                key={item.id}
                className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#192741]/60">
                      <span className="rounded-full bg-[#08665B]/10 px-2.5 py-0.5 font-bold text-[#08665B]">
                        {item.sourceName}
                      </span>
                      {item.supportsFullReader && (
                        <span className="rounded-full bg-emerald-50 px-2 py-0.5 font-bold text-emerald-800">
                          Full Artikel Tersedia
                        </span>
                      )}
                      <span>{formatDateId(item.pubDate)}</span>
                    </div>
                    <h3 className="mt-2 text-lg font-extrabold leading-snug text-[#192741]">
                      {item.title}
                    </h3>
                    {item.description && !isFullOpen && (
                      <p className="mt-2 text-sm leading-relaxed text-[#192741]/85">
                        {item.description}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => speakJa(`${item.title}。${item.description}`, 0.88)}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs font-bold text-[#08665B] hover:border-[#08665B]"
                      title="Dengarkan ringkasan berita"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> Dengar
                    </button>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-xl border border-[#192741]/15 bg-white px-3 py-2 text-xs font-bold text-[#192741] hover:border-[#08665B]"
                      >
                        Sumber <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Action Buttons: Full Article Reader + AI Breakdown */}
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.supportsFullReader && (
                    <button
                      type="button"
                      disabled={!!fullLoadingId || isLoadingAi}
                      onClick={() => void handleOpenFullArticle(item)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#065249] disabled:opacity-50"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#F6C48B]" />
                      {isLoadingFull
                        ? "Memuat Seluruh Paragraf Artikel..."
                        : fullArticle
                          ? isFullOpen
                            ? "Tutup Artikel Penuh"
                            : `Buka Artikel Penuh (${fullArticle.paragraphsPlain.length} paragraf)`
                          : "Baca Artikel Penuh (Full Teks + Kosakata JLPT)"}
                    </button>
                  )}

                  <button
                    type="button"
                    disabled={!!aiLoadingId || isLoadingFull}
                    onClick={() => void handleOpenAiReader(item)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition disabled:opacity-50 ${
                      item.supportsFullReader
                        ? "border border-[#08665B]/35 bg-[#08665B]/8 text-[#08665B] hover:bg-[#08665B]/15"
                        : "bg-[#08665B] text-white hover:bg-[#065249]"
                    }`}
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#E77960]" />
                    {isLoadingAi
                      ? "AI Sensei sedang membedah berita..."
                      : aiReader?.mode==="gemini"
                        ? isAiOpen
                          ? "Tutup Bedah AI"
                          : "Buka Bedah & Terjemahan AI"
                        : "Belajar dari artikel · Ringkasan & kuis AI"}
                  </button>
                </div>

                {/* FULL ARTICLE READER PANEL */}
                {isFullOpen && (
                  <div className="mt-4 rounded-2xl border border-[#08665B]/25 bg-[#FAF8F3] p-4 sm:p-5">
                    {isLoadingFull && (
                      <div className="py-5 text-center text-xs text-[#192741]/65">
                        Mengambil seluruh paragraf teks dari {item.sourceName} &amp; mengekstrak kosakata JLPT...
                      </div>
                    )}

                    {!fullArticle && !isLoadingFull && <p>Artikel tidak dapat dimuat. Buka tautan sumber atau coba lagi.</p>}
                    {fullArticle && !isLoadingFull && (
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#192741]/10 pb-3">
                          <div className="text-xs font-extrabold text-[#08665B]">
                            Artikel Penuh ({fullArticle.paragraphsPlain.length} paragraf ·{" "}
                            {fullArticle.totalChars.toLocaleString("id-ID")} karakter)
                          </div>
                          <div className="flex flex-wrap items-center gap-2">
                            {fullArticle.hasFurigana && (
                              <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#192741]">
                                <input
                                  type="checkbox"
                                  checked={showFurigana}
                                  onChange={(e) => setShowFurigana(e.target.checked)}
                                  className="accent-[#08665B]"
                                />
                                Furigana
                              </label>
                            )}
                            <button
                              type="button"
                              onClick={() =>
                                speakJa(fullArticle.paragraphsPlain.join("。"), 0.78)
                              }
                              className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#08665B] hover:bg-[#08665B] hover:text-white"
                            >
                              <Volume2 className="h-3.5 w-3.5" /> Baca Pelan
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                speakJa(fullArticle.paragraphsPlain.join("。"), 0.95)
                              }
                              className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold text-[#192741] hover:bg-[#192741] hover:text-white"
                            >
                              <Volume2 className="h-3.5 w-3.5" /> Normal
                            </button>
                            <button
                              type="button"
                              onClick={stopSpeak}
                              className="inline-flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-[11px] font-bold text-[#b8462c]"
                              title="Hentikan audio"
                            >
                              <Square className="h-3 w-3" /> Stop
                            </button>
                          </div>
                        </div>

                        {/* Full Japanese Paragraphs */}
                        <div className="space-y-3 rounded-2xl bg-white p-4 text-sm leading-loose text-[#192741]">
                          {(showFurigana && fullArticle.hasFurigana
                            ? fullArticle.paragraphsWithFurigana
                            : fullArticle.paragraphsPlain
                          ).map((para, pIdx) => (
                            <p key={pIdx}>{para}</p>
                          ))}
                        </div>

                        {/* Full-Article Extracted JLPT Vocab */}
                        {fullArticle.vocab.length > 0 && (
                          <div>
                            <div className="mb-2 text-[11px] font-bold uppercase tracking-wide text-[#08665B]">
                              Kosakata JLPT dari Seluruh Artikel ({fullArticle.vocab.length} kata)
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                              {fullArticle.vocab.map((v) => {
                                const meta = KOTOBA_POS_META[v.pos];
                                return (
                                  <button
                                    key={v.word}
                                    type="button"
                                    onClick={() => speakJa(v.word, 0.85)}
                                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/10 bg-white px-2.5 py-1.5 text-[11.5px] text-[#192741] hover:border-[#08665B]"
                                  >
                                    <strong>{v.word}</strong>
                                    <span className="text-[#192741]/60">({v.reading})</span>
                                    <span className="rounded bg-[#08665B]/10 px-1 py-0.5 text-[10px] font-bold text-[#08665B]">
                                      N{v.jlpt_level}
                                    </span>
                                    <span
                                      className={`rounded border px-1 py-0.5 text-[10px] font-bold ${meta.badgeClass}`}
                                    >
                                      {meta.labelId}
                                    </span>
                                    <span className="font-semibold text-[#08665B]">
                                      · {v.meaning_id}
                                    </span>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* AI SENSEI EASY JAPANESE + TRANSLATION PANEL */}
                {isAiOpen && (
                  <div className="mt-4 rounded-2xl border border-[#08665B]/25 bg-[#FAF8F3] p-4 text-xs text-[#192741]">
                    {isLoadingAi && (
                      <div className="py-4 text-center text-[#192741]/65">
                        Menyusun versi <strong>やさしい日本語 (N4–N3)</strong> dengan Furigana,
                        terjemahan Indonesia, dan kosakata kunci...
                      </div>
                    )}

                    {!isLoadingAi && aiReader?.mode!=="gemini" && <p role="status">
                      Materi AI belum tersedia. Baca sumber asli atau buka artikel penuh jika tersedia, lalu coba lagi.
                    </p>}
                    {aiReader?.mode==="gemini" && !isLoadingAi && (
                      <div className="space-y-4">
                        <div className="rounded-2xl bg-white p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-extrabold text-[#08665B]">
                              <GraduationCap className="h-4 w-4" />
                              Adaptasi AI · やさしい日本語 (N4–N3)
                            </span>
                            <button
                              type="button"
                              onClick={() => speakJa(aiReader.easy_ja_plain, 0.78)}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#08665B]/10 px-2.5 py-1 text-[11px] font-bold text-[#08665B] hover:bg-[#08665B] hover:text-white"
                            >
                              <Volume2 className="h-3.5 w-3.5" /> Dengar Pelan
                            </button>
                          </div>
                          <p className="mt-2 text-sm font-semibold leading-loose text-[#192741]">
                            {showFurigana ? aiReader.easy_ja_furigana : aiReader.easy_ja_plain}
                          </p>
                        </div>

                        <label><input type="checkbox" checked={showFurigana} onChange={e=>setShowFurigana(e.target.checked)}/> Furigana</label>
                        <details className="rounded-xl bg-white p-3">
                          <summary className="cursor-pointer font-semibold">Lihat terjemahan dan pola kalimat</summary>
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="rounded-2xl bg-white p-3.5">
                            <div className="text-[11px] font-bold uppercase tracking-wide text-[#08665B]">
                              Terjemahan Indonesia
                            </div>
                            <p className="mt-1.5 leading-relaxed text-[#192741]/90">
                              {aiReader.translation_id}
                            </p>
                            {aiReader.context_id && (
                              <p className="mt-2 rounded-xl bg-[#FAF8F3] p-2.5 text-[11.5px] leading-relaxed text-[#192741]/80">
                                <strong>Konteks:</strong> {aiReader.context_id}
                              </p>
                            )}
                          </div>

                          <div className="rounded-2xl bg-white p-3.5">
                            <div className="text-[11px] font-bold uppercase tracking-wide text-[#192741]/65">
                              Pola Kalimat &amp; Bacaan
                            </div>
                            {aiReader.grammar_note_id && (
                              <div className="mt-1.5 rounded-xl border border-[#E77960]/25 bg-[#E77960]/8 p-2.5 text-[11.5px] leading-relaxed text-[#192741]/90">
                                <strong className="text-[#b8462c]">Pola Berita:</strong>{" "}
                                {aiReader.grammar_note_id}
                              </div>
                            )}
                          </div>
                        </div>

                        </details>
                        <NewsPractice quiz={aiReader.quiz} words={aiReader.key_vocab} speak={speakJa}/>
                      </div>
                    )}
                  </div>
                )}

                {/* Quick Extracted JLPT Vocab Chips (when full reader closed) */}
                {!isFullOpen && item.vocab.length > 0 && (
                  <div className="mt-3.5 border-t border-[#192741]/10 pt-3">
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
