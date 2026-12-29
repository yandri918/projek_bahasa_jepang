import { afterEach, expect, it, vi } from "vitest";
import { featuredLesson, validateQuiz } from "@/lib/newsLesson";
import { GET } from "@/app/api/nhk-news/route";
import { POST } from "@/app/api/nhk-reader/route";

afterEach(()=>{vi.unstubAllGlobals();vi.unstubAllEnvs();});
const first = featuredLesson.quiz[0];
it("keeps the curated Japanese quiz and rejects invalid or duplicated options",()=>{
  expect(validateQuiz(featuredLesson.quiz)).toHaveLength(3);
  expect(validateQuiz([first,first])).toHaveLength(1);
  for (const bad of [{answer:3},{answer:"0"},{options:["春","冬"," 冬"]},{options:["春","冬","panas"]},{explanation:null}]) {
    expect(validateQuiz([{...first,...bad}])).toEqual([]);
  }
});
const feed = () => GET(new Request("https://example.org/?category=fnn&refresh=1")).then(r=>r.json());
it("does not invent dated news during RSS outages",async()=>{
  vi.stubGlobal("fetch",vi.fn().mockRejectedValue(new Error("offline")));
  expect(await feed()).toMatchObject({source:"fallback",items:[]});
});
it("retains article identities across source reordering",async()=>{
  const item=(id:string)=>"<item><title>"+id+"</title><link>https://www.fnn.jp/"+id+"</link></item>";
  vi.stubGlobal("fetch",vi.fn().mockResolvedValueOnce(new Response(item("甲")+item("乙")))
    .mockResolvedValueOnce(new Response(item("乙")+item("甲"))));
  const a=await feed(), b=await feed();
  expect(a.items[0].id).toBe(b.items[1].id);
  expect(a.items[0].id).not.toBe(b.items[0].id);
});
const read=(description:string)=>POST(new Request("https://example.org/",{method:"POST",
  body:JSON.stringify({id:"demo",title:featuredLesson.title,description})})).then(r=>r.json());
it("reuses identical lessons only and recovers from AI failure",async()=>{
  vi.stubEnv("GEMINI_API_KEY","mock");
  const text=JSON.stringify({easy_ja_plain:"冬",easy_ja_furigana:"冬(ふゆ)",translation_id:"musim dingin",quiz:[first]});
  const mock=vi.fn().mockResolvedValueOnce(Response.json({candidates:[{content:{parts:[{text}]}}]})).mockRejectedValue(new Error("offline"));
  vi.stubGlobal("fetch",mock);
  expect((await read("本文")).quiz).toEqual([first]);
  expect((await read("本文")).mode).toBe("gemini");
  expect((await read("更新")).mode).toBe("fallback");
  expect(mock).toHaveBeenCalledTimes(2);
});

if (process.env.NEWS_LIVE_TEST==="1") {
  it("checks live RSS and generates a lesson using only public material",async()=>{
    const rss=await feed();
    console.log("FNN",rss.source,rss.items.length);
    const item=rss.items.find((x:{description:string})=>x.description.length>50);
    expect(item).toBeDefined();
    const lesson=await (await POST(new Request("https://example.org/",{method:"POST",
      body:JSON.stringify({title:item.title,description:item.description})}))).json();
    console.log("Reader",lesson.mode,lesson.quiz.length,lesson.quiz[0]?.question);
    expect(lesson.mode).toBe("gemini");
    expect(lesson.quiz.length).toBeGreaterThan(0);
    expect(rss.source).toBe("live_rss");
  },50000);
}

vi.mock("@/lib/aiQuota",()=>({checkAiBudget:async()=>null}));
