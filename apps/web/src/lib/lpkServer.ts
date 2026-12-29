import { auth, currentUser } from "@clerk/nextjs/server";
import type { Pool } from "pg";
import { LPK_QUIZ_PACKS, type LpkQuizPack } from "@/data/lpkCurriculumData";

export async function lpkSession(request:Request, options?:{skipProfile?:boolean}) {
  try {
    const s=await auth();
    if (!s.userId || request.headers.get("x-lpk-user")!==s.userId ||
        request.headers.get("x-lpk-org")!==(s.orgId ?? "solo")) return null;
    const u=options?.skipProfile ? null : await currentUser();
    const email=u?.primaryEmailAddress?.emailAddress ?? "";
    const name=u?.fullName || u?.username || email || "Siswa LPK";
    const isSenseiOrAdmin=Boolean(s.orgId && (s.orgRole==="org:admin" || s.orgRole==="org:sensei"));
    return { userId:s.userId, orgId:s.orgId ?? null, name,email,isSenseiOrAdmin,
      canManageCertificate:isSenseiOrAdmin || !s.orgId };
  } catch { return null; }
}

type Session = NonNullable<Awaited<ReturnType<typeof lpkSession>>>;
export async function studentInScope(pool:Pool,s:Session,target:string) {
  if (target===s.userId) return {name:s.name,email:s.email};
  if(!s.orgId || !s.isSenseiOrAdmin) return null;
  const result=await pool.query(
    "SELECT student_name AS name,student_email AS email FROM lpk_student_records WHERE clerk_user_id=$1 AND clerk_org_id=$2 ORDER BY updated_at DESC LIMIT 1",
    [target,s.orgId]);
  return result.rows[0] ?? null;
}

export async function scoreQuiz(pool:Pool,s:Session,itemId:string,kind:string,body:Record<string,unknown>) {
  let quiz:LpkQuizPack|undefined;
  const version=body.version;
  if (version==="standard-v1") quiz=LPK_QUIZ_PACKS.find(q=>q.id===itemId);
  else if(typeof version==="string" && /^[0-9a-f-]{36}$/.test(version)) {
    const result=await pool.query(
      "SELECT quiz FROM lpk_quiz_versions WHERE id=$1 AND clerk_user_id=$2 AND clerk_org_id IS NOT DISTINCT FROM $3 AND item_id=$4",
      [version,s.userId,s.orgId,itemId]);
    quiz=result.rows[0]?.quiz;
  }
  if(!quiz || quiz.kind!==kind || !quiz.questions.length || !body.answers || typeof body.answers!=="object") return null;
  const answers=body.answers as Record<string,unknown>;
  if(Object.keys(answers).length!==quiz.questions.length ||
    quiz.questions.some(q=>!Number.isInteger(answers[q.id]) || Number(answers[q.id])<0 || Number(answers[q.id])>=q.options.length)) return null;
  const right=quiz.questions.filter(q=>answers[q.id]===q.correctIndex).length;
  return {score:Math.round(100*right/quiz.questions.length),version,answers,summary:"Benar "+right+"/"+quiz.questions.length};
}
