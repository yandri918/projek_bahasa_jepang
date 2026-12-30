import type {
  OfficialTryoutConfig,
  OfficialTryoutQuestion,
} from "@/lib/jlptOfficialScoring";

type CompactN5 = [
  string,
  "moji_goi" | "bunpou_dokkai" | "choukai",
  string,
  string,
  string,
  [string, string, string, string],
  number,
  string,
  { contextJa?: string; audioScriptJa?: string; visualEmoji?: string; visualCaptionId?: string; showInfoTable?: boolean }?,
];

function buildN5(rows: CompactN5[]): OfficialTryoutQuestion[] {
  return rows.map(([id, session, mondaiLabel, promptJa, promptId, options, ansIdx, explanationId, extra]) => ({
    id,
    session,
    mondaiLabel,
    promptJa,
    promptId,
    options,
    correctAnswer: options[ansIdx],
    explanationId,
    ...extra,
  }));
}

const N5_QUESTIONS: OfficialTryoutQuestion[] = buildN5([
  // === SESI 1: MOJI-GOI (20 SOAL) ===
  // Mondai 1: Kanji Yomi (6)
  ["n5-mg-01", "moji_goi", "問題1 漢字読み", "あした【学校】へ 行きます。", "Cara baca kata【学校】adalah...", ["がっこう", "がくこう", "かっこう", "がっこ"], 0, "学校 dibaca がっこう (sekolah)."],
  ["n5-mg-02", "moji_goi", "問題1 漢字読み", "きのう【新しい】くつを 買いました。", "Cara baca【新しい】adalah...", ["あたらしい", "ふるい", "たのしい", "うれしい"], 0, "新しい dibaca あたらしい (baru)."],
  ["n5-mg-03", "moji_goi", "問題1 漢字読み", "駅の【東口】で 会いましょう。", "Cara baca【東口】adalah...", ["ひがしぐち", "にしぐち", "きたぐち", "みなみぐち"], 0, "東口 dibaca ひがしぐち (pintu timur)."],
  ["n5-mg-04", "moji_goi", "問題1 漢字読み", "毎日【午後】8時に ごはんを 食べます。", "Cara baca【午後】adalah...", ["ごご", "ごぜん", "ゆうがた", "あさ"], 0, "午後 dibaca ごご (sore/malam PM)."],
  ["n5-mg-05", "moji_goi", "問題1 漢字読み", "テーブルの 上に【千円】あります。", "Cara baca【千円】adalah...", ["せんえん", "ひゃくえん", "まんえん", "ぜんえん"], 0, "千円 dibaca せんえん (1.000 yen)."],
  ["n5-mg-06", "moji_goi", "問題1 漢字読み", "わたしは【毎週】日曜日 テニスを します。", "Cara baca【毎週】adalah...", ["まいしゅう", "まいにち", "まいつき", "まいとし"], 0, "毎週 dibaca まいしゅう (setiap minggu)."],

  // Mondai 2: Hyouki (5)
  ["n5-mg-07", "moji_goi", "問題2 表記", "あついので【みず】を 飲みます。", "Penulisan kanji untuk【みず】adalah...", ["水", "火", "木", "氷"], 0, "水 (みず) = air."],
  ["n5-mg-08", "moji_goi", "問題2 表記", "この へやは とても【ひろい】です。", "Penulisan kanji untuk【ひろい】adalah...", ["広い", "高い", "長い", "白い"], 0, "広い (ひろい) = luas."],
  ["n5-mg-09", "moji_goi", "問題2 表記", "ちちは【かいしゃ】で はたらいています。", "Penulisan kanji untuk【かいしゃ】adalah...", ["会社", "社会", "会計", "会議"], 0, "会社 (かいしゃ) = perusahaan."],
  ["n5-mg-10", "moji_goi", "問題2 表記", "らいねん 日本へ【いきます】。", "Penulisan kanji untuk【いきます】adalah...", ["行きます", "来ます", "見ます", "書きます"], 0, "行きます (いきます) = pergi."],
  ["n5-mg-11", "moji_goi", "問題2 表記", "きょうは【てんき】が いいです。", "Penulisan kanji untuk【てんき】adalah...", ["天気", "元気", "電気", "人気"], 0, "天気 (てんき) = cuaca."],

  // Mondai 3: Bunmyaku Kitei (5)
  ["n5-mg-12", "moji_goi", "問題3 文脈規定", "くらいですから、でんきを（　　　）ください。", "Pilih kata kerja untuk 'menyalakan lampu':", ["つけて", "けして", "あけて", "しめて"], 0, "電気をつける = menyalakan lampu."],
  ["n5-mg-13", "moji_goi", "問題3 文脈規定", "かさがないから、あめで（　　　）しまいました。", "Pilih kata untuk 'basah kuyup kena hujan':", ["ぬれて", "かわいて", "はれて", "ふって"], 0, "雨でぬれる = basah karena hujan."],
  ["n5-mg-14", "moji_goi", "問題3 文脈規定", "しゅくだいが たくさん あるので、きょうは（　　　）です。", "Pilih kata sifat yang tepat ('sibuk'):", ["いそがしい", "ひま", "やさしい", "すずしい"], 0, "忙しい (いそがしい) = sibuk."],
  ["n5-mg-15", "moji_goi", "問題3 文脈規定", "ぎんこうは ゆうびんきょくの（　　　）に あります。", "Pilih kata posisi ('di sebelah'):", ["となり", "なか", "うえ", "した"], 0, "となり = di sebelah (bangunan bersebelahan)."],
  ["n5-mg-16", "moji_goi", "問題3 文脈規定", "てがみを だすので、（　　　）を 買いました。", "Pilih benda yang dibutuhkan untuk mengirim surat:", ["きって", "きっぷ", "さいふ", "かぎ"], 0, "切手 (きって) = perangko. 切符 (きっぷ) = tiket."],

  // Mondai 4: Iikae Ruigi (4)
  ["n5-mg-17", "moji_goi", "問題4 言い換え類義", "きょうは【すこし】さむいです。", "Kalimat yang artinya paling dekat adalah...", ["きょうは ちょっと さむいです。", "きょうは とても さむいです。", "きょうは ぜんぜん さむくないです。", "きょうは とても あついです。"], 0, "すこし (sedikit) bersinonim dengan ちょっと."],
  ["n5-mg-18", "moji_goi", "問題4 言い換え類義", "わたしの いえは えきから【とおい】です。", "Kalimat yang artinya paling dekat adalah...", ["わたしの いえは えきから ちかくないです。", "わたしの いえは えきから すぐです。", "わたしの いえは えきの なかです。", "わたしの いえは とても ちいさいです。"], 0, "遠い (とおい = jauh) = 近くない (tidak dekat)."],
  ["n5-mg-19", "moji_goi", "問題4 言い換え類義", "まいにち【ゆうはん】を つくります。", "Kata【ゆうはん】memiliki arti sama dengan...", ["ばんごはん", "あさごはん", "ひるごはん", "おべんとう"], 0, "夕飯 (ゆうはん) = 晩ごはん (makan malam)."],
  ["n5-mg-20", "moji_goi", "問題4 言い換え類義", "この ほんは【むずかしくない】です。", "Kalimat yang artinya paling dekat adalah...", ["この ほんは かんたんです。", "この ほんは たかいです。", "この ほんは おもいです。", "この ほんは ふるいです。"], 0, "難しくない (tidak sulit) = 簡単です (mudah)."],

  // === SESI 2: BUNPOU & DOKKAI (25 SOAL) ===
  // Mondai 1: Bunpou (8)
  ["n5-bd-01", "bunpou_dokkai", "問題1 文の文法1", "わたしは まいあさ バス（　　）かいしゃへ 行きます。", "Pilih partikel sarana transportasi:", ["で", "に", "を", "が"], 0, "Partikel で digunakan untuk sarana transportasi (バスで)."],
  ["n5-bd-02", "bunpou_dokkai", "問題1 文の文法1", "ここに なまえを（　　　）ください。", "Pilih bentuk -te dari 書きます:", ["書いて", "書きて", "書んで", "書って"], 0, "書く → 書いてください (Tolong tulis di sini)."],
  ["n5-bd-03", "bunpou_dokkai", "問題1 文の文法1", "りんご（　　）みかんと どちらが すきですか。", "Pilih partikel pembanding 2 benda:", ["と", "や", "も", "の"], 0, "Pola AとBとどちらが好きですか."],
  ["n5-bd-04", "bunpou_dokkai", "問題1 文の文法1", "きのうは とても（あつい）＿＿＿です。", "Bentuk lampau sopan kata sifat-i あつい:", ["あつかった", "あついでした", "あつくでした", "あつかた"], 0, "Kata sifat-i lampau: い→かった (あつかったです)."],
  ["n5-bd-05", "bunpou_dokkai", "問題1 文の文法1", "きょうしつで たばこを（　　　）はいけません。", "Pilih bentuk larangan 〜てはいけません:", ["すって", "すうて", "すいて", "すわって"], 0, "吸う (すう) → 吸ってはいけません (dilarang merokok)."],
  ["n5-bd-06", "bunpou_dokkai", "問題1 文の文法1", "にちようびは えいがを みたり、かいものを（　　　）します。", "Lengkapi pola 〜たり〜たりします:", ["したり", "して", "するたり", "した"], 0, "Pola 〜たり〜たりします: 見たり、買い物をしたりします."],
  ["n5-bd-07", "bunpou_dokkai", "問題1 文の文法1", "あした テストが（　　　）から、きょうは べんきょうします。", "Pilih bentuk biasa dari あります sebelum から:", ["ある", "いる", "あり", "あって"], 0, "Untuk acara/tes dipakai ある → テストがあるから."],
  ["n5-bd-08", "bunpou_dokkai", "問題1 文の文法1", "わたしは 日本の りょうりを（　　　）ことが あります。", "Pilih bentuk pengalaman 〜たことがあります:", ["食べた", "食べる", "食べて", "食べ"], 0, "V-た + ことがあります = pernah makan masakan Jepang."],

  // Mondai 2: ★ Susun Kalimat N5 (5)
  ["n5-bd-09", "bunpou_dokkai", "問題2 ★ 文の組み立て", "つくえの ＿＿＿ ＿＿＿ ★ ＿＿＿ あります。", "Susun (1. が / 2. うえ / 3. ノート / 4. に) lalu pilih posisi ★:", ["ノート", "うえ", "に", "が"], 0, "Urutan: つくえの [うえ] [に] [★ノート] [が] あります."],
  ["n5-bd-10", "bunpou_dokkai", "問題2 ★ 文の組み立て", "きのう ＿＿＿ ＿＿＿ ★ ＿＿＿ 行きました。", "Susun (1. いっしょに / 2. と / 3. えいがかんへ / 4. ともだち) lalu pilih posisi ★:", ["いっしょに", "ともだち", "と", "えいがかんへ"], 0, "Urutan: きのう [ともだち] [と] [★いっしょに] [えいがかんへ] 行きました."],
  ["n5-bd-11", "bunpou_dokkai", "問題2 ★ 文の組み立て", "わたしは ＿＿＿ ＿＿＿ ★ ＿＿＿ したいです。", "Susun (1. べんきょう / 2. だいがく / 3. 日本語を / 4. で) lalu pilih posisi ★:", ["日本語を", "だいがく", "で", "べんきょう"], 0, "Urutan: わたしは [だいがく] [で] [★日本語を] [べんきょう] したいです."],
  ["n5-bd-12", "bunpou_dokkai", "問題2 ★ 文の組み立て", "この まちは ＿＿＿ ＿＿＿ ★ ＿＿＿ ところです。", "Susun (1. きれい / 2. しずか / 3. な / 4. で) lalu pilih posisi ★:", ["きれい", "しずか", "で", "な"], 0, "Urutan: この まちは [しずか] [で] [★きれい] [な] ところです."],
  ["n5-bd-13", "bunpou_dokkai", "問題2 ★ 文の組み立て", "ねる ＿＿＿ ＿＿＿ ★ ＿＿＿ 飲みます。", "Susun (1. に / 2. ぎゅうにゅう / 3. まえ / 4. を) lalu pilih posisi ★:", ["ぎゅうにゅう", "まえ", "に", "を"], 0, "Urutan: ねる [まえ] [に] [★ぎゅうにゅう] [を] 飲みます."],

  // Mondai 3: Cloze N5 (3)
  ["n5-bd-14", "bunpou_dokkai", "問題3 文章の文法 (1/3)", "Isian [ 14 ] yang paling tepat adalah...", "Pilih partikel tujuan untuk [ 14 ]:", ["へ", "を", "が", "の"], 0, "海へ行きました (pergi ke pantai).", { contextJa: "きのう わたしは かぞくと 海 [ 14 ] 行きました。天気は とても [ 15 ] です。海で およいだり、しゃしんを [ 16 ] しました。とても たのしかったです。" }],
  ["n5-bd-15", "bunpou_dokkai", "問題3 文章の文法 (2/3)", "Isian [ 15 ] yang paling tepat adalah...", "Pilih bentuk lampau kata sifat いい untuk [ 15 ]:", ["よかった", "いいかった", "いくない", "よく"], 0, "Bentuk lampau いい adalah よかった (天気がとてもよかったです).", { contextJa: "天気は とても [ 15 ] です。" }],
  ["n5-bd-16", "bunpou_dokkai", "問題3 文章の文法 (3/3)", "Isian [ 16 ] yang paling tepat adalah...", "Pilih bentuk 〜たり dari とります untuk [ 16 ]:", ["とったり", "とって", "とるたり", "とりました"], 0, "取る → とったり (泳いだり、写真を撮ったりしました).", { contextJa: "海で およいだり、しゃしんを [ 16 ] しました。" }],

  // Mondai 4: Tanbun (4)
  ["n5-bd-17", "bunpou_dokkai", "問題4 内容理解（短文）", "アリさんは きょう 何時に 学校へ 行きますか。", "Jam berapa Ali pergi ke sekolah hari ini?", ["9時半", "8時半", "9時", "10時"], 0, "Biasanya 8:30, tetapi hari ini kelas mulai terlambat jadi pergi jam 9:30 (きょうは 9時半に 行きます).", { contextJa: "アリさんは まいにち 8時半に 学校へ 行きます。でも、きょうは じゅぎょうが おそく はじまりますから、9時半に 行きます。" }],
  ["n5-bd-18", "bunpou_dokkai", "問題4 内容理解（短文）", "この 図書館は いつ 休みですか。", "Kapan perpustakaan ini tutup?", ["月曜日", "日曜日", "土曜日", "毎日開いている"], 0, "Tertulis jelas: 休み：月曜日 (Tutup setiap hari Senin).", { contextJa: "【さくら図書館】\n時間：火〜日 午前9時〜午後7時\n休み：月曜日" }],
  ["n5-bd-19", "bunpou_dokkai", "問題4 内容理解（短文）", "たなかさんは パンを いくつ 買いましたか。", "Berapa buah roti yang dibeli Tanaka?", ["2つ", "3つ", "5つ", "1つ"], 0, "Tanaka membeli 2 roti (パンを 2つ) dan 3 apel (りんごを 3つ).", { contextJa: "たなかさんは スーパーで パンを 2つと、りんごを 3つ 買いました。ぜんぶで 700円でした。" }],
  ["n5-bd-20", "bunpou_dokkai", "問題4 内容理解（短文）", "やまださんは どこに すんでいますか。", "Di mana Yamada tinggal sekarang?", ["東京", "大阪", "京都", "北海道"], 0, "Tahun lalu tinggal di Osaka, sekarang tinggal di Tokyo (いまは 東京に すんでいます).", { contextJa: "やまださんは きょねん 大阪に すんでいましたが、いまは 東京に すんでいます。" }],

  // Mondai 5: Chuubun (2)
  ["n5-bd-21", "bunpou_dokkai", "問題5 内容理解（中文 1/2）", "わたしは 日曜日に だれと 公園へ 行きましたか。", "Dengan siapa penulis pergi ke taman pada hari Minggu?", ["いもうと", "あに", "ともだち", "ひとり"], 0, "Tertulis: 先週の日曜日、わたしは いもうとと 公園へ 行きました.", { contextJa: "先週の日曜日、わたしは いもうとと 公園へ 行きました。公園には きれいな 花が たくさん ありました。わたしたちは ベンチで おべんとうを 食べて、いぬと あそびました。夕方5時に 家へ 帰りました。" }],
  ["n5-bd-22", "bunpou_dokkai", "問題5 内容理解（中文 2/2）", "公園で 何を しましたか。", "Apa yang mereka lakukan di taman?", ["おべんとうを 食べて、いぬと あそびました", "テニスを しました", "泳ぎました", "本を 読みました"], 0, "Mereka makan bekal di bangku taman dan bermain dengan anjing.", { contextJa: "わたしたちは ベンチで おべんとうを 食べて、いぬと あそびました。" }],

  // Mondai 6: Jouhou Kensaku (3)
  ["n5-bd-23", "bunpou_dokkai", "問題6 情報検索 (1/3)", "一番 やすい メニューは どれですか。", "Lihat tabel menu kantin: Menu mana yang paling murah?", ["① うどん（450円）", "② カレーライス（600円）", "③ ラーメン（650円）", "④ ていしょく（750円）"], 0, "Udon adalah yang paling murah (450 yen).", { showInfoTable: true }],
  ["n5-bd-24", "bunpou_dokkai", "問題6 情報検索 (2/3)", "午後2時に 食べられる メニューは どれですか。", "Menu mana yang masih bisa dipesan pada jam 14:00 (午後2時)?", ["① うどん と ② カレーライス", "③ ラーメン だけ", "④ ていしょく だけ", "ぜんぶ 食べられる"], 0, "① Udon dan ② Kare buka 11:00–15:00; ③ dan ④ hanya sampai 13:30.", { showInfoTable: true }],
  ["n5-bd-25", "bunpou_dokkai", "問題6 情報検索 (3/3)", "③ ラーメンを 食べると、何が つきますか。", "Jika memesan ③ Ramen, bonus apa yang didapat?", ["おちゃ（無料）", "サラダ", "コーヒー", "デザート"], 0, "Kolom catatan ③ Ramen: おちゃ無料 (teh gratis).", { showInfoTable: true }],

  // === SESI 3: CHOUKAI AUDIO TTS (15 SOAL) ===
  ["n5-ck-01", "choukai", "問題1 課題理解", "女の人は 何を 買いますか。", "Dengarkan audio: Apa yang akan dibeli wanita itu?", ["りんご 3つ", "りんご 2つ", "みかん 3つ", "バナナ 2つ"], 0, "Wanita meminta りんごを 3つください (3 buah apel).", { audioScriptJa: "店の人：いらっしゃいませ。\n女：すみません、りんごを 3つください。\n店の人：はい、りんご 3つですね。" }],
  ["n5-ck-02", "choukai", "問題1 課題理解", "男の人は これから 何を しますか。", "Apa yang akan dilakukan pria itu sekarang?", ["まどを あけます", "まどを しめます", "でんきを けします", "エアコンを けします"], 0, "Wanita merasa panas dan meminta membuka jendela (まどを あけてください).", { audioScriptJa: "女：ちょっと あついですね。すみません、まどを あけてください。\n男：はい、わかりました。" }],
  ["n5-ck-03", "choukai", "問題1 課題理解", "テストは 何曜日ですか。", "Hari apa ujian akan dilaksanakan?", ["金曜日", "木曜日", "水曜日", "月曜日"], 0, "Guru mengumumkan tes hari Jumat (金曜日に テストを します).", { audioScriptJa: "先生：みなさん、今週の 金曜日に 漢字の テストを します。よく べんきょうしてください。" }],
  ["n5-ck-04", "choukai", "問題1 課題理解", "二人は 何時に 会いますか。", "Jam berapa mereka berdua bertemu?", ["10時", "9時", "10時半", "11時"], 0, "Mereka sepakat bertemu jam 10 di stasiun (じゃあ 10時に 駅で 会いましょう).", { audioScriptJa: "男：あした 何時に 会いますか。9時は どうですか。\n女：9時は ちょっと 早いです。10時は どうですか。\n男：いいですね。じゃあ 10時に 駅で 会いましょう。" }],

  ["n5-ck-05", "choukai", "問題2 ポイント理解", "女の人の 誕生日は いつですか。", "Kapan ulang tahun wanita itu?", ["5月10日", "5月2日", "4月10日", "5月20日"], 0, "Wanita menjawab 5月10日 (ごがつとおか = 10 Mei).", { audioScriptJa: "男：さとうさんの 誕生日は いつですか。\n女：5月10日です。" }],
  ["n5-ck-06", "choukai", "問題2 ポイント理解", "男の人は どうやって 会社へ 行きますか。", "Naik apa pria itu pergi ke kantor?", ["電車", "バス", "自転車", "歩き"], 0, "Pria pergi naik kereta (毎日 電車で 行きます).", { audioScriptJa: "女：たなかさんは バスで 会社へ 行きますか。\n男：いいえ、毎日 電車で 行きます。" }],
  ["n5-ck-07", "choukai", "問題2 ポイント理解", "女の人は きのう 何を しましたか。", "Apa yang dilakukan wanita itu kemarin?", ["家で テレビを 見ました", "映画館へ 行きました", "友だちと 買い物しました", "図書館で 勉強しました"], 0, "Karena hujan, ia menonton TV di rumah (家で テレビを 見ました).", { audioScriptJa: "男：きのう どこかへ 行きましたか。\n女：いいえ、雨でしたから、家で テレビを 見ました。" }],
  ["n5-ck-08", "choukai", "問題2 ポイント理解", "かばんは どこに ありますか。", "Di mana tasnya berada?", ["いすの 下", "つくえの 上", "ベッドの 上", "ドアの まえ"], 0, "Tasnya ada di bawah kursi (いすの 下に ありますよ).", { audioScriptJa: "男：あれ、わたしのかばんが ありません。\n女：あ、いすの 下に ありますよ。" }],

  ["n5-ck-09", "choukai", "問題3 発話表現", "ごはんを 食べる まえに、何と言いますか。", "Apa yang diucapkan sebelum mulai makan?", ["いただきます", "ごちそうさまでした", "おかえりなさい", "おやすみなさい"], 0, "いただきます diucapkan sebelum makan.", { visualEmoji: "🍱🙏", visualCaptionId: "Situasi: Hendak mulai makan siang bersama.", audioScriptJa: "これから ごはんを 食べます。何と言いますか。" }],
  ["n5-ck-10", "choukai", "問題3 発話表現", "友だちの 家へ 行って、帰るとき 何と言いますか。", "Apa yang diucapkan saat pamit pulang dari rumah teman?", ["おじゃましました", "いらっしゃいませ", "ただいま", "おめでとうございます"], 0, "おじゃましました = Terima kasih, maaf sudah mengganggu.", { visualEmoji: "🏠👋", visualCaptionId: "Situasi: Pamit pulang setelah bertamu ke rumah teman.", audioScriptJa: "友だちの 家で あそびました。帰るとき 何と言いますか。" }],
  ["n5-ck-11", "choukai", "問題3 発話表現", "朝、先生に 会いました。何と言いますか。", "Apa salam yang tepat saat bertemu guru di pagi hari?", ["おはようございます", "こんばんは", "おやすみなさい", "さようなら"], 0, "おはようございます = Selamat pagi (sopan).", { visualEmoji: "🌅🏫", visualCaptionId: "Situasi: Bertemu guru di gerbang sekolah pada pagi hari.", audioScriptJa: "朝、学校で 先生に 会いました。何と言いますか。" }],
  ["n5-ck-12", "choukai", "問題3 発話表現", "トイレの 場所を 聞きたいです。何と言いますか。", "Bagaimana menanyakan letak toilet dengan sopan?", ["すみません、トイレは どこですか。", "すみません、トイレは いくらですか。", "すみません、トイレは いつですか。", "すみません、トイレは だれですか。"], 0, "どこですか digunakan untuk menanyakan tempat.", { visualEmoji: "🚻❓", visualCaptionId: "Situasi: Bertanya letak toilet kepada staf mal.", audioScriptJa: "デパートで トイレの 場所を 聞きたいです。何と言いますか。" }],

  ["n5-ck-13", "choukai", "問題4 即時応答", "Dengarkan pertanyaan, lalu pilih balasan yang tepat:", "Pilih balasan untuk tawaran minuman:", ["はい、お願いします。", "いいえ、きのう飲みました。", "はい、おいしいでした。", "いいえ、ここです。"], 0, "コーヒーは いかがですか dijawab はい、お願いします.", { audioScriptJa: "女：コーヒーは いかがですか。" }],
  ["n5-ck-14", "choukai", "問題4 即時応答", "Dengarkan ucapan, lalu pilih balasan yang tepat:", "Pilih balasan untuk ucapan terima kasih:", ["いいえ、どういたしまして。", "はい、ありがとうございます。", "すみません、わかりません。", "いただきます。"], 0, "ありがとう dijawab いいえ、どういたしまして (sama-sama).", { audioScriptJa: "男：てつだって くれて、ありがとうございます。" }],
  ["n5-ck-15", "choukai", "問題4 即時応答", "Dengarkan pertanyaan, lalu pilih balasan yang tepat:", "Pilih balasan yang tepat untuk 'Apa kabar?':", ["はい、元気です。", "はい、20歳です。", "いいえ、日本人です。", "はい、3時です。"], 0, "お元気ですか dijawab はい、元気です.", { audioScriptJa: "女：アリさん、お元気ですか。" }],
]);

