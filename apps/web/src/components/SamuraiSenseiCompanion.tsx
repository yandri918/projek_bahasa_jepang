"use client";

import React, { useState } from "react";

const QUOTES = [
  { ja: "継続は力なり！", id: "Ayo latihan hari ini!" },
  { ja: "日々前進しよう！", id: "Sedikit demi sedikit!" },
  { ja: "合格を目指そう！", id: "Fokus target JLPT & SSW!" },
  { ja: "一文字ずつ！", id: "Satu kanji tiap hari!" },
];

interface SamuraiSenseiCompanionProps {
  /** "floating" = bebas di pojok layar tanpa kotak; "pointing" = menunjuk ke arah pop-up aktif */
  mode?: "floating" | "pointing";
  pointingLabel?: string;
}

export function SamuraiSenseiCompanion({
  mode = "floating",
  pointingLabel,
}: SamuraiSenseiCompanionProps) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [showBubble, setShowBubble] = useState(true);

  const handleTap = () => {
    setQuoteIdx((prev) => (prev + 1) % QUOTES.length);
    setShowBubble(true);
  };

  const q = QUOTES[quoteIdx];
  const isPointing = mode === "pointing";

  return (
    <div
      className={`pointer-events-none select-none ${
        isPointing
          ? "fixed bottom-2 left-2 z-[60] hidden items-end gap-1 sm:flex lg:bottom-5 lg:left-5"
          : "fixed right-3 bottom-20 z-30 flex flex-col items-end gap-1 md:bottom-4 md:right-5 print:hidden"
      }`}
    >
      <style>{`
        @keyframes samuraiFreeFloat {
          0%, 100% { transform: translateY(0px) rotate(-1.2deg); }
          50% { transform: translateY(-8px) rotate(1.2deg); }
        }
        @keyframes samuraiPointNudge {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          50% { transform: translate(6px, -2px) scale(1.12); }
        }
        @keyframes samuraiAuraGlow {
          0%, 100% { opacity: 0.45; transform: scale(0.95); }
          50% { opacity: 0.8; transform: scale(1.06); }
        }
        .samurai-free-float {
          animation: samuraiFreeFloat 3.6s ease-in-out infinite;
        }
        .samurai-point-nudge {
          animation: samuraiPointNudge 1.2s ease-in-out infinite;
        }
        .samurai-aura-glow {
          animation: samuraiAuraGlow 3.6s ease-in-out infinite;
        }
      `}</style>

      {/* Organic Callout Pill (no heavy box) */}
      {(isPointing || showBubble) && (
        <div
          className={`pointer-events-auto relative rounded-full px-3.5 py-1.5 text-[11px] shadow-lg backdrop-blur-md ${
            isPointing
              ? "order-2 mb-16 bg-[#FAF9F5]/95 text-[#141413] ring-1 ring-[#CC785C]/40"
              : "bg-[#192741]/85 text-white ring-1 ring-white/20"
          }`}
        >
          {isPointing ? (
            <div className="flex items-center gap-1.5 font-extrabold text-[#08665B]">
              <span className="max-w-[160px] truncate">{pointingLabel}</span>
              <span className="samurai-point-nudge inline-block text-sm leading-none">👉</span>
            </div>
          ) : (
            <button type="button" onClick={handleTap} className="text-left">
              <span className="font-extrabold text-[#F6C48B]">{q.ja}</span>{" "}
              <span className="text-white/90">{q.id}</span>
            </button>
          )}
        </div>
      )}

      {/* True Transparent Cutout Samurai (zero box, zero border) */}
      <button
        type="button"
        onClick={handleTap}
        aria-label="Samurai Sensei"
        className={`samurai-free-float pointer-events-auto relative cursor-pointer transition-transform hover:scale-105 focus:outline-none ${
          isPointing ? "order-1 -scale-x-100" : ""
        }`}
      >
        <div
          aria-hidden="true"
          className="samurai-aura-glow absolute inset-2 -z-10 rounded-full bg-gradient-to-tr from-[#CC785C]/35 via-[#F6C48B]/30 to-[#08665B]/30 blur-xl"
        />
        <img
          src="/images/samurai-sensei-mascot.png"
          alt="Samurai Sensei"
          className={`w-auto object-contain drop-shadow-[0_12px_18px_rgba(25,39,65,0.28)] ${
            isPointing ? "h-32 sm:h-36 lg:h-44" : "h-24 sm:h-28 lg:h-32"
          }`}
        />
      </button>
    </div>
  );
}
