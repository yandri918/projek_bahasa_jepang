import { expect, it } from "vitest";
import lessons from "../data/minnaPractice.json";
import packs from "../data/minnaExams.json";

it("memuat semua bagian ujian tertulis beserta contoh jawaban", () => {
  expect(packs.map(p => p.sections.length)).toEqual([8, 9, 11, 10, 10, 11, 10, 10, 13, 9, 11, 8, 8, 10, 10, 10, 11, 11, 9, 7, 9, 7, 9, 8, 7]);
  expect(packs.map(p => p.sections.flatMap(s => s.rows).length)).toEqual([44, 51, 60, 56, 51, 108, 58, 60, 72, 65, 58, 52, 38, 61, 59, 56, 62, 70, 70, 46, 51, 47, 58, 41, 35]);
  for (const [i, pack] of packs.entries()) {
    expect(pack.title).toBe(`Ujian Bab ${2*i+1}–${2*i+2}`);
    for (const section of pack.sections) {
      expect(section.hint.trim()).toBeTruthy();
      expect(section.rows.length).toBeGreaterThan(0);
    }
  }
  for (const row of packs.flatMap(p => p.sections.flatMap(s => s.rows))) {
    expect(row).toHaveLength(2);
    expect(row.every(value => value.trim())).toBe(true);
  }
});

it("mengikuti halaman awal setiap bab pada kedua PDF latihan Minna", () => {
  expect(lessons.map(q => q.chapter)).toEqual(Array.from({ length: 50 }, (_, i) => i + 1));
  expect(lessons.map(q => q.page)).toEqual([
    4,4,6,8,10,12,14,16,22,24,26,28,30,32,34,36,38,44,46,48,50,52,54,56,58,
    3,5,7,9,11,13,15,17,23,25,27,29,31,33,35,37,39,45,47,49,51,53,55,57,59,
  ]);
});

it("menyediakan contoh, petunjuk, tiga pilihan berbeda dan satu kunci per bab", () => {
  for (const q of lessons) {
    expect(q.prompt.split("（　）")).toHaveLength(2);
    expect(q.options).toHaveLength(3);
    expect(new Set(q.options).size).toBe(3);
    expect(q.options).toContain(q.correct);
    for (const value of [q.topic, q.example, q.meaning, q.translation, q.why, ...q.options]) {
      expect(value.trim()).toBeTruthy();
    }
  }
});
