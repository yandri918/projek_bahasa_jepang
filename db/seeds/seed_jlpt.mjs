#!/usr/bin/env node
/**
 * AI Sensei — JLPT N5–N1 & KanjiVG Seeder (Zero-dependency Node.js >= 18)
 *
 * Fetches:
 *   1. JLPT N5–N1 Kanji metadata from kanjiapi.dev (KANJIDIC2)
 *   2. Ordered SVG stroke paths from KanjiVG (CC BY-SA 3.0) for the Kanji Canvas
 *   3. JLPT N5–N1 Vocabulary from jlpt-vocab-api (optional, enabled by default)
 *
 * Usage:
 *   node db/seeds/seed_jlpt.mjs --levels 5 --limit 5 --output-sql db/seeds/sample_n5_seed.sql
 *   node db/seeds/seed_jlpt.mjs --levels 5,4,3,2,1 --output-sql db/seeds/jlpt_n5_n1_seed.sql
 *
 * Optional direct Supabase upsert (uses env vars, never hardcode keys):
 *   SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... node db/seeds/seed_jlpt.mjs --levels 5 --supabase
 */

import fs from "node:fs";
import path from "node:path";

const KANJI_API_BASE = "https://kanjiapi.dev/v1";
const KANJIVG_RAW_BASE =
  "https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji";
const VOCAB_API_BASE = "https://jlpt-vocab-api.vercel.app/api/words";

function parseArgs(argv) {
  const opts = {
    levels: [5, 4, 3, 2, 1],
    limit: null,
    skipVocab: false,
    skipKanjiVG: false,
    concurrency: 5,
    outputSql: "db/seeds/jlpt_n5_n1_seed.sql",
    supabase: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--levels" && argv[i + 1]) {
      opts.levels = argv[++i]
        .split(",")
        .map((n) => Number.parseInt(n.trim(), 10))
        .filter((n) => n >= 1 && n <= 5);
    } else if (arg === "--limit" && argv[i + 1]) {
      opts.limit = Number.parseInt(argv[++i], 10);
    } else if (arg === "--concurrency" && argv[i + 1]) {
      opts.concurrency = Math.max(1, Number.parseInt(argv[++i], 10));
    } else if (arg === "--output-sql" && argv[i + 1]) {
      opts.outputSql = argv[++i];
    } else if (arg === "--skip-vocab") {
      opts.skipVocab = true;
    } else if (arg === "--skip-kanjivg") {
      opts.skipKanjiVG = true;
    } else if (arg === "--supabase") {
      opts.supabase = true;
    }
  }
  return opts;
}

async function fetchWithRetry(url, retries = 3) {
  let lastErr;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "AI-Sensei-JLPT-Seeder/1.1" },
      });
      if (res.status === 404) return res;
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} for ${url}`);
      }
      return res;
    } catch (err) {
      lastErr = err;
      if (attempt < retries) {
        await new Promise((r) => setTimeout(r, 400 * attempt));
      }
    }
  }
  throw lastErr;
}

async function fetchJson(url) {
  const res = await fetchWithRetry(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return res.json();
}

async function fetchKanjiVGStrokes(character) {
  const hex = character.codePointAt(0).toString(16).padStart(5, "0");
  const url = `${KANJIVG_RAW_BASE}/${hex}.svg`;
  const res = await fetchWithRetry(url);
  if (!res.ok) {
    return { svgPaths: [], radical: null, components: [] };
  }
  const svg = await res.text();

  // Extract ordered <path ... d="..." .../> elements
  const pathRegex = /<path\b([^>]*)\/?>/g;
  const svgPaths = [];
  let match;
  let order = 1;
  while ((match = pathRegex.exec(svg)) !== null) {
    const attrs = match[1];
    const dMatch = /\bd="([^"]+)"/.exec(attrs);
    if (!dMatch) continue;
    const typeMatch = /\bkvg:type="([^"]+)"/.exec(attrs);
    svgPaths.push({
      order: order++,
      d: dMatch[1],
      type: typeMatch ? typeMatch[1] : null,
    });
  }

  // Extract main radical and unique components from kvg:element attributes
  const radicalMatch = /kvg:radical="general"[^>]*kvg:element="([^"]+)"|kvg:element="([^"]+)"[^>]*kvg:radical="general"/.exec(svg);
  const radical = radicalMatch ? (radicalMatch[1] || radicalMatch[2]) : null;

  const compSet = new Set();
  const elemRegex = /kvg:element="([^"]+)"/g;
  while ((match = elemRegex.exec(svg)) !== null) {
    if (match[1] !== character) {
      compSet.add(match[1]);
    }
  }

  return {
    svgPaths,
    radical,
    components: Array.from(compSet),
  };
}

async function mapWithConcurrency(items, concurrency, fn) {
  const results = new Array(items.length);
  let nextIdx = 0;

  async function worker() {
    while (nextIdx < items.length) {
      const idx = nextIdx++;
      results[idx] = await fn(items[idx], idx);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(concurrency, items.length) }, () => worker())
  );
  return results;
}

function sqlLiteral(val) {
  if (val === null || val === undefined) return "null";
  if (typeof val === "number") return String(val);
  if (typeof val === "boolean") return val ? "true" : "false";
  return `'${String(val).replace(/'/g, "''")}'`;
}

