import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { ensureUbtSchema } from "@/lib/db";
import { hashPin, verifyAdminKey } from "@/lib/session";
import type { UbtTrack } from "@/lib/types";

function unauthorized() {
  return NextResponse.json({ error: "Kunci admin tidak valid." }, { status: 401 });
}

export async function GET(req: Request) {
  if (!verifyAdminKey(req.headers.get("x-admin-key"))) return unauthorized();
  const pool = await ensureUbtSchema();
  if (!pool) return NextResponse.json({ error: "Database belum terhubung." }, { status: 503 });

  const { rows } = await pool.query(`
    SELECT c.id, c.name, c.sensei_name, c.class_code, c.max_students,
           c.allowed_tracks, c.unlocked_packages, c.is_active, c.expires_at, c.created_at,
           (SELECT COUNT(*)::int FROM ubt_students s WHERE s.class_id = c.id) AS student_count,
           (SELECT COUNT(*)::int FROM ubt_attempts a WHERE a.class_id = c.id) AS attempt_count
    FROM ubt_classes c
    ORDER BY c.created_at DESC
  `);

  return NextResponse.json({ classes: rows });
}

export async function POST(req: Request) {
  if (!verifyAdminKey(req.headers.get("x-admin-key"))) return unauthorized();
  const pool = await ensureUbtSchema();
  if (!pool) return NextResponse.json({ error: "Database belum terhubung." }, { status: 503 });

  const body = (await req.json()) as {
    name?: string;
    senseiName?: string;
    classCode?: string;
    pin?: string;
    maxStudents?: number;
    allowedTracks?: UbtTrack[];
    daysValid?: number;
  };

  const name = String(body.name ?? "").trim();
  const senseiName = String(body.senseiName ?? "").trim();
  const classCode = String(body.classCode ?? "")
    .trim()
    .toUpperCase()
    .replace(/[^A-Z0-9_-]/g, "");
  const pin = String(body.pin ?? "").trim();
  const maxStudents = Math.max(1, Math.min(500, Number(body.maxStudents ?? 30)));
  const allowedTracks: UbtTrack[] =
    Array.isArray(body.allowedTracks) && body.allowedTracks.length > 0
      ? body.allowedTracks.filter((t): t is UbtTrack => ["pemula", "lanjutan", "jft"].includes(t))
      : ["pemula", "lanjutan", "jft"];
  const daysValid = Math.max(1, Math.min(730, Number(body.daysValid ?? 90)));

  if (!name || !senseiName || classCode.length < 4 || pin.length < 4) {
    return NextResponse.json(
      { error: "Nama kelas, nama sensei, kode kelas (min 4 karakter), dan PIN (min 4 digit) wajib diisi." },
      { status: 400 }
    );
  }

  const id = `cls_${crypto.randomUUID()}`;
  const expiresAt = new Date(Date.now() + daysValid * 86400 * 1000).toISOString();

  try {
    const { rows } = await pool.query(
      `INSERT INTO ubt_classes (
        id, name, sensei_name, class_code, sensei_pin_hash,
        max_students, allowed_tracks, expires_at
      ) VALUES ($1,$2,$3,$4,$5,$6,$7::jsonb,$8)
      RETURNING id, name, sensei_name, class_code, max_students, allowed_tracks, is_active, expires_at, created_at`,
      [id, name, senseiName, classCode, hashPin(pin), maxStudents, JSON.stringify(allowedTracks), expiresAt]
    );
    return NextResponse.json({ created: rows[0] }, { status: 201 });
  } catch (err: any) {
    if (err?.code === "23505") {
      return NextResponse.json({ error: `Kode kelas ${classCode} sudah dipakai.` }, { status: 409 });
    }
    console.error("Create class error:", err);
    return NextResponse.json({ error: "Gagal membuat kelas." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  if (!verifyAdminKey(req.headers.get("x-admin-key"))) return unauthorized();
  const pool = await ensureUbtSchema();
  if (!pool) return NextResponse.json({ error: "Database belum terhubung." }, { status: 503 });

  const body = (await req.json()) as {
    classId?: string;
    isActive?: boolean;
    extendDays?: number;
  };

  const classId = String(body.classId ?? "").trim();
  if (!classId) {
    return NextResponse.json({ error: "classId wajib diisi." }, { status: 400 });
  }

  if (typeof body.isActive === "boolean") {
    await pool.query(`UPDATE ubt_classes SET is_active = $1 WHERE id = $2`, [body.isActive, classId]);
  }
  if (typeof body.extendDays === "number" && body.extendDays > 0) {
    const newExp = new Date(Date.now() + body.extendDays * 86400 * 1000).toISOString();
    await pool.query(`UPDATE ubt_classes SET expires_at = $1 WHERE id = $2`, [newExp, classId]);
  }

  return NextResponse.json({ ok: true });
}
