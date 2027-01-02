import type { PemulaChapterExpansion } from "@/types/pemula";

/**
 * Perluasan materi mendalam untuk Paket Pemula Bab 1–13:
 * +6–8 kosakata tambahan per bab, jebakan umum pembelajar Indonesia,
 * latihan terjemahan Renshuu B/C, dan +2 soal kuis (total 5 soal/bab).
 */
export const PEMULA_EXPANSIONS_A: Record<number, PemulaChapterExpansion> = {
  1: {
    extraVocab: [
      { ja: "あの人 / あの方", reading: "あのひと / あのかた", romaji: "ano hito / ano kata", id: "orang itu / beliau (sopan)", category: "Kata Ganti" },
      { ja: "医者", reading: "いしゃ", romaji: "isha", id: "dokter", category: "Profesi" },
      { ja: "研究者", reading: "けんきゅうしゃ", romaji: "kenkyuusha", id: "peneliti", category: "Profesi" },
      { ja: "銀行員", reading: "ぎんこういん", romaji: "ginkouin", id: "pegawai bank", category: "Profesi" },
      { ja: "大学", reading: "だいがく", romaji: "daigaku", id: "universitas", category: "Tempat" },
      { ja: "病院", reading: "びょういん", romaji: "byouin", id: "rumah sakit", category: "Tempat" },
      { ja: "何歳 / おいくつ", reading: "なんさい / おいくつ", romaji: "nansai / oikutsu", id: "umur berapa / berapa usia (sopan)", category: "Kata Tanya" },
    ],
    commonMistakes: [
      {
        wrong: "わたしは アンドリさんです。",
        right: "わたしは アンドリです。",
        whyId: "Akhiran 〜さん adalah panggilan hormat untuk orang lain, tidak pernah dipakai untuk nama diri sendiri.",
      },
      {
        wrong: "あの方は だれですか。",
        right: "あの方は どなたですか。",
        whyId: "Karena memakai あの方 (beliau - sopan), kata tanyanya harus selaras memakai どなた (siapa - sopan).",
      },
    ],
    renshuuDrills: [
      { promptId: "Saya bukan dokter. Saya karyawan perusahaan.", answerJa: "わたしは 医者じゃありません。会社員です。", answerReading: "わたしは いしゃじゃありません。かいしゃいんです。" },
      { promptId: "Beliau siapa? — Beliau Pak Yamada, guru Universitas Sakura.", answerJa: "あの方は どなたですか。― 桜大学の 先生の 山田さんです。", answerReading: "あのかたは どなたですか。― さくらだいがくの せんせいの やまださんです。" },
      { promptId: "Umur berapa (sopan)? — Saya 24 tahun.", answerJa: "おいくつですか。― 24歳です。", answerReading: "おいくつですか。― にじゅうよんさいです。" },
    ],
    extraQuiz: [
      {
        id: "b1-q4",
        prompt: "Cara baca umur 「20歳」 (20 tahun) yang benar adalah...",
        options: ["にじゅっさい", "はたち", "ふたさい", "にさい"],
        answerIndex: 1,
        explanationId: "20 tahun memiliki bacaan khusus wajib yaitu はたち (hatachi).",
      },
      {
        id: "b1-q5",
        prompt: "Lengkapi: ミラーさんは 会社員です。グプタさん ( ___ ) 会社員です。",
        options: ["は", "も", "の", "か"],
        answerIndex: 1,
        explanationId: "Partikel も ('juga') menggantikan は saat informasi predikatnya sama.",
      },
    ],
  },
  2: {
    extraVocab: [
      { ja: "新聞 / 雑誌", reading: "しんぶん / ざっし", romaji: "shinbun / zasshi", id: "koran / majalah", category: "Benda" },
      { ja: "手帳 / 名刺", reading: "てちょう / めいし", romaji: "techou / meishi", id: "buku agenda / kartu nama", category: "Benda" },
      { ja: "えんぴつ / ボールペン", reading: "えんぴつ / ボールペン", romaji: "enpitsu / boorupen", id: "pensil / pulpen", category: "Alat Tulis" },
      { ja: "かばん", reading: "かばん", romaji: "kaban", id: "tas", category: "Benda" },
      { ja: "車", reading: "くるま", romaji: "kuruma", id: "mobil", category: "Kendaraan" },
      { ja: "おみやげ", reading: "おみやげ", romaji: "omiyage", id: "oleh-oleh", category: "Budaya" },
      { ja: "ほんの気持ちです", reading: "ほんのきもちです", romaji: "hon no kimochi desu", id: "ini hanya tanda mata kecil", category: "Ungkapan" },
    ],
    commonMistakes: [
      {
        wrong: "これは わたしの 本です → それは わたしです。",
        right: "それは わたしのです。",
        whyId: "Jangan hilangkan partikel の! 「わたしです」 artinya 'itu adalah saya', sedangkan 「わたしのです」 artinya 'milik saya'.",
      },
      {
        wrong: "それは ボールペンですか、シャープペンシルですか。― はい、ボールペンです。",
        right: "ボールペンです。",
        whyId: "Pertanyaan pilihan (〜か、〜か) tidak dijawab dengan はい/いいえ, langsung sebut pilihannya.",
      },
    ],
    renshuuDrills: [
      { promptId: "Apakah buku agenda itu milik Anda?", answerJa: "その 手帳は あなたのですか。", answerReading: "その てちょうは あなたのですか。" },
      { promptId: "Itu (jauh) majalah apa? — Majalah mobil.", answerJa: "あれは 何の 雑誌ですか。― 車の 雑誌です。", answerReading: "あれは なんの ざっしですか。― くるまの ざっしです。" },
      { promptId: "Ini hanya tanda mata kecil (saat memberi oleh-oleh). Silakan.", answerJa: "ほんの 気持ちです。どうぞ。", answerReading: "ほんの きもちです。どうぞ。" },
    ],
    extraQuiz: [
      {
        id: "b2-q4",
        prompt: "Lengkapi: それは ( ___ ) の 本ですか。― コンピューターの 本です。",
        options: ["だれ", "なん", "どこ", "いつ"],
        answerIndex: 1,
        explanationId: "何の (なんの) digunakan untuk menanyakan isi/topik suatu buku atau majalah.",
      },
      {
        id: "b2-q5",
        prompt: "Ungkapan sopan saat memberi hadiah/oleh-oleh ke tetangga baru di Jepang:",
        options: ["ありがとうございます。", "ほんの 気持ちです。", "はじめましてです。", "ちがいます。"],
        answerIndex: 1,
        explanationId: "「ほんの気持ちです」 ('sekadar tanda mata') adalah ungkapan budaya Jepang saat memberi hadiah.",
      },
    ],
  },
  3: {
    extraVocab: [
      { ja: "教室 / 会議室", reading: "きょうしつ / かいぎしつ", romaji: "kyoushitsu / kaigishitsu", id: "ruang kelas / ruang rapat", category: "Ruangan" },
      { ja: "事務所 / 受付", reading: "じむしょ / うけつけ", romaji: "jimusho / uketsuke", id: "kantor / resepsionis", category: "Ruangan" },
      { ja: "階段 / エレベーター", reading: "かいだん / エレベーター", romaji: "kaidan / erebeetaa", id: "tangga / lift", category: "Fasilitas" },
      { ja: "自動販売機", reading: "じどうはんばいき", romaji: "jidouhanbaiki", id: "mesin penjual otomatis", category: "Fasilitas" },
      { ja: "地下", reading: "ちか", romaji: "chika", id: "lantai bawah tanah (basement)", category: "Lantai" },
      { ja: "〜階 / 何階", reading: "〜かい / なんがい", romaji: "~kai / nangai", id: "lantai ~ / lantai berapa", category: "Lantai" },
      { ja: "〜を ください", reading: "〜を ください", romaji: "~o kudasai", id: "tolong berikan ~ (saat membeli)", category: "Belanja" },
    ],
    commonMistakes: [
      {
        wrong: "トイレは 3かい です。",
        right: "トイレは 3がい (さんがい) です。",
        whyId: "Lantai 3 (3階) dan 'lantai berapa' (何階) selalu dibaca dengan bunyi 'gai' (さんがい / なんがい).",
      },
      {
        wrong: "あなたの 国は どこですか？ (ke atasan/orang baru)",
        right: "お国は どちらですか。",
        whyId: "Gunakan awalan sopan お国 dan どちらですか agar terdengar ramah dan berkelas.",
      },
    ],
    renshuuDrills: [
      { promptId: "Resepsionis ada di lantai 1. Ruang rapat ada di lantai 3.", answerJa: "受付は 1階です。会議室は 3階です。", answerReading: "うけつけは いっかいです。かいぎしつは さんがいです。" },
      { promptId: "Permisi, tolong perlihatkan tas itu. — Berapa harganya?", answerJa: "すみません、その かばんを 見せて ください。いくらですか。", answerReading: "すみません、その かばんを みせて ください。いくらですか。" },
      { promptId: "Kalau begitu, saya beli ini (tolong berikan ini).", answerJa: "じゃあ、これを ください。", answerReading: "じゃあ、これを ください。" },
    ],
    extraQuiz: [
      {
        id: "b3-q4",
        prompt: "Cara membaca harga 「3,800円」 yang benar adalah...",
        options: ["さんせん はちひゃく えん", "さんぜん はっぴゃく えん", "さんせん はっぴゃく えん", "さんぜん はちひゃく えん"],
        answerIndex: 1,
        explanationId: "3,000 = さんぜん, 800 = はっぴゃく → さんぜん はっぴゃく えん.",
      },
      {
        id: "b3-q5",
        prompt: "Saat sudah memutuskan membeli barang di toko, kita mengucapkan...",
        options: ["これを ください。", "これは いくらです。", "ここは 店です。", "あちらは どこです。"],
        answerIndex: 0,
        explanationId: "「〜を ください」 digunakan untuk memesan atau membeli barang yang dipilih.",
      },
    ],
  },
  4: {
    extraVocab: [
      { ja: "終わります / 休みます", reading: "おわります / やすみます", romaji: "owarimasu / yasumimasu", id: "selesai / beristirahat-libur", category: "Kata Kerja" },
      { ja: "郵便局 / 銀行", reading: "ゆうびんきょく / ぎんこう", romaji: "yuubinkyoku / ginkou", id: "kantor pos / bank", category: "Tempat" },
      { ja: "図書館 / 美術館", reading: "としょかん / びじゅつかん", romaji: "toshokan / bijutsukan", id: "perpustakaan / museum seni", category: "Tempat" },
      { ja: "午前 / 午後", reading: "ごぜん / ごご", romaji: "gozen / gogo", id: "pagi (AM) / siang-malam (PM)", category: "Waktu" },
      { ja: "今朝 / 今晩", reading: "けさ / こんばん", romaji: "kesa / konban", id: "tadi pagi / nanti malam", category: "Waktu" },
      { ja: "昼休み", reading: "ひるやすみ", romaji: "hiruyasumi", id: "istirahat siang", category: "Waktu" },
      { ja: "大変ですね", reading: "たいへんですね", romaji: "taihen desu ne", id: "berat ya / capek ya (empati)", category: "Ungkapan" },
    ],
    commonMistakes: [
      {
        wrong: "きのうの 晩に 勉強しました。",
        right: "きのうの 晩 勉強しました。",
        whyId: "Kata waktu relatif seperti 今日, きのう, あした, 毎朝, 今朝 TIDAK memakai partikel に.",
      },
      {
        wrong: "電話番号は なんですか。",
        right: "電話番号は 何番ですか。",
        whyId: "Untuk menanyakan nomor telepon/kamar, lebih tepat memakai 何番 (なんばん).",
      },
    ],
    renshuuDrills: [
      { promptId: "Istirahat siang dari jam 12 sampai jam 1.", answerJa: "昼休みは 12時から 1時までです。", answerReading: "ひるやすみは じゅうにじから いちじまでです。" },
      { promptId: "Tadi malam saya tidak belajar. Saya tidur jam 10.", answerJa: "きのうの 晩 勉強しませんでした。10時に 寝ました。", answerReading: "きのうの ばん べんきょうしませんでした。じゅうじに ねました。" },
      { promptId: "Bank buka hari Senin sampai Jumat. Sabtu dan Minggu tutup.", answerJa: "銀行は 月曜日から 金曜日までです。土曜日と 日曜日は 休みです。", answerReading: "ぎんこうは げつようびから きんようびまでです。どようびと にちようびは やすみです。" },
    ],
    extraQuiz: [
      {
        id: "b4-q4",
        prompt: "Urutan hari yang benar dari Senin sampai Rabu adalah...",
        options: ["月曜日・火曜日・水曜日", "月曜日・水曜日・火曜日", "日曜日・火曜日・木曜日", "火曜日・水曜日・金曜日"],
        answerIndex: 0,
        explanationId: "月(Senin) → 火(Selasa) → 水(Rabu) → 木(Kamis) → 金(Jumat) → 土(Sabtu) → 日(Minggu).",
      },
      {
        id: "b4-q5",
        prompt: "Cara membaca 「10分」 (10 menit) yang benar adalah...",
        options: ["じゅうふん", "じゅっぷん", "とおふん", "じゅうぷん"],
        answerIndex: 1,
        explanationId: "10分 dibaca じゅっぷん (atau じっぷん).",
      },
    ],
  },
  5: {
    extraVocab: [
      { ja: "飛行機 / 船", reading: "ひこうき / ふね", romaji: "hikouki / fune", id: "pesawat terbang / kapal laut", category: "Transportasi" },
      { ja: "地下鉄 / 新幹線", reading: "ちかてつ / しんかんせん", romaji: "chikatetsu / shinkansen", id: "kereta bawah tanah / kereta cepat", category: "Transportasi" },
      { ja: "タクシー / バス", reading: "タクシー / バス", romaji: "takushii / basu", id: "taksi / bus", category: "Transportasi" },
      { ja: "先週 / 今週 / 来週", reading: "せんしゅう / こんしゅう / らいしゅう", romaji: "senshuu / konshuu / raishuu", id: "minggu lalu / minggu ini / minggu depan", category: "Waktu" },
      { ja: "先月 / 今月 / 来月", reading: "せんげつ / こんげつ / らいげつ", romaji: "sengetsu / kongetsu / raigetsu", id: "bulan lalu / bulan ini / bulan depan", category: "Waktu" },
      { ja: "去年 / 今年 / 来年", reading: "きょねん / ことし / らいねん", romaji: "kyonen / kotoshi / rainen", id: "tahun lalu / tahun ini / tahun depan", category: "Waktu" },
      { ja: "誕生日", reading: "たんじょうび", romaji: "tanjoubi", id: "hari ulang tahun", category: "Waktu" },
    ],
    commonMistakes: [
      {
        wrong: "ひとりと 駅へ 行きます。",
        right: "ひとりで 駅へ 行きます。",
        whyId: "Sendirian selalu memakai 「ひとりで」 (tanpa partikel と).",
      },
      {
        wrong: "きのう どこへ 行きませんでした。",
        right: "きのう どこへも 行きませんでした。",
        whyId: "Untuk 'tidak pergi ke mana pun', tambahkan partikel も setelah どこへ (どこへも 行きませんでした).",
      },
    ],
    renshuuDrills: [
      { promptId: "Kapan Anda datang ke Jepang? — Saya datang tanggal 10 bulan lalu.", answerJa: "いつ 日本へ 来ましたか。― 先月の 10日に 来ました。", answerReading: "いつ にほんへ きましたか。― せんげつの とおかに きました。" },
      { promptId: "Kemarin hari Minggu saya tidak pergi ke mana-mana.", answerJa: "きのうの 日曜日 どこへも 行きませんでした。", answerReading: "きのうの にちようび どこへも いきませんでした。" },
      { promptId: "Kereta ini pergi ke Osaka? — Tidak, kereta berikutnya ya (pakai よ).", answerJa: "この 電車は 大阪へ 行きますか。― いいえ、次の 普通ですよ。", answerReading: "この でんしゃは おおさかへ いきますか。― いいえ、つぎの ふつうですよ。" },
    ],
    extraQuiz: [
      {
        id: "b5-q4",
        prompt: "Cara membaca tanggal 「4日」 dan 「8日」 yang benar adalah...",
        options: ["よんにち / はちにち", "よっか / ようか", "しにち / やっか", "よっか / はちか"],
        answerIndex: 1,
        explanationId: "Tanggal 4 = よっか (yokka), tanggal 8 = ようか (youka).",
      },
      {
        id: "b5-q5",
        prompt: "Partikel akhir 「よ」 pada 「次の 電車ですよ」 berfungsi untuk...",
        options: ["Bertanya ragu-ragu", "Memberi tahu informasi baru kepada lawan bicara", "Menyangkal kalimat", "Mengubah ke bentuk lampau"],
        answerIndex: 1,
        explanationId: "Partikel akhir よ memberi penekanan informasi yang belum diketahui lawan bicara.",
      },
    ],
  },
  6: {
    extraVocab: [
      { ja: "吸います", reading: "すいます", romaji: "suimasu", id: "menghisap (rokok)", category: "Kata Kerja" },
      { ja: "聞きます / 読みます", reading: "ききます / よみます", romaji: "kikimasu / yomimasu", id: "mendengar / membaca", category: "Kata Kerja" },
      { ja: "書きます", reading: "かきます", romaji: "kakimasu", id: "menulis / menggambar", category: "Kata Kerja" },
      { ja: "会います", reading: "あいます", romaji: "aimasu", id: "bertemu (pakai に!)", category: "Kata Kerja" },
      { ja: "朝ごはん / 晩ごはん", reading: "あさごはん / ばんごはん", romaji: "asagohan / bangohan", id: "sarapan / makan malam", category: "Makanan" },
      { ja: "果物 / 野菜", reading: "くだもの / やさい", romaji: "kudamono / yasai", id: "buah-buahan / sayuran", category: "Makanan" },
      { ja: "ときどき / それから", reading: "ときどき / それから", romaji: "tokidoki / sorekara", id: "kadang-kadang / setelah itu", category: "Keterangan" },
    ],
    commonMistakes: [
      {
        wrong: "駅で 友達を 会います。",
        right: "駅で 友達に 会います。",
        whyId: "Kata kerja 会います (bertemu) selalu menggunakan partikel に untuk orang yang ditemui, BUKAN を!",
      },
      {
        wrong: "レストランに ごはんを 食べます。",
        right: "レストランで ごはんを 食べます。",
        whyId: "Tempat terjadinya aktivitas makan/belajar/belanja selalu menggunakan partikel で.",
      },
    ],
    renshuuDrills: [
      { promptId: "Setiap pagi saya makan roti dan telur, lalu minum kopi.", answerJa: "毎朝 パンと たまごを 食べます。それから、コーヒーを 飲みます。", answerReading: "まいあさ パンと たまごを たべます。それから、コーヒーを のみます。" },
      { promptId: "Besok saya bertemu teman di stasiun.", answerJa: "あした 駅で 友達に 会います。", answerReading: "あした えきで ともだちに あいます。" },
      { promptId: "Ayo beristirahat sebentar!", answerJa: "ちょっと 休みましょう。", answerReading: "ちょっと やすみましょう。" },
    ],
    extraQuiz: [
      {
        id: "b6-q4",
        prompt: "Partikel yang benar: 日曜日 公園で 友達 ( ___ ) 会いました。",
        options: ["を", "に", "で", "へ"],
        answerIndex: 1,
        explanationId: "会います (bertemu) selalu berpasangan dengan partikel に (友達に会いました).",
      },
      {
        id: "b6-q5",
        prompt: "「なにも 食べませんでした」 berarti...",
        options: ["Makan semuanya", "Tidak makan apa-apa", "Makan sesuatu", "Ingin makan"],
        answerIndex: 1,
        explanationId: "なにも + bentuk negatif = tidak ~ apa pun (tanpa partikel を).",
      },
    ],
  },
  7: {
    extraVocab: [
      { ja: "教えます / 習います", reading: "おしえます / ならいます", romaji: "oshiemasu / naraimasu", id: "mengajar / belajar (dari orang)", category: "Kata Kerja" },
      { ja: "かけます（電話を）", reading: "かけます", romaji: "kakemasu", id: "menelepon", category: "Kata Kerja" },
      { ja: "スプーン / フォーク / ナイフ", reading: "スプーン / フォーク / ナイフ", romaji: "supuun / fooku / naifu", id: "sendok / garpu / pisau", category: "Alat Makan" },
      { ja: "はさみ / 消しゴム", reading: "はさみ / けしごむ", romaji: "hasami / keshigomu", id: "gunting / penghapus", category: "Alat Tulis" },
      { ja: "父 / 母", reading: "ちち / はは", romaji: "chichi / haha", id: "ayah saya / ibu saya", category: "Keluarga" },
      { ja: "お父さん / お母さん", reading: "おとうさん / おかあさん", romaji: "otousan / okaasan", id: "ayah (orang lain) / ibu (orang lain)", category: "Keluarga" },
      { ja: "これから", reading: "これから", romaji: "korekara", id: "mulai sekarang / sebentar lagi", category: "Waktu" },
    ],
    commonMistakes: [
      {
        wrong: "「ありがとう」は インドネシア語に 何ですか。",
        right: "「ありがとう」は インドネシア語で 何ですか。",
        whyId: "Menanyakan terjemahan dalam bahasa tertentu selalu memakai partikel で (インドネシア語で).",
      },
      {
        wrong: "わたしは お父さんに 時計を もらいました。",
        right: "わたしは 父に 時計を もらいました。",
        whyId: "Saat menceritakan keluarga sendiri kepada orang lain, gunakan bentuk rendah: 父 (ayah), 母 (ibu), 兄 (kakak lk), 姉 (kakak pr).",
      },
    ],
    renshuuDrills: [
      { promptId: "'Arigatou' dalam bahasa Indonesia apa? — 'Terima kasih'.", answerJa: "「ありがとう」は インドネシア語で 何ですか。― 「テリマカシ」です。", answerReading: "「ありがとう」は インドネシアごで なんですか。― 「テリマカシ」です。" },
      { promptId: "Saya meminjam buku dari perpustakaan.", answerJa: "わたしは 図書館から 本を 借りました。", answerReading: "わたしは としょかんから ほんを かりました。" },
      { promptId: "Saya meminjamkan payung kepada Sdr. Karina.", answerJa: "わたしは カリナさんに 傘を 貸しました。", answerReading: "わたしは カリナさんに かさを かしました。" },
    ],
    extraQuiz: [
      {
        id: "b7-q4",
        prompt: "Saat meminjam uang dari BANK (instansi), partikel yang paling tepat adalah...",
        options: ["銀行に お金を 借りました。", "銀行から お金を 借りました。", "銀行で お金を 借りました。", "銀行を お金を 借りました。"],
        answerIndex: 1,
        explanationId: "Jika pemberi/sumber adalah instansi atau perusahaan (bank, sekolah), gunakan から.",
      },
      {
        id: "b7-q5",
        prompt: "Sebutan untuk ibu sendiri saat berbicara dengan teman/atasan adalah...",
        options: ["お母さん", "母", "奥さん", "姉"],
        answerIndex: 1,
        explanationId: "母 (haha) untuk ibu sendiri ke orang luar; お母さん untuk ibu orang lain.",
      },
    ],
  },
  8: {
    extraVocab: [
      { ja: "ハンサム[な] / 親切[な]", reading: "ハンサム / しんせつ", romaji: "hansamu / shinsetsu", id: "tampan / ramah", category: "KS-な" },
      { ja: "元気[な] / ひま[な]", reading: "げんき / ひま", romaji: "genki / hima", id: "sehat / senggang", category: "KS-な" },
      { ja: "便利[な] / にぎやか[な]", reading: "べんり / にぎやか", romaji: "benri / nigiyaka", id: "praktis / ramai", category: "KS-な" },
      { ja: "新しい / 古い", reading: "あたらしい / ふるい", romaji: "atarashii / furui", id: "baru / lama (benda)", category: "KS-い" },
      { ja: "暑い / 寒い", reading: "あつい / さむい", romaji: "atsui / samui", id: "panas (cuaca) / dingin (cuaca)", category: "KS-い" },
      { ja: "難しい / やさしい", reading: "むずかしい / やさしい", romaji: "muzukashii / yasashii", id: "sulit / mudah", category: "KS-い" },
      { ja: "高い / 安い", reading: "たかい / やすい", romaji: "takai / yasui", id: "mahal-tinggi / murah", category: "KS-い" },
    ],
    commonMistakes: [
      {
        wrong: "この 部屋は きれいくないです。",
        right: "この 部屋は きれいじゃありません。",
        whyId: "きれい termasuk KS-な (meski berakhiran bunyi 'i'), sehingga bentuk negatifnya じゃありません.",
      },
      {
        wrong: "これは とても 便利 辞書です。",
        right: "これは とても 便利な 辞書です。",
        whyId: "KS-な (便利) WAJIB menambah な saat langsung menerangkan kata benda (便利な辞書).",
      },
    ],
    renshuuDrills: [
      { promptId: "Bahasa Jepang bagaimana? — Sulit, tetapi menarik.", answerJa: "日本語は どうですか。― 難しいですが、面白いです。", answerReading: "にほんごは どうですか。― むずかしいですが、おもしろいです。" },
      { promptId: "Tokyo adalah kota yang sangat ramai dan praktis.", answerJa: "東京は とても にぎやかな 町です。", answerReading: "とうきょうは とても にぎやかな まちです。" },
      { promptId: "Pekerjaan hari ini tidak terlalu sibuk.", answerJa: "きょうの 仕事は あまり 忙しくないです。", answerReading: "きょうの しごとは あまり いそがしくないです。" },
    ],
    extraQuiz: [
      {
        id: "b8-q4",
        prompt: "Manakah di bawah ini yang termasuk Kata Sifat-な (bukan KS-い)?",
        options: ["おいしい", "たのしい", "ゆうめい", "いそがしい"],
        answerIndex: 2,
        explanationId: "有名 (ゆうめい = terkenal) adalah KS-な meskipun berakhiran bunyi 'i'.",
      },
      {
        id: "b8-q5",
        prompt: "Kata tanya untuk menanyakan sifat/karakter suatu tempat atau orang ('kota seperti apa?'):",
        options: ["どの 町", "どんな 町", "どれ 町", "なんの 町"],
        answerIndex: 1,
        explanationId: "どんな + Kata Benda menanyakan sifat/gambaran (dijawab dengan kata sifat).",
      },
    ],
  },
  9: {
    extraVocab: [
      { ja: "料理 / 飲み物", reading: "りょうり / のみもの", romaji: "ryouri / nomimono", id: "masakan / minuman", category: "Makanan" },
      { ja: "スポーツ / 野球 / サッカー", reading: "スポーツ / やきゅう / サッカー", romaji: "supootsu / yakyuu / sakkaa", id: "olahraga / bisbol / sepak bola", category: "Hobi" },
      { ja: "漢字 / ひらがな / カタカナ", reading: "かんじ / ひらがな / カタカナ", romaji: "kanji / hiragana / katakana", id: "kanji / hiragana / katakana", category: "Belajar" },
      { ja: "細かい お金", reading: "こまかい おかね", romaji: "komakai okane", id: "uang receh / uang kecil", category: "Keuangan" },
      { ja: "約束 / 用事", reading: "やくそく / ようじ", romaji: "yakusoku / youji", id: "janji / urusan", category: "Aktivitas" },
      { ja: "早く", reading: "はやく", romaji: "hayaku", id: "dengan cepat / lebih awal", category: "Keterangan" },
      { ja: "残念です", reading: "ざんねんです", romaji: "zannen desu", id: "sayang sekali", category: "Ungkapan" },
    ],
    commonMistakes: [
      {
        wrong: "わたしは 日本語を 少し わかります。",
        right: "わたしは 日本語が 少し わかります。",
        whyId: "Dalam pola standar seperti ini, わかります, あります, 好き, dan 上手 memakai partikel が (bukan を); dalam konteks kontras, は juga bisa digunakan.",
      },
      {
        wrong: "わたしは 歌が とても 上手です。 (terlalu sombong di budaya Jepang)",
        right: "わたしは 歌が 好きです。（あまり 上手じゃありませんが…）",
        whyId: "Dalam budaya Jepang, 上手 dipakai untuk memuji orang lain, bukan memuji diri sendiri.",
      },
    ],
    renshuuDrills: [
      { promptId: "Saya mengerti Hiragana sebagian besar, tetapi sama sekali tidak mengerti Kanji.", answerJa: "ひらがなは だいたい わかりますが、漢字は ぜんぜん わかりません。", answerReading: "ひらがなは だいたい わかりますが、かんじは ぜんぜん わかりません。" },
      { promptId: "Karena tidak ada uang receh, tolong tunggu sebentar.", answerJa: "細かい お金が ありませんから、ちょっと 待って ください。", answerReading: "こまかい おかねが ありませんから、ちょっと まって ください。" },
      { promptId: "Karena hari ini ulang tahun ibu, saya pulang cepat.", answerJa: "きょうは 母の 誕生日ですから、早く 帰ります。", answerReading: "きょうは ははの たんじょうびですから、はやく かえります。" },
    ],
    extraQuiz: [
      {
        id: "b9-q4",
        prompt: "Urutan tingkat pemahaman dari paling tinggi ke paling rendah yang benar:",
        options: ["よく → だいたい → すこし → あまり → ぜんぜん", "だいたい → よく → すこし → ぜんぜん → あまり", "すこし → よく → だいたい → あまり → ぜんぜん", "よく → すこし → だいたい → あまり → ぜんぜん"],
        answerIndex: 0,
        explanationId: "よく (sangat paham) → だいたい (sebagian besar) → すこし (sedikit) → あまり〜ない (kurang) → ぜんぜん〜ない (sama sekali tidak).",
      },
      {
        id: "b9-q5",
        prompt: "Lengkapi: 時間が ありません ( ___ )、新聞を 読みません。",
        options: ["が", "から", "の", "で"],
        answerIndex: 1,
        explanationId: "から menghubungkan alasan (tidak punya waktu) dengan hasilnya (tidak baca koran).",
      },
    ],
  },
  10: {
    extraVocab: [
      { ja: "男の人 / 女の人", reading: "おとこのひと / おんなのひと", romaji: "otoko no hito / onna no hito", id: "pria / wanita", category: "Orang" },
      { ja: "犬 / 猫", reading: "いぬ / ねこ", romaji: "inu / neko", id: "anjing / kucing", category: "Hewan" },
      { ja: "木 / 物", reading: "き / もの", romaji: "ki / mono", id: "pohon / barang", category: "Benda" },
      { ja: "冷蔵庫 / テーブル / ベッド", reading: "れいぞうこ / テーブル / ベッド", romaji: "reizouko / teeburu / beddo", id: "kulkas / meja makan / tempat tidur", category: "Perabot" },
      { ja: "棚 / ドア / 窓", reading: "たな / ドア / まど", romaji: "tana / doa / mado", id: "rak / pintu / jendela", category: "Perabot" },
      { ja: "公園 / 喫茶店 / 本屋", reading: "こうえん / きっさてん / ほんや", romaji: "kouen / kissaten / hon'ya", id: "taman / kedai kopi / toko buku", category: "Tempat" },
      { ja: "いちばん 上", reading: "いちばん うえ", romaji: "ichiban ue", id: "paling atas", category: "Posisi" },
    ],
    commonMistakes: [
      {
        wrong: "部屋に 猫が あります。",
        right: "部屋に 猫が います。",
        whyId: "Kucing (猫) adalah makhluk hidup yang bergerak sendiri → wajib pakai います, sedangkan pohon/bunga pakai あります.",
      },
      {
        wrong: "駅の 前で スーパーが あります。",
        right: "駅の 前に スーパーが あります。",
        whyId: "Lokasi keberadaan benda/gedung dengan あります/います selalu memakai partikel に.",
      },
    ],
    renshuuDrills: [
      { promptId: "Di dalam kulkas tidak ada apa-apa.", answerJa: "冷蔵庫の 中に なにも ありません。", answerReading: "れいぞうこの なかに なにも ありません。" },
      { promptId: "Di taman tidak ada siapa-siapa.", answerJa: "公園に だれも いません。", answerReading: "こうえんに だれも いません。" },
      { promptId: "Toko buku ada di sebelah kanan bank.", answerJa: "本屋は 銀行の 右に あります。", answerReading: "ほんやは ぎんこうの みぎに あります。" },
    ],
    extraQuiz: [
      {
        id: "b10-q4",
        prompt: "Untuk menyatakan 'di taman ada pohon (木)', kata kerja yang benar adalah...",
        options: ["います", "あります", "します", "行きます"],
        answerIndex: 1,
        explanationId: "Tanaman/pohon tidak bergerak sendiri, sehingga dalam bahasa Jepang menggunakan あります.",
      },
      {
        id: "b10-q5",
        prompt: "「部屋に だれも いません」 berarti...",
        options: ["Di kamar ada banyak orang", "Di kamar tidak ada siapa-siapa", "Di kamar tidak ada barang", "Di kamar ada kucing"],
        answerIndex: 1,
        explanationId: "だれも + いません = tidak ada siapa-siapa.",
      },
    ],
  },
  11: {
    extraVocab: [
      { ja: "四つ・五つ・六つ", reading: "よっつ・いつつ・むっつ", romaji: "yottsu / itsutsu / muttsu", id: "4 / 5 / 6 buah", category: "Bilangan Umum" },
      { ja: "七つ・八つ・九つ・十", reading: "ななつ・やっつ・ここのつ・とお", romaji: "nanatsu / yattsu / kokonotsu / too", id: "7 / 8 / 9 / 10 buah", category: "Bilangan Umum" },
      { ja: "いくつ", reading: "いくつ", romaji: "ikutsu", id: "berapa buah / berapa umur", category: "Kata Tanya" },
      { ja: "〜時間 / 〜週間 / 〜か月", reading: "〜じかん / 〜しゅうかん / 〜かげつ", romaji: "~jikan / ~shuukan / ~kagetsu", id: "~ jam / ~ minggu / ~ bulan (durasi)", category: "Durasi" },
      { ja: "〜年 / どのぐらい", reading: "〜ねん / どのぐらい", romaji: "~nen / donogurai", id: "~ tahun / kira-kira berapa lama", category: "Durasi" },
      { ja: "切手 / はがき / 封筒", reading: "きって / はがき / ふうとう", romaji: "kitte / hagaki / fuutou", id: "perangko / kartu pos / amplop", category: "Pos" },
      { ja: "両親 / 兄弟", reading: "りょうしん / きょうだい", romaji: "ryoushin / kyoudai", id: "kedua orang tua / saudara kandung", category: "Keluarga" },
    ],
    commonMistakes: [
      {
        wrong: "家族は 4人に います。",
        right: "家族は 4人 います。（atau 4人家族です）",
        whyId: "Kata bantu bilangan langsung diletakkan sebelum kata kerja TANPA partikel に/を.",
      },
      {
        wrong: "4人 dibaca しにん atau よんにん。",
        right: "4人 dibaca よにん (yonin).",
        whyId: "Hafalkan bacaan jumlah orang: 1人(ひとり), 2人(ふたり), 3人(さんにん), 4人(よにん).",
      },
    ],
    renshuuDrills: [
      { promptId: "Saya membeli 2 buah apel dan 5 buah jeruk.", answerJa: "りんごを 2つと みかんを 5つ 買いました。", answerReading: "りんごを ふたつと みかんを いつつ かいました。" },
      { promptId: "Anda sudah belajar bahasa Jepang kira-kira berapa lama? — 6 bulan.", answerJa: "どのぐらい 日本語を 勉強しましたか。― 6か月 勉強しました。", answerReading: "どのぐらい にほんごを べんきょうしましたか。― ろっかげつ べんきょうしました。" },
      { promptId: "Di perusahaan ini ada 3 orang karyawan asing.", answerJa: "この 会社に 外国人の 社員が 3人 います。", answerReading: "この かいしゃに がいこくじんの しゃいんが さんにん います。" },
    ],
    extraQuiz: [
      {
        id: "b11-q4",
        prompt: "Satuan bilangan untuk menghitung mobil, sepeda, atau laptop adalah...",
        options: ["〜枚 (まい)", "〜台 (だい)", "〜回 (かい)", "〜人 (にん)"],
        answerIndex: 1,
        explanationId: "〜台 (だい) digunakan untuk mesin, kendaraan, dan perangkat elektronik.",
      },
      {
        id: "b11-q5",
        prompt: "Cara membaca 「4人」 (4 orang) yang benar adalah...",
        options: ["よんにん", "しにん", "よにん", "よっつにん"],
        answerIndex: 2,
        explanationId: "4 orang selalu dibaca よにん (yonin).",
      },
    ],
  },
  12: {
    extraVocab: [
      { ja: "簡単[な]", reading: "かんたん[な]", romaji: "kantan [na]", id: "mudah / sederhana", category: "KS-な" },
      { ja: "近い / 遠い", reading: "ちかい / とおい", romaji: "chikai / tooi", id: "dekat / jauh", category: "KS-い" },
      { ja: "速い / 遅い", reading: "はやい / おそい", romaji: "hayai / osoi", id: "cepat / lambat", category: "KS-い" },
      { ja: "多い / 少ない", reading: "おおい / すくない", romaji: "ooi / sukunai", id: "banyak / sedikit (jumlah)", category: "KS-い" },
      { ja: "暖かい / 涼しい", reading: "あたたかい / すずしい", romaji: "atatakai / suzushii", id: "hangat / sejuk", category: "Cuaca" },
      { ja: "甘い / 辛い / 重い / 軽い", reading: "あまい / からい / おもい / かるい", romaji: "amai / karai / omoi / karui", id: "manis / pedas / berat / ringan", category: "KS-い" },
      { ja: "春・夏・秋・冬", reading: "はる・なつ・あき・ふゆ", romaji: "haru / natsu / aki / fuyu", id: "semi / panas / gugur / dingin", category: "Musim" },
    ],
    commonMistakes: [
      {
        wrong: "きのうは 寒いですでした。",
        right: "きのうは 寒かったです。",
        whyId: "KS-い TIDAK pernah memakai でした! Hapus い lalu ganti dengan かったです.",
      },
      {
        wrong: "スポーツに サッカーが いちばん 好きです。",
        right: "スポーツで サッカーが いちばん 好きです。",
        whyId: "Cakupan kategori pada kalimat superlatif (いちばん) selalu menggunakan partikel で.",
      },
    ],
    renshuuDrills: [
      { promptId: "Ujian kemarin tidak terlalu sulit (mudah).", answerJa: "きのうの 試験は あまり 難しくなかったです。", answerReading: "きのうの しけんは あまり むずかしくなかったです。" },
      { promptId: "Indonesia jauh lebih panas daripada Jepang.", answerJa: "インドネシアは 日本より ずっと 暑いです。", answerReading: "インドネシアは にほんより ずっと あついです。" },
      { promptId: "Dalam setahun, kapan yang paling dingin? — Bulan Februari.", answerJa: "1年で いつが いちばん 寒いですか。― 2月が いちばん 寒いです。", answerReading: "いちねんで いつが いちばん さむいですか。― にがつが いちばん さむいです。" },
    ],
    extraQuiz: [
      {
        id: "b12-q4",
        prompt: "Lengkapi: クラスの 中 ( ___ ) だれが いちばん 背が 高いですか。",
        options: ["に", "で", "を", "より"],
        answerIndex: 1,
        explanationId: "Cakupan grup superlatif memakai で (クラスの中で).",
      },
      {
        id: "b12-q5",
        prompt: "Bentuk lampau negatif dari 「静かです」 (tidak tenang kemarin):",
        options: ["静かくなかったです", "静かじゃありませんでした", "静かでした", "静かなかったでした"],
        answerIndex: 1,
        explanationId: "KS-な lampau negatif: 〜じゃありませんでした.",
      },
    ],
  },
  13: {
    extraVocab: [
      { ja: "結婚します", reading: "けっこんします", romaji: "kekkon shimasu", id: "menikah", category: "Kata Kerja" },
      { ja: "買い物します / 食事します", reading: "かいものします / しょくじします", romaji: "kaimono / shokuji shimasu", id: "berbelanja / bersantap", category: "Kata Kerja" },
      { ja: "大変[な]", reading: "たいへん[な]", romaji: "taihen [na]", id: "berat / melelahkan", category: "KS-な" },
      { ja: "広い / 狭い", reading: "ひろい / せまい", romaji: "hiroi / semai", id: "luas / sempit", category: "KS-い" },
      { ja: "プール / 川 / 美術", reading: "プール / かわ / びじゅつ", romaji: "puuru / kawa / bijutsu", id: "kolam renang / sungai / seni rupa", category: "Tempat" },
      { ja: "おなかが すきました", reading: "おなかが すきました", romaji: "onaka ga sukimashita", id: "perut lapar", category: "Ungkapan" },
      { ja: "のどが かわきました", reading: "のどが かわきました", romaji: "nodo ga kawakimashita", id: "haus", category: "Ungkapan" },
    ],
    commonMistakes: [
      {
        wrong: "わたしは 新しい 車を ほしいです。",
        right: "わたしは 新しい 車が ほしいです。",
        whyId: "Dalam pola standar ini, ほしい (ingin benda) memakai partikel が, bukan を (dalam konteks kontras, は juga bisa dipakai).",
      },
      {
        wrong: "日本へ 経済を 勉強します に 来ました。",
        right: "日本へ 経済の 勉強に 来ました。（atau 勉強しに 来ました）",
        whyId: "Sebelum に (tujuan), pakai kata benda aksi (勉強) atau akar Vます (勉強し), bukan bentuk ます utuh.",
      },
    ],
    renshuuDrills: [
      { promptId: "Saya lapar. Saya ingin makan ramen.", answerJa: "おなかが すきました。ラーメンが 食べたいです。", answerReading: "おなかが すきました。ラーメンが たべたいです。" },
      { promptId: "Saya pergi ke bandara untuk menjemput teman.", answerJa: "空港へ 友達を 迎えに 行きます。", answerReading: "くうこうへ ともだちを むかえに いきます。" },
      { promptId: "Karena capek, saya tidak ingin pergi ke mana-mana.", answerJa: "疲れましたから、どこへも 行きたくないです。", answerReading: "つかれましたから、どこへも いきたくないです。" },
    ],
    extraQuiz: [
      {
        id: "b13-q4",
        prompt: "Bentuk negatif dari 「行きたいです」 (tidak ingin pergi) adalah...",
        options: ["行きませんたいです", "行きたくないです", "行きたいじゃありません", "行かないたいです"],
        answerIndex: 1,
        explanationId: "〜たい berkonjugasi persis seperti KS-い: negatifnya 〜たくないです.",
      },
      {
        id: "b13-q5",
        prompt: "「なにか 飲みたいです」 berarti...",
        options: ["Tidak ingin minum apa-apa", "Ingin minum sesuatu", "Ingin membeli minuman", "Sudah minum sesuatu"],
        answerIndex: 1,
        explanationId: "なにか = sesuatu (tanpa partikel を/が langsung diikuti kata kerja).",
      },
    ],
  },
};
