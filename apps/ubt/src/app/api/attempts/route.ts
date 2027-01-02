import crypto from "node:crypto";
import { NextResponse } from "next/server";
import ubtPackages from "@/data/ubtPackages.json";
import { ensureUbtSchema } from "@/lib/db";
import { getActiveStudentSession } from "@/lib/serverAuth";
import { canAccessPackage } from "@/lib/session";
import type { UbtPackage } from "@/lib/types";
import { scoreUbtAttempt } from "@/lib/ubtScoring";

export async function GET() {
  try {
    const session = await getActiveStudentSession();
    if (!session) {
      return NextResponse.json({ error: "Belum masuk dengan kode akses." }, { status: 401 });
    }
    const pool = await ensureUbtSchema();
    if (!pool) {
      return NextResponse.json({ student: session, attempts: [] });
    }

    const { rows } = await pool.query(
      `SELECT id, package_id, track, duration_sec, answered_count, correct_count,
              total_questions, percentage, scaled_score_250, cefr_band,
              section_breakdown, tab_switches, submitted_at
       FROM ubt_attempts
       WHERE student_id = $1
       ORDER BY submitted_at DESC
       LIMIT 100`,
      [session.studentId]
    );

    return NextResponse.json({ student: session, attempts: rows });
  } catch (err) {
    console.error("Load student attempts error:", err);
    return NextResponse.json({ error: "Gagal memuat riwayat nilai." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      packageId?: string;
      answers?: Record<string, string>;
      durationSec?: number;
      tabSwitches?: number;
    };

    const packageId = String(body.packageId ?? "").trim();
    const answers = body.answers && typeof body.answers === "object" ? body.answers : {};
    const durationSec = Math.max(0, Math.round(Number(body.durationSec ?? 0)));
    const tabSwitches = Math.max(0, Math.round(Number(body.tabSwitches ?? 0)));

    const pkg = (ubtPackages as UbtPackage[]).find((p) => p.id === packageId);
    if (!pkg) {
      return NextResponse.json({ error: "Paket tidak ditemukan." }, { status: 404 });
    }

    const session = await getActiveStudentSession();
    if (!canAccessPackage(pkg, session)) {
      return NextResponse.json(
        { error: "Akses paket ini memerlukan kode kelas aktif." },
        { status: 403 }
      );
    }

    const scored = scoreUbtAttempt(pkg.questions, answers, pkg.track);
    if (!session) {
      return NextResponse.json({ saved: false, reason: "trial_guest", result: scored });
    }

    const pool = await ensureUbtSchema();
    if (!pool) {
      return NextResponse.json({ saved: false, reason: "db_not_configured", result: scored });
    }

    const weakQuestionIds = pkg.questions
      .filter((q) => (answers[q.id] ?? "") !== q.correctAnswer)
      .map((q) => q.id);

    const sectionBreakdown = Object.entries(scored.sectionStats)
      .filter(([, v]) => v.total > 0)
      .map(([section, v]) => ({ section, correct: v.correct, total: v.total }));

    const attemptId = `att_${crypto.randomUUID()}`;
    await pool.query(
      `INSERT INTO ubt_attempts (
        id, class_id, student_id, package_id, track, duration_sec,
        answered_count, correct_count, total_questions, percentage,
        scaled_score_250, cefr_band, section_breakdown, weak_question_ids, tab_switches
      ) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13::jsonb,$14::jsonb,$15)`,
      [
        attemptId,
        session.classId,
        session.studentId,
        pkg.id,
        pkg.track,
        durationSec,
        scored.answeredCount,
        scored.correctCount,
        scored.totalQuestions,
        scored.percentage,
        scored.scaledScore250,
        scored.cefrBand,
        JSON.stringify(sectionBreakdown),
        JSON.stringify(weakQuestionIds),
        tabSwitches,
      ]
    );

    return NextResponse.json({ saved: true, attemptId, result: scored });
  } catch (err) {
    console.error("Save attempt error:", err);
    return NextResponse.json({ error: "Gagal menyimpan hasil ujian." }, { status: 500 });
  }
}
