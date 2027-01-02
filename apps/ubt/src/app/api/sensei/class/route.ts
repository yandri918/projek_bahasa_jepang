import { NextResponse } from "next/server";
import { ensureUbtSchema } from "@/lib/db";
import { getActiveSenseiSession } from "@/lib/serverAuth";

export async function PATCH(req: Request) {
  const sensei = await getActiveSenseiSession();
  if (!sensei) {
    return NextResponse.json({ error: "Sesi sensei belum aktif." }, { status: 401 });
  }

  const pool = await ensureUbtSchema();
  if (!pool) {
    return NextResponse.json({ error: "Database belum terhubung di server." }, { status: 503 });
  }

  const body = (await req.json()) as {
    unlockedPackages?: string[] | null;
  };

  const unlocked =
    body.unlockedPackages === null
      ? null
      : Array.isArray(body.unlockedPackages)
        ? body.unlockedPackages.map((s) => String(s).trim()).filter(Boolean)
        : undefined;

  if (unlocked === undefined) {
    return NextResponse.json({ error: "Payload unlockedPackages tidak valid." }, { status: 400 });
  }

  await pool.query(
    `UPDATE ubt_classes SET unlocked_packages = $1::jsonb WHERE id = $2`,
    [unlocked === null ? null : JSON.stringify(unlocked), sensei.classId]
  );

  return NextResponse.json({ ok: true, unlockedPackages: unlocked });
}
