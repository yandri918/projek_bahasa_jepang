"use client";
import { useChallengeProgress } from "./useChallengeProgress";

import React, { useState } from "react";
import { Award, CheckCircle2, Layers, Volume2, XCircle } from "lucide-react";
import fukushuuTests from "@/data/nihongoChallengeFukushuuN4.json";
import specialTopics from "@/data/nihongoChallengeSpecialN4.json";
import finalTest from "@/data/nihongoChallengeFinalTestN4.json";

function speakJa(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "ja-JP";
  utter.rate = 0.88;
  window.speechSynthesis.speak(utter);
}

interface QuestionItem {
  number?: number;
  promptJa: string;
  options: string[];
  correctAnswer: string;
  explanationId: string;
}

function QuestionList({
  progress,
  prefix,
  questions,
}: {
  progress: ReturnType<typeof useChallengeProgress>;
  prefix: string;
  questions: QuestionItem[];
}) {
  const { answers, answer, retry } = progress;
  const wrong = questions.flatMap((q, i) => {
    const id = `${prefix}-${i}`;
    return answers[id] && answers[id] !== q.correctAnswer ? [id] : [];
  });
  const answeredCount = questions.filter((_, i) => answers[`${prefix}-${i}`]).length;
  const correctCount = questions.filter(
    (q, i) => answers[`${prefix}-${i}`] === q.correctAnswer
  ).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#192741]/10 bg-[#FAF8F3] px-4 py-2.5 text-xs font-bold text-[#192741]">
        <span>
          Dijawab: {answeredCount} / {questions.length}
        </span>
        <span className="text-[#08665B]">
          Skor Benar: {correctCount} / {questions.length}
        </span>
      </div>
      {wrong.length > 0 && (
        <button type="button" className="text-sm font-bold text-teal-800 underline" onClick={() => retry(wrong)}>
          Ulangi {wrong.length} soal yang salah
        </button>
      )}
      {questions.map((q, idx) => {
        const key = `${prefix}-${idx}`;
        const picked = answers[key];
        const isRight = picked === q.correctAnswer;
        return (
          <div
            key={key}
            className="rounded-xl border border-[#192741]/10 bg-[#FAF8F3] p-4 space-y-3"
          >
            <p className="whitespace-pre-line text-sm font-bold leading-relaxed text-[#192741]" lang="ja">
              {q.number ?? idx + 1}. {q.promptJa}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {q.options.map((opt) => {
                const isChosen = picked === opt;
                const isAnswer = opt === q.correctAnswer;
                let cls = "border-[#192741]/15 bg-white text-[#192741] hover:border-[#08665B]";
                if (picked) {
                  if (isAnswer) cls = "border-emerald-600 bg-emerald-50 text-emerald-900";
                  else if (isChosen) cls = "border-rose-500 bg-rose-50 text-rose-900";
                  else cls = "border-[#192741]/10 bg-white/60 text-[#192741]/40";
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={!!picked}
                    onClick={() => {
                      answer(key, opt, q.correctAnswer);
                    }}
                    className={`rounded-xl border px-3.5 py-2.5 text-left text-sm font-semibold transition ${cls}`}
                    lang="ja"
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {picked && (
              <div
                className={`flex items-start gap-2 rounded-xl border p-3 text-xs leading-relaxed ${
                  isRight
                    ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                    : "border-amber-200 bg-amber-50 text-amber-950"
                }`}
              >
                {isRight ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                )}
                <div>
                  <p className="font-bold">
                    {isRight ? "Benar!" : `Belum tepat. Kunci: ${q.correctAnswer}`}
                  </p>
                  <p className="mt-0.5">{q.explanationId}</p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function NihongoChallengeMasteryView() {
  const progress = useChallengeProgress("mastery");
  const finalResults = finalTest.sections.flatMap(s => s.questions.map((q, i) => {
    const choice = progress.answers[`final-${s.part}-${i}`];
    return { choice, correct: choice === q.correctAnswer };
  }));
  const [section, setSection] = useState<"fukushuu" | "special" | "final">("fukushuu");
  const [testIdx, setTestIdx] = useState(0);
  const [specialTab, setSpecialTab] = useState<"pairs" | "conjunctions" | "text">("pairs");
  const [finalIdx, setFinalIdx] = useState(0);

  const activeFukushuu = fukushuuTests[testIdx] ?? fukushuuTests[0];
  const activeFinalSection = finalTest.sections[finalIdx] ?? finalTest.sections[0];

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#192741]/10 bg-white p-4 shadow-sm space-y-3">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E77960]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#c9563c]">
            <Award className="h-3.5 w-3.5" /> Uji Ulang, Topik Khusus &amp; Tes Akhir Adaptasi (207 Soal)
          </span>
          <h3 className="mt-1 text-base font-extrabold text-[#192741]">
            ふくしゅう問題 1–8 · 他動詞と自動詞 · 接続詞 · 文章の文法 · 文法ふくしゅうテスト
          </h3>
          {section === "final" && (
            <p role="status" className="mt-2 text-sm font-bold text-teal-800">
              Total tes akhir · {finalResults.filter(r => r.choice).length}/{finalResults.length} dijawab
              {" · "}{finalResults.filter(r => r.correct).length} benar
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {[
            { id: "fukushuu" as const, label: "8 Uji Ulang (120 Soal)" },
            { id: "special" as const, label: "Topik Khusus & Teks (43 Soal)" },
            { id: "final" as const, label: "Tes Akhir Tata Bahasa (44 Soal)" },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSection(t.id)}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                section === t.id
                  ? "bg-[#08665B] text-white"
                  : "bg-[#FAF8F3] text-[#192741]/75 hover:text-[#192741]"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {section === "fukushuu" && (
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {fukushuuTests.map((t, i) => (
              <button
                key={t.testNumber}
                type="button"
                onClick={() => setTestIdx(i)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  testIdx === i
                    ? "border-[#192741] bg-[#192741] text-white"
                    : "border-[#192741]/15 bg-[#FAF8F3] text-[#192741]"
                }`}
              >
                Uji Ulang {t.testNumber} · {t.questions.filter((_, j) => progress.answers[`f-${t.testNumber}-${j}`]).length}/{t.questions.length}
              </button>
            ))}
          </div>
          <div>
            <h4 className="text-lg font-extrabold text-[#192741]" lang="ja">
              {activeFukushuu.titleJa}
            </h4>
            <p className="text-xs text-[#192741]/70">{activeFukushuu.titleId}</p>
          </div>
          <QuestionList progress={progress}
            key={`fukushuu-${activeFukushuu.testNumber}`}
            prefix={`f-${activeFukushuu.testNumber}`}
            questions={activeFukushuu.questions}
          />
        </div>
      )}

      {section === "special" && (
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "pairs" as const, label: "他動詞・自動詞 (18 Pasangan + 4 Soal)" },
              { id: "conjunctions" as const, label: "接続詞 Kata Hubung (14 + 14 Soal)" },
              { id: "text" as const, label: "文章の文法 Tata Bahasa Teks (5 Teks · 25 Soal)" },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setSpecialTab(st.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  specialTab === st.id
                    ? "border-[#192741] bg-[#192741] text-white"
                    : "border-[#192741]/15 bg-[#FAF8F3] text-[#192741]"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {specialTab === "pairs" && (
            <div className="space-y-5">
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {specialTopics.jidoushiTadoushi.pairs.map((p, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[#192741]/10 bg-[#FAF8F3] p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-extrabold text-[#192741]" lang="ja">
                        {p.transitiveJa} ↔ {p.intransitiveJa}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakJa(`${p.transitiveJa}、${p.intransitiveJa}`)}
                        className="rounded-lg border border-[#192741]/10 bg-white p-1 text-[#08665B]"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-[#08665B]" lang="ja">{p.reading}</p>
                    <p className="text-xs text-[#192741]/80">{p.meaningId}</p>
                    <p className="text-xs text-[#192741]" lang="ja">{p.exampleJa}</p>
                    <p className="text-[11px] text-[#192741]/65">{p.exampleId}</p>
                  </div>
                ))}
              </div>
              <QuestionList progress={progress} prefix="jidoushi" questions={specialTopics.jidoushiTadoushi.quiz} />
            </div>
          )}

          {specialTab === "conjunctions" && (
            <div className="space-y-5">
              <div className="grid gap-2.5 sm:grid-cols-2">
                {specialTopics.conjunctions.items.map((c, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-[#192741]/10 bg-[#FAF8F3] p-3.5 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-base font-extrabold text-[#192741]" lang="ja">
                        {c.wordJa}
                      </span>
                      <button
                        type="button"
                        onClick={() => speakJa(c.exampleJa)}
                        className="rounded-lg border border-[#192741]/10 bg-white p-1 text-[#08665B]"
                      >
                        <Volume2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <p className="text-xs font-semibold text-[#08665B]">{c.meaningId}</p>
                    <p className="text-xs text-[#192741]/80">{c.usageId}</p>
                    <p className="text-xs font-medium text-[#192741]" lang="ja">{c.exampleJa}</p>
                    <p className="text-[11px] text-[#192741]/65">{c.exampleId}</p>
                  </div>
                ))}
              </div>
              <QuestionList progress={progress} prefix="conj" questions={specialTopics.conjunctions.quiz} />
            </div>
          )}

          {specialTab === "text" && (
            <div className="space-y-6">
              {specialTopics.textGrammar.map((tg) => (
                <div
                  key={tg.number}
                  className="rounded-xl border border-[#192741]/15 bg-white p-4 space-y-4"
                >
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-md bg-[#08665B]/10 px-2 py-0.5 text-[11px] font-bold text-[#08665B]">
                      <Layers className="h-3 w-3" /> 文章の文法 · 問題 {tg.number}
                    </span>
                    <h5 className="mt-1 text-base font-extrabold text-[#192741]">{tg.titleId}</h5>
                  </div>
                  <p className="whitespace-pre-line rounded-xl border border-[#192741]/10 bg-[#FAF8F3] p-4 text-sm leading-loose text-[#192741]" lang="ja">
                    {tg.passageJa}
                  </p>
                  <QuestionList progress={progress} prefix={`tg-${tg.number}`} questions={tg.questions} />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {section === "final" && (
        <div className="rounded-2xl border border-[#192741]/10 bg-white p-5 shadow-sm space-y-4">
          <div className="flex flex-wrap gap-2">
            {finalTest.sections.map((s, i) => (
              <button
                key={s.part}
                type="button"
                onClick={() => setFinalIdx(i)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                  finalIdx === i
                    ? "border-[#192741] bg-[#192741] text-white"
                    : "border-[#192741]/15 bg-[#FAF8F3] text-[#192741]"
                }`}
              >
                {s.part} · {s.questions.filter((_, j) => progress.answers[`final-${s.part}-${j}`]).length}/{s.questions.length}
              </button>
            ))}
          </div>
          <div>
            <h4 className="text-lg font-extrabold text-[#192741]">
              {activeFinalSection.part} — {activeFinalSection.titleId}
            </h4>
            <p className="text-xs text-[#192741]/70">{activeFinalSection.instructionId}</p>
          </div>
          <QuestionList progress={progress}
            key={`final-${activeFinalSection.part}`}
            prefix={`final-${activeFinalSection.part}`}
            questions={activeFinalSection.questions}
          />
        </div>
      )}
    </div>
  );
}
