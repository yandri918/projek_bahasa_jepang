import { expect, it } from "vitest";
import { canPlay, canVisit, makeExam, remaining, restoreExam, type ExamSnapshot } from "@/lib/jftExamSession";
import { scoreJftCbtExam } from "@/lib/jftCbtScoring";

it("scores both formats on the same internal scale", () => {
  for (const strict of [true,false]) {
    const items = makeExam(strict);
    const keys = Object.fromEntries(items.map(q => [q.id,q.correctAnswer]));
    const result = scoreJftCbtExam(items, keys);
    expect(result.sectionScores.map(s=>s.total)).toEqual(strict ? [13,12,12,13] : [15,15,15,15]);
    expect(result.totalScore).toBe(250);
    expect(scoreJftCbtExam(items,{}).totalScore).toBe(10);
    delete keys[items.at(-1)!.id];
    expect(scoreJftCbtExam(items,keys).totalScore).toBe(strict ? 244 : 245);
  }
});

it("allows only same-section review outside listening in exam mode", () => {
  const items = makeExam(true);
  expect(canVisit(true,items,5,0)).toBe(true);
  expect(canVisit(true,items,13,12)).toBe(false);
  expect(canVisit(true,items,2,37)).toBe(false);
  expect(canVisit(true,items,26,25)).toBe(false);
  expect(canVisit(true,items,26,27)).toBe(false);
  expect(canVisit(true,items,49,37)).toBe(true);
  expect(canVisit(false,items,26,3)).toBe(true);
  expect(canVisit(false,items,0,-1)).toBe(false);
});

it("blocks concurrent play and caps exam listening at two plays", () => {
  expect(canPlay(true,0,true)).toBe(false);
  expect(canPlay(true,1,false)).toBe(true);
  expect(canPlay(true,2,false)).toBe(false);
  expect(canPlay(false,3,false)).toBe(true);
});

it("preserves the deadline, flags, audio counts and order across reloads", () => {
  const items = makeExam(true);
  const ids = items.map(q=>q.id);
  const now = Date.now();
  const data: ExamSnapshot = {strict:true,ids,index:25,deadline:now+40000,
    answers:{[ids[0]]:items[0].options[0]},flagged:{[ids[2]]:true},plays:{[ids[25]]:2}};
  const restored = restoreExam(JSON.stringify(data))!;
  expect(restored).toMatchObject(data);
  expect(restored.questions.map(q=>q.id)).toEqual(ids);
  expect(remaining(restored.deadline,now+15000)).toBe(25);
  expect(remaining(restored.deadline,now+50000)).toBe(0);
  expect(restoreExam(JSON.stringify({...data,index:50}))).toBeNull();
  expect(restoreExam(JSON.stringify({...data,plays:{[ids[25]]:3}}))).toBeNull();
  expect(restoreExam(JSON.stringify({...data,answers:{unknown:"x"}}))).toBeNull();
  expect(restoreExam("invalid")).toBeNull();
});
