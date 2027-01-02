import { cookies } from "next/headers";
import { ensureUbtSchema } from "./db";
import {
  SENSEI_COOKIE,
  STUDENT_COOKIE,
  type SenseiSession,
  type StudentSession,
  isSessionExpired,
  verifyToken,
} from "./session";
import type { UbtTrack } from "./types";

export function cookieOptions(maxAgeSec = 60 * 60 * 24 * 30) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSec,
  };
}

export async function getActiveStudentSession(): Promise<StudentSession | null> {
  const store = await cookies();
  const raw = store.get(STUDENT_COOKIE)?.value;
  const parsed = verifyToken<StudentSession>(raw);
  if (!parsed || parsed.role !== "student" || isSessionExpired(parsed.expiresAt)) {
    return null;
  }

  const pool = await ensureUbtSchema();
  if (!pool) return parsed;

  const { rows } = await pool.query<{
    id: string;
    name: string;
    sensei_name: string;
    class_code: string;
    allowed_tracks: UbtTrack[];
    unlocked_packages: string[] | null;
    is_active: boolean;
    expires_at: string | null;
  }>(
    `SELECT id, name, sensei_name, class_code, allowed_tracks, unlocked_packages, is_active, expires_at
     FROM ubt_classes WHERE id = $1 LIMIT 1`,
    [parsed.classId]
  );

  const cls = rows[0];
  if (!cls || !cls.is_active || isSessionExpired(cls.expires_at)) {
    return null;
  }

  return {
    ...parsed,
    className: cls.name,
    senseiName: cls.sensei_name,
    classCode: cls.class_code,
    allowedTracks: cls.allowed_tracks,
    unlockedPackages: cls.unlocked_packages,
    expiresAt: cls.expires_at,
  };
}

export async function getActiveSenseiSession(): Promise<SenseiSession | null> {
  const store = await cookies();
  const raw = store.get(SENSEI_COOKIE)?.value;
  const parsed = verifyToken<SenseiSession>(raw);
  if (!parsed || parsed.role !== "sensei") return null;
  return parsed;
}
