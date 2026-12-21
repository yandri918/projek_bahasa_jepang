import type { GrammarPoint } from "@/types/learning";

/**
 * Curated JLPT N5–N1 Bunpou (Tata Bahasa) starter dataset aligned with PRD v1.1.
 * Automatically merges with live Supabase `public.grammar_points` when available.
 */
export const BUNPOU_STARTER_DATA: GrammarPoint[] = [
  // ======================== N5 ========================
  {
    id: 1,
    external_id: "n5-ni-vs-de",
    jlpt_level: 5,
    pattern: "〜に vs 〜で (Tujuan vs Lokasi Kegiatan)",
    formation: "Tempat + に + kata kerja gerak (行きます/来ます) | Tempat + で + kata kerja aktivitas",
    politeness_level: "polite",
    meaning_id: "ke (tujuan) vs di (tempat aktivitas)",
    meaning_en: "to (destination) vs at/in (location of action)",
    explanation_id:
      "Gunakan に untuk menandai arah/tujuan perpindahan (pergi ke, datang ke, pulang ke). Gunakan で untuk menandai lokasi tempat berlangsungnya suatu aktivitas aktif (membaca, makan, belajar, bekerja).",
    examples: [
      {
        ja: "図書館に行きます。",
        reading: "としょかん に いきます。",
        id: "Saya pergi ke perpustakaan.",
      },
      {
        ja: "図書館で本を読みます。",
        reading: "としょかん で ほん を よみます。",
        id: "Saya membaca buku di perpustakaan.",
      },
    ],
    confused_with: ["〜へ (arah lebih umum)", "〜にあります (keberadaan benda/orang)"],
    quickQuiz: {
      promptJa: "毎日カフェ（　）日本語を勉強します。",
      promptId: "Setiap hari saya belajar bahasa Jepang di kafe.",
      options: ["で", "に", "を"],
      correctAnswer: "で",
      explanationId: "勉強します (belajar) adalah aktivitas di dalam kafe, jadi pakai で.",
    },
  },
  {
    id: 2,
    external_id: "n5-te-imasu",
    jlpt_level: 5,
    pattern: "〜ています",
    formation: "Kata kerja bentuk て + います",
    politeness_level: "polite",
    meaning_id: "sedang melakukan / dalam keadaan ~",
    meaning_en: "is doing / state of being",
    explanation_id:
      "Menyatakan aktivitas yang sedang berlangsung saat ini, kebiasaan rutin, atau kondisi hasil dari suatu perubahan (misal: menikah, tinggal di suatu kota).",
    examples: [
      {
        ja: "今、漢字を書いています。",
        reading: "いま、かんじ を かいて います。",
        id: "Sekarang saya sedang menulis kanji.",
      },
      {
        ja: "東京に住んでいます。",
        reading: "とうきょう に すんで います。",
        id: "Saya tinggal di Tokyo.",
      },
    ],
    confused_with: ["〜ます (kebiasaan/masa depan)", "〜てあります (keadaan disengaja)"],
    quickQuiz: {
      promptJa: "あそこで友達が待って（　）。",
      promptId: "Di sana teman sedang menunggu.",
      options: ["います", "あります", "します"],
      correctAnswer: "います",
      explanationId: "Untuk menyatakan sedang menunggu (aktivitas berlangsung), gunakan bentuk て + います.",
    },
  },
  {
    id: 3,
    external_id: "n5-tai-desu",
    jlpt_level: 5,
    pattern: "〜たいです",
    formation: "Kata kerja bentuk ます (hapus ます) + たいです",
    politeness_level: "polite",
    meaning_id: "ingin ~",
    meaning_en: "want to ~",
    explanation_id:
      "Digunakan untuk menyatakan keinginan diri sendiri (atau bertanya kepada lawan bicara secara sopan). Untuk keinginan orang ketiga, biasanya dipakai 〜たがっています.",
    examples: [
      {
        ja: "日本で働きたいです。",
        reading: "にほん で はたらきたい です。",
        id: "Saya ingin bekerja di Jepang.",
      },
      {
        ja: "寿司を食べたいです。",
        reading: "すし を たべたい です。",
        id: "Saya ingin makan sushi.",
      },
    ],
    confused_with: ["〜がほしいです (menginginkan benda)", "〜たがっています (keinginan orang ketiga)"],
    quickQuiz: {
      promptJa: "来年、日本へ（　）です。",
      promptId: "Tahun depan saya ingin pergi ke Jepang.",
      options: ["行きたい", "行くたい", "行ってたい"],
      correctAnswer: "行きたい",
      explanationId: "行きます → hapus ます menjadi 行き + たい = 行きたい.",
    },
  },

  // ======================== N4 ========================
  {
    id: 4,
    external_id: "n4-te-miru",
    jlpt_level: 4,
    pattern: "〜てみる",
    formation: "Kata kerja bentuk て + みる / みます",
    politeness_level: "neutral",
    meaning_id: "mencoba melakukan ~",
    meaning_en: "try doing ~",
    explanation_id:
      "Menyatakan mencoba melakukan sesuatu untuk melihat hasilnya atau merasakan pengalamannya.",
    examples: [
      {
        ja: "この漢字を書いてみます。",
        reading: "この かんじ を かいて みます。",
        id: "Saya akan mencoba menulis kanji ini.",
      },
      {
        ja: "納豆を食べてみましたが、おいしかったです。",
        reading: "なっとう を たべて みましたが、おいしかった です。",
        id: "Saya mencoba makan natto, ternyata enak.",
      },
    ],
    confused_with: ["〜ようとする (berusaha keras melakukan)"],
    quickQuiz: {
      promptJa: "分からないときは、AI先生に聞いて（　）。",
      promptId: "Saat tidak paham, cobalah bertanya kepada AI Sensei.",
      options: ["みてください", "してください", "いてください"],
      correctAnswer: "みてください",
      explanationId: "Bentuk て + みてください berarti 'cobalah lakukan ~'.",
    },
  },
  {
    id: 5,
    external_id: "n4-nakereba-naranai",
    jlpt_level: 4,
    pattern: "〜なければならない",
    formation: "Kata kerja bentuk ない (hapus い) + ければならない",
    politeness_level: "polite",
    meaning_id: "harus ~",
    meaning_en: "must / have to ~",
    explanation_id:
      "Menyatakan kewajiban atau keharusan. Dalam percakapan sehari-hari sering disingkat menjadi 〜なきゃ atau 〜ないと.",
    examples: [
      {
        ja: "明日までにレポートを出さなければなりません。",
        reading: "あした までに レポート を ださなければ なりません。",
        id: "Saya harus mengumpulkan laporan paling lambat besok.",
      },
    ],
    confused_with: ["〜なくてもいい (tidak harus)", "〜てはいけない (tidak boleh)"],
    quickQuiz: {
      promptJa: "もう遅いので、そろそろ帰ら（　）。",
      promptId: "Karena sudah larut, sebentar lagi saya harus pulang.",
      options: ["なければなりません", "なくてもいいです", "てはいけません"],
      correctAnswer: "なければなりません",
      explanationId: "帰らない → 帰らなければなりません (harus pulang).",
    },
  },

  // ======================== N3 ========================
  {
    id: 6,
    external_id: "n3-koto-ni-naru",
    jlpt_level: 3,
    pattern: "〜ことになる / 〜に変更になる",
    formation: "Kata kerja bentuk kamus / ない + ことになる | Kata benda + になる",
    politeness_level: "polite",
    meaning_id: "diputuskan bahwa ~ / dijadwalkan menjadi ~",
    meaning_en: "it has been decided that ~",
    explanation_id:
      "Menyatakan keputusan yang datang dari pihak luar, perusahaan, aturan, atau hasil rapat (bukan semata keputusan pribadi). Sangat sering muncul dalam pengumuman kerja JLPT N3.",
    examples: [
      {
        ja: "会議は金曜日に変更になりました。",
        reading: "かいぎ は きんようび に へんこう に なりました。",
        id: "Rapat telah diputuskan berubah ke hari Jumat.",
      },
      {
        ja: "来月から大阪で働くことになりました。",
        reading: "らいげつ から おおさか で はたらく こと に なりました。",
        id: "Diputuskan bahwa mulai bulan depan saya bekerja di Osaka.",
      },
    ],
    confused_with: ["〜ことにする (keputusan pribadi sendiri)"],
    quickQuiz: {
      promptJa: "会社の決定で、来月転勤する（　）。",
      promptId: "Berdasarkan keputusan perusahaan, diputuskan saya pindah tugas bulan depan.",
      options: ["ことになりました", "ことにしました", "わけではありません"],
      correctAnswer: "ことになりました",
      explanationId: "Karena keputusan berasal dari perusahaan (pihak luar), gunakan ことになりました.",
    },
  },
  {
    id: 7,
    external_id: "n3-wake-dewa-nai",
    jlpt_level: 3,
    pattern: "〜わけではない",
    formation: "Bentuk biasa (Kata kerja / Kata sifat い) + わけではない | Kata benda + というわけではない",
    politeness_level: "neutral",
    meaning_id: "bukan berarti ~",
    meaning_en: "it does not necessarily mean that ~",
    explanation_id:
      "Digunakan untuk menyangkal sebagian kesimpulan agar tidak disalahpahami secara mutlak.",
    examples: [
      {
        ja: "日本語が嫌いなわけではないですが、漢字が難しいです。",
        reading: "にほんご が きらいな わけでは ない ですが、かんじ が むずかしい です。",
        id: "Bukan berarti saya benci bahasa Jepang, hanya saja kanjinya sulit.",
      },
    ],
    confused_with: ["〜わけがない (mustahil)", "〜わけにはいかない (tidak bisa karena situasi)"],
    quickQuiz: {
      promptJa: "高い店がいつもおいしい（　）。",
      promptId: "Bukan berarti restoran mahal selalu enak.",
      options: ["わけではない", "わけがない", "ことになった"],
      correctAnswer: "わけではない",
      explanationId: "Menyatakan penyangkalan parsial ('bukan berarti selalu') menggunakan わけではない.",
    },
  },

  // ======================== N2 ========================
  {
    id: 8,
    external_id: "n2-te-itadakenai-deshouka",
    jlpt_level: 2,
    pattern: "〜ていただけないでしょうか",
    formation: "Kata kerja bentuk て + いただけないでしょうか",
    politeness_level: "keigo",
    meaning_id: "mohon kiranya berkenan ~ (permintaan sangat sopan)",
    meaning_en: "would you be so kind as to ~",
    explanation_id:
      "Ungkapan permintaan tidak langsung yang sangat sopan dalam email bisnis, memo kantor, atau layanan pelanggan/SSW 2 di Jepang.",
    examples: [
      {
        ja: "納期について、再検討していただけないでしょうか。",
        reading: "のうき に ついて、さいけんとう して いただけない でしょうか。",
        id: "Mengenai tenggat pengiriman, mohon kiranya berkenan meninjau ulang.",
      },
    ],
    confused_with: ["〜てください (terlalu langsung untuk atasan/klien)", "〜ていただけますか (sopan, sedikit lebih langsung)"],
    quickQuiz: {
      promptJa: "お忙しいところ恐れ入りますが、資料をご確認（　）。",
      promptId: "Mohon maaf mengganggu kesibukan Anda, kiranya berkenan memeriksa dokumen ini.",
      options: ["いただけないでしょうか", "してください", "してもいいですか"],
      correctAnswer: "いただけないでしょうか",
      explanationId: "Dalam konteks bisnis sangat sopan dengan ご確認, pasangannya adalah いただけないでしょうか.",
    },
  },
  {
    id: 9,
    external_id: "n2-wake-niwa-ikanai",
    jlpt_level: 2,
    pattern: "〜わけにはいかない",
    formation: "Kata kerja bentuk kamus + わけにはいかない",
    politeness_level: "neutral",
    meaning_id: "tidak bisa / tidak mungkin (karena tanggung jawab atau norma)",
    meaning_en: "cannot afford to / cannot do (due to circumstances)",
    explanation_id:
      "Menyatakan bahwa meskipun secara fisik bisa dilakukan, secara moral, sosial, atau situasi hal tersebut tidak dapat dilakukan.",
    examples: [
      {
        ja: "約束したので、行かないわけにはいかない。",
        reading: "やくそく したので、いかない わけには いかない。",
        id: "Karena sudah berjanji, saya tidak mungkin tidak pergi.",
      },
    ],
    confused_with: ["〜わけではない (bukan berarti)", "〜わけがない (mustahil)"],
    quickQuiz: {
      promptJa: "大事な試験の前日なので、夜更かしする（　）。",
      promptId: "Karena besok ujian penting, saya tidak bisa begadang.",
      options: ["わけにはいかない", "わけではない", "ことにした"],
      correctAnswer: "わけにはいかない",
      explanationId: "Tidak bisa melakukan karena situasi/tanggung jawab → わけにはいかない.",
    },
  },

  // ======================== N1 ========================
  {
    id: 10,
    external_id: "n1-zaru-o-enai",
    jlpt_level: 1,
    pattern: "〜ざるを得ない",
    formation: "Kata kerja bentuk ない (hapus ない) + ざるを得ない (する → せざるを得ない)",
    politeness_level: "written",
    meaning_id: "terpaksa harus ~ / mau tidak mau ~",
    meaning_en: "cannot help but / have no choice but to ~",
    explanation_id:
      "Menyatakan bahwa pembicara sebenarnya enggan, tetapi tidak ada pilihan lain selain melakukan tindakan tersebut. Umum pada artikel opini, berita, dan esai JLPT N1.",
    examples: [
      {
        ja: "予算が足りないため、計画を見直さざるを得ない。",
        reading: "よさん が たりない ため、けいかく を みなおさざる を えない。",
        id: "Karena anggaran tidak mencukupi, mau tidak mau kami harus meninjau ulang rencana.",
      },
    ],
    confused_with: ["〜ないわけにはいかない (lebih percakapan/umum)"],
    quickQuiz: {
      promptJa: "台風が接近しているため、イベントを中止（　）。",
      promptId: "Karena topan mendekat, acara terpaksa harus dibatalkan.",
      options: ["せざるを得ない", "しざるを得ない", "するざるを得ない"],
      correctAnswer: "せざるを得ない",
      explanationId: "Bentuk khusus untuk する adalah せざるを得ない.",
    },
  },
  {
    id: 11,
    external_id: "n1-o-fumaete",
    jlpt_level: 1,
    pattern: "〜を踏まえて",
    formation: "Kata benda + を踏まえて / を踏まえた + Kata benda",
    politeness_level: "written",
    meaning_id: "berdasarkan ~ / dengan mempertimbangkan ~",
    meaning_en: "based on / taking into account ~",
    explanation_id:
      "Menunjukkan bahwa keputusan, argumen, atau tindakan berikutnya diambil setelah mempertimbangkan fakta, hasil survei, atau pengalaman sebelumnya.",
    examples: [
      {
        ja: "前回の議論を踏まえて、新しい方針を提案します。",
        reading: "ぜんかい の ぎろん を ふまえて、あたらしい ほうしん を ていあん します。",
        id: "Berdasarkan diskusi sebelumnya, saya mengusulkan kebijakan baru.",
      },
    ],
    confused_with: ["〜に基づいて (berdasarkan standar/aturan baku)"],
    quickQuiz: {
      promptJa: "現場からの意見（　）、マニュアルを改訂した。",
      promptId: "Dengan mempertimbangkan masukan dari lapangan, kami merevisi panduan.",
      options: ["を踏まえて", "に反して", "をよそに"],
      correctAnswer: "を踏まえて",
      explanationId: "Mempertimbangkan masukan sebagai dasar revisi menggunakan 〜を踏まえて.",
    },
  },
];
