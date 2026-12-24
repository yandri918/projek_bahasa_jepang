"use client";

import React, { useState } from "react";
import { BookOpen, Lightbulb, MessageSquareText, Volume2 } from "lucide-react";
import {
  JFT_S2_ABBREVIATIONS,
  JFT_S2_EXPRESSIONS,
  JFT_S2_GRAMMAR_SUMMARY,
  JFT_S2_TIPS,
  type JftSession2GrammarItem,
} from "@/data/jftSession2Summary";

type SubTab = "tips" | "grammar" | "expression";

const GRAMMAR_CLUSTERS: readonly JftSession2GrammarItem["cluster"][] = [
  "Partikel & Dasar",
  "Konjugasi & Sambung",
  "Alasan & Kebiasaan",
  "Saran, Keharusan & Keigo",
];

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/（[^）]*）/g, "").replace(/\([^)]*\)/g, "");
  const u = new SpeechSynthesisUtterance(clean);
  u.lang = "ja-JP";
  u.rate = 0.88;
  window.speechSynthesis.speak(u);
}

export function JftSession2SummaryPanel() {
  const [subTab, setSubTab] = useState<SubTab>("tips");
  const [cluster, setCluster] = useState<JftSession2GrammarItem["cluster"] | "Semua">("Semua");

  const filteredGrammar =
    cluster === "Semua"
      ? JFT_S2_GRAMMAR_SUMMARY
      : JFT_S2_GRAMMAR_SUMMARY.filter((g) => g.cluster === cluster);

  return (
    <div className="rounded-3xl border border-[#08665B]/25 bg-[#FAF9F5] p-5 shadow-xs sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CC785C]/15 px-3 py-0.5 text-[11px] font-bold text-[#A9583E]">
            Rangkuman Khusus Sesi 2 · Conversation &amp; Expression
          </span>
          <h3 className="mt-2 text-lg font-bold text-[#141413]">
            Panduan Menaklukkan Sesi 2 JFT-Basic (Tips, 16 Grammar Inti &amp; 12 Expression)
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#192741]/75">
            Sesi 2 sering dianggap paling menantang karena menguji ketepatan pola kalimat dan
            ungkapan percakapan alami berbasis <strong>Irodori Dasar 1–2 &amp; Minna I–II</strong>.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 rounded-xl bg-white p-1 text-xs font-bold">
          {(
            [
              { id: "tips", label: `1. Tips & Trik (${JFT_S2_TIPS.length})`, icon: Lightbulb },
              { id: "grammar", label: `2. Pola Grammar (${JFT_S2_GRAMMAR_SUMMARY.length})`, icon: BookOpen },
              { id: "expression", label: `3. Ungkapan (${JFT_S2_EXPRESSIONS.length})`, icon: MessageSquareText },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setSubTab(t.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 transition ${
                  subTab === t.id
                    ? "bg-[#08665B] text-white shadow-xs"
                    : "text-[#192741]/75 hover:bg-[#FAF9F5]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* SUBTAB 1: TIPS & TRIK */}
      {subTab === "tips" && (
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {JFT_S2_TIPS.map((tip) => (
            <div
              key={tip.id}
              className="rounded-2xl border border-[#E6DFD8] bg-white p-4 shadow-2xs"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-bold text-[#141413]">
                  <span className="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#CC785C] text-[11px] font-bold text-white">
                    {tip.number}
                  </span>
                  {tip.titleId}
                </p>
                <button
                  type="button"
                  onClick={() => speakJa(tip.exampleJa)}
                  className="shrink-0 rounded-lg bg-[#FAF9F5] p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                  title="Dengar contoh"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#192741]/80">{tip.summaryId}</p>
              <div className="mt-2.5 rounded-xl bg-[#FAF9F5] p-2.5 text-xs">
                <p className="font-bold text-[#08665B]">{tip.exampleJa}</p>
                <p className="mt-0.5 text-[11px] text-[#192741]/70">{tip.exampleId}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* SUBTAB 2: 16 POLA GRAMMAR INTI */}
      {subTab === "grammar" && (
        <div className="mt-4 space-y-3">
          {/* Compact Contextual Legend specifically for Grammar Formulas */}
          <div className="rounded-2xl border border-[#E6DFD8] bg-white px-4 py-3 text-xs">
            <p className="font-bold text-[#141413]">
              Cara Membaca Singkatan pada Rumus Pola Kalimat di Bawah:
            </p>
            <div className="mt-2 flex flex-wrap gap-2 text-[11px]">
              {JFT_S2_ABBREVIATIONS.map((a) => (
                <span
                  key={a.code}
                  title={`Contoh: ${a.example}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#FAF9F5] px-2.5 py-1 text-[#192741]/85"
                >
                  <strong className="font-mono text-[#08665B]">{a.code}</strong>
                  <span>= {a.label}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(["Semua", ...GRAMMAR_CLUSTERS] as const).map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCluster(c)}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                  cluster === c
                    ? "bg-[#141413] text-white"
                    : "border border-[#E6DFD8] bg-white text-[#192741]/75 hover:border-[#08665B]/45"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredGrammar.map((g) => (
              <div
                key={g.id}
                className="rounded-2xl border border-[#E6DFD8] bg-white p-4 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="rounded-full bg-[#F5F0E8] px-2 py-0.5 text-[10px] font-bold text-[#A9583E]">
                      {g.cluster}
                    </span>
                    <h4 className="mt-1 text-sm font-bold text-[#141413]">{g.pattern}</h4>
                  </div>
                  <button
                    type="button"
                    onClick={() => speakJa(g.exampleJa)}
                    className="shrink-0 rounded-lg bg-[#FAF9F5] p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                    title="Dengar contoh"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                  </button>
                </div>

                <p className="mt-1.5 rounded-lg bg-[#08665B]/8 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#08665B]">
                  {g.formula}
                </p>
                <p className="mt-1.5 text-xs text-[#192741]/85">{g.meaningId}</p>
                <div className="mt-2 rounded-xl bg-[#FAF9F5] p-2.5 text-xs">
                  <p className="font-bold text-[#141413]">{g.exampleJa}</p>
                  <p className="text-[11px] text-[#08665B]">{g.exampleReading}</p>
                  <p className="mt-0.5 text-[11px] text-[#192741]/75">{g.exampleId}</p>
                </div>
                <p className="mt-2 text-[11px] font-semibold text-[#A9583E]">
                  ⚠ Perhatian Ujian: {g.trapNoteId}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUBTAB 3: 12 UNGKAPAN & RESPONS ALAMI */}
      {subTab === "expression" && (
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {JFT_S2_EXPRESSIONS.map((ex) => (
            <div
              key={ex.id}
              className="rounded-2xl border border-[#E6DFD8] bg-white p-4 shadow-2xs"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#08665B]">
                  {ex.situation}
                </span>
                <button
                  type="button"
                  onClick={() => speakJa(ex.responseJa)}
                  className="shrink-0 rounded-lg bg-[#FAF9F5] p-1.5 text-[#08665B] hover:bg-[#08665B] hover:text-white"
                  title="Dengar respons"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <p className="mt-2 text-xs text-[#192741]/70">Pemicu: {ex.promptJa}</p>
              <p className="mt-1 text-sm font-bold text-[#141413]">→ {ex.responseJa}</p>
              <p className="text-[11px] text-[#08665B]">{ex.readingJa}</p>
              <p className="mt-1 text-xs font-medium text-[#192741]/85">{ex.meaningId}</p>
              <p className="mt-1.5 text-[11px] text-[#A9583E]">{ex.usageNoteId}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
