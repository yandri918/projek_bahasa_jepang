import type { PemulaChapterExpansion } from "@/types/pemula";

/**
 * Perluasan materi mendalam untuk Paket Lanjutan Bab 26–38 (JLPT N4):
 * +7 kosakata tambahan per bab, jebakan umum pembelajar Indonesia,
 * latihan terjemahan Renshuu B/C, dan +2 soal kuis (total 5 soal/bab).
 */
export const LANJUTAN_EXPANSIONS_A: Record<number, PemulaChapterExpansion> = {
  26: {
    extraVocab: [
      { ja: "やります", reading: "やります", romaji: "yarimasu", id: "melakukan (kasual)", category: "Kata Kerja" },
      { ja: "拾います", reading: "ひろいます", romaji: "hiroimasu", id: "memungut / menemukan", category: "Kata Kerja" },
      { ja: "連絡します", reading: "れんらくします", romaji: "renraku shimasu", id: "menghubungi", category: "Komunikasi" },
      { ja: "気分がいい / 悪い", reading: "きぶんがいい / わるい", romaji: "kibun ga ii / warui", id: "merasa enak badan / tidak enak badan", category: "Kesehatan" },
      { ja: "燃えるごみ / 燃えないごみ", reading: "もえるごみ / もえないごみ", romaji: "moeru / moenai gomi", id: "sampah bakar / sampah non-bakar", category: "Kehidupan" },
      { ja: "置き場 / 横", reading: "おきば / よこ", romaji: "okiba / yoko", id: "tempat meletakkan / samping", category: "Lokasi" },
      { ja: "ボランティア", reading: "ボランティア", romaji: "borantia", id: "relawan / sukarelawan", category: "Sosial" },
    ],
    commonMistakes: [
      {
        wrong: "日本語が 上手だんです。",
        right: "日本語が 上手なんです。",
        whyId: "Sebelum んです, KS-な dan Kata Benda WAJIB berubah dari だ menjadi な (上手なんです / 病気なんです).",
      },
      {
        wrong: "どこへ 行く いいですか。",
        right: "どこへ 行ったら いいですか。",
        whyId: "Untuk meminta saran ('sebaiknya ke mana?'), gunakan bentuk pengandaian たら + いいですか.",
      },
    ],
    renshuuDrills: [
      { promptId: "Kenapa kemarin tidak datang? — Karena badan saya demam.", answerJa: "どうして きのう 来なかったんですか。― 熱が あったんです。", answerReading: "どうして きのう こなかったんですか。― ねつが あったんです。" },
      { promptId: "Saya ingin belajar bahasa Jepang, sebaiknya ikut kelas yang mana ya?", answerJa: "日本語を 勉強したいんですが、どの 教室に 入ったら いいですか。", answerReading: "にほんごを べんきょうしたいんですが、どの きょうしつに はいったら いいですか。" },
      { promptId: "Sudikah Anda mengecek email ini sebentar?", answerJa: "すみません、この メールを ちょっと 見て いただけませんか。", answerReading: "すみません、この メールを ちょっと みて いただけませんか。" },
    ],
    extraQuiz: [
      {
        id: "b26-q4",
        prompt: "Lengkapi: どうしたんですか。― おなかが 痛い ( ___ )。",
        options: ["なんです", "んです", "だんです", "のですか"],
        answerIndex: 1,
        explanationId: "KS-い (痛い) langsung diikuti んです tanpa な → 痛いんです.",
      },
      {
        id: "b26-q5",
        prompt: "Arti dari 「時間に 間に合いませんでした」:",
        options: ["Datang terlalu cepat", "Tidak sempat / terlambat dari waktu yang ditentukan", "Menunggu lama", "Sudah menghubungi"],
        answerIndex: 1,
        explanationId: "間に合います = tepat waktu / sempat; negatif lampaunya = tidak sempat.",
      },
    ],
  },
  27: {
    extraVocab: [
      { ja: "走ります", reading: "はしります", romaji: "hashirimasu", id: "berlari", category: "Kata Kerja" },
      { ja: "開きます（教室を）", reading: "ひらきます", romaji: "hirakimasu", id: "membuka (kelas/acara)", category: "Kata Kerja" },
      { ja: "ペット / 鳥 / 声", reading: "ペット / とり / こえ", romaji: "petto / tori / koe", id: "hewan peliharaan / burung / suara", category: "Alam" },
      { ja: "波 / 花火 / 景色", reading: "なみ / はなび / けしき", romaji: "nami / hanabi / keshiki", id: "ombak / kembang api / pemandangan", category: "Alam" },
      { ja: "昼間 / 昔 / 道具", reading: "ひるま / むかし / どうぐ", romaji: "hiruma / mukashi / dougu", id: "siang hari / zaman dahulu / peralatan", category: "Kata Benda" },
      { ja: "夢 / 将来", reading: "ゆめ / しょうらい", romaji: "yume / shourai", id: "mimpi / masa depan", category: "Kata Benda" },
      { ja: "すばらしい", reading: "すばらしい", romaji: "subarashii", id: "luar biasa / mengagumkan", category: "KS-い" },
    ],
    commonMistakes: [
      {
        wrong: "わたしは 漢字を 読めます。",
        right: "わたしは 漢字が 読めます。",
        whyId: "Pada Bentuk Potensial, partikel objek を berubah menjadi が (漢字が読めます / 日本語が話せます).",
      },
      {
        wrong: "この 美術館で ピカソの 絵が 見えます。",
        right: "この 美術館で ピカソの 絵が 見られます。",
        whyId: "Untuk kesempatan menonton/melihat pameran secara sengaja, gunakan bentuk potensial 見られます (bukan 見えます).",
      },
    ],
    renshuuDrills: [
      { promptId: "Saya tidak bisa makan makanan pedas.", answerJa: "わたしは 辛い 食べ物が 食べられません。", answerReading: "わたしは からい たべものが たべられません。" },
      { promptId: "Dari kamar ini, suara ombak terdengar jelas.", answerJa: "この 部屋から 波の 音が はっきり 聞こえます。", answerReading: "この へやから なみの おとが はっきり きこえます。" },
      { promptId: "Saya hanya bisa berbicara sedikit bahasa Jepang.", answerJa: "日本語は 少ししか 話せません。", answerReading: "にほんごは すこししか はなせません。" },
    ],
    extraQuiz: [
      {
        id: "b27-q4",
        prompt: "Bentuk Potensial dari 「来ます」 (bisa datang) dibaca...",
        options: ["きられます", "こられます", "くれます", "きえます"],
        answerIndex: 1,
        explanationId: "来ます (Gol. III) Bentuk Potensialnya adalah 来られます yang dibaca こられます.",
      },
      {
        id: "b27-q5",
        prompt: "Bentuk Potensial dari 「書きます」 (bisa menulis) adalah...",
        options: ["書きます", "書けます", "書かれます", "書きられます"],
        answerIndex: 1,
        explanationId: "Gol. I: き berubah ke baris-e (け) + ます → 書けます.",
      },
    ],
  },
  28: {
    extraVocab: [
      { ja: "かみます / 選びます", reading: "かみます / えらびます", romaji: "kamimasu / erabimasu", id: "mengunyah / memilih", category: "Kata Kerja" },
      { ja: "偉い / ちょうどいい", reading: "えらい / ちょうどいい", romaji: "erai / choudo ii", id: "hebat-terhormat / pas sekali", category: "Sifat" },
      { ja: "熱心[な] / やさしい", reading: "ねっしん[な] / やさしい", romaji: "nesshin / yasashii", id: "tekun / baik hati", category: "Sifat" },
      { ja: "景色 / 美容院 / 台所", reading: "けしき / びよういん / だいどころ", romaji: "keshiki / biyouin / daidokoro", id: "pemandangan / salon / dapur", category: "Tempat" },
      { ja: "経験 / 力 / 人気", reading: "けいけん / ちから / にんき", romaji: "keiken / chikara / ninki", id: "pengalaman / tenaga / populer", category: "Kata Benda" },
      { ja: "形 / 色 / 味", reading: "かたち / いろ / あじ", romaji: "katachi / iro / aji", id: "bentuk / warna / rasa", category: "Kata Benda" },
      { ja: "しばらく / たいてい", reading: "しばらく / たいてい", romaji: "shibaraku / taitei", id: "sebentar-sementara / biasanya", category: "Keterangan" },
    ],
    commonMistakes: [
      {
        wrong: "スマホを 見てながら 歩きます。",
        right: "スマホを 見ながら 歩きます。",
        whyId: "Sebelum ながら memakai akar Vます (見ます→見ながら), BUKAN Bentuk-Te!",
      },
      {
        wrong: "この カバンは 軽いし、それに 安いですから買いました。",
        right: "この カバンは 軽いし、色も きれいだし、それで 買いました。",
        whyId: "「それで」 menghubungkan alasan-alasan ke hasil/keputusan ('oleh karena itu').",
      },
    ],
    renshuuDrills: [
      { promptId: "Saya bekerja paruh waktu sambil belajar di universitas.", answerJa: "大学で 勉強しながら、アルバイトを して います。", answerReading: "だいがくで べんきょうしながら、アルバイトを して います。" },
      { promptId: "Kafe ini kopinya enak, tempatnya juga tenang, selain itu dekat stasiun.", answerJa: "この カフェは コーヒーも おいしいし、静かだし、それに 駅からも 近いです。", answerReading: "この カフェは コーヒーも おいしいし、しずかだし、それに えきからも ちかいです。" },
      { promptId: "Setiap minggu saya rutin bermain futsal dengan teman kantor.", answerJa: "毎週 会社の 友達と フットサルを して います。", answerReading: "まいしゅう かいしゃの ともだちと フットサルを して います。" },
    ],
    extraQuiz: [
      {
        id: "b28-q4",
        prompt: "Pada kalimat 「音楽を 聞きながら、料理を 作ります」, aktivitas UTAMANYA adalah...",
        options: ["Mendengarkan musik", "Memasak (料理を作ります)", "Keduanya tidak dilakukan", "Makan bersama"],
        answerIndex: 1,
        explanationId: "Aktivitas utama selalu berada di kata kerja belakang (V2), sedangkan V1ながら adalah aktivitas pendamping.",
      },
      {
        id: "b28-q5",
        prompt: "Arti kata sambung 「それで」 adalah...",
        options: ["Tetapi", "Oleh karena itu / maka dari itu", "Meskipun demikian", "Atau"],
        answerIndex: 1,
        explanationId: "それで menyatakan kesimpulan/hasil logis dari alasan-alasan sebelumnya.",
      },
    ],
  },
  29: {
    extraVocab: [
      { ja: "込みます / すきます", reading: "こみます / すきます", romaji: "komimasu / sukimasu", id: "macet-penuh / sepi-kosong", category: "Intransitif" },
      { ja: "破れます / 付きます", reading: "やぶれます / つきます", romaji: "yaburemasu / tsukimasu", id: "robek / menempel-ada", category: "Intransitif" },
      { ja: "外れます / 止まります", reading: "はずれます / とまります", romaji: "hazuremasu / tomarimasu", id: "terlepas (kancing) / berhenti", category: "Intransitif" },
      { ja: "間違えます", reading: "まちがえます", romaji: "machigaemasu", id: "melakukan kesalahan", category: "Transitif" },
      { ja: "かかります（かぎが）", reading: "かかります", romaji: "kakarimasu", id: "terkunci (intransitif)", category: "Intransitif" },
      { ja: "ポケット / ボタン / 袋", reading: "ポケット / ボタン / ふくろ", romaji: "poketto / botan / fukuro", id: "kantong / kancing / kantong plastik", category: "Benda" },
      { ja: "網棚 / 忘れ物", reading: "あみだな / わすれもの", romaji: "amidana / wasuremono", id: "rak bagasi kereta / barang tertinggal", category: "Transportasi" },
    ],
    commonMistakes: [
      {
        wrong: "ドアを 閉まって います。",
        right: "ドアが 閉まって います。",
        whyId: "閉まります adalah intransitif (tertutup) sehingga subjek bendanya WAJIB memakai partikel が.",
      },
      {
        wrong: "財布を 落としました → (jika ingin nuansa menyesal/celaka)",
        right: "財布を 落として しまいました。",
        whyId: "Menambahkan 〜てしまいました langsung menyampaikan rasa menyesal/tak disengaja yang alami di Jepang.",
      },
    ],
    renshuuDrills: [
      { promptId: "Pintu terkunci (dalam keadaan terkunci).", answerJa: "ドアに かぎが かかって います。", answerReading: "ドアに かぎが かかって います。" },
      { promptId: "Kancing kemeja ini terlepas.", answerJa: "この シャツの ボタンが 外れて います。", answerReading: "この シャツの ボタンが はずれて います。" },
      { promptId: "Saya salah naik kereta (terlanjur salah naik).", answerJa: "電車を 間違えて しまいました。", answerReading: "でんしゃを まちがえて しまいました。" },
    ],
    extraQuiz: [
      {
        id: "b29-q4",
        prompt: "Pilih kalimat untuk 'Jalanan sedang macet':",
        options: ["道が 込んで います。", "道を 込んで います。", "道が 混んで あります。", "道が すいて います。"],
        answerIndex: 0,
        explanationId: "込みます (macet/ramai) + ています dengan partikel が → 道が込んでいます.",
      },
      {
        id: "b29-q5",
        prompt: "Pasangan intransitif dari 「壊します」 (merusak) adalah...",
        options: ["壊れます (rusak)", "割れます (pecah)", "折れます (patah)", "汚れます (kotor)"],
        answerIndex: 0,
        explanationId: "壊します (transitif) ↔ 壊れます (intransitif: rusak).",
      },
    ],
  },
  30: {
    extraVocab: [
      { ja: "植えます", reading: "うえます", romaji: "uemasu", id: "menanam", category: "Transitif" },
      { ja: "しまいます", reading: "しまいます", romaji: "shimaimasu", id: "menyimpan kembali ke tempatnya", category: "Transitif" },
      { ja: "決めます / 予習します", reading: "きめます / よしゅうします", romaji: "kimemasu / yoshuu shimasu", id: "memutuskan / belajar persiapan", category: "Belajar" },
      { ja: "復習します", reading: "ふくしゅうします", romaji: "fukushuu shimasu", id: "mengulang pelajaran (review)", category: "Belajar" },
      { ja: "そのままに します", reading: "そのままに します", romaji: "sonomama ni shimasu", id: "membiarkan apa adanya", category: "Ungkapan" },
      { ja: "授業 / 講義 / ガイドブック", reading: "じゅぎょう / こうぎ / ガイドブック", romaji: "jugyou / kougi / gaidobukku", id: "pelajaran / kuliah / buku panduan", category: "Belajar" },
      { ja: "真ん中 / 隅 / まだ", reading: "まんなか / すみ / まだ", romaji: "mannaka / sumi / mada", id: "tengah-tengah / sudut / masih", category: "Lokasi" },
    ],
    commonMistakes: [
      {
        wrong: "テーブルの 上に 花を 飾って あります。",
        right: "テーブルの 上に 花が 飾って あります。",
        whyId: "Pada pola V(transitif)てあります, objeknya berubah dari を menjadi が!",
      },
      {
        wrong: "あした テストが ありますから、勉強して あります。",
        right: "あした テストが ありますから、勉強して おきます。",
        whyId: "Melakukan persiapan lebih awal sebelum acara memakai Vておきます, bukan Vてあります.",
      },
    ],
    renshuuDrills: [
      { promptId: "Di dalam kulkas sudah didinginkan (disiapkan) bir.", answerJa: "冷蔵庫の 中に ビールが 冷やして あります。", answerReading: "れいぞうこの なかに ビールが ひやして あります。" },
      { promptId: "Tolong biarkan kursi-kursinya seperti itu saja (jangan dibereskan).", answerJa: "いすは そのままに して おいて ください。", answerReading: "いすは そのままに して おいて ください。" },
      { promptId: "Sebelum kelas mulai, saya selalu belajar persiapan dulu.", answerJa: "授業の まえに、いつも 予習して おきます。", answerReading: "じゅぎょうの まえに、いつも よしゅうして おきます。" },
    ],
    extraQuiz: [
      {
        id: "b30-q4",
        prompt: "Lengkapi: 部屋を 掃除して ( ___ ) から、友達を 呼びます。",
        options: ["あって", "おいて", "しまって", "いて"],
        answerIndex: 1,
        explanationId: "Persiapan sebelum mengundang teman: 掃除しておきます → 掃除しておいてから.",
      },
      {
        id: "b30-q5",
        prompt: "Arti dari 「ポスターが 壁に 貼って あります」:",
        options: ["Poster jatuh dari dinding", "Poster sudah tertempel rapi di dinding (sengaja ditempel)", "Saya akan menempel poster nanti", "Poster sobek di dinding"],
        answerIndex: 1,
        explanationId: "貼ってあります menunjukkan kondisi hasil menempel secara sengaja.",
      },
    ],
  },
  31: {
    extraVocab: [
      { ja: "休憩します", reading: "きゅうけいします", romaji: "kyuukei shimasu", id: "beristirahat sejenak (break)", category: "Kerja" },
      { ja: "残ります / 閉まります", reading: "のこります / しまります", romaji: "nokorimasu / shimarimasu", id: "tersisa-tinggal / tutup", category: "Kata Kerja" },
      { ja: "入学します / 退院します", reading: "にゅうがく / たいいんします", romaji: "nyuugaku / taiin shimasu", id: "masuk sekolah / keluar dari RS", category: "Kata Kerja" },
      { ja: "連休 / 作文 / 発表", reading: "れんきゅう / さくぶん / はっぴょう", romaji: "renkyuu / sakubun / happyou", id: "libur panjang / karangan / presentasi", category: "Aktivitas" },
      { ja: "展覧会 / 結婚式 / 葬式", reading: "てんらんかい / けっこんしき / そうしき", romaji: "tenrankai / kekkonshiki / soushiki", id: "pameran / pernikahan / pemakaman", category: "Acara" },
      { ja: "本社 / 支店 / 教会", reading: "ほんしゃ / してん / きょうかい", romaji: "honsha / shiten / kyoukai", id: "kantor pusat / cabang / gereja", category: "Tempat" },
      { ja: "ずっと / まだ", reading: "ずっと / まだ", romaji: "zutto / mada", id: "terus-menerus / belum-masih", category: "Keterangan" },
    ],
    commonMistakes: [
      {
        wrong: "来年 大学院へ 入る と思って います。",
        right: "来年 大学院へ 入ろうと 思って います。",
        whyId: "Untuk menyatakan rencana/niat pribadi, sebelum と思っています pakai Bentuk Ajakan/Ikoukei (入ろう), bukan bentuk kamus!",
      },
      {
        wrong: "あしたの 会議は 2時に 始まる つもりです。",
        right: "あしたの 会議は 2時に 始まる 予定です。",
        whyId: "つもり adalah niat pribadi seseorang; jadwal resmi/acara selalu memakai 予定です.",
      },
    ],
    renshuuDrills: [
      { promptId: "Saat libur panjang nanti, saya berencana pergi ke Okinawa.", answerJa: "連休に 沖縄へ 行こうと 思って います。", answerReading: "れんきゅうに おきなわへ いこうと おもって います。" },
      { promptId: "Saya berniat tidak makan makanan manis lagi.", answerJa: "もう 甘い 物は 食べない つもりです。", answerReading: "もう あまい ものは たべない つもりです。" },
      { promptId: "Pesawat dijadwalkan tiba di Narita jam 7 pagi.", answerJa: "飛行機は 朝 7時に 成田に 着く 予定です。", answerReading: "ひこうきは あさ しちじに なりたに つく よていです。" },
    ],
    extraQuiz: [
      {
        id: "b31-q4",
        prompt: "Bentuk Ikoukei dari 「来ます」 (datang) dibaca...",
        options: ["きよう", "こよう", "くよう", "かよう"],
        answerIndex: 1,
        explanationId: "来ます (Gol. III) Bentuk Ikoukei nya adalah 来よう (dibaca こよう).",
      },
      {
        id: "b31-q5",
        prompt: "Bentuk Ikoukei dari 「勉強します」 adalah...",
        options: ["勉強しよう", "勉強しろう", "勉強すよう", "勉強さよう"],
        answerIndex: 0,
        explanationId: "します (Gol. III) berubah menjadi しよう → 勉強しよう.",
      },
    ],
  },
  32: {
    extraVocab: [
      { ja: "晴れます / 曇ります", reading: "はれます / くもります", romaji: "haremasu / kumorimasu", id: "cerah / mendung", category: "Cuaca" },
      { ja: "吹きます / 治ります", reading: "ふきます / なおります", romaji: "fukimasu / naorimasu", id: "bertiup (angin) / sembuh (penyakit)", category: "Cuaca & Sehat" },
      { ja: "冷やします", reading: "ひやします", romaji: "hiyashimasu", id: "mendinginkan", category: "Kata Kerja" },
      { ja: "込みます / すきます", reading: "こみます / すきます", romaji: "komimasu / sukimasu", id: "ramai-macet / sepi", category: "Keadaan" },
      { ja: "やけど / けが / せき", reading: "やけど / けが / せき", romaji: "yakedo / kega / seki", id: "luka bakar / luka cedera / batuk", category: "Kesehatan" },
      { ja: "インフルエンザ / 太陽 / 星", reading: "インフルエンザ / たいよう / ほし", romaji: "infuruenza / taiyou / hoshi", id: "flu berat / matahari / bintang", category: "Kata Benda" },
      { ja: "おかしい / うるさい", reading: "おかしい / うるさい", romaji: "okashii / urusai", id: "aneh-lucu / berisik", category: "KS-い" },
    ],
    commonMistakes: [
      {
        wrong: "毎日 運動する ほうが いいです。",
        right: "毎日 運動した ほうが いいです。",
        whyId: "Saran/anjuran positif selalu memakai Bentuk-Ta (運動したほうがいい), bukan bentuk kamus!",
      },
      {
        wrong: "彼は 学生だかも しれません。",
        right: "彼は 学生かも しれません。",
        whyId: "Hapus だ sebelum かもしれません dan でしょう!",
      },
    ],
    renshuuDrills: [
      { promptId: "Sebaiknya jangan terlalu banyak minum kopi di malam hari.", answerJa: "夜は あまり コーヒーを 飲まない ほうが いいですよ。", answerReading: "よるは あまり コーヒーを のまない ほうが いいですよ。" },
      { promptId: "Mungkin besok akan turun salju.", answerJa: "あしたは 雪が 降るかも しれません。", answerReading: "あしたは ゆきが ふるかも しれません。" },
      { promptId: "Karena kamu belajar rajin, pasti akan lulus ujian.", answerJa: "一生懸命 勉強しましたから、きっと 合格するでしょう。", answerReading: "いっしょうけんめい べんきょうしましたから、きっと ごうかくするでしょう。" },
    ],
    extraQuiz: [
      {
        id: "b32-q4",
        prompt: "Lengkapi saran negatif: 熱が ある ときは、お風呂に ( ___ ) ほうが いいです。",
        options: ["入った", "入らない", "入らなかった", "入って"],
        answerIndex: 1,
        explanationId: "Anjuran negatif ('sebaiknya tidak ~') memakai V Bentuk-Nai + ほうがいいです (入らないほうがいい).",
      },
      {
        id: "b32-q5",
        prompt: "Manakah yang memiliki tingkat keyakinan LEBIH TINGGI?",
        options: ["雨が 降るかもしれません (kemungkinan kecil)", "雨が 降るでしょう (diperkirakan cukup yakin)", "Keduanya pasti 100%", "Keduanya mustahil"],
        answerIndex: 1,
        explanationId: "でしょう (~70% yakin) lebih pasti daripada かもしれません (~30–50% kemungkinan).",
      },
    ],
  },
  33: {
    extraVocab: [
      { ja: "投げます / 守ります", reading: "なげます / まもります", romaji: "nagemasu / mamorimasu", id: "melempar / mematuhi (aturan)", category: "Kata Kerja" },
      { ja: "伝えます / 注意します", reading: "つたえます / ちゅういします", romaji: "tsutaemasu / chuui shimasu", id: "menyampaikan pesan / berhati-hati-menegur", category: "Komunikasi" },
      { ja: "外します（席を）", reading: "はずします", romaji: "hazushimasu", id: "meninggalkan tempat duduk sebentar", category: "Kantor" },
      { ja: "だめ[な]", reading: "だめ[な]", romaji: "dame [na]", id: "tidak boleh / rusak-gagal", category: "KS-な" },
      { ja: "駐車禁止 / 禁煙", reading: "ちゅうしゃきんし / きんえん", romaji: "chuusha kinshi / kin'en", id: "dilarang parkir / dilarang merokok", category: "Rambu" },
      { ja: "入口 / 出口 / 無料", reading: "いりぐち / でぐち / むりょう", romaji: "iriguchi / deguchi / muryou", id: "pintu masuk / pintu keluar / gratis", category: "Rambu" },
      { ja: "規則 / 罰金", reading: "きそく / ばっきん", romaji: "kisoku / bakkin", id: "peraturan / denda", category: "Aturan" },
    ],
    commonMistakes: [
      {
        wrong: "あそこに 「止まって」と 書いて あります。",
        right: "あそこに 「止まれ」と 書いて あります。",
        whyId: "Rambu lalu lintas di Jepang selalu ditulis dalam Bentuk Perintah singkat (止まれ!, 入れ!, 逃げろ!).",
      },
      {
        wrong: "「禁煙」は たばこを 吸わないな という 意味です。",
        right: "「禁煙」は たばこを 吸うな という 意味です。",
        whyId: "Bentuk Larangan (Kinshikei) selalu: Bentuk Kamus + な (吸うな), bukan Bentuk-Nai + な!",
      },
    ],
    renshuuDrills: [
      { promptId: "'Chuusha Kinshi' artinya dilarang memarkir mobil di sini.", answerJa: "「駐車禁止」は ここに 車を 止めるな という 意味です。", answerReading: "「ちゅうしゃきんし」は ここに くるまを とめるな という いみです。" },
      { promptId: "Tolong sampaikan kepada Pak Yamada bahwa rapat dimulai jam 2.", answerJa: "山田さんに 会議は 2時からだと 伝えて いただけませんか。", answerReading: "やまださんに かいぎは にじからだと つたえて いただけませんか。" },
      { promptId: "Di papan itu tertulis 'Gratis (Muryou)'.", answerJa: "あそこに 「無料」と 書いて あります。", answerReading: "あそこに 「むりょう」と かいて あります。" },
    ],
    extraQuiz: [
      {
        id: "b33-q4",
        prompt: "Bentuk Perintah (Meireikei) dari 「頑張ります」 (Semangat!) adalah...",
        options: ["頑張れ！", "頑張ろ！", "頑張るな！", "頑張り！"],
        answerIndex: 0,
        explanationId: "Gol. I: り berubah ke baris-e (れ) → 頑張れ (Ganbare!).",
      },
      {
        id: "b33-q5",
        prompt: "Arti dari rambu 「非常口」 (Hijouguchi) adalah...",
        options: ["Pintu masuk utama", "Pintu keluar darurat", "Dilarang parkir", "Sedang libur"],
        answerIndex: 1,
        explanationId: "非常口 = pintu darurat (wajib dikenali saat bekerja di gedung/pabrik Jepang).",
      },
    ],
  },
  34: {
    extraVocab: [
      { ja: "気が付きます", reading: "きがつきます", romaji: "ki ga tsukimasu", id: "menyadari", category: "Kata Kerja" },
      { ja: "つけます（しょうゆを）", reading: "つけます", romaji: "tsukemasu", id: "mencelupkan / membubuhkan (saus)", category: "Makanan" },
      { ja: "見つかります", reading: "みつかります", romaji: "mitsukarimasu", id: "ditemukan (intransitif)", category: "Kata Kerja" },
      { ja: "質問します", reading: "しつもんします", romaji: "shitsumon shimasu", id: "bertanya", category: "Komunikasi" },
      { ja: "細い / 太い", reading: "ほそい / ふとい", romaji: "hosoi / futoi", id: "tipis-ramping / tebal-gemuk", category: "KS-い" },
      { ja: "茶道 / 折り紙 / スポーツクラブ", reading: "さどう / おりがみ / スポーツクラブ", romaji: "sadou / origami / supootsu kurabu", id: "upacara teh / seni lipat kertas / klub olahraga", category: "Budaya" },
      { ja: "赤 / 青 / 黄色 / 茶色", reading: "あか / あお / きいろ / ちゃいろ", romaji: "aka / ao / kiiro / chairo", id: "merah / biru / kuning / cokelat", category: "Warna" },
    ],
    commonMistakes: [
      {
        wrong: "食べる あとで、歯を 磨きます。",
        right: "食べた あとで、歯を 磨きます。",
        whyId: "まえに pakai Bentuk Kamus (食べるまえに), sedangkan あとで WAJIB pakai Bentuk-Ta (食べたあとで)!",
      },
      {
        wrong: "砂糖を 入れなくて、コーヒーを 飲みます。",
        right: "砂糖を 入れないで、コーヒーを 飲みます。",
        whyId: "Untuk menyatakan 'melakukan V2 tanpa melakukan V1', selalu gunakan Vないで (bukan Vなくて).",
      },
    ],
    renshuuDrills: [
      { promptId: "Setelah olahraga, saya mandi shower.", answerJa: "運動した あとで、シャワーを 浴びます。", answerReading: "うんどうした あとで、シャワーを あびます。" },
      { promptId: "Hari Minggu saya bersantai di rumah tanpa pergi ke mana-mana.", answerJa: "日曜日は どこへも 行かないで、うちで ゆっくり します。", answerReading: "にちようびは どこへも いかないで、うちで ゆっくり します。" },
      { promptId: "Tolong potong kertasnya sesuai dengan garis ini.", answerJa: "この 線の とおりに 紙を 切って ください。", answerReading: "この せんの とおりに かみを きって ください。" },
    ],
    extraQuiz: [
      {
        id: "b34-q4",
        prompt: "Lengkapi: 仕事 ( ___ ) あとで、スーパーへ 行きます。",
        options: ["の", "な", "に", "を"],
        answerIndex: 0,
        explanationId: "Kata Benda + の + あとで (仕事のあとで = sepulang kerja).",
      },
      {
        id: "b34-q5",
        prompt: "「しょうゆを つけて 食べます」 berarti...",
        options: ["Makan tanpa kecap asin", "Makan dengan mencelupkan ke kecap asin", "Makan setelah kecap habis", "Membuat kecap asin"],
        answerIndex: 1,
        explanationId: "V1て V2 juga dipakai untuk menjelaskan cara/kondisi menyertai aksi V2 (makan dengan kecap).",
      },
    ],
  },
  35: {
    extraVocab: [
      { ja: "クリックします / 入力します", reading: "クリック / にゅうりょくします", romaji: "kurikku / nyuuryoku shimasu", id: "mengklik / memasukkan data", category: "Komputer" },
      { ja: "交わります / 仲良くします", reading: "まじわります / なかよくします", romaji: "majiwarimasu / nakayoku shimasu", id: "bergaul / akrab", category: "Sosial" },
      { ja: "必要[な]", reading: "ひつよう[な]", romaji: "hitsuyou [na]", id: "perlu / dibutuhkan", category: "KS-な" },
      { ja: "葉 / 曲 / 楽しみ", reading: "は / きょく / たのしみ", romaji: "ha / kyoku / tanoshimi", id: "daun / lagu-melodi / kesenangan", category: "Kata Benda" },
      { ja: "もっと / ほど", reading: "もっと / ほど", romaji: "motto / hodo", id: "lebih lagi / semakin ~", category: "Keterangan" },
      { ja: "向こう / 島 / 港", reading: "むこう / しま / みなと", romaji: "mukou / shima / minato", id: "seberang / pulau / pelabuhan", category: "Geografi" },
      { ja: "機会 / 許可", reading: "きかい / きょか", romaji: "kikai / kyoka", id: "kesempatan / izin", category: "Kata Benda" },
    ],
    commonMistakes: [
      {
        wrong: "パソコンを 買うば、便利です。",
        right: "パソコンを 買えば、便利です。",
        whyId: "Gol. I Bentuk-Ba mengubah bunyi akhir ke baris-e (う→え) + ば → 買えば (bukan 買うば).",
      },
      {
        wrong: "あした 雨が 降れば、うちに いますよ。(rencana spesifik besok)",
        right: "あした 雨が 降ったら、うちに いますよ。",
        whyId: "Jika kalimat belakang mengandung kehendak/rencana pribadi spesifik (bukan hukum umum), たら jauh lebih alami daripada ば.",
      },
    ],
    renshuuDrills: [
      { promptId: "Jika murah, saya ingin membelinya.", answerJa: "安ければ、買いたいです。", answerReading: "やすければ、かいたいです。" },
      { promptId: "Kalau soal makanan Jepang yang enak, restoran di dekat stasiun itu bagus lho.", answerJa: "おいしい 日本料理なら、駅の 近くの レストランが いいですよ。", answerReading: "おいしい にほんりょうりなら、えきの ちかくの レストランが いいですよ。" },
      { promptId: "Gaji semakin tinggi semakin bagus.", answerJa: "給料は 高ければ 高いほど いいです。", answerReading: "きゅうりょうは たかければ たかいほど いいです。" },
    ],
    extraQuiz: [
      {
        id: "b35-q4",
        prompt: "Bentuk-Ba negatif dari 「行きます」 (jika tidak pergi) adalah...",
        options: ["行かなければ", "行けなければ", "行かないば", "行かれば"],
        answerIndex: 0,
        explanationId: "Bentuk-Ba negatif dibentuk dari Vない (hapus い) + ければ → 行かなければ.",
      },
      {
        id: "b35-q5",
        prompt: "Lengkapi respons rekomendasi: 「いい 辞書が ほしいんですが…」「辞書 ( ___ )、これが おすすめですよ。」",
        options: ["なら", "ば", "と", "のに"],
        answerIndex: 0,
        explanationId: "なら dipakai untuk merespons topik yang baru saja disebut oleh lawan bicara.",
      },
    ],
  },
  36: {
    extraVocab: [
      { ja: "貯金します / 太ります / やせます", reading: "ちょきん / ふとります / やせます", romaji: "chokin / futorimasu / yasemasu", id: "menabung / menjadi gemuk / menjadi kurus", category: "Kesehatan" },
      { ja: "過ぎます（時間を）", reading: "すぎます", romaji: "sugimasu", id: "melewati (jam/waktu)", category: "Waktu" },
      { ja: "硬い / 軟らかい", reading: "かたい / やわらかい", romaji: "katai / yawarakai", id: "keras / empuk-lembut", category: "KS-い" },
      { ja: "電子〜 / 携帯", reading: "でんし〜 / けいたい", romaji: "denshi~ / keitai", id: "elektronik ~ / ponsel", category: "Teknologi" },
      { ja: "工場 / 健康 / 剣道", reading: "こうじょう / けんこう / けんどう", romaji: "koujou / kenkou / kendou", id: "pabrik / kesehatan / kendo", category: "Kata Benda" },
      { ja: "毎週 / 毎月 / 毎年", reading: "まいしゅう / まいつき / まいとし", romaji: "maishuu / maitsuki / maitoshi", id: "setiap minggu / bulan / tahun", category: "Waktu" },
      { ja: "だいぶ / 必ず", reading: "だいぶ / かならず", romaji: "daibu / kanarazu", id: "cukup banyak / pasti-harus", category: "Keterangan" },
    ],
    commonMistakes: [
      {
        wrong: "日本語を 話す ように なりました。",
        right: "日本語が 話せる ように なりました。",
        whyId: "Untuk 'menjadi bisa melakukan V', ubah dulu ke Bentuk Potensial (話せる) baru tambah ようになりました!",
      },
      {
        wrong: "毎日 漢字を 覚える ように なります。(padahal maksudnya membiasakan diri)",
        right: "毎日 漢字を 覚える ように して います。",
        whyId: "ように なります = perubahan hasil (jadi bisa); ように しています = usaha rutin menjaga kebiasaan.",
      },
    ],
    renshuuDrills: [
      { promptId: "Saya bicara dengan suara keras agar terdengar jelas sampai belakang.", answerJa: "後ろまで よく 聞こえる ように、大きい 声で 話します。", answerReading: "うしろまで よく きこえる ように、おおきい こえで はなします。" },
      { promptId: "Saya sudah mulai terbiasa dengan kehidupan di Jepang.", answerJa: "日本の 生活に だんだん 慣れて きました。（慣れるように なりました）", answerReading: "にほんの せいかつに だんだん なれて きました。" },
      { promptId: "Saya berusaha tidak makan terlalu banyak makanan manis.", answerJa: "あまり 甘い 物を 食べない ように して います。", answerReading: "あまり あまい ものを たべない ように して います。" },
    ],
    extraQuiz: [
      {
        id: "b36-q4",
        prompt: "Lengkapi imbauan sopan: 毎日 朝ごはんを 食べる ( ___ ) ください。",
        options: ["ように して", "ように なって", "ために して", "ことに して"],
        answerIndex: 0,
        explanationId: "Vようにしてください = tolong biasakan/usahakan untuk selalu melakukan V.",
      },
      {
        id: "b36-q5",
        prompt: "「やっと 自転車に 乗れる ように なりました」 berarti...",
        options: ["Tidak pernah naik sepeda", "Akhirnya menjadi bisa naik sepeda", "Berusaha naik sepeda setiap hari", "Sepedanya rusak"],
        answerIndex: 1,
        explanationId: "やっと (akhirnya) + V potensial + ようになりました = akhirnya menjadi bisa.",
      },
    ],
  },
  37: {
    extraVocab: [
      { ja: "頼みます / 注意します", reading: "たのみます / ちゅういします", romaji: "tanomimasu / chuui shimasu", id: "meminta tolong / menegur-memperingatkan", category: "Kata Kerja" },
      { ja: "とります（盗ります）", reading: "とります", romaji: "torimasu", id: "mengambil-mencuri", category: "Kata Kerja" },
      { ja: "壊します / 汚します", reading: "こわします / よごします", romaji: "kowashimasu / yogoshimasu", id: "merusak / mengotori", category: "Transitif" },
      { ja: "行います / 発見します / 発明します", reading: "おこないます / はっけん / はつめいします", romaji: "okonaimasu / hakken / hatsumei", id: "menyelenggarakan / menemukan / menciptakan", category: "Formal" },
      { ja: "設計します / 翻訳します", reading: "せっけい / ほんやくします", romaji: "sekkei / hon'yaku shimasu", id: "merancang / menerjemahkan", category: "Kerja" },
      { ja: "原料 / 石油 / 麦 / 米", reading: "げんりょう / せきゆ / むぎ / こめ", romaji: "genryou / sekiyu / mugi / kome", id: "bahan baku / minyak bumi / gandum / beras", category: "Industri" },
      { ja: "世界中で", reading: "せかいじゅうで", romaji: "sekaijuu de", id: "di seluruh dunia", category: "Ungkapan" },
    ],
    commonMistakes: [
      {
        wrong: "わたしは 先生を ほめられました。",
        right: "わたしは 先生に ほめられました。",
        whyId: "Pelaku pada kalimat pasif SELALU ditandai partikel に (oleh siapa), bukan を.",
      },
      {
        wrong: "この 本は 夏目漱石に 書かれました。",
        right: "この 本は 夏目漱石に よって 書かれました。",
        whyId: "Untuk pencipta buku, karya seni, atau penemuan, gunakan 「によって」 (bukan に saja).",
      },
    ],
    renshuuDrills: [
      { promptId: "Dompet saya dicuri oleh pencopet di dalam kereta.", answerJa: "電車の中で すりに 財布を 盗まれました。", answerReading: "でんしゃのなかで すりに さいふを ぬすまれました。" },
      { promptId: "Mobil Jepang diekspor ke seluruh dunia.", answerJa: "日本の 車は 世界中へ 輸出されて います。", answerReading: "にほんの くるまは せかいじゅうへ ゆしゅつされて います。" },
      { promptId: "Kuil ini dibangun 400 tahun yang lalu dari kayu.", answerJa: "この お寺は 400年まえに 木で 建てられました。", answerReading: "この おてらは よんひゃくねんまえに きで たてられました。" },
    ],
    extraQuiz: [
      {
        id: "b37-q4",
        prompt: "Lengkapi: 電話は ベル ( ___ ) 発明されました。",
        options: ["に", "によって", "から", "で"],
        answerIndex: 1,
        explanationId: "Penemu/pencipta dalam kalimat pasif menggunakan 「によって」.",
      },
      {
        id: "b37-q5",
        prompt: "Bentuk Pasif dari 「食べます」 (Gol. II) adalah...",
        options: ["食べれます", "食べられます", "食べされます", "食べあれます"],
        answerIndex: 1,
        explanationId: "Gol. II membentuk pasif dengan mengganti ます menjadi られます (食べられます).",
      },
    ],
  },
  38: {
    extraVocab: [
      { ja: "亡くなります", reading: "なくなります", romaji: "nakunarimasu", id: "meninggal dunia (halus)", category: "Kata Kerja" },
      { ja: "入院します / 退院します", reading: "にゅういん / たいいんします", romaji: "nyuuin / taiin shimasu", id: "masuk RS / keluar RS", category: "Kesehatan" },
      { ja: "入れます（電源を） / 切ります", reading: "いれます / きります", romaji: "iremasu / kirimasu", id: "menyalakan daya / mematikan daya", category: "Mesin" },
      { ja: "かけます（かぎを）", reading: "かけます", romaji: "kakemasu", id: "mengunci", category: "Kata Kerja" },
      { ja: "気持ちが悪い", reading: "きもちがわるい", romaji: "kimochi ga warui", id: "merasa mual / tidak nyaman", category: "Perasaan" },
      { ja: "大きい / 小さい（声・音）", reading: "おおきい / ちいさい", romaji: "ookii / chiisai", id: "besar (keras) / kecil (pelan)", category: "Sifat" },
      { ja: "日記 / 赤ちゃん / 小学校", reading: "にっき / あかちゃん / しょうがっこう", romaji: "nikki / akachan / shougakkou", id: "buku harian / bayi / SD", category: "Kata Benda" },
    ],
    commonMistakes: [
      {
        wrong: "日本語を 話します のは 難しいです。",
        right: "日本語を 話す のは 難しいです。",
        whyId: "Sebelum のは / のが / のを, kata kerja WAJIB memakai Bentuk Kamus (話す), bukan bentuk ます.",
      },
      {
        wrong: "わたしが いちばん ほしい のは 時間です → (tertukar dengan ことです)",
        right: "わたしが いちばん ほしい のは 時間です。（Benar!）",
        whyId: "の bisa mewakili benda, orang, waktu, atau tempat — jauh lebih fleksibel daripada こと.",
      },
    ],
    renshuuDrills: [
      { promptId: "Merawat tanaman itu menyenangkan.", answerJa: "花を 育てる のは 楽しいです。", answerReading: "はなを そだてる のは たのしいです。" },
      { promptId: "Saya lupa mengunci pintu rumah tadi pagi.", answerJa: "けさ うちの かぎを かける のを 忘れました。", answerReading: "けさ うちの かぎを かける のを わすれました。" },
      { promptId: "Tahukah Anda bahwa Bu Sato akan menikah bulan depan?", answerJa: "佐藤さんが 来月 結婚する のを 知って いますか。", answerReading: "さとうさんが らいげつ けっこんする のを しって いますか。" },
    ],
    extraQuiz: [
      {
        id: "b38-q4",
        prompt: "Lengkapi penekanan informasi: わたしが 日本へ 来た ( ___ ) 去年の 4月です。",
        options: ["のは", "のが", "のを", "ので"],
        answerIndex: 0,
        explanationId: "Pola penekanan waktu/tempat/hal menggunakan 「〜のは X です」.",
      },
      {
        id: "b38-q5",
        prompt: "Arti dari 「電源を 切る のを 忘れました」:",
        options: ["Sudah mematikan daya", "Lupa mematikan daya (power)", "Dilarang mematikan daya", "Ingin mematikan daya"],
        answerIndex: 1,
        explanationId: "V辞書形 + のを忘れました = lupa melakukan V.",
      },
    ],
  },
};
