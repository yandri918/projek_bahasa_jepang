import type { PemulaChapterExpansion } from "@/types/pemula";

/**
 * Perluasan materi mendalam untuk Paket Pemula Bab 14–25:
 * +7 kosakata tambahan per bab, jebakan umum pembelajar Indonesia,
 * latihan terjemahan Renshuu B/C, dan +2 soal kuis (total 5 soal/bab).
 */
export const PEMULA_EXPANSIONS_B: Record<number, PemulaChapterExpansion> = {
  14: {
    extraVocab: [
      { ja: "止めます / 曲がります", reading: "とめます / まがります", romaji: "tomemasu / magarimasu", id: "menghentikan (parkir) / belok", category: "Arah" },
      { ja: "持ちます / 取ります", reading: "もちます / とります", romaji: "mochimasu / torimasu", id: "membawa-memegang / mengambil", category: "Kata Kerja" },
      { ja: "呼びます / 話します", reading: "よびます / はなします", romaji: "yobimasu / hanashimasu", id: "memanggil / berbicara", category: "Kata Kerja" },
      { ja: "見せます / 始めます", reading: "みせます / はじめます", romaji: "misemasu / hajimemasu", id: "memperlihatkan / memulai", category: "Kata Kerja" },
      { ja: "降ります（雨が）", reading: "ふります", romaji: "furimasu", id: "turun (hujan/salju)", category: "Cuaca" },
      { ja: "コピーします", reading: "コピーします", romaji: "kopii shimasu", id: "memfotokopi", category: "Kantor" },
      { ja: "まっすぐ / ゆっくり / すぐ", reading: "まっすぐ / ゆっくり / すぐ", romaji: "massugu / yukkuri / sugu", id: "lurus / pelan-pelan / segera", category: "Keterangan" },
    ],
    commonMistakes: [
      {
        wrong: "もっと ゆっくり 話ます ください。",
        right: "もっと ゆっくり 話して ください。",
        whyId: "Sebelum ください WAJIB diubah ke Bentuk-Te (話します → 話して).",
      },
      {
        wrong: "タクシーを 行いて ください。",
        right: "駅まで 行って ください。",
        whyId: "行きます adalah pengecualian Golongan I: Bentuk-Te nya selalu 行って (bukan 行いて).",
      },
    ],
    renshuuDrills: [
      { promptId: "Tolong bicara sedikit lebih pelan.", answerJa: "もう少し ゆっくり 話して ください。", answerReading: "もうすこし ゆっくり はなして ください。" },
      { promptId: "Tolong tunjukkan paspor Anda.", answerJa: "パスポートを 見せて ください。", answerReading: "パスポートを みせて ください。" },
      { promptId: "Bagaimana kalau saya bantu fotokopi dokumen ini?", answerJa: "この 資料を コピーしましょうか。", answerReading: "この しりょうを コピーしましょうか。" },
    ],
    extraQuiz: [
      {
        id: "b14-q4",
        prompt: "Bentuk-Te dari 「泳ぎます」 (berenang) adalah...",
        options: ["泳いて", "泳いで", "泳って", "泳んで"],
        answerIndex: 1,
        explanationId: "Golongan I berakhiran ぎ berubah menjadi いで → 泳いで.",
      },
      {
        id: "b14-q5",
        prompt: "Bentuk-Te dari 「読みます」 (membaca) adalah...",
        options: ["読って", "読いて", "読んで", "読して"],
        answerIndex: 2,
        explanationId: "Golongan I berakhiran み・び・に berubah menjadi んで → 読んで.",
      },
    ],
  },
  15: {
    extraVocab: [
      { ja: "立ちます / 座ります", reading: "たちます / すわります", romaji: "tachimasu / suwarimasu", id: "berdiri / duduk", category: "Kata Kerja" },
      { ja: "使います / 売ります", reading: "つかいます / うります", romaji: "tsukaimasu / urimasu", id: "menggunakan / menjual", category: "Kata Kerja" },
      { ja: "研究します / 思い出します", reading: "けんきゅうします / おもいだします", romaji: "kenkyuu / omoidashimasu", id: "meneliti / teringat", category: "Kata Kerja" },
      { ja: "カタログ / 時刻表", reading: "カタログ / じこくひょう", romaji: "katarogu / jikokuhyou", id: "katalog / jadwal kereta", category: "Kantor" },
      { ja: "製品 / ソフト", reading: "せいひん / ソフト", romaji: "seihin / sofuto", id: "produk / perangkat lunak", category: "Kantor" },
      { ja: "独身", reading: "どくしん", romaji: "dokushin", id: "lajang / belum menikah", category: "Status" },
      { ja: "特に", reading: "とくに", romaji: "tokuni", id: "khususnya / terutama", category: "Keterangan" },
    ],
    commonMistakes: [
      {
        wrong: "わたしは まだ 結婚しません。",
        right: "わたしは まだ 結婚して いません。（atau 独身です）",
        whyId: "Status pernikahan saat ini dinyatakan dengan Bentuk-Te います (結婚しています / 結婚していません).",
      },
      {
        wrong: "いいえ、電話番号を 知って いません。",
        right: "いいえ、電話番号を 知りません。",
        whyId: "Khusus kata kerja 知ります: positifnya 知っています (tahu), tetapi negatifnya selalu 知りません!",
      },
    ],
    renshuuDrills: [
      { promptId: "Bolehkah saya duduk di sini? — Ya, silakan.", answerJa: "ここに 座っても いいですか。― はい、どうぞ。", answerReading: "ここに すわっても いいですか。― はい、どうぞ。" },
      { promptId: "Tidak boleh memarkir mobil di depan rumah sakit.", answerJa: "病院の 前に 車を 止めては いけません。", answerReading: "びょういんの まえに くるまを とめては いけません。" },
      { promptId: "Perusahaan IMC memproduksi perangkat lunak komputer.", answerJa: "IMCは コンピューターの ソフトを 作って います。", answerReading: "IMCは コンピューターの ソフトを つくって います。" },
    ],
    extraQuiz: [
      {
        id: "b15-q4",
        prompt: "Pilih kalimat yang benar untuk 'Saya sudah menikah':",
        options: ["結婚します。", "結婚して います。", "結婚しても いいです。", "結婚しては いけません。"],
        answerIndex: 1,
        explanationId: "Status tetap hasil aksi (menikah, bekerja, tinggal) memakai Vています.",
      },
      {
        id: "b15-q5",
        prompt: "Lengkapi: 辞書を 使っても ( ___ )。",
        options: ["いけません", "いいですか", "います", "ください"],
        answerIndex: 1,
        explanationId: "Vてもいいですか digunakan untuk meminta izin ('bolehkah memakai kamus?').",
      },
    ],
  },
  16: {
    extraVocab: [
      { ja: "入れます / 出ます", reading: "いれます / でます", romaji: "iremasu / demasu", id: "memasukkan / keluar (dari tempat)", category: "Kata Kerja" },
      { ja: "押します", reading: "おします", romaji: "oshimasu", id: "menekan (tombol)", category: "Kata Kerja" },
      { ja: "始めます / 見学します", reading: "はじめます / けんがくします", romaji: "hajimemasu / kengaku shimasu", id: "memulai / kunjungan studi", category: "Aktivitas" },
      { ja: "明るい / 暗い", reading: "あかるい / くらい", romaji: "akarui / kurai", id: "terang-ceria / gelap", category: "KS-い" },
      { ja: "背が高い / 髪", reading: "せがたかい / かみ", romaji: "se ga takai / kami", id: "tinggi badan / rambut", category: "Fisik" },
      { ja: "体 / 顔 / 目 / 口", reading: "からだ / かお / め / くち", romaji: "karada / kao / me / kuchi", id: "tubuh / wajah / mata / mulut", category: "Tubuh" },
      { ja: "まず / 次に", reading: "まず / つぎに", romaji: "mazu / tsugi ni", id: "pertama-tama / berikutnya", category: "Urutan" },
    ],
    commonMistakes: [
      {
        wrong: "この 部屋は 明るいで、広いです。",
        right: "この 部屋は 明るくて、広いです。",
        whyId: "明るい adalah KS-い, sehingga sambungannya menghapus い lalu tambah くて (明るくて), bukan で!",
      },
      {
        wrong: "きのう 映画を 見て、ごはんを 食べます。",
        right: "きのう 映画を 見て、ごはんを 食べました。",
        whyId: "Pada rangkaian V1て、V2, kala lampau (〜ました) cukup diletakkan di kata kerja paling akhir.",
      },
    ],
    renshuuDrills: [
      { promptId: "Setelah lulus dari universitas, saya datang ke Jepang.", answerJa: "大学を 出て から、日本へ 来ました。", answerReading: "だいがくを でて から、にほんへ きました。" },
      { promptId: "Pak Miller orangnya tampan dan ramah.", answerJa: "ミラーさんは ハンサムで、親切です。", answerReading: "ミラーさんは ハンサムで、しんせつです。" },
      { promptId: "Jakarta kota yang ramai, makanannya enak.", answerJa: "ジャカルタは にぎやかで、食べ物が おいしいです。", answerReading: "ジャカルタは にぎやかで、たべものが おいしいです。" },
    ],
    extraQuiz: [
      {
        id: "b16-q4",
        prompt: "Sambungan bentuk-Te dari 「いい」 (bagus) adalah...",
        options: ["いいて", "いくて", "よくて", "いいで"],
        answerIndex: 2,
        explanationId: "いい berubah menjadi よくて saat disambung dengan kata sifat lain.",
      },
      {
        id: "b16-q5",
        prompt: "Partikel untuk 'lulus / keluar dari universitas': 大学 ( ___ ) 出ます。",
        options: ["に", "を", "へ", "で"],
        answerIndex: 1,
        explanationId: "Titik keberangkatan / keluar dari tempat (出ます・降ります) memakai partikel を.",
      },
    ],
  },
  17: {
    extraVocab: [
      { ja: "返します / 出かけます", reading: "かえします / でかけます", romaji: "kaeshimasu / dekakemasu", id: "mengembalikan / pergi keluar", category: "Kata Kerja" },
      { ja: "持って行きます / 持って来ます", reading: "もっていきます / もってきます", romaji: "motte ikimasu / motte kimasu", id: "membawa pergi / membawa datang", category: "Kata Kerja" },
      { ja: "心配します / 残業します", reading: "しんぱいします / ざんぎょうします", romaji: "shinpai / zangyou shimasu", id: "khawatir / lembur kerja", category: "Kantor" },
      { ja: "出張します", reading: "しゅっちょうします", romaji: "shucchou shimasu", id: "dinas luar kota", category: "Kantor" },
      { ja: "危ない / 大丈夫[な]", reading: "あぶない / だいじょうぶ[な]", romaji: "abunai / daijoubu [na]", id: "berbahaya / tidak apa-apa", category: "Sifat" },
      { ja: "薬 / お風呂 / パスポート", reading: "くすり / おふろ / パスポート", romaji: "kusuri / ofuro / pasupooto", id: "obat / bak mandi / paspor", category: "Kehidupan" },
      { ja: "〜までに", reading: "〜までに", romaji: "~made ni", id: "paling lambat sebelum ~ (deadline)", category: "Waktu" },
    ],
    commonMistakes: [
      {
        wrong: "ここで 写真を 撮らなくて ください。",
        right: "ここで 写真を 撮らないで ください。",
        whyId: "Permintaan 'tolong jangan' selalu memakai Vない + でください (bukan なくて).",
      },
      {
        wrong: "5時まで レポートを 出さなければ なりません。",
        right: "5時までに レポートを 出さなければ なりません。",
        whyId: "まで = terus berlangsung sampai jam 5; までに = batas akhir / deadline paling lambat jam 5!",
      },
    ],
    renshuuDrills: [
      { promptId: "Tolong jangan khawatir. Semuanya baik-baik saja.", answerJa: "心配しないで ください。大丈夫です。", answerReading: "しんぱいしないで ください。だいじょうぶです。" },
      { promptId: "Saya harus mengembalikan buku ini paling lambat hari Sabtu.", answerJa: "土曜日までに この 本を 返さなければ なりません。", answerReading: "どようびまでに この ほんを かえさなければ なりません。" },
      { promptId: "Karena sedang libur, tidak perlu bangun pagi.", answerJa: "休みですから、朝 早く 起きなくても いいです。", answerReading: "やすみですから、あさ はやく おきなくても いいです。" },
    ],
    extraQuiz: [
      {
        id: "b17-q4",
        prompt: "Bentuk-Nai dari 「待ちます」 (menunggu) adalah...",
        options: ["待たない", "待らない", "待わない", "待てない"],
        answerIndex: 0,
        explanationId: "Gol. I: ち berubah ke baris-a (た) + ない → 待たない.",
      },
      {
        id: "b17-q5",
        prompt: "Perbedaan 「5時まで」 dan 「5時までに」 adalah...",
        options: ["Sama saja", "5時まで = berlangsung terus sampai jam 5; 5時までに = batas deadline paling lambat jam 5", "5時までに untuk masa lalu saja", "5時まで untuk larangan"],
        answerIndex: 1,
        explanationId: "までに selalu menandai tenggat waktu (deadline) penyelesaian satu aksi.",
      },
    ],
  },
  18: {
    extraVocab: [
      { ja: "捨てます / 換えます", reading: "すてます / かえます", romaji: "sutemasu / kaemasu", id: "membuang / menukar (uang)", category: "Kata Kerja" },
      { ja: "運転します / 予約します", reading: "うんてんします / よやくします", romaji: "unten / yoyaku shimasu", id: "menyetir / memesan (reservasi)", category: "Kata Kerja" },
      { ja: "ピアノ / 現金", reading: "ピアノ / げんきん", romaji: "piano / genkin", id: "piano / uang tunai", category: "Kata Benda" },
      { ja: "日記 / お祈り", reading: "にっき / おいのり", romaji: "nikki / oinori", id: "buku harian / doa-ibadah", category: "Kata Benda" },
      { ja: "部長 / 課長 / 社長", reading: "ぶちょう / かちょう / しゃちょう", romaji: "buchou / kachou / shachou", id: "kepala bagian / kepala seksi / direktur", category: "Jabatan" },
      { ja: "動物 / 馬", reading: "どうぶつ / うま", romaji: "doubutsu / uma", id: "hewan / kuda", category: "Alam" },
      { ja: "ぜひ / なかなか", reading: "ぜひ / なかなか", romaji: "zehi / nakanaka", id: "tentu saja-sangat ingin / tidak mudah (+ negatif)", category: "Keterangan" },
    ],
    commonMistakes: [
      {
        wrong: "寝た まえに、本を 読みました。",
        right: "寝る まえに、本を 読みました。",
        whyId: "Walaupun kalimat utamanya lampau (読みました), kata kerja sebelum まえに SELALU dalam Bentuk Kamus (寝るまえに)!",
      },
      {
        wrong: "わたしの 趣味は 料理を 作ります ことです。",
        right: "わたしの 趣味は 料理を 作る ことです。",
        whyId: "Sebelum ことです wajib memakai Bentuk Kamus (作る), bukan bentuk ます.",
      },
    ],
    renshuuDrills: [
      { promptId: "Apakah di sini bisa membayar dengan kartu?", answerJa: "ここで カードで 払う ことが できますか。", answerReading: "ここで カードで はらう ことが できますか。" },
      { promptId: "Sebelum datang ke Jepang, saya belajar bahasa Jepang selama 6 bulan.", answerJa: "日本へ 来る まえに、6か月 日本語を 勉強しました。", answerReading: "にほんへ くる まえに、ろっかげつ にほんごを べんきょうしました。" },
      { promptId: "Hobi saya adalah menonton film dan mengumpulkan perangko.", answerJa: "わたしの 趣味は 映画を 見ることと 切手を 集める ことです。", answerReading: "わたしの しゅみは えいがを みることと きってを あつめる ことです。" },
    ],
    extraQuiz: [
      {
        id: "b18-q4",
        prompt: "Bentuk Kamus dari 「来ます」 (datang) dibaca...",
        options: ["きる", "くる", "こる", "くす"],
        answerIndex: 1,
        explanationId: "来ます (Gol. III) Bentuk Kamusnya adalah 来る yang dibaca くる (kuru).",
      },
      {
        id: "b18-q5",
        prompt: "「なかなか 馬を 見る ことが できません」 berarti...",
        options: ["Sangat mudah melihat kuda", "Tidak mudah / jarang sekali bisa melihat kuda", "Selalu melihat kuda", "Sedang melihat kuda"],
        answerIndex: 1,
        explanationId: "なかなか + bentuk negatif berarti 'tidak mudah / sulit sekali terwujud'.",
      },
    ],
  },
  19: {
    extraVocab: [
      { ja: "練習します", reading: "れんしゅうします", romaji: "renshuu shimasu", id: "berlatih", category: "Kata Kerja" },
      { ja: "強い / 弱い", reading: "つよい / よわい", romaji: "tsuyoi / yowai", id: "kuat / lemah", category: "KS-い" },
      { ja: "調子が いい / 悪い", reading: "ちょうしが いい / わるい", romaji: "choushi ga ii / warui", id: "kondisi fit / kurang fit", category: "Kesehatan" },
      { ja: "相撲 / お茶 / ゴルフ", reading: "すもう / おちゃ / ゴルフ", romaji: "sumou / ocha / gorufu", id: "sumo / upacara minum teh / golf", category: "Budaya" },
      { ja: "一度 / 一度も", reading: "いちど / いちども", romaji: "ichido / ichido mo", id: "sekali / sekali pun tidak (+ negatif)", category: "Frekuensi" },
      { ja: "だんだん / もうすぐ", reading: "だんだん / もうすぐ", romaji: "dandan / mousugu", id: "lama-kelamaan / sebentar lagi", category: "Keterangan" },
      { ja: "おかげさまで", reading: "おかげさまで", romaji: "okagesama de", id: "berkat doa/bantuan Anda", category: "Ungkapan" },
    ],
    commonMistakes: [
      {
        wrong: "きのう 友達と 映画を 見た ことが あります。",
        right: "きのう 友達と 映画を 見ました。",
        whyId: "Vたことがあります hanya untuk pengalaman hidup (tanpa tanggal spesifik kemarin/tadi). Kejadian kemarin cukup Vました.",
      },
      {
        wrong: "休みの 日は 本を 読んだり、散歩します。",
        right: "休みの 日は 本を 読んだり、散歩したり します。",
        whyId: "Kedua kata kerja pada pola contoh aktivitas harus sama-sama memakai 〜たり, lalu ditutup します.",
      },
    ],
    renshuuDrills: [
      { promptId: "Saya pernah makan sukiyaki sekali.", answerJa: "すき焼きを 一度 食べた ことが あります。", answerReading: "すきやきを いちど たべた ことが あります。" },
      { promptId: "Sebentar lagi udara akan menjadi hangat.", answerJa: "もうすぐ 暖かく なります。", answerReading: "もうすぐ あたたかく なります。" },
      { promptId: "Akhir pekan kemarin saya belanja, menonton film, dll.", answerJa: "先週末は 買い物したり、映画を 見たり しました。", answerReading: "せんしゅうまつは かいものしたり、えいがを みたり しました。" },
    ],
    extraQuiz: [
      {
        id: "b19-q4",
        prompt: "Ubah 「25歳」 + 「なります」 (menjadi umur 25 tahun):",
        options: ["25歳く なります", "25歳に なります", "25歳な なります", "25歳で なります"],
        answerIndex: 1,
        explanationId: "Kata Benda + に なります → 25歳になります.",
      },
      {
        id: "b19-q5",
        prompt: "Bentuk-Ta dari 「書きます」 (menulis) adalah...",
        options: ["書いた", "書った", "書んだ", "書した"],
        answerIndex: 0,
        explanationId: "Bentuk-Te nya 書いて → tukar て jadi た → 書いた.",
      },
    ],
  },
  20: {
    extraVocab: [
      { ja: "電話する / 勉強する", reading: "でんわする / べんきょうする", romaji: "denwa suru / benkyou suru", id: "menelepon / belajar (kasual)", category: "Bentuk Biasa" },
      { ja: "ことば / 着物 / ビザ", reading: "ことば / きもの / ビザ", romaji: "kotoba / kimono / biza", id: "kata-bahasa / kimono / visa", category: "Kata Benda" },
      { ja: "初め / 終わり", reading: "はじめ / おわり", romaji: "hajime / owari", id: "awal / akhir", category: "Waktu" },
      { ja: "こっち / そっち / あっち", reading: "こっち / そっち / あっち", romaji: "kocchi / socchi / acchi", id: "sebelah sini / situ / sana (santai)", category: "Kasual" },
      { ja: "みんなで", reading: "みんなで", romaji: "minna de", id: "bersama-sama semua", category: "Keterangan" },
      { ja: "〜けど", reading: "〜けど", romaji: "~kedo", id: "tetapi (bentuk santai dari が)", category: "Konjungsi" },
      { ja: "どうしようか", reading: "どうしようか", romaji: "doushiyou ka", id: "bagaimana baiknya ya?", category: "Ungkapan" },
    ],
    commonMistakes: [
      {
        wrong: "あした ひまだ？ (pertanyaan santai KS-な/KB)",
        right: "あした ひま？",
        whyId: "Pada kalimat tanya kasual Kata Benda & KS-な, hapus だ dan cukup naikkan intonasi akhir!",
      },
      {
        wrong: "きのう どこへ 行ったか？ (terkesan kasar/interogasi)",
        right: "きのう どこへ 行った？",
        whyId: "Dalam percakapan santai sehari-hari, partikel か dihilangkan dan diganti intonasi naik.",
      },
    ],
    renshuuDrills: [
      { promptId: "(Kasual) Kamu butuh kamus? — Enggak, nggak butuh.", answerJa: "辞書 要る？― ううん、要らない。", answerReading: "じしょ いる？― ううん、いらない。" },
      { promptId: "(Kasual) Kemarin sibuk? — Iya, sibuk banget.", answerJa: "きのう 忙しかった？― うん、とても 忙しかったよ。", answerReading: "きのう いそがしかった？― うん、とても いそがしかったよ。" },
      { promptId: "(Kasual) Kopi ini enak, tapi agak mahal.", answerJa: "この コーヒー おいしいけど、ちょっと 高いね。", answerReading: "この コーヒー おいしいけど、ちょっと たかいね。" },
    ],
    extraQuiz: [
      {
        id: "b20-q4",
        prompt: "Bentuk Biasa dari 「便利じゃありませんでした」 adalah...",
        options: ["便利じゃなかった", "便利くないだった", "便利だった", "便利じゃない"],
        answerIndex: 0,
        explanationId: "KS-な lampau negatif sopan (〜じゃありませんでした) → bentuk biasa 〜じゃなかった.",
      },
      {
        id: "b20-q5",
        prompt: "Bentuk Biasa dari 「行きます」 (pergi) adalah...",
        options: ["行った", "行く", "行かない", "行って"],
        answerIndex: 1,
        explanationId: "Bentuk biasa positif non-lampau Kata Kerja adalah Bentuk Kamus (行く).",
      },
    ],
  },
  21: {
    extraVocab: [
      { ja: "あります（お祭りが）", reading: "あります", romaji: "arimasu", id: "diadakan / berlangsung (acara)", category: "Kata Kerja" },
      { ja: "役に立ちます / 動きます", reading: "やくにたちます / うごきます", romaji: "yaku ni tachimasu / ugokimasu", id: "berguna / bergerak-berfungsi", category: "Kata Kerja" },
      { ja: "やめます（会社を）", reading: "やめます", romaji: "yamemasu", id: "berhenti (dari pekerjaan/kebiasaan)", category: "Kata Kerja" },
      { ja: "気をつけます", reading: "きをつけます", romaji: "ki o tsukemasu", id: "berhati-hati", category: "Ungkapan" },
      { ja: "留学します", reading: "りゅうがくします", romaji: "ryuugaku shimasu", id: "studi ke luar negeri", category: "Aktivitas" },
      { ja: "むだ[な] / 不便[な]", reading: "むだ[な] / ふべん[な]", romaji: "muda / fuben [na]", id: "sia-sia / tidak praktis", category: "KS-な" },
      { ja: "本当 / うそ / 意見", reading: "ほんとう / うそ / いけん", romaji: "hontou / uso / iken", id: "benar / bohong / pendapat", category: "Kata Benda" },
    ],
    commonMistakes: [
      {
        wrong: "あした 雨が 降りますと 思います。",
        right: "あした 雨が 降ると 思います。",
        whyId: "Sebelum と思います SELALU memakai Bentuk Biasa (降る), bukan bentuk sopan ます/です.",
      },
      {
        wrong: "わたしは そう 思いません → (saat tidak setuju secara kasar)",
        right: "わたしは あまり そう 思いませんが…",
        whyId: "Menambahkan あまり dan akhiran が… membuat perbedaan pendapat tetap sopan di Jepang.",
      },
    ],
    renshuuDrills: [
      { promptId: "Menurut saya, harga barang di Jepang mahal.", answerJa: "日本は 物価が 高いと 思います。", answerReading: "にほんは ぶっかが たかいと おもいます。" },
      { promptId: "Saya rasa Pak Miller tidak tahu berita ini.", answerJa: "ミラーさんは この ニュースを 知らないと 思います。", answerReading: "ミラーさんは この ニュースを しらないと おもいます。" },
      { promptId: "Malam ini di taman ada festival kembang api, kan?", answerJa: "今晩 公園で 花火大会が あるでしょう？", answerReading: "こんばん こうえんで はなびたいかいが あるでしょう？" },
    ],
    extraQuiz: [
      {
        id: "b21-q4",
        prompt: "Lengkapi: わたしは インドネシア料理が いちばん おいしい ( ___ ) 思います。",
        options: ["を", "が", "と", "に"],
        answerIndex: 2,
        explanationId: "Pola pendapat selalu memakai partikel と sebelum 思います.",
      },
      {
        id: "b21-q5",
        prompt: "Partikel untuk 'mengadakan acara di tempat': 会議室 ( ___ ) 会議が あります。",
        options: ["に", "で", "を", "へ"],
        answerIndex: 1,
        explanationId: "Khusus untuk berlangsungnya ACARA (会議・お祭り・パーティー), lokasi memakai で (bukan に)!",
      },
    ],
  },
  22: {
    extraVocab: [
      { ja: "コート / セーター / スーツ", reading: "コート / セーター / スーツ", romaji: "kooto / seetaa / suutsu", id: "mantel / sweter / setelan jas", category: "Pakaian" },
      { ja: "帽子 / めがね", reading: "ぼうし / めがね", romaji: "boushi / megane", id: "topi / kacamata", category: "Pakaian" },
      { ja: "よく", reading: "よく", romaji: "yoku", id: "sering kali", category: "Frekuensi" },
      { ja: "家賃 / ダイニングキッチン", reading: "やちん / ダイニングキッチン", romaji: "yachin / dainingu kicchin", id: "uang sewa rumah / ruang makan-dapur", category: "Hunian" },
      { ja: "押し入れ / 布団", reading: "おしいれ / ふとん", romaji: "oshiire / futon", id: "lemari dinding Jepang / kasur lipat futon", category: "Hunian" },
      { ja: "おめでとうございます", reading: "おめでとうございます", romaji: "omedetou gozaimasu", id: "selamat!", category: "Ungkapan" },
      { ja: "こちら", reading: "こちら", romaji: "kochira", id: "ini (bentuk sopan dari これ)", category: "Sopan" },
    ],
    commonMistakes: [
      {
        wrong: "これは わたしは 買った カメラです。",
        right: "これは わたしが 買った カメラです。",
        whyId: "Subjek di dalam anak kalimat penjelas kata benda WAJIB menggunakan partikel が, bukan は!",
      },
      {
        wrong: "帽子を 着ます。",
        right: "帽子を かぶります。",
        whyId: "Topi/helm memakai かぶります, bukan 着ます (khusus baju atasan).",
      },
    ],
    renshuuDrills: [
      { promptId: "Orang yang memakai topi merah di sana adalah teman saya.", answerJa: "あそこで 赤い 帽子を かぶって いる 人は わたしの 友達です。", answerReading: "あそこで あかい ぼうしを かぶって いる ひとは わたしの ともだちです。" },
      { promptId: "Kamus yang saya pinjam dari guru sangat berguna.", answerJa: "先生に 借りた 辞書は とても 便利です。", answerReading: "せんせいに かりた じしょは とても べんりです。" },
      { promptId: "Hari Minggu saya ada janji bertemu teman.", answerJa: "日曜日 友達に 会う 約束が あります。", answerReading: "にちようび ともだちに あう やくそくが あります。" },
    ],
    extraQuiz: [
      {
        id: "b22-q4",
        prompt: "Kata kerja yang benar untuk memakai sepatu atau celana panjang adalah...",
        options: ["着ます", "はきます", "かぶります", "かけます"],
        answerIndex: 1,
        explanationId: "はきます digunakan untuk pakaian bagian bawah & alas kaki (celana, rok, kaos kaki, sepatu).",
      },
      {
        id: "b22-q5",
        prompt: "Pilih struktur yang benar untuk 'kota tempat saya lahir':",
        options: ["わたしが 生まれた 町", "わたしは 生まれた 町", "町が わたし 生まれた", "わたしが 生まれました 町"],
        answerIndex: 0,
        explanationId: "Subjek pakai が + kata kerja Bentuk Biasa (生まれた) + Kata Benda (町).",
      },
    ],
  },
  23: {
    extraVocab: [
      { ja: "引きます / 変えます", reading: "ひきます / かえます", romaji: "hikimasu / kaemasu", id: "menarik / mengubah", category: "Kata Kerja" },
      { ja: "触ります / 出ます（おつりが）", reading: "さわります / でます", romaji: "sawarimasu / demasu", id: "menyentuh / keluar (kembalian)", category: "Mesin" },
      { ja: "歩きます", reading: "あるきます", romaji: "arukimasu", id: "berjalan kaki", category: "Arah" },
      { ja: "さびしい", reading: "さびしい", romaji: "sabishii", id: "kesepian", category: "KS-い" },
      { ja: "お湯 / 音 / 故障", reading: "おゆ / おと / こしょう", romaji: "oyu / oto / koshou", id: "air panas / suara-bunyi / rusak-gangguan", category: "Benda" },
      { ja: "道 / 角 / 橋 / 駐車場", reading: "みち / かど / はし / ちゅうしゃじょう", romaji: "michi / kado / hashi / chuushajou", id: "jalan / sudut belokan / jembatan / parkiran", category: "Arah" },
      { ja: "〜目（一つ目）", reading: "〜め（ひとつめ）", romaji: "~me (hitotsume)", id: "yang ke-~ (yang pertama)", category: "Urutan" },
    ],
    commonMistakes: [
      {
        wrong: "お金を 入れますと、切符が 出ます。",
        right: "お金を 入れると、切符が 出ます。",
        whyId: "Sebelum 〜と (jika/begitu) wajib memakai Bentuk Kamus (入れると).",
      },
      {
        wrong: "時間が あると、いっしょに 行きましょう。",
        right: "時間が あったら、いっしょに 行きましょう。",
        whyId: "Kalimat belakang 〜と TIDAK boleh berupa ajakan (ましょう) atau permintaan (ください). Gunakan 〜たら!",
      },
    ],
    renshuuDrills: [
      { promptId: "Saat kesepian, saya menelepon keluarga.", answerJa: "さびしい とき、家族に 電話します。", answerReading: "さびしい とき、かぞくに でんわします。" },
      { promptId: "Kalau memutar tuas ini ke kanan, suaranya menjadi besar.", answerJa: "これを 右へ 回すと、音が 大きく なります。", answerReading: "これを みぎへ まわすと、おとが おおきく なります。" },
      { promptId: "Saat menyeberang jalan, tolong berhati-hati dengan mobil.", answerJa: "道を 渡る とき、車に 気をつけて ください。", answerReading: "みちを わたる とき、くるまに きをつけて ください。" },
    ],
    extraQuiz: [
      {
        id: "b23-q4",
        prompt: "Perbedaan 「寝る とき」 vs 「寝た とき」:",
        options: ["寝るとき = sebelum/saat akan tidur; 寝たとき = sesudah tertidur", "Sama saja", "寝たとき = ingin tidur", "寝るとき = tidak tidur"],
        answerIndex: 0,
        explanationId: "V Kamus + とき terjadi SEBELUM aksi selesai; V-Ta + とき terjadi SESUDAH aksi selesai.",
      },
      {
        id: "b23-q5",
        prompt: "Lengkapi: この ツマミを 左へ 回す ( ___ )、お湯が 出ます。",
        options: ["と", "ので", "のに", "から"],
        answerIndex: 0,
        explanationId: "Cara kerja mesin yang otomatis/pasti menggunakan V Kamus + と.",
      },
    ],
  },
  24: {
    extraVocab: [
      { ja: "連れて来ます", reading: "つれてきます", romaji: "tsurete kimasu", id: "membawa datang (orang)", category: "Kata Kerja" },
      { ja: "説明します / いれます（お茶を）", reading: "せつめいします / いれます", romaji: "setsumei shimasu / iremasu", id: "menjelaskan / menyeduh (teh/kopi)", category: "Kata Kerja" },
      { ja: "おじいさん / おばあさん", reading: "おじいさん / おばあさん", romaji: "ojiisan / obaasan", id: "kakek / nenek", category: "Keluarga" },
      { ja: "準備 / 引っ越し", reading: "じゅんび / ひっこし", romaji: "junbi / hikkoshi", id: "persiapan / pindah rumah", category: "Aktivitas" },
      { ja: "お菓子 / ホームステイ", reading: "おかし / ホームステイ", romaji: "okashi / hoomusutei", id: "kue-camilan / homestay", category: "Budaya" },
      { ja: "全部 / 自分で", reading: "ぜんぶ / じぶんで", romaji: "zenbu / jibun de", id: "semuanya / dengan diri sendiri", category: "Keterangan" },
      { ja: "ほかに", reading: "ほかに", romaji: "hoka ni", id: "selain itu / yang lainnya", category: "Keterangan" },
    ],
    commonMistakes: [
      {
        wrong: "先生は わたしに 本を あげました。",
        right: "先生は わたしに 本を くれました。",
        whyId: "Saat orang lain memberi kepada SAYA (わたし), tidak pernah memakai あげます — wajib pakai くれます!",
      },
      {
        wrong: "部長、荷物を 持って あげますよ。",
        right: "部長、お持ちしましょうか。（atau 持ちましょうか）",
        whyId: "Vてあげます kepada atasan terdengar menggurui. Pakai ましょうか untuk menawarkan bantuan dengan sopan.",
      },
    ],
    renshuuDrills: [
      { promptId: "Saya memandu teman berkeliling Tokyo.", answerJa: "わたしは 友達に 東京を 案内して あげました。", answerReading: "わたしは ともだちに とうきょうを あんないして あげました。" },
      { promptId: "Saya diajari cara memasak masakan Jepang oleh Bu Sato.", answerJa: "わたしは 佐藤さんに 日本料理の 作り方を 教えて もらいました。", answerReading: "わたしは さとうさんに にほんりょうりの つくりかたを おしえて もらいました。" },
      { promptId: "Ibu membuatkan kue yang enak untuk saya.", answerJa: "母は わたしに おいしい ケーキを 作って くれました。", answerReading: "ははは わたしに おいしい ケーキを つくって くれました。" },
    ],
    extraQuiz: [
      {
        id: "b24-q4",
        prompt: "Pilih kalimat yang benar untuk 'Adik perempuan saya diberi buku oleh Sdr. Yamada':",
        options: ["山田さんは わたしの 妹に 本を くれました。", "山田さんは わたしの 妹に 本を あげました。", "妹は 山田さんに 本を くれました。", "山田さんは 妹に 本を もらいました。"],
        answerIndex: 0,
        explanationId: "くれる dipakai bukan hanya untuk 'saya', tetapi juga untuk keluarga sendiri (妹・母・弟) yang menerima dari orang luar!",
      },
      {
        id: "b24-q5",
        prompt: "Siapa yang melakukan aksi memperbaiki sepeda pada 「わたしは 兄に 自転車を 直して もらいました」?",
        options: ["Saya", "Kakak laki-laki saya (兄)", "Teman", "Toko sepeda"],
        answerIndex: 1,
        explanationId: "Pola 「A は B に Vてもらいます」: B (兄) adalah pihak yang melakukan aksi membantu A.",
      },
    ],
  },
  25: {
    extraVocab: [
      { ja: "取ります（年を）", reading: "とります", romaji: "torimasu", id: "bertambah (usia)", category: "Ungkapan" },
      { ja: "足ります", reading: "たります", romaji: "tarimasu", id: "cukup (uang/waktu)", category: "Kata Kerja" },
      { ja: "田舎 / チャンス", reading: "いなか / チャンス", romaji: "inaka / chansu", id: "pedesaan-kampung halaman / kesempatan", category: "Kata Benda" },
      { ja: "億", reading: "おく", romaji: "oku", id: "seratus juta (100.000.000)", category: "Angka" },
      { ja: "意味 / 転勤", reading: "いみ / てんきん", romaji: "imi / tenkin", id: "arti / mutasi kerja", category: "Kantor" },
      { ja: "もし / いくら", reading: "もし / いくら", romaji: "moshi / ikura", id: "seandainya / seberapa pun", category: "Pengandaian" },
      { ja: "どうぞ お元気で", reading: "どうぞ おげんきで", romaji: "douzo ogenki de", id: "semoga sehat selalu (ucapan perpisahan)", category: "Ungkapan" },
    ],
    commonMistakes: [
      {
        wrong: "あした 雨たら、出かけません。",
        right: "あした 雨だったら、出かけません。",
        whyId: "Kata Benda & KS-な sebelum たら wajib memakai bentuk lampau だった + ら (雨だったら).",
      },
      {
        wrong: "日曜日ても、働きます。",
        right: "日曜日でも、働きます。",
        whyId: "Untuk Kata Benda & KS-な, pola 'meskipun' adalah でも (日曜日でも), bukan ても!",
      },
    ],
    renshuuDrills: [
      { promptId: "Kalau ada waktu, saya ingin pergi ke Hokkaido.", answerJa: "時間が あったら、北海道へ 行きたいです。", answerReading: "じかんが あったら、ほっかいどうへ いきたいです。" },
      { promptId: "Meskipun hari Minggu, toko ini tetap buka.", answerJa: "日曜日でも、この 店は 開いて います。", answerReading: "にちようびでも、この みせは あいて います。" },
      { promptId: "Kalau sudah sampai di rumah, tolong kirim pesan LINE ya.", answerJa: "うちへ 着いたら、LINEを 送って ください。", answerReading: "うちへ ついたら、LINEを おくって ください。" },
    ],
    extraQuiz: [
      {
        id: "b25-q4",
        prompt: "Ubah 「高いです」 menjadi 'meskipun mahal':",
        options: ["高いても", "高くても", "高かったても", "高いでも"],
        answerIndex: 1,
        explanationId: "KS-い + ても: hapus い lalu tambahkan くても → 高くても.",
      },
      {
        id: "b25-q5",
        prompt: "Ubah 「ひま[な]」 menjadi 'kalau senggang':",
        options: ["ひまだったら", "ひまかったら", "ひまならたら", "ひまてら"],
        answerIndex: 0,
        explanationId: "KS-な + たら dibentuk dari bentuk lampau だった + ら → ひまだったら.",
      },
    ],
  },
};
