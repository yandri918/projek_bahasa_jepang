import type { KanjiEvalResult, StrokeEvalItem, StrokePoint, SvgStrokePath } from "@/types/learning";

const SAMPLE_COUNT = 24;
const VIEWBOX_SIZE = 109;

function dist(a: StrokePoint, b: StrokePoint): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.hypot(dx, dy);
}

function resamplePolyline(points: StrokePoint[], count: number): StrokePoint[] {
  if (points.length === 0) return [];
  if (points.length === 1) {
    return Array.from({ length: count }, () => ({ ...points[0] }));
  }

  let totalLength = 0;
  for (let i = 1; i < points.length; i++) {
    totalLength += dist(points[i - 1], points[i]);
  }
  if (totalLength < 0.001) {
    return Array.from({ length: count }, () => ({ ...points[0] }));
  }

  const step = totalLength / (count - 1);
  const result: StrokePoint[] = [{ ...points[0] }];
  let accumulated = 0;
  let prev = points[0];

  for (let i = 1; i < points.length; i++) {
    const curr = points[i];
    let segLen = dist(prev, curr);
    while (accumulated + segLen >= step && result.length < count) {
      const remain = step - accumulated;
      const ratio = segLen > 0 ? remain / segLen : 0;
      const nextPt = {
        x: prev.x + (curr.x - prev.x) * ratio,
        y: prev.y + (curr.y - prev.y) * ratio,
      };
      result.push(nextPt);
      prev = nextPt;
      segLen = dist(prev, curr);
      accumulated = 0;
    }
    accumulated += segLen;
    prev = curr;
  }

  while (result.length < count) {
    result.push({ ...points[points.length - 1] });
  }

  return result;
}

function sampleSvgPath(d: string, count: number): StrokePoint[] {
  if (typeof document === "undefined") return [];
  const svgNS = "http://www.w3.org/2000/svg";
  const pathEl = document.createElementNS(svgNS, "path");
  pathEl.setAttribute("d", d);
  const len = pathEl.getTotalLength();
  if (!Number.isFinite(len) || len <= 0) return [];

  const pts: StrokePoint[] = [];
  for (let i = 0; i < count; i++) {
    const pt = pathEl.getPointAtLength((len * i) / (count - 1));
    pts.push({ x: pt.x, y: pt.y });
  }
  return pts;
}

function meanDistance(a: StrokePoint[], b: StrokePoint[]): number {
  const n = Math.min(a.length, b.length);
  if (n === 0) return VIEWBOX_SIZE;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += dist(a[i], b[i]);
  }
  return sum / n;
}

/**
 * Evaluates user-drawn strokes (normalized 0..109) against KanjiVG target SVG paths.
 * Runs 100% locally in the browser (0 AI token cost, offline-ready).
 */
export function evaluateKanjiStrokes(
  drawnStrokes: StrokePoint[][],
  targetPaths: SvgStrokePath[]
): KanjiEvalResult {
  const expectedStrokes = targetPaths.length;
  const drawnCount = drawnStrokes.length;

  if (drawnCount === 0) {
    return {
      overallAccuracy: 0,
      expectedStrokes,
      drawnStrokes: 0,
      isPassed: false,
      strokes: [],
      summary_id: "Kanvas masih kosong. Coba tulis goresan pertama terlebih dahulu.",
    };
  }

  const pairCount = Math.min(drawnCount, expectedStrokes);
  const strokeResults: StrokeEvalItem[] = [];

  for (let i = 0; i < pairCount; i++) {
    const userPts = resamplePolyline(drawnStrokes[i], SAMPLE_COUNT);
    const targetPts = sampleSvgPath(targetPaths[i].d, SAMPLE_COUNT);
    const reversedTarget = [...targetPts].reverse();

    const forwardDist = meanDistance(userPts, targetPts);
    const reverseDist = meanDistance(userPts, reversedTarget);
    const directionOk = forwardDist <= reverseDist * 1.15;

    // 0 dist -> 100%, 36 units in 109x109 box -> ~0%
    const rawScore = Math.max(0, Math.min(100, 100 - (forwardDist / 34) * 100));
    const adjustedScore = directionOk ? rawScore : Math.max(0, rawScore * 0.55);

    let note = "Goresan rapi!";
    if (!directionOk) {
      note = "Arah goresan terbalik (perhatikan titik mulai pada animasi).";
    } else if (adjustedScore < 55) {
      note = "Posisi atau panjang goresan masih agak melenceng.";
    } else if (adjustedScore < 75) {
      note = "Cukup baik, rapikan proporsinya sedikit lagi.";
    }

    strokeResults.push({
      strokeOrder: i + 1,
      accuracy: Math.round(adjustedScore),
      directionOk,
      note,
    });
  }

  const avgMatched =
    strokeResults.length > 0
      ? strokeResults.reduce((acc, s) => acc + s.accuracy, 0) / strokeResults.length
      : 0;

  const strokeDiff = Math.abs(expectedStrokes - drawnCount);
  const countPenalty = strokeDiff * 15;
  const overallAccuracy = Math.max(0, Math.round(avgMatched - countPenalty));
  const isPassed = strokeDiff === 0 && overallAccuracy >= 65;

  let summary_id: string;
  if (strokeDiff > 0) {
    summary_id = `Jumlah goresan belum cocok: kamu menulis ${drawnCount} goresan, seharusnya ${expectedStrokes} goresan.`;
  } else if (isPassed) {
    summary_id = `Bagus sekali! Semua ${expectedStrokes} goresan tepat urutan dengan akurasi ${overallAccuracy}%.`;
  } else {
    const weakest = [...strokeResults].sort((a, b) => a.accuracy - b.accuracy)[0];
    summary_id = `Jumlah goresan sudah pas (${expectedStrokes}), namun goresan ke-${weakest.strokeOrder} perlu dirapikan: ${weakest.note}`;
  }

  return {
    overallAccuracy,
    expectedStrokes,
    drawnStrokes: drawnCount,
    isPassed,
    strokes: strokeResults,
    summary_id,
  };
}
