"use client";

import React, { useEffect, useState } from "react";
import { Award, CheckCircle2, PenTool } from "lucide-react";

interface KanjiHistoryItem {
  character: string;
  jlpt_level: number;
  mode: string;
  accuracy: number;
  passed: boolean;
  at: string;
}

export default function ProgresPage() {
  const [kanjiHistory, setKanjiHistory] = useState<KanjiHistoryItem[]>([]);
  const [u04Last, setU04Last] = useState<{ correct: number; total: number; xp: number } | null>(
    null
  );

  useEffect(() => {
    try {
      const kRaw = window.localStorage.getItem("ai_sensei_kanji_history");
      if (kRaw) setKanjiHistory(JSON.parse(kRaw) as KanjiHistoryItem[]);
      const uRaw = window.localStorage.getItem("ai_sensei_u04_last");
      if (uRaw) setU04Last(JSON.parse(uRaw) as { correct: number; total: number; xp: number });
    } catch {
      // ignore
    }
  }, []);

  const passedKanjiCount = new Set(
    kanjiHistory.filter((h) => h.passed).map((h) => h.character)
  ).size;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-[#192741]">Progres Belajar Individu</h1>
        <p className="mt-1 text-sm text-[#192741]/70">
          Ringkasan penguasaan Unit 04 dan riwayat latihan Canvas Kanji kamu.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#08665B]">
            <Award className="h-4 w-4" /> XP Terakhir (Unit 04)
          </div>
          <div className="mt-2 text-3xl font-bold text-[#192741]">
            {u04Last ? `${u04Last.xp} XP` : "0 XP"}
          </div>
          <div className="mt-1 text-xs text-[#192741]/60">
            {u04Last
              ? `Akurasi: ${u04Last.correct}/${u04Last.total} benar`
              : "Belum cukup data — selesaikan Unit 04"}
          </div>
        </div>

        <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#E77960]">
            <PenTool className="h-4 w-4" /> Kanji Lulus Canvas
          </div>
          <div className="mt-2 text-3xl font-bold text-[#192741]">{passedKanjiCount}</div>
          <div className="mt-1 text-xs text-[#192741]/60">
            Dari total {kanjiHistory.length} percobaan goresan
          </div>
        </div>

        <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#08665B]">
            <CheckCircle2 className="h-4 w-4" /> Target JLPT
          </div>
          <div className="mt-2 text-3xl font-bold text-[#192741]">N5 → N1</div>
          <div className="mt-1 text-xs text-[#192741]/60">
            Skema &amp; bank data 2.211 kanji siap dipakai
          </div>
        </div>
      </div>

      {/* Recent Kanji Attempts */}
      <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm">
        <h2 className="text-base font-bold text-[#192741]">Riwayat Latihan Kanji Canvas</h2>
        {kanjiHistory.length === 0 ? (
          <p className="mt-2 text-sm text-[#192741]/60">
            Belum cukup data. Coba tulis 1 kanji di tab <strong>Kanji</strong> lalu klik{" "}
            <strong>Cek Goresan</strong>.
          </p>
        ) : (
          <div className="mt-3 divide-y divide-[#192741]/10">
            {kanjiHistory.slice(0, 10).map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-2.5 text-sm">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FAF8F3] text-xl font-semibold text-[#192741]">
                    {item.character}
                  </span>
                  <div>
                    <div className="font-semibold text-[#192741]">
                      JLPT N{item.jlpt_level} · Mode {item.mode}
                    </div>
                    <div className="text-xs text-[#192741]/55">
                      {new Date(item.at).toLocaleString("id-ID")}
                    </div>
                  </div>
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                    item.passed
                      ? "bg-[#08665B]/12 text-[#08665B]"
                      : "bg-[#E77960]/15 text-[#c9563c]"
                  }`}
                >
                  {item.accuracy}% · {item.passed ? "Lulus" : "Ulangi"}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
