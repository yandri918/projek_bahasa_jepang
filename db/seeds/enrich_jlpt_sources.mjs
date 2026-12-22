#!/usr/bin/env node
/**
 * AI Sensei — Multi-Source JLPT Kanji & Kotoba Enrichment Pipeline
 *
 * Merges open-licensed datasets into apps/web/public/data/{kanji,vocab}-n{5..1}.json:
 *   Kanji sources:
 *     1. Existing kanji-n{5..1}.json (preserves KanjiVG paths & existing ID translations)
 *     2. evanclan/OpenJLPT (CC-BY-SA-4.0, Waller/Tanos + KANJIDIC2)
 *     3. orme-jp/jlpt-kanji (MIT, includes native Bahasa Indonesia meanings!)
 *     4. AnchorI/jlpt-kanji-dictionary (modern JLPT N5-N1 Jouyou mapping)
 *     5. davidluzgouveia/kanji-data (MIT, ensures 100% Jouyou coverage)
 *     6. KanjiVG (CC-BY-SA-3.0) for SVG stroke paths of all newly added kanji
 *
 *   Kotoba (Vocab) sources:
 *     1. Existing vocab-n{5..1}.json
 *     2. evanclan/OpenJLPT (CC-BY-SA-4.0, JMdict + Tatoeba examples + POS tags)
 *     3. jamsinclair/open-anki-jlpt-decks (CC-BY, Tanos + community updates)
 *     4. jlpt-vocab-api.vercel.app (full limit=5000, unlocks all N1 words)
 *
 * Usage:
 *   node db/seeds/enrich_jlpt_sources.mjs
 */

import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.resolve("apps/web/public/data");
const KANJIVG_RAW_BASE =
  "https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji";

function parseCSV(text) {
  const rows = [];
  let row = [];
  let cur = "";
  let inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"' && text[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (c === '"') {
        inQ = false;
      } else {
        cur += c;
      }
    } else {
      if (c === '"') {
        inQ = true;
      } else if (c === ",") {
        row.push(cur);
        cur = "";
      } else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        if (row.length || cur) {
          row.push(cur);
          rows.push(row);
        }
        row = [];
        cur = "";
      } else {
        cur += c;
      }
    }
  }
  if (row.length || cur) {
    row.push(cur);
    rows.push(row);
  }
  return rows;
}

