import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { ensureUbtSchema } from "@/lib/db";
import { cookieOptions } from "@/lib/serverAuth";
import {
  STUDENT_COOKIE,
  type StudentSession,
  hashPin,
  signToken,
  verifyToken,
} from "@/lib/session";
import type { UbtTrack } from "@/lib/types";

interface SsoPayload {
  email: string;
  fullName?: string;
  plan?: string;
  exp: number;
}

const PLUS_CLASS_CODE = "AI-SENSEI-PLUS";

function getPublicOrigin(req: Request): string {
  const forwardedHost = req.headers.get("x-forwarded-host");
  const host = forwardedHost || req.headers.get("host");
  const proto = (req.headers.get("x-forwarded-proto") || "https").split(",")[0].trim();
  if (host && !host.startsWith("localhost") && !host.startsWith("127.0.0.1")) {
    return `${proto}://${host.split(",")[0].trim()}`;
  }
  return process.env.NEXT_PUBLIC_UBT_URL?.trim() || new URL(req.url).origin;
}

export async function GET(req: Request) {
  const origin = getPublicOrigin(req);
  const url = new URL(req.url);
  const token = url.searchParams.get("token");
  const payload = verifyToken<SsoPayload>(token);

  if (!payload || !payload.email || !payload.exp || payload.exp < Date.now()) {
    return NextResponse.redirect(`${origin}/?sso=invalid`);
  }

  const email = payload.email.trim().toLowerCase();
  const fullName = (payload.fullName?.trim() || email.split("@")[0] || "Member Plus").slice(0, 80);

  const pool = await ensureUbtSchema();
  if (!pool) {
    return NextResponse.redirect(`${origin}/?sso=db_unavailable`);
  }

  await pool.query(
    `INSERT INTO ubt_classes (
      id, name, sensei_name, class_code, sensei_pin_hash,
      max_students, allowed_tracks, is_active, expires_at
    ) VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, true, NULL)
    ON CONFLICT (class_code) DO NOTHING`,
    [
      "cls_ai_sensei_plus",
      "Member AI Sensei Plus",
      "AI Sensei",
      PLUS_CLASS_CODE,
      hashPin(crypto.randomBytes(16).toString("hex")),
      10000,
      JSON.stringify(["pemula", "lanjutan", "jft"]),
    ]
  );

  const { rows: classRows } = await pool.query<{
    id: string;
    name: string;
    sensei_name: string;
    class_code: string;
    allowed_tracks: UbtTrack[];
    unlocked_packages: string[] | null;
    expires_at: string | null;
  }>(
    `SELECT id, name, sensei_name, class_code, allowed_tracks, unlocked_packages, expires_at
     FROM ubt_classes WHERE class_code = $1 LIMIT 1`,
    [PLUS_CLASS_CODE]
  );

  const cls = classRows[0];
  if (!cls) {
    return NextResponse.redirect(`${origin}/?sso=class_missing`);
  }

  const { rows: existing } = await pool.query<{ id: string; full_name: string }>(
    `SELECT id, full_name FROM ubt_students WHERE class_id = $1 AND normalized_name = $2 LIMIT 1`,
    [cls.id, email]
  );

  let studentId: string;
  let studentName = fullName;

  if (existing[0]) {
    studentId = existing[0].id;
    studentName = existing[0].full_name;
  } else {
    studentId = `stu_${crypto.randomUUID()}`;
    await pool.query(
      `INSERT INTO ubt_students (id, class_id, full_name, normalized_name) VALUES ($1, $2, $3, $4)`,
      [studentId, cls.id, studentName, email]
    );
  }

  const session: StudentSession = {
    role: "student",
    classId: cls.id,
    classCode: cls.class_code,
    className: cls.name,
    senseiName: cls.sensei_name,
    studentId,
    studentName,
    allowedTracks: cls.allowed_tracks,
    unlockedPackages: cls.unlocked_packages,
    expiresAt: cls.expires_at,
    iat: Date.now(),
  };

  const res = NextResponse.redirect(`${origin}/`);
  res.cookies.set(STUDENT_COOKIE, signToken(session), cookieOptions());
  return res;
}
