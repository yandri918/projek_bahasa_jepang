"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Clock,
  ExternalLink,
  Globe,
  Play,
  Search,
  Send,
  ShieldCheck,
  Sparkles,
  Square,
  Volume2,
  X,
  Youtube,
} from "lucide-react";
import {
  CATEGORY_LABELS,
  CURATED_YOUTUBE_VIDEOS,
  IMMERSION_RESOURCES,
  VIDEO_TOPIC_LABELS,
  type CuratedYoutubeVideo,
  type ResourceCategory,
  type VideoTopic,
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
  const [videoTopic, setVideoTopic] = useState<VideoTopic | "all">("all");
  const [activeVideo, setActiveVideo] = useState<CuratedYoutubeVideo | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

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

  const filteredVideos = useMemo(() => {
    const q = search.trim().toLowerCase();
    return CURATED_YOUTUBE_VIDEOS.filter((v) => {
      if (videoTopic !== "all" && v.topic !== videoTopic) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.channelName.toLowerCase().includes(q) ||
        v.levelTag.toLowerCase().includes(q)
      );
    });
  }, [videoTopic, search]);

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
      <div className="rounded-3xl border border-[#192741]/10 bg-white p-4 shadow-sm sm:p-6">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E77960]/12 px-3 py-1 text-xs font-bold text-[#b8462c]">
          <Youtube className="h-3.5 w-3.5" /> Immersion Hub · YouTube &amp; Sumber Resmi
        </span>
        <h1 className="mt-2.5 text-xl font-bold text-[#192741] sm:text-2xl">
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

      {/* Curated Playable YouTube Videos Section */}
      <section className="space-y-4 rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E77960]/12 px-3 py-1 text-[11px] font-bold text-[#b8462c]">
              <Play className="h-3 w-3" /> {CURATED_YOUTUBE_VIDEOS.length} Video Pilihan Siap Tonton
            </span>
            <h2 className="mt-2 text-lg font-bold text-[#192741]">
              Playlist Video Terkurasi — JFT-Basic, Irodori, Minna, JLPT &amp; Kerja Jepang
            </h2>
            <p className="mt-0.5 text-xs text-[#192741]/65">
              Klik <strong>Tonton di Sini</strong> untuk memutar langsung di halaman ini tanpa
              pindah tab, atau buka di YouTube.
            </p>
          </div>
        </div>

        {/* Topic Filter */}
        <div className="no-scrollbar flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
          <button
            type="button"
            onClick={() => setVideoTopic("all")}
            className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              videoTopic === "all"
                ? "bg-[#E77960] text-white"
                : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
            }`}
          >
            Semua Video ({CURATED_YOUTUBE_VIDEOS.length})
          </button>
          {(Object.keys(VIDEO_TOPIC_LABELS) as VideoTopic[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setVideoTopic(t)}
              className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                videoTopic === t
                  ? "bg-[#E77960] text-white"
                  : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
              }`}
            >
              {VIDEO_TOPIC_LABELS[t]}
            </button>
          ))}
        </div>

        {/* Video Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredVideos.map((v) => (
            <div
              key={v.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#192741]/10 bg-[#FAF8F3]/60 transition hover:border-[#08665B]/40"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(v)}
                className="group relative aspect-video w-full overflow-hidden bg-[#192741]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={v.thumbnailUrl}
                  alt={v.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded-md bg-black/80 px-2 py-0.5 text-[10px] font-bold text-white">
                  <Clock className="h-2.5 w-2.5" /> {v.duration}
                </span>
                <span className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition group-hover:opacity-100">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E77960] text-white shadow-lg">
                    <Play className="h-5 w-5 fill-current" />
                  </span>
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-3.5">
                <div>
                  <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                    <span className="rounded-full bg-[#08665B]/12 px-2 py-0.5 text-[#08665B]">
                      {v.levelTag}
                    </span>
                    <span className="text-[#192741]/55">{v.viewsLabel}</span>
                  </div>
                  <h3 className="mt-2 line-clamp-2 text-xs font-bold leading-snug text-[#192741]">
                    {v.title}
                  </h3>
                  <p className="mt-1 text-[11px] text-[#192741]/60">
                    {v.channelName} ({v.channelHandle})
                  </p>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  {activeVideo?.id === v.id ? (
                    <button
                      type="button"
                      onClick={() => setActiveVideo(null)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-rose-600 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-rose-700"
                    >
                      <Square className="h-3 w-3 fill-current" /> Berhenti
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveVideo(v)}
                      className="inline-flex flex-1 items-center justify-center gap-1 rounded-xl bg-[#08665B] px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-[#065249]"
                    >
                      <Play className="h-3 w-3 fill-current" /> Tonton di Sini
                    </button>
                  )}
                  <a
                    href={v.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-xl border border-[#192741]/15 bg-white p-1.5 text-[#192741]/75 transition hover:border-[#E77960] hover:text-[#E77960]"
                    title="Buka di YouTube"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Copyright & Creator Attribution Disclaimer */}
      <aside className="rounded-3xl border border-[#192741]/12 bg-[#FAF8F3] p-5 text-xs leading-relaxed text-[#192741]/75">
        <div className="flex items-center gap-2 font-bold text-[#192741]">
          <ShieldCheck className="h-4 w-4 text-[#08665B]" />
          Disclaimer Hak Cipta &amp; Atribusi Kreator
        </div>
        <ul className="mt-2 list-disc space-y-1 pl-5">
          <li>
            Seluruh video, thumbnail, nama channel, dan materi eksternal di halaman ini merupakan{" "}
            <strong>hak cipta penuh milik masing-masing kreator YouTube dan penerbit resmi</strong>{" "}
            yang bersangkutan.
          </li>
          <li>
            AI Sensei <strong>tidak mengunduh, menyimpan, atau meng-upload ulang</strong> video
            tersebut. Pemutaran dilakukan langsung melalui{" "}
            <strong>Official YouTube Embed Player</strong> sehingga seluruh tayangan (views) dan
            monetisasi tetap masuk sepenuhnya ke kreator asli.
          </li>
          <li>
            Halaman kurasi sumber belajar ini disediakan secara <strong>gratis</strong> sebagai
            referensi pendamping dan tidak diperjualbelikan sebagai konten berbayar.
          </li>
          <li>
            Jika Anda adalah pemilik hak cipta atau kreator yang tidak berkenan channel/video Anda
            ditampilkan di daftar referensi ini, silakan hubungi tim kami untuk penghapusan segera
            (<em>takedown request</em>).
          </li>
        </ul>
      </aside>

      {/* Fixed Modal YouTube Player (always visible on screen + clear Stop button) */}
      {activeVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
          onClick={() => setActiveVideo(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo.title}
        >
          <div
            className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-[#141413] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 text-xs sm:px-5">
              <div className="min-w-0 flex-1">
                <p className="truncate font-bold text-white">{activeVideo.title}</p>
                <p className="mt-0.5 text-[11px] text-white/70">
                  {activeVideo.channelName} ({activeVideo.channelHandle}) · {activeVideo.duration}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <a
                  href={activeVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-xl border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white transition hover:bg-white/20"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Buka YouTube
                </a>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 px-3.5 py-1.5 text-[11px] font-bold text-white transition hover:bg-rose-700"
                >
                  <Square className="h-3 w-3 fill-current" /> Berhenti &amp; Tutup
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="aspect-video w-full bg-black">
              <iframe
                key={activeVideo.videoId}
                src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1&rel=0`}
                title={activeVideo.title}
                referrerPolicy="strict-origin-when-cross-origin"
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            <div className="flex items-center justify-between bg-[#1c1c1a] px-4 py-2.5 text-[11px] text-white/70 sm:px-5">
              <span>Tekan tombol ESC atau klik area gelap di luar video untuk berhenti.</span>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                className="font-bold text-rose-400 hover:text-rose-300"
              >
                Berhenti
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
