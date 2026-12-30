"use client";

import React, { useRef, useState } from "react";
import { Download, Music, Sparkles, Volume2 } from "lucide-react";
import {
  playQwenMdctChime,
  QWEN_SVG_SCENES,
  type QwenSvgSceneItem,
} from "@/lib/qwenSvgBuilder";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "ja-JP";
  u.rate = 0.88;
  window.speechSynthesis.speak(u);
}

function SceneArtwork({ scene }: { scene: QwenSvgSceneItem }) {
  if (scene.id === "jft-konbini") {
    return (
      <>
        <defs>
          <linearGradient id="kb-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FAF9F5" />
            <stop offset="100%" stopColor="#EDE6DA" />
          </linearGradient>
          <linearGradient id="kb-counter" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#DCE6E3" />
          </linearGradient>
        </defs>
        <style>{`
          .kb-steam { animation: kbSteam 2.6s ease-in-out infinite; }
          @keyframes kbSteam {
            0% { transform: translateY(6px); opacity: 0; }
            45% { transform: translateY(-6px); opacity: 0.9; }
            100% { transform: translateY(-16px); opacity: 0; }
          }
          .kb-led { animation: kbBlink 1.4s steps(1, end) infinite; }
          @keyframes kbBlink { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0.25; } }
        `}</style>
        <g id="g-bg">
          <rect width="512" height="260" fill="url(#kb-bg)" />
          <rect x="0" y="0" width="512" height="28" fill="#08665B" />
          <rect x="0" y="28" width="512" height="6" fill="#CC785C" />
          <text x="24" y="19" fontSize="12" fontWeight="700" fill="#FFFFFF">24H KONBINI · AI SENSEI MART</text>
        </g>
        <g id="g-microwave">
          <rect x="330" y="56" width="136" height="86" rx="10" fill="#2A3447" />
          <rect x="342" y="68" width="84" height="58" rx="6" fill="#FDE68A" fillOpacity="0.85" />
          <circle cx="445" cy="84" r="6" fill="#10B981" className="kb-led" />
          <rect x="436" y="100" width="18" height="24" rx="4" fill="#94A3B8" />
          <rect x="358" y="98" width="52" height="18" rx="4" fill="#CC785C" />
        </g>
        <g id="g-counter">
          <rect x="0" y="156" width="512" height="104" fill="url(#kb-counter)" stroke="#CBD5D1" />
          <rect x="148" y="128" width="116" height="44" rx="8" fill="#1E293B" />
          <rect x="158" y="135" width="96" height="28" rx="5" fill="#F59E0B" />
          <circle cx="182" cy="149" r="9" fill="#FFFFFF" />
          <rect x="198" y="140" width="46" height="18" rx="4" fill="#10B981" />
          <g className="kb-steam">
            <path d="M184 120 Q178 106 186 94" fill="none" stroke="#CC785C" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M214 120 Q220 106 212 94" fill="none" stroke="#CC785C" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </g>
        <g id="g-sub">
          <rect x="32" y="202" width="448" height="42" rx="12" fill="#141413" fillOpacity="0.88" />
          <text x="256" y="228" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FAF9F5">
            「お弁当、温めますか？ 袋はいりますか？」
          </text>
        </g>
      </>
    );
  }

  if (scene.id === "jft-station") {
    return (
      <>
        <defs>
          <linearGradient id="st-sky" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E6F2F0" />
            <stop offset="100%" stopColor="#FAF9F5" />
          </linearGradient>
        </defs>
        <style>{`
          .st-train { animation: stGlide 4.2s ease-in-out infinite; }
          @keyframes stGlide {
            0% { transform: translateX(-140px); }
            35%, 70% { transform: translateX(0px); }
            100% { transform: translateX(180px); }
          }
          .st-dot { animation: stPulse 1.2s steps(1, end) infinite; }
          @keyframes stPulse { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0.25; } }
        `}</style>
        <g id="g-bg">
          <rect width="512" height="260" fill="url(#st-sky)" />
          <rect x="116" y="18" width="280" height="58" rx="10" fill="#141413" stroke="#08665B" strokeWidth="2.5" />
          <circle cx="136" cy="40" r="5" fill="#10B981" className="st-dot" />
          <text x="150" y="44" fontSize="13" fontWeight="700" fill="#34D399">3番線 · 10:15 発 · 急行 東京行</text>
          <text x="150" y="64" fontSize="11" fill="#FDE68A">Platform 3 · Express · Next Train Arriving</text>
        </g>
        <g id="g-train" className="st-train">
          <rect x="76" y="106" width="360" height="72" rx="14" fill="#FFFFFF" stroke="#192741" strokeWidth="2" />
          <rect x="76" y="144" width="360" height="14" fill="#08665B" />
          <rect x="102" y="118" width="54" height="22" rx="4" fill="#BAE6FD" />
          <rect x="172" y="118" width="54" height="22" rx="4" fill="#BAE6FD" />
          <rect x="242" y="118" width="54" height="22" rx="4" fill="#BAE6FD" />
          <rect x="312" y="118" width="54" height="22" rx="4" fill="#BAE6FD" />
        </g>
        <g id="g-platform">
          <rect x="0" y="178" width="512" height="82" fill="#D6CFC4" />
          <rect x="0" y="184" width="512" height="8" fill="#F59E0B" />
        </g>
        <g id="g-sub">
          <rect x="32" y="204" width="448" height="42" rx="12" fill="#141413" fillOpacity="0.88" />
          <text x="256" y="230" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FAF9F5">
            「次の電車は3番線から10時15分に出ます。」
          </text>
        </g>
      </>
    );
  }

  if (scene.id === "jft-restaurant") {
    return (
      <>
        <defs>
          <linearGradient id="rs-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FAF9F5" />
            <stop offset="100%" stopColor="#EFE6DA" />
          </linearGradient>
          <linearGradient id="rs-tea" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4A8C6F" />
            <stop offset="100%" stopColor="#285943" />
          </linearGradient>
        </defs>
        <style>{`
          .rs-cup { transform-origin: 256px 150px; animation: rsLift 3s ease-in-out infinite; }
          @keyframes rsLift {
            0%, 20% { transform: translateY(0px) rotate(0deg); }
            50%, 70% { transform: translateY(-16px) rotate(-5deg); }
            100% { transform: translateY(0px) rotate(0deg); }
          }
          .rs-steam { animation: rsSteam 3s ease-in-out infinite; }
          @keyframes rsSteam {
            0% { transform: translateY(6px); opacity: 0; }
            45% { transform: translateY(-8px); opacity: 0.9; }
            100% { transform: translateY(-18px); opacity: 0; }
          }
        `}</style>
        <g id="g-bg">
          <rect width="512" height="260" fill="url(#rs-bg)" />
          <rect x="0" y="170" width="512" height="90" fill="#DFCBB5" />
        </g>
        <g id="g-menu">
          <rect x="74" y="88" width="94" height="98" rx="8" fill="#8C4A32" />
          <rect x="84" y="98" width="74" height="78" rx="4" fill="#FAF9F5" />
          <text x="121" y="132" textAnchor="middle" fontSize="14" fontWeight="700" fill="#141413">メニュー</text>
          <text x="121" y="152" textAnchor="middle" fontSize="10" fill="#08665B">定食 · お茶</text>
        </g>
        <g id="g-saucer">
          <ellipse cx="290" cy="182" rx="68" ry="12" fill="#CBD5D1" stroke="#8E9CA8" />
        </g>
        <g id="g-cup" className="rs-cup">
          <path d="M248 124 Q248 176 290 176 Q332 176 332 124 Z" fill="#FFFFFF" stroke="#8E9CA8" strokeWidth="1.5" />
          <ellipse cx="290" cy="124" rx="42" ry="9" fill="#F4F7F6" stroke="#8E9CA8" strokeWidth="1.5" />
          <ellipse cx="290" cy="125" rx="35" ry="6.5" fill="url(#rs-tea)" />
          <g className="rs-steam">
            <path d="M278 110 Q272 96 280 84" fill="none" stroke="#08665B" strokeOpacity="0.6" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M302 108 Q308 94 300 82" fill="none" stroke="#08665B" strokeOpacity="0.6" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        </g>
        <g id="g-sub">
          <rect x="32" y="204" width="448" height="42" rx="12" fill="#141413" fillOpacity="0.88" />
          <text x="256" y="230" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FAF9F5">
            「すみません、メニューをください。お茶がおいしいですね。」
          </text>
        </g>
      </>
    );
  }

  if (scene.id === "im-ojigi") {
    return (
      <>
        <defs>
          <linearGradient id="oj-bg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FAF9F5" />
            <stop offset="100%" stopColor="#EBE5DA" />
          </linearGradient>
        </defs>
        <style>{`
          .oj-torso { transform-origin: 215px 154px; animation: ojBow 3.2s ease-in-out infinite; }
          @keyframes ojBow {
            0%, 15% { transform: rotate(0deg); }
            45%, 70% { transform: rotate(30deg); }
            100% { transform: rotate(0deg); }
          }
        `}</style>
        <g id="g-bg">
          <rect width="512" height="260" fill="url(#oj-bg)" />
          <rect x="0" y="192" width="512" height="68" fill="#D8CFC2" />
          {/* 30 degree guide arc */}
          <path d="M215 154 L215 62" stroke="#08665B" strokeDasharray="4 4" strokeOpacity="0.45" />
          <path d="M215 154 L261 74" stroke="#CC785C" strokeDasharray="4 4" strokeWidth="1.5" />
          <text x="242" y="64" fontSize="13" fontWeight="700" fill="#CC785C">30° 敬礼 (Keirei)</text>
        </g>
        {/* Legs (fixed) */}
        <g id="g-legs">
          <rect x="206" y="152" width="18" height="44" rx="6" fill="#192741" />
        </g>
        {/* Upper Body (animated pivot at waist 215,154) */}
        <g id="g-torso" className="oj-torso">
          <rect x="202" y="96" width="26" height="60" rx="10" fill="#08665B" />
          <circle cx="215" cy="76" r="18" fill="#F6D5B8" stroke="#192741" strokeWidth="1.5" />
          <path d="M202 72 Q215 58 228 72" fill="#192741" />
        </g>
        <g id="g-bubble">
          <rect x="296" y="88" width="184" height="58" rx="14" fill="#FFFFFF" stroke="#08665B" strokeWidth="1.5" />
          <text x="388" y="112" textAnchor="middle" fontSize="13" fontWeight="700" fill="#08665B">おはようございます！</text>
          <text x="388" y="132" textAnchor="middle" fontSize="11" fill="#192741">よろしくお願いします！</text>
        </g>
        <g id="g-sub">
          <rect x="32" y="206" width="448" height="40" rx="12" fill="#141413" fillOpacity="0.88" />
          <text x="256" y="231" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FAF9F5">
            Etika Salam dan Sapaan IM Japan · Punggung Lurus, Tahan 1 Detik (30°)
          </text>
        </g>
      </>
    );
  }

  if (scene.id === "im-safety-k3") {
    return (
      <>
        <style>{`
          .k3-lamp { animation: k3Flash 1s steps(1, end) infinite; }
          @keyframes k3Flash { 0%, 50% { opacity: 1; } 51%, 100% { opacity: 0.25; } }
          .k3-arm { transform-origin: 185px 134px; animation: k3Point 2.6s ease-in-out infinite; }
          @keyframes k3Point {
            0%, 20% { transform: rotate(10deg); }
            45%, 75% { transform: rotate(-14deg); }
            100% { transform: rotate(10deg); }
          }
        `}</style>
        <g id="g-bg">
          <rect width="512" height="260" fill="#FAF9F5" />
          <rect x="24" y="22" width="176" height="44" rx="10" fill="#08665B" />
          <text x="112" y="49" textAnchor="middle" fontSize="16" fontWeight="800" fill="#FFFFFF">＋ 安全第一 ＋</text>
        </g>
        {/* Flashing Safety Beacon */}
        <g id="g-beacon">
          <circle cx="424" cy="64" r="30" fill="#F59E0B" fillOpacity="0.25" className="k3-lamp" />
          <path d="M408 72 Q408 42 424 42 Q440 42 440 72 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          <rect x="402" y="72" width="44" height="12" rx="4" fill="#1E293B" />
        </g>
        {/* Worker with Helmet & Shisa Kanko pointing */}
        <g id="g-worker">
          <rect x="132" y="128" width="54" height="66" rx="12" fill="#1D4ED8" />
          <circle cx="159" cy="100" r="22" fill="#F6D5B8" />
          {/* Yellow Safety Helmet */}
          <path d="M134 96 Q134 68 159 68 Q184 68 184 96 Z" fill="#FACC15" stroke="#A16207" strokeWidth="2" />
          <rect x="130" y="94" width="58" height="6" rx="3" fill="#EAB308" />
          <g className="k3-arm">
            <rect x="180" y="128" width="76" height="14" rx="7" fill="#1D4ED8" />
            <circle cx="260" cy="135" r="8" fill="#F6D5B8" />
          </g>
        </g>
        <g id="g-check">
          <rect x="284" y="110" width="184" height="54" rx="12" fill="#ECFDF5" stroke="#08665B" strokeWidth="1.5" />
          <text x="376" y="133" textAnchor="middle" fontSize="14" fontWeight="800" fill="#08665B">ヘルメットよし！</text>
          <text x="376" y="152" textAnchor="middle" fontSize="11" fill="#192741">指差確認 (Shisa Kanko)</text>
        </g>
        <g id="g-sub">
          <rect x="32" y="204" width="448" height="42" rx="12" fill="#141413" fillOpacity="0.88" />
          <text x="256" y="230" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FAF9F5">
            「ヘルメットよし！ 安全第一、指差確認！」
          </text>
        </g>
      </>
    );
  }

  // Default: im-horenso
  return (
    <>
      <style>{`
        .hr-b1 { animation: hr1 3.6s steps(1, end) infinite; }
        .hr-b2 { animation: hr2 3.6s steps(1, end) infinite; }
        @keyframes hr1 { 0%, 52% { opacity: 1; } 53%, 100% { opacity: 0.25; } }
        @keyframes hr2 { 0%, 52% { opacity: 0.25; } 53%, 100% { opacity: 1; } }
      `}</style>
      <g id="g-bg">
        <rect width="512" height="260" fill="#FAF9F5" />
        <rect x="0" y="182" width="512" height="78" fill="#E6DFD8" />
      </g>
      {/* Kohai (Left) */}
      <g id="g-kohai">
        <circle cx="116" cy="126" r="20" fill="#F6D5B8" />
        <rect x="92" y="148" width="48" height="46" rx="10" fill="#08665B" />
        <text x="116" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">後輩</text>
      </g>
      {/* Senpai / Buchou (Right) */}
      <g id="g-senpai">
        <circle cx="396" cy="126" r="20" fill="#F6D5B8" />
        <rect x="372" y="148" width="48" height="46" rx="10" fill="#192741" />
        <text x="396" y="176" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">部長</text>
      </g>
      {/* Dialogue Bubbles */}
      <g className="hr-b1">
        <rect x="64" y="28" width="220" height="58" rx="12" fill="#FFFFFF" stroke="#08665B" strokeWidth="1.5" />
        <text x="174" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#08665B">部長、少しよろしいでしょうか。</text>
        <text x="174" y="72" textAnchor="middle" fontSize="12" fontWeight="700" fill="#141413">報告があります。</text>
      </g>
      <g className="hr-b2">
        <rect x="266" y="94" width="194" height="44" rx="12" fill="#FFF7ED" stroke="#CC785C" strokeWidth="1.5" />
        <text x="363" y="121" textAnchor="middle" fontSize="12" fontWeight="700" fill="#A9583E">はい、どうしましたか？</text>
      </g>
      <g id="g-sub">
        <rect x="32" y="204" width="448" height="42" rx="12" fill="#141413" fillOpacity="0.88" />
        <text x="256" y="230" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FAF9F5">
          Ho-Ren-So (報告・連絡・相談) · Lapor Cepat Sebelum Terlambat
        </text>
      </g>
    </>
  );
}

