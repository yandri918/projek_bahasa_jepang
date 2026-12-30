import { NextResponse } from "next/server";
import { auth as clerkAuth, currentUser } from "@clerk/nextjs/server";
import type { Pool } from "pg";
import { isAdminEmail } from "@/lib/aiQuota";
import { getPostgresPool } from "@/lib/postgres";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

let liveSchemaReady = false;

async function ensureLiveClassesSchema(pool: Pool): Promise<void> {
  if (liveSchemaReady) return;
  await pool.query(`
    CREATE TABLE IF NOT EXISTS lpk_live_classes (
      id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      title TEXT NOT NULL,
      tutor_name TEXT NOT NULL,
      cohort_code TEXT NOT NULL DEFAULT 'BINAAN-1',
      scheduled_at TIMESTAMPTZ NOT NULL,
      duration_minutes INTEGER NOT NULL DEFAULT 60,
      zoom_url TEXT NOT NULL,
      zoom_passcode TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      is_active BOOLEAN NOT NULL DEFAULT TRUE,
      created_by TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS lpk_live_members (
      id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      cohort_code TEXT NOT NULL DEFAULT 'BINAAN-1',
      student_email TEXT NOT NULL,
      student_name TEXT NOT NULL DEFAULT '',
      added_by TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      CONSTRAINT lpk_live_members_cohort_email_unique UNIQUE (cohort_code, student_email)
    );
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS lpk_live_attendance (
      id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
      class_id BIGINT NOT NULL REFERENCES lpk_live_classes(id) ON DELETE CASCADE,
      clerk_user_id TEXT NOT NULL,
      student_email TEXT NOT NULL DEFAULT '',
      student_name TEXT NOT NULL DEFAULT '',
      joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
      CONSTRAINT lpk_live_attendance_class_user_unique UNIQUE (class_id, clerk_user_id)
    );
  `);
  liveSchemaReady = true;
}

async function getSessionActor() {
  const session = await clerkAuth();
  if (!session.userId) return null;
  const user = await currentUser();
  if (!user) return null;
  const emails = user.emailAddresses
    .map((e) => e.emailAddress.trim().toLowerCase())
    .filter(Boolean);
  const role = typeof user.publicMetadata?.role === "string" ? user.publicMetadata.role : "";
  const isManager =
    role === "admin" ||
    session.orgRole === "org:admin" ||
    emails.some((e) => isAdminEmail(e));
  const name =
    [user.firstName, user.lastName].filter(Boolean).join(" ").trim() || emails[0] || user.id;
  return {
    userId: user.id,
    emails,
    primaryEmail: emails[0] || "",
    name,
    isManager,
  };
}

