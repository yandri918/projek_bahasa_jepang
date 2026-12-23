import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { ensureClerkProgressSchema, getPostgresPool } from "@/lib/postgres";
import { checkRateLimit } from "@/lib/rateLimit";
import type { LpkRecordItemType, LpkStudentRecord } from "@/lib/lpkGrading";

const VALID_ITEM_ID_RE = /^[a-z0-9-]{4,64}$/;
const VALID_TYPES = new Set<LpkRecordItemType>(["homework", "daily_quiz", "final_exam"]);

interface DbRow {
  clerk_user_id: string;
  clerk_org_id: string | null;
  student_name: string;
  student_email: string;
  item_type: LpkRecordItemType;
  item_id: string;
  submission_text: string | null;
  score: number | null;
  feedback_sensei: string | null;
  graded_by: string | null;
  graded_at: string | null;
  updated_at: string;
}

function mapRow(r: DbRow): LpkStudentRecord {
  return {
    clerkUserId: r.clerk_user_id,
    clerkOrgId: r.clerk_org_id,
    studentName: r.student_name,
    studentEmail: r.student_email,
    itemType: r.item_type,
    itemId: r.item_id,
    submissionText: r.submission_text,
    score: r.score,
    feedbackSensei: r.feedback_sensei,
    gradedBy: r.graded_by,
    gradedAt: r.graded_at,
    updatedAt: r.updated_at,
  };
}

