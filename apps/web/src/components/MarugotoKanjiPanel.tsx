"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Search,
  Volume2,
} from "lucide-react";
import {
  MARUGOTO_KANJI_WORDS,
  MARUGOTO_LEVELS,
  type MarugotoLevel,
} from "@/data/marugotoKanjiData";

const MASTERED_KEY = "ai_sensei_marugoto_kanji_mastered_v1";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/（[^）]*）/g, "").replace(/～/g, "");
  const utter = new SpeechSynthesisUtterance(clean);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

export function MarugotoKanjiPanel() {
  const learning = useLearning();
  const [selectedLevel, setSelectedLevel] = useState<"Semua" | MarugotoLevel>("Semua");
  const [selectedTopic, setSelectedTopic] = useState<string>("Semua");
  const [query, setQuery] = useState("");
  const [hideReading, setHideReading] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<number, boolean>>({});
  const [mastered, setMastered] = useState<number[]>([]);
  const [visibleCount, setVisibleCount] = useState(48);

  useEffect(() => {
    try {
      const raw = learning.getItem(MASTERED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setMastered(parsed.filter((n) => typeof n === "number"));
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const topicsForLevel = useMemo(() => {
    const set = new Set<string>();
    for (const w of MARUGOTO_KANJI_WORDS) {
      if (selectedLevel === "Semua" || w.level === selectedLevel) {
        set.add(w.topic);
      }
    }
    return Array.from(set);
  }, [selectedLevel]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MARUGOTO_KANJI_WORDS.filter((w) => {
      if (selectedLevel !== "Semua" && w.level !== selectedLevel) return false;
      if (selectedTopic !== "Semua" && w.topic !== selectedTopic) return false;
      if (!q) return true;
      return (
        w.kanji.toLowerCase().includes(q) ||
        w.reading.toLowerCase().includes(q) ||
        w.meaningId.toLowerCase().includes(q) ||
        String(w.no) === q
      );
    });
  }, [selectedLevel, selectedTopic, query]);

  useEffect(() => {
    setVisibleCount(48);
  }, [selectedLevel, selectedTopic, query]);

  const toggleMastered = (no: number) => {
    setMastered((prev) => {
      const exists = prev.includes(no);
      const next = exists ? prev.filter((id) => id !== no) : [...prev, no];
      try {
        learning.setItem(MASTERED_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      if (!exists) learning.addXp(5);
      return next;
    });
  };

  const masteredPct = Math.round((mastered.length / MARUGOTO_KANJI_WORDS.length) * 100);

  return (
    <div className="space-y-5">
      {/* Summary & Controls */}
      <div className="rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#141413]">
              Daftar Kata Kanji Marugoto (494 Kata · 入門〜初中級 A2/B1)
            </h2>
            <p className="text-xs text-[#6C6A64]">
              Referensi resmi seri <em>Marugoto: Japanese Language and Culture</em> (Japan Foundation)
              yang selaras dengan Irodori &amp; JFT-Basic A2.
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl border border-[#E6DFD8] bg-white px-4 py-2 text-xs">
            <span className="font-semibold text-[#3D3D3A]">Hafalan:</span>
            <span className="font-bold text-[#08665B]">
              {mastered.length}/{MARUGOTO_KANJI_WORDS.length} ({masteredPct}%)
            </span>
          </div>
        </div>

        {/* Level Filter */}
        <div className="flex flex-wrap gap-1.5">
          {(["Semua", ...MARUGOTO_LEVELS] as const).map((lvl) => {
            const count =
              lvl === "Semua"
                ? MARUGOTO_KANJI_WORDS.length
                : MARUGOTO_KANJI_WORDS.filter((w) => w.level === lvl).length;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => {
                  setSelectedLevel(lvl);
                  setSelectedTopic("Semua");
                }}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  selectedLevel === lvl
                    ? "bg-[#CC785C] text-white"
                    : "border border-[#E6DFD8] bg-white text-[#3D3D3A] hover:bg-[#F5F0E8]"
                }`}
              >
                {lvl} ({count})
              </button>
            );
          })}
        </div>

        {/* Search + Topic + Flashcard Hide Toggle */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex flex-1 min-w-[200px] items-center gap-2 rounded-xl border border-[#E6DFD8] bg-white px-3 py-2">
            <Search className="h-4 w-4 text-[#6C6A64]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kanji, hiragana, arti, atau nomor (1–494)..."
              className="w-full bg-transparent text-xs text-[#141413] outline-none"
            />
          </div>

          <select
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="rounded-xl border border-[#E6DFD8] bg-white px-3 py-2 text-xs font-semibold text-[#3D3D3A] outline-none"
          >
            <option value="Semua">Semua Topik ({topicsForLevel.length})</option>
            {topicsForLevel.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setHideReading((prev) => !prev);
              setRevealedIds({});
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              hideReading
                ? "bg-[#141413] text-[#FAF9F5]"
                : "border border-[#E6DFD8] bg-white text-[#3D3D3A] hover:bg-[#F5F0E8]"
            }`}
          >
            {hideReading ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
            {hideReading ? "Mode Hafalan: Bacaan Tertutup" : "Mode Hafalan (Tutup Bacaan)"}
          </button>
        </div>

        <p className="text-[11px] text-[#6C6A64]">
          Menampilkan {Math.min(visibleCount, filtered.length)} dari {filtered.length} kata.
          {hideReading && " Klik kartu mana saja untuk mengintip cara baca & artinya."}
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, visibleCount).map((w) => {
          const isMastered = mastered.includes(w.no);
          const showAnswer = !hideReading || Boolean(revealedIds[w.no]);

          return (
            <div
              key={w.no}
              onClick={() => {
                if (hideReading) {
                  setRevealedIds((prev) => ({ ...prev, [w.no]: !prev[w.no] }));
                }
              }}
              className={`flex flex-col justify-between rounded-2xl border p-3.5 transition ${
                hideReading ? "cursor-pointer" : ""
              } ${
                isMastered
                  ? "border-[#08665B]/40 bg-[#08665B]/5"
                  : "border-[#E6DFD8] bg-white hover:border-[#CC785C]/50"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold text-[#A9583E]">
                    #{w.no} · {w.level}
                  </span>
                  <p className="mt-0.5 text-lg font-bold text-[#141413]">{w.kanji}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakJa(w.kanji);
                    }}
                    className="rounded-lg border border-[#E6DFD8] bg-[#FAF9F5] p-1.5 text-[#3D3D3A] hover:bg-[#F5F0E8]"
                    title="Dengarkan audio"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleMastered(w.no);
                    }}
                    className={`rounded-lg p-1.5 transition ${
                      isMastered
                        ? "bg-[#08665B] text-white"
                        : "border border-[#E6DFD8] bg-white text-[#6C6A64] hover:text-[#08665B]"
                    }`}
                    title={isMastered ? "Sudah hafal" : "Tandai hafal (+5 XP)"}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="mt-2 border-t border-[#EBE6DF] pt-2 text-xs">
                {showAnswer ? (
                  <>
                    <p className="font-semibold text-[#08665B]">{w.reading}</p>
                    <p className="mt-0.5 text-[#3D3D3A]">{w.meaningId}</p>
                  </>
                ) : (
                  <p className="italic text-[#8E8B82]">Klik kartu untuk melihat bacaan &amp; arti</p>
                )}
                <p className="mt-1 text-[10px] text-[#8E8B82]">{w.topic}</p>
              </div>
            </div>
          );
        })}
      </div>

      {visibleCount < filtered.length && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + 48)}
            className="rounded-xl border border-[#CC785C]/40 bg-white px-6 py-2.5 text-xs font-bold text-[#A9583E] hover:bg-[#CC785C] hover:text-white transition"
          >
            Tampilkan 48 Kata Berikutnya ({filtered.length - visibleCount} tersisa)
          </button>
        </div>
      )}
    </div>
  );
}
