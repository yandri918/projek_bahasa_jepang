"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Sparkles, Volume2 } from "lucide-react";
import { playQwenMdctChime } from "@/lib/qwenSvgBuilder";

type SceneThemeId = "dawn" | "day" | "sunset" | "night";

interface SceneTheme {
  id: SceneThemeId;
  label: string;
  emoji: string;
  skyTop: string;
  skyMid: string;
  skyBottom: string;
  celestialColor: string;
  celestialGlow: string;
  fujiTop: string;
  fujiBottom: string;
  snowColor: string;
  hillBack: string;
  hillFront: string;
  lakeTop: string;
  lakeBottom: string;
  toriiMain: string;
  toriiDark: string;
  sakuraLight: string;
  sakuraDark: string;
  starOpacity: number;
  lanternGlow: number;
}

const SCENE_THEMES: Record<SceneThemeId, SceneTheme> = {
  dawn: {
    id: "dawn",
    label: "Pagi Sakura",
    emoji: "🌸",
    skyTop: "#FFF3EC",
    skyMid: "#FDE2D8",
    skyBottom: "#E6F3F0",
    celestialColor: "#E07A5F",
    celestialGlow: "#F4A261",
    fujiTop: "#1A5E63",
    fujiBottom: "#192741",
    snowColor: "#FFFDF9",
    hillBack: "#2B6E68",
    hillFront: "#164A45",
    lakeTop: "#CBE3DF",
    lakeBottom: "#9BC4BE",
    toriiMain: "#CC5A43",
    toriiDark: "#943624",
    sakuraLight: "#FFD6E0",
    sakuraDark: "#F497B2",
    starOpacity: 0,
    lanternGlow: 0.25,
  },
  day: {
    id: "day",
    label: "Siang Cerah",
    emoji: "☀️",
    skyTop: "#DFF2FA",
    skyMid: "#F1F9FC",
    skyBottom: "#FAF9F5",
    celestialColor: "#F6BD60",
    celestialGlow: "#F9D689",
    fujiTop: "#08665B",
    fujiBottom: "#1D3557",
    snowColor: "#FFFFFF",
    hillBack: "#2D7A6E",
    hillFront: "#1B5249",
    lakeTop: "#B7DFEA",
    lakeBottom: "#7DB9CA",
    toriiMain: "#D15B44",
    toriiDark: "#9C3725",
    sakuraLight: "#FFC8D7",
    sakuraDark: "#F284A3",
    starOpacity: 0,
    lanternGlow: 0,
  },
  sunset: {
    id: "sunset",
    label: "Senja Fuji",
    emoji: "🌇",
    skyTop: "#3D2C4D",
    skyMid: "#CC6B52",
    skyBottom: "#F6C28B",
    celestialColor: "#FF9F68",
    celestialGlow: "#FFD166",
    fujiTop: "#2B2440",
    fujiBottom: "#141424",
    snowColor: "#FFE8D6",
    hillBack: "#3A2842",
    hillFront: "#24192E",
    lakeTop: "#E89A74",
    lakeBottom: "#6B3E5E",
    toriiMain: "#B83B28",
    toriiDark: "#6E1D12",
    sakuraLight: "#FFB7C5",
    sakuraDark: "#E6738E",
    starOpacity: 0.35,
    lanternGlow: 0.9,
  },
  night: {
    id: "night",
    label: "Yozakura",
    emoji: "🌙",
    skyTop: "#0C1426",
    skyMid: "#162447",
    skyBottom: "#1F4068",
    celestialColor: "#FFF5D6",
    celestialGlow: "#F6E3A1",
    fujiTop: "#1B3A5C",
    fujiBottom: "#0B1628",
    snowColor: "#DCE7F5",
    hillBack: "#132944",
    hillFront: "#0B1B30",
    lakeTop: "#1B3A5C",
    lakeBottom: "#0D1E33",
    toriiMain: "#A63829",
    toriiDark: "#5E1B12",
    sakuraLight: "#F7B2C4",
    sakuraDark: "#D66B8B",
    starOpacity: 0.95,
    lanternGlow: 1,
  },
};

const PROVERBS = [
  { ja: "「日本語で、未来をひらく。」", id: "Membuka masa depan melalui bahasa Jepang" },
  { ja: "「継続は力なり。」", id: "Konsistensi adalah kekuatan menuju lulus JLPT & SSW" },
  { ja: "「夢に向かって、一歩ずつ。」", id: "Melangkah pasti satu per satu menuju Jepang" },
] as const;

const SAKURA_PETALS = [
  { x: 480, y: 24, s: 1.05, cls: "s-petal-a", delay: "0s" },
  { x: 390, y: 12, s: 0.85, cls: "s-petal-b", delay: "1.1s" },
  { x: 525, y: 58, s: 1.15, cls: "s-petal-c", delay: "2.3s" },
  { x: 310, y: 18, s: 0.9, cls: "s-petal-a", delay: "3.4s" },
  { x: 440, y: 42, s: 0.75, cls: "s-petal-b", delay: "4.6s" },
  { x: 240, y: 15, s: 1.0, cls: "s-petal-c", delay: "0.7s" },
  { x: 160, y: 28, s: 0.85, cls: "s-petal-a", delay: "2.9s" },
  { x: 540, y: 95, s: 0.95, cls: "s-petal-b", delay: "1.8s" },
  { x: 355, y: 65, s: 0.7, cls: "s-petal-c", delay: "4.1s" },
  { x: 115, y: 48, s: 0.95, cls: "s-petal-b", delay: "3.1s" },
] as const;

