import type { JftQuestion } from "./jftBasicData";
import { lifeSkills } from "./jftLife";

export const skillLabels = {
  meaning: "Memahami makna kata",
  reading: "Membaca kanji",
  reply: "Menanggapi lawan bicara",
  time: "Menentukan waktu dan jadwal",
  instruction: "Mengikuti instruksi",
  detail: "Menemukan detail informasi",
  number: "Memahami jumlah dan harga",
  condition: "Memahami syarat dan aturan",
  request: "Meminta izin atau bantuan",
  place: "Menentukan lokasi dan arah",
  picture: "Mengenali kosakata dari gambar",
  usage: "Menggunakan kata dalam kalimat",
  writing: "Memilih penulisan kanji",
  question: "Bertanya dan membandingkan",
  grammar: "Melengkapi pola kalimat",
  reason: "Mengenali alasan dan sebab",
} as const;
export type Skill = keyof typeof skillLabels;

// Each row starts at the given numeric ID suffix. Keys are independent of display order.
const catalog: Record<string, [number, Skill[]]> = {
  "jft-mg": [1, [
    "meaning", "meaning", "reading", "meaning", "meaning", "meaning", "meaning", "reading",
    "reading", "reading", "meaning",
  ]],
  "jft-kw": [1, [
    "reply", "reply", "reply", "reply", "request", "request", "reply", "reply",
    "request", "reply", "reply",
  ]],
  "jft-ch": [1, [
    "time", "instruction", "detail", "number", "place", "place", "instruction",
  ]],
  "jft-dk": [1, [
    "instruction", "time", "time", "condition", "condition", "condition", "instruction", "instruction",
    "time", "condition", "condition",
  ]],
  "jft-ck": [8, [
    "place", "instruction", "time", "condition", "place", "instruction", "instruction", "detail",
    "instruction",
  ]],
  "jft-pdf-va": [1, [
    "picture", "picture", "picture", "picture", "picture", "picture", "picture", "picture",
    "picture", "picture", "picture", "picture", "picture", "picture", "picture", "picture",
    "picture", "picture", "picture", "picture",
  ]],
  "jft-pdf-vb": [1, [
    "usage", "usage", "usage", "usage", "usage", "usage", "usage", "usage",
    "usage", "usage", "usage", "usage", "usage", "usage", "usage", "usage",
    "usage", "usage", "usage", "usage",
  ]],
  "jft-pdf-vc": [1, [
    "reading", "reading", "reading", "reading", "reading", "reading", "reading", "reading",
    "reading", "reading", "reading", "reading", "reading", "reading", "reading", "reading",
    "reading", "reading", "reading", "reading",
  ]],
  "jft-pdf-vd": [1, [
    "writing", "writing", "writing", "writing", "writing", "writing", "writing", "writing",
    "writing", "writing", "writing", "writing", "writing", "writing", "writing", "writing",
    "writing", "writing", "writing", "writing",
  ]],
  "jft-pdf-ka": [1, [
    "question", "question", "grammar", "grammar", "grammar", "grammar", "grammar", "grammar",
    "grammar", "grammar", "grammar", "grammar", "grammar", "grammar", "grammar", "grammar",
    "grammar", "grammar", "grammar", "grammar",
  ]],
  "jft-pdf-kb": [1, [
    "reply", "question", "question", "reply", "request", "reply", "reply", "reply",
    "request", "reply", "question", "request", "reply", "reply", "reply", "request",
    "reply", "reply", "reply", "question",
  ]],
  "jft-pdf-rk": [1, [
    "detail", "detail", "detail", "reason", "detail", "detail", "detail", "detail",
    "detail", "detail", "condition", "number",
  ]],
  "jft-pdf2-va": [1, [
    "picture", "picture", "picture", "picture", "picture", "picture", "picture", "picture",
    "picture", "picture", "picture", "picture", "picture", "picture", "picture", "picture",
    "picture", "picture", "picture", "picture",
  ]],
  "jft-pdf2-vb": [1, [
    "usage", "usage", "usage", "usage", "usage", "usage", "usage", "usage",
    "usage", "usage", "usage", "usage", "usage", "usage", "usage", "usage",
    "usage", "usage", "usage", "usage",
  ]],
  "jft-pdf2-vc": [1, [
    "reading", "reading", "reading", "reading", "reading", "reading", "reading", "reading",
    "reading", "reading", "reading", "reading", "reading", "reading", "reading", "reading",
    "reading", "reading", "reading", "reading",
  ]],
  "jft-pdf2-vd": [1, [
    "writing", "writing", "writing", "writing", "writing", "writing", "writing", "writing",
    "writing", "writing", "writing", "writing", "writing", "writing", "writing", "writing",
    "writing", "writing", "writing", "writing",
  ]],
  "jft-pdf2-ka": [1, [
    "grammar", "grammar", "grammar", "grammar", "grammar", "grammar", "grammar", "grammar",
    "grammar", "grammar", "grammar", "grammar", "grammar", "grammar", "question", "grammar",
    "grammar", "grammar", "grammar", "grammar",
  ]],
  "jft-pdf2-kb": [1, [
    "request", "question", "reply", "reply", "reply", "request", "question", "reply",
    "question", "reply", "reply", "reply", "reply", "reply", "reply", "reply",
    "reply", "reply", "reply", "reply",
  ]],
  "jft-pdf2-r1": [1, [
    "detail", "detail", "detail", "detail",
  ]],
  "jft-pdf2-r2": [1, [
    "detail", "detail", "detail", "detail",
  ]],
  "jft-pdf2-r3": [1, [
    "detail", "detail", "detail",
  ]],
  "jft-pdf3": [1, [
    "picture", "picture", "picture", "picture", "picture", "picture", "picture", "picture",
    "picture", "picture", "reading", "reading", "writing", "writing", "reading", "reading",
    "writing", "writing", "reading", "reading", "writing", "reading", "reading", "reading",
    "writing", "grammar", "grammar", "grammar", "grammar", "grammar", "grammar", "grammar",
    "grammar", "grammar", "reply", "grammar", "grammar", "request", "grammar", "request",
    "reason", "detail", "detail", "number", "number", "number", "detail", "time",
    "number", "detail",
  ]],
  "jft-pdf4": [1, [
    "reading", "reading", "reading", "writing", "writing", "writing", "reading", "reading",
    "reading", "reading", "meaning", "meaning", "meaning", "meaning", "meaning", "meaning",
    "meaning", "meaning", "meaning", "meaning", "grammar", "grammar", "grammar", "grammar",
    "grammar", "grammar", "grammar", "grammar", "grammar", "grammar", "detail", "detail",
    "detail", "reason", "detail", "detail",
  ]],
  "jft-daily-ch": [1, [
    "place", "detail", "instruction", "instruction", "time", "instruction", "reason", "detail",
    "place", "time", "place", "instruction", "place", "number", "place", "number",
  ]],
  "jft-daily-dk": [1, [
    "time", "instruction", "instruction", "number", "instruction", "detail", "place", "detail",
    "time", "condition", "condition", "instruction",
  ]],
  "jft-plus-moji_goi": [1, [
    "reading", "reading", "reading", "reading", "reading", "reading", "reading", "reading",
    "reading", "reading", "reading", "reading", "reading", "reading", "reading", "reading",
    "reading", "writing", "writing", "writing", "writing", "writing", "writing", "writing",
    "writing", "writing", "writing", "writing", "writing", "writing", "writing", "writing",
    "writing", "writing",
  ]],
  "jft-plus-kaiwa": [1, [
    "reply", "reply", "request", "request", "request", "request", "reply", "reply",
    "reply", "reply", "question", "question", "reply", "reply", "reply", "reply",
    "question", "question", "request", "request", "request", "request", "grammar", "grammar",
    "grammar", "grammar", "reply", "reply", "reply", "reply", "reply", "reply",
    "reply", "reply", "request", "request", "reply", "reply", "question", "question",
    "question", "question", "question", "question", "request", "request", "reply", "reply",
    "grammar", "grammar", "grammar", "grammar", "grammar", "grammar", "grammar", "grammar",
    "question", "question", "grammar", "grammar", "request", "request", "request", "grammar",
    "reply", "reply", "reply", "reply", "reply", "reply", "grammar", "grammar",
    "request", "request", "question", "question", "question", "question", "question", "question",
    "question", "question", "grammar", "grammar", "request", "request", "grammar", "grammar",
    "request", "request", "request", "request", "question", "question", "question", "question",
    "request", "request", "grammar", "grammar", "grammar", "grammar", "grammar", "grammar",
    "grammar", "grammar", "grammar", "grammar", "request", "request", "request", "request",
    "grammar", "grammar", "request", "request", "grammar", "grammar", "question", "question",
    "request", "request", "grammar", "grammar", "grammar", "grammar", "grammar", "grammar",
    "request", "request", "grammar", "grammar", "request", "request",
  ]],
  "jft-plus-choukai": [1, [
    "place", "place", "reason", "detail", "instruction", "detail", "detail", "instruction",
    "detail", "detail", "detail", "detail", "detail", "time", "number", "detail",
    "detail", "place", "time", "reason", "time", "reason", "time", "detail",
    "detail", "detail", "instruction", "detail", "detail", "detail", "detail", "place",
    "time", "place", "place", "place", "time", "detail", "place", "detail",
    "time", "detail", "place", "place", "number", "time", "time", "place",
    "time", "detail", "detail", "detail", "number", "number", "place", "detail",
    "detail", "detail", "place", "detail", "place", "reason", "place", "place",
    "detail", "detail", "detail", "detail", "number", "detail", "detail", "number",
    "time", "instruction", "time", "time", "detail", "detail", "instruction", "instruction",
    "instruction", "time", "instruction", "instruction", "detail", "number", "place", "instruction",
    "instruction", "place", "place", "reason", "place", "detail", "time", "place",
    "detail", "number", "detail", "detail", "reason", "time", "detail", "reason",
    "detail", "time", "detail", "instruction", "place", "detail", "detail", "detail",
    "detail", "number", "detail", "reason", "detail", "detail", "number", "instruction",
    "time", "detail", "instruction", "detail", "place", "detail", "instruction", "instruction",
    "instruction", "detail", "detail", "time", "reason", "place", "detail", "detail",
    "detail", "detail", "place", "detail", "detail", "time", "instruction", "instruction",
    "detail", "detail", "detail", "detail", "number", "detail", "detail", "instruction",
    "place", "place", "reason", "place", "detail", "number", "time", "detail",
    "detail", "instruction", "detail", "detail", "instruction", "place", "place", "detail",
    "detail", "time", "detail", "reason", "time", "instruction", "detail", "place",
    "instruction", "place", "number", "detail", "detail", "number", "time", "detail",
    "detail", "place", "time", "time", "reason", "reason", "time", "time",
    "detail", "place", "detail", "instruction", "place", "instruction", "place", "detail",
    "reason", "detail", "detail", "detail", "detail", "number", "instruction", "detail",
    "time", "time", "reason", "detail", "instruction",
  ]],
  "jft-plus-dokkai": [1, [
    "place", "time", "condition", "condition", "time", "place", "place", "instruction",
    "detail", "number", "number", "time", "reason", "instruction", "place", "detail",
    "time", "number", "time", "detail", "time", "condition", "instruction", "condition",
    "detail", "place", "time", "detail", "condition", "place", "detail", "place",
    "time", "detail", "place", "number", "time", "number", "place", "place",
    "time", "instruction", "reason", "detail", "instruction", "number", "time", "place",
    "detail", "time", "instruction", "detail", "detail", "detail", "detail", "time",
    "instruction", "time", "place", "instruction", "detail", "reason", "time", "condition",
    "detail", "time", "detail", "detail", "number", "place", "place", "detail",
    "time", "number", "condition", "instruction", "condition", "place", "place", "detail",
    "instruction", "instruction", "condition", "place", "time", "time", "time", "condition",
    "number", "condition", "place", "place", "detail", "detail", "number", "time",
    "number", "detail", "time", "reason", "number", "condition", "time", "time",
    "instruction", "detail", "detail", "detail", "time", "place", "condition", "detail",
    "number", "place", "time", "time", "condition", "reason", "place", "time",
    "detail", "instruction", "condition", "time", "place", "condition", "detail", "time",
    "detail", "time", "time", "time", "reason", "time", "detail", "detail",
    "number", "condition", "time", "number", "place", "number", "condition", "instruction",
    "detail", "time", "detail", "place", "time", "place", "instruction", "number",
    "condition", "reason", "place", "time", "detail", "condition", "time", "instruction",
    "instruction", "instruction", "detail", "number", "instruction", "reason", "place", "time",
    "detail", "reason", "instruction", "detail", "detail", "detail", "detail", "detail",
    "time", "place", "detail", "instruction", "place", "detail", "detail", "condition",
    "number", "time", "time", "place", "condition", "detail", "time", "instruction",
    "time",
  ]],
};

export function competencyFor(q: JftQuestion) {
  const split = q.id.lastIndexOf("-");
  const series = q.id.slice(0, split);
  const [start, skills] = catalog[series] ?? [0, []];
  const skill = lifeSkills[q.id] ?? skills[Number(q.id.slice(split + 1)) - start];
  if (!skill) throw new Error("Missing JFT competency: " + q.id);
  const source = ["jft-pdf2-vc-4", "jft-pdf2-vc-5"].includes(q.id) ? "ai" : series.includes("-pdf") ? "pdf" : /-(daily|plus|life)-/.test(series) ? "ai" : "core";
  return { skill, label: skillLabels[skill], section: q.section, topic: q.situation,
    series, source, review: "pending" as const };
}
