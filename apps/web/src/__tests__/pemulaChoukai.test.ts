import { expect, it } from "vitest";
import { pemulaChoukai } from "../data/pemulaChoukai";

it("menyediakan lima latihan menyimak pemula dengan kunci dan pembahasan", () => {
  expect(pemulaChoukai.map(q => q.correct)).toEqual(["Indonesia", "07.30", "Teh dingin", "Di dalam tas", "Minggu sore"]);
  for (const q of pemulaChoukai) {
    expect(q.script).toMatch(/[ぁ-ん]/);
    expect(q.choices).toHaveLength(3);
    expect(new Set(q.choices).size).toBe(3);
    expect(q.choices).toContain(q.correct);
    expect(q.meaning.trim()).toBeTruthy();
    expect(q.hint.trim()).toBeTruthy();
  }
});
