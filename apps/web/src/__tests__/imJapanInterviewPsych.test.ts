import {afterEach,describe,expect,it,vi} from "vitest";
import { POST } from "@/app/api/sensei/route";
import { interviewQuestions, interviewContext } from "@/data/imJapanInterview";
import { practiceSet, roundAt, summarize, newRounds, addDigit } from "@/lib/imJapanPsych";

function request(questionId = "intro1", scenario = "id") {
  return new Request("http://localhost/api/sensei",{method:"POST",
    body:JSON.stringify({contextType:"im_interview",questionId,scenario,prompt:"Saya belajar setiap hari."})});
}
afterEach(()=>{vi.unstubAllEnvs();vi.unstubAllGlobals();});

describe("wawancara IM Japan",()=>{
  it("has fifty distinct bilingual questions with individual tips",()=>{
    for(const key of ["id","idText","ja","tip"] as const) {
      expect(new Set(interviewQuestions.map(q=>q[key])).size).toBe(50);
    }
    expect(interviewQuestions).toHaveLength(50);
    expect(interviewContext("intro1","ja","a".repeat(1201))).toBeNull();
    expect(interviewContext("intro1","id"," ")).toBeNull();
  });
  it("rejects unknown questions or languages and labels offline guidance",async()=>{
    vi.stubEnv("GEMINI_API_KEY","");
    expect((await POST(request("missing"))).status).toBe(422);
    expect((await POST(request("intro1","de"))).status).toBe(422);
    expect(await (await POST(request())).json()).toEqual({mode:"guide",reason_id:interviewQuestions[0].tip});
  });
  it("returns Japanese corrections only for Japanese practice",async()=>{
    vi.stubEnv("GEMINI_API_KEY","test");
    const result = {reason_id:"Perjelas tujuan.",corrected_ja:"毎日勉強します。"};
    vi.stubGlobal("fetch",vi.fn(async()=>Response.json({candidates:[{content:{parts:[{text:JSON.stringify(result)}]}}]})));
    expect(await (await POST(request("intro1","ja"))).json()).toEqual({...result,mode:"gemini"});
    expect((await (await POST(request())).json()).corrected_ja).toBe("");
  });
});

describe("latihan psikotes",()=>{
  it("tracks intervals, single digits, accuracy and spread including empty rounds",()=>{
    expect([0,14999,15000,89999,90000,99999].map(roundAt)).toEqual([0,0,1,5,6,6]);
    expect(addDigit(8,7)).toBe(5);
    expect(addDigit(7,3)).toBe(0);
    const rows = newRounds();
    expect(summarize(rows).accuracy).toBeNull();
    rows[0]={attempted:12,correct:11};
    rows[1]={attempted:8,correct:7};
    expect(summarize(rows)).toEqual({attempted:20,correct:18,accuracy:90,speed:13,spread:12});
  });
  it("generates unambiguous choices for scored activities",()=>{
    for(const type of ["series","visual","focus","work"] as const) {
      const questions = practiceSet(type);
      expect(questions).toHaveLength(type==="work"?8:10);
      for(const q of questions) {
        expect(new Set(q.options).size).toBe(q.options.length);
        expect(q.options).toContain(q.correct);
        if(q.pattern) {
          const [a,b,c,d]=q.pattern;
          expect((b-a+8)%8).toBe((d-c+8)%8);
          expect(Number(q.correct)).toBe((d+b-a+8)%8);
        }
        if(type==="focus") expect(q.prompt).toContain(q.correct);
      }
    }
  });
  it("keeps reflection unscored for every choice",()=>{
    const questions=practiceSet("reflection");
    expect(questions).toHaveLength(6);
    expect(questions.every(q=>q.correct===null && q.options.length===2)).toBe(true);
  });
});

vi.mock("@/lib/aiQuota",()=>({checkAiBudget:async()=>null}));
