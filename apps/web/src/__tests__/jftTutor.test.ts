import { afterEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/sensei/route";
import { tutorContext } from "@/lib/jftTutor";
import { JFT_PRACTICE_QUESTIONS } from "@/data/jftBasicData";
import { JFT_IRODORI_TRIAL_EXAM } from "@/data/jftIrodoriTrialExam";

const q = JFT_PRACTICE_QUESTIONS.find(x=>x.id==="jft-daily-ch-5")!;
const wrong = q.options.find(o=>o!==q.correctAnswer)!;
function request(picked: string | null) {
  return new Request("http://localhost/api/sensei", {method:"POST",
    body:JSON.stringify({contextType:"jft_review",questionId:q.id,picked,prompt:"Mengapa?",correctAnswer:"palsu"})});
}
afterEach(()=>{ vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

it("resolves all review items and distinguishes unanswered from incorrect",()=>{
  for (const item of [...JFT_PRACTICE_QUESTIONS,...JFT_IRODORI_TRIAL_EXAM]) {
    expect(tutorContext(item.id,item.correctAnswer)?.result).toBe("benar");
  }
  expect(tutorContext(q.id,wrong)?.result).toBe("salah");
  expect(tutorContext(q.id,null)?.result).toBe("kosong");
  expect(tutorContext("irodori-trial-48",null)?.text).toContain("可燃ごみ");
  expect(tutorContext("jft-pdf-rk-11",null)?.coupons).toHaveLength(15);
});

it("rejects invented options and labels bank feedback without Gemini",async()=>{
  vi.stubEnv("GEMINI_API_KEY","");
  expect((await POST(request("invalid"))).status).toBe(422);
  expect(await (await POST(request(null))).json()).toEqual({mode:"bank",reason_id:q.explanationId});
});

it("grounds Gemini in the transcript, actual selection and server key",async()=>{
  vi.stubEnv("GEMINI_API_KEY","test");
  const send = vi.fn().mockResolvedValue(Response.json({candidates:[{content:{parts:[
    {text:JSON.stringify({reason_id:"Penjelasan contoh"})}
  ]}}]}));
  vi.stubGlobal("fetch",send);
  const res = await POST(request(wrong));
  expect(await res.json()).toEqual({mode:"gemini",reason_id:"Penjelasan contoh"});
  const prompt = JSON.parse(send.mock.calls[0][1].body).contents[0].parts[0].text;
  const data = JSON.parse(prompt.split("\n").at(-1));
  expect(data.soal).toMatchObject({picked:wrong,key:q.correctAnswer,transcript:q.audioScriptJa,result:"salah"});
  expect(data.pertanyaan).toBe("Mengapa?");
});

it("falls back when the provider fails",async()=>{
  vi.stubEnv("GEMINI_API_KEY","test");
  vi.stubGlobal("fetch",vi.fn().mockRejectedValue(new Error("offline")));
  expect((await (await POST(request(wrong))).json()).mode).toBe("bank");
});

vi.mock("@/lib/aiQuota",()=>({checkAiBudget:async()=>null}));