export const JLPT_N5_TRYOUT_CONFIG: OfficialTryoutConfig = {
  level: 5,
  title: "Tryout JLPT N5 Lengkap (60 Soal · Skor 180)",
  subtitle:
    "Simulasi JLPT N5 (100% soal orisinal): 20 soal Huruf dan Kosakata, 25 soal Tata Bahasa & Membaca (termasuk ★ Susun Kalimat & Tabel Menu), serta 15 soal Menyimak Audio TTS ja-JP.",
  storageKey: "ai_sensei_jlpt_n5_tryout_best_v1",
  durationMinutes: 90,
  passTotal: 80,
  scoringMode: "two_bucket_120_60",
  infoTableTitle: "学生食堂 ランチメニュー (Tabel Menu Kantin)",
  infoTableHeaders: ["メニュー", "時間", "ねだん", "ばしょ", "メモ"],
  infoTableRows: [
    { col1: "① うどん", col2: "11:00〜15:00", col3: "450円", col4: "1階", col5: "あたたかい／つめたい" },
    { col1: "② カレーライス", col2: "11:00〜15:00", col3: "600円", col4: "1階", col5: "大盛り＋100円" },
    { col1: "③ ラーメン", col2: "11:30〜13:30", col3: "650円", col4: "2階", col5: "おちゃ無料" },
    { col1: "④ ていしょく", col2: "11:30〜13:30", col3: "750円", col4: "2階", col5: "1日30食まで" },
  ],
  sessions: [
    { id: "moji_goi", title: "Sesi 1 · Moji & Goi", shortTitle: "Huruf dan Kosakata", jpTitle: "文字・語彙", startIndex: 0, count: 20 },
    { id: "bunpou_dokkai", title: "Sesi 2 · Tata Bahasa & Membaca", shortTitle: "Bunpou・Dokkai", jpTitle: "文法・読解", startIndex: 20, count: 25 },
    { id: "choukai", title: "Sesi 3 · Menyimak (Audio)", shortTitle: "Choukai", jpTitle: "聴解", startIndex: 45, count: 15 },
  ],
  questions: N5_QUESTIONS,
};
