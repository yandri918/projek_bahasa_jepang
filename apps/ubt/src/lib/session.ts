import crypto from "node:crypto";
import type { UbtPackage, UbtTrack } from "./types";

export const STUDENT_COOKIE = "ubt_student_session";
export const SENSEI_COOKIE = "ubt_sensei_session";

export interface StudentSession {
  role: "student";
  classId: string;
  classCode: string;
  className: string;
  senseiName: string;
  studentId: string;
  studentName: string;
  allowedTracks: UbtTrack[];
  unlockedPackages: string[] | null;
  expiresAt: string | null;
  iat: number;
}

export interface SenseiSession {
  role: "sensei";
  classId: string;
  classCode: string;
  className: string;
  senseiName: string;
  iat: number;
}

function getSecret(): string {
  const configured = process.env.UBT_SESSION_SECRET?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV === "production") {
    throw new Error("UBT_SESSION_SECRET must be set in production");
  }
  return "dev-only-ubt-session-secret-change-me";
}

export function hashPin(pin: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(pin, salt, 64).toString("hex");
  return `${salt}:${hash}`;
}

export function verifyPin(pin: string, stored: string): boolean {
  const [salt, expectedHex] = stored.split(":");
  if (!salt || !expectedHex) return false;
  const derived = crypto.scryptSync(pin, salt, 64);
  const expected = Buffer.from(expectedHex, "hex");
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

export function signToken<T extends object>(payload: T): string {
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", getSecret()).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyToken<T>(token: string | undefined | null): T | null {
  if (!token || !token.includes(".")) return null;
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) return null;
  try {
    const expectedSig = crypto.createHmac("sha256", getSecret()).update(encoded).digest("base64url");
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    return JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as T;
  } catch {
    return null;
  }
}

export function isSessionExpired(expiresAt: string | null | undefined): boolean {
  if (!expiresAt) return false;
  return new Date(expiresAt).getTime() <= Date.now();
}

export function canAccessPackage(pkg: Pick<UbtPackage, "id" | "track" | "isTrial">, session: StudentSession | null): boolean {
  if (pkg.isTrial) return true;
  if (!session || isSessionExpired(session.expiresAt)) return false;
  if (!session.allowedTracks.includes(pkg.track)) return false;
  if (session.unlockedPackages && !session.unlockedPackages.includes(pkg.id)) return false;
  return true;
}

export function verifyAdminKey(provided: string | null | undefined): boolean {
  const expected = process.env.UBT_ADMIN_KEY?.trim();
  if (!expected || !provided) return false;
  const a = Buffer.from(provided.trim());
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}
