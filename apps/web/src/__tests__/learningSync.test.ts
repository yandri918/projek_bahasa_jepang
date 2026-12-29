import { describe, expect, it, vi, afterEach } from "vitest";
import { IM_KEY, mergeLearning, pack, XP_KEY, type Change } from "@/lib/learningMerge";
import { LearningStore } from "@/lib/learningStore";
import { defaults, PATH_KEY, readPath } from "@/lib/studyPath";
import { buildProgressBackup } from "@/lib/progressBackup";

function browser(){
  const values=new Map<string,string>();
  const storage={
    get length(){return values.size;},
    key:(i:number)=>Array.from(values.keys())[i] ?? null,
    getItem:(k:string)=>values.get(k) ?? null,
    setItem:(k:string,v:string)=>values.set(k,v),
    removeItem:(k:string)=>values.delete(k),
  };
  vi.stubGlobal("localStorage",storage);
  return storage;
}
afterEach(()=>vi.unstubAllGlobals());

it("keeps each student's Kanban separate after switching accounts",()=>{
  browser();
  const account=(id:string)=>new LearningStore(id,null,()=>{});
  const plan={...defaults,date:"2026-12-29",states:{kana:2}};
  account("A").setItem(PATH_KEY,JSON.stringify(plan));
  expect(account("B").getItem(PATH_KEY)).toBeNull();
  account("B").setItem(PATH_KEY,JSON.stringify({...plan,goal:"N4",states:{}}));
  expect(readPath(account("A").getItem(PATH_KEY))).toEqual(plan);
  expect(readPath(account("B").getItem(PATH_KEY))?.states).toEqual({});
});

it("combines independent mistakes and preserves newer attempts after offline mastery",()=>{
  const entry=(wrongCount:number,lastWrongAt:string)=>({id:"q",wrongCount,lastWrongAt});
  const before=JSON.stringify([entry(1,"2026-12-20")]);
  const remote=JSON.stringify([entry(2,"2026-12-22")]);
  const merge=(current:string,after:string)=>mergeLearning(current,{
    id:"op",key:"ai_sensei_mistake_notebook_v1",before,after
  });
  const local=JSON.stringify([entry(2,"2026-12-21")]);
  const expected=JSON.stringify([entry(3,"2026-12-22")]);
  expect(merge(remote,local)).toBe(expected);
  expect(merge(local,remote)).toBe(expected);
  expect(merge(remote,"[]")).toBe(remote);
  expect(merge(before,"[]")).toBe("[]");
  expect(merge("[]",before)).toBe("[]");
});

