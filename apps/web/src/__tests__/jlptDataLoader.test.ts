import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearJlptDataCache,
  loadKanjiLevel,
  loadVocabLevel,
} from "@/lib/jlptDataLoader";

describe("jlptDataLoader", () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    clearJlptDataCache();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    clearJlptDataCache();
  });

  it("deduplicates concurrent requests and caches subsequent calls", async () => {
    const fetchMock = vi.fn(async () =>
      new Response(JSON.stringify([{ id: 1, word: "猫" }]), { status: 200 })
    );
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const [a, b] = await Promise.all([loadVocabLevel(5), loadVocabLevel(5)]);
    const c = await loadVocabLevel(5);

    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(a).toEqual(b);
    expect(c).toEqual(a);
  });

  it("loads lite kanji dataset first and falls back to full dataset on 404", async () => {
    const fetchMock = vi.fn(async (url: string | URL) => {
      if (String(url).includes("-lite.json")) {
        return new Response("Not Found", { status: 404 });
      }
      return new Response(JSON.stringify([{ id: 1, character: "日", svg_paths: [] }]), {
        status: 200,
      });
    });
    globalThis.fetch = fetchMock as unknown as typeof fetch;

    const list = await loadKanjiLevel(1, { lite: true });
    expect(fetchMock).toHaveBeenCalledTimes(2);
    expect(String(fetchMock.mock.calls[0]?.[0])).toBe("/data/kanji-n1-lite.json");
    expect(String(fetchMock.mock.calls[1]?.[0])).toBe("/data/kanji-n1.json");
    expect(list).toHaveLength(1);
  });
});
