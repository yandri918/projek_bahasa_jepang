import { describe, expect, it } from "vitest";
import {
  buildStandaloneKakijunSvg,
  extractStrokeStartPoint,
  QWEN_SVG_SCENES,
} from "@/lib/qwenSvgBuilder";

describe("Qwen-SVG Kakijun Builder & Animated Situation Scenes", () => {
  it("extracts start coordinates from KanjiVG SVG path d strings", () => {
    expect(extractStrokeStartPoint("M25.5,14.2 c1,2 3,4 5,6")).toEqual({ x: 25.5, y: 14.2 });
    expect(extractStrokeStartPoint("M 18 42 L 80 42")).toEqual({ x: 18, y: 42 });
    expect(extractStrokeStartPoint("invalid")).toEqual({ x: 54, y: 54 });
  });

  it("generates a valid standalone Qwen-SVG Kakijun document with ink, median, and stroke badges", () => {
    const svg = buildStandaloneKakijunSvg({
      character: "日",
      readingLabel: "ニチ / ひ",
      meaningLabel: "hari, matahari",
      strokes: [
        { order: 1, d: "M31.5,24.5 c0.8,1.1 1.2,2.5 1.2,4.2 v52", type: "vertical" },
        { order: 2, d: "M33.5,26.5 h42 v52", type: "hook" },
        { order: 3, d: "M34,51 h40", type: "horizontal" },
        { order: 4, d: "M34,77 h40", type: "horizontal" },
      ],
    });

    expect(svg).toContain('xmlns="http://www.w3.org/2000/svg"');
    expect(svg).toContain('id="g-ink-guide"');
    expect(svg).toContain('id="g-median-animated"');
    expect(svg).toContain('id="g-stroke-numbers"');
    expect(svg).toContain("median-s4");
    expect(svg).toContain("日 (4 goresan)");
  });

  it("provides 3 JFT-Basic scenes and 3 IM Japan scenes", () => {
    const jftScenes = QWEN_SVG_SCENES.filter((s) => s.category === "jft");
    const imScenes = QWEN_SVG_SCENES.filter((s) => s.category === "im_japan");
    expect(jftScenes).toHaveLength(3);
    expect(imScenes).toHaveLength(3);
    for (const sc of QWEN_SVG_SCENES) {
      expect(sc.dialogueJa.length).toBeGreaterThan(5);
      expect(sc.meaningId.length).toBeGreaterThan(5);
    }
  });
});
