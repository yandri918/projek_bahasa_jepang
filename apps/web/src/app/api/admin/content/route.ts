import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

type ContentKind = "bunpou" | "kotoba" | "kanji";

interface AdminWritePayload {
  kind: ContentKind;
  action?: "upsert" | "toggle_publish";
  data: Record<string, unknown>;
}

function getServiceClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) return null;
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function sanitizeSlug(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 48);
}

export async function GET() {
  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
  return NextResponse.json({
    supabaseAdminReady: configured,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AdminWritePayload;
    if (!body?.kind || !body?.data) {
      return NextResponse.json({ error: "Payload tidak lengkap." }, { status: 422 });
    }

    const sb = getServiceClient();
    if (!sb) {
      return NextResponse.json(
        {
          savedToSupabase: false,
          message:
            "SUPABASE_SERVICE_ROLE_KEY belum diisi di apps/web/.env.local. Materi tetap divalidasi dan siap diekspor sebagai SQL.",
        },
        { status: 200 }
      );
    }

    if (body.kind === "bunpou") {
      const d = body.data;
      const pattern = String(d.pattern ?? "").trim();
      const meaningId = String(d.meaning_id ?? "").trim();
      const jlptLevel = Number(d.jlpt_level ?? 5);
      if (!pattern || !meaningId || jlptLevel < 1 || jlptLevel > 5) {
        return NextResponse.json(
          { error: "Pola, arti bahasa Indonesia, dan level JLPT (1-5) wajib diisi." },
          { status: 422 }
        );
      }

      const externalId =
        String(d.external_id ?? "").trim() ||
        `cms-n${jlptLevel}-${sanitizeSlug(meaningId) || Date.now()}`;

      const row = {
        external_id: externalId,
        jlpt_level: jlptLevel,
        pattern,
        formation: String(d.formation ?? "").trim(),
        politeness_level: String(d.politeness_level ?? "polite"),
        meaning_id: meaningId,
        meaning_en: String(d.meaning_en ?? "").trim(),
        explanation_id: String(d.explanation_id ?? "").trim(),
        examples: Array.isArray(d.examples) ? d.examples : [],
        confused_with: Array.isArray(d.confused_with) ? d.confused_with : [],
        source: String(d.source ?? "Admin-CMS"),
        license: String(d.license ?? "Internal-Editorial"),
        is_published: Boolean(d.is_published ?? true),
      };

      const { error } = await sb
        .from("grammar_points")
        .upsert(row, { onConflict: "external_id" });

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      await sb.from("audit_events").insert({
        action: "admin_upsert_bunpou",
        target_table: "grammar_points",
        target_id: externalId,
        reason: "Admin CMS without coding",
      });

      return NextResponse.json({ savedToSupabase: true, id: externalId });
    }

    if (body.kind === "kotoba") {
      const items = Array.isArray(body.data.items)
        ? (body.data.items as Array<Record<string, unknown>>)
        : [body.data];

      const rows = items.map((item, idx) => {
        const word = String(item.word ?? "").trim();
        const reading = String(item.reading ?? word).trim();
        const jlptLevel = Number(item.jlpt_level ?? 5);
        const externalId =
          String(item.external_id ?? "").trim() ||
          `cms-v-n${jlptLevel}-${Date.now()}-${idx}`;
        return {
          external_id: externalId,
          jlpt_level: jlptLevel,
          word,
          reading,
          romaji: String(item.romaji ?? "").trim() || null,
          part_of_speech: Array.isArray(item.part_of_speech) ? item.part_of_speech : [],
          meanings_id: Array.isArray(item.meanings_id)
            ? item.meanings_id
            : String(item.meanings_id ?? "")
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean),
          meanings_en: Array.isArray(item.meanings_en) ? item.meanings_en : [],
          example_ja: String(item.example_ja ?? "").trim() || null,
          example_reading: String(item.example_reading ?? "").trim() || null,
          example_id: String(item.example_id ?? "").trim() || null,
          source: String(item.source ?? "Admin-CMS"),
          license: String(item.license ?? "Internal-Editorial"),
          is_published: Boolean(item.is_published ?? true),
        };
      });

      const validRows = rows.filter((r) => r.word.length > 0 && r.meanings_id.length > 0);
      if (validRows.length === 0) {
        return NextResponse.json(
          { error: "Minimal 1 baris valid (kata & arti bahasa Indonesia) diperlukan." },
          { status: 422 }
        );
      }

      const { error } = await sb
        .from("vocab")
        .upsert(validRows, { onConflict: "external_id" });

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      await sb.from("audit_events").insert({
        action: "admin_upsert_kotoba",
        target_table: "vocab",
        target_id: `${validRows.length}_rows`,
        reason: "Admin CMS without coding",
      });

      return NextResponse.json({ savedToSupabase: true, count: validRows.length });
    }

    if (body.kind === "kanji") {
      const d = body.data;
      const character = String(d.character ?? "").trim();
      if (!character) {
        return NextResponse.json({ error: "Karakter kanji wajib diisi." }, { status: 422 });
      }

      const meaningsId = String(d.meanings_id ?? "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const similarKanji = String(d.similar_kanji ?? "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      const { error } = await sb
        .from("kanji")
        .update({
          meanings_id: meaningsId,
          mnemonic_id: String(d.mnemonic_id ?? "").trim() || null,
          similar_kanji: similarKanji,
          is_published: Boolean(d.is_published ?? true),
          updated_at: new Date().toISOString(),
        })
        .eq("character", character);

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
      }

      await sb.from("audit_events").insert({
        action: "admin_update_kanji",
        target_table: "kanji",
        target_id: character,
        reason: "Admin CMS mnemonic/meaning curation",
      });

      return NextResponse.json({ savedToSupabase: true, id: character });
    }

    return NextResponse.json({ error: "Jenis konten tidak dikenali." }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Permintaan tidak valid." }, { status: 400 });
  }
}
