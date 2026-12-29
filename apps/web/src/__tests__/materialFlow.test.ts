import { expect, it } from "vitest";
import { BELAJAR_UNITS } from "@/data/belajarCurriculum";
import { PEMULA_CHAPTERS } from "@/data/pemulaCurriculum";
import { chapterProgress, defaults, schedule } from "@/lib/studyPath";

it("links beginner cards to all chapters in order and resumes unfinished work",()=>{
  const groups=schedule(defaults).cards.filter(c=>c.chapters);
  expect(groups.flatMap(c=>c.chapters)).toEqual(PEMULA_CHAPTERS.map(c=>c.chapter));
  const first=groups[0].chapters!;
  expect(chapterProgress(first,new Set([1,3])).next).toBe(2);
  expect(chapterProgress(first,new Set(first)).done).toBe(true);
  expect(schedule({...defaults,start:5}).cards.some(c=>c.chapters)).toBe(false);
});

it("checks answer choices and explanations across beginner chapters and JLPT units",()=>{
  for(const chapter of PEMULA_CHAPTERS){
    expect(chapter.quiz.length).toBeGreaterThan(0);
    for(const q of chapter.quiz){
      expect.soft(q.options[q.answerIndex],q.id).toBeTruthy();
      expect.soft(new Set(q.options).size,q.id).toBe(q.options.length);
      expect.soft(q.explanationId.trim(),q.id).toBeTruthy();
    }
  }
  const ids=new Set<string>();
  for(const unit of BELAJAR_UNITS){
    expect(unit.exercises.length).toBeGreaterThan(0);
    for(const q of unit.exercises){
      expect.soft(ids.has(q.id),q.id).toBe(false);
      ids.add(q.id);
      expect.soft(q.options,q.id).toContain(q.correctAnswer);
      expect.soft(new Set(q.options).size,q.id).toBe(q.options.length);
      expect.soft(q.explanationId.trim(),q.id).toBeTruthy();
    }
  }
});
