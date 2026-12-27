import { NextResponse } from "next/server";
import { retrieveCurriculumContext } from "@/lib/ragRetriever";
import { checkRateLimit } from "@/lib/rateLimit";
import { consumeAiDailyQuota } from "@/lib/aiQuota";
import type { RagSourceCard } from "@/types/learning";

export interface ScannedWordItem {
  word: string;
  reading: string;
  romaji: string;
  pos: string;
  jlpt: string;
  meaning_id: string;
  deep_explanation_id: string;
  example_ja: string;
  example_reading: string;
  example_id: string;
}

export interface ScannedKanjiItem {
  character: string;
  onyomi: string;
  kunyomi: string;
  meaning_id: string;
  mnemonic_id: string;
}

export interface ScanKanjiResponse {
  detected_ja: string;
  reading_hiragana: string;
  romaji: string;
  translation_id: string;
  context_note_id: string;
  words: ScannedWordItem[];
  kanji_breakdown: ScannedKanjiItem[];
  rag_sources: RagSourceCard[];
  mode: "gemini_vision" | "fallback";
}

const ALLOWED_MIMES = new Set(["image/jpeg", "image/png", "image/webp"]);
const MAX_BASE64_LEN = 6_000_000;

function extractJsonObject(raw: string): Record<string, unknown> | null {
  const cleaned = raw.replace(/```json\s*/gi, "").replace(/```/g, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    return JSON.parse(cleaned.slice(start, end + 1)) as Record<string, unknown>;
  } catch {
    return null;
  }
}

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(req: Request) {
  const rl = checkRateLimit("api:scan-kanji", req, 15, 60_000);
  if (!rl.allowed) {
    return NextResponse.json(
      { error: `Batas pemindaian sementara tercapai. Coba lagi dalam ${rl.retryAfterSec} detik.` },
      { status: 429, headers: { "Retry-After": String(rl.retryAfterSec) } }
    );
  }
  const quota = await consumeAiDailyQuota();
  if (!quota.allowed) {
    return NextResponse.json(
      {
        error: `Kuota Scan Kanji & AI harianmu sudah habis (${quota.used}/${quota.limit} untuk paket ${quota.plan.toUpperCase()}). Upgrade paket di halaman Akun untuk kuota lebih besar.`,
        code: "AI_QUOTA_EXCEEDED",
      },
      { status: 429 }
    );
  }
  try {
    const body = (await req.json()) as {
      imageBase64?: string;
      mimeType?: string;
      focusHint?: string;
    };

    const inputStr = (body.imageBase64 || "").trim();
    const dataUrlMatch = inputStr.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,([\s\S]+)$/);
    const detectedMime = dataUrlMatch ? dataUrlMatch[1].toLowerCase() : null;
    const rawBase64 = (dataUrlMatch ? dataUrlMatch[2] : inputStr).replace(/\s+/g, "");
    const mimeType = (detectedMime || body.mimeType || "image/jpeg").toLowerCase();
    const focusHint = (body.focusHint || "").trim();

    if (!rawBase64 || rawBase64.length < 32) {
      return NextResponse.json(
        { error: "Gambar kosong atau belum tertangkap sempurna. Coba foto ulang." },
        { status: 400 }
      );
    }
    if (!ALLOWED_MIMES.has(mimeType)) {
      return NextResponse.json(
        { error: "Format gambar harus JPEG, PNG, atau WebP." },
        { status: 400 }
      );
    }
    if (rawBase64.length > MAX_BASE64_LEN) {
      return NextResponse.json(
        { error: "Ukuran gambar terlalu besar (maksimal ~4 MB)." },
        { status: 413 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY belum terkonfigurasi di server." },
        { status: 503 }
      );
    }

    const primaryModel = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";
    const candidateModels = Array.from(
      new Set([primaryModel, "gemini-3.5-flash-lite", "gemini-2.5-flash-lite", "gemini-2.0-flash"])
    );

    const prompt = `Kamu adalah AI Sensei ahli OCR Kanji & pengajar bahasa Jepang untuk pelajar Indonesia.
Bacalah semua teks bahasa Jepang / Kanji yang paling utama dan jelas pada gambar ini.${
      focusHint ? `\nCatatan fokus pengguna: ${focusHint}` : ""
    }

Kembalikan HANYA JSON VALID dengan struktur persis berikut:
{
  "detected_ja": "Teks Jepang/Kanji lengkap yang terbaca dari gambar (jika tidak ada teks Jepang, tulis 'Tidak terdeteksi teks Jepang')",
  "reading_hiragana": "Cara baca Hiragana lengkap dari detected_ja",
  "romaji": "Cara baca Romaji lengkap",
  "translation_id": "Terjemahan Bahasa Indonesia yang akurat dan natural",
  "context_note_id": "Penjelasan konteks praktis di Jepang (misal: rambu larangan, label produk, menu makanan, dokumen resmi, papan stasiun, dll.) serta nuansa pemakaiannya",
  "words": [
    {
      "word": "kata penting dari gambar",
      "reading": "hiragana",
      "romaji": "romaji",
      "pos": "Kata Benda / Kata Kerja / Kata Sifat / Ungkapan",
      "jlpt": "N5/N4/N3/N2/N1",
      "meaning_id": "arti Indonesia",
      "deep_explanation_id": "penjelasan lanjutan pemakaian kata ini di kehidupan sehari-hari atau kerja di Jepang",
      "example_ja": "1 contoh kalimat Jepang memakai kata ini",
      "example_reading": "hiragana contoh kalimat",
      "example_id": "terjemahan contoh kalimat"
    }
  ],
  "kanji_breakdown": [
    {
      "character": "1 huruf Kanji tunggal",
      "onyomi": "bacaan onyomi (katakana)",
      "kunyomi": "bacaan kunyomi (hiragana)",
      "meaning_id": "arti dasar kanji ini",
      "mnemonic_id": "trik singkat mengingat bentuk & makna kanji ini dalam bahasa Indonesia"
    }
  ]
}
Sertakan maksimal 6 kata penting dalam "words" dan maksimal 6 huruf Kanji utama dalam "kanji_breakdown".`;

    let lastStatus = 502;
    let lastReason = "Gagal menghubungi Gemini Vision.";
    let parsed: Record<string, unknown> | null = null;

    for (const model of candidateModels) {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`;

      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          const geminiRes = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [
                {
                  role: "user",
                  parts: [
                    { text: prompt },
                    {
                      inlineData: {
                        mimeType,
                        data: rawBase64,
                      },
                    },
                  ],
                },
              ],
              generationConfig: {
                temperature: 0.2,
                maxOutputTokens: 3072,
                responseMimeType: "application/json",
              },
            }),
          });

          if (geminiRes.ok) {
            const json = (await geminiRes.json()) as {
              candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
            };
            const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
            const obj = extractJsonObject(rawText);
            if (obj && typeof obj.detected_ja === "string") {
              parsed = obj;
              break;
            }
            lastStatus = 422;
            lastReason = "Hasil bacaan AI tidak lengkap. Coba foto lebih dekat & terang.";
            break;
          }

          lastStatus = geminiRes.status;
          const errText = await geminiRes.text();
          lastReason = `Status ${geminiRes.status}: ${errText.slice(0, 140)}`;

          // Jika 503/429 (sementara sibuk), tunggu sebentar lalu retry sekali
          if ((geminiRes.status === 503 || geminiRes.status === 429) && attempt === 0) {
            await sleep(700);
            continue;
          }
          // Jika 404 (model tidak tersedia), langsung pindah ke model cadangan berikutnya
          break;
        } catch {
          lastStatus = 502;
          lastReason = "Koneksi ke server Gemini Vision terputus sementara.";
          if (attempt === 0) {
            await sleep(500);
            continue;
          }
        }
      }

      if (parsed) break;
    }

    if (!parsed) {
      const friendly =
        lastStatus === 429
          ? "Kuota permintaan Gemini sedang penuh sementara (429). Tunggu beberapa detik lalu klik Scan Ulang."
          : lastStatus === 503
            ? "Server Gemini Vision sedang sibuk (503). Klik tombol Scan Ulang beberapa detik lagi."
            : `Gemini Vision tidak dapat memproses foto ini (${lastReason}). Coba foto ulang lebih jelas.`;
      return NextResponse.json({ error: friendly }, { status: lastStatus >= 400 ? lastStatus : 502 });
    }

    const detectedJa = String(parsed.detected_ja);
    const rag = retrieveCurriculumContext(detectedJa, 4, 6);

    const response: ScanKanjiResponse = {
      detected_ja: detectedJa,
      reading_hiragana: String(parsed.reading_hiragana || ""),
      romaji: String(parsed.romaji || ""),
      translation_id: String(parsed.translation_id || ""),
      context_note_id: String(parsed.context_note_id || ""),
      words: Array.isArray(parsed.words) ? (parsed.words as ScannedWordItem[]).slice(0, 8) : [],
      kanji_breakdown: Array.isArray(parsed.kanji_breakdown)
        ? (parsed.kanji_breakdown as ScannedKanjiItem[]).slice(0, 8)
        : [],
      rag_sources: rag.cards,
      mode: "gemini_vision",
    };

    return NextResponse.json(response);
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan saat memproses gambar. Silakan coba lagi." },
      { status: 500 }
    );
  }
}
