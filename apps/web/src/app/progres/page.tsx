"use client";

import { useLearning } from "@/components/LearningProvider";
import React, { useEffect, useState } from "react";
import { StudyPlanner } from "@/components/StudyPlanner";
import {
  LearningAnalytics,
  type KanjiHistoryItem,
} from "@/components/LearningAnalytics";
import type { FsrsCardState } from "@/types/learning";

export default function ProgresPage() {
  const learning = useLearning();
  const [tab, setTab] = useState<"planner" | "analytics">("planner");
  const [kanjiHistory, setKanjiHistory] = useState<KanjiHistoryItem[]>([]);
  const [vocabCards, setVocabCards] = useState<FsrsCardState[]>([]);
  const [u04Last, setU04Last] = useState<{ correct: number; total: number; xp: number } | null>(
    null
  );

  useEffect(() => {
    try {
      const kRaw = learning.getItem("ai_sensei_kanji_history");
      if (kRaw) setKanjiHistory(JSON.parse(kRaw) as KanjiHistoryItem[]);
      const uRaw = learning.getItem("ai_sensei_u04_last");
      if (uRaw) setU04Last(JSON.parse(uRaw) as { correct: number; total: number; xp: number });
      const vRaw = learning.getItem("ai_sensei_fsrs_vocab_v1");
      if (vRaw) {
        const parsed = JSON.parse(vRaw) as Record<string, FsrsCardState>;
        setVocabCards(Object.values(parsed));
      }
    } catch {
      // ignore
    }
  }, []);

  const passedKanjiCount = new Set(
    kanjiHistory.filter((h) => h.passed).map((h) => h.character)
  ).size;
  const vocabReviewedCount = vocabCards.filter((c) => c.reps > 0).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#192741]">
            Perencanaan &amp; Analisis Pembelajaran
          </h1>
          <p className="mt-1 text-sm text-[#192741]/70">
            Atur target ujian JLPT / JFT-Basic, pantau peta aktivitas 14 hari, dan dapatkan
            diagnosa AI Sensei.
          </p>
        </div>

        <div className="flex gap-1.5 rounded-xl bg-white p-1 text-xs font-bold shadow-xs">
          <button
            type="button"
            onClick={() => setTab("planner")}
            className={`rounded-lg px-4 py-2 transition ${
              tab === "planner"
                ? "bg-[#08665B] text-white"
                : "text-[#192741]/70 hover:text-[#192741]"
            }`}
          >
            1. Perencanaan Belajar
          </button>
          <button
            type="button"
            onClick={() => setTab("analytics")}
            className={`rounded-lg px-4 py-2 transition ${
              tab === "analytics"
                ? "bg-[#08665B] text-white"
                : "text-[#192741]/70 hover:text-[#192741]"
            }`}
          >
            2. Analisis &amp; AI Coach
          </button>
        </div>
      </div>

      {tab === "planner" ? (
        <StudyPlanner
          passedKanjiCount={passedKanjiCount}
          vocabReviewedCount={vocabReviewedCount}
        />
      ) : (
        <LearningAnalytics
          kanjiHistory={kanjiHistory}
          vocabCards={vocabCards}
          u04Last={u04Last}
        />
      )}
    </div>
  );
}
