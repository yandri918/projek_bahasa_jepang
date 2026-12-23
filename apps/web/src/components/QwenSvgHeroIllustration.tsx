"use client";

import React, { useState } from "react";
import { Volume2 } from "lucide-react";
import { playQwenMdctChime } from "@/lib/qwenSvgBuilder";

/**
 * Qwen-SVG Interactive Hero Illustration (CodeImage + CodeVideo + CodeLanguage + CodeAudio MDCT)
 * Lightweight pure-code vector visual for the public Landing Page (/).
 */
export function QwenSvgHeroIllustration() {
  const [chimePlayed, setChimePlayed] = useState(false);

  const handlePlayChime = () => {
    playQwenMdctChime("chime");
    setChimePlayed(true);
    window.setTimeout(() => setChimePlayed(false), 1800);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-3 shadow-xs">
      <div
        role="button"
        tabIndex={0}
        onClick={handlePlayChime}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handlePlayChime();
          }
        }}
        className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[#E6DFD8]/80 bg-white outline-none focus-visible:ring-2 focus-visible:ring-[#08665B]"
        aria-label="Ilustrasi interaktif AI Sensei — klik untuk membunyikan chime Jepang"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 480 360"
          className="h-auto w-full"
          role="img"
          aria-label="Ilustrasi animasi Gunung Fuji, gerbang Torii, kelopak sakura, dan kartu belajar AI Sensei"
        >
          <defs>
            <linearGradient id="hero-sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FDF8F2" />
              <stop offset="55%" stopColor="#F5ECE0" />
              <stop offset="100%" stopColor="#E6F2EF" />
            </linearGradient>
            <radialGradient id="hero-sun" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#CC785C" stopOpacity="0.92" />
              <stop offset="70%" stopColor="#CC785C" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#CC785C" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="hero-fuji" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#08665B" />
              <stop offset="100%" stopColor="#192741" />
            </linearGradient>
            <linearGradient id="hero-water" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#08665B" stopOpacity="0.18" />
              <stop offset="50%" stopColor="#08665B" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#08665B" stopOpacity="0.16" />
            </linearGradient>
          </defs>

          <style>{`
            .h-sun { animation: hSunPulse 4.5s ease-in-out infinite; transform-origin: 330px 104px; }
            @keyframes hSunPulse {
              0%, 100% { transform: scale(1); opacity: 0.9; }
              50% { transform: scale(1.06); opacity: 1; }
            }
            .h-petal-1 { animation: hPetal1 6.5s linear infinite; }
            .h-petal-2 { animation: hPetal2 7.8s linear infinite; }
            .h-petal-3 { animation: hPetal3 5.8s linear infinite; }
            @keyframes hPetal1 {
              0% { transform: translate(0px, -10px) rotate(0deg); opacity: 0; }
              15% { opacity: 0.95; }
              85% { opacity: 0.9; }
              100% { transform: translate(-110px, 210px) rotate(220deg); opacity: 0; }
            }
            @keyframes hPetal2 {
              0% { transform: translate(0px, -15px) rotate(20deg); opacity: 0; }
              18% { opacity: 0.9; }
              85% { opacity: 0.85; }
              100% { transform: translate(-90px, 220px) rotate(-190deg); opacity: 0; }
            }
            @keyframes hPetal3 {
              0% { transform: translate(0px, -8px) rotate(-15deg); opacity: 0; }
              15% { opacity: 0.85; }
              85% { opacity: 0.85; }
              100% { transform: translate(-130px, 195px) rotate(170deg); opacity: 0; }
            }
            .h-float-a { animation: hFloatA 3.8s ease-in-out infinite; }
            .h-float-b { animation: hFloatB 4.4s ease-in-out infinite; }
            @keyframes hFloatA {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-6px); }
            }
            @keyframes hFloatB {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(6px); }
            }
            .h-cloud { animation: hCloud 14s ease-in-out infinite; }
            @keyframes hCloud {
              0%, 100% { transform: translateX(0px); }
              50% { transform: translateX(18px); }
            }
          `}</style>

          {/* Layer 1: Sky & Sun */}
          <g id="g-sky">
            <rect width="480" height="360" fill="url(#hero-sky)" />
            <circle cx="330" cy="104" r="54" fill="url(#hero-sun)" className="h-sun" />
            <circle cx="330" cy="104" r="36" fill="#CC785C" fillOpacity="0.9" />
            <g className="h-cloud" fill="#FFFFFF" fillOpacity="0.72">
              <rect x="44" y="64" width="92" height="16" rx="8" />
              <rect x="66" y="54" width="48" height="14" rx="7" />
              <rect x="348" y="44" width="84" height="14" rx="7" />
            </g>
          </g>

          {/* Layer 2: Mt. Fuji Silhouette & Snow Cap */}
          <g id="g-fuji">
            <path d="M56 262 L214 118 L264 118 L424 262 Z" fill="url(#hero-fuji)" />
            <path
              d="M214 118 L264 118 L294 146 L274 142 L258 154 L239 140 L220 154 L204 142 L184 146 Z"
              fill="#FAF9F5"
            />
          </g>

          {/* Layer 3: Lake Reflection & Ground */}
          <g id="g-lake">
            <rect x="0" y="262" width="480" height="98" fill="#E9E1D6" />
            <ellipse cx="240" cy="272" rx="190" ry="12" fill="url(#hero-water)" />
          </g>

          {/* Layer 4: Terracotta Torii Gate */}
          <g id="g-torii">
            <path d="M138 192 Q240 178 342 192 L338 202 Q240 190 142 202 Z" fill="#A9583E" />
            <rect x="158" y="210" width="164" height="8" rx="3" fill="#CC785C" />
            <rect x="180" y="198" width="14" height="72" rx="3" fill="#CC785C" />
            <rect x="286" y="198" width="14" height="72" rx="3" fill="#CC785C" />
            <rect x="234" y="196" width="12" height="16" rx="2" fill="#141413" />
            <text x="240" y="208" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FAF9F5">
              先
            </text>
          </g>

          {/* Layer 5: Floating Editorial Learning Cards */}
          <g id="g-card-jft" className="h-float-a">
            <rect x="20" y="110" width="132" height="54" rx="14" fill="#FFFFFF" stroke="#E6DFD8" strokeWidth="1.5" />
            <circle cx="40" cy="137" r="11" fill="#08665B" fillOpacity="0.14" />
            <text x="40" y="141" textAnchor="middle" fontSize="11" fontWeight="800" fill="#08665B">合</text>
            <text x="58" y="132" fontSize="11" fontWeight="800" fill="#141413">JFT-Basic A2</text>
            <text x="58" y="149" fontSize="10" fontWeight="700" fill="#08665B">CBT 250 Poin</text>
          </g>

          <g id="g-card-lpk" className="h-float-b">
            <rect x="328" y="156" width="134" height="54" rx="14" fill="#FFFFFF" stroke="#E6DFD8" strokeWidth="1.5" />
            <circle cx="348" cy="183" r="11" fill="#CC785C" fillOpacity="0.18" />
            <text x="348" y="187" textAnchor="middle" fontSize="11" fontWeight="800" fill="#A9583E">学</text>
            <text x="366" y="178" fontSize="11" fontWeight="800" fill="#141413">Kelas LPK</text>
            <text x="366" y="195" fontSize="10" fontWeight="700" fill="#A9583E">Minna + Sertifikat</text>
          </g>

          {/* Layer 6: Drifting Sakura Petals */}
          <g id="g-sakura" fill="#F4A7B9">
            <ellipse cx="410" cy="40" rx="6" ry="3.5" className="h-petal-1" />
            <ellipse cx="320" cy="24" rx="5.5" ry="3" className="h-petal-2" />
            <ellipse cx="450" cy="88" rx="5" ry="3" className="h-petal-3" />
          </g>

          {/* Layer 7: CodeLanguage Editorial Subtitle Bar */}
          <g id="g-subtitle">
            <rect x="24" y="294" width="432" height="48" rx="14" fill="#141413" fillOpacity="0.9" />
            <text x="240" y="315" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FAF9F5">
              「日本語で、未来をひらく。」
            </text>
            <text x="240" y="332" textAnchor="middle" fontSize="10.5" fill="#E6DFD8">
              JLPT N5–N1 · JFT-Basic SSW · IM Japan · Kelas LPK Resmi
            </text>
          </g>
        </svg>

        <div className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#08665B] shadow-xs backdrop-blur transition group-hover:bg-[#08665B] group-hover:text-white">
          <Volume2 className="h-3 w-3" />
          {chimePlayed ? "♪ Chime Jepang" : "Klik · Chime"}
        </div>
      </div>
    </div>
  );
}
