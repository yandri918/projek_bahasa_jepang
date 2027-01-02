"use client";

import { useEffect, useState } from "react";
import { useLearning } from "./LearningProvider";
import Image from "next/image";

type QuizItem = {
  prompt: string;
  choices: string[];
  correct: string;
  note: string;
  image?: string | null;
  passage?: string;
};

export const button =
  "rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-[#192741] transition hover:border-teal-600 hover:bg-teal-50/40 disabled:opacity-50";
const selected = " !border-[#192741] !bg-[#192741] !text-white hover:!bg-[#192741]";

const drills = [
  ["旅行の前にホテルを予約して（　）。", "おきます", "あります", "います", "～ておきます menyatakan persiapan. Saya akan memesan hotel sebelum bepergian."],
  ["この漢字の読み方を教えて（　）か。〈Permintaan sopan〉", "もらえません", "あげません", "しまいます", "～てもらえませんか dipakai untuk meminta bantuan. Bisakah Anda mengajari saya cara membaca kanji ini?"],
  ["日本に行った（　）がありますか。〈Pengalaman〉", "こと", "まま", "ばかり", "Bentuk lampau た + ことがある menyatakan pengalaman. Pernahkah kamu pergi ke Jepang?"],
  ["さっき昼ご飯を食べた（　）なので、まだお腹がいっぱいです。", "ばかり", "ながら", "つもり", "～たばかり berarti baru saja. Saya masih kenyang karena baru makan siang."],
  ["音楽を（　）ながら、部屋を掃除します。", "聞き", "聞く", "聞いた", "Buang ます dari 聞きます sebelum ながら. Saya membersihkan kamar sambil mendengarkan musik."],
  ["このペンは軽くて、字が（　）やすいです。", "書き", "書く", "書いて", "書きます menjadi 書きやすい. Pena ini ringan dan mudah dipakai untuk menulis."],
  ["明日は休み（　）、早く起きなくてもいいです。〈Sebab〉", "なので", "ながら", "たら", "Setelah kata benda 休み, gunakan なので untuk menyatakan alasan. Besok libur, jadi saya boleh bangun siang."],
  ["窓を開けた（　）寝てしまいました。〈Jendela tetap terbuka〉", "まま", "あとで", "ことが", "～たまま menunjukkan keadaan yang tetap berlangsung. Saya tertidur dengan jendela masih terbuka."],
  ["テレビの音をもう少し（　）してください。〈Kecilkan suara〉", "小さく", "小さいに", "小さな", "Untuk kata sifat berakhiran い, ganti い dengan く sebelum する. 小さくする berarti mengecilkan."],
  ["みんなで教室を（　）しましょう。〈Mari kita bersihkan kelas〉", "きれいに", "きれいく", "きれいな", "きれい termasuk kata sifat な. Gunakan に sebelum する. Partikel を menandai objek yang dibersihkan."],
].map(([prompt, correct, a, b, note], i) => {
  const choices = [a, b];
  choices.splice([1, 2, 0, 2, 1, 0, 1, 0, 2, 1][i], 0, correct);
  return { prompt, correct, choices, note, image: null };
});

export function PatternQuiz() {
  return <Quiz title="Pola Kalimat JFT 1" source="Pola Kalimat JFT 1 (contoh baru)" items={drills} />;
}

