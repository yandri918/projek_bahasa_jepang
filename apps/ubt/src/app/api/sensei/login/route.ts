import { NextResponse } from "next/server";
import { ensureUbtSchema } from "@/lib/db";
import { cookieOptions } from "@/lib/serverAuth";
import { SENSEI_COOKIE, type SenseiSession, signToken, verifyPin } from "@/lib/session";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { classCode?: string; pin?: string };
    const classCode = String(body.classCode ?? "").trim().toUpperCase();
    const pin = String(body.pin ?? "").trim();

    if (!classCode || !pin) {
      return NextResponse.json({ error: "Kode kelas dan PIN sensei wajib diisi." }, { status: 400 });
    }

    const pool = await ensureUbtSchema();
    if (!pool) {
      return NextResponse.json({ error: "Database belum terhubung di server." }, { status: 503 });
    }

    const { rows } = await pool.query<{
      id: string;
      name: string;
      sensei_name: string;
      class_code: string;
      sensei_pin_hash: string;
    }>(
      `SELECT id, name, sensei_name, class_code, sensei_pin_hash
       FROM ubt_classes WHERE class_code = $1 LIMIT 1`,
      [classCode]
    );

    const cls = rows[0];
    if (!cls || !verifyPin(pin, cls.sensei_pin_hash)) {
      return NextResponse.json({ error: "Kode kelas atau PIN sensei salah." }, { status: 401 });
    }

    const session: SenseiSession = {
      role: "sensei",
      classId: cls.id,
      classCode: cls.class_code,
      className: cls.name,
      senseiName: cls.sensei_name,
      iat: Date.now(),
    };

    const res = NextResponse.json({ sensei: session });
    res.cookies.set(SENSEI_COOKIE, signToken(session), cookieOptions());
    return res;
  } catch (err) {
    console.error("Sensei login error:", err);
    return NextResponse.json({ error: "Gagal login sensei." }, { status: 500 });
  }
}
