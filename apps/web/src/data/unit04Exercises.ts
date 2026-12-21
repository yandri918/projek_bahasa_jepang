import type { UnitExercise } from "@/types/learning";

export const UNIT_04_EXERCISES: UnitExercise[] = [
  {
    id: "u04-q1",
    conceptCode: "N5-PARTICLE-DE-LOC",
    promptJa: "図書館（　）本を読みます。",
    promptFurigana: "としょかん（　）ほんをよみます。",
    promptId: "Saya membaca buku di perpustakaan.",
    options: ["で", "に", "を"],
    correctAnswer: "で",
    hintId: "Perhatikan kata kerjanya: 読みます (membaca) adalah aktivitas aktif yang berlangsung di suatu tempat.",
    explanationId:
      "Gunakan partikel で untuk menandai tempat berlangsungnya suatu aktivitas aktif (membaca, belajar, makan).",
    comparisonJa: "図書館に行きます。(Pergi ke perpustakaan → tujuan, pakai に)",
    comparisonId: "Bandingkan dengan tujuan perpindahan yang menggunakan に.",
  },
  {
    id: "u04-q2",
    conceptCode: "N5-PARTICLE-NI-DEST",
    promptJa: "あした学校（　）行きます。",
    promptFurigana: "あしたがっこう（　）いきます。",
    promptId: "Besok saya pergi ke sekolah.",
    options: ["に", "で", "は"],
    correctAnswer: "に",
    hintId: "Kata kerja 行きます (pergi) menyatakan arah/tujuan perpindahan.",
    explanationId:
      "Gunakan partikel に (atau へ) untuk tujuan perpindahan dengan kata kerja seperti 行きます, 来ます, dan 帰ります.",
    comparisonJa: "学校で勉強します。(Belajar di sekolah → lokasi aktivitas, pakai で)",
    comparisonId: "Jika menjelaskan kegiatan di sekolah, gunakan で.",
  },
  {
    id: "u04-q3",
    conceptCode: "N5-PARTICLE-DE-LOC",
    promptJa: "カフェ（　）コーヒーを飲みます。",
    promptFurigana: "カフェ（　）コーヒーをのみます。",
    promptId: "Saya minum kopi di kafe.",
    options: ["で", "に", "へ"],
    correctAnswer: "で",
    hintId: "Minum kopi (飲みます) adalah kegiatan yang dilakukan di dalam kafe.",
    explanationId:
      "Karena 'minum kopi' adalah aktivitas yang dilakukan di kafe, partikel lokasi yang tepat adalah で.",
    comparisonJa: "カフェに入ります。(Masuk ke kafe → tujuan masuk, pakai に)",
    comparisonId: "Untuk tindakan masuk/menuju kafe, gunakan に.",
  },
  {
    id: "u04-q4",
    conceptCode: "N5-PARTICLE-TRANSFER",
    promptJa: "日曜日に駅（　）友達を待ちます。",
    promptFurigana: "にちようびにえき（　）ともだちをまちます。",
    promptId: "Pada hari Minggu, saya menunggu teman di stasiun. (Soal Transfer)",
    options: ["で", "に", "を"],
    correctAnswer: "で",
    hintId: "Menunggu (待ちます) adalah aktivitas yang dilakukan di stasiun.",
    explanationId:
      "Tepat! 待ちます (menunggu) dianggap sebagai aktivitas di suatu lokasi sehingga menggunakan で. (Tips: kanji 待 juga bisa kamu latih di tab Kanji!)",
    comparisonJa: "駅に着きます。(Tiba di stasiun → titik tiba, pakai に)",
    comparisonId: "Jika menyatakan 'tiba' (着きます), gunakan に.",
    isTransfer: true,
  },
];