export function Quiz({ items, source, title }: { items: QuizItem[]; source: string; title: string }) {
  const learning = useLearning();
  const storageKey = "ai_sensei_diklat_" + title.replace(/[^a-zA-Z0-9]+/g, "_") + "_v1";
  const [answers, setAnswers] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  useEffect(() => {
    try {
      const saved = JSON.parse(learning.getItem(storageKey) ?? "{}")?.answers;
      if (Array.isArray(saved) && saved.length <= items.length &&
          saved.every((value, i) => items[i].choices.includes(value))) {
        setAnswers(saved);
        setIndex(Math.min(saved.length, items.length - 1));
      }
    } catch { /* Abaikan data lama yang rusak. */ }
  }, [items, learning, storageKey]);

  function save(next: string[]) {
    learning.setItem(storageKey, JSON.stringify({ answers: next }));
    setAnswers(next);
  }
  const score = answers.filter((answer, i) => answer === items[i].correct).length;
  const { prompt, correct, choices, note, image, passage } = items[index];
  const answer = answers[index];
  const progressPct = Math.round(((index + (answer ? 1 : 0)) / items.length) * 100);
  const isCorrect = answer === correct;

  return (
    <div className="space-y-4 rounded-xl border border-slate-200/80 bg-slate-50/40 p-4 sm:p-5">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
          <span className="font-semibold text-[#192741]">
            Soal {index + 1} dari {items.length}
          </span>
          <span className="rounded-full bg-teal-50 px-3 py-0.5 text-xs font-bold text-teal-800">
            Benar {score} / {answers.length} dijawab
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-teal-600 transition-all duration-300" style={{ width: `${progressPct}%` }} />
        </div>
      </div>

      <p className="text-sm text-slate-600">
        {passage
          ? "Baca teks berikut, lalu pilih jawaban yang sesuai."
          : image
            ? index >= 15
              ? prompt
              : "Pilih kosakata yang sesuai dengan gambar."
            : prompt.includes("【")
              ? "Pilih cara membaca kata di dalam tanda 【 】."
              : "Pilih jawaban yang paling sesuai untuk melengkapi kalimat."}
      </p>

      {passage && (
        <p lang="ja" className="whitespace-pre-line rounded-xl border-l-4 border-teal-600 bg-teal-50 p-4 text-lg leading-loose">
          {passage.replace(/／/g, "\n")}
        </p>
      )}

      {image ? (
        <div className="rounded-xl border border-slate-200 bg-white p-3">
          <Image src={image} alt={prompt} width={240} height={200} unoptimized className="mx-auto h-48 w-full object-contain" />
        </div>
      ) : (
        <p lang="ja" className="whitespace-pre-line rounded-xl border border-slate-200 bg-white p-5 text-xl leading-loose">
          {prompt.replace(/／/g, "\n").replace("＿", answer ? correct : "（　）")}
        </p>
      )}

      <div className="grid gap-2 sm:grid-cols-2">
        {choices.map((choice) => {
          const picked = answer === choice;
          const rightChoice = answer && choice === correct;
          let style = "border-slate-200 bg-white text-[#192741] hover:border-teal-600 hover:bg-teal-50/40";
          if (answer) {
            if (rightChoice) style = "border-emerald-600 bg-emerald-50 text-emerald-900";
            else if (picked) style = "border-rose-500 bg-rose-50 text-rose-900";
            else style = "border-slate-200 bg-white/60 text-slate-400";
          }
          return (
            <button
              type="button"
              lang="ja"
              key={choice}
              aria-disabled={!!answer}
              className={`rounded-xl border px-4 py-3 text-left text-base font-semibold transition ${style}`}
              onClick={() => {
                if (!answer) save([...answers, choice]);
              }}
            >
              {choice}
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {answer && (
          <div
            className={`space-y-3 rounded-xl border p-4 ${
              isCorrect ? "border-emerald-200 bg-emerald-50/80 text-emerald-950" : "border-amber-200 bg-amber-50/80 text-amber-950"
            }`}
          >
            <p className="font-bold">
              {isCorrect ? "Benar!" : `Belum tepat. Jawaban yang benar adalah ${correct}.`}
            </p>
            <p className="text-sm leading-relaxed">{note}</p>
            {index + 1 < items.length ? (
              <button type="button" className={button + selected} onClick={() => setIndex(index + 1)}>
                Soal berikutnya
              </button>
            ) : (
              <button
                type="button"
                className={button + selected}
                onClick={() => {
                  setIndex(0);
                  save([]);
                }}
              >
                Ulangi latihan · {score}/{items.length}
              </button>
            )}
          </div>
        )}
      </div>

      <p className="text-xs text-slate-500">Diadaptasi dari {source}. Progres disimpan per paket.</p>
    </div>
  );
}
