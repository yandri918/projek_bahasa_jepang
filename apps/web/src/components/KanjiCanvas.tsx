"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Eye,
  Play,
  RotateCcw,
  Sparkles,
  Trash2,
  Undo2,
} from "lucide-react";
import { evaluateKanjiStrokes } from "@/lib/strokeEvaluator";
import type {
  KanjiEntry,
  KanjiEvalResult,
  KanjiPracticeMode,
  SenseiStructuredResponse,
  StrokePoint,
} from "@/types/learning";

interface KanjiCanvasProps {
  kanji: KanjiEntry;
  onAttemptComplete?: (kanji: KanjiEntry, result: KanjiEvalResult, mode: KanjiPracticeMode) => void;
}

const VIEWBOX = 109;

export function KanjiCanvas({ kanji, onAttemptComplete }: KanjiCanvasProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [mode, setMode] = useState<KanjiPracticeMode>("tracing");
  const [strokes, setStrokes] = useState<StrokePoint[][]>([]);
  const [activeStroke, setActiveStroke] = useState<StrokePoint[] | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [showHintStroke, setShowHintStroke] = useState(false);
  const [animatingIdx, setAnimatingIdx] = useState<number | null>(null);
  const [evalResult, setEvalResult] = useState<KanjiEvalResult | null>(null);
  const [senseiLoading, setSenseiLoading] = useState(false);
  const [senseiReply, setSenseiReply] = useState<SenseiStructuredResponse | null>(null);

  // Reset canvas whenever selected kanji changes
  useEffect(() => {
    setStrokes([]);
    setActiveStroke(null);
    setEvalResult(null);
    setSenseiReply(null);
    setShowHintStroke(false);
    setAnimatingIdx(null);
  }, [kanji.character]);

  const toViewBoxPoint = useCallback((e: React.PointerEvent<SVGSVGElement>): StrokePoint => {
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
    setEvalResult(null);
    setShowHintStroke(false);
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

  const handleUndo = () => {
    setStrokes((prev) => prev.slice(0, -1));
    setEvalResult(null);
  };

  const handleClear = () => {
    setStrokes([]);
    setActiveStroke(null);
    setEvalResult(null);
  };

  const handlePlayAnimation = () => {
    if (kanji.svg_paths.length === 0) return;
    setAnimatingIdx(0);
    let idx = 0;
    const interval = setInterval(() => {
      idx += 1;
      if (idx >= kanji.svg_paths.length) {
        clearInterval(interval);
        setTimeout(() => setAnimatingIdx(null), 650);
      } else {
        setAnimatingIdx(idx);
      }
    }, 650);
  };

  const handleEvaluateLocal = () => {
    const result = evaluateKanjiStrokes(strokes, kanji.svg_paths);
    setEvalResult(result);
    onAttemptComplete?.(kanji, result, mode);
  };

  const handleAskSensei = async () => {
    setSenseiLoading(true);
    try {
      const currentEval = evalResult ?? (strokes.length > 0 ? evaluateKanjiStrokes(strokes, kanji.svg_paths) : null);
      if (currentEval && !evalResult) {
        setEvalResult(currentEval);
      }
      const res = await fetch("/api/sensei", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Bantu saya memahami dan memperbaiki tulisan kanji ${kanji.character} (N${kanji.jlpt_level}).`,
          contextType: "kanji_help",
          kanjiContext: {
            character: kanji.character,
            jlptLevel: kanji.jlpt_level,
            radical: kanji.radical,
            components: kanji.components,
            meaningsId: kanji.meanings_id,
            mnemonicId: kanji.mnemonic_id,
            similarKanji: kanji.similar_kanji,
            strokeAccuracy: currentEval?.overallAccuracy,
            drawnStrokes: currentEval?.drawnStrokes ?? strokes.length,
            expectedStrokes: kanji.stroke_count,
          },
        }),
      });
      const data = (await res.json()) as SenseiStructuredResponse;
      setSenseiReply(data);
    } catch {
      setSenseiReply({
        feedback_id: `err-${Date.now()}`,
        corrected_ja: kanji.character,
        reason_id: `Tips cepat: ${kanji.mnemonic_id}`,
        source_ids: [`KANJI-N${kanji.jlpt_level}-${kanji.character}`],
        next_exercise_id: null,
        confidence: 0.85,
        mode: "editorial_fallback",
      });
    } finally {
      setSenseiLoading(false);
    }
  };

  const pointsToSvgPath = (pts: StrokePoint[]): string => {
    if (pts.length === 0) return "";
    return pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  };

  const nextStrokeIdx = Math.min(strokes.length, kanji.svg_paths.length - 1);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,380px)_1fr]">
      {/* Left: Interactive Drawing Pad */}
      <div className="flex flex-col items-center rounded-2xl border border-[#192741]/12 bg-white p-5 shadow-sm">
        {/* Mode switcher */}
        <div className="mb-4 flex w-full gap-1.5 rounded-xl bg-[#FAF8F3] p-1 text-xs font-medium">
          {(
            [
              { id: "tracing", label: "Tracing (Jiplak)" },
              { id: "guided", label: "Guided (Grid)" },
              { id: "recall", label: "Recall (Ingatan)" },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                setMode(m.id);
                handleClear();
              }}
              className={`flex-1 rounded-lg px-2.5 py-2 transition ${
                mode === m.id
                  ? "bg-[#08665B] text-white shadow-xs"
                  : "text-[#192741]/70 hover:text-[#192741]"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Drawing SVG Canvas (109x109 KanjiVG coordinate space) */}
        <div className="relative aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl border-2 border-[#192741]/15 bg-[#FAF8F3]">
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
            <line x1="54.5" y1="0" x2="54.5" y2="109" stroke="#192741" strokeOpacity="0.14" strokeDasharray="3 3" strokeWidth="0.6" />
            <line x1="0" y1="54.5" x2="109" y2="54.5" stroke="#192741" strokeOpacity="0.14" strokeDasharray="3 3" strokeWidth="0.6" />

            {/* KanjiVG reference strokes (Tracing mode or Animation or Guided Hint) */}
            {kanji.svg_paths.map((sp, idx) => {
              const isAnimActive = animatingIdx !== null && idx <= animatingIdx;
              const isCurrentAnim = animatingIdx === idx;
              const isHint = mode === "guided" && showHintStroke && idx === nextStrokeIdx;
              const showBase = mode === "tracing" || isAnimActive || isHint;

              if (!showBase) return null;

              return (
                <path
                  key={sp.order}
                  d={sp.d}
                  fill="none"
                  stroke={isCurrentAnim || isHint ? "#E77960" : "#192741"}
                  strokeOpacity={isCurrentAnim || isHint ? 0.85 : isAnimActive ? 0.35 : 0.16}
                  strokeWidth={isCurrentAnim || isHint ? 4.2 : 3.5}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              );
            })}

            {/* User drawn strokes */}
            {strokes.map((st, idx) => (
              <path
                key={idx}
                d={pointsToSvgPath(st)}
                fill="none"
                stroke="#192741"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}

            {/* Active in-progress stroke */}
            {activeStroke && (
              <path
                d={pointsToSvgPath(activeStroke)}
                fill="none"
                stroke="#08665B"
                strokeWidth="4.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>

          {/* Stroke counter pill */}
          <div className="pointer-events-none absolute top-2.5 right-2.5 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#192741] shadow-xs">
            Goresan: {strokes.length} / {kanji.stroke_count}
          </div>
        </div>

        {/* Canvas Controls */}
        <div className="mt-4 flex w-full flex-wrap items-center justify-between gap-2">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={handleUndo}
              disabled={strokes.length === 0}
              className="inline-flex items-center gap-1 rounded-lg border border-[#192741]/15 px-3 py-2 text-xs font-medium text-[#192741] hover:bg-[#FAF8F3] disabled:opacity-40"
              title="Batalkan goresan terakhir"
            >
              <Undo2 className="h-3.5 w-3.5" /> Undo
            </button>
            <button
              type="button"
              onClick={handleClear}
              disabled={strokes.length === 0}
              className="inline-flex items-center gap-1 rounded-lg border border-[#192741]/15 px-3 py-2 text-xs font-medium text-[#192741] hover:bg-[#FAF8F3] disabled:opacity-40"
              title="Bersihkan kanvas"
            >
              <Trash2 className="h-3.5 w-3.5" /> Hapus
            </button>
            <button
              type="button"
              onClick={handlePlayAnimation}
              className="inline-flex items-center gap-1 rounded-lg border border-[#192741]/15 px-3 py-2 text-xs font-medium text-[#192741] hover:bg-[#FAF8F3]"
              title="Putar animasi urutan goresan"
            >
              <Play className="h-3.5 w-3.5 text-[#E77960]" /> Urutan
            </button>
            {mode === "guided" && (
              <button
                type="button"
                onClick={() => setShowHintStroke(true)}
                className="inline-flex items-center gap-1 rounded-lg border border-[#E77960]/40 bg-[#E77960]/10 px-3 py-2 text-xs font-medium text-[#E77960]"
              >
                <Eye className="h-3.5 w-3.5" /> Petunjuk
              </button>
            )}
          </div>
        </div>

        {/* Primary Action Buttons */}
        <div className="mt-3 grid w-full grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={handleEvaluateLocal}
            disabled={strokes.length === 0}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#065249] disabled:opacity-40"
          >
            <CheckCircle2 className="h-4 w-4" /> Cek Goresan
          </button>
          <button
            type="button"
            onClick={handleAskSensei}
            disabled={senseiLoading}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E77960] bg-[#E77960]/10 px-4 py-2.5 text-sm font-semibold text-[#c9563c] transition hover:bg-[#E77960]/20 disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            {senseiLoading ? "Meminta..." : "Tanya Sensei"}
          </button>
        </div>

        {/* Local Evaluation Result */}
        {evalResult && (
          <div
            className={`mt-4 w-full rounded-xl border p-3.5 text-sm ${
              evalResult.isPassed
                ? "border-[#08665B]/30 bg-[#08665B]/8 text-[#08665B]"
                : "border-[#E77960]/40 bg-[#E77960]/10 text-[#9c3e28]"
            }`}
          >
            <div className="flex items-center justify-between font-semibold">
              <span>{evalResult.isPassed ? "Lulus Latihan!" : "Perlu Dirapikan"}</span>
              <span>Akurasi: {evalResult.overallAccuracy}%</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[#192741]">{evalResult.summary_id}</p>
            <p className="mt-1.5 text-[11px] text-[#192741]/60">
              Evaluasi lokal KanjiVG · 0 token AI · Bekerja offline
            </p>
          </div>
        )}
      </div>

      {/* Right: Kanji Details & AI Sensei Companion */}
      <div className="flex flex-col gap-4">
        {/* Kanji Header Card */}
        <div className="rounded-2xl border border-[#192741]/12 bg-white p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#08665B]/12 px-2.5 py-0.5 text-xs font-bold text-[#08665B]">
                  JLPT N{kanji.jlpt_level}
                </span>
                <span className="text-xs text-[#192741]/60">
                  {kanji.stroke_count} goresan · Radikal: {kanji.radical || "-"}
                </span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#192741]">
                {kanji.meanings_id.join(", ")}
              </h2>
              <p className="text-xs text-[#192741]/60">
                EN: {kanji.meanings_en.join(", ")}
              </p>
            </div>
            {mode !== "recall" ? (
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#FAF8F3] text-5xl font-medium text-[#192741]">
                {kanji.character}
              </div>
            ) : (
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-dashed border-[#192741]/25 bg-[#FAF8F3] text-xs font-medium text-[#192741]/50">
                Mode Recall
              </div>
            )}
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-[#FAF8F3] p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#192741]/55">
                Onyomi (音読み)
              </div>
              <div className="mt-1 text-sm font-medium text-[#192741]">
                {kanji.onyomi.length > 0 ? kanji.onyomi.join(" · ") : "—"}
              </div>
            </div>
            <div className="rounded-xl bg-[#FAF8F3] p-3">
              <div className="text-[11px] font-semibold uppercase tracking-wide text-[#192741]/55">
                Kunyomi (訓読み)
              </div>
              <div className="mt-1 text-sm font-medium text-[#192741]">
                {kanji.kunyomi.length > 0 ? kanji.kunyomi.join(" · ") : "—"}
              </div>
            </div>
          </div>

          {/* Mnemonic & Similar Kanji */}
          <div className="mt-4 rounded-xl border border-[#08665B]/15 bg-[#08665B]/5 p-3.5">
            <div className="text-xs font-semibold text-[#08665B]">
              Mnemonik & Komponen ({kanji.components.join(" + ") || kanji.character})
            </div>
            <p className="mt-1 text-sm leading-relaxed text-[#192741]/90">
              {kanji.mnemonic_id}
            </p>
            {kanji.similar_kanji.length > 0 && (
              <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs">
                <span className="text-[#192741]/60">Kanji mirip:</span>
                {kanji.similar_kanji.map((sk) => (
                  <span
                    key={sk}
                    className="rounded-md bg-white px-2 py-0.5 font-semibold text-[#192741] shadow-2xs"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Example Words */}
          {kanji.examples.length > 0 && (
            <div className="mt-4">
              <div className="text-xs font-semibold text-[#192741]/70">Contoh Kosakata</div>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                {kanji.examples.map((ex) => (
                  <div
                    key={ex.word}
                    className="flex items-center justify-between rounded-xl border border-[#192741]/10 px-3 py-2"
                  >
                    <div>
                      <div className="text-sm font-semibold text-[#192741]">{ex.word}</div>
                      <div className="text-xs text-[#192741]/60">{ex.reading}</div>
                    </div>
                    <div className="text-xs font-medium text-[#08665B]">{ex.meaning_id}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* AI Sensei Feedback Card */}
        <div className="rounded-2xl border border-[#E77960]/25 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-[#192741]">
              <Sparkles className="h-4 w-4 text-[#E77960]" />
              Bantuan AI Sensei untuk Kanji {kanji.character}
            </div>
            {senseiReply && (
              <span className="rounded-full bg-[#FAF8F3] px-2.5 py-0.5 text-[11px] font-medium text-[#192741]/70">
                {senseiReply.mode === "gemini" ? "Gemini Live" : "Mode Editorial"}
              </span>
            )}
          </div>

          {senseiReply ? (
            <div className="mt-3 space-y-2 text-sm">
              {senseiReply.corrected_ja && (
                <div className="rounded-xl bg-[#FAF8F3] px-3 py-2 font-semibold text-[#192741]">
                  {senseiReply.corrected_ja}
                </div>
              )}
              <p className="leading-relaxed text-[#192741]/90">{senseiReply.reason_id}</p>
              <div className="flex items-center justify-between pt-1 text-[11px] text-[#192741]/55">
                <span>Rujukan: {senseiReply.source_ids.join(", ")}</span>
                <button
                  type="button"
                  onClick={handleAskSensei}
                  className="inline-flex items-center gap-1 font-medium text-[#08665B] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" /> Minta penjelasan lagi
                </button>
              </div>
            </div>
          ) : (
            <p className="mt-2 text-sm text-[#192741]/70">
              Tulis kanji di kanvas lalu klik <strong>Tanya Sensei</strong> untuk mendapatkan koreksi
              proporsi goresan, pemecahan radikal, dan trik membedakannya dari kanji yang mirip.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
