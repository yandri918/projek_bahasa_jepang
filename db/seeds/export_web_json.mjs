#!/usr/bin/env node
/**
 * Exports the already-generated db/seeds/jlpt_n{5..1}_seed.sql files into
 * compact per-level JSON files in apps/web/public/data/ so the PWA frontend
 * immediately serves all 2,211 Kanji (with KanjiVG stroke paths) and 6,922 Vocab
 * across JLPT N5–N1 with instant per-level loading and offline support.
 */

import fs from "node:fs";
import path from "node:path";

const outDir = path.resolve("apps/web/public/data");
fs.mkdirSync(outDir, { recursive: true });

function unquoteSql(s) {
  const trimmed = s.trim();
  if (trimmed === "null") return null;
  if (trimmed.startsWith("'") && trimmed.endsWith("'")) {
    return trimmed.slice(1, -1).replace(/''/g, "'");
  }
  return trimmed;
}

function parseSqlTextArray(expr) {
  const trimmed = expr.trim();
  if (trimmed.startsWith("'{}'")) return [];
  const m = trimmed.match(/^array\[([\s\S]*)\]::text\[\]$/i);
  if (!m) return [];
  const inner = m[1].trim();
  if (!inner) return [];
  const items = [];
  let cur = "";
  let inStr = false;
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (ch === "'" && inner[i + 1] === "'") {
      cur += "'";
      i++;
    } else if (ch === "'") {
      inStr = !inStr;
    } else if (ch === "," && !inStr) {
      items.push(cur.trim());
      cur = "";
    } else if (inStr) {
      cur += ch;
    }
  }
  if (cur.trim()) items.push(cur.trim());
  return items;
}

function splitSqlValues(valuesStr) {
  const cols = [];
  let cur = "";
  let inStr = false;
  let bracketDepth = 0;
  for (let i = 0; i < valuesStr.length; i++) {
    const ch = valuesStr[i];
    if (ch === "'" && inStr && valuesStr[i + 1] === "'") {
      cur += "''";
      i++;
    } else if (ch === "'") {
      inStr = !inStr;
      cur += ch;
    } else if (!inStr && ch === "[") {
      bracketDepth++;
      cur += ch;
    } else if (!inStr && ch === "]") {
      bracketDepth--;
      cur += ch;
    } else if (!inStr && bracketDepth === 0 && ch === ",") {
      cols.push(cur.trim());
      cur = "";
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) cols.push(cur.trim());
  return cols;
}

let totalKanji = 0;
let totalVocab = 0;

for (const level of [5, 4, 3, 2, 1]) {
  const sqlPath = path.resolve(`db/seeds/jlpt_n${level}_seed.sql`);
  if (!fs.existsSync(sqlPath)) continue;
  const content = fs.readFileSync(sqlPath, "utf8");
  const blocks = content.split("\n\n").filter((b) => b.trim().startsWith("insert into "));

  const kanjiList = [];
  const vocabList = [];

  for (const block of blocks) {
    const valMatch = block.match(/values\s*\(([\s\S]*?)\)\s*on conflict/i);
    if (!valMatch) continue;
    const cols = splitSqlValues(valMatch[1]);

    if (block.startsWith("insert into public.kanji")) {
      // (character, jlpt_level, grade, stroke_count, radical, components, onyomi, kunyomi, meanings_en, svg_paths, source, license)
      const jsonRaw = cols[9].replace(/::jsonb$/i, "").trim();
      let svgPaths = [];
      try {
        svgPaths = JSON.parse(unquoteSql(jsonRaw) || "[]");
      } catch {
        svgPaths = [];
      }
      kanjiList.push({
        id: level * 10000 + kanjiList.length + 1,
        character: unquoteSql(cols[0]),
        jlpt_level: level,
        stroke_count: Number(cols[3]),
        radical: unquoteSql(cols[4]),
        components: parseSqlTextArray(cols[5]),
        onyomi: parseSqlTextArray(cols[6]),
        kunyomi: parseSqlTextArray(cols[7]),
        meanings_en: parseSqlTextArray(cols[8]),
        meanings_id: parseSqlTextArray(cols[8]),
        mnemonic_id: "",
        similar_kanji: [],
        examples: [],
        svg_paths: svgPaths,
      });
    } else if (block.startsWith("insert into public.vocab")) {
      // (external_id, jlpt_level, word, reading, romaji, meanings_en, source, license)
      const meanings = parseSqlTextArray(cols[5]);
      vocabList.push({
        id: level * 100000 + vocabList.length + 1,
        external_id: unquoteSql(cols[0]),
        jlpt_level: level,
        word: unquoteSql(cols[2]),
        reading: unquoteSql(cols[3]),
        romaji: unquoteSql(cols[4]) || "",
        part_of_speech: [],
        meanings_en: meanings,
        meanings_id: meanings,
        example_ja: "",
        example_reading: "",
        example_id: "",
      });
    }
  }

  fs.writeFileSync(
    path.join(outDir, `kanji-n${level}.json`),
    JSON.stringify(kanjiList),
    "utf8"
  );
  fs.writeFileSync(
    path.join(outDir, `vocab-n${level}.json`),
    JSON.stringify(vocabList),
    "utf8"
  );

  totalKanji += kanjiList.length;
  totalVocab += vocabList.length;
  console.log(`N${level}: exported ${kanjiList.length} kanji, ${vocabList.length} vocab`);
}

console.log(`TOTAL exported to apps/web/public/data/: ${totalKanji} kanji, ${totalVocab} vocab`);