function sqlTextArray(arr) {
  if (!arr || arr.length === 0) return "'{}'::text[]";
  return `array[${arr.map(sqlLiteral).join(", ")}]::text[]`;
}

function sqlJsonb(obj) {
  return `${sqlLiteral(JSON.stringify(obj))}::jsonb`;
}

function buildKanjiUpsertSql(rows) {
  if (rows.length === 0) return "";
  const lines = [
    "-- ============================================================================",
    `-- Kanji JLPT Seed (${rows.length} rows)`,
    "-- ============================================================================",
  ];

  for (const r of rows) {
    lines.push(
      `insert into public.kanji (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)` +
        `\nvalues (${sqlLiteral(r.character)}, ${r.jlpt_level}, ${sqlLiteral(r.grade)}, ${r.stroke_count}, ${sqlLiteral(r.radical)}, ${sqlTextArray(r.components)}, ${sqlTextArray(r.onyomi)}, ${sqlTextArray(r.kunyomi)}, ${sqlTextArray(r.meanings_en)}, ${sqlJsonb(r.svg_paths)}, 'KANJIDIC2+KanjiVG', 'CC BY-SA 3.0')` +
        `\non conflict (character) do update set` +
        `\n  jlpt_level = excluded.jlpt_level,` +
        `\n  grade = excluded.grade,` +
        `\n  stroke_count = excluded.stroke_count,` +
        `\n  radical = coalesce(excluded.radical, public.kanji.radical),` +
        `\n  components = excluded.components,` +
        `\n  onyomi = excluded.onyomi,` +
        `\n  kunyomi = excluded.kunyomi,` +
        `\n  meanings_en = excluded.meanings_en,` +
        `\n  svg_paths = excluded.svg_paths,` +
        `\n  updated_at = now();`
    );
  }
  return lines.join("\n\n") + "\n";
}

function buildVocabUpsertSql(rows) {
  if (rows.length === 0) return "";
  const lines = [
    "-- ============================================================================",
    `-- Vocabulary JLPT Seed (${rows.length} rows)`,
    "-- ============================================================================",
  ];

  for (const r of rows) {
    lines.push(
      `insert into public.vocab (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)` +
        `\nvalues (${sqlLiteral(r.external_id)}, ${r.jlpt_level}, ${sqlLiteral(r.word)}, ${sqlLiteral(r.reading)}, ${sqlLiteral(r.romaji)}, ${sqlTextArray(r.meanings_en)}, 'jlpt-vocab-api/JMdict', 'CC BY-SA 4.0')` +
        `\non conflict (external_id) do update set` +
        `\n  jlpt_level = excluded.jlpt_level,` +
        `\n  word = excluded.word,` +
        `\n  reading = excluded.reading,` +
        `\n  romaji = excluded.romaji,` +
        `\n  meanings_en = excluded.meanings_en,` +
        `\n  updated_at = now();`
    );
  }
  return lines.join("\n\n") + "\n";
}

