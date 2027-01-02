import { describe, expect, it } from "vitest";
import {
  canAccessPackage,
  hashPin,
  signToken,
  verifyPin,
  verifyToken,
  type StudentSession,
} from "@/lib/session";

describe("ubt session & access control", () => {
  it("hashes and verifies sensei PIN with timing-safe equality", () => {
    const hashed = hashPin("2468");
    expect(verifyPin("2468", hashed)).toBe(true);
    expect(verifyPin("1234", hashed)).toBe(false);
  });

  it("signs and verifies HMAC session tokens", () => {
    const token = signToken({ role: "sensei", classId: "cls_1" });
    expect(verifyToken<{ role: string; classId: string }>(token)).toEqual({
      role: "sensei",
      classId: "cls_1",
    });
    expect(verifyToken(`${token}tampered`)).toBeNull();
  });

  it("gates paid packages by class session, track, unlockedPackages, and expiry", () => {
    const trialPkg = { id: "trial-jft", track: "jft" as const, isTrial: true };
    const paidPkg = { id: "jft-paket-01", track: "jft" as const, isTrial: false };
    const otherPkg = { id: "jft-paket-02", track: "jft" as const, isTrial: false };

    expect(canAccessPackage(trialPkg, null)).toBe(true);
    expect(canAccessPackage(paidPkg, null)).toBe(false);

    const activeSession: StudentSession = {
      role: "student",
      classId: "cls_1",
      classCode: "BUDI-01",
      className: "Batch 1",
      senseiName: "Budi",
      studentId: "stu_1",
      studentName: "Andi",
      allowedTracks: ["jft"],
      unlockedPackages: ["jft-paket-01"],
      expiresAt: new Date(Date.now() + 86400_000).toISOString(),
      iat: Date.now(),
    };

    expect(canAccessPackage(paidPkg, activeSession)).toBe(true);
    expect(canAccessPackage(otherPkg, activeSession)).toBe(false);

    const expiredSession: StudentSession = {
      ...activeSession,
      expiresAt: new Date(Date.now() - 1000).toISOString(),
    };
    expect(canAccessPackage(paidPkg, expiredSession)).toBe(false);
  });
});
