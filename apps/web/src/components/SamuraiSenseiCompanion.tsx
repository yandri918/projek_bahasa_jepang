"use client";

import React, { useState } from "react";
import { Sparkles } from "lucide-react";

const QUOTES = [
  { ja: "継続は力なり！", id: "Konsistensi adalah kekuatan. Ayo latihan hari ini!" },
  { ja: "日々前進しよう！", id: "Terus maju sedikit demi sedikit setiap hari!" },
  { ja: "合格を目指そう！", id: "Fokus pada target JLPT, JFT-Basic & SSW-mu!" },
  { ja: "一文字ずつ丁寧に！", id: "Satu kanji demi satu kanji, pasti hafal!" },
];

interface SamuraiSenseiCompanionProps {
  variant?: "landing" | "dashboard";
}

export function SamuraiSenseiCompanion({ variant = "dashboard" }: SamuraiSenseiCompanionProps) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [popping, setPopping] = useState(false);

  const handleTap = () => {
    setQuoteIdx((prev) => (prev + 1) % QUOTES.length);
    setPopping(true);
    setTimeout(() => setPopping(false), 380);
  };

  const q = QUOTES[quoteIdx];
  const isDashboard = variant === "dashboard";

  return (
    <div
      className={`relative flex items-center gap-3.5 rounded-2xl border p-3 transition ${
        isDashboard
          ? "border-white/20 bg-white/10 text-white backdrop-blur-md"
          : "border-[#E6DFD8] bg-white/90 text-[#141413] shadow-sm backdrop-blur-sm"
      }`}
    >
      <style>{`
        @keyframes samuraiIdleFloat {
          0%, 100% { transform: translateY(0px) rotate(-0.8deg) scale(1); }
          50% { transform: translateY(-5px) rotate(0.8deg) scale(1.02); }
        }
        @keyframes samuraiAuraPulse {
          0%, 100% { opacity: 0.45; transform: scale(0.96); }
          50% { opacity: 0.85; transform: scale(1.06); }
        }
        .samurai-idle-float {
          animation: samuraiIdleFloat 3.6s ease-in-out infinite;
        }
        .samurai-aura-pulse {
          animation: samuraiAuraPulse 3.6s ease-in-out infinite;
        }
      `}</style>

      <button
        type="button"
        onClick={handleTap}
        aria-label="Klik maskot Samurai Sensei untuk motivasi belajar"
        className={`relative shrink-0 cursor-pointer focus:outline-none ${
          popping ? "scale-95" : "hover:scale-105"
        } transition-transform`}
      >
        <div
          aria-hidden="true"
          className="samurai-aura-pulse absolute -inset-1 rounded-2xl bg-gradient-to-tr from-[#CC785C]/45 via-[#F6C48B]/45 to-[#08665B]/40 blur-sm"
        />
        <div className="samurai-idle-float relative h-20 w-20 overflow-hidden rounded-2xl border-2 border-[#CC785C]/60 bg-[#FAF9F5] shadow-md sm:h-24 sm:w-24">
          <img
            src="/images/samurai-sensei-mascot.jpg"
            alt="Maskot Samurai Sensei"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </button>

      <div className="min-w-0 flex-1 space-y-1">
        <div
          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase ${
            isDashboard
              ? "bg-[#F6C48B]/20 text-[#F6C48B]"
              : "bg-[#CC785C]/12 text-[#A9583E]"
          }`}
        >
          <Sparkles className="h-2.5 w-2.5" /> Samurai Sensei
        </div>
        <div className="text-xs font-extrabold sm:text-sm">{q.ja}</div>
        <p
          className={`text-[11px] leading-snug ${
            isDashboard ? "text-white/85" : "text-[#192741]/75"
          }`}
        >
          {q.id}
        </p>
        <button
          type="button"
          onClick={handleTap}
          className={`text-[10px] font-bold underline-offset-2 hover:underline ${
            isDashboard ? "text-[#F6C48B]" : "text-[#08665B]"
          }`}
        >
          Ketuk Samurai untuk pesan baru →
        </button>
      </div>
    </div>
  );
}
