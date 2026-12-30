import { checkAiBudget } from "@/lib/aiQuota";
import { NextResponse } from "next/server";
import { retrieveCurriculumContext } from "@/lib/ragRetriever";
import { checkRateLimit } from "@/lib/rateLimit";
import { tutorContext, tutorPrompt } from "@/lib/jftTutor";
import { interviewContext } from "@/data/imJapanInterview";
import type {
  AdaptiveQuizItem,
  DeepExplainResult,
  RagSourceCard,
  SenseiStructuredResponse,
} from "@/types/learning";

interface SenseiRequestBody {
  prompt: string;
  questionId?: string;
  picked?: string | null;
  contextType?:
    | "jft_review"
    | "im_interview"
    | "kanji_help"
    | "bunpou_help"
    | "mensetsu"
    | "rirekisho"
    | "tutor"
    | "sakubun"
    | "roleplay"
    | "adaptive_quiz"
    | "deep_explain"
    | "dialog";
  targetLevel?: 1 | 2 | 3 | 4 | 5;
  scenario?: string;
  history?: Array<{ role: "user" | "assistant"; text: string }>;
  deepExplainContext?: {
    itemKind: "vocab" | "kanji" | "bunpou";
    title: string;
    reading?: string;
    meaningId: string;
    extra?: string;
  };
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

function buildRagFallbackQuiz(cards: RagSourceCard[]): AdaptiveQuizItem[] {
  const items: AdaptiveQuizItem[] = [];
  for (const c of cards.slice(0, 3)) {
    const distractors = cards
      .filter((o) => o.id !== c.id)
      .map((o) => o.summary_id)
      .slice(0, 2);
    while (distractors.length < 2) {
      distractors.push(
        distractors.length === 0 ? "Menunjukkan waktu lampau formal" : "Digunakan khusus bahasa tulisan"
      );
    }
    items.push({
      prompt_ja: `「${c.title}」の意味として最も適切なものはどれですか？`,
      prompt_id: `Apa arti/fungsi yang paling tepat dari 「${c.title}」 (N${c.jlpt_level})?`,
      options: [c.summary_id, distractors[0], distractors[1]],
      correct_index: 0,
      explanation_id: `Berdasarkan kurikulum ${c.id}: ${c.title}${c.reading ? ` (${c.reading})` : ""} berarti "${c.summary_id}".${
        c.example_ja ? ` Contoh: ${c.example_ja}` : ""
      }`,
    });
  }
  return items;
}

function buildEditorialFallback(
  body: SenseiRequestBody,
  ragCards: RagSourceCard[]
): SenseiStructuredResponse {
  const feedbackId = `fb-${Date.now()}`;
  const ragIds = ragCards.map((c) => c.id);

  if (body.contextType === "mensetsu" && body.careerContext) {
    const c = body.careerContext;
    const ans = c.studentAnswer?.trim() || "";
    const usesPolite = /ます|です|いたします|申します|ございます/.test(ans);
    return {
      feedback_id: feedbackId,
      corrected_ja:
        ans.length > 0
          ? usesPolite
            ? ans
            : `${ans}（語尾を「〜です・〜ます」の丁寧語に整えましょう）`
          : "よろしくお願いいたします。",
      reason_id: usesPolite
        ? `Struktur jawabanmu untuk bidang ${c.fieldId} sudah memakai bentuk sopan (です/ます). Pastikan intonasi jelas dan tutup dengan よろしくお願いいたします.`
        : `Jawabanmu bagus secara isi, namun untuk wawancara kerja Jepang (${c.fieldId}) pastikan memakai bentuk sopan (〜です/〜ます) atau Keigo (〜と申します/〜いたします).`,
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
        "Draf 志望動機 & 自己PR disusun dengan bahasa formal standar Rirekisho Jepang (貴社, 〜いたしました).",
      source_ids: ["KAR-RIREKISHO-JIS"],
      next_exercise_id: null,
      confidence: 0.92,
      mode: "editorial_fallback",
    };
  }

  if (body.contextType === "bunpou_help" && body.bunpouContext) {
    const b = body.bunpouContext;
    return {
      feedback_id: feedbackId,
      corrected_ja: b.studentSentence?.trim() || b.pattern,
      reason_id: `Rumus pola ${b.pattern} (N${b.jlptLevel}): ${b.formation}. Arti: "${b.meaningId}".${
        b.confusedWith.length > 0 ? ` Hati-hati tertukar dengan: ${b.confusedWith.join(", ")}.` : ""
      }`,
      source_ids: [`BUNPOU-N${b.jlptLevel}-${b.externalId}`, ...ragIds.slice(0, 2)],
      rag_sources: ragCards.slice(0, 3),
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
          ? `Jumlah goresanmu (${k.drawnStrokes}) belum sama dengan target (${k.expectedStrokes} goresan).`
          : `Akurasi goresanmu ${Math.round(k.strokeAccuracy)}%.`
        : `Kanji ${k.character} (N${k.jlptLevel}) memiliki ${k.expectedStrokes ?? "?"} goresan.`;
    return {
      feedback_id: feedbackId,
      corrected_ja: `${k.character}（${k.meaningsId.join(" / ")}）`,
      reason_id: `${strokeNote} ${k.mnemonicId || ""}`,
      source_ids: [`KANJI-N${k.jlptLevel}-${k.character}`, "KanjiVG-CC-BY-SA-3.0"],
      next_exercise_id: null,
      confidence: 0.92,
      mode: "editorial_fallback",
    };
  }

  if (body.contextType === "adaptive_quiz") {
    const quizItems = buildRagFallbackQuiz(ragCards);
    return {
      feedback_id: feedbackId,
      corrected_ja: `N${body.targetLevel ?? 4} ミニテスト（${quizItems.length}問）`,
      reason_id:
        "Latihan adaptif berhasil disusun dari kartu kurikulum RAG yang cocok dengan topikmu! Kerjakan soal di bawah (tambahkan GEMINI_API_KEY di Railway Variables untuk variasi soal tak terbatas dari Gemini 2.5 Flash).",
      source_ids: ragIds,
      rag_sources: ragCards,
      quiz_items: quizItems,
      next_exercise_id: null,
      confidence: 0.9,
      mode: "editorial_fallback",
    };
  }

  if (body.contextType === "roleplay") {
    const first = ragCards[0];
    return {
      feedback_id: feedbackId,
      corrected_ja: body.prompt,
      roleplay_reply_ja:
        first?.example_ja || "いらっしゃいませ！今日はどのようなご用件でしょうか？",
      roleplay_reply_id:
        "Selamat datang! Ada keperluan apa hari ini? (Tambahkan GEMINI_API_KEY untuk percakapan bebas interaktif real-time bersama Gemini Agent.)",
      reason_id: `Roleplay skenario "${body.scenario || "Kehidupan di Jepang"}" menggunakan ${ragCards.length} referensi RAG kurikulum. Balas dalam bahasa Jepang sopan (です/ます)!`,
      source_ids: ragIds,
      rag_sources: ragCards,
      next_exercise_id: null,
      confidence: 0.88,
      mode: "editorial_fallback",
    };
  }

  if (body.contextType === "deep_explain" && body.deepExplainContext) {
    const dc = body.deepExplainContext;
    const related = ragCards
      .slice(0, 4)
      .map((c) => `${c.title}${c.reading ? ` (${c.reading})` : ""} [N${c.jlpt_level}]: ${c.summary_id}`);
    return {
      feedback_id: feedbackId,
      corrected_ja: dc.title,
      reason_id: `Penjelasan dasar ${dc.title}: ${dc.meaningId}.`,
      source_ids: ragIds,
      rag_sources: ragCards,
      deep_explain: {
        overview_id: `${dc.title}${dc.reading ? ` (${dc.reading})` : ""} termasuk materi JLPT N${body.targetLevel ?? 4} yang berarti "${dc.meaningId}". ${dc.extra || ""}`.trim(),
        nuance_and_usage_id:
          "Perhatikan konteks kesopanan (です/ます saat berbicara dengan atasan atau orang baru) serta partikel yang menyertainya.",
        mnemonic_or_tip_id:
          "Ucapkan lantang 3 kali sambil membayangkan situasi nyata di Jepang, lalu buat 1 kalimat sendiri di menu AI Sensei.",
        examples: ragCards
          .filter((c) => c.example_ja)
          .slice(0, 2)
          .map((c) => ({
            situation: `Referensi N${c.jlpt_level}`,
            ja: c.example_ja!,
            reading: c.reading || "",
            id: c.summary_id,
          })),
        related_notes: related,
      },
      next_exercise_id: null,
      confidence: 0.85,
      mode: "editorial_fallback",
    };
  }

  // Default RAG-grounded Tutor / Sakubun fallback
  const top = ragCards[0];
  const summaryLines = ragCards
    .slice(0, 3)
    .map((c) => `• ${c.title}${c.reading ? ` (${c.reading})` : ""} [N${c.jlpt_level}]: ${c.summary_id}`)
    .join("\n");

  return {
    feedback_id: feedbackId,
    corrected_ja: top?.example_ja || top?.title || "一緒に練習しましょう！",
    reason_id:
      ragCards.length > 0
        ? `RAG menemukan ${ragCards.length} referensi kurikulum yang relevan:\n${summaryLines}\n\n(Aktifkan GEMINI_API_KEY di Railway Variables agar Gemini 2.5 Flash menyusun penjelasan mendalam & koreksi kalimat bebas dari referensi di atas.)`
        : "Sensei siap membantu! Tulis kalimat bahasa Jepangmu untuk dikoreksi atau tanyakan pola Bunpou/Kanji JLPT N5–N1.",
    source_ids: ragIds.length > 0 ? ragIds : ["AI-Sensei-RAG"],
    rag_sources: ragCards,
    next_exercise_id: null,
    confidence: 0.89,
    mode: "editorial_fallback",
  };
}

export async function POST(request: Request) {
  const rl = checkRateLimit("api:sensei", request, 30, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Terlalu banyak permintaan ke AI Sensei. Coba lagi dalam ${rl.retryAfterSec} detik.` },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }
  try {
    const body = (await request.json()) as SenseiRequestBody;
    if (!body?.prompt || typeof body.prompt !== "string" || body.prompt.trim().length === 0) {
      return NextResponse.json({ error: "Prompt tidak boleh kosong." }, { status: 422 });
    }

    if (body.prompt.length > 8000 || JSON.stringify(body).length > 32000) {
      return NextResponse.json({error:"Pesan atau konteks terlalu panjang."},{status:413});
    }
    if (body.history !== undefined && (!Array.isArray(body.history) ||
        body.history.some(h=>!h || typeof h.text!=="string" || !["user","assistant"].includes(h.role)))) {
      return NextResponse.json({error:"Riwayat percakapan tidak valid."},{status:400});
    }
    const jft = body.contextType === "jft_review" ? tutorContext(body.questionId, body.picked) : null;
    if (body.contextType === "jft_review" && (!jft || body.prompt.length > 400)) {
      return NextResponse.json({ error: "Soal, jawaban, atau pertanyaan tidak valid." }, { status: 422 });
    }
    const interview = body.contextType === "im_interview"
      ? interviewContext(body.questionId, body.scenario, body.prompt) : null;
    if (body.contextType === "im_interview" && !interview) {
      return NextResponse.json({ error: "Pertanyaan, bahasa atau jawaban tidak valid." }, { status: 422 });
    }
    const targetLevel = body.targetLevel ?? 4;
    const ragQuery = body.deepExplainContext
      ? `${body.deepExplainContext.title} ${body.deepExplainContext.reading ?? ""} ${body.deepExplainContext.meaningId}`
      : `${body.scenario ?? ""} ${body.prompt}`.trim();
    const { cards: ragCards, promptBlock: ragBlock } = jft || interview ? { cards: [], promptBlock: "" } : retrieveCurriculumContext(
      ragQuery,
      targetLevel,
      6
    );

    const fallback = () => NextResponse.json(interview ? { mode: "guide", reason_id: interview.tip } : jft
      ? { mode: "bank", reason_id: jft.explanation }
      : buildEditorialFallback(body, ragCards));
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return fallback();
    }
    const denied = await checkAiBudget();
    if (denied) return denied;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000);

    try {
      const modeInstruction =
        body.contextType === "roleplay"
          ? `MODE ROLEPLAY KAIWA (Skenario: ${body.scenario || "Kehidupan di Jepang"}, Target JLPT N${targetLevel}):
- Berperanlah sebagai lawan bicara orang Jepang yang ramah (gunakan kosakata setara N${targetLevel}).
- Kembalikan JSON: {"corrected_ja": "koreksi kalimat siswa (jika ada kesalahan, atau tulis kalimat alami)", "reason_id": "umpan balik singkat 1-2 kalimat dalam bahasa Indonesia", "roleplay_reply_ja": "balasan percakapan berikutnya dalam bahasa Jepang", "roleplay_reply_id": "terjemahan balasan dalam bahasa Indonesia", "confidence": 0.95}.`
          : body.contextType === "sakubun"
            ? `MODE KOREKSI SAKUBUN / KALIMAT (Target JLPT N${targetLevel}):
- Evaluasi partikel, konjugasi, kealamian, dan tingkat kesopanan (です/ます vs biasa).
- Kembalikan JSON: {"corrected_ja": "kalimat bahasa Jepang yang sudah diperbaiki (lengkap)", "reason_id": "penjelasan detail kesalahan dan perbaikannya dalam bahasa Indonesia", "confidence": 0.95}.`
            : body.contextType === "deep_explain" && body.deepExplainContext
              ? `MODE PENJELASAN VERSI LUAS AI + RAG (${body.deepExplainContext.itemKind.toUpperCase()} JLPT N${targetLevel}):
- Item yang dijelaskan: ${body.deepExplainContext.title} | Bacaan: ${body.deepExplainContext.reading || "-"} | Arti: ${body.deepExplainContext.meaningId} | Info tambahan: ${body.deepExplainContext.extra || "-"}.
- Jelaskan secara LUAS, MENDALAM, dan PRAKTIS dalam bahasa Indonesia, memanfaatkan REFERENSI KURIKULUM RAG di bawah (kata turunan/jukugo, pola bunpou terkait, dan pemakaian di Jepang).
- Kembalikan JSON valid persis format ini:
{
  "corrected_ja": "${body.deepExplainContext.title}",
  "reason_id": "ringkasan 1 kalimat",
  "deep_explain": {
    "overview_id": "Penjelasan lengkap (3-5 kalimat): makna inti, logika/asal-usul, dan pemakaian nyata di kehidupan/kerja Jepang",
    "nuance_and_usage_id": "Nuansa kesopanan (kasual vs sopan/kerja), kolokasi alami, dan perbedaan dengan kata/kanji/pola yang sering tertukar",
    "mnemonic_or_tip_id": "Trik cepat hafal / cerita mnemonik kreatif dalam bahasa Indonesia",
    "examples": [
      {"situation": "Sehari-hari (Kasual/Teman)", "ja": "...", "reading": "hiragana lengkap", "id": "arti Indonesia"},
      {"situation": "Sopan / Tempat Kerja Jepang", "ja": "...", "reading": "hiragana lengkap", "id": "arti Indonesia"},
      {"situation": "Konteks Ujian JLPT N${targetLevel}", "ja": "...", "reading": "hiragana lengkap", "id": "arti Indonesia"}
    ],
    "related_notes": ["Kata majemuk / kolokasi / pola terkait 1 + artinya", "Terkait 2 + artinya", "Terkait 3 + artinya"]
  },
  "confidence": 0.96
}`
            : body.contextType === "adaptive_quiz"
              ? `MODE GENERATOR SOAL ADAPTIF (Target JLPT N${targetLevel}):
- Buat 3 soal pilihan ganda (masing-masing 3 opsi) yang 100% berdasar pada REFERENSI KURIKULUM RAG di bawah.
- Kembalikan JSON: {"corrected_ja": "judul singkat paket latihan dalam bahasa Jepang", "reason_id": "ringkasan 1 kalimat fokus latihan dalam bahasa Indonesia", "quiz_items": [{"prompt_ja": "...", "prompt_id": "...", "options": ["A", "B", "C"], "correct_index": 0, "explanation_id": "..."}], "confidence": 0.95}.`
              : `MODE TUTOR KURIKULUM RAG (Target JLPT N${targetLevel}):
- Jawab SINGKAT, akurat, ramah dalam bahasa Indonesia, mengutamakan referensi kurikulum RAG di bawah agar sesuai level N${targetLevel} dan tidak berhalusinasi.
- Kembalikan JSON: {"corrected_ja": "contoh kalimat atau koreksi bahasa Jepang yang akurat", "reason_id": "penjelasan jelas dalam bahasa Indonesia + sebutkan pola/kosakata dari referensi", "confidence": 0.95}.`;

      const historyBlock =
        body.history && body.history.length > 0
          ? `\nRIWAYAT PERCAKAPAN SEBELUMNYA:\n${body.history
              .slice(-6)
              .map((h) => `${h.role === "user" ? "Siswa" : "Sensei"}: ${h.text}`)
              .join("\n")}\n`
          : "";

      const extraCtx = body.kanjiContext
        ? `\nKonteks Kanji: ${JSON.stringify(body.kanjiContext)}`
        : body.bunpouContext
          ? `\nKonteks Bunpou: ${JSON.stringify(body.bunpouContext)}`
          : body.careerContext
            ? `\nKonteks Karier/Wawancara: ${JSON.stringify(body.careerContext)}`
            : "";

      const fullPrompt = interview ? interview.prompt : jft ? tutorPrompt(jft, body.prompt.trim()) : [
        "Kamu adalah AI Sensei bahasa Jepang berbasis RAG untuk pelajar Indonesia.",
        modeInstruction,
        "\nREFERENSI KURIKULUM TERVERIFIKASI (RAG):",
        ragBlock || "(Tidak ada entri khusus, gunakan standar JLPT resmi.)",
        extraCtx,
        historyBlock,
        `\nINPUT SISWA: ${body.prompt}`,
        "\nKembalikan HANYA JSON valid tanpa markdown fence.",
      ].join("\n");

      const modelName = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelName)}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text:
              "Dalam penjelasan berbahasa Indonesia, gunakan bahasa sederhana sesuai tingkat siswa. Jelaskan istilah Jepang saat pertama muncul, misalnya tata bahasa (文法・Bunpou). Pertahankan nama Onyomi dan Kunyomi. Jangan ubah format jawaban yang diminta.\n" + fullPrompt
            }] }],
            generationConfig: {
              temperature: 0.35,
              maxOutputTokens: body.contextType === "deep_explain" ? 1300 : 900,
              responseMimeType: "application/json",
            },
          }),
        }
      );

      clearTimeout(timeoutId);

      if (!geminiRes.ok) {
        return fallback();
      }

      const data = (await geminiRes.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) {
        return fallback();
      }

      const parsed = JSON.parse(rawText) as {
        corrected_ja?: string;
        reason_id?: string;
        roleplay_reply_ja?: string;
        roleplay_reply_id?: string;
        quiz_items?: AdaptiveQuizItem[];
        deep_explain?: DeepExplainResult;
        confidence?: number;
      };

      if (interview) {
        if (typeof parsed.reason_id !== "string" || !parsed.reason_id.trim()) return fallback();
        return NextResponse.json({
          mode: "gemini",
          reason_id: parsed.reason_id.trim(),
          corrected_ja: body.scenario === "ja" && typeof parsed.corrected_ja === "string" ? parsed.corrected_ja.trim() : "",
        });
      }
      if (jft) {
        if (typeof parsed.reason_id !== "string" || !parsed.reason_id.trim()) return fallback();
        return NextResponse.json({ mode: "gemini", reason_id: parsed.reason_id.trim() });
      }
      const response: SenseiStructuredResponse = {
        feedback_id: `gem-${Date.now()}`,
        corrected_ja: parsed.corrected_ja ?? "",
        reason_id: parsed.reason_id ?? "Penjelasan tidak tersedia.",
        roleplay_reply_ja: parsed.roleplay_reply_ja,
        roleplay_reply_id: parsed.roleplay_reply_id,
        quiz_items: Array.isArray(parsed.quiz_items) ? parsed.quiz_items : undefined,
        deep_explain: parsed.deep_explain,
        source_ids:
          ragCards.length > 0 ? ragCards.map((c) => c.id) : ["AI-Sensei-JLPT"],
        rag_sources: ragCards,
        next_exercise_id: null,
        confidence: typeof parsed.confidence === "number" ? parsed.confidence : 0.92,
        mode: "gemini",
      };

      return NextResponse.json(response);
    } catch {
      clearTimeout(timeoutId);
      return fallback();
    }
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }
}
