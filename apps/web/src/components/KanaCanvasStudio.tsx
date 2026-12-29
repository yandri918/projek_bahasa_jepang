"use client";
import { KanaGuide, KanaReading } from "./KanaPractice";

import { useLearning } from "@/components/LearningProvider";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Eye,
  Lightbulb,
  PenTool,
  Trash2,
  Undo2,
  Volume2,
} from "lucide-react";
import { KANA_DATA, type KanaGroup, type KanaItem, type KanaScript } from "@/data/kanaData";

type CanvasMode = "tracing" | "guided" | "recall";

interface Point {
  x: number;
  y: number;
}

const VIEWBOX = 109;
const STORAGE_KEY = "ai_sensei_kana_mastered_v1";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.85;
  window.speechSynthesis.speak(utter);
}

function pointsToPath(pts: Point[]): string {
  if (pts.length === 0) return "";
  return pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
}

export function KanaCanvasStudio() {
  const learning = useLearning();
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [script, setScript] = useState<KanaScript>("hiragana");
  const [group, setGroup] = useState<KanaGroup>("basic");
  const [selectedId, setSelectedId] = useState<string>("a");
  const [mode, setMode] = useState<CanvasMode>("tracing");
  const [autoSpeak, setAutoSpeak] = useState<boolean>(true);
  const [peekGuide, setPeekGuide] = useState<boolean>(false);

  const [strokes, setStrokes] = useState<Point[][]>([]);
  const [activeStroke, setActiveStroke] = useState<Point[] | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [masteredKeys, setMasteredKeys] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = learning.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setMasteredKeys(parsed.filter((s) => typeof s === "string"));
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const groupItems = useMemo(
    () => KANA_DATA.filter((item) => item.group === group),
    [group]
  );

  const activeItem: KanaItem = useMemo(() => {
    return groupItems.find((i) => i.id === selectedId) ?? groupItems[0];
  }, [groupItems, selectedId]);

  const activeIdx = groupItems.findIndex((i) => i.id === activeItem.id);
  const activeGlyph = script === "hiragana" ? activeItem.hiragana : activeItem.katakana;
  const expectedStrokes =
    script === "hiragana" ? activeItem.strokesHira : activeItem.strokesKata;
  const activeExample =
    script === "hiragana" ? activeItem.exampleHira : activeItem.exampleKata;
  const currentKey = `${script}:${activeItem.id}`;
  const isMastered = masteredKeys.includes(currentKey);

  // Reset canvas on letter/script/mode switch
  useEffect(() => {
    setStrokes([]);
    setActiveStroke(null);
    setIsDrawing(false);
    setPeekGuide(false);
  }, [activeItem.id, script, mode]);

  // Organize rows for authentic 5-column Japanese Gojuuon table
  const rows = useMemo(() => {
    const map = new Map<string, Array<KanaItem | null>>();
    for (const item of groupItems) {
      if (!map.has(item.row)) {
        map.set(item.row, [null, null, null, null, null]);
      }
      const arr = map.get(item.row)!;
      arr[item.col] = item;
    }
    return Array.from(map.entries());
  }, [groupItems]);

  const masteredInScript = useMemo(() => {
    const prefix = `${script}:`;
    return masteredKeys.filter((k) => k.startsWith(prefix)).length;
  }, [masteredKeys, script]);

  const toggleMastered = () => {
    const exists = masteredKeys.includes(currentKey);
    const next = exists
      ? masteredKeys.filter((k) => k !== currentKey)
      : [...masteredKeys, currentKey];
    setMasteredKeys(next);
    try {
      learning.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleSelectItem = (item: KanaItem) => {
    setSelectedId(item.id);
    if (autoSpeak) {
      speakJa(script === "hiragana" ? item.hiragana : item.katakana);
    }
  };

  const handlePrev = () => {
    if (activeIdx > 0) {
      handleSelectItem(groupItems[activeIdx - 1]);
    }
  };

  const handleNext = () => {
    if (activeIdx < groupItems.length - 1) {
      handleSelectItem(groupItems[activeIdx + 1]);
    }
  };

  const toViewBoxPoint = useCallback((e: React.PointerEvent<SVGSVGElement>): Point => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * VIEWBOX;
    const y = ((e.clientY - rect.top) / rect.height) * VIEWBOX;
    return {
      x: Math.max(0, Math.min(VIEWBOX, x)),
      y: Math.max(0, Math.min(VIEWBOX, y)),
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = toViewBoxPoint(e);
    setIsDrawing(true);
    setActiveStroke([pt]);
    setPeekGuide(false);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!isDrawing) return;
    const pt = toViewBoxPoint(e);
    setActiveStroke((prev) => (prev ? [...prev, pt] : [pt]));
  };

  const handlePointerUp = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    if (activeStroke && activeStroke.length >= 2) {
      setStrokes((prev) => [...prev, activeStroke]);
    }
    setActiveStroke(null);
  };

  const strokeStatus =
    strokes.length === 0
      ? null
      : strokes.length === expectedStrokes
        ? {
            ok: true,
            text: `Pas! ${strokes.length}/${expectedStrokes} goresan. Bandingkan proporsinya lalu lanjut huruf berikutnya.`,
          }
        : strokes.length < expectedStrokes
          ? {
              ok: false,
              text: `Baru ${strokes.length} dari ${expectedStrokes} goresan — tambahkan ${expectedStrokes - strokes.length} goresan lagi.`,
            }
          : {
              ok: false,
              text: `Kelebihan goresan (${strokes.length}/${expectedStrokes}). Klik Undo atau Hapus lalu coba lagi.`,
            };

  return (
    <div className="space-y-5">
      {/* Top Control Bar: Hiragana vs Katakana + Group + Progress */}
      <section className="rounded-3xl border border-[#192741]/10 bg-white p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-2xl bg-[#FAF8F3] p-1">
              <button
                type="button"
                onClick={() => setScript("hiragana")}
                className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                  script === "hiragana"
                    ? "bg-[#08665B] text-white shadow-xs"
                    : "text-[#192741]/75 hover:text-[#192741]"
                }`}
              >
                あ Hiragana
              </button>
              <button
                type="button"
                onClick={() => setScript("katakana")}
                className={`rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                  script === "katakana"
                    ? "bg-[#08665B] text-white shadow-xs"
                    : "text-[#192741]/75 hover:text-[#192741]"
                }`}
              >
                ア Katakana
              </button>
            </div>

            <div className="inline-flex rounded-2xl bg-[#FAF8F3] p-1">
              <button
                type="button"
                onClick={() => {
                  setGroup("basic");
                  setSelectedId("a");
                }}
                className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                  group === "basic"
                    ? "bg-[#192741] text-white"
                    : "text-[#192741]/75 hover:text-[#192741]"
                }`}
              >
                46 Dasar (Gojuuon)
              </button>
              <button
                type="button"
                onClick={() => {
                  setGroup("dakuten");
                  setSelectedId("ga");
                }}
                className={`rounded-xl px-3 py-2 text-xs font-bold transition ${
                  group === "dakuten"
                    ? "bg-[#192741] text-white"
                    : "text-[#192741]/75 hover:text-[#192741]"
                }`}
              >
                25 Dakuten (゛/゜)
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#FAF8F3] px-3 py-1.5 text-xs font-semibold text-[#192741]">
              <input
                type="checkbox"
                checked={autoSpeak}
                onChange={(e) => setAutoSpeak(e.target.checked)}
                className="accent-[#08665B]"
              />
              Suara Otomatis
            </label>
            <div className="rounded-xl bg-[#08665B]/10 px-3 py-1.5 text-xs font-extrabold text-[#08665B]">
              Hafal {script === "hiragana" ? "Hiragana" : "Katakana"}: {masteredInScript} / {KANA_DATA.length}
            </div>
          </div>
        </div>
      </section>

      <KanaReading key={script+groupItems[0].id} script={script} items={groupItems} />
      {/* Main Split: Left Canvas & Details | Right 5-Column Kana Table */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* Left: Interactive Drawing Canvas + Mnemonic + Example */}
        <div className="space-y-4 lg:col-span-6">
          <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs">
            <KanaGuide key={activeGlyph} glyph={activeGlyph} />
            {/* Character Header */}
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#08665B] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    {script === "hiragana" ? "Hiragana" : "Katakana"}
                  </span>
                  <span className="text-xs font-semibold text-[#192741]/65">
                    {expectedStrokes} goresan · Baris {activeItem.row}
                  </span>
                </div>
                <div className="mt-1.5 flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold text-[#192741]">
                    {activeItem.romaji}
                  </span>
                  {mode !== "recall" && (
                    <span className="text-sm font-semibold text-[#192741]/55">
                      Pasangan:{" "}
                      <strong className="text-[#08665B]">
                        {script === "hiragana" ? activeItem.katakana : activeItem.hiragana}
                      </strong>
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => speakJa(activeGlyph)}
                  title="Putar suara pelafalan"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B]/10 px-3 py-2 text-xs font-bold text-[#08665B] transition hover:bg-[#08665B] hover:text-white"
                >
                  <Volume2 className="h-4 w-4" /> Dengarkan
                </button>
                <button
                  type="button"
                  onClick={toggleMastered}
                  className={`inline-flex items-center gap-1 rounded-xl px-3 py-2 text-xs font-bold transition ${
                    isMastered
                      ? "bg-[#08665B] text-white"
                      : "border border-[#192741]/15 bg-[#FAF8F3] text-[#192741]"
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isMastered ? "Hafal" : "Tandai Hafal"}
                </button>
              </div>
            </div>

            {/* Canvas Mode Switcher */}
            <div className="mt-4 grid grid-cols-3 gap-1.5 rounded-2xl bg-[#FAF8F3] p-1 text-xs font-bold">
              {(
                [
                  { id: "tracing", label: "Jiplak (Tracing)" },
                  { id: "guided", label: "Grid (Panduan)" },
                  { id: "recall", label: "Ingatan (Recall)" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`rounded-xl px-2 py-2 transition ${
                    mode === m.id
                      ? "bg-[#08665B] text-white shadow-xs"
                      : "text-[#192741]/70 hover:text-[#192741]"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {/* Interactive SVG Drawing Canvas */}
            <div className="mx-auto mt-4 relative aspect-square w-full max-w-[330px] overflow-hidden rounded-2xl border-2 border-[#192741]/15 bg-[#FAF8F3]">
              <svg
                ref={svgRef}
                viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}
                className="h-full w-full touch-none select-none cursor-crosshair"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              >
                {/* Genkouyoushi 4-quadrant dashed guide */}
                <line
                  x1="54.5"
                  y1="0"
                  x2="54.5"
                  y2="109"
                  stroke="#192741"
                  strokeOpacity="0.16"
                  strokeDasharray="3 3"
                  strokeWidth="0.6"
                />
                <line
                  x1="0"
                  y1="54.5"
                  x2="109"
                  y2="54.5"
                  stroke="#192741"
                  strokeOpacity="0.16"
                  strokeDasharray="3 3"
                  strokeWidth="0.6"
                />
                <rect
                  x="10"
                  y="10"
                  width="89"
                  height="89"
                  fill="none"
                  stroke="#192741"
                  strokeOpacity="0.08"
                  strokeDasharray="2 2"
                  strokeWidth="0.5"
                />

                {/* Reference Translucent Glyph (Tracing or Peek) */}
                {(mode === "tracing" || peekGuide) && (
                  <text
                    x="54.5"
                    y="79"
                    textAnchor="middle"
                    fontSize="74"
                    fontWeight="500"
                    fill={peekGuide ? "#E77960" : "#192741"}
                    fillOpacity={peekGuide ? "0.35" : "0.15"}
                    className="pointer-events-none select-none"
                    style={{
                      fontFamily:
                        '"Noto Sans JP", "Hiragino Kaku Gothic ProN", "Yu Gothic", sans-serif',
                    }}
                  >
                    {activeGlyph}
                  </text>
                )}

                {/* Completed User Strokes */}
                {strokes.map((st, idx) => (
                  <path
                    key={idx}
                    d={pointsToPath(st)}
                    fill="none"
                    stroke="#192741"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}

                {/* Active Drawing Stroke */}
                {activeStroke && (
                  <path
                    d={pointsToPath(activeStroke)}
                    fill="none"
                    stroke="#08665B"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </svg>

              {/* Corner Stroke Counter */}
              <div className="pointer-events-none absolute top-2.5 right-2.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-bold text-[#192741] shadow-xs">
                Goresan: {strokes.length} / {expectedStrokes}
              </div>

              {/* Recall Mode Badge */}
              {mode === "recall" && !peekGuide && (
                <div className="pointer-events-none absolute top-2.5 left-2.5 rounded-full bg-[#E77960]/15 px-2.5 py-1 text-[11px] font-bold text-[#b8462c]">
                  Tulis: &ldquo;{activeItem.romaji}&rdquo;
                </div>
              )}
            </div>

            {/* Canvas Action Buttons */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  disabled={strokes.length === 0}
                  onClick={() => setStrokes((prev) => prev.slice(0, -1))}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#192741]/15 bg-white px-3 py-2 text-xs font-bold text-[#192741] hover:bg-[#FAF8F3] disabled:opacity-40"
                >
                  <Undo2 className="h-3.5 w-3.5" /> Undo
                </button>
                <button
                  type="button"
                  disabled={strokes.length === 0}
                  onClick={() => {
                    setStrokes([]);
                    setActiveStroke(null);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#192741]/15 bg-white px-3 py-2 text-xs font-bold text-[#192741] hover:bg-[#FAF8F3] disabled:opacity-40"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Hapus
                </button>
                {mode !== "tracing" && (
                  <button
                    type="button"
                    onClick={() => setPeekGuide((p) => !p)}
                    className="inline-flex items-center gap-1 rounded-xl border border-[#E77960]/40 bg-[#E77960]/10 px-3 py-2 text-xs font-bold text-[#b8462c]"
                  >
                    <Eye className="h-3.5 w-3.5" /> {peekGuide ? "Sembunyikan" : "Intip Huruf"}
                  </button>
                )}
              </div>

              <div className="flex gap-1.5">
                <button
                  type="button"
                  disabled={activeIdx <= 0}
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1 rounded-xl border border-[#192741]/15 bg-white px-3 py-2 text-xs font-bold text-[#192741] disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" /> Prev
                </button>
                <button
                  type="button"
                  disabled={activeIdx >= groupItems.length - 1}
                  onClick={handleNext}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#08665B] px-3 py-2 text-xs font-bold text-white disabled:opacity-40"
                >
                  Next <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Instant Stroke Count Feedback */}
            {strokeStatus && (
              <div
                className={`mt-3 rounded-2xl border px-3.5 py-2.5 text-xs font-semibold ${
                  strokeStatus.ok
                    ? "border-[#08665B]/30 bg-[#08665B]/10 text-[#08665B]"
                    : "border-[#E77960]/35 bg-[#E77960]/10 text-[#9c321b]"
                }`}
              >
                {strokeStatus.text}
              </div>
            )}
          </div>

          {/* Mnemonic & Example Word Card */}
          <div className="rounded-3xl border border-[#192741]/10 bg-white p-5 shadow-xs space-y-3">
            <div className="rounded-2xl border border-[#E77960]/25 bg-[#E77960]/8 p-3.5 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-[#b8462c]">
                <Lightbulb className="h-4 w-4" /> Trik Hafal Bentuk ({activeItem.hiragana} / {activeItem.katakana})
              </div>
              <p className="mt-1 leading-relaxed text-[#192741]/90">{activeItem.tipId}</p>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] p-3.5">
              <div>
                <div className="text-[10.5px] font-bold uppercase text-[#08665B]">
                  Contoh Kata ({script === "hiragana" ? "Hiragana" : "Katakana"})
                </div>
                <div className="mt-0.5 text-lg font-extrabold text-[#192741]">
                  {activeExample.ja}{" "}
                  <span className="text-xs font-medium text-[#192741]/60">
                    ({activeExample.romaji})
                  </span>
                </div>
                <div className="text-xs font-bold text-[#08665B]">{activeExample.id}</div>
              </div>
              <button
                type="button"
                onClick={() => speakJa(activeExample.ja)}
                className="shrink-0 rounded-xl bg-white p-2.5 text-[#08665B] shadow-xs hover:bg-[#08665B] hover:text-white"
                title="Dengarkan contoh kata"
              >
                <Volume2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Authentic 5-Column Gojuuon Table */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-[#192741]/10 bg-white p-4 shadow-xs sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="flex items-center gap-1.5 text-sm font-extrabold text-[#192741]">
                  <PenTool className="h-4 w-4 text-[#08665B]" />
                  Tabel {script === "hiragana" ? "Hiragana (ひらがな)" : "Katakana (カタカナ)"}
                </h2>
                <p className="text-[11px] text-[#192741]/60">
                  Ketuk huruf mana saja untuk latihan menulis di kanvas &amp; mendengarkan suaranya.
                </p>
              </div>
            </div>

            {/* Column Vowel Headers */}
            <div className="mb-1.5 grid grid-cols-5 gap-1.5 text-center text-[11px] font-extrabold text-[#192741]/50">
              <span>a</span>
              <span>i</span>
              <span>u</span>
              <span>e</span>
              <span>o</span>
            </div>

            {/* Rows */}
            <div className="space-y-1.5">
              {rows.map(([rowName, cols]) => (
                <div key={rowName} className="grid grid-cols-5 gap-1.5">
                  {cols.map((cell, cIdx) => {
                    if (!cell) {
                      return <div key={cIdx} className="h-14 rounded-xl bg-[#FAF8F3]/40" />;
                    }
                    const glyph = script === "hiragana" ? cell.hiragana : cell.katakana;
                    const isSelected = cell.id === activeItem.id;
                    const done = masteredKeys.includes(`${script}:${cell.id}`);
                    return (
                      <button
                        key={cell.id}
                        type="button"
                        onClick={() => handleSelectItem(cell)}
                        className={`relative flex h-14 flex-col items-center justify-center rounded-xl border transition ${
                          isSelected
                            ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                            : done
                              ? "border-[#08665B]/35 bg-[#08665B]/8 text-[#192741] hover:border-[#08665B]"
                              : "border-[#192741]/10 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50"
                        }`}
                      >
                        <span className="text-xl font-bold leading-none">{glyph}</span>
                        <span
                          className={`mt-1 text-[10px] font-semibold leading-none ${
                            isSelected ? "text-[#F6C48B]" : "text-[#192741]/60"
                          }`}
                        >
                          {cell.romaji.split(" ")[0]}
                        </span>
                        {done && (
                          <CheckCircle2
                            className={`absolute top-1 right-1 h-3 w-3 ${
                              isSelected ? "text-[#F6C48B]" : "text-[#08665B]"
                            }`}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
