import { NextResponse } from "next/server";
import { lpkSession, scoreQuiz, studentInScope } from "@/lib/lpkServer";
import { isCustomHomeworkId } from "@/lib/lpkGrading";
import { LPK_HOMEWORK_TASKS } from "@/data/lpkCurriculumData";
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

export async function GET(request: Request) {
  const rate = checkRateLimit("lpk-records-get", request, 120, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  const session = await lpkSession(request,{skipProfile:true});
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

    const org = scope==="org" && session.isSenseiOrAdmin;
    const cursor=url.searchParams.get("before");
    if(cursor && !/^\d{1,19}$/.test(cursor)) return NextResponse.json({error:"Halaman tidak valid."},{status:400});
    const { rows } = await pool.query<DbRow & {id:string}>(
      org && session.orgId
        ? "SELECT * FROM lpk_student_records WHERE clerk_org_id=$1 AND ($2::bigint IS NULL OR id<$2) ORDER BY id DESC LIMIT 201"
        : "SELECT * FROM lpk_student_records WHERE clerk_org_id IS NOT DISTINCT FROM $1 AND ($2::bigint IS NULL OR id<$2) AND clerk_user_id=$3 ORDER BY id DESC LIMIT 201",
      org && session.orgId ? [session.orgId,cursor] : [session.orgId,cursor,session.userId]);
    return NextResponse.json({configured:true,isSenseiOrAdmin:session.isSenseiOrAdmin,
      records:rows.slice(0,200).map(mapRow), next:rows.length>200 ? String(rows[199].id) : null});
  } catch {
    return NextResponse.json({ error: "Gagal membaca data LPK." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const rate = checkRateLimit("lpk-records-post", request, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  const session = await lpkSession(request);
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
      const homework=itemType==="homework";
      const result=homework ? null : await scoreQuiz(pool,session,itemId,itemType,body);
      if(homework ? !(LPK_HOMEWORK_TASKS.some(t=>t.id===itemId) || isCustomHomeworkId(itemId)) : !result) {
        return NextResponse.json({error:"Periksa paket dan lengkapi semua jawaban."},{status:400});
      }
      const submissionText=result?.summary ?? String(body.submissionText??"").trim().slice(0,4000);
      const saved=await pool.query(
        `INSERT INTO lpk_student_records
          (clerk_user_id, clerk_org_id, student_name, student_email, item_type, item_id, submission_text, score, quiz_version, answers, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10::jsonb,NOW())
         ON CONFLICT (clerk_user_id,(COALESCE(clerk_org_id,'')),item_id)
         DO UPDATE SET student_name=EXCLUDED.student_name,student_email=EXCLUDED.student_email,
           submission_text=EXCLUDED.submission_text, score=EXCLUDED.score,
           quiz_version=EXCLUDED.quiz_version, answers=EXCLUDED.answers, updated_at=NOW()
         WHERE lpk_student_records.graded_at IS NULL`,
        [session.userId,session.orgId,session.name,session.email,itemType,itemId,submissionText,
         result?.score ?? null,result?.version ?? null,result?.answers ?? null]);
      if(!saved.rowCount) return NextResponse.json({error:"Nilai sudah ditetapkan pengajar."},{status:409});
      return NextResponse.json({ok:true,configured:true,saved:true,score:result?.score});
    }
    if(!session.isSenseiOrAdmin) return NextResponse.json({error:"Khusus pengajar organisasi."},{status:403});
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

      const rawScore = typeof body.score==="number" ? body.score : NaN;
      if (!Number.isFinite(rawScore) || rawScore < 0 || rawScore > 100) {
        return NextResponse.json({ error: "Nilai harus antara 0 sampai 100." }, { status: 400 });
      }
      const score = Math.round(rawScore);
      const feedback =
        typeof body.feedbackSensei === "string" ? body.feedbackSensei.trim().slice(0, 1500) : "";

      const updated=await pool.query(
        `UPDATE lpk_student_records
         SET score = $1,
             feedback_sensei = $2,
             graded_by = $3,
             graded_at = NOW(),
             updated_at = NOW()
         WHERE clerk_user_id = $4 AND item_id = $5 AND clerk_org_id = $6`,
        [score, feedback, session.name, targetUserId, itemId,session.orgId]
      );
      if(!updated.rowCount) return NextResponse.json({error:"Catatan tidak ditemukan."},{status:404});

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

      const rawScore = typeof body.score==="number" ? body.score : NaN;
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
      const student=await studentInScope(pool,session,targetUserId);
      if(!student) return NextResponse.json({error:"Siswa di luar kelas."},{status:403});
      const {name:targetName,email:targetEmail}=student;
      await pool.query(
        `INSERT INTO lpk_student_records
          (clerk_user_id, clerk_org_id, student_name, student_email, item_type, item_id, submission_text, score, feedback_sensei, graded_by, graded_at, updated_at)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, NOW(), NOW())
         ON CONFLICT (clerk_user_id,(COALESCE(clerk_org_id,'')),item_id)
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
