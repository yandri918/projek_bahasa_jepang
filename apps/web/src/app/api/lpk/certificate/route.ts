import { NextResponse } from "next/server";
import { auth, currentUser } from "@clerk/nextjs/server";
import { ensureClerkProgressSchema, getPostgresPool } from "@/lib/postgres";
import { checkRateLimit } from "@/lib/rateLimit";
import type { LpkCertificateRecord } from "@/lib/lpkGrading";

interface DbCertRow {
  clerk_user_id: string;
  clerk_org_id: string | null;
  lpk_name: string;
  lpk_city: string;
  official_student_name: string;
  student_nis: string;
  cohort_label: string;
  certificate_number: string;
  director_name: string;
  sensei_name: string;
  issued_date: string;
  published: boolean;
  issued_by: string | null;
  updated_at: string;
}

function mapCertRow(r: DbCertRow): LpkCertificateRecord {
  return {
    clerkUserId: r.clerk_user_id,
    clerkOrgId: r.clerk_org_id,
    lpkName: r.lpk_name,
    lpkCity: r.lpk_city,
    officialStudentName: r.official_student_name,
    studentNis: r.student_nis,
    cohortLabel: r.cohort_label,
    certificateNumber: r.certificate_number,
    directorName: r.director_name,
    senseiName: r.sensei_name,
    issuedDate: r.issued_date,
    published: r.published,
    issuedBy: r.issued_by,
    updatedAt: r.updated_at,
  };
}

async function getCertificateSession() {
  try {
    const s = await auth();
    if (!s.userId) return null;
    const u = await currentUser();
    const email = u?.primaryEmailAddress?.emailAddress ?? "";
    const name = u?.fullName || u?.username || email || "Admin LPK";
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

    // Inside a Clerk Organization, only Admin/Sensei LPK can edit/issue certificates.
    // Outside an org (solo preview/owner workspace), allow managing own certificate.
    const canManageCertificate = isSenseiOrAdmin || !s.orgId;

    return {
      userId: s.userId,
      orgId: s.orgId ?? null,
      name,
      email,
      isSenseiOrAdmin,
      canManageCertificate,
    };
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  const rate = checkRateLimit("lpk-cert-get", request, 120, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  const session = await getCertificateSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const url = new URL(request.url);
  const requestedUserId = url.searchParams.get("targetUserId")?.trim() || session.userId;
  if (requestedUserId !== session.userId && !session.isSenseiOrAdmin) {
    return NextResponse.json(
      { error: "Hanya Admin/Sensei LPK yang dapat melihat sertifikat siswa lain." },
      { status: 403 }
    );
  }

  const pool = getPostgresPool();
  if (!pool) {
    return NextResponse.json({
      configured: false,
      canManageCertificate: session.canManageCertificate,
      isSenseiOrAdmin: session.isSenseiOrAdmin,
      certificate: null,
    });
  }

  try {
    await ensureClerkProgressSchema(pool);
    const { rows } = await pool.query<DbCertRow>(
      `SELECT * FROM lpk_certificates WHERE clerk_user_id = $1 LIMIT 1`,
      [requestedUserId]
    );
    return NextResponse.json({
      configured: true,
      canManageCertificate: session.canManageCertificate,
      isSenseiOrAdmin: session.isSenseiOrAdmin,
      certificate: rows[0] ? mapCertRow(rows[0]) : null,
    });
  } catch {
    return NextResponse.json({ error: "Gagal membaca data sertifikat LPK." }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const rate = checkRateLimit("lpk-cert-post", request, 40, 60_000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Terlalu banyak permintaan." }, { status: 429 });
  }

  const session = await getCertificateSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!session.canManageCertificate) {
    return NextResponse.json(
      { error: "Hanya Admin atau Sensei LPK yang dapat mengisi & menerbitkan sertifikat resmi." },
      { status: 403 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "JSON tidak valid." }, { status: 400 });
  }

  const targetUserId =
    typeof body.targetUserId === "string" && body.targetUserId.trim().length > 0
      ? body.targetUserId.trim().slice(0, 100)
      : session.userId;

  if (targetUserId !== session.userId && !session.isSenseiOrAdmin) {
    return NextResponse.json(
      { error: "Hanya Admin/Sensei LPK yang dapat menerbitkan sertifikat siswa lain." },
      { status: 403 }
    );
  }

  const lpkName = typeof body.lpkName === "string" ? body.lpkName.trim().slice(0, 140) : "";
  const lpkCity = typeof body.lpkCity === "string" ? body.lpkCity.trim().slice(0, 120) : "";
  const officialStudentName =
    typeof body.officialStudentName === "string"
      ? body.officialStudentName.trim().slice(0, 140)
      : "";
  const studentNis =
    typeof body.studentNis === "string" ? body.studentNis.trim().slice(0, 60) : "";
  const cohortLabel =
    typeof body.cohortLabel === "string" ? body.cohortLabel.trim().slice(0, 80) : "";
  const certificateNumber =
    typeof body.certificateNumber === "string"
      ? body.certificateNumber.trim().slice(0, 80)
      : "";
  const directorName =
    typeof body.directorName === "string" ? body.directorName.trim().slice(0, 120) : "";
  const senseiName =
    typeof body.senseiName === "string" ? body.senseiName.trim().slice(0, 120) : "";
  const issuedDate =
    typeof body.issuedDate === "string" ? body.issuedDate.trim().slice(0, 60) : "";
  const published = Boolean(body.published);

  if (!lpkName || !officialStudentName || !certificateNumber) {
    return NextResponse.json(
      { error: "Nama LPK, Nama Resmi Peserta, dan Nomor Sertifikat wajib diisi oleh pihak LPK." },
      { status: 400 }
    );
  }

  const pool = getPostgresPool();
  if (!pool) {
    return NextResponse.json({ ok: true, configured: false, saved: false });
  }

  try {
    await ensureClerkProgressSchema(pool);
    const { rows } = await pool.query<DbCertRow>(
      `INSERT INTO lpk_certificates
        (clerk_user_id, clerk_org_id, lpk_name, lpk_city, official_student_name, student_nis, cohort_label, certificate_number, director_name, sensei_name, issued_date, published, issued_by, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, NOW())
       ON CONFLICT (clerk_user_id)
       DO UPDATE SET
         clerk_org_id = COALESCE(EXCLUDED.clerk_org_id, lpk_certificates.clerk_org_id),
         lpk_name = EXCLUDED.lpk_name,
         lpk_city = EXCLUDED.lpk_city,
         official_student_name = EXCLUDED.official_student_name,
         student_nis = EXCLUDED.student_nis,
         cohort_label = EXCLUDED.cohort_label,
         certificate_number = EXCLUDED.certificate_number,
         director_name = EXCLUDED.director_name,
         sensei_name = EXCLUDED.sensei_name,
         issued_date = EXCLUDED.issued_date,
         published = EXCLUDED.published,
         issued_by = EXCLUDED.issued_by,
         updated_at = NOW()
       RETURNING *`,
      [
        targetUserId,
        session.orgId,
        lpkName,
        lpkCity,
        officialStudentName,
        studentNis,
        cohortLabel,
        certificateNumber,
        directorName,
        senseiName,
        issuedDate,
        published,
        session.name,
      ]
    );

    return NextResponse.json({
      ok: true,
      configured: true,
      saved: true,
      certificate: rows[0] ? mapCertRow(rows[0]) : null,
    });
  } catch {
    return NextResponse.json({ error: "Gagal menyimpan sertifikat LPK ke PostgreSQL." }, { status: 500 });
  }
}
