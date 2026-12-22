import { describe, expect, it } from "vitest";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

describe("rateLimit", () => {
  it("extracts the first IP from x-forwarded-for", () => {
    const req = new Request("http://localhost/api/test", {
      headers: { "x-forwarded-for": "203.0.113.10, 10.0.0.1" },
    });
    expect(getClientIp(req)).toBe("203.0.113.10");
  });

  it("falls back to x-real-ip and then anonymous", () => {
    const reqReal = new Request("http://localhost/api/test", {
      headers: { "x-real-ip": "198.51.100.5" },
    });
    expect(getClientIp(reqReal)).toBe("198.51.100.5");

    const reqAnon = new Request("http://localhost/api/test");
    expect(getClientIp(reqAnon)).toBe("anonymous");
  });

  it("allows requests up to maxRequests and blocks excess within window", () => {
    const routeKey = `test-route-${Date.now()}`;
    const req = new Request("http://localhost/api/test", {
      headers: { "x-forwarded-for": "192.0.2.1" },
    });

    const r1 = checkRateLimit(routeKey, req, 2, 60_000);
    const r2 = checkRateLimit(routeKey, req, 2, 60_000);
    const r3 = checkRateLimit(routeKey, req, 2, 60_000);

    expect(r1.allowed).toBe(true);
    expect(r1.remaining).toBe(1);
    expect(r2.allowed).toBe(true);
    expect(r2.remaining).toBe(0);
    expect(r3.allowed).toBe(false);
    expect(r3.retryAfterSec).toBeGreaterThanOrEqual(1);
  });
});
