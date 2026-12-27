import { auth } from "@clerk/nextjs/server";
import { ensureClerkProgressSchema, getPostgresPool } from "@/lib/postgres";
import { mergeLearning, pack, syncable, unpack, type Change } from "@/lib/learningMerge";
import { checkRateLimit } from "@/lib/rateLimit";

export async function POST(request:Request) {
  const {userId}=await auth();
  if (!userId || request.headers.get("x-progress-owner")!==userId) {
    return Response.json({saved:false},{status:401});
  }
  if (!checkRateLimit("learning:"+userId,request,150,60000).allowed) return Response.json({saved:false},{status:429});
  const batch:Change[]=await request.json().catch(()=>null);
  if (!Array.isArray(batch) || !batch.length || batch.length>25 ||
      batch.some(c=>!c || typeof c.id!=="string" || !/^[a-z0-9-]{16,64}$/i.test(c.id) ||
        typeof c.key!=="string" || !syncable(c.key) ||
        [c.before,c.after].some(v=>v!==null && (typeof v!=="string" || Buffer.byteLength(v)>2_000_000)))) {
    return Response.json({saved:false},{status:400});
  }
  const pool=getPostgresPool();
  if (!pool) return Response.json({saved:false},{status:503});
  await ensureClerkProgressSchema(pool);
  const client=await pool.connect();
  const items:Record<string,string|null>={};
  const updated:Record<string,string>={};
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock(hashtext($1))",[userId]);
    for (const change of batch) {
      const {key,id}=change;
      const receipt=await client.query(
        "INSERT INTO learning_receipts (owner_id, op_id) VALUES ($1,$2) ON CONFLICT DO NOTHING",[userId,id]);
      const {rows}=await client.query(
        "SELECT payload,updated_at FROM clerk_user_progress WHERE clerk_user_id=$1 AND progress_key=$2 FOR UPDATE",[userId,key]);
      const current=unpack(key,rows[0]?.payload);
      if (!receipt.rowCount) {
        items[key]=current;
        updated[key]=rows[0]?.updated_at;
        continue;
      }
      const merged=mergeLearning(current,change);
      const saved=await client.query(
        `INSERT INTO clerk_user_progress(clerk_user_id, progress_key, payload, updated_at)
         VALUES ($1,$2,$3::jsonb,NOW()) ON CONFLICT (clerk_user_id,progress_key)
         DO UPDATE SET payload=EXCLUDED.payload,updated_at=NOW() RETURNING updated_at`,
        [userId,key,JSON.stringify(pack(key,merged))]);
      items[key]=merged;
      updated[key]=saved.rows[0].updated_at;
    }
    await client.query("COMMIT");
    return Response.json({saved:true,items,updated});
  } catch {
    await client.query("ROLLBACK");
    return Response.json({saved:false},{status:500});
  } finally { client.release(); }
}
