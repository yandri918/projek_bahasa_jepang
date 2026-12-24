export interface ReadingQuestion {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}

const japanese = (s: unknown): s is string =>
  typeof s === "string" && /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(s)
  && !/[A-Za-z]/.test(s);

export function validateQuiz(raw: unknown): ReadingQuestion[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  return raw.filter((q): q is ReadingQuestion => {
    if (!q || !japanese(q.question) || seen.has(q.question) ||
        !Array.isArray(q.options) || q.options.length !== 3 || !q.options.every(japanese) ||
        new Set(q.options.map((s: string) => s.trim().normalize("NFKC"))).size !== 3 ||
        !Number.isInteger(q.answer) || q.answer < 0 || q.answer > 2 ||
        typeof q.explanation !== "string" || !/[a-z]{3}/i.test(q.explanation)) return false;
    seen.add(q.question);
    return true;
  }).slice(0, 3);
}

// Adaptasi editorial dari artikel yang ditemukan melalui Apify. Bukan berita langsung.
export const featuredLesson = {
  url: "https://www.nippon.com/ja/articles/-/58761",
  title: "冬の食卓と白菜",
  plain: "日本では、冬によく白菜を食べます。鍋に入れたり、漬物にしたりします。生の白菜はシャキシャキしています。煮ると、やわらかくなって、甘みが出ます。",
  ruby: "日本(にほん)では、冬(ふゆ)によく白菜(はくさい)を食(た)べます。鍋(なべ)に入(い)れたり、漬物(つけもの)にしたりします。生(なま)の白菜(はくさい)はシャキシャキしています。煮(に)ると、やわらかくなって、甘(あま)みが出(で)ます。",
  translation: "Di Jepang, orang sering makan sawi putih saat musim dingin. Sawi putih bisa dimasukkan ke dalam masakan berkuah atau dibuat acar. Saat mentah teksturnya renyah. Setelah direbus, teksturnya menjadi lembut dan rasa manisnya keluar.",
  grammar: "～と menunjukkan hasil yang biasanya terjadi. Dalam 煮ると、やわらかくなります, sawi menjadi lembut ketika direbus.",
  words: [
    {word:"白菜", reading:"はくさい", meaning_id:"sawi putih"},
    {word:"漬物", reading:"つけもの", meaning_id:"acar Jepang"},
    {word:"煮る", reading:"にる", meaning_id:"merebus"},
    {word:"冬", reading:"ふゆ", meaning_id:"musim dingin"},
  ],
  quiz: [
    {question:"日本では、いつ白菜をよく食べますか。",options:["春","冬","夏"],answer:1,explanation:"冬によく食べます berarti sering dimakan pada musim dingin."},
    {question:"生の白菜はどんな食感ですか。",options:["シャキシャキしています","とろとろです","もちもちしています"],answer:0,explanation:"生 berarti mentah. シャキシャキ menggambarkan tekstur renyah."},
    {question:"白菜を煮ると、どうなりますか。",options:["かたくなります","辛くなります","やわらかくなります"],answer:2,explanation:"煮ると berarti ketika direbus. Teksturnya menjadi lembut, やわらかくなります。"},
  ],
};