async function getClerkSession() {
  try {
    const s = await auth();
    if (!s.userId) return null;
    const u = await currentUser();
    const email = u?.primaryEmailAddress?.emailAddress ?? "";
    const name = u?.fullName || u?.username || email || "Siswa LPK";
    const allowedAdmins = new Set(
      (process.env.ADMIN_EMAILS ?? "")
        .split(",")
        .map((e) => e.trim().toLowerCase())
        .filter(Boolean)
    );
    const isSenseiOrAdmin =
      s.orgRole === "org:admin" ||
      s.orgRole === "org:sensei" ||
      u?.publicMetadata?.role === "admin" ||
      u?.publicMetadata?.role === "sensei" ||
      (email.length > 0 && allowedAdmins.has(email.toLowerCase()));

    return {
      userId: s.userId,
      orgId: s.orgId ?? null,
      name,
      email,
      isSenseiOrAdmin,
    };
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const rate = checkRateLimit("lpk-records-get", request, 120, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  const session = await getClerkSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const pool = getPostgresPool();
  if (!pool) {
    return NextResponse.json({ configured: false, records: [], isSenseiOrAdmin: session.isSenseiOrAdmin });
  }

  try {
    await ensureClerkProgressSchema(pool);
    const url = new URL(request.url);
    const scope = url.searchParams.get("scope") ?? "me";

    if (scope === "org" && session.isSenseiOrAdmin) {
      const { rows } = session.orgId
        ? await pool.query<DbRow>(
            `SELECT * FROM lpk_student_records WHERE clerk_org_id = $1 ORDER BY updated_at DESC LIMIT 300`,
            [session.orgId]
          )
        : await pool.query<DbRow>(
            `SELECT * FROM lpk_student_records ORDER BY updated_at DESC LIMIT 300`
          );
      return NextResponse.json({
        configured: true,
        isSenseiOrAdmin: true,
        records: rows.map(mapRow),
      });
    }

    const { rows } = await pool.query<DbRow>(
      `SELECT * FROM lpk_student_records WHERE clerk_user_id = $1 ORDER BY updated_at DESC`,
      [session.userId]
    );
    return NextResponse.json({
      configured: true,
      isSenseiOrAdmin: session.isSenseiOrAdmin,
      records: rows.map(mapRow),
    });
  } catch {
    return NextResponse.json({ error: "Gagal membaca data LPK." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const rate = checkRateLimit("lpk-records-post", request, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  const session = await getClerkSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "JSON tidak valid." }, { status: 400 });
  }

  const action = body.action;
  const itemId = typeof body.itemId === "string" ? body.itemId.trim() : "";
  if (!VALID_ITEM_ID_RE.test(itemId)) {
    return NextResponse.json({ error: "ID tugas/ujian tidak valid." }, { status: 400 });
  }

  const pool = getPostgresPool();
  if (!pool) {
    return NextResponse.json({ ok: true, configured: false, saved: false });
  }

  try {
    await ensureClerkProgressSchema(pool);

    if (action === "submit") {
      const itemType = body.itemType as LpkRecordItemType;
      if (!VALID_TYPES.has(itemType)) {
        return NextResponse.json({ error: "Tipe item tidak valid." }, { status: 400 });
      }
      const submissionText =
        typeof body.submissionText === "string" ? body.submissionText.trim().slice(0, 4000) : null;
      const rawScore = body.score;
      const score =
        typeof rawScore === "number" && Number.isFinite(rawScore)
          ? Math.max(0, Math.min(100, Math.round(rawScore)))
          : null;

      await pool.query(
        `INSERT INTO lpk_student_records
          (clerk_user_id, clerk_org_id, student_name, student_email, item_type, item_id, submission_text, score, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW())
         ON CONFLICT (clerk_user_id, item_id)
         DO UPDATE SET
           clerk_org_id = COALESCE(EXCLUDED.clerk_org_id, lpk_student_records.clerk_org_id),
           student_name = EXCLUDED.student_name,
           student_email = EXCLUDED.student_email,
           submission_text = COALESCE(EXCLUDED.submission_text, lpk_student_records.submission_text),
           score = CASE
             WHEN EXCLUDED.score IS NOT NULL THEN EXCLUDED.score
             ELSE lpk_student_records.score
           END,
           updated_at = NOW()`,
        [session.userId, session.orgId, session.name, session.email, itemType, itemId, submissionText, score]
      );

      return NextResponse.json({ ok: true, configured: true, saved: true });
    }

    if (action === "grade") {
      const targetUserId =
        typeof body.targetUserId === "string" && body.targetUserId.trim().length > 0
          ? body.targetUserId.trim()
          : session.userId;

      // Grading another student requires Sensei/Admin role
      if (targetUserId !== session.userId && !session.isSenseiOrAdmin) {
        return NextResponse.json(
          { error: "Hanya Sensei atau Admin LPK yang dapat menilai siswa lain." },
          { status: 403 }
        );
      }

      const rawScore = Number(body.score);
      if (!Number.isFinite(rawScore) || rawScore < 0 || rawScore > 100) {
        return NextResponse.json({ error: "Nilai harus antara 0 sampai 100." }, { status: 400 });
      }
      const score = Math.round(rawScore);
      const feedback =
        typeof body.feedbackSensei === "string" ? body.feedbackSensei.trim().slice(0, 1500) : "";

      await pool.query(
        `UPDATE lpk_student_records
         SET score = $1,
             feedback_sensei = $2,
             graded_by = $3,
             graded_at = NOW(),
             updated_at = NOW()
         WHERE clerk_user_id = $4 AND item_id = $5`,
        [score, feedback, session.name, targetUserId, itemId]
      );

      return NextResponse.json({ ok: true, configured: true, graded: true });
    }

    if (action === "manual_grade") {
      const itemType = body.itemType as LpkRecordItemType;
      if (!VALID_TYPES.has(itemType)) {
        return NextResponse.json({ error: "Tipe evaluasi tidak valid." }, { status: 400 });
      }
      const targetUserId =
        typeof body.targetUserId === "string" && body.targetUserId.trim().length > 0
          ? body.targetUserId.trim()
          : session.userId;

      if (targetUserId !== session.userId && !session.isSenseiOrAdmin) {
        return NextResponse.json(
          { error: "Hanya Sensei atau Admin LPK yang dapat menginput nilai siswa lain." },
          { status: 403 }
        );
      }

      const rawScore = Number(body.score);
      if (!Number.isFinite(rawScore) || rawScore < 0 || rawScore > 100) {
        return NextResponse.json({ error: "Nilai harus antara 0 sampai 100." }, { status: 400 });
      }
      const score = Math.round(rawScore);
      const modeLabel =
        typeof body.examMode === "string" && body.examMode.trim().length > 0
          ? body.examMode.trim().slice(0, 60)
          : "Ujian Kertas (Manual)";
      const customTitle =
        typeof body.customTitle === "string"
          ? body.customTitle.trim().replace(/[\r\n\]]+/g, " ").slice(0, 120)
          : "";
      const submissionLabel = customTitle
        ? `[PR Manual: ${customTitle}]\n[Input Manual · ${modeLabel}]`
        : `[Input Manual · ${modeLabel}]`;
      const feedback =
        typeof body.feedbackSensei === "string" ? body.feedbackSensei.trim().slice(0, 1500) : "";
      const targetName =
        typeof body.studentName === "string" && body.studentName.trim().length > 0
          ? body.studentName.trim().slice(0, 120)
          : session.name;
      const targetEmail =
        typeof body.studentEmail === "string" ? body.studentEmail.trim().slice(0, 160) : session.email;

      await pool.query(
        `INSERT INTO lpk_student_records
          (clerk_user_id, clerk_org_id, student_name, student_email, item_type, item_id, submission_text, score, feedback_sensei, graded_by, graded_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW(), NOW())
         ON CONFLICT (clerk_user_id, item_id)
         DO UPDATE SET
           submission_text = EXCLUDED.submission_text,
           score = EXCLUDED.score,
           feedback_sensei = EXCLUDED.feedback_sensei,
           graded_by = EXCLUDED.graded_by,
           graded_at = NOW(),
           updated_at = NOW()`,
        [
          targetUserId,
          session.orgId,
          targetName,
          targetEmail,
          itemType,
          itemId,
          submissionLabel,
          score,
          feedback || `Dinilai manual (${modeLabel})`,
          session.name,
        ]
      );

      return NextResponse.json({ ok: true, configured: true, graded: true });
    }

    return NextResponse.json({ error: "Action tidak dikenali." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Gagal menyimpan data LPK ke PostgreSQL." }, { status: 500 });
  }
}
