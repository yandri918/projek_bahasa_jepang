"use client";

import React, { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
} from "lucide-react";
import {
  buildStandaloneKakijunSvg,
  extractStrokeStartPoint,
  playQwenMdctChime,
} from "@/lib/qwenSvgBuilder";
import type { KanjiEntry } from "@/types/learning";

interface Props {
  kanji: KanjiEntry;
}

export function QwenSvgKakijunPlayer({ kanji }: Props) {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [speedMs, setSpeedMs] = useState<number>(800);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [showNumbers, setShowNumbers] = useState<boolean>(true);

  const activeChar = kanji.character;
  const strokes = kanji.svg_paths;
  const readingLabel = [...kanji.onyomi, ...kanji.kunyomi].slice(0, 3).join(" / ");
  const meaningLabel = kanji.meanings_id.slice(0, 2).join(", ");

  // Reset step whenever character changes
  useEffect(() => {
    setActiveStep(1);
    setIsPlaying(true);
  }, [activeChar]);

  // Step-by-step timer
  useEffect(() => {
    if (!isPlaying || strokes.length === 0) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev >= strokes.length ? 1 : prev + 1));
    }, speedMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, speedMs, strokes.length]);

  const handleDownloadSvg = () => {
    const svgContent = buildStandaloneKakijunSvg({
      character: activeChar,
      readingLabel,
      meaningLabel,
      strokes,
      strokeDurationSec: speedMs / 1000,
    });
    const blob = new Blob([svgContent], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `kakijun-${activeChar}.svg`;
    a.click();
    URL.revokeObjectURL(url);
    playQwenMdctChime("chime");
  };

  const handleSpeak = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(activeChar);
    u.lang = "ja-JP";
    u.rate = 0.82;
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="rounded-3xl border border-[#08665B]/25 bg-[#FAF9F5] p-5 shadow-xs">
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08665B]/12 px-3 py-0.5 text-[11px] font-bold text-[#08665B]">
          <Sparkles className="h-3.5 w-3.5" /> Qwen-SVG · Animasi Urutan Guratan (Kakijun)
        </span>
        <h2 className="mt-1.5 text-base font-bold text-[#141413]">
          Kaligrafi Vektor Guratan demi Guratan —「{activeChar}」({strokes.length} goresan)
        </h2>
        <p className="mt-0.5 text-xs text-[#192741]/70">
          Format pure-code SVG (layer <code>ink</code> + <code>median</code>). Putar urutan
          goresan, pelankan kecepatan, atau unduh file <code>.svg</code> animasi mandiri.
        </p>
      </div>

      <div className="mt-4 grid items-center gap-5 md:grid-cols-[220px_1fr]">
        {/* Animated Qwen-SVG Box */}
        <div className="mx-auto flex w-full max-w-[220px] flex-col items-center rounded-2xl border border-[#E6DFD8] bg-white p-3 shadow-xs">
          <svg
            viewBox="0 0 109 109"
            className="h-48 w-48"
            role="img"
            aria-label={`Animasi urutan guratan ${activeChar}`}
          >
            {/* Genkouyoushi Grid */}
            <rect width="109" height="109" rx="6" fill="#FAF9F5" stroke="#E6DFD8" strokeWidth="1" />
            <line x1="54.5" y1="0" x2="54.5" y2="109" stroke="#E6DFD8" strokeWidth="1" strokeDasharray="3 3" />
            <line x1="0" y1="54.5" x2="109" y2="54.5" stroke="#E6DFD8" strokeWidth="1" strokeDasharray="3 3" />

            {/* Layer 1: Ink Ghost Guide */}
            <g id="g-ink-guide">
              {strokes.map((s) => (
                <path
                  key={`ghost-${s.order}`}
                  d={s.d}
                  fill="none"
                  stroke="#E4DDD3"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </g>

            {/* Layer 2: Active & Completed Median Strokes */}
            <g id="g-median-animated">
              {strokes.map((s, idx) => {
                const strokeNum = idx + 1;
                const isDone = strokeNum < activeStep;
                const isCurrent = strokeNum === activeStep;
                if (!isDone && !isCurrent) return null;
                return (
                  <path
                    key={`live-${activeChar}-${s.order}-${isCurrent ? activeStep : "done"}`}
                    d={s.d}
                    fill="none"
                    stroke={isCurrent ? "#CC785C" : "#08665B"}
                    strokeWidth={isCurrent ? "6.2" : "5.4"}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={
                      isCurrent
                        ? {
                            strokeDasharray: 240,
                            strokeDashoffset: 0,
                            transition: `stroke-dashoffset ${Math.max(250, speedMs - 100)}ms ease-out`,
                          }
                        : undefined
                    }
                  />
                );
              })}
            </g>

            {/* Layer 3: Numbered Stroke Start Markers */}
            {showNumbers && (
              <g id="g-stroke-numbers">
                {strokes.map((s, idx) => {
                  const pt = extractStrokeStartPoint(s.d);
                  const cx = Math.max(7, Math.min(102, pt.x));
                  const cy = Math.max(7, Math.min(102, pt.y));
                  const isCurrent = idx + 1 === activeStep;
                  return (
                    <g key={`num-${s.order}`} transform={`translate(${cx}, ${cy})`}>
                      <circle
                        r={isCurrent ? 5.5 : 4.2}
                        fill={isCurrent ? "#CC785C" : "#192741"}
                        fillOpacity={isCurrent ? 1 : 0.7}
                      />
                      <text
                        y="1.8"
                        textAnchor="middle"
                        fontSize={isCurrent ? "5.6" : "4.8"}
                        fontWeight="700"
                        fill="#FFFFFF"
                      >
                        {idx + 1}
                      </text>
                    </g>
                  );
                })}
              </g>
            )}
          </svg>
          <p className="mt-1.5 text-[11px] font-bold text-[#08665B]">
            Goresan {Math.min(activeStep, strokes.length)} / {strokes.length}
          </p>
        </div>

        {/* Playback & Export Controls */}
        <div className="space-y-3">
          <div className="rounded-2xl border border-[#E6DFD8] bg-white p-3.5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-bold text-[#141413]">
                  {activeChar} · {readingLabel || "—"}
                </p>
                <p className="text-[#192741]/70">{meaningLabel || "Karakter Jepang"}</p>
              </div>
              <button
                type="button"
                onClick={handleSpeak}
                className="inline-flex items-center gap-1 rounded-xl border border-[#08665B]/25 bg-[#08665B]/8 px-3 py-1.5 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/15"
              >
                <Volume2 className="h-3.5 w-3.5" /> Suara
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#065249]"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? "Jeda" : "Putar"}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStep((prev) => Math.max(1, prev - 1));
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E6DFD8] bg-white px-2.5 py-2 text-xs font-bold text-[#141413]"
              title="Goresan sebelumnya"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Prev
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveStep((prev) => Math.min(strokes.length, prev + 1));
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E6DFD8] bg-white px-2.5 py-2 text-xs font-bold text-[#141413]"
              title="Goresan berikutnya"
            >
              Next <ChevronRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveStep(1);
                setIsPlaying(true);
              }}
              className="inline-flex items-center gap-1 rounded-xl border border-[#E6DFD8] bg-white px-2.5 py-2 text-xs font-bold text-[#141413]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Ulangi
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-[#192741]/65">Kecepatan:</span>
              {[
                { label: "Lambat", ms: 1200 },
                { label: "Normal", ms: 800 },
                { label: "Cepat", ms: 450 },
              ].map((sp) => (
                <button
                  key={sp.label}
                  type="button"
                  onClick={() => setSpeedMs(sp.ms)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold ${
                    speedMs === sp.ms
                      ? "bg-[#141413] text-white"
                      : "border border-[#E6DFD8] bg-white text-[#192741]/75"
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>

            <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-[#192741]/75">
              <input
                type="checkbox"
                checked={showNumbers}
                onChange={(e) => setShowNumbers(e.target.checked)}
                className="accent-[#08665B]"
              />
              Nomor Goresan
            </label>
          </div>

          <button
            type="button"
            onClick={handleDownloadSvg}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#CC785C]/40 bg-white px-3.5 py-2 text-xs font-bold text-[#A9583E] hover:bg-[#CC785C]/10"
          >
            <Download className="h-3.5 w-3.5" /> Unduh Animasi Kakijun (.svg Mandiri)
          </button>
        </div>
      </div>
    </div>
  );
}
