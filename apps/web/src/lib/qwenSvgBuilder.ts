import type { SvgStrokePath } from "@/types/learning";

export interface StrokeStartCoord {
  order: number;
  x: number;
  y: number;
}

export interface QwenSvgSceneItem {
  id: string;
  category: "jft" | "im_japan";
  badge: string;
  titleId: string;
  dialogueJa: string;
  readingJa: string;
  meaningId: string;
  tipId: string;
  chimePreset: "chime" | "school_bell";
}

export const QWEN_SVG_SCENES: readonly QwenSvgSceneItem[] = [
  // === JFT-BASIC A2 SCENES ===
  {
    id: "jft-konbini",
    category: "jft",
    badge: "JFT-Basic · Belanja & Konbini",
    titleId: "Kasir Konbini: Menghangatkan Bentou",
    dialogueJa: "お弁当、温めますか？ 袋はいりますか？",
    readingJa: "おべんとう、あたためますか？ ふくろは いりますか？",
    meaningId: "Apakah bentou-nya mau dihangatkan? Apakah perlu kantong plastik?",
    tipId: "Jawaban singkat yang alami:「はい、お願いします」(Ya, tolong) atau「いいえ、大丈夫です」(Tidak, tidak apa-apa).",
    chimePreset: "chime",
  },
  {
    id: "jft-station",
    category: "jft",
    badge: "JFT-Basic · Transportasi & Stasiun",
    titleId: "Peron Stasiun & Papan Jadwal Kereta",
    dialogueJa: "次の電車は3番線から10時15分に出ます。",
    readingJa: "つぎの でんしゃは 3ばんせんから 10じ 15ふんに でます。",
    meaningId: "Kereta berikutnya berangkat dari peron 3 pukul 10:15.",
    tipId: "Perhatikan kata kunci JFT: 番線 (bansen = peron), 発 (hatsu = berangkat), 急行 (kyuukou = ekspres).",
    chimePreset: "school_bell",
  },
  {
    id: "jft-restaurant",
    category: "jft",
    badge: "JFT-Basic · Restoran & Pesanan",
    titleId: "Memesan di Restoran & Teh Hijau",
    dialogueJa: "すみません、メニューをください。お茶がおいしいですね。",
    readingJa: "すみません、メニューを ください。おちゃが おいしいですね。",
    meaningId: "Permisi, tolong menunya. Tehnya enak ya.",
    tipId: "Gunakan「〜をください」untuk memesan menu dan「おかわりできますか」untuk menambah minum/nasi.",
    chimePreset: "chime",
  },
  // === IM JAPAN SCENES ===
  {
    id: "im-ojigi",
    category: "im_japan",
    badge: "IM Japan · Aisatsu & Etika Ojigi",
    titleId: "Salam Pagi & Membungkuk Sopan (Ojigi 30°)",
    dialogueJa: "おはようございます！ 本日もよろしくお願いします！",
    readingJa: "おはようございます！ ほんじつも よろしく おねがいします！",
    meaningId: "Selamat pagi! Mohon bimbingan & kerja samanya hari ini!",
    tipId: "Saat Ojigi (Keirei 30°): punggung lurus, tatapan turun, berhenti 1 detik di bawah sebelum tegak kembali.",
    chimePreset: "school_bell",
  },
  {
    id: "im-safety-k3",
    category: "im_japan",
    badge: "IM Japan · Keselamatan Kerja K3",
    titleId: "Cek Helm, Lampu Peringatan & Shisa Kanko",
    dialogueJa: "ヘルメットよし！ 安全第一、指差確認！",
    readingJa: "ヘルメット よし！ あんぜん だいいち、しさ かくにん！",
    meaningId: "Helm oke! Utamakan keselamatan, tunjuk dan pastikan (Shisa Kanko)!",
    tipId: "Di pabrik Jepang, menunjuk objek sambil mengucap「〜よし！」(〜 oke!) wajib untuk mencegah kecelakaan kerja.",
    chimePreset: "school_bell",
  },
  {
    id: "im-horenso",
    category: "im_japan",
    badge: "IM Japan · Budaya Kerja Ho-Ren-So",
    titleId: "Melapor Cepat ke Atasan (Houkoku)",
    dialogueJa: "部長、少しよろしいでしょうか。報告があります。",
    readingJa: "ぶちょう、すこし よろしいでしょうか。ほうこくが あります。",
    meaningId: "Pak Kepala Bagian, apakah boleh minta waktunya sebentar? Ada laporan.",
    tipId: "Awali dengan「今よろしいでしょうか」(Boleh sebentar?) lalu sampaikan kesimpulan/masalah dulu sebelum detail.",
    chimePreset: "chime",
  },
];