describe("account storage",()=>{
  it("keeps a confirmed change when an older initial read arrives late",async()=>{
    browser();
    let release!:()=>void;
    const waiting=new Promise<void>(resolve=>{release=resolve;});
    let started!:()=>void;
    const reading=new Promise<void>(resolve=>{started=resolve;});
    vi.stubGlobal("fetch",async (_url:string,options:RequestInit)=>{
      if(options.method==="POST") return Response.json({saved:true,items:{[IM_KEY]:"[1,2]"}});
      started();
      await waiting;
      return Response.json({synced:true,owner:"A",items:{[IM_KEY]:{raw:"[1]"},[XP_KEY]:{raw:"10"}}});
    });
    const store=new LearningStore("A",null,()=>{});
    const initial=store.start();
    await reading;
    store.setItem(IM_KEY,"[1,2]");
    await store.flush();
    release();
    await initial;
    store.stop();
    expect(store.getItem(IM_KEY)).toBe("[1,2]");
    expect(store.getItem(XP_KEY)).toBe("10");
  });
  it("backs up restaurant progress and indicates the last server confirmation while offline",async()=>{
    const localStorage=browser();
    vi.stubGlobal("window",{localStorage});
    const key="ai_sensei_ssw_restaurant_done_v1";
    const savedAt="2026-12-27T03:00:00.000Z";
    vi.stubGlobal("fetch",async (_url:string,options:RequestInit)=>{
      if(options.method==="POST") throw Error("offline");
      return Response.json({synced:true,owner:"A",items:{[key]:{raw:"[1]"}},updated:{[key]:savedAt}});
    });
    const a=new LearningStore("A",null,()=>{});
    await a.start();
    expect(a.moduleStatus([key])).toEqual([{key,savedAt,pending:false}]);
    a.setItem(key,"[1,2]");
    await a.flush();
    expect(a.moduleStatus([key])).toEqual([{key,savedAt,pending:true}]);
    expect(buildProgressBackup(a).data[key]).toEqual([1,2]);
    expect(new LearningStore("B",null,()=>{}).moduleStatus([key])).toEqual([]);
    a.stop();
  });
  it("keeps legacy progress and organization caches out of other accounts",async()=>{
    browser().setItem(IM_KEY,"[9]");
    const requests:Change[]=[];
    vi.stubGlobal("fetch",async (_url:string,options:RequestInit)=>{
      if(options.method==="POST") {
        const changes=JSON.parse(String(options.body));
        requests.push(...changes);
        return Response.json({saved:true,items:{[IM_KEY]:"[1]"}});
      }
      return Response.json({synced:true,owner:"B",items:{}});
    });
    const cache="ai_sensei_lpk_records_v1";
    const first=new LearningStore("A","X",()=>{});
    first.setItem(cache,"[]");
    first.setItem(IM_KEY,"[5]");
    first.stop();
    expect(new LearningStore("A","Y",()=>{}).getItem(cache)).toBeNull();
    const next=new LearningStore("B","X",()=>{});
    await next.start();
    expect(next.getItem(IM_KEY)).toBeNull();
    expect(next.getItem(cache)).toBeNull();
    next.setItem(IM_KEY,"[1]");
    await next.flush();
    expect(requests.map(c=>c.after)).toEqual(["[1]"]);
    next.stop();
  });
  it("reuses the same operation ID across a failed save and restart",async()=>{
    browser();
    const ids:string[]=[];
    vi.stubGlobal("fetch",async (_url:string,options:RequestInit)=>{
      if(options.method!=="POST") return Response.json({synced:true,owner:"A",items:{}});
      ids.push(JSON.parse(String(options.body))[0].id);
      if(ids.length===1) throw Error("offline");
      return Response.json({saved:true,items:{[XP_KEY]:"20"}});
    });
    const a=new LearningStore("A",null,()=>{});
    await a.start();
    a.addXp(20);
    expect(await a.flush()).toBe(false);
    a.stop();
    const b=new LearningStore("A",null,()=>{});
    await b.start();
    expect(ids).toHaveLength(2);
    expect(ids[0]).toBe(ids[1]);
    expect(b.getItem(XP_KEY)).toBe("20");
    b.stop();
  });
});

function merge(key:string,server:unknown,base:unknown,next:unknown) {
  return JSON.parse(mergeLearning(JSON.stringify(server),{key,id:"a",before:JSON.stringify(base),after:JSON.stringify(next)})!);
}
it("preserves a concurrent completion when another device unchecks an SSW chapter",()=>{
  expect(merge("ssw-tg2-lessons-v1-livestock",{chapter:4,done:[0,1,2]},{chapter:1,done:[0,1]},{chapter:1,done:[0]})).toEqual({chapter:4,done:[0,2]});
  expect(merge(IM_KEY,[1,2],[1],[1,3])).toEqual([1,2,3]);
  expect(pack(IM_KEY,"[1]")).toEqual({completedChapters:[1]});
});
it("merges best scores and keeps more recent card reviews",()=>{
  expect(merge("ai_sensei_jft_cbt_best_v1",220,120,180)).toBe(220);
  const saved={a:{last_review_at:"2026-12-27"}};
  expect(merge("ai_sensei_fsrs_vocab_v1",saved,{}, {a:{last_review_at:"2026-12-26"},b:{reps:2}}))
    .toEqual({...saved,b:{reps:2}});
});