const STARS = [
  { cx: 52, cy: 36, r: 1.4, d: "0s" },
  { cx: 112, cy: 52, r: 1.1, d: "0.8s" },
  { cx: 164, cy: 26, r: 1.6, d: "1.5s" },
  { cx: 224, cy: 48, r: 1.2, d: "0.4s" },
  { cx: 292, cy: 22, r: 1.5, d: "1.9s" },
  { cx: 364, cy: 44, r: 1.1, d: "1.1s" },
  { cx: 438, cy: 30, r: 1.7, d: "0.3s" },
  { cx: 504, cy: 54, r: 1.2, d: "1.6s" },
  { cx: 88, cy: 86, r: 1.1, d: "2.1s" },
  { cx: 472, cy: 84, r: 1.4, d: "0.9s" },
] as const;

/**
 * Qwen-SVG Interactive Hero Illustration (CodeImage + CodeVideo + CodeLanguage + CodeAudio MDCT)
 * Multi-theme Mt. Fuji, Chureito Pagoda, Torii Gate, Shinkansen, and interactive Sakura scene.
 */
export function QwenSvgHeroIllustration({
  fullBleed = false,
  children,
}: {
  fullBleed?: boolean;
  children?: React.ReactNode;
}) {
  const [themeId, setThemeId] = useState<SceneThemeId>("dawn");
  const [chimePlayed, setChimePlayed] = useState(false);
  const [burstCount, setBurstCount] = useState(0);
  const [proverbIdx, setProverbIdx] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const theme = SCENE_THEMES[themeId];
  const proverb = PROVERBS[proverbIdx];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setProverbIdx((prev) => (prev + 1) % PROVERBS.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const handleInteract = useCallback(() => {
    playQwenMdctChime("chime");
    setChimePlayed(true);
    setBurstCount((c) => c + 1);
    window.setTimeout(() => setChimePlayed(false), 1800);
  }, []);

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: Number(nx.toFixed(3)), y: Number(ny.toFixed(3)) });
  };

  const resetParallax = () => setParallax({ x: 0, y: 0 });
  const isDarkTheme = themeId === "night" || themeId === "sunset";

  if (fullBleed) {
    return (
      <section
        onClick={handleInteract}
        onMouseMove={handlePointerMove}
        onMouseLeave={resetParallax}
        className="relative w-full cursor-pointer overflow-hidden border-b border-[#E6DFD8] select-none"
        aria-label="Halaman utama interaktif Gunung Fuji dan Sakura — klik latar untuk membunyikan chime Jepang dan taburkan kelopak sakura"
      >
        {/* Full-bleed panoramic SVG backdrop */}
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 560 400"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="fb-sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={theme.skyTop} />
              <stop offset="56%" stopColor={theme.skyMid} />
              <stop offset="100%" stopColor={theme.skyBottom} />
            </linearGradient>
            <radialGradient id="fb-sun-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={theme.celestialGlow} stopOpacity="0.95" />
              <stop offset="55%" stopColor={theme.celestialColor} stopOpacity="0.45" />
              <stop offset="100%" stopColor={theme.celestialColor} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="fb-mountain" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={theme.fujiTop} />
              <stop offset="100%" stopColor={theme.fujiBottom} />
            </linearGradient>
            <linearGradient id="fb-lake" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={theme.lakeTop} />
              <stop offset="100%" stopColor={theme.lakeBottom} />
            </linearGradient>
            <linearGradient id="fb-mist" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={theme.skyBottom} stopOpacity="0" />
              <stop offset="100%" stopColor={theme.skyBottom} stopOpacity="0.72" />
            </linearGradient>
            <radialGradient id="fb-lantern-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFD166" stopOpacity={theme.lanternGlow} />
              <stop offset="100%" stopColor="#FFD166" stopOpacity="0" />
            </radialGradient>
            <path
              id="fb-sakura-petal"
              d="M0,-6 C3.5,-6 6,-2.5 4.5,2 C3,5.2 1,6.5 0,6.5 C-1,6.5 -3,5.2 -4.5,2 C-6,-2.5 -3.5,-6 -1,-5.5 L0,-3.2 L1,-5.5 Z"
            />
          </defs>

          <style>{`
            .fb-sun-pulse { animation: fbSunPulse 5s ease-in-out infinite; transform-origin: 420px 102px; }
            @keyframes fbSunPulse {
              0%, 100% { transform: scale(1); opacity: 0.9; }
              50% { transform: scale(1.08); opacity: 1; }
            }
            .fb-cloud-slow { animation: fbCloudSlow 18s ease-in-out infinite; }
            .fb-cloud-fast { animation: fbCloudFast 13s ease-in-out infinite; }
            @keyframes fbCloudSlow {
              0%, 100% { transform: translateX(0px); }
              50% { transform: translateX(24px); }
            }
            @keyframes fbCloudFast {
              0%, 100% { transform: translateX(0px); }
              50% { transform: translateX(-22px); }
            }
            .fb-train { animation: fbTrainMove 11s linear infinite; }
            @keyframes fbTrainMove {
              0% { transform: translateX(-160px); opacity: 0; }
              8% { opacity: 1; }
              92% { opacity: 1; }
              100% { transform: translateX(680px); opacity: 0; }
            }
            .fb-ripple { animation: fbRipple 4s ease-in-out infinite; transform-origin: center; }
            @keyframes fbRipple {
              0%, 100% { transform: scaleX(1); opacity: 0.35; }
              50% { transform: scaleX(1.06); opacity: 0.65; }
            }
            .fb-twinkle { animation: fbTwinkle 3.2s ease-in-out infinite; }
            @keyframes fbTwinkle {
              0%, 100% { opacity: 0.35; }
              50% { opacity: 1; }
            }
            .fb-petal-a { animation: fbPetalA 7.2s linear infinite; }
            .fb-petal-b { animation: fbPetalB 8.6s linear infinite; }
            .fb-petal-c { animation: fbPetalC 6.4s linear infinite; }
            @keyframes fbPetalA {
              0% { transform: translate(0px, -12px) rotate(0deg); opacity: 0; }
              12% { opacity: 0.95; }
              85% { opacity: 0.9; }
              100% { transform: translate(-150px, 310px) rotate(260deg); opacity: 0; }
            }
            @keyframes fbPetalB {
              0% { transform: translate(0px, -16px) rotate(35deg); opacity: 0; }
              15% { opacity: 0.9; }
              85% { opacity: 0.85; }
              100% { transform: translate(-115px, 320px) rotate(-220deg); opacity: 0; }
            }
            @keyframes fbPetalC {
              0% { transform: translate(0px, -10px) rotate(-20deg); opacity: 0; }
              12% { opacity: 0.9; }
              85% { opacity: 0.85; }
              100% { transform: translate(-185px, 295px) rotate(195deg); opacity: 0; }
            }
            .fb-burst { animation: fbBurst 1.6s ease-out forwards; }
            @keyframes fbBurst {
              0% { transform: translate(0px, 0px) scale(0.7) rotate(0deg); opacity: 1; }
              100% { transform: translate(-90px, 145px) scale(1.2) rotate(210deg); opacity: 0; }
            }
          `}</style>

          <rect width="560" height="400" fill="url(#fb-sky)" />
          {theme.starOpacity > 0 && (
            <g opacity={theme.starOpacity}>
              {STARS.map((st, idx) => (
                <circle
                  key={idx}
                  cx={st.cx}
                  cy={st.cy}
                  r={st.r}
                  fill="#FFF8E7"
                  className="fb-twinkle"
                  style={{ animationDelay: st.d }}
                />
              ))}
            </g>
          )}

          {/* Celestial Sun/Moon */}
          <g transform={`translate(${parallax.x * -6}, ${parallax.y * -4})`}>
            <circle cx="420" cy="102" r="74" fill="url(#fb-sun-glow)" className="fb-sun-pulse" />
            <circle cx="420" cy="102" r="34" fill={theme.celestialColor} />
          </g>

          {/* Clouds */}
          <g className="fb-cloud-slow" fill="#FFFFFF" fillOpacity={themeId === "night" ? 0.14 : 0.68}>
            <rect x="64" y="62" width="118" height="16" rx="8" />
            <rect x="92" y="52" width="62" height="14" rx="7" />
          </g>
          <g className="fb-cloud-fast" fill="#FFFFFF" fillOpacity={themeId === "night" ? 0.12 : 0.58}>
            <rect x="336" y="42" width="100" height="14" rx="7" />
            <rect x="364" y="34" width="50" height="12" rx="6" />
          </g>

          {/* Mt. Fuji shifted slightly right for balanced widescreen composition */}
          <g transform={`translate(${38 + parallax.x * -10}, ${parallax.y * -6})`}>
            <path d="M-80 282 Q100 236 220 268 T620 272 L620 295 L-80 295 Z" fill={theme.hillBack} opacity="0.55" />
            <path d="M36 286 Q166 234 252 114 L314 114 Q400 234 530 286 Z" fill="url(#fb-mountain)" />
            <path
              d="M252 114 L314 114 Q330 137 350 157 L328 148 L311 166 L292 146 L274 165 L256 149 L237 159 L217 156 Q237 136 252 114 Z"
              fill={theme.snowColor}
            />
            <rect x="-80" y="254" width="720" height="34" fill="url(#fb-mist)" />
          </g>

          {/* Shinkansen */}
          <g>
            <rect x="0" y="279" width="560" height="4" fill={theme.hillFront} opacity="0.7" />
            <g className="fb-train">
              <path d="M0 273 L92 273 Q114 273 120 279 L0 279 Z" fill="#FFFFFF" />
              <rect x="0" y="276" width="110" height="1.8" fill="#08665B" />
              <rect x="8" y="274" width="84" height="1.6" fill="#192741" opacity="0.55" />
            </g>
          </g>

          {/* Lake & Reflection */}
          <g>
            <rect x="0" y="283" width="560" height="120" fill="url(#fb-lake)" />
            <path d="M185 283 L292 355 L344 355 L452 283 Z" fill={theme.fujiBottom} opacity="0.22" />
            <g stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" className="fb-ripple">
              <line x1="220" y1="300" x2="412" y2="300" />
              <line x1="250" y1="316" x2="382" y2="316" />
              <line x1="196" y1="334" x2="432" y2="334" />
            </g>
          </g>

          {/* Midground Pagoda & Torii */}
          <g transform={`translate(${42 + parallax.x * -14}, ${6 + parallax.y * -8})`}>
            <path d="M-80 277 Q80 248 185 277 Z" fill={theme.hillFront} />
            <path d="M360 277 Q495 252 640 277 Z" fill={theme.hillFront} />

            {/* Pagoda */}
            <g fill={theme.toriiDark}>
              <rect x="330" y="182" width="2" height="14" />
              <path d="M316 196 L346 196 L340 190 L322 190 Z" />
              <rect x="323" y="196" width="16" height="10" fill={theme.toriiMain} />
              <path d="M312 209 L350 209 L343 203 L319 203 Z" />
              <rect x="322" y="209" width="18" height="11" fill={theme.toriiMain} />
              <path d="M308 223 L354 223 L346 217 L316 217 Z" />
              <rect x="320" y="223" width="22" height="12" fill={theme.toriiMain} />
              <path d="M304 238 L358 238 L349 232 L313 232 Z" />
              <rect x="318" y="238" width="26" height="16" fill={theme.toriiMain} />
              <path d="M300 256 L362 256 L352 250 L310 250 Z" />
              <rect x="316" y="256" width="30" height="20" fill={theme.toriiMain} />
            </g>

            {/* Torii Gate */}
            <g>
              <path d="M366 202 Q434 190 502 202 L498 210 Q434 200 370 210 Z" fill={theme.toriiDark} />
              <path d="M374 209 Q434 199 494 209 L492 214 Q434 205 376 214 Z" fill={theme.toriiMain} />
              <rect x="382" y="223" width="104" height="7" rx="3" fill={theme.toriiMain} />
              <rect x="394" y="211" width="10" height="68" rx="3" fill={theme.toriiMain} />
              <rect x="464" y="211" width="10" height="68" rx="3" fill={theme.toriiMain} />
              <rect x="391" y="271" width="16" height="8" rx="2" fill="#2A2A28" />
              <rect x="461" y="271" width="16" height="8" rx="2" fill="#2A2A28" />
              <rect x="427" y="208" width="14" height="17" rx="2.5" fill="#141413" />
              <text x="434" y="220" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FAF9F5">
                先
              </text>
              <circle cx="408" cy="238" r="15" fill="url(#fb-lantern-aura)" />
              <rect x="405" y="232" width="7" height="11" rx="3.5" fill="#FFE8A3" stroke={theme.toriiDark} strokeWidth="1" />
              <circle cx="460" cy="238" r="15" fill="url(#fb-lantern-aura)" />
              <rect x="457" y="232" width="7" height="11" rx="3.5" fill="#FFE8A3" stroke={theme.toriiDark} strokeWidth="1" />
            </g>
          </g>

          {/* Foreground Sakura Branches */}
          <g transform={`translate(${parallax.x * 10}, ${parallax.y * 6})`}>
            <path d="M568 48 Q492 66 436 98 Q408 115 380 112" fill="none" stroke="#4A3228" strokeWidth="8" strokeLinecap="round" />
            <path d="M488 72 Q462 48 432 38" fill="none" stroke="#4A3228" strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="535" cy="42" r="28" fill={theme.sakuraDark} opacity="0.9" />
            <circle cx="505" cy="59" r="24" fill={theme.sakuraLight} opacity="0.95" />
            <circle cx="470" cy="42" r="20" fill={theme.sakuraLight} opacity="0.92" />
            <circle cx="448" cy="82" r="22" fill={theme.sakuraDark} opacity="0.88" />
            <circle cx="422" cy="106" r="18" fill={theme.sakuraLight} opacity="0.94" />
            <circle cx="392" cy="110" r="13" fill={theme.sakuraDark} opacity="0.88" />

            <path d="M-12 72 Q48 88 94 114" fill="none" stroke="#4A3228" strokeWidth="7" strokeLinecap="round" />
            <circle cx="14" cy="68" r="25" fill={theme.sakuraDark} opacity="0.9" />
            <circle cx="48" cy="86" r="20" fill={theme.sakuraLight} opacity="0.95" />
            <circle cx="84" cy="106" r="15" fill={theme.sakuraLight} opacity="0.92" />
          </g>

          {/* Drifting Sakura Petals */}
          <g>
            {SAKURA_PETALS.map((p, idx) => (
              <g key={idx} transform={`translate(${p.x}, ${p.y}) scale(${p.s})`}>
                <use
                  href="#fb-sakura-petal"
                  fill={idx % 2 === 0 ? theme.sakuraLight : theme.sakuraDark}
                  className={p.cls === "s-petal-a" ? "fb-petal-a" : p.cls === "s-petal-b" ? "fb-petal-b" : "fb-petal-c"}
                  style={{ animationDelay: p.delay }}
                />
              </g>
            ))}
            {burstCount > 0 && (
              <g key={burstCount}>
                {[
                  { x: 260, y: 120, s: 1.2 },
                  { x: 330, y: 100, s: 1.0 },
                  { x: 210, y: 140, s: 1.1 },
                  { x: 380, y: 135, s: 0.95 },
                  { x: 300, y: 165, s: 1.15 },
                ].map((b, i) => (
                  <g key={i} transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}>
                    <use
                      href="#fb-sakura-petal"
                      fill="#FFB7C5"
                      className="fb-burst"
                      style={{ animationDelay: `${i * 0.08}s` }}
                    />
                  </g>
                ))}
              </g>
            )}
          </g>
        </svg>

        {/* Readability Gradient Overlay */}
        <div
          className={`pointer-events-none absolute inset-0 transition-colors duration-500 ${
            isDarkTheme
              ? "bg-gradient-to-r from-[#0C1426]/55 via-[#0C1426]/20 to-transparent"
              : "bg-gradient-to-r from-[#FAF9F5]/45 via-transparent to-transparent"
          }`}
        />

        {/* Foreground Content Container */}
        <div className="relative z-10 mx-auto flex min-h-[540px] max-w-6xl flex-col justify-between gap-8 px-4 py-7 sm:min-h-[620px] sm:px-6 sm:py-10">
          {/* Top Bar: Time-of-Day Switcher & Sound Trigger */}
          <div
            className="flex flex-wrap items-center justify-between gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold backdrop-blur ${
                isDarkTheme
                  ? "border-white/20 bg-white/10 text-white"
                  : "border-[#E6DFD8] bg-white/85 text-[#141413]"
              }`}
            >
              <Volume2 className="h-3.5 w-3.5 text-[#CC785C]" />
              {chimePlayed ? "Sakura & Chime Aktif ♪" : "Klik latar Fuji untuk Chime & Sakura"}
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Pilih suasana waktu Jepang">
              {(Object.values(SCENE_THEMES) as SceneTheme[]).map((t) => {
                const active = t.id === themeId;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setThemeId(t.id)}
                    className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                      active
                        ? "bg-[#08665B] text-white shadow-xs"
                        : isDarkTheme
                          ? "border border-white/20 bg-[#0C1426]/65 text-white/90 backdrop-blur hover:border-[#CC785C]"
                          : "border border-[#E6DFD8] bg-white/85 text-[#192741] backdrop-blur hover:border-[#CC785C]"
                    }`}
                  >
                    {t.emoji} {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center-Left Editorial Hero Content Slot */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="my-auto max-w-2xl rounded-3xl border border-white/70 bg-[#FAF9F5]/88 p-5 shadow-lg backdrop-blur-md sm:p-8"
          >
            {children}
          </div>

          {/* Bottom Bar: Cycling Japanese Proverb Pill */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-2xl bg-[#141413]/85 px-4 py-2 text-xs text-[#FAF9F5] shadow-sm backdrop-blur">
              <span className="font-bold">{proverb.ja}</span>
              <span className="text-[#E6DFD8]/80">· {proverb.id}</span>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#08665B] shadow-xs">
                合 JFT &amp; SSW 6 Bidang
              </span>
              <span className="rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold text-[#A9583E] shadow-xs">
                桜 JLPT N5–N1 · AI Sensei
              </span>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-3xl border border-[#E6DFD8] bg-[#FAF9F5] p-3 shadow-sm">
      {/* Interactive Time-of-Day Switcher Bar */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 px-1">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#192741]/75">
          <Sparkles className="h-3.5 w-3.5 text-[#CC785C]" /> Pemandangan Interaktif Jepang
        </span>
        <div className="flex flex-wrap gap-1" role="group" aria-label="Pilih suasana waktu Jepang">
          {(Object.values(SCENE_THEMES) as SceneTheme[]).map((t) => {
            const active = t.id === themeId;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setThemeId(t.id)}
                className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold transition ${
                  active
                    ? "bg-[#08665B] text-white shadow-xs"
                    : "border border-[#E6DFD8] bg-white text-[#192741]/75 hover:border-[#CC785C]"
                }`}
              >
                {t.emoji} {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive SVG Canvas */}
      <div
        role="button"
        tabIndex={0}
        onClick={handleInteract}
        onMouseMove={handlePointerMove}
        onMouseLeave={resetParallax}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleInteract();
          }
        }}
        className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[#E6DFD8]/80 bg-white outline-none focus-visible:ring-2 focus-visible:ring-[#08665B]"
        aria-label="Ilustrasi interaktif Gunung Fuji dan Sakura — klik untuk membunyikan chime Jepang dan taburkan kelopak sakura"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 560 400"
          className="h-auto w-full select-none"
          role="img"
          aria-label="Pemandangan animasi interaktif Gunung Fuji, Pagoda, Gerbang Torii, Shinkansen, dan kelopak Sakura"
        >
          <defs>
            <linearGradient id="fuji-sky" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={theme.skyTop} />
              <stop offset="56%" stopColor={theme.skyMid} />
              <stop offset="100%" stopColor={theme.skyBottom} />
            </linearGradient>
            <radialGradient id="fuji-sun-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={theme.celestialGlow} stopOpacity="0.95" />
              <stop offset="55%" stopColor={theme.celestialColor} stopOpacity="0.45" />
              <stop offset="100%" stopColor={theme.celestialColor} stopOpacity="0" />
            </radialGradient>
            <linearGradient id="fuji-mountain" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={theme.fujiTop} />
              <stop offset="100%" stopColor={theme.fujiBottom} />
            </linearGradient>
            <linearGradient id="fuji-lake" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={theme.lakeTop} />
              <stop offset="100%" stopColor={theme.lakeBottom} />
            </linearGradient>
            <linearGradient id="fuji-mist" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={theme.skyBottom} stopOpacity="0" />
              <stop offset="100%" stopColor={theme.skyBottom} stopOpacity="0.72" />
            </linearGradient>
            <radialGradient id="lantern-aura" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFD166" stopOpacity={theme.lanternGlow} />
              <stop offset="100%" stopColor="#FFD166" stopOpacity="0" />
            </radialGradient>
            {/* True 5-notch Sakura Petal Symbol */}
            <path
              id="sakura-petal-shape"
              d="M0,-6 C3.5,-6 6,-2.5 4.5,2 C3,5.2 1,6.5 0,6.5 C-1,6.5 -3,5.2 -4.5,2 C-6,-2.5 -3.5,-6 -1,-5.5 L0,-3.2 L1,-5.5 Z"
            />
          </defs>

          <style>{`
            .s-sun-pulse { animation: sSunPulse 5s ease-in-out infinite; transform-origin: 405px 104px; }
            @keyframes sSunPulse {
              0%, 100% { transform: scale(1); opacity: 0.9; }
              50% { transform: scale(1.08); opacity: 1; }
            }
            .s-cloud-slow { animation: sCloudSlow 16s ease-in-out infinite; }
            .s-cloud-fast { animation: sCloudFast 12s ease-in-out infinite; }
            @keyframes sCloudSlow {
              0%, 100% { transform: translateX(0px); }
              50% { transform: translateX(22px); }
            }
            @keyframes sCloudFast {
              0%, 100% { transform: translateX(0px); }
              50% { transform: translateX(-20px); }
            }
            .s-train { animation: sTrainMove 11s linear infinite; }
            @keyframes sTrainMove {
              0% { transform: translateX(-160px); opacity: 0; }
              8% { opacity: 1; }
              92% { opacity: 1; }
              100% { transform: translateX(680px); opacity: 0; }
            }
            .s-ripple { animation: sRipple 4s ease-in-out infinite; transform-origin: center; }
            @keyframes sRipple {
              0%, 100% { transform: scaleX(1); opacity: 0.35; }
              50% { transform: scaleX(1.06); opacity: 0.65; }
            }
            .s-twinkle { animation: sTwinkle 3.2s ease-in-out infinite; }
            @keyframes sTwinkle {
              0%, 100% { opacity: 0.35; }
              50% { opacity: 1; }
            }
            .s-petal-a { animation: sPetalA 7.2s linear infinite; }
            .s-petal-b { animation: sPetalB 8.6s linear infinite; }
            .s-petal-c { animation: sPetalC 6.4s linear infinite; }
            @keyframes sPetalA {
              0% { transform: translate(0px, -12px) rotate(0deg); opacity: 0; }
              12% { opacity: 0.95; }
              85% { opacity: 0.9; }
              100% { transform: translate(-150px, 275px) rotate(260deg); opacity: 0; }
            }
            @keyframes sPetalB {
              0% { transform: translate(0px, -16px) rotate(35deg); opacity: 0; }
              15% { opacity: 0.9; }
              85% { opacity: 0.85; }
              100% { transform: translate(-115px, 290px) rotate(-220deg); opacity: 0; }
            }
            @keyframes sPetalC {
              0% { transform: translate(0px, -10px) rotate(-20deg); opacity: 0; }
              12% { opacity: 0.9; }
              85% { opacity: 0.85; }
              100% { transform: translate(-185px, 260px) rotate(195deg); opacity: 0; }
            }
            .s-burst { animation: sBurst 1.6s ease-out forwards; }
            @keyframes sBurst {
              0% { transform: translate(0px, 0px) scale(0.7) rotate(0deg); opacity: 1; }
              100% { transform: translate(-80px, 130px) scale(1.15) rotate(210deg); opacity: 0; }
            }
            .s-card-a { animation: sCardFloat 4s ease-in-out infinite; }
            .s-card-b { animation: sCardFloat 4.6s ease-in-out infinite 0.6s; }
            @keyframes sCardFloat {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-5px); }
            }
          `}</style>

          {/* Layer 1: Sky, Stars & Sun/Moon */}
          <g id="g-sky">
            <rect width="560" height="400" fill="url(#fuji-sky)" />
            {theme.starOpacity > 0 && (
              <g opacity={theme.starOpacity}>
                {STARS.map((st, idx) => (
                  <circle
                    key={idx}
                    cx={st.cx}
                    cy={st.cy}
                    r={st.r}
                    fill="#FFF8E7"
                    className="s-twinkle"
                    style={{ animationDelay: st.d }}
                  />
                ))}
              </g>
            )}
            <g transform={`translate(${parallax.x * -5}, ${parallax.y * -4})`}>
              <circle cx="405" cy="104" r="70" fill="url(#fuji-sun-glow)" className="s-sun-pulse" />
              <circle cx="405" cy="104" r="34" fill={theme.celestialColor} />
            </g>
            <g className="s-cloud-slow" fill="#FFFFFF" fillOpacity={themeId === "night" ? 0.14 : 0.68}>
              <rect x="48" y="64" width="110" height="16" rx="8" />
              <rect x="74" y="54" width="58" height="14" rx="7" />
            </g>
            <g className="s-cloud-fast" fill="#FFFFFF" fillOpacity={themeId === "night" ? 0.12 : 0.58}>
              <rect x="332" y="42" width="96" height="14" rx="7" />
              <rect x="358" y="34" width="48" height="12" rx="6" />
            </g>
          </g>

          {/* Layer 2: Mt. Fuji & Snow Cap (Subtle Parallax) */}
          <g id="g-fuji" transform={`translate(${parallax.x * -9}, ${parallax.y * -6})`}>
            {/* Distant ridge */}
            <path d="M-20 278 Q100 232 220 264 T580 268 L580 290 L-20 290 Z" fill={theme.hillBack} opacity="0.55" />
            {/* Main Mt. Fuji silhouette with graceful concave slopes */}
            <path
              d="M42 280 Q168 232 250 116 L310 116 Q392 232 518 280 Z"
              fill="url(#fuji-mountain)"
            />
            {/* Snow cap with jagged ridges */}
            <path
              d="M250 116 L310 116 Q326 138 345 157 L324 148 L307 166 L289 146 L271 165 L254 149 L235 159 L216 156 Q235 137 250 116 Z"
              fill={theme.snowColor}
            />
            {/* Mist band at the foot of Mt. Fuji */}
            <rect x="0" y="248" width="560" height="34" fill="url(#fuji-mist)" />
          </g>

          {/* Layer 3: Shinkansen Bullet Train on Distant Viaduct */}
          <g id="g-shinkansen">
            <rect x="0" y="271" width="560" height="4" fill={theme.hillFront} opacity="0.7" />
            <g className="s-train">
              <path d="M0 265 L92 265 Q114 265 120 271 L0 271 Z" fill="#FFFFFF" />
              <rect x="0" y="268" width="110" height="1.8" fill="#08665B" />
              <rect x="8" y="266" width="84" height="1.6" fill="#192741" opacity="0.55" />
            </g>
          </g>

          {/* Layer 4: Lake Kawaguchi & Fuji Reflection */}
          <g id="g-lake">
            <rect x="0" y="275" width="560" height="125" fill="url(#fuji-lake)" />
            {/* Inverted Fuji reflection */}
            <path
              d="M150 275 L255 344 L305 344 L410 275 Z"
              fill={theme.fujiBottom}
              opacity="0.22"
            />
            {/* Animated water ripples */}
            <g stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" className="s-ripple">
              <line x1="185" y1="292" x2="375" y2="292" />
              <line x1="215" y1="306" x2="345" y2="306" />
              <line x1="160" y1="322" x2="395" y2="322" />
            </g>
          </g>

          {/* Layer 5: Midground Pagoda (Left) & Torii Gate (Center-Right) */}
          <g id="g-architecture" transform={`translate(${parallax.x * -14}, ${parallax.y * -8})`}>
            {/* Hills */}
            <path d="M-20 275 Q80 246 185 275 Z" fill={theme.hillFront} />
            <path d="M360 275 Q475 250 580 275 Z" fill={theme.hillFront} />

            {/* 5-Story Pagoda (Chureito-style) */}
            <g id="g-pagoda" fill={theme.toriiDark}>
              <rect x="82" y="182" width="2" height="14" />
              <path d="M68 196 L98 196 L92 190 L74 190 Z" />
              <rect x="75" y="196" width="16" height="10" fill={theme.toriiMain} />
              <path d="M64 209 L102 209 L95 203 L71 203 Z" />
              <rect x="74" y="209" width="18" height="11" fill={theme.toriiMain} />
              <path d="M60 223 L106 223 L98 217 L68 217 Z" />
              <rect x="72" y="223" width="22" height="12" fill={theme.toriiMain} />
              <path d="M56 238 L110 238 L101 232 L65 232 Z" />
              <rect x="70" y="238" width="26" height="16" fill={theme.toriiMain} />
              <path d="M52 256 L114 256 L104 250 L62 250 Z" />
              <rect x="68" y="256" width="30" height="20" fill={theme.toriiMain} />
            </g>

            {/* Vermilion Torii Gate */}
            <g id="g-torii">
              <path d="M192 200 Q280 185 368 200 L363 210 Q280 198 197 210 Z" fill={theme.toriiDark} />
              <path d="M202 208 Q280 196 358 208 L355 214 Q280 203 205 214 Z" fill={theme.toriiMain} />
              <rect x="212" y="224" width="136" height="8" rx="3" fill={theme.toriiMain} />
              <rect x="228" y="210" width="12" height="72" rx="3" fill={theme.toriiMain} />
              <rect x="320" y="210" width="12" height="72" rx="3" fill={theme.toriiMain} />
              {/* Stone bases */}
              <rect x="225" y="274" width="18" height="9" rx="2" fill="#2A2A28" />
              <rect x="317" y="274" width="18" height="9" rx="2" fill="#2A2A28" />
              {/* Tablet */}
              <rect x="272" y="207" width="16" height="19" rx="2.5" fill="#141413" />
              <text x="280" y="220" textAnchor="middle" fontSize="10.5" fontWeight="800" fill="#FAF9F5">
                先
              </text>
              {/* Hanging Chochin Lanterns */}
              <circle cx="246" cy="240" r="16" fill="url(#lantern-aura)" />
              <rect x="242" y="234" width="8" height="12" rx="4" fill="#FFE8A3" stroke={theme.toriiDark} strokeWidth="1" />
              <circle cx="314" cy="240" r="16" fill="url(#lantern-aura)" />
              <rect x="310" y="234" width="8" height="12" rx="4" fill="#FFE8A3" stroke={theme.toriiDark} strokeWidth="1" />
            </g>
          </g>

          {/* Layer 6: Foreground Sakura Tree Branches (Parallax) */}
          <g id="g-sakura-branches" transform={`translate(${parallax.x * 10}, ${parallax.y * 6})`}>
            {/* Right framing sakura branch */}
            <path
              d="M568 55 Q495 72 440 105 Q412 122 385 118"
              fill="none"
              stroke="#4A3228"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <path
              d="M490 78 Q465 55 435 45"
              fill="none"
              stroke="#4A3228"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            {/* Blossom clusters on right */}
            <g>
              <circle cx="535" cy="48" r="28" fill={theme.sakuraDark} opacity="0.9" />
              <circle cx="505" cy="65" r="24" fill={theme.sakuraLight} opacity="0.95" />
              <circle cx="470" cy="48" r="20" fill={theme.sakuraLight} opacity="0.92" />
              <circle cx="448" cy="88" r="22" fill={theme.sakuraDark} opacity="0.88" />
              <circle cx="422" cy="112" r="18" fill={theme.sakuraLight} opacity="0.94" />
              <circle cx="395" cy="116" r="13" fill={theme.sakuraDark} opacity="0.88" />
            </g>

            {/* Left framing sakura branch */}
            <path
              d="M-12 95 Q55 112 106 138"
              fill="none"
              stroke="#4A3228"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <g>
              <circle cx="16" cy="90" r="26" fill={theme.sakuraDark} opacity="0.9" />
              <circle cx="52" cy="108" r="22" fill={theme.sakuraLight} opacity="0.95" />
              <circle cx="88" cy="128" r="17" fill={theme.sakuraLight} opacity="0.92" />
              <circle cx="110" cy="138" r="12" fill={theme.sakuraDark} opacity="0.88" />
            </g>
          </g>

          {/* Layer 7: Drifting 5-Notch Sakura Petals */}
          <g id="g-sakura-petals">
            {SAKURA_PETALS.map((p, idx) => (
              <g
                key={idx}
                transform={`translate(${p.x}, ${p.y}) scale(${p.s})`}
              >
                <use
                  href="#sakura-petal-shape"
                  fill={idx % 2 === 0 ? theme.sakuraLight : theme.sakuraDark}
                  className={p.cls}
                  style={{ animationDelay: p.delay }}
                />
              </g>
            ))}

            {/* Extra burst petals triggered when clicked */}
            {burstCount > 0 && (
              <g key={burstCount}>
                {[
                  { x: 260, y: 120, s: 1.2 },
                  { x: 310, y: 100, s: 1.0 },
                  { x: 210, y: 140, s: 1.1 },
                  { x: 350, y: 135, s: 0.9 },
                  { x: 285, y: 165, s: 1.15 },
                ].map((b, i) => (
                  <g key={i} transform={`translate(${b.x}, ${b.y}) scale(${b.s})`}>
                    <use
                      href="#sakura-petal-shape"
                      fill="#FFB7C5"
                      className="s-burst"
                      style={{ animationDelay: `${i * 0.08}s` }}
                    />
                  </g>
                ))}
              </g>
            )}
          </g>

          {/* Layer 8: Floating Editorial Learning Badges */}
          <g id="g-floating-badges">
            <g className="s-card-a">
              <rect
                x="18"
                y="156"
                width="144"
                height="50"
                rx="14"
                fill="#FFFFFF"
                fillOpacity="0.94"
                stroke="#E6DFD8"
                strokeWidth="1.5"
              />
              <circle cx="38" cy="181" r="11" fill="#08665B" fillOpacity="0.14" />
              <text x="38" y="185" textAnchor="middle" fontSize="11" fontWeight="800" fill="#08665B">
                合
              </text>
              <text x="56" y="176" fontSize="11" fontWeight="800" fill="#141413">
                JFT &amp; SSW 6 Bidang
              </text>
              <text x="56" y="192" fontSize="9.8" fontWeight="700" fill="#08665B">
                1.000+ CBT Bilingual
              </text>
            </g>

            <g className="s-card-b">
              <rect
                x="398"
                y="168"
                width="144"
                height="50"
                rx="14"
                fill="#FFFFFF"
                fillOpacity="0.94"
                stroke="#E6DFD8"
                strokeWidth="1.5"
              />
              <circle cx="418" cy="193" r="11" fill="#CC785C" fillOpacity="0.18" />
              <text x="418" y="197" textAnchor="middle" fontSize="11" fontWeight="800" fill="#A9583E">
                桜
              </text>
              <text x="436" y="188" fontSize="11" fontWeight="800" fill="#141413">
                JLPT N5–N1
              </text>
              <text x="436" y="204" fontSize="9.8" fontWeight="700" fill="#A9583E">
                2.384 Kanji · AI Sensei
              </text>
            </g>
          </g>

          {/* Layer 9: CodeLanguage Dynamic Japanese Proverb Bar */}
          <g id="g-subtitle">
            <rect x="24" y="330" width="512" height="52" rx="15" fill="#141413" fillOpacity="0.88" />
            <text x="280" y="352" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FAF9F5">
              {proverb.ja}
            </text>
            <text x="280" y="370" textAnchor="middle" fontSize="10.5" fill="#E6DFD8">
              {proverb.id}
            </text>
          </g>
        </svg>

        {/* Bottom-right Interactive Audio + Sakura Burst Pill */}
        <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/92 px-3 py-1 text-[11px] font-semibold text-[#141413] shadow-xs backdrop-blur transition group-hover:bg-[#08665B] group-hover:text-white">
          <Volume2 className="h-3.5 w-3.5" />
          {chimePlayed ? "Sakura & Chime Aktif ♪" : "Klik gambar: Chime + Sakura"}
        </div>
      </div>
    </div>
  );
}
