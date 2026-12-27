import { describe, expect, it } from "vitest";
import {
  getAiDailyLimit,
  getRoutePaywallRule,
  hasTierAccess,
  normalizePlanTier,
} from "@/lib/entitlements";

describe("Paywall entitlements & AI daily quotas", () => {
  it("enforces tier hierarchy and admin bypass accurately", () => {
    const free = { plan: "free" as const, isActive: false, isAdmin: false };
    const pro = { plan: "pro_jlpt" as const, isActive: true, isAdmin: false };
    const ssw = { plan: "siap_kerja" as const, isActive: true, isAdmin: false };
    const lpk = { plan: "lpk" as const, isActive: true, isAdmin: false };
    const expiredPro = { plan: "pro_jlpt" as const, isActive: false, isAdmin: false };
    const admin = { plan: "free" as const, isActive: false, isAdmin: true };

    expect(hasTierAccess(free, "free")).toBe(true);
    expect(hasTierAccess(free, "pro_jlpt")).toBe(false);
    expect(hasTierAccess(free, "siap_kerja")).toBe(false);
    expect(hasTierAccess(free, "lpk")).toBe(false);

    expect(hasTierAccess(pro, "pro_jlpt")).toBe(true);
    expect(hasTierAccess(pro, "siap_kerja")).toBe(false);
    expect(hasTierAccess(expiredPro, "pro_jlpt")).toBe(false);

    expect(hasTierAccess(ssw, "pro_jlpt")).toBe(true);
    expect(hasTierAccess(ssw, "siap_kerja")).toBe(true);
    expect(hasTierAccess(ssw, "lpk")).toBe(false);

    expect(hasTierAccess(lpk, "pro_jlpt")).toBe(true);
    expect(hasTierAccess(lpk, "siap_kerja")).toBe(true);
    expect(hasTierAccess(lpk, "lpk")).toBe(true);

    expect(hasTierAccess(admin, "lpk")).toBe(true);
    expect(hasTierAccess(admin, "siap_kerja")).toBe(true);
  });

  it("maps premium routes to the right tier and leaves free routes open", () => {
    expect(getRoutePaywallRule("/belajar")).toBeNull();
    expect(getRoutePaywallRule("/pemula")).toBeNull();
    expect(getRoutePaywallRule("/kanji")).toBeNull();
    expect(getRoutePaywallRule("/kotoba")).toBeNull();
    expect(getRoutePaywallRule("/bunpou")).toBeNull();
    expect(getRoutePaywallRule("/berita")).toBeNull();
    expect(getRoutePaywallRule("/akun")).toBeNull();

    expect(getRoutePaywallRule("/lanjutan")?.requiredTier).toBe("pro_jlpt");
    expect(getRoutePaywallRule("/simulasi")?.requiredTier).toBe("pro_jlpt");
    expect(getRoutePaywallRule("/ssw")?.requiredTier).toBe("siap_kerja");
    expect(getRoutePaywallRule("/jft-basic")?.requiredTier).toBe("siap_kerja");
    expect(getRoutePaywallRule("/im-japan")?.requiredTier).toBe("siap_kerja");
    expect(getRoutePaywallRule("/karier")?.requiredTier).toBe("siap_kerja");
    expect(getRoutePaywallRule("/kk-jepang")?.requiredTier).toBe("siap_kerja");
    expect(getRoutePaywallRule("/lpk")?.requiredTier).toBe("lpk");
  });

  it("computes daily AI quotas per tier and normalizes unknown plans", () => {
    expect(normalizePlanTier("pro_jlpt")).toBe("pro_jlpt");
    expect(normalizePlanTier("unknown")).toBe("free");

    expect(getAiDailyLimit({ plan: "free", isActive: false, isAdmin: false })).toBe(3);
    expect(getAiDailyLimit({ plan: "pro_jlpt", isActive: true, isAdmin: false })).toBe(40);
    expect(getAiDailyLimit({ plan: "siap_kerja", isActive: true, isAdmin: false })).toBe(150);
    expect(getAiDailyLimit({ plan: "lpk", isActive: true, isAdmin: false })).toBe(150);
    expect(getAiDailyLimit({ plan: "free", isActive: false, isAdmin: true })).toBe(500);
  });
});
