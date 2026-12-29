import { expect, it } from "vitest";
import { JFT_PRACTICE_QUESTIONS } from "@/data/jftBasicData";
import { LPK_QUIZ_PACKS } from "@/data/lpkCurriculumData";

it("keeps the same 15 JFT exam questions, answer keys and order",()=>{
  const expected = JFT_PRACTICE_QUESTIONS.filter(q =>
    q.section!=="choukai" && q.options.length===4 && !q.showCouponTable && q.contextJa
  ).slice(0,15);
  const actual = LPK_QUIZ_PACKS.flatMap(pack=>pack.questions).filter(q=>q.id.startsWith("ua-jft-"));
  expect(actual).toHaveLength(15);
  expect(actual).toEqual(expected.map((q,i)=>({
    id: `ua-jft-${i+1}`, promptJa:q.contextJa, promptId:q.promptJa,
    options:q.options, correctIndex:q.options.indexOf(q.correctAnswer), explanationId:q.explanationId
  })));
});
