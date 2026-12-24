export interface JftSession2Tip {
  id: string;
  number: number;
  titleId: string;
  summaryId: string;
  exampleJa: string;
  exampleId: string;
}

export interface JftSession2GrammarItem {
  id: string;
  cluster: "Partikel & Dasar" | "Konjugasi & Sambung" | "Alasan & Kebiasaan" | "Saran, Keharusan & Keigo";
  pattern: string;
  formula: string;
  meaningId: string;
  exampleJa: string;
  exampleReading: string;
  exampleId: string;
  trapNoteId: string;
}

export interface JftSession2ExpressionItem {
  id: string;
  situation: string;
  promptJa: string;
  responseJa: string;
  readingJa: string;
  meaningId: string;
  usageNoteId: string;
}

export const JFT_S2_ABBREVIATIONS = [
  { code: "KK", label: "Kata Kerja (動詞)", example: "食べる (makan), 行く (pergi), する (melakukan)" },
  { code: "KB", label: "Kata Benda (名詞)", example: "電車 (kereta), 会社 (perusahaan), 友達 (teman)" },
  { code: "KS-i", label: "Kata Sifat-i (い形容詞)", example: "高い (tinggi/mahal), 涼しい (sejuk), やさしい (ramah)" },
  { code: "KS-na", label: "Kata Sifat-na (な形容詞)", example: "きれい (indah/bersih), 静か (tenang), 便利 (praktis)" },
] as const;

export const JFT_S2_TIPS: readonly JftSession2Tip[] = [
  {
    id: "tip-1",
    number: 1,
    titleId: "Cek Hubungan Lawan Bicara (Sopan vs Kasual)",
    summaryId:
      "Perhatikan apakah dialog terjadi antara teman dekat/keluarga (bentuk biasa: の？, だよ, とか) atau rekan kerja/atasan/pelanggan (bentuk sopan: 〜ます, 〜でしょうか, いたします).",
    exampleJa: "A: どんなアニメを見るの？ ／ B: 部長、少しよろしいでしょうか。",
    exampleId: "Teman memakai bentuk kasual「〜の？」; ke atasan memakai bentuk sopan「よろしいでしょうか」.",
  },
  {
    id: "tip-2",
    number: 2,
    titleId: "Baca Kata Tepat Sebelum & Sesudah Bagian Kosong (　　)",
    summaryId:
      "Di Sesi 2 JFT, kunci jawaban hampir selalu ditentukan oleh jenis kata tepat sebelum/sesudah (　　): apakah KK bentuk kamus, KK bentuk -ta, KS-i, KS-na, atau KB.",
    exampleJa: "運動を【する】ようにしています ／ 調べて【おいた】ほうがいいです",
    exampleId: "「ようにしています」selalu didahului KK kamus;「ほうがいい」didahului KK lampau (-ta).",
  },
  {
    id: "tip-3",
    number: 3,
    titleId: "Kenali Penolakan Halus & Maksud Tersirat Jepang",
    summaryId:
      "Orang Jepang jarang menolak mentah-mentah dengan「いやです」. Jawaban yang benar di JFT biasanya memakai「ちょっと…」「用事があって…」「また今度お願いします」.",
    exampleJa: "A: 今夜飲みに行きませんか。 B: すみません、今日はちょっと用事があって…。",
    exampleId: "「ちょっと用事があって…」= penolakan sopan karena ada urusan lain.",
  },
  {
    id: "tip-4",
    number: 4,
    titleId: "Pastikan Arah Memberi & Menerima (あげる・もらう・くれる)",
    summaryId:
      "Jika subjeknya orang lain melakukan kebaikan UNTUK saya/keluarga saya, gunakan「〜てくれる」. Jika saya yang menerima bantuan dari orang lain, gunakan「〜てもらう」.",
    exampleJa: "姉はわたしを駅まで送ってくれました。",
    exampleId: "Kakak (subjek) mengantar saya → memakai「送ってくれました」.",
  },
  {
    id: "tip-5",
    number: 5,
    titleId: "Hafalkan Pola Perubahan KS-i vs KS-na Saat Disambung",
    summaryId:
      "Banyak peserta terkecoh saat menyambung dua sifat atau memakai「なる」: KS-i buang い tambah く/くて, sedangkan KS-na/KB pakai に/で.",
    exampleJa: "人がやさしくて住みやすいです ／ 10月はすずしくなります。",
    exampleId: "やさしい → やさしくて (bukan やさしいで); すずしい → すずしくなります.",
  },
  {
    id: "tip-6",
    number: 6,
    titleId: "Kuasai Respons Alami (Aizuchi) Khas Irodori A2",
    summaryId:
      "Di soal Expression, sering muncul balasan pendek satu frasa seperti「はい、なんとか」(ya, lumayan),「それはよかったですね」(syukurlah), atau「お大事に」(semoga lekas sembuh).",
    exampleJa: "A: 日本の生活にはもう慣れましたか。 B: はい、なんとか。",
    exampleId: "「なんとか」menunjukkan kerendahan hati: 'ya, syukurlah bisa terbiasa sedikit demi sedikit'.",
  },
];

