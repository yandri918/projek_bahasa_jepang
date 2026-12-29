import { afterEach, expect, it, vi } from "vitest";
import { checkAiBudget, BETA_AI_LIMIT } from "@/lib/aiQuota";
import { POST } from "@/app/api/sensei/route";

const mocks = vi.hoisted(()=>({query:vi.fn(),auth:vi.fn(),pool:vi.fn()}));
vi.mock("@clerk/nextjs/server",()=>({auth:mocks.auth}));
vi.mock("@/lib/postgres",()=>({getPostgresPool:mocks.pool,ensureClerkProgressSchema:async()=>{}}));
afterEach(()=>{vi.resetAllMocks();vi.unstubAllEnvs();});

it("requires a session and available quota storage even during beta",async()=>{
  vi.stubEnv("NEXT_PUBLIC_PAYWALL_ENABLED","false");
  mocks.auth.mockResolvedValueOnce({}).mockResolvedValue({userId:"student"});
  expect((await checkAiBudget())?.status).toBe(401);
  expect((await checkAiBudget())?.status).toBe(503);
});

it("limits concurrent requests per account with simulated database counters",async()=>{
  vi.stubEnv("NEXT_PUBLIC_PAYWALL_ENABLED","false");
  mocks.pool.mockReturnValue({query:mocks.query});
  mocks.auth.mockResolvedValue({userId:"student"});
  let count=BETA_AI_LIMIT-10;
  mocks.query.mockImplementation(async()=>({rows:[{used_count:++count}]}));
  const results=await Promise.all(Array.from({length:50},()=>checkAiBudget()));
  expect(results.filter(r=>!r)).toHaveLength(10);
  expect(results.filter(r=>r?.status===429)).toHaveLength(40);
  expect(mocks.query).toHaveBeenCalledWith(expect.any(String),["student",expect.any(String),BETA_AI_LIMIT+1]);
});

it("rejects invalid prompts before accounting",async()=>{
  for(const [prompt,status] of [["",422],["a".repeat(8001),413]] as const){
    const res=await POST(new Request("http://localhost/api/sensei",{method:"POST",body:JSON.stringify({prompt})}));
    expect(res.status).toBe(status);
  }
  expect(mocks.auth).not.toHaveBeenCalled();
});
