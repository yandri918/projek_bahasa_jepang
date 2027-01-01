import { describe, expect, it } from "vitest";
import bunpoLessons from "../data/nihongoChallengeBunpoN4.json";
import yomuLessons from "../data/nihongoChallengeYomuN4.json";

describe("Nihongo Challenge Bunpo & Yomu N4", () => {
  it("memuat 32 bab Bunpo N4 lengkap dengan pola, contoh kalimat, dan latihan", () => {
    expect(bunpoLessons).toHaveLength(32);
    expect(bunpoLessons.map((l) => l.lessonNumber)).toEqual(
      Array.from({ length: 32 }, (_, i) => i + 1)
    );
    for (const lesson of bunpoLessons) {
      expect(lesson.titleJa.trim()).toBeTruthy();
      expect(lesson.titleId.trim()).toBeTruthy();
      expect(lesson.storyJa.trim()).toBeTruthy();
      expect(lesson.storyId.trim()).toBeTruthy();
      expect(lesson.patterns.length).toBeGreaterThan(0);
      for (const p of lesson.patterns) {
        expect(p.pattern.trim()).toBeTruthy();
        expect(p.connection.trim()).toBeTruthy();
        expect(p.meaningId.trim()).toBeTruthy();
        expect(p.explanationId.trim()).toBeTruthy();
        expect(p.examples.length).toBeGreaterThan(0);
      }
      expect(lesson.quiz.length).toBeGreaterThan(0);
      for (const q of lesson.quiz) {
        expect(q.options).toContain(q.correctAnswer);
        expect(q.explanationId.trim()).toBeTruthy();
      }
    }
  });

  it("memuat 15 bab Yomu N4 lengkap dengan teks, strategi, kosakata, dan soal", () => {
    expect(yomuLessons).toHaveLength(15);
    expect(yomuLessons.map((l) => l.lessonNumber)).toEqual(
      Array.from({ length: 15 }, (_, i) => i + 1)
    );
    for (const lesson of yomuLessons) {
      expect(lesson.titleJa.trim()).toBeTruthy();
      expect(lesson.titleId.trim()).toBeTruthy();
      expect(lesson.readingStrategyId.trim()).toBeTruthy();
      expect(lesson.passageJa.trim()).toBeTruthy();
      expect(lesson.passageId.trim()).toBeTruthy();
      expect(lesson.vocabulary.length).toBeGreaterThan(0);
      expect(lesson.questions.length).toBeGreaterThan(0);
      for (const q of lesson.questions) {
        expect(q.options).toContain(q.correctAnswer);
        expect(q.explanationId.trim()).toBeTruthy();
      }
    }
  });
});