export const JFT_S2_GRAMMAR_SUMMARY: readonly JftSession2GrammarItem[] = [
  // Cluster 1: Partikel & Dasar
  {
    id: "s2-g-01",
    cluster: "Partikel & Dasar",
    pattern: "Tempat で vs Tempat に",
    formula: "Tempat + で + KK aksi ｜ Tempat + に + ある/いる/行く",
    meaningId: "で menandai lokasi berlangsungnya aksi; に menandai keberadaan atau tujuan.",
    exampleJa: "公園で友達とサッカーをします。",
    exampleReading: "こうえん で ともだち と サッカー を します。",
    exampleId: "Bermain sepak bola bersama teman di taman.",
    trapNoteId: "Jangan pakai に untuk aktivitas seperti 食べる, 勉強する, サッカーをする.",
  },
  {
    id: "s2-g-02",
    cluster: "Partikel & Dasar",
    pattern: "Orang を 連れて行く",
    formula: "Orang + を + Tempat + に + 連れて行く",
    meaningId: "Mengajak / membawa seseorang pergi ke suatu tempat.",
    exampleJa: "兄はわたしを映画館に連れて行ってくれました。",
    exampleReading: "あに は わたし を えいがかん に つれて いって くれました。",
    exampleId: "Kakak laki-laki mengajak saya pergi ke bioskop.",
    trapNoteId: "Meskipun artinya 'mengajak', kata kerja 連れて行く selalu memakai を (bukan と).",
  },
  {
    id: "s2-g-03",
    cluster: "Partikel & Dasar",
    pattern: "A より B のほうが〜",
    formula: "KB1 + より + KB2 + のほうが + KS",
    meaningId: "Dibandingkan A, B lebih ~ (perbandingan 2 benda).",
    exampleJa: "日本では、ぶどうよりみかんのほうが安いです。",
    exampleReading: "にほん では、ぶどう より みかん の ほう が やすい です。",
    exampleId: "Di Jepang, dibanding anggur, jeruk lebih murah.",
    trapNoteId: "Partikel setelah のほう pada perbandingan standar selalu が.",
  },
  {
    id: "s2-g-04",
    cluster: "Partikel & Dasar",
    pattern: "A とか B とか",
    formula: "KB1 / KK1 + とか + KB2 / KK2 + とか",
    meaningId: "Menyebutkan beberapa contoh secara santai ('seperti A, B, dan lain-lain').",
    exampleJa: "休みの日は、映画を見るとか買い物をするとかします。",
    exampleReading: "やすみ の ひ は、えいが を みる とか かいもの を する とか します。",
    exampleId: "Saat hari libur, saya melakukan hal seperti menonton film, berbelanja, dll.",
    trapNoteId: "Berbeda dengan と (daftar lengkap), とか menyiratkan masih ada contoh lain.",
  },

  // Cluster 2: Konjugasi & Sambung
  {
    id: "s2-g-05",
    cluster: "Konjugasi & Sambung",
    pattern: "KK-て、そのあと〜",
    formula: "KK1(bentuk -te)、そのあと KK2",
    meaningId: "Melakukan kegiatan 1, lalu setelah itu melakukan kegiatan 2.",
    exampleJa: "夕方までバドミントンをして、そのあとみんなでご飯を食べます。",
    exampleReading: "ゆうがた まで バドミントン を して、そのあと みんな で ごはん を たべます。",
    exampleId: "Bermain bulu tangkis sampai sore, lalu setelah itu makan bersama.",
    trapNoteId: "Jangan gunakan bentuk kamus (する) untuk menyambung dua kegiatan berurutan.",
  },
  {
    id: "s2-g-06",
    cluster: "Konjugasi & Sambung",
    pattern: "KS-i → 〜くて ／ 〜くなる",
    formula: "KS-i (buang い) + くて (sambung) ｜ + くなる (menjadi ~)",
    meaningId: "Menyambung sifat-i atau menyatakan perubahan menjadi lebih ~.",
    exampleJa: "この町は人がやさしくて、冬は少し寒くなります。",
    exampleReading: "この まち は ひと が やさしくて、ふゆ は すこし さむく なります。",
    exampleId: "Kota ini orang-orangnya ramah, dan saat musim dingin menjadi agak dingin.",
    trapNoteId: "Pengecualian: いい → よくて / よくなります (bukan いくて).",
  },
  {
    id: "s2-g-07",
    cluster: "Konjugasi & Sambung",
    pattern: "KS-na / KB + で ／ になる",
    formula: "KS-na / KB + で (sambung) ｜ + になる (menjadi ~)",
    meaningId: "Menyambung kata sifat-na/benda atau menyatakan perubahan kondisi.",
    exampleJa: "部屋が静かで、日本語も前より上手になりました。",
    exampleReading: "へや が しずか で、にほんご も まえ より じょうず に なりました。",
    exampleId: "Kamarnya tenang, dan bahasa Jepang pun menjadi lebih mahir dibanding dulu.",
    trapNoteId: "きれい adalah KS-na (berakhiran い tapi masuk golongan na) → きれいで / きれいになる.",
  },
  {
    id: "s2-g-08",
    cluster: "Konjugasi & Sambung",
    pattern: "KK(kamus) + のが好きです",
    formula: "KK(kamus) + のが + 好き / 上手 / 下手です",
    meaningId: "Mengubah kata kerja menjadi kata benda untuk menyatakan hobi/kemahiran.",
    exampleJa: "わたしは休みの日に料理を作るのが好きです。",
    exampleReading: "わたし は やすみ の ひ に りょうり を つくる の が すき です。",
    exampleId: "Saya suka memasak di hari libur.",
    trapNoteId: "Wajib memakai のが (atau ことが) sebelum 好きです — tidak boleh langsung 作る好きです.",
  },

  // Cluster 3: Alasan & Kebiasaan
  {
    id: "s2-g-09",
    cluster: "Alasan & Kebiasaan",
    pattern: "〜ですから ／ 〜んです",
    formula: "Kalimat alasan + ですから / から ｜ Bentuk biasa + んです",
    meaningId: "Menjelaskan alasan atau latar belakang situasi dalam percakapan.",
    exampleJa: "桜がきれいですから、春が一番好きです。",
    exampleReading: "さくら が きれい ですから、はる が いちばん すき です。",
    exampleId: "Karena bunga sakura indah, saya paling suka musim semi.",
    trapNoteId: "Setelah KS-na atau KB sebelum んです, tambahkan な (例: ひまなんです).",
  },
  {
    id: "s2-g-10",
    cluster: "Alasan & Kebiasaan",
    pattern: "〜ても (Konsesif)",
    formula: "KK-て / KS-i(くて) / KS-na(で) + も",
    meaningId: "Meskipun ~, tetap melakukan / terjadi sesuatu.",
    exampleJa: "仕事で大変なことがあっても、あきらめません。",
    exampleReading: "しごと で たいへん な こと が あっても、あきらめません。",
    exampleId: "Meskipun ada hal berat di pekerjaan, saya tidak menyerah.",
    trapNoteId: "Bedakan dengan 〜たら (kalau ~) yang menyatakan syarat, bukan pertentangan.",
  },
  {
    id: "s2-g-11",
    cluster: "Alasan & Kebiasaan",
    pattern: "どう KK-たら いいですか",
    formula: "Kata tanya (どこ/どう/何) + KK-たら + いいですか",
    meaningId: "Meminta saran atau menanyakan cara/rute yang tepat.",
    exampleJa: "すみません、郵便局へはどう行ったらいいですか。",
    exampleReading: "すみません、ゆうびんきょく へ は どう いったら いい です か。",
    exampleId: "Permisi, bagaimana sebaiknya cara pergi ke kantor pos?",
    trapNoteId: "Bentuk sopan ini sangat sering muncul di Sesi 2 (Kaiwa) dan Sesi 3 (Choukai).",
  },
  {
    id: "s2-g-12",
    cluster: "Alasan & Kebiasaan",
    pattern: "KK(kamus/ない) + ようにしています",
    formula: "KK(kamus) / KK-ない + ようにしています",
    meaningId: "Berusaha membiasakan diri melakukan (atau menghindari) sesuatu secara rutin.",
    exampleJa: "健康のために、できるだけ毎日運動をするようにしています。",
    exampleReading: "けんこう の ため に、できるだけ まいにち うんどう を する ように して います。",
    exampleId: "Demi kesehatan, saya berusaha membiasakan diri berolahraga sebisa mungkin setiap hari.",
    trapNoteId: "Selalu gunakan KK bentuk kamus (する) atau negatif (食べない), bukan bentuk -te.",
  },

  // Cluster 4: Saran, Keharusan & Keigo
  {
    id: "s2-g-13",
    cluster: "Saran, Keharusan & Keigo",
    pattern: "〜てもいいですか ／ 〜てはいけません",
    formula: "KK-て + もいいですか (izin) ｜ KK-て + はいけません (larangan)",
    meaningId: "Meminta izin sopan dan menyatakan larangan aturan.",
    exampleJa: "ここで写真を撮ってもいいですか。— すみません、ここは撮ってはいけません。",
    exampleReading: "ここ で しゃしん を とっても いい です か。— すみません、ここ は とって は いけません。",
    exampleId: "Bolehkah saya mengambil foto di sini? — Maaf, di sini dilarang memotret.",
    trapNoteId: "Untuk melarang secara halus ke pelanggan/tamu, sering dipakai「〜ないでください」.",
  },
  {
    id: "s2-g-14",
    cluster: "Saran, Keharusan & Keigo",
    pattern: "〜なくてはならない ／ 〜なければなりません",
    formula: "KK-ない (buang い) + くてはならない / ければなりません",
    meaningId: "Harus / wajib melakukan sesuatu.",
    exampleJa: "会議の前に、説明しなくてはならないことがいくつかあります。",
    exampleReading: "かいぎ の まえ に、せつめい しなくて は ならない こと が いくつか あります。",
    exampleId: "Sebelum rapat, ada beberapa hal yang harus saya jelaskan.",
    trapNoteId: "Pastikan partikel は tidak hilang pada pola baku 〜なくてはならない.",
  },
  {
    id: "s2-g-15",
    cluster: "Saran, Keharusan & Keigo",
    pattern: "KK-ておいた ほうがいいです",
    formula: "KK-ておいた + ほうがいいです",
    meaningId: "Sebaiknya sudah mempersiapkan/melakukan sesuatu terlebih dahulu.",
    exampleJa: "出かける前に、天気予報を調べておいたほうがいいですよ。",
    exampleReading: "でかける まえ に、てんきよほう を しらべて おいた ほう が いい です よ。",
    exampleId: "Sebelum berangkat keluar, sebaiknya cek prakiraan cuaca terlebih dahulu ya.",
    trapNoteId: "Gabungan「〜ておく」(persiapan) +「〜たほうがいい」(saran positif).",
  },
  {
    id: "s2-g-16",
    cluster: "Saran, Keharusan & Keigo",
    pattern: "〜はずがない ／ お〜いたします",
    formula: "Bentuk biasa + はずがない (mustahil) ｜ お + KK(masu) + いたします (merendah)",
    meaningId: "Menyatakan ketidakmungkinan logis & ungkapan sopan merendah (Kenjougo).",
    exampleJa: "どうもおじゃまいたしました。こんなに安い時計が壊れるはずがないと思います。",
    exampleReading: "どうも おじゃま いたしました。こんなに やすい とけい が こわれる はず が ない と おもいます。",
    exampleId: "Mohon maaf telah bertamu/mengganggu. Saya rasa tidak mungkin jam ini rusak.",
    trapNoteId: "いたす adalah bentuk merendah dari する untuk tindakan pembicara sendiri.",
  },
];

