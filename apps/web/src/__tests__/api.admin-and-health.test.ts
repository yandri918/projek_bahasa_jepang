import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { GET as healthGet } from "@/app/api/health/route";
import { GET as adminGet, POST as adminPost } from "@/app/api/admin/content/route";
import { GET as catalogPublishedGet } from "@/app/api/catalog/published/route";

const ORIGINAL_ENV = { ...process.env };

beforeEach(() => {
  process.env = { ...ORIGINAL_ENV };
  delete process.env.NEXT_PUBLIC_SUPABASE_URL;
  delete process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  delete process.env.SUPABASE_SERVICE_ROLE_KEY;
  delete process.env.ADMIN_EMAILS;
  delete process.env.ADMIN_API_SECRET;
  delete process.env.GEMINI_API_KEY;
});

afterEach(() => {
  process.env = { ...ORIGINAL_ENV };
});

describe("GET /api/health", () => {
  it("returns ok and detects NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY = "sb_publishable_test";

    const res = await healthGet();
    expect(res.status).toBe(200);
    const json = (await res.json()) as {
      status: string;
      checks: { supabaseConfigured: boolean; geminiConfigured: boolean };
    };
    expect(json.status).toBe("ok");
    expect(json.checks.supabaseConfigured).toBe(true);
    expect(json.checks.geminiConfigured).toBe(false);
  });
});

describe("/api/admin/content security", () => {
  it("reports unconfigured state on GET when env is empty", async () => {
    const req = new Request("http://localhost/api/admin/content");
    const res = await adminGet(req);
    expect(res.status).toBe(200);
    const json = (await res.json()) as {
      supabaseAdminReady: boolean;
      authConfigured: boolean;
      authorized: boolean;
    };
    expect(json).toEqual({
      supabaseAdminReady: false,
      authConfigured: false,
      authorized: false,
    });
  });

  it("returns draft SQL mode (200, savedToSupabase=false) when service key is absent", async () => {
    const req = new Request("http://localhost/api/admin/content", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "10.1.0.1",
      },
      body: JSON.stringify({ kind: "bunpou", data: { pattern: "〜てもいい" } }),
    });
    const res = await adminPost(req);
    expect(res.status).toBe(200);
    const json = (await res.json()) as { savedToSupabase: boolean };
    expect(json.savedToSupabase).toBe(false);
  });

  it("fails closed with 503 when service key is set but admin auth env is missing", async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "service-role-dummy-key";

    const req = new Request("http://localhost/api/admin/content", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "10.1.0.2",
      },
      body: JSON.stringify({ kind: "bunpou", data: { pattern: "〜てもいい" } }),
    });
    const res = await adminPost(req);
    expect(res.status).toBe(503);
  });

  it("rejects unauthenticated requests with 401 when ADMIN_API_SECRET is configured", async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "service-role-dummy-key";
    process.env.ADMIN_API_SECRET = "super-strong-secret-123456";

    const reqNoHeader = new Request("http://localhost/api/admin/content", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "10.1.0.3",
      },
      body: JSON.stringify({ kind: "bunpou", data: { pattern: "〜てもいい" } }),
    });
    expect((await adminPost(reqNoHeader)).status).toBe(401);

    const reqWrongSecret = new Request("http://localhost/api/admin/content", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "10.1.0.3",
        "x-admin-secret": "wrong-secret-000000000000",
      },
      body: JSON.stringify({ kind: "bunpou", data: { pattern: "〜てもいい" } }),
    });
    expect((await adminPost(reqWrongSecret)).status).toBe(401);
  });

  it("accepts valid X-Admin-Secret and validates payload (422 on invalid bunpou)", async () => {
    process.env.NEXT_PUBLIC_SUPABASE_URL = "https://example.supabase.co";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "service-role-dummy-key";
    process.env.ADMIN_API_SECRET = "super-strong-secret-123456";

    const getRes = await adminGet(
      new Request("http://localhost/api/admin/content", {
        headers: { "x-admin-secret": "super-strong-secret-123456" },
      })
    );
    const getJson = (await getRes.json()) as { authorized: boolean };
    expect(getJson.authorized).toBe(true);

    const badPayloadReq = new Request("http://localhost/api/admin/content", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "10.1.0.4",
        "x-admin-secret": "super-strong-secret-123456",
      },
      body: JSON.stringify({ kind: "bunpou", data: { jlpt_level: 99, pattern: "" } }),
    });
    expect((await adminPost(badPayloadReq)).status).toBe(422);
  });

  it("rejects unauthenticated GET /api/catalog/published with 401", async () => {
    const res = await catalogPublishedGet(
      new Request("http://localhost/api/catalog/published?kind=kotoba&level=5")
    );
    expect(res.status).toBe(401);
  });
});
