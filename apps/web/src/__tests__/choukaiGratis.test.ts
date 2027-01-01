import { existsSync } from "node:fs";
import { expect, it } from "vitest";
import { getRoutePaywallRule } from "@/lib/entitlements";
import packs from "@/data/choukaiGratis.json";

it("membuka ketiga paket Choukai tanpa langganan", () => {
  expect(getRoutePaywallRule("/pemula/choukai")).toBeNull();
  expect(packs.map(p => [p.n, p.items.length])).toEqual([[2, 26], [4, 25], [5, 18]]);
});

it("memetakan rekaman bersama dan gambar dari formulir", () => {
  const items = packs.flatMap(p => p.items);
  expect(new Set(items.map(q => q.audio)).size).toBe(66);
  expect(items.filter(q => q.missing)).toHaveLength(9);
  expect(items.filter(q => q.img)).toHaveLength(10);
  for (const pack of packs) {
    expect(pack.form).toMatch(/^https:\/\/docs\.google\.com\/forms\/d\/e\/[\w-]+\/viewform$/);
    for (const q of pack.items) {
      expect(q.audio).toMatch(/^[\w-]+$/);
      expect(q.prompt.trim()).toBeTruthy();
      expect(new Set(q.choices).size).toBe(q.choices.length);
      if (q.img) expect(existsSync("public" + q.img)).toBe(true);
    }
  }
});
