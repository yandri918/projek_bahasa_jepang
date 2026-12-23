import { describe, expect, it } from "vitest";
import { GET, POST } from "@/app/api/user/progress/route";

describe("/api/user/progress Clerk auth boundary", () => {
  it("rejects unauthenticated GET requests with 401", async () => {
    const req = new Request("http://localhost:3000/api/user/progress?key=ai_sensei_jft_cbt_best_v1");
    const res = await GET(req);
    expect(res.status).toBe(401);
  });

  it("rejects unauthenticated POST requests with 401", async () => {
    const req = new Request("http://localhost:3000/api/user/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "ai_sensei_jft_cbt_best_v1", payload: { bestScore: 220 } }),
    });
    const res = await POST(req);
    expect(res.status).toBe(401);
  });
});