interface Props {
  category: "jft" | "im_japan";
}

export function QwenSvgSceneGallery({ category }: Props) {
  const scenes = QWEN_SVG_SCENES.filter((s) => s.category === category);
  const [activeId, setActiveId] = useState<string>(scenes[0]?.id ?? "");
  const svgRef = useRef<SVGSVGElement | null>(null);

  const activeScene = scenes.find((s) => s.id === activeId) ?? scenes[0];
  if (!activeScene) return null;

  const handleDownloadScene = () => {
    const svgEl = svgRef.current;
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const raw = serializer.serializeToString(svgEl);
    const blob = new Blob([raw], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeScene.id}-qwen-scene.svg`;
    a.click();
    URL.revokeObjectURL(url);
    playQwenMdctChime(activeScene.chimePreset);
  };

  return (
    <div className="rounded-3xl border border-[#08665B]/25 bg-[#FAF9F5] p-5 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CC785C]/15 px-3 py-0.5 text-[11px] font-bold text-[#A9583E]">
            <Sparkles className="h-3.5 w-3.5" /> Qwen-SVG · Mini-Scene Situasi Animasi
          </span>
          <h2 className="mt-1.5 text-base font-bold text-[#141413]">
            {category === "jft"
              ? "Ilustrasi Situasi Animasi JFT-Basic A2 (CodeImage + CodeVideo + Audio)"
              : "Ilustrasi Situasi Animasi Kerja & K3 IM Japan (CodeImage + CodeVideo + Audio)"}
          </h2>
          <p className="mt-0.5 text-xs text-[#192741]/70">
            Visualisasi skenario nyata dalam format SVG animasi ringan lengkap dengan subtitle Jepang,
            audio TTS, dan chime MDCT.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {scenes.map((sc, idx) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => setActiveId(sc.id)}
              className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                sc.id === activeScene.id
                  ? "bg-[#08665B] text-white"
                  : "border border-[#E6DFD8] bg-white text-[#141413] hover:border-[#08665B]/45"
              }`}
            >
              {idx + 1}. {sc.titleId.split(":")[0]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 grid items-center gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-[#E6DFD8] bg-white shadow-xs">
          <svg
            ref={svgRef}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 260"
            className="h-auto w-full"
            role="img"
            aria-label={activeScene.titleId}
          >
            <SceneArtwork scene={activeScene} />
          </svg>
        </div>

        <div className="space-y-3 rounded-2xl border border-[#E6DFD8] bg-white p-4">
          <span className="inline-block rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#08665B]">
            {activeScene.badge}
          </span>
          <h3 className="text-sm font-bold text-[#141413]">{activeScene.titleId}</h3>
          <div className="rounded-xl bg-[#FAF9F5] p-3">
            <p className="text-sm font-bold text-[#141413]">{activeScene.dialogueJa}</p>
            <p className="mt-0.5 text-xs text-[#08665B]">{activeScene.readingJa}</p>
            <p className="mt-1 text-xs text-[#192741]/80">{activeScene.meaningId}</p>
          </div>
          <p className="text-xs leading-relaxed text-[#192741]/75">
            <strong>Tips Praktis:</strong> {activeScene.tipId}
          </p>

          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={() => speakJa(activeScene.dialogueJa)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#065249]"
            >
              <Volume2 className="h-3.5 w-3.5" /> Dengar Dialog (ja-JP)
            </button>
            <button
              type="button"
              onClick={() => playQwenMdctChime(activeScene.chimePreset)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#08665B]/30 bg-[#08665B]/8 px-3 py-2 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/15"
            >
              <Music className="h-3.5 w-3.5" /> Chime MDCT
            </button>
            <button
              type="button"
              onClick={handleDownloadScene}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CC785C]/40 bg-white px-3 py-2 text-xs font-bold text-[#A9583E] hover:bg-[#CC785C]/10"
            >
              <Download className="h-3.5 w-3.5" /> Unduh .svg
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
