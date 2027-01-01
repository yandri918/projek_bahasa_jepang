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
          ? "fixed bottom-3 left-3 z-[60] hidden items-end gap-1 sm:flex lg:bottom-6 lg:left-6"
          : "fixed right-3 bottom-20 z-30 flex flex-col items-end gap-1.5 md:bottom-5 md:right-5 print:hidden"
      }`}
    >
      <style>{`
        @keyframes samuraiFreeFloat {
          0%, 100% { transform: translateY(0px) rotate(-1deg); }
          50% { transform: translateY(-7px) rotate(1.2deg); }
        }
        @keyframes samuraiPointNudge {
          0%, 100% { transform: translate(0px, 0px) rotate(-6deg); }
          50% { transform: translate(6px, -3px) rotate(2deg); }
        }
        .samurai-free-float {
          animation: samuraiFreeFloat 3.4s ease-in-out infinite;
        }
        .samurai-point-nudge {
          animation: samuraiPointNudge 1.4s ease-in-out infinite;
        }
      `}</style>

      {/* Speech Bubble */}
      {(isPointing || showBubble) && (
        <div
          className={`pointer-events-auto relative max-w-[200px] rounded-2xl border px-3 py-2 text-[11px] shadow-lg backdrop-blur-md ${
            isPointing
              ? "order-2 mb-12 border-[#CC785C]/40 bg-[#FAF9F5]/95 text-[#141413]"
              : "border-[#E6DFD8] bg-white/95 text-[#141413]"
          }`}
        >
          {isPointing ? (
            <div className="flex items-center gap-1.5 font-extrabold text-[#08665B]">
              <span>Membuka: {pointingLabel}</span>
              <span className="samurai-point-nudge inline-block text-base leading-none">👉</span>
            </div>
          ) : (
            <button type="button" onClick={handleTap} className="text-left">
              <div className="font-extrabold text-[#08665B]">{q.ja}</div>
              <div className="text-[10.5px] text-[#192741]/75">{q.id}</div>
            </button>
          )}
        </div>
      )}

      {/* Free-floating Samurai (no card box, cream background blends seamlessly) */}
      <button
        type="button"
        onClick={handleTap}
        aria-label="Samurai Sensei"
        className={`samurai-free-float pointer-events-auto relative cursor-pointer transition-transform hover:scale-105 focus:outline-none ${
          isPointing ? "order-1 -scale-x-100" : ""
        }`}
      >
        <img
          src="/images/samurai-sensei-mascot.jpg"
          alt="Samurai Sensei"
          className={`h-24 w-24 object-contain mix-blend-multiply drop-shadow-md sm:h-28 sm:w-28 ${
            isPointing ? "lg:h-32 lg:w-32" : ""
          }`}
        />
      </button>
    </div>
  );
}
