import { checkAiBudget } from "@/lib/aiQuota";
import { NextResponse } from "next/server";
import { lpkSession } from "@/lib/lpkServer";
import { getPostgresPool, ensureClerkProgressSchema } from "@/lib/postgres";
import type { LpkQuizPack } from "@/data/lpkCurriculumData";
import { LPK_QUIZ_PACKS, type LpkQuizQuestion } from "@/data/lpkCurriculumData";
import { generateDynamicLpkQuizPack } from "@/lib/lpkQuizGenerator";
import { checkRateLimit } from "@/lib/rateLimit";

const VALID_QUIZ_IDS = new Set(LPK_QUIZ_PACKS.map((p) => p.id));

interface RawAiQuestion {
  promptJa?: unknown;
  promptId?: unknown;
  options?: unknown;
  correctIndex?: unknown;
  explanationId?: unknown;
}

function sanitizeAiQuestions(
  raw: unknown,
  packCode: string
): LpkQuizQuestion[] {
  if (!Array.isArray(raw)) return [];
  const valid: LpkQuizQuestion[] = [];
  for (let i = 0; i < raw.length; i += 1) {
    const item = raw[i] as RawAiQuestion;
    const promptJa = typeof item?.promptJa === "string" ? item.promptJa.trim() : "";
    const promptId = typeof item?.promptId === "string" ? item.promptId.trim() : "";
    const explanationId =
      typeof item?.explanationId === "string" ? item.explanationId.trim() : "";
    const opts = Array.isArray(item?.options)
      ? item.options.filter((o): o is string => typeof o === "string" && o.trim().length > 0).map((o) => o.trim())
      : [];
    const correctIndex = Number(item?.correctIndex);

    if (
      promptJa.length >= 4 &&
      promptId.length >= 4 &&
      opts.length === 4 &&
      new Set(opts).size === 4 &&
      Number.isInteger(correctIndex) &&
      correctIndex >= 0 &&
      correctIndex <= 3
    ) {
      valid.push({
        id: `${packCode.toLowerCase()}-q${valid.length + 1}`,
        promptJa,
        promptId,
        options: [opts[0], opts[1], opts[2], opts[3]],
        correctIndex,
        explanationId: explanationId || "Sesuai kaidah tata bahasa & kosakata Minna no Nihongo / JFT-Basic A2.",
      });
    }
  }
  return valid;
}

export async function POST(request: Request) {
  const rate = checkRateLimit("lpk-generate-quiz", request, 15, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak permintaan generate soal. Coba lagi sebentar lagi." },
      { status: 429 }
    );
  }

  const session=await lpkSession(request);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "JSON tidak valid." }, { status: 400 });
  }

  const quizId = typeof body.quizId === "string" ? body.quizId.trim() : "";
  if (!VALID_QUIZ_IDS.has(quizId)) {
    return NextResponse.json({ error: "ID paket ulangan tidak valid." }, { status: 400 });
  }

  const basePack = LPK_QUIZ_PACKS.find((p) => p.id === quizId)!;
  const topicPrompt =
    typeof body.topicPrompt === "string" ? body.topicPrompt.trim().slice(0, 300) : "";
  const requestedCount = Number(body.questionCount);
  const count =
    Number.isInteger(requestedCount) && requestedCount >= 5 && requestedCount <= 25
      ? requestedCount
      : basePack.kind === "final_exam"
        ? 25
        : 20;

  const pool=getPostgresPool();
  if(!pool) return NextResponse.json({error:"Penyimpanan paket belum tersedia."},{status:503});
  await ensureClerkProgressSchema(pool);
  const issue=async (result:{quiz:LpkQuizPack;source:string;packCode:string;poolSize:number;message:string;ok:boolean;aiConfigured:boolean})=>{
    const version=crypto.randomUUID();
    await pool.query("INSERT INTO lpk_quiz_versions(id,clerk_user_id,clerk_org_id,item_id,quiz) VALUES ($1,$2,$3,$4,$5::jsonb)",
      [version,session.userId,session.orgId,quizId,JSON.stringify(result.quiz)]);
    return NextResponse.json({...result,version});
  };
  const geminiKey = body.local ? undefined : process.env.GEMINI_API_KEY?.trim();

  // If GEMINI_API_KEY is not configured yet, return a clean local fallback pack (Opsi 1)
  if (!geminiKey) {
    const fallback = generateDynamicLpkQuizPack(quizId, { topicHint: topicPrompt });
    return issue({
      ok: true,
      aiConfigured: false,
      source: "bank_lokal",
      packCode: fallback.packCode,
      poolSize: fallback.poolSize,
      quiz: {
        ...fallback.quiz,
        questions: fallback.quiz.questions.slice(0, count),
      },
      message:
        "Paket latihan baru dari bank lokal siap digunakan.",
    });
  }

  const denied = await checkAiBudget();
  if (denied) return denied;
  const packCode = `AI-${quizId.replace("lpk-", "").toUpperCase()}-${Date.now().toString(36).toUpperCase().slice(-4)}`;
  const systemPrompt = [
    `Kamu adalah Sensei Bahasa Jepang profesional untuk program LPK (Minna no Nihongo I-II -> JFT-Basic A2).`,
    `Buatkan tepat ${count} soal pilihan ganda orisinal untuk "${basePack.title}" (${basePack.chapterRange}).`,
    topicPrompt ? `Fokus topik khusus dari Sensei: "${topicPrompt}".` : "",
    `Kembalikan HANYA JSON array valid tanpa markdown dengan struktur setiap elemen:`,
    `{"promptJa":"kalimat/pertanyaan bahasa Jepang","promptId":"instruksi singkat bahasa Indonesia","options":["opsiA","opsiB","opsiC","opsiD"],"correctIndex":0,"explanationId":"penjelasan singkat bahasa Indonesia"}`,
    `Pastikan tepat 4 opsi unik, correctIndex 0..3 akurat 100%, dan tingkat kesulitan sesuai A1-A2 (Minna/JFT-Basic).`,
  ]
    .filter(Boolean)
    .join("\n");

  try {
    const geminiRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: systemPrompt }] }],
          generationConfig: {
            temperature: 0.7,
            responseMimeType: "application/json",
          },
        }),
      }
    );

    if (!geminiRes.ok) {
      throw new Error(`Gemini HTTP ${geminiRes.status}`);
    }

    const geminiJson = (await geminiRes.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const rawText = geminiJson.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
    const parsed = JSON.parse(rawText) as unknown;
    const sanitized = sanitizeAiQuestions(parsed, packCode);

    if (sanitized.length < Math.min(5, count)) {
      throw new Error("Jumlah soal AI valid kurang dari batas minimal.");
    }

    return issue({
      ok: true,
      aiConfigured: true,
      source: "gemini_ai",
      packCode,
      poolSize: sanitized.length,
      quiz: {
        ...basePack,
        questions: sanitized.slice(0, count),
      },
      message: `Berhasil men-generate ${Math.min(sanitized.length, count)} soal baru dengan Gemini AI (${packCode})!`,
    });
  } catch {
    const fallback = generateDynamicLpkQuizPack(quizId, { topicHint: topicPrompt });
    return issue({
      ok: true,
      aiConfigured: true,
      source: "bank_lokal",
      packCode: fallback.packCode,
      poolSize: fallback.poolSize,
      quiz: {
        ...fallback.quiz,
        questions: fallback.quiz.questions.slice(0, count),
      },
      message:
        "Respons AI sedang sibuk — sistem otomatis beralih ke Generator Bank Lokal agar ujian tetap siap dipakai.",
    });
  }
}