export async function GET() {
  try {
    const actor = await getSessionActor();
    if (!actor) {
      return NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });
    }

    const pool = getPostgresPool();
    if (!pool) {
      return NextResponse.json({
        dbReady: false,
        isManager: actor.isManager,
        affiliatedCohorts: [],
        classes: [],
        members: [],
        attendance: [],
      });
    }

    await ensureLiveClassesSchema(pool);

    const memberRes = await pool.query<{ cohort_code: string }>(
      `SELECT cohort_code FROM lpk_live_members WHERE LOWER(student_email) = ANY($1::text[])`,
      [actor.emails]
    );
    const affiliatedCohorts = [...new Set(memberRes.rows.map((r) => r.cohort_code))];

    if (actor.isManager) {
      const [clsRes, allMembersRes, attRes] = await Promise.all([
        pool.query<{
          id: string;
          title: string;
          tutor_name: string;
          cohort_code: string;
          scheduled_at: string;
          duration_minutes: number;
          zoom_url: string;
          zoom_passcode: string;
          description: string;
        }>(
          `SELECT id, title, tutor_name, cohort_code, scheduled_at, duration_minutes, zoom_url, zoom_passcode, description
           FROM lpk_live_classes
           WHERE is_active = TRUE
           ORDER BY scheduled_at ASC`
        ),
        pool.query<{
          id: string;
          cohort_code: string;
          student_email: string;
          student_name: string;
          created_at: string;
        }>(
          `SELECT id, cohort_code, student_email, student_name, created_at
           FROM lpk_live_members
           ORDER BY created_at DESC`
        ),
        pool.query<{
          class_id: string;
          student_email: string;
          student_name: string;
          joined_at: string;
        }>(
          `SELECT class_id, student_email, student_name, joined_at
           FROM lpk_live_attendance
           ORDER BY joined_at DESC
           LIMIT 100`
        ),
      ]);

      const countByClass = new Map<string, number>();
      for (const a of attRes.rows) {
        const key = String(a.class_id);
        countByClass.set(key, (countByClass.get(key) || 0) + 1);
      }

      return NextResponse.json({
        dbReady: true,
        isManager: true,
        affiliatedCohorts,
        classes: clsRes.rows.map((c) => ({
          id: Number(c.id),
          title: c.title,
          tutorName: c.tutor_name,
          cohortCode: c.cohort_code,
          scheduledAt: new Date(c.scheduled_at).toISOString(),
          durationMinutes: c.duration_minutes,
          zoomUrl: c.zoom_url,
          zoomPasscode: c.zoom_passcode,
          description: c.description,
          attendanceCount: countByClass.get(String(c.id)) || 0,
        })),
        members: allMembersRes.rows.map((m) => ({
          id: Number(m.id),
          cohortCode: m.cohort_code,
          studentEmail: m.student_email,
          studentName: m.student_name,
          createdAt: new Date(m.created_at).toISOString(),
        })),
        attendance: attRes.rows.map((a) => ({
          classId: Number(a.class_id),
          studentEmail: a.student_email,
          studentName: a.student_name,
          joinedAt: new Date(a.joined_at).toISOString(),
        })),
      });
    }

    if (affiliatedCohorts.length === 0) {
      return NextResponse.json({
        dbReady: true,
        isManager: false,
        affiliatedCohorts: [],
        classes: [],
        members: [],
        attendance: [],
      });
    }

    const [clsRes, myAttRes] = await Promise.all([
      pool.query<{
        id: string;
        title: string;
        tutor_name: string;
        cohort_code: string;
        scheduled_at: string;
        duration_minutes: number;
        zoom_url: string;
        zoom_passcode: string;
        description: string;
      }>(
        `SELECT id, title, tutor_name, cohort_code, scheduled_at, duration_minutes, zoom_url, zoom_passcode, description
         FROM lpk_live_classes
         WHERE is_active = TRUE AND cohort_code = ANY($1::text[])
         ORDER BY scheduled_at ASC`,
        [affiliatedCohorts]
      ),
      pool.query<{ class_id: string }>(
        `SELECT class_id FROM lpk_live_attendance WHERE clerk_user_id = $1`,
        [actor.userId]
      ),
    ]);

    const joinedSet = new Set(myAttRes.rows.map((r) => String(r.class_id)));

    return NextResponse.json({
      dbReady: true,
      isManager: false,
      affiliatedCohorts,
      classes: clsRes.rows.map((c) => ({
        id: Number(c.id),
        title: c.title,
        tutorName: c.tutor_name,
        cohortCode: c.cohort_code,
        scheduledAt: new Date(c.scheduled_at).toISOString(),
        durationMinutes: c.duration_minutes,
        zoomUrl: c.zoom_url,
        zoomPasscode: c.zoom_passcode,
        description: c.description,
        joined: joinedSet.has(String(c.id)),
      })),
      members: [],
      attendance: [],
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal memuat kelas online.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const actor = await getSessionActor();
    if (!actor) {
      return NextResponse.json({ error: "Silakan masuk terlebih dahulu." }, { status: 401 });
    }

    const pool = getPostgresPool();
    if (!pool) {
      return NextResponse.json({ error: "Database PostgreSQL tidak tersedia." }, { status: 503 });
    }
    await ensureLiveClassesSchema(pool);

    const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || typeof body.action !== "string") {
      return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
    }

    if (body.action === "join") {
      const classId = Number(body.classId);
      if (!Number.isFinite(classId) || classId <= 0) {
        return NextResponse.json({ error: "ID kelas tidak valid." }, { status: 400 });
      }
      const clsRes = await pool.query<{ cohort_code: string; zoom_url: string; zoom_passcode: string }>(
        `SELECT cohort_code, zoom_url, zoom_passcode FROM lpk_live_classes WHERE id = $1 AND is_active = TRUE`,
        [classId]
      );
      const cls = clsRes.rows[0];
      if (!cls) {
        return NextResponse.json({ error: "Kelas tidak ditemukan." }, { status: 404 });
      }
      if (!actor.isManager) {
        const check = await pool.query(
          `SELECT 1 FROM lpk_live_members WHERE cohort_code = $1 AND LOWER(student_email) = ANY($2::text[]) LIMIT 1`,
          [cls.cohort_code, actor.emails]
        );
        if (check.rowCount === 0) {
          return NextResponse.json(
            { error: "Akun Anda belum terdaftar sebagai siswa binaan untuk kelas ini." },
            { status: 403 }
          );
        }
      }

      await pool.query(
        `INSERT INTO lpk_live_attendance (class_id, clerk_user_id, student_email, student_name, joined_at)
         VALUES ($1, $2, $3, $4, NOW())
         ON CONFLICT (class_id, clerk_user_id)
         DO UPDATE SET joined_at = NOW(), student_name = EXCLUDED.student_name`,
        [classId, actor.userId, actor.primaryEmail, actor.name]
      );

      return NextResponse.json({
        ok: true,
        zoomUrl: cls.zoom_url,
        zoomPasscode: cls.zoom_passcode,
      });
    }

    if (!actor.isManager) {
      return NextResponse.json({ error: "Khusus Owner / Tutor LPK." }, { status: 403 });
    }

    if (body.action === "create_class") {
      const title = String(body.title ?? "").trim();
      const tutorName = String(body.tutorName ?? "").trim();
      const cohortCode = String(body.cohortCode ?? "BINAAN-1").trim().toUpperCase() || "BINAAN-1";
      const scheduledAt = String(body.scheduledAt ?? "").trim();
      const durationMinutes = Math.max(15, Math.min(360, Number(body.durationMinutes) || 60));
      const zoomUrl = String(body.zoomUrl ?? "").trim();
      const zoomPasscode = String(body.zoomPasscode ?? "").trim();
      const description = String(body.description ?? "").trim();

      if (!title || !tutorName || !scheduledAt || !/^https?:\/\//i.test(zoomUrl)) {
        return NextResponse.json(
          { error: "Judul, nama tutor, jadwal, dan link Zoom (https://...) wajib diisi." },
          { status: 400 }
        );
      }

      await pool.query(
        `INSERT INTO lpk_live_classes
           (title, tutor_name, cohort_code, scheduled_at, duration_minutes, zoom_url, zoom_passcode, description, created_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
        [title, tutorName, cohortCode, scheduledAt, durationMinutes, zoomUrl, zoomPasscode, description, actor.primaryEmail]
      );
      return NextResponse.json({ ok: true });
    }

    if (body.action === "delete_class") {
      const classId = Number(body.classId);
      await pool.query(`UPDATE lpk_live_classes SET is_active = FALSE WHERE id = $1`, [classId]);
      return NextResponse.json({ ok: true });
    }

    if (body.action === "add_member") {
      const studentEmail = String(body.studentEmail ?? "").trim().toLowerCase();
      const studentName = String(body.studentName ?? "").trim();
      const cohortCode = String(body.cohortCode ?? "BINAAN-1").trim().toUpperCase() || "BINAAN-1";
      if (!studentEmail || !studentEmail.includes("@")) {
        return NextResponse.json({ error: "Email siswa binaan tidak valid." }, { status: 400 });
      }
      await pool.query(
        `INSERT INTO lpk_live_members (cohort_code, student_email, student_name, added_by)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (cohort_code, student_email)
         DO UPDATE SET student_name = COALESCE(NULLIF(EXCLUDED.student_name, ''), lpk_live_members.student_name)`,
        [cohortCode, studentEmail, studentName, actor.primaryEmail]
      );
      return NextResponse.json({ ok: true });
    }

    if (body.action === "remove_member") {
      const memberId = Number(body.memberId);
      await pool.query(`DELETE FROM lpk_live_members WHERE id = $1`, [memberId]);
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Aksi tidak dikenal." }, { status: 400 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal memproses permintaan.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