async function upsertToSupabase(table, rows, conflictColumn) {
  const baseUrl = process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!baseUrl || !serviceKey) {
    throw new Error(
      "SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY environment variables are required for --supabase mode."
    );
  }

  const batchSize = 100;
  for (let i = 0; i < rows.length; i += batchSize) {
    const batch = rows.slice(i, i + batchSize);
    const res = await fetch(
      `${baseUrl.replace(/\/$/, "")}/rest/v1/${table}?on_conflict=${conflictColumn}`,
      {
        method: "POST",
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          "Content-Type": "application/json",
          Prefer: "resolution=merge-duplicates",
        },
        body: JSON.stringify(batch),
      }
    );
    if (!res.ok) {
      const body = await res.text();
      throw new Error(`Supabase upsert failed on ${table}: HTTP ${res.status} - ${body}`);
    }
  }
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  console.log("Seeding JLPT levels:", opts.levels.map((l) => `N${l}`).join(", "));

  const kanjiRows = [];
  const vocabRows = [];

  // 1. Fetch Kanji + KanjiVG per JLPT level
  for (const level of opts.levels) {
    console.log(`\n[N${level}] Fetching kanji list from kanjiapi.dev...`);
    const list = await fetchJson(`${KANJI_API_BASE}/kanji/jlpt-${level}`);
    const selected = opts.limit ? list.slice(0, opts.limit) : list;
    console.log(`[N${level}] Processing ${selected.length} of ${list.length} kanji...`);

    const detailed = await mapWithConcurrency(
      selected,
      opts.concurrency,
      async (ch) => {
        const info = await fetchJson(
          `${KANJI_API_BASE}/kanji/${encodeURIComponent(ch)}`
        );
        const vg = opts.skipKanjiVG
          ? { svgPaths: [], radical: null, components: [] }
          : await fetchKanjiVGStrokes(ch);

        return {
          character: info.kanji,
          jlpt_level: level,
          grade: info.grade ?? null,
          stroke_count: info.stroke_count,
          radical: vg.radical,
          components: vg.components,
          onyomi: info.on_readings ?? [],
          kunyomi: info.kun_readings ?? [],
          meanings_en: info.meanings ?? [],
          svg_paths: vg.svgPaths,
        };
      }
    );

    kanjiRows.push(...detailed);
    console.log(
      `[N${level}] Done: ${detailed.length} kanji (with KanjiVG stroke paths: ${detailed.filter((k) => k.svg_paths.length > 0).length}).`
    );

    // 2. Fetch Vocab per JLPT level
    if (!opts.skipVocab) {
      try {
        const limitParam = opts.limit ? `&limit=${opts.limit}` : "&limit=2000";
        console.log(`[N${level}] Fetching vocabulary from jlpt-vocab-api...`);
        const vocabRes = await fetchJson(
          `${VOCAB_API_BASE}?level=${level}${limitParam}`
        );
        const words = Array.isArray(vocabRes) ? vocabRes : vocabRes.words ?? [];
        const sliced = opts.limit ? words.slice(0, opts.limit) : words;

        sliced.forEach((w, idx) => {
          const word = w.word || w.furigana || "";
          const reading = w.furigana || w.word || "";
          if (!word) return;
          vocabRows.push({
            external_id: `jlpt-n${level}-${idx + 1}-${word}`,
            jlpt_level: level,
            word,
            reading,
            romaji: w.romaji ?? null,
            meanings_en: w.meaning
              ? String(w.meaning)
                  .split(/[;,]/)
                  .map((s) => s.trim())
                  .filter(Boolean)
              : [],
          });
        });
        console.log(`[N${level}] Done: ${sliced.length} vocab items.`);
      } catch (err) {
        console.warn(`[N${level}] Vocab fetch skipped due to error: ${err.message}`);
      }
    }
  }

  if (opts.supabase) {
    console.log("\nUpserting directly to Supabase...");
    await upsertToSupabase("kanji", kanjiRows, "character");
    if (vocabRows.length > 0) {
      await upsertToSupabase("vocab", vocabRows, "external_id");
    }
    console.log("Supabase upsert complete!");
  } else {
    const outPath = path.resolve(opts.outputSql);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    const sqlContent = [
      `-- Generated by db/seeds/seed_jlpt.mjs on ${new Date().toISOString()}`,
      "begin;",
      buildKanjiUpsertSql(kanjiRows),
      buildVocabUpsertSql(vocabRows),
      "commit;",
    ].join("\n");

    fs.writeFileSync(outPath, sqlContent, "utf8");
    console.log(`\nWrote SQL seed file: ${outPath}`);
    console.log(`Total: ${kanjiRows.length} kanji, ${vocabRows.length} vocab.`);
  }
}

main().catch((err) => {
  console.error("Seeder failed:", err);
  process.exit(1);
});
