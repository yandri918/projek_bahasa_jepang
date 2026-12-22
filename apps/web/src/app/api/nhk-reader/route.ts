import { NextResponse } from "next/server";

export interface NhkReaderVocab {
  word: string;
  reading: string;
  pos: string;
  jlpt: string;
  meaning_id: string;
}

export interface NhkReaderResult {
  easy_ja_furigana: string;
  easy_ja_plain: string;
  original_reading: string;
  translation_id: string;
  context_id: string;
  key_vocab: NhkReaderVocab[];
  grammar_note_id: string;
  mode: "gemini" | "fallback";
}

interface CachedReader {
  fetchedAt: number;
  data: NhkReaderResult;
}

const TWO_DAYS_MS = 48 * 60 * 60 * 1000;
const readerCache = new Map<string, CachedReader>();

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

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      id?: string;
      title?: string;
      description?: string;
      mode?: "standard" | "easy";
    };

    const id = (body.id || "").trim();
    const title = (body.title || "").trim();
    const description = (body.description || "").trim();

    if (!title) {
      return NextResponse.json({ error: "Judul berita diperlukan." }, { status: 400 });
    }

    const cacheKey = id || title;
    const now = Date.now();
    const cached = readerCache.get(cacheKey);
    if (cached && now - cached.fetchedAt < TWO_DAYS_MS) {
      return NextResponse.json(cached.data);
    }

    const apiKey = process.env.GEMINI_API_KEY?.trim();
    const model = process.env.GEMINI_MODEL?.trim() || "gemini-3.5-flash-lite";

    if (apiKey) {
      const prompt = `Kamu adalah pengajar bahasa Jepang profesional untuk pelajar Indonesia.
Diberikan cuplikan berita resmi NHK berikut:
Judul: ${title}
Isi Ringkas: ${description || "(tidak ada deskripsi tambahan)"}

Buat materi belajar berita lengkap dalam format JSON VALID SAJA (tanpa markdown) dengan struktur persis ini:
{
  "easy_ja_furigana": "Tulis ulang berita ini menjadi 3-4 kalimat bergaya NHK News Web Easy (やさしい日本語, level N4-N3, sopan です・ます) dengan furigana dalam kurung setelah setiap kanji, contoh: 台風(たいふう)13号(ごう)が 沖縄(おきなわ)に 近(ちか)づいて います。",
  "easy_ja_plain": "Teks やさしい日本語 yang sama TANPA furigana dalam kurung, agar bisa dibaca bersih oleh Text-to-Speech.",
  "original_reading": "Bacaan hiragana lengkap untuk judul dan ringkasan asli NHK di atas.",
  "translation_id": "Terjemahan lengkap dan natural dalam Bahasa Indonesia.",
  "context_id": "Penjelasan konteks singkat 2 kalimat dalam Bahasa Indonesia agar pelajar paham latar belakang beritanya di Jepang.",
  "key_vocab": [
    { "word": "kata Jepang", "reading": "hiragana", "pos": "Kata Benda / Kata Kerja / Kata Sifat", "jlpt": "N5/N4/N3/N2/N1", "meaning_id": "arti Indonesia" }
  ],
  "grammar_note_id": "Jelaskan 1 pola kalimat berita/jurnalistik yang dipakai di berita ini beserta 1 contoh kalimat singkat."
}
Berikan 6 item dalam key_vocab.`;

      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
        apiKey
      )}`;

      const geminiRes = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 1200,
          },
        }),
      });

      if (geminiRes.ok) {
        const json = (await geminiRes.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const rawText = json.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
        const parsed = extractJsonObject(rawText);

        if (parsed && typeof parsed.easy_ja_furigana === "string") {
          const result: NhkReaderResult = {
            easy_ja_furigana: String(parsed.easy_ja_furigana),
            easy_ja_plain: String(parsed.easy_ja_plain || parsed.easy_ja_furigana),
            original_reading: String(parsed.original_reading || ""),
            translation_id: String(parsed.translation_id || ""),
            context_id: String(parsed.context_id || ""),
            key_vocab: Array.isArray(parsed.key_vocab)
              ? (parsed.key_vocab as NhkReaderVocab[]).slice(0, 8)
              : [],
            grammar_note_id: String(parsed.grammar_note_id || ""),
            mode: "gemini",
          };
          readerCache.set(cacheKey, { fetchedAt: now, data: result });
          return NextResponse.json(result);
        }
      }
    }

    // Fallback aman jika API Gemini sedang tidak tersedia
    const fallback: NhkReaderResult = {
      easy_ja_furigana: `${title}。${description}`,
      easy_ja_plain: `${title}。${description}`,
      original_reading: "Gunakan tombol audio untuk mendengarkan pelafalan berita.",
      translation_id:
        "Ringkasan terjemahan AI sementara tidak tersedia. Silakan klik tombol NHK ↗ untuk membuka artikel asli di situs NHK ONE.",
      context_id:
        "Berita diambil dari RSS resmi NHK News Web (siklus pembaruan otomatis 48 jam).",
      key_vocab: [],
      grammar_note_id:
        "Gaya penulisan berita NHK sering menggunakan bentuk biasa/singkat di judul dan bentuk sopan 〜ています / 〜ます di paragraf isi.",
      mode: "fallback",
    };

    return NextResponse.json(fallback);
  } catch {
    return NextResponse.json({ error: "Gagal memproses reader berita." }, { status: 500 });
  }
}