/**
 * Extracts the starting (x, y) coordinate from an SVG path `d` string (e.g. "M25.5,14.2 c...").
 */
export function extractStrokeStartPoint(d: string): { x: number; y: number } {
  const match = d.trim().match(/^[Mm]\s*(-?\d+(?:\.\d+)?)[,\s]+(-?\d+(?:\.\d+)?)/);
  if (!match) return { x: 54, y: 54 };
  const x = Number(match[1]);
  const y = Number(match[2]);
  return {
    x: Number.isFinite(x) ? x : 54,
    y: Number.isFinite(y) ? y : 54,
  };
}

/**
 * Builds a self-contained Qwen-SVG (CodeLanguage + CodeVideo) animated calligraphy SVG document
 * with genkouyoushi grid, ink guide layer, staggered median stroke-order animation, and stroke numbers.
 */
export function buildStandaloneKakijunSvg(params: {
  character: string;
  readingLabel?: string;
  meaningLabel?: string;
  strokes: readonly SvgStrokePath[];
  strokeDurationSec?: number;
}): string {
  const { character, readingLabel = "", meaningLabel = "", strokes } = params;
  const dur = Math.max(0.35, Math.min(2.0, params.strokeDurationSec ?? 0.75));
  const totalDur = Math.max(1.2, Number((strokes.length * dur + 1.2).toFixed(2)));

  const escapeXml = (s: string) =>
    s
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const strokeCss = strokes
    .map((_, idx) => {
      const startPct = Number(((idx * dur) / totalDur) * 100).toFixed(2);
      const endPct = Number((((idx + 1) * dur) / totalDur) * 100).toFixed(2);
      return `
    .median-s${idx + 1} {
      stroke-dasharray: 240;
      stroke-dashoffset: 240;
      animation: kf_s${idx + 1} ${totalDur}s ease-in-out infinite;
    }
    @keyframes kf_s${idx + 1} {
      0%, ${startPct}% { stroke-dashoffset: 240; opacity: 0.15; }
      ${endPct}%, 92% { stroke-dashoffset: 0; opacity: 1; }
      100% { stroke-dashoffset: 0; opacity: 0.15; }
    }`;
    })
    .join("");

  const inkPaths = strokes
    .map(
      (s) =>
        `    <path d="${escapeXml(s.d)}" fill="none" stroke="#E2D9CE" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`
    )
    .join("\n");

  const medianPaths = strokes
    .map(
      (s, idx) =>
        `    <path class="median-s${idx + 1}" d="${escapeXml(s.d)}" fill="none" stroke="#08665B" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>`
    )
    .join("\n");

  const numberBadges = strokes
    .map((s, idx) => {
      const pt = extractStrokeStartPoint(s.d);
      const cx = Math.max(8, Math.min(101, pt.x));
      const cy = Math.max(8, Math.min(101, pt.y));
      return `    <g transform="translate(${cx.toFixed(1)}, ${cy.toFixed(1)})">
      <circle r="4.5" fill="#CC785C"/>
      <text y="1.7" text-anchor="middle" font-family="sans-serif" font-size="5" font-weight="700" fill="#FFFFFF">${idx + 1}</text>
    </g>`;
    })
    .join("\n");

  const subtitle = [readingLabel, meaningLabel].filter(Boolean).join(" · ");

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 140" width="240" height="280">
  <defs>
    <linearGradient id="paper-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#FAF9F5"/>
      <stop offset="100%" stop-color="#F2ECE2"/>
    </linearGradient>
  </defs>
  <style><![CDATA[${strokeCss}
  ]]></style>
  <g id="g-paper">
    <rect width="120" height="140" rx="12" fill="url(#paper-bg)" stroke="#E6DFD8" stroke-width="1.5"/>
    <g transform="translate(5.5, 5.5)">
      <rect width="109" height="109" rx="6" fill="#FFFFFF" stroke="#D7CEC2" stroke-width="1"/>
      <line x1="54.5" y1="0" x2="54.5" y2="109" stroke="#E6DFD8" stroke-width="0.9" stroke-dasharray="3 3"/>
      <line x1="0" y1="54.5" x2="109" y2="54.5" stroke="#E6DFD8" stroke-width="0.9" stroke-dasharray="3 3"/>
    </g>
  </g>
  <g id="g-glyph" data-text="${escapeXml(character)}" transform="translate(5.5, 5.5)">
    <g id="g-ink-guide">
${inkPaths}
    </g>
    <g id="g-median-animated">
${medianPaths}
    </g>
    <g id="g-stroke-numbers">
${numberBadges}
    </g>
  </g>
  <g id="g-caption">
    <text x="60" y="128" text-anchor="middle" font-family="sans-serif" font-size="7.5" font-weight="700" fill="#141413">${escapeXml(character)} (${strokes.length} goresan)</text>
    <text x="60" y="136" text-anchor="middle" font-family="sans-serif" font-size="5.5" fill="#5A6475">${escapeXml(subtitle.slice(0, 34))}</text>
  </g>
</svg>`;
}

/**
 * Qwen-SVG CodeAudio (C-DCT / MDCT) lightweight browser synthesizer.
 * Synthesizes a clean Japanese pentatonic chime directly from quantized cosine bins
 * without any external MP3 files.
 */
export function playQwenMdctChime(preset: "chime" | "school_bell" = "chime"): void {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;

  const rate = 16000;
  const N = 512;
  const winLen = N * 2;
  const frames: Array<{ at: number; gainDb: number; bins: Array<[number, number]> }> =
    preset === "school_bell"
      ? [
          { at: 0.032, gainDb: -10, bins: [[42, 8], [63, 4]] },
          { at: 0.064, gainDb: -11, bins: [[42, 7], [63, 3]] },
          { at: 0.256, gainDb: -10, bins: [[33, 8], [50, 4]] },
          { at: 0.288, gainDb: -11, bins: [[33, 7], [50, 3]] },
          { at: 0.48, gainDb: -10, bins: [[37, 8], [56, 4]] },
          { at: 0.512, gainDb: -11, bins: [[37, 7], [56, 3]] },
          { at: 0.704, gainDb: -10, bins: [[25, 9], [50, 4]] },
          { at: 0.736, gainDb: -12, bins: [[25, 7], [50, 3]] },
        ]
      : [
          { at: 0.032, gainDb: -10, bins: [[33, 8], [50, 5]] },
          { at: 0.064, gainDb: -12, bins: [[33, 6], [50, 4]] },
          { at: 0.192, gainDb: -10, bins: [[42, 8], [63, 4]] },
          { at: 0.224, gainDb: -12, bins: [[42, 6], [63, 3]] },
          { at: 0.352, gainDb: -9, bins: [[50, 9], [66, 4]] },
          { at: 0.384, gainDb: -12, bins: [[50, 6], [66, 3]] },
        ];

  const totalSamples = preset === "school_bell" ? 18000 : 11000;
  const out = new Float32Array(totalSamples + N * 2);
  const w = new Float32Array(winLen);
  for (let r = 0; r < winLen; r += 1) {
    w[r] = Math.sin((Math.PI / winLen) * (r + 0.5));
  }

  for (const f of frames) {
    const start = Math.round((f.at * rate) / N) * N;
    const gLin = Math.pow(10, f.gainDb / 20);
    for (let r = 0; r < winLen; r += 1) {
      const idx = start + r;
      if (idx < 0 || idx >= out.length) continue;
      const phaseBase = (Math.PI / N) * (r + 0.5 + N / 2);
      let sum = 0;
      for (const [k, q] of f.bins) {
        const amp = Math.sign(q) * gLin * Math.pow(Math.abs(q) / 9, 2);
        sum += amp * Math.cos(phaseBase * (k + 0.5));
      }
      out[idx] += w[r] * sum;
    }
  }

  const trimmed = out.subarray(N, N + totalSamples);
  let peak = 0;
  for (let i = 0; i < trimmed.length; i += 1) {
    const a = Math.abs(trimmed[i]);
    if (a > peak) peak = a;
  }
  const scale = peak > 0.85 ? 0.85 / peak : 1;

  try {
    const ctx = new AudioCtx();
    const buf = ctx.createBuffer(1, trimmed.length, rate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < trimmed.length; i += 1) ch[i] = trimmed[i] * scale;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    src.start(0);
    src.onended = () => {
      void ctx.close().catch(() => {});
    };
  } catch {
    // ignore autoplay restriction
  }
}
