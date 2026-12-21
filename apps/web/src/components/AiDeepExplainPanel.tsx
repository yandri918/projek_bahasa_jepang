"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronUp,
  Database,
  Lightbulb,
  Sparkles,
  Volume2,
} from "lucide-react";
import type {
  DeepExplainResult,
  RagSourceCard,
  SenseiStructuredResponse,
} from "@/types/learning";

interface AiDeepExplainPanelProps {
  itemKind: "vocab" | "kanji" | "bunpou";
  itemKey: string;
  title: string;
  reading?: string;
  meaningId: string;
  jlptLevel: 1 | 2 | 3 | 4 | 5;
  extra?: string;
  compact?: boolean;
}

interface CachedDeepExplain {
  deep: DeepExplainResult;
  ragSources: RagSourceCard[];
  mode: "gemini" | "editorial_fallback";
}

const clientExplainCache = new Map<string, CachedDeepExplain>();

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.9;
  window.speechSynthesis.speak(utter);
}

export function AiDeepExplainPanel({
  itemKind,
  itemKey,
  title,
  reading,
  meaningId,
  jlptLevel,
  extra,
  compact = false,
}: AiDeepExplainPanelProps) {
  const cacheKey = `${itemKind}:${itemKey}`;
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CachedDeepExplain | null>(
    () => clientExplainCache.get(cacheKey) ?? null
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const cached = clientExplainCache.get(cacheKey) ?? null;
    setResult(cached);
    setOpen(false);
    setError(null);
  }, [cacheKey]);

  const handleExplain = async () => {
    if (result) {
      setOpen((prev) => !prev);
      return;
    }

    setOpen(true);
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/sensei", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Jelaskan versi luas ${itemKind} "${title}" (${meaningId}) untuk JLPT N${jlptLevel}.`,
          contextType: "deep_explain",
          targetLevel: jlptLevel,
          deepExplainContext: {
            itemKind,
            title,
            reading,
            meaningId,
            extra,
          },
        }),
      });
      const data = (await res.json()) as SenseiStructuredResponse;
      if (data.deep_explain) {
        const entry: CachedDeepExplain = {
          deep: data.deep_explain,
          ragSources: data.rag_sources ?? [],
          mode: data.mode,
        };
        clientExplainCache.set(cacheKey, entry);
        setResult(entry);
      } else {
        setError("Gagal memuat penjelasan AI. Silakan coba lagi.");
      }
    } catch {
      setError("Koneksi ke AI Sensei terganggu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={compact ? "mt-2.5" : "mt-4"}>
      <button
        type="button"
        onClick={handleExplain}
        disabled={loading}
        className={`inline-flex items-center gap-1.5 rounded-xl border border-[#08665B]/35 bg-[#08665B]/8 font-bold text-[#08665B] transition hover:bg-[#08665B]/15 disabled:opacity-50 ${
          compact ? "px-3 py-1.5 text-[11px]" : "px-4 py-2 text-xs"
        }`}
      >
        <Sparkles className="h-3.5 w-3.5 text-[#E77960]" />
        {loading
          ? "Menyusun Penjelasan Luas (Gemini + RAG)..."
          : result
            ? open
              ? "Tutup Penjelasan AI (RAG)"
              : "Buka Penjelasan Luas AI (RAG)"
            : "Jelaskan Versi Luas (AI + RAG)"}
        {result &&
          (open ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />)}
      </button>

      {open && (
        <div className="mt-3 rounded-2xl border border-[#08665B]/25 bg-[#FAF8F3] p-4 text-xs text-[#192741]">
          {loading && (
            <div className="py-3 text-center text-[#192741]/65">
              Mengambil referensi terkait dari database N5–N1 (RAG) &amp; menyusun penjelasan
              mendalam dengan Gemini...
            </div>
          )}

          {error && <div className="text-[#c9563c]">{error}</div>}

          {result && !loading && (
            <div className="space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#192741]/10 pb-2">
                <span className="inline-flex items-center gap-1 font-bold text-[#08665B]">
                  <Sparkles className="h-3.5 w-3.5 text-[#E77960]" /> Penjelasan Mendalam AI Sensei
                  ({result.mode === "gemini" ? "Gemini Live + RAG" : "RAG Lokal"})
                </span>
                <span className="text-[10.5px] text-[#192741]/60">
                  {result.ragSources.length} sumber kurikulum terverifikasi
                </span>
              </div>

              {/* 1. Overview */}
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wide text-[#08665B]">
                  Makna &amp; Pemakaian Nyata
                </div>
                <p className="mt-1 whitespace-pre-line leading-relaxed text-[#192741]/90">
                  {result.deep.overview_id}
                </p>
              </div>

              {/* 2. Nuance & Usage */}
              <div className="rounded-xl bg-white p-3">
                <div className="text-[11px] font-bold uppercase tracking-wide text-[#192741]/70">
                  Nuansa Kesopanan &amp; Jebakan Umum
                </div>
                <p className="mt-1 whitespace-pre-line leading-relaxed text-[#192741]/85">
                  {result.deep.nuance_and_usage_id}
                </p>
              </div>

              {/* 3. Mnemonic / Memory Tip */}
              <div className="rounded-xl border border-[#E77960]/30 bg-[#E77960]/8 p-3">
                <div className="flex items-center gap-1 text-[11px] font-bold text-[#b8462c]">
                  <Lightbulb className="h-3.5 w-3.5" /> Trik Hafal / Mnemonik
                </div>
                <p className="mt-1 leading-relaxed text-[#192741]/90">
                  {result.deep.mnemonic_or_tip_id}
                </p>
              </div>

              {/* 4. 3 Tiered Examples with Audio */}
              {result.deep.examples && result.deep.examples.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wide text-[#08665B]">
                    Contoh Kalimat Bertingkat
                  </div>
                  <div className="mt-1.5 space-y-2">
                    {result.deep.examples.map((ex, i) => (
                      <div key={i} className="rounded-xl border border-[#192741]/10 bg-white p-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="rounded-full bg-[#08665B]/10 px-2 py-0.5 text-[10px] font-bold text-[#08665B]">
                              {ex.situation}
                            </span>
                            <div className="mt-1 text-sm font-bold text-[#192741]">{ex.ja}</div>
                            {ex.reading && (
                              <div className="text-[11px] text-[#192741]/60">{ex.reading}</div>
                            )}
                            <div className="mt-0.5 text-xs font-medium text-[#08665B]">{ex.id}</div>
                          </div>
                          <button
                            type="button"
                            onClick={() => speakJa(ex.ja)}
                            className="shrink-0 rounded-lg bg-[#FAF8F3] p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                            title="Putar audio Jepang"
                          >
                            <Volume2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 5. Related Notes */}
              {result.deep.related_notes && result.deep.related_notes.length > 0 && (
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wide text-[#192741]/65">
                    Kata Turunan / Kolokasi / Pola Terkait
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#192741]/85">
                    {result.deep.related_notes.map((note, idx) => (
                      <li key={idx}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 6. RAG Citations */}
              {result.ragSources.length > 0 && (
                <div className="border-t border-[#192741]/10 pt-2">
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase text-[#08665B]">
                    <Database className="h-3 w-3" /> Rujukan Database RAG
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {result.ragSources.map((s) => (
                      <span
                        key={s.id}
                        className="rounded-md border border-[#08665B]/20 bg-white px-2 py-0.5 text-[10px] text-[#192741]/75"
                      >
                        <strong>N{s.jlpt_level}</strong> {s.title}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
