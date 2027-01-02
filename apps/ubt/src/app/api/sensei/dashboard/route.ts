import { NextResponse } from "next/server";
import { ensureUbtSchema } from "@/lib/db";
import { getActiveSenseiSession } from "@/lib/serverAuth";

export async function GET() {
  const sensei = await getActiveSenseiSession();
  if (!sensei) {
    return NextResponse.json({ error: "Sesi sensei belum aktif." }, { status: 401 });
  }

  const pool = await ensureUbtSchema();
  if (!pool) {
    return NextResponse.json({ error: "Database belum terhubung di server." }, { status: 503 });
  }

  const [classRes, studentsRes, attemptsRes] = await Promise.all([
    pool.query(
      `SELECT id, name, sensei_name, class_code, max_students, allowed_tracks, unlocked_packages, is_active, expires_at, created_at
       FROM ubt_classes WHERE id = $1 LIMIT 1`,
      [sensei.classId]
    ),
    pool.query(
      `SELECT id, full_name, created_at FROM ubt_students WHERE class_id = $1 ORDER BY created_at ASC`,
      [sensei.classId]
    ),
    pool.query(
      `SELECT a.id, a.student_id, s.full_name AS student_name, a.package_id, a.track,
              a.duration_sec, a.answered_count, a.correct_count, a.total_questions,
              a.percentage, a.scaled_score_250, a.cefr_band, a.section_breakdown,
              COALESCE(a.tab_switches, 0) AS tab_switches, a.submitted_at
       FROM ubt_attempts a
       JOIN ubt_students s ON s.id = a.student_id
       WHERE a.class_id = $1
       ORDER BY a.submitted_at DESC
       LIMIT 500`,
      [sensei.classId]
    ),
  ]);

  if (!classRes.rows[0]) {
    return NextResponse.json({ error: "Kelas tidak ditemukan." }, { status: 404 });
  }

  return NextResponse.json({
    classInfo: classRes.rows[0],
    students: studentsRes.rows,
    attempts: attemptsRes.rows,
  });
}
