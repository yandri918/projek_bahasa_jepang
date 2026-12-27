import { mathQuestions, japaneseQuestions, type PracticeItem } from "@/data/imJapanPractice";

export const subjects = {
  math: "Matematika",
  japanese: "Bahasa Jepang dasar",
  fitness: "Kesamaptaan & fisik",
  interview: "Simulasi Wawancara",
  psych: "Latihan Psikotes",
} as const;

export type Subject = keyof typeof subjects;
export type Exam = "math" | "japanese";
export const exams = {
  math: { bank: mathQuestions, key: "ai_sensei_im_japan_math_tryout_best_v1" },
  japanese: { bank: japaneseQuestions, key: "ai_sensei_im_japan_japanese_tryout_best_v1" },
};
export const mathDuration = 30 * 60;
export const mathTarget = 35;

function shuffled<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function prepareQuestions(bank: PracticeItem[], quick: boolean) {
  const topics = Array.from(new Set(bank.map(q => q.topic)));
  const selection = quick
    ? topics.flatMap(topic => shuffled(bank.filter(q => q.topic === topic)).slice(0, 2))
    : bank;
  return shuffled(selection).map(q => ({ ...q, choices: shuffled(q.choices) }));
}

export function grade(questions: PracticeItem[], answers: Record<number,string>) {
  const missed = questions.filter((q,i) => q.answer !== answers[i]);
  const correct = questions.length - missed.length;
  const empty = questions.filter((_,i) => !answers[i]).length;
  return { correct, missed, empty, wrong: missed.length - empty };
}

export const profiles = [
  { name: "Latihan 3 km", distance: 3000, seconds: 900, push: 35, sit: 25 },
  { name: "Portal · Pria", distance: 2400, seconds: 720, push: 35, sit: 25 },
  { name: "Portal · Wanita", distance: 1500, seconds: 660, push: 20, sit: 15 },
];
export type Target = typeof profiles[number];

export function clockTime(seconds: number) {
  const rounded = Math.round(seconds);
  return [Math.floor(rounded / 60), rounded % 60].map(n => String(n).padStart(2,"0")).join(":");
}

export function assessFitness(target: Target, entries: string[]) {
  if (entries.length !== 4 || entries.some(value => !/^\d{1,3}$/.test(value))) return null;
  const [minutes, seconds, push, sit] = entries.map(Number);
  const total = minutes * 60 + seconds;
  if (seconds >= 60 || !total) return null;
  const gaps = [Math.max(0, total - target.seconds), Math.max(0, target.push - push), Math.max(0, target.sit - sit)];
  return { gaps, reached: gaps.filter(g => !g).length, pace: clockTime(total * 1000 / target.distance) };
}