export const JFT_S2_EXPRESSIONS: readonly JftSession2ExpressionItem[] = [
  {
    id: "s2-e-01",
    situation: "Ditanya sudah terbiasa hidup di Jepang",
    promptJa: "日本での生活には、もう慣れましたか。",
    responseJa: "はい、なんとか。",
    readingJa: "はい、なんとか。",
    meaningId: "Ya, lumayan / syukurlah bisa terbiasa sedikit demi sedikit.",
    usageNoteId: "Jawaban paling natural & rendah hati khas Irodori A2.",
  },
  {
    id: "s2-e-02",
    situation: "Menolak ajakan rekan secara sopan",
    promptJa: "今度の日曜日、みんなで食事に行きませんか。",
    responseJa: "すみません、その日はちょっと用事があって…。また今度誘ってください。",
    readingJa: "すみません、その ひ は ちょっと ようじ が あって…。また こんど さそって ください。",
    meaningId: "Maaf, hari itu saya ada sedikit urusan… Lain kali ajak saya lagi ya.",
    usageNoteId: "Jangan lupa tambahkan「また今度」(lain kali) agar tetap akrab.",
  },
  {
    id: "s2-e-03",
    situation: "Rekan kerja sedang sakit / izin ke klinik",
    promptJa: "きのうから熱があって、今日は病院へ行ってきます。",
    responseJa: "それは大変ですね。お大事にどうぞ。",
    readingJa: "それは たいへん です ね。おだいじ に どうぞ。",
    meaningId: "Wah, kasihan sekali. Semoga lekas sembuh ya.",
    usageNoteId: "お大事に hanya diucapkan kepada orang yang sakit/cedera.",
  },
  {
    id: "s2-e-04",
    situation: "Staf toko menawarkan mencoba pakaian",
    promptJa: "このコート、色がいいですね。",
    responseJa: "よろしければ、ご試着もできますよ。",
    readingJa: "よろしければ、ごしちゃく も できます よ。",
    meaningId: "Kalau berkenan, Anda juga boleh mencobanya.",
    usageNoteId: "試着 (しちゃく) = mencoba pakaian di ruang pas (試着室).",
  },
  {
    id: "s2-e-05",
    situation: "Meminta izin pulang lebih dulu dari tempat kerja",
    promptJa: "今日の作業が終わりました。",
    responseJa: "お先に失礼します。お疲れ様でした。",
    readingJa: "おさき に しつれい します。おつかれさま でした。",
    meaningId: "Permisi, saya pulang duluan. Terima kasih atas kerja kerasnya.",
    usageNoteId: "Rekan yang masih tinggal menjawab「お疲れ様でした」.",
  },
  {
    id: "s2-e-06",
    situation: "Tidak menangkap instruksi karena terlalu cepat",
    promptJa: "（説明が早くて聞き取れなかったとき）",
    responseJa: "すみません、もう少しゆっくり話していただけませんか。",
    readingJa: "すみません、もう すこし ゆっくり はなして いただけませんか。",
    meaningId: "Maaf, maukah Anda berbicara sedikit lebih pelan?",
    usageNoteId: "「〜ていただけませんか」lebih sopan daripada「〜てください」.",
  },
  {
    id: "s2-e-07",
    situation: "Memastikan sesuatu / setuju tentang cuaca",
    promptJa: "だいぶ暖かくなりましたね。",
    responseJa: "本当ですね。過ごしやすくなりましたね。",
    readingJa: "ほんとう です ね。すごしやすく なりました ね。",
    meaningId: "Betul ya. Cuacanya jadi nyaman sekali ya.",
    usageNoteId: "Menyambut obrolan ringan (small talk) di Jepang hampir selalu memakai「〜ね」.",
  },
  {
    id: "s2-e-08",
    situation: "Memuji barang/tempat tinggal teman",
    promptJa: "この町は人がやさしくて、住みやすいですよ。",
    responseJa: "それはよかったですね。",
    readingJa: "それは よかった です ね。",
    meaningId: "Syukurlah / bagus sekali kalau begitu ya.",
    usageNoteId: "Respons empati positif saat lawan bicara menceritakan kabar baik.",
  },
  {
    id: "s2-e-09",
    situation: "Menerima tamu atau bertamu ke rumah orang Jepang",
    promptJa: "どうぞ、お入りください。",
    responseJa: "おじゃまします。（Saat pulang: おじゃまいたしました。）",
    readingJa: "おじゃま します。（おじゃま いたしました。）",
    meaningId: "Permisi masuk. (Saat pamit: Terima kasih / maaf telah mengganggu.)",
    usageNoteId: "Wajib hafal beda waktu: masuk = します, pulang = しました / いたしました.",
  },
  {
    id: "s2-e-10",
    situation: "Menawarkan bantuan kepada rekan yang kerepotan",
    promptJa: "（同僚が重い荷物を持っているとき）",
    responseJa: "重そうですね。手伝いましょうか。",
    readingJa: "おもそう です ね。てつだいましょう か。",
    meaningId: "Kelihatannya berat ya. Mau saya bantu?",
    usageNoteId: "「V(masu) + ましょうか」= menawarkan bantuan secara aktif.",
  },
  {
    id: "s2-e-11",
    situation: "Mengonfirmasi ulang tugas sebelum memulai kerja",
    promptJa: "この箱を倉庫に運んでおいてください。",
    responseJa: "承知しました。すぐ運びます。",
    readingJa: "しょうち しました。すぐ はこびます。",
    meaningId: "Baik, saya mengerti. Akan segera saya angkut.",
    usageNoteId: "Di lingkungan kerja Jepang,「承知しました」/「かしこまりました」lebih profesional daripada「わかりました」.",
  },
  {
    id: "s2-e-12",
    situation: "Memberi kesan setelah mencoba makanan/kegiatan baru",
    promptJa: "初めて食べた納豆、どうでしたか。",
    responseJa: "思ったよりおいしかったです。",
    readingJa: "おもった より おいしかった です。",
    meaningId: "Ternyata lebih enak daripada yang saya kira.",
    usageNoteId: "「思ったより〜」sangat sering keluar di percakapan & bacaan Irodori A2.",
  },
];
