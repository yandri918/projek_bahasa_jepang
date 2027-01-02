import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { ensureUbtSchema } from "@/lib/db";
import { cookieOptions } from "@/lib/serverAuth";
import { STUDENT_COOKIE, type StudentSession, isSessionExpired, signToken } from "@/lib/session";
import type { UbtTrack } from "@/lib/types";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { classCode?: string; fullName?: string };
    const classCode = String(body.classCode ?? "").trim().toUpperCase();
    const fullName = String(body.fullName ?? "").trim().replace(/\s+/g, " ");

    if (!classCode || fullName.length < 2) {
      return NextResponse.json(
        { error: "Kode kelas dan nama lengkap minimal 2 huruf wajib diisi." },
        { status: 400 }
      );
    }

    const pool = await ensureUbtSchema();
    if (!pool) {
      return NextResponse.json(
        { error: "Database belum terhubung di server." },
        { status: 503 }
      );
    }

    const { rows: classRows } = await pool.query<{
      id: string;
      name: string;
      sensei_name: string;
      class_code: string;
      max_students: number;
      allowed_tracks: UbtTrack[];
      unlocked_packages: string[] | null;
      is_active: boolean;
      expires_at: string | null;
    }>(
      `SELECT id, name, sensei_name, class_code, max_students, allowed_tracks, unlocked_packages, is_active, expires_at
       FROM ubt_classes WHERE class_code = $1 LIMIT 1`,
      [classCode]
    );

    const cls = classRows[0];
    if (!cls) {
      return NextResponse.json({ error: "Kode kelas tidak ditemukan." }, { status: 404 });
    }
    if (!cls.is_active || isSessionExpired(cls.expires_at)) {
      return NextResponse.json(
        { error: "Kelas sudah nonaktif atau masa berlakunya berakhir." },
        { status: 403 }
      );
    }

    const normalizedName = fullName.toLowerCase();
    const { rows: existing } = await pool.query<{ id: string; full_name: string }>(
      `SELECT id, full_name FROM ubt_students WHERE class_id = $1 AND normalized_name = $2 LIMIT 1`,
      [cls.id, normalizedName]
    );

    let studentId: string;
    let studentName: string;

    if (existing[0]) {
      studentId = existing[0].id;
      studentName = existing[0].full_name;
    } else {
      const { rows: countRows } = await pool.query<{ count: string }>(
        `SELECT COUNT(*)::text AS count FROM ubt_students WHERE class_id = $1`,
        [cls.id]
      );
      const currentCount = Number(countRows[0]?.count ?? 0);
      if (currentCount >= cls.max_students) {
        return NextResponse.json(
          { error: `Kuota kelas sudah penuh (${cls.max_students} siswa). Hubungi sensei Anda.` },
          { status: 403 }
        );
      }

      studentId = `stu_${crypto.randomUUID()}`;
      studentName = fullName;
      await pool.query(
        `INSERT INTO ubt_students (id, class_id, full_name, normalized_name) VALUES ($1, $2, $3, $4)`,
        [studentId, cls.id, studentName, normalizedName]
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

    const res = NextResponse.json({ student: session });
    res.cookies.set(STUDENT_COOKIE, signToken(session), cookieOptions());
    return res;
  } catch (err) {
    console.error("Join class error:", err);
    return NextResponse.json({ error: "Gagal masuk kelas." }, { status: 500 });
  }
}
