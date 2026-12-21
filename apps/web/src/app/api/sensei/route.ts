import { NextResponse } from "next/server";
import type { SenseiStructuredResponse } from "@/types/learning";

interface SenseiRequestBody {
  prompt: string;
  contextType?: "kanji_help" | "bunpou_help" | "mensetsu" | "rirekisho" | "tutor" | "dialog";
  kanjiContext?: {
    character: string;
    jlptLevel: number;
    radical: string | null;
    components: string[];
    meaningsId: string[];
    mnemonicId: string;
    similarKanji: string[];
    strokeAccuracy?: number;
    drawnStrokes?: number;
    expectedStrokes?: number;
  };
  bunpouContext?: {
    externalId: string;
    pattern: string;
    jlptLevel: number;
    formation: string;
    meaningId: string;
    confusedWith: string[];
    studentSentence?: string;
  };
  careerContext?: {
    fieldJa: string;
    fieldId: string;
    questionJa?: string;
    studentAnswer?: string;
    name?: string;
    strengths?: string;
    hasExperience?: boolean;
  };
}

function buildEditorialFallback(body: SenseiRequestBody): SenseiStructuredResponse {
  const feedbackId = `fb-${Date.now()}`;

  if (body.contextType === "mensetsu" && body.careerContext) {
    const c = body.careerContext;
    const ans = c.studentAnswer?.trim() || "";
    const usesPolite = /ます|です|いたします|申します|ございます/.test(ans);
    const feedback = usesPolite
      ? `Struktur jawabanmu untuk bidang ${c.fieldId} sudah menggunakan bentuk sopan (です/ます). Pastikan kamu mengucapkan kalimat pembuka dengan jelas, jaga kontak mata, dan tutup dengan よろしくお願いいたします.`
      : `Jawabanmu bagus secara isi, namun untuk wawancara kerja di Jepang (${c.fieldId}) pastikan seluruh akhiran kalimat memakai bentuk sopan (〜です / 〜ます) atau bentuk merendah (〜と申します / 〜いたします).`;

    return {
      feedback_id: feedbackId,
      corrected_ja:
        ans.length > 0
          ? usesPolite
            ? ans
            : `${ans}（語尾を「〜です・〜ます」の丁寧語に整えましょう）`
          : "よろしくお願いいたします。",
      reason_id: feedback,
      source_ids: [`KAR-MENSETSU-${c.fieldId}`],
      next_exercise_id: null,
      confidence: 0.9,
      mode: "editorial_fallback",
    };
  }

  if (body.contextType === "rirekisho" && body.careerContext) {
    const c = body.careerContext;
    const strengthNote = c.strengths?.trim() || "時間を守り、丁寧に仕事に取り組むこと";
    const expNote = c.hasExperience
      ? "これまでの経験を活かし、"
      : "未経験ではありますが、学ぶ意欲を大切にし、";

    return {
      feedback_id: feedbackId,
      corrected_ja: `私は${c.fieldJa}の分野で日本の丁寧な仕事や技術を学びたく、貴社を志望いたしました。私の強みは「${strengthNote}」です。${expNote}チームで協力しながら一日も早く貢献できるよう努力いたします。`,
      reason_id:
        "Draf 志望動機 (Shibou Douki) & 自己PR di atas disusun dengan bahasa formal standar Rirekisho Jepang (貴社, 〜いたしました). Silakan sesuaikan bagian kekuatanmu sebelum mencetak PDF.",
      source_ids: ["KAR-RIREKISHO-JIS"],
      next_exercise_id: null,
      confidence: 0.92,
      mode: "editorial_fallback",
    };
  }

  if (body.contextType === "bunpou_help" && body.bunpouContext) {
    const b = body.bunpouContext;
    const confusedNote =
      b.confusedWith.length > 0
        ? ` Jangan tertukar dengan: ${b.confusedWith.join(", ")}.`
        : "";
    const sentenceNote = b.studentSentence?.trim()
      ? `Kalimatmu "${b.studentSentence.trim()}" sudah bagus untuk latihan! Pastikan sambungannya mengikuti rumus: ${b.formation}.`
      : `Rumus sambungan pola ${b.pattern} (JLPT N${b.jlptLevel}): ${b.formation}. Artinya: "${b.meaningId}".`;

    return {
      feedback_id: feedbackId,
      corrected_ja: b.studentSentence?.trim() || b.pattern,
      reason_id: `${sentenceNote}${confusedNote} (Aktifkan GEMINI_API_KEY di .env.local untuk koreksi kalimat bebas secara mendalam.)`,
      source_ids: [`BUNPOU-N${b.jlptLevel}-${b.externalId}`],
      next_exercise_id: null,
      confidence: 0.91,
      mode: "editorial_fallback",
    };
  }

  if (body.contextType === "kanji_help" && body.kanjiContext) {
    const k = body.kanjiContext;
    const strokeNote =
      typeof k.strokeAccuracy === "number"
        ? k.drawnStrokes !== k.expectedStrokes
          ? `Jumlah goresan kamu (${k.drawnStrokes}) belum sama dengan target (${k.expectedStrokes} goresan). Coba aktifkan animasi urutan goresan lalu ikuti dari atas ke bawah, kiri ke kanan.`
          : `Akurasi goresanmu ${Math.round(k.strokeAccuracy)}%. Pertahankan keseimbangan proporsi di dalam kotak grid 4 kuadran.`
        : `Kanji ${k.character} (JLPT N${k.jlptLevel}) memiliki ${k.expectedStrokes ?? "?"} goresan dengan radikal ${k.radical || "utama"}.`;

    const similarNote =
      k.similarKanji.length > 0
        ? ` Hati-hati tertukar dengan kanji mirip: ${k.similarKanji.join(", ")}.`
        : "";

    return {
      feedback_id: feedbackId,
      corrected_ja: `${k.character}（${k.meaningsId.join(" / ")}）`,
      reason_id: `${strokeNote} Cara mudah mengingatnya: ${k.mnemonicId}${similarNote}`,
      source_ids: [`KANJI-N${k.jlptLevel}-${k.character}`, "KanjiVG-CC-BY-SA-3.0"],
      next_exercise_id: null,
      confidence: 0.92,
      mode: "editorial_fallback",
    };
  }

  const lower = body.prompt.toLowerCase();
  if (lower.includes("学校で行きます") || (lower.includes("に") && lower.includes("で"))) {
    return {
      feedback_id: feedbackId,
      corrected_ja: "学校に行きます。 / 学校で勉強します。",
      reason_id:
        "Partikel に dipakai untuk tujuan perpindahan (行きます = pergi ke). Sedangkan partikel で dipakai untuk tempat berlangsungnya kegiatan (勉強します = belajar di, 読みます = membaca di). Sekarang coba buat 1 kalimat tentang ke mana kamu pergi besok!",
      source_ids: ["U04-v1", "N5-PARTICLE-NI-DE"],
      next_exercise_id: "u04-q1",
      confidence: 0.95,
      mode: "editorial_fallback",
    };
  }

  return {
    feedback_id: feedbackId,
    corrected_ja: "一緒に練習しましょう！(Mari berlatih bersama!)",
    reason_id:
      "Sensei siap membantu menjelaskan partikel N5–N1 (misalnya perbedaan に dan で), memecah radikal & mnemonik Kanji, atau simulasi dialog pendek. Coba tulis kalimat bahasa Jepangmu atau tanyakan kanji yang sedang kamu pelajari!",
    source_ids: ["U04-v1"],
    next_exercise_id: null,
    confidence: 0.88,
    mode: "editorial_fallback",
  };
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SenseiRequestBody;
    if (!body?.prompt || typeof body.prompt !== "string" || body.prompt.trim().length === 0) {
      return NextResponse.json(
        { error: "Prompt tidak boleh kosong." },
        { status: 422 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(buildEditorialFallback(body));
    }

    // Grounded Gemini call with 10-second timeout per PRD v1.1 budget & latency guard
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const systemPrompt = [
        "Kamu adalah AI Sensei bahasa Jepang untuk pelajar Indonesia (JLPT N5–N1 & SSW).",
        "Jawab SINGKAT, jelas, ramah, dalam bahasa Indonesia yang natural.",
        "Jangan mengarang aturan; selalu beri contoh kalimat bahasa Jepang yang akurat beserta furigana/artinya.",
        "Kembalikan HANYA JSON valid dengan format: {\"corrected_ja\": string, \"reason_id\": string, \"confidence\": number}.",
      ].join(" ");

      const userContent = body.kanjiContext
        ? `Konteks Kanji: ${JSON.stringify(body.kanjiContext)}\nPertanyaan siswa: ${body.prompt}`
        : body.bunpouContext
          ? `Konteks Bunpou: ${JSON.stringify(body.bunpouContext)}\nKalimat/Pertanyaan siswa: ${body.prompt}`
          : body.careerContext
            ? `Konteks Karier/Wawancara Jepang: ${JSON.stringify(body.careerContext)}\nPermintaan siswa: ${body.prompt}`
            : `Pertanyaan siswa: ${body.prompt}`;

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: `${systemPrompt}\n\n${userContent}` }] }],
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 320,
              responseMimeType: "application/json",
            },
          }),
        }
      );

      clearTimeout(timeoutId);

      if (!geminiRes.ok) {
        return NextResponse.json(buildEditorialFallback(body));
      }

      const data = (await geminiRes.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        return NextResponse.json(buildEditorialFallback(body));
      }

      const parsed = JSON.parse(rawText) as {
        corrected_ja?: string;
        reason_id?: string;
        confidence?: number;
      };

      const response: SenseiStructuredResponse = {
        feedback_id: `gem-${Date.now()}`,
        corrected_ja: parsed.corrected_ja ?? "",
        reason_id: parsed.reason_id ?? "Penjelasan tidak tersedia.",
        source_ids: body.kanjiContext
          ? [`KANJI-N${body.kanjiContext.jlptLevel}-${body.kanjiContext.character}`]
          : ["AI-Sensei-JLPT"],
        next_exercise_id: null,
        confidence: typeof parsed.confidence === "number" ? parsed.confidence : 0.9,
        mode: "gemini",
      };

      return NextResponse.json(response);
    } catch {
      clearTimeout(timeoutId);
      return NextResponse.json(buildEditorialFallback(body));
    }
  } catch {
    return NextResponse.json(
      { error: "Permintaan tidak valid." },
      { status: 400 }
    );
  }
}