async function fetchWithRetry(url, retries = 3) {
  let lastErr;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": "AI-Sensei-Enricher/1.0" },
      });
      if (res.status === 404) return res;
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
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
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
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

  const radicalMatch =
    /kvg:radical="general"[^>]*kvg:element="([^"]+)"|kvg:element="([^"]+)"[^>]*kvg:radical="general"/.exec(
      svg
    );
  const radical = radicalMatch ? radicalMatch[1] || radicalMatch[2] : null;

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

/** Simple Kana -> Romaji helper for entries without romaji */
const KANA_DIGRAPHS = {
  きゃ: "kya", きゅ: "kyu", きょ: "kyo",
  しゃ: "sha", しゅ: "shu", しょ: "sho",
  ちゃ: "cha", ちゅ: "chu", ちょ: "cho",
  にゃ: "nya", にゅ: "nyu", にょ: "nyo",
  ひゃ: "hya", ひゅ: "hyu", ひょ: "hyo",
  みゃ: "mya", みゅ: "myu", みょ: "myo",
  りゃ: "rya", りゅ: "ryu", りょ: "ryo",
  ぎゃ: "gya", ぎゅ: "gyu", ぎょ: "gyo",
  じゃ: "ja", じゅ: "ju", じょ: "jo",
  びゃ: "bya", びゅ: "byu", びょ: "byo",
  ぴゃ: "pya", ぴゅ: "pyu", ぴょ: "pyo",
};

const KANA_SINGLES = {
  あ: "a", い: "i", う: "u", え: "e", お: "o",
  か: "ka", き: "ki", く: "ku", け: "ke", こ: "ko",
  さ: "sa", し: "shi", す: "su", せ: "se", そ: "so",
  た: "ta", ち: "chi", つ: "tsu", て: "te", と: "to",
  な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no",
  は: "ha", ひ: "hi", ふ: "fu", へ: "he", ほ: "ho",
  ま: "ma", み: "mi", む: "mu", め: "me", も: "mo",
  や: "ya", ゆ: "yu", よ: "yo",
  ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro",
  わ: "wa", を: "wo", ん: "n",
  が: "ga", ぎ: "gi", ぐ: "gu", げ: "ge", ご: "go",
  ざ: "za", じ: "ji", ず: "zu", ぜ: "ze", ぞ: "zo",
  だ: "da", ぢ: "ji", づ: "zu", で: "de", ど: "do",
  ば: "ba", び: "bi", ぶ: "bu", べ: "be", ぼ: "bo",
  ぱ: "pa", ぴ: "pi", ぷ: "pu", ぺ: "pe", ぽ: "po",
  ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o",
  ゃ: "ya", ゅ: "yu", ょ: "yo", ー: "-",
};

function toHiragana(str) {
  return str.replace(/[\u30a1-\u30f6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
}

function kanaToRomaji(input) {
  if (!input) return "";
  const hira = toHiragana(input);
  let out = "";
  for (let i = 0; i < hira.length; i++) {
    const ch = hira[i];
    if (ch === "っ") {
      const next2 = hira.slice(i + 1, i + 3);
      const next1 = hira[i + 1];
      const nextRom = KANA_DIGRAPHS[next2] || KANA_SINGLES[next1] || "";
      if (nextRom) out += nextRom[0];
      continue;
    }
    const pair = hira.slice(i, i + 2);
    if (KANA_DIGRAPHS[pair]) {
      out += KANA_DIGRAPHS[pair];
      i++;
      continue;
    }
    if (KANA_SINGLES[ch]) {
      out += KANA_SINGLES[ch];
    } else if (/[a-zA-Z0-9\s\-~～]/.test(ch)) {
      out += ch;
    }
  }
  return out.trim();
}

function stripFuriganaMarkup(text) {
  if (!text) return "";
  // Converts "もうスミスさんに{会|あ}われましたね。" -> "もうスミスさんにあわれましたね。"
  return text.replace(/\{[^|}]+\|([^}]+)\}/g, "$1");
}

function splitMeanings(raw) {
  if (!raw) return [];
  if (Array.isArray(raw)) {
    return raw
      .flatMap((x) => String(x).split(/[;,]/))
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return String(raw)
    .split(/[;,]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

async function enrichKanji() {
  console.log("=== [1/2] ENRICHING KANJI (N5–N1) ===");

  // Load external sources in parallel
  const [orme, anc, kd, oj5, oj4, oj3, oj2, oj1] = await Promise.all([
    fetchJson("https://raw.githubusercontent.com/orme-jp/jlpt-kanji/main/jlpt-kanji.json"),
    fetchJson("https://raw.githubusercontent.com/AnchorI/jlpt-kanji-dictionary/main/jlpt-kanji.json"),
    fetchJson("https://raw.githubusercontent.com/davidluzgouveia/kanji-data/master/kanji-jouyou.json"),
    fetchJson("https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/json/kanji/n5.json"),
    fetchJson("https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/json/kanji/n4.json"),
    fetchJson("https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/json/kanji/n3.json"),
    fetchJson("https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/json/kanji/n2.json"),
    fetchJson("https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/json/kanji/n1.json"),
  ]);

  const ojByChar = new Map();
  const ojLists = { 5: oj5, 4: oj4, 3: oj3, 2: oj2, 1: oj1 };
  for (const lvl of [5, 4, 3, 2, 1]) {
    for (const item of ojLists[lvl]) {
      ojByChar.set(item.character, { ...item, levelNum: lvl });
    }
  }

  const ormeByChar = new Map();
  for (const item of orme) {
    const m = String(item.jlpt || "").match(/[1-5]/);
    ormeByChar.set(item.kanji, { ...item, levelNum: m ? Number(m[0]) : 1 });
  }

  const ancByChar = new Map();
  for (const item of anc) {
    const m = String(item.jlpt || "").match(/[1-5]/);
    ancByChar.set(item.kanji, { ...item, levelNum: m ? Number(m[0]) : 1 });
  }

  // Load existing per-level kanji
  const existingByChar = new Map();
  const prevCounts = {};
  for (const lvl of [5, 4, 3, 2, 1]) {
    const arr = JSON.parse(
      fs.readFileSync(path.join(DATA_DIR, `kanji-n${lvl}.json`), "utf8")
    );
    prevCounts[lvl] = arr.length;
    for (const item of arr) {
      // Enrich radical from OpenJLPT if missing
      const oj = ojByChar.get(item.character);
      if (!item.radical && oj?.radical) {
        item.radical = oj.radical;
      }
      existingByChar.set(item.character, { ...item, jlpt_level: lvl });
    }
  }

  // Determine target level for every kanji across all sources (prefer easiest/highest N-number if in multiple)
  const targetLevel = new Map();
  const registerLevel = (ch, lvl) => {
    if (!ch || ch.length !== 1) return;
    if (!targetLevel.has(ch) || lvl > targetLevel.get(ch)) {
      targetLevel.set(ch, lvl);
    }
  };

  for (const [ch, entry] of existingByChar.entries()) {
    registerLevel(ch, entry.jlpt_level);
  }
  for (const [ch, entry] of ojByChar.entries()) {
    registerLevel(ch, entry.levelNum);
  }
  for (const [ch, entry] of ormeByChar.entries()) {
    registerLevel(ch, entry.levelNum);
  }
  for (const [ch, entry] of ancByChar.entries()) {
    registerLevel(ch, entry.levelNum);
  }
  // Remaining Jouyou kanji from davidluzgouveia/kanji-data
  for (const [ch, info] of Object.entries(kd)) {
    if (!targetLevel.has(ch)) {
      const g = info.grade;
      const lvl = g === 1 ? 5 : g === 2 ? 4 : g <= 4 ? 3 : g <= 6 ? 2 : 1;
      registerLevel(ch, lvl);
    }
  }

  // Find newly added kanji that need KanjiVG stroke paths
  const newChars = [];
  for (const ch of targetLevel.keys()) {
    if (!existingByChar.has(ch)) {
      newChars.push(ch);
    }
  }

  console.log(
    `Found ${newChars.length} new kanji across N5–N1. Fetching KanjiVG SVG stroke paths...`
  );

  const vgMap = new Map();
  await mapWithConcurrency(newChars, 8, async (ch) => {
    const vg = await fetchKanjiVGStrokes(ch);
    vgMap.set(ch, vg);
  });

  const vgFound = Array.from(vgMap.values()).filter((v) => v.svgPaths.length > 0).length;
  console.log(`KanjiVG strokes fetched for ${vgFound}/${newChars.length} new kanji.`);

  // Build final per-level lists
  const byLevel = { 5: [], 4: [], 3: [], 2: [], 1: [] };

  for (const [ch, lvl] of targetLevel.entries()) {
    if (existingByChar.has(ch)) {
      const ex = existingByChar.get(ch);
      byLevel[lvl].push({ ...ex, jlpt_level: lvl });
      continue;
    }

    const oj = ojByChar.get(ch);
    const om = ormeByChar.get(ch);
    const kdInfo = kd[ch];
    const ancInfo = ancByChar.get(ch);
    const vg = vgMap.get(ch) || { svgPaths: [], radical: null, components: [] };

    const meaningsEn = splitMeanings(
      oj?.meanings || kdInfo?.meanings || (om?.meanings?.en ? [om.meanings.en] : [])
    );
    const meaningsId = om?.meanings?.id
      ? splitMeanings(om.meanings.id)
      : meaningsEn; // fallback to EN; translate_to_id.mjs will translate any non-ID

    const onyomi = oj?.onyomi || om?.onyomi || kdInfo?.readings_on || [];
    const kunyomi = oj?.kunyomi || om?.kunyomi || kdInfo?.readings_kun || [];
    const strokeCount =
      oj?.strokes || kdInfo?.strokes || ancInfo?.strokes || vg.svgPaths.length || 0;
    const radical = vg.radical || oj?.radical || null;

    byLevel[lvl].push({
      id: 0, // assigned below
      character: ch,
      jlpt_level: lvl,
      stroke_count: strokeCount,
      radical,
      components: vg.components,
      onyomi,
      kunyomi,
      meanings_en: meaningsEn,
      meanings_id: meaningsId,
      mnemonic_id: "",
      similar_kanji: [],
      examples: [],
      svg_paths: vg.svgPaths,
    });
  }

  let totalPrev = 0;
  let totalNow = 0;
  for (const lvl of [5, 4, 3, 2, 1]) {
    const list = byLevel[lvl];
    list.forEach((item, idx) => {
      item.id = lvl * 10000 + idx + 1;
    });
    fs.writeFileSync(
      path.join(DATA_DIR, `kanji-n${lvl}.json`),
      JSON.stringify(list),
      "utf8"
    );
    totalPrev += prevCounts[lvl];
    totalNow += list.length;
    console.log(
      `  Kanji N${lvl}: ${prevCounts[lvl]} -> ${list.length} (+${list.length - prevCounts[lvl]})`
    );
  }
  console.log(`TOTAL KANJI: ${totalPrev} -> ${totalNow} (+${totalNow - totalPrev})\n`);
}

async function enrichVocab() {
  console.log("=== [2/2] ENRICHING KOTOBA / VOCAB (N5–N1) ===");

  let totalPrev = 0;
  let totalNow = 0;

  for (const lvl of [5, 4, 3, 2, 1]) {
    const filePath = path.join(DATA_DIR, `vocab-n${lvl}.json`);
    const existing = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const prevCount = existing.length;

    const [oj, ankiCsv, apiRes] = await Promise.all([
      fetchJson(
        `https://raw.githubusercontent.com/evanclan/OpenJLPT/main/data/json/vocab/n${lvl}.json`
      ),
      fetchWithRetry(
        `https://raw.githubusercontent.com/jamsinclair/open-anki-jlpt-decks/main/src/n${lvl}.csv`
      ).then((r) => r.text()),
      fetchJson(
        `https://jlpt-vocab-api.vercel.app/api/words?level=${lvl}&limit=5000`
      ),
    ]);

    // Index OpenJLPT by word & word|reading so we can also enrich existing items with POS + examples!
    const ojByWord = new Map();
    for (const item of oj) {
      if (item.word && !ojByWord.has(item.word)) {
        ojByWord.set(item.word, item);
      }
    }

    const seenWords = new Set();
    const seenPairs = new Set();
    const merged = [];

    // 1. Keep all existing entries (and enrich missing POS/example from OpenJLPT)
    for (const item of existing) {
      const w = (item.word || "").trim();
      const rd = (item.reading || w).trim();
      if (!w) continue;
      seenWords.add(w);
      seenPairs.add(`${w}|${rd}`);

      const ojMatch = ojByWord.get(w);
      const pos =
        Array.isArray(item.part_of_speech) && item.part_of_speech.length > 0
          ? item.part_of_speech
          : Array.isArray(ojMatch?.pos)
            ? ojMatch.pos
            : [];
      const firstEx = ojMatch?.examples?.[0];
      const exampleJa = item.example_ja || firstEx?.ja || "";
      const exampleReading =
        item.example_reading ||
        (firstEx?.furigana ? stripFuriganaMarkup(firstEx.furigana) : "");
      const exampleId = item.example_id || firstEx?.en || "";

      merged.push({
        ...item,
        jlpt_level: lvl,
        part_of_speech: pos,
        example_ja: exampleJa,
        example_reading: exampleReading,
        example_id: exampleId,
      });
    }

    const addVocab = ({ word, reading, romaji, pos, meaningsEn, exampleJa, exampleReading, exampleEn, sourceTag }) => {
      const w = (word || "").trim();
      const rd = (reading || w).trim();
      if (!w) return;
      if (seenPairs.has(`${w}|${rd}`) || seenWords.has(w)) return;
      const mEn = splitMeanings(meaningsEn);
      if (mEn.length === 0) return;

      seenWords.add(w);
      seenPairs.add(`${w}|${rd}`);
      merged.push({
        id: 0, // re-numbered below
        external_id: `jlpt-n${lvl}-${sourceTag}-${merged.length + 1}-${w}`,
        jlpt_level: lvl,
        word: w,
        reading: rd,
        romaji: (romaji || "").trim() || kanaToRomaji(rd),
        part_of_speech: Array.isArray(pos) ? pos : [],
        meanings_en: mEn,
        meanings_id: mEn, // will be translated to Bahasa Indonesia by translate_to_id.mjs
        example_ja: exampleJa || "",
        example_reading: exampleReading || "",
        example_id: exampleEn || "",
      });
    };

    // 2. Merge OpenJLPT vocab (includes POS & Tatoeba examples)
    for (const item of oj) {
      const firstEx = item.examples?.[0];
      addVocab({
        word: item.word,
        reading: item.reading,
        romaji: item.romaji,
        pos: item.pos,
        meaningsEn: item.meanings,
        exampleJa: firstEx?.ja || "",
        exampleReading: firstEx?.furigana ? stripFuriganaMarkup(firstEx.furigana) : "",
        exampleEn: firstEx?.en || "",
        sourceTag: "openjlpt",
      });
    }

    // 3. Merge jlpt-vocab-api full (limit=5000, unlocks all 3,463 N1 words)
    for (const item of apiRes.words || []) {
      addVocab({
        word: item.word || item.furigana,
        reading: item.furigana || item.word,
        romaji: item.romaji,
        pos: [],
        meaningsEn: item.meaning,
        sourceTag: "jmdict",
      });
    }

    // 4. Merge open-anki-jlpt-decks CSV (Tanos + community updates)
    const ankiRows = parseCSV(ankiCsv).slice(1);
    for (const row of ankiRows) {
      const [expr, reading, meaning] = row;
      addVocab({
        word: expr,
        reading: reading || expr,
        romaji: "",
        pos: [],
        meaningsEn: meaning,
        sourceTag: "tanos",
      });
    }

    // Re-number IDs sequentially
    merged.forEach((item, idx) => {
      item.id = lvl * 100000 + idx + 1;
    });

    fs.writeFileSync(filePath, JSON.stringify(merged), "utf8");
    totalPrev += prevCount;
    totalNow += merged.length;
    console.log(
      `  Kotoba N${lvl}: ${prevCount} -> ${merged.length} (+${merged.length - prevCount})`
    );
  }

  console.log(`TOTAL KOTOBA: ${totalPrev} -> ${totalNow} (+${totalNow - totalPrev})\n`);
}

async function main() {
  await enrichKanji();
  await enrichVocab();
  console.log("Enrichment complete! Next step: run `node db/seeds/translate_to_id.mjs` to translate all new meanings to Bahasa Indonesia.");
}

main().catch((err) => {
  console.error("Enrichment failed:", err);
  process.exit(1);
});
