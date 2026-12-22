import type { PemulaChapterExpansion } from "@/types/pemula";

/**
 * Perluasan materi mendalam untuk Paket Lanjutan Bab 39–50 (JLPT N4 & Keigo):
 * +7 kosakata tambahan per bab, jebakan umum pembelajar Indonesia,
 * latihan terjemahan Renshuu B/C, dan +2 soal kuis (total 5 soal/bab).
 */
export const LANJUTAN_EXPANSIONS_B: Record<number, PemulaChapterExpansion> = {
  39: {
    extraVocab: [
      { ja: "答えます / 倒れます", reading: "こたえます / たおれます", romaji: "kotaemasu / taoremasu", id: "menjawab / roboh-tumbang", category: "Kata Kerja" },
      { ja: "焼けます / 通ります", reading: "やけます / とおります", romaji: "yakemasu / toorimasu", id: "terbakar-matang / melewati", category: "Kata Kerja" },
      { ja: "死にます / 遅刻します", reading: "しにます / ちこくします", romaji: "shinimasu / chikoku shimasu", id: "meninggal / terlambat (kerja/sekolah)", category: "Kata Kerja" },
      { ja: "恥ずかしい / 残念[な]", reading: "はずかしい / ざんねん[な]", romaji: "hazukashii / zannen [na]", id: "malu / disayangkan", category: "Perasaan" },
      { ja: "邪魔[な] / 硬い", reading: "じゃま[な] / かたい", romaji: "jama / katai", id: "mengganggu / keras", category: "Sifat" },
      { ja: "雷 / 火事 / お見合い", reading: "かみなり / かじ / おみあい", romaji: "kaminari / kaji / omiai", id: "petir / kebakaran / perjodohan", category: "Kata Benda" },
      { ja: "途中で", reading: "とちゅうで", romaji: "tochuu de", id: "di tengah jalan / pertengahan", category: "Waktu" },
    ],
    commonMistakes: [
      {
        wrong: "雨が 降って、出かけません。",
        right: "雨が 降ったので、出かけません。",
        whyId: "Penyebab Bentuk-Te tidak dipakai untuk keputusan pribadi; gunakan ので untuk alasan objektif yang sopan!",
      },
      {
        wrong: "地震で びっくりして ください。",
        right: "ニュースを 聞いて、安心しました。",
        whyId: "Klausa belakang penyebab Bentuk-Te tidak boleh berbentuk perintah/permintaan.",
      },
    ],
    renshuuDrills: [
      { promptId: "Melihat foto keluarga, saya merasa lega.", answerJa: "家族の 写真を 見て、安心しました。", answerReading: "かぞくの しゃしんを みて、あんしんしました。" },
      { promptId: "Karena topan, banyak pohon yang tumbang.", answerJa: "台風で 木が たくさん 倒れました。", answerReading: "たいふうで きが たくさん たおれました。" },
      { promptId: "Karena sibuk, saya tidak bisa ikut pesta.", answerJa: "忙しいので、パーティーに 参加できません。", answerReading: "いそがしいので、パーティーに さんかできません。" },
    ],
    extraQuiz: [
      {
        id: "b39-q4",
        prompt: "Lengkapi penyebab perasaan: あなたに 会えて、( ___ )。",
        options: ["うれしいです", "行きましょう", "行ってください", "食べます"],
        answerIndex: 0,
        explanationId: "Penyebab Bentuk-Te berpasangan alami dengan perasaan (うれしいです = senang bisa bertemu).",
      },
      {
        id: "b39-q5",
        prompt: "Lengkapi: バスが 来なくて、会社に ( ___ )。",
        options: ["遅刻しました", "行きましょう", "来てください", "休みたいです"],
        answerIndex: 0,
        explanationId: "Vなくて menyatakan penyebab negatif yang menghasilkan kejadian di luar kendali (terlambat).",
      },
    ],
  },
  40: {
    extraVocab: [
      { ja: "出発します / 到着します", reading: "しゅっぱつ / とうちゃくします", romaji: "shuppatsu / touchaku shimasu", id: "berangkat / tiba (formal)", category: "Transportasi" },
      { ja: "酔います / 危険[な]", reading: "よいます / きけん[な]", romaji: "yoimasu / kiken [na]", id: "mabuk / berbahaya", category: "Keadaan" },
      { ja: "必要[な] / 宇宙", reading: "ひつよう[な] / うちゅう", romaji: "hitsuyou / uchuu", id: "perlu / luar angkasa", category: "Kata Benda" },
      { ja: "忘年会 / 新年会 / 二次会", reading: "ぼうねんかい / しんねんかい / にじかい", romaji: "bounenkai / shinnenkai / nijikai", id: "pesta akhir tahun / tahun baru / sesi ke-2", category: "Budaya Kerja" },
      { ja: "成績 / 長さ / 重さ / 高さ", reading: "せいせき / ながさ / おもさ / たかさ", romaji: "seiseki / nagasa / omosa / takasa", id: "nilai rapor / panjang / berat / tinggi", category: "Ukuran" },
      { ja: "〜便 / 〜号", reading: "〜びん / 〜ごう", romaji: "~bin / ~gou", id: "penerbangan no.~ / kereta-topan no.~", category: "Transportasi" },
      { ja: "どうでしょうか", reading: "どうでしょうか", romaji: "dou deshou ka", id: "bagaimana menurut Anda? (sopan)", category: "Ungkapan" },
    ],
    commonMistakes: [
      {
        wrong: "駅まで 何分 かかりますか、知って いますか。",
        right: "駅まで 何分 かかるか、知って いますか。",
        whyId: "Klausa tanya di dalam kalimat harus memakai Bentuk Biasa (かかるか), bukan ます!",
      },
      {
        wrong: "いつ 始まるかどうか わかりません。",
        right: "いつ 始まるか わかりません。",
        whyId: "Jika sudah ada Kata Tanya (いつ・どこ・だれ), cukup pakai か saja — JANGAN pakai かどうか!",
      },
    ],
    renshuuDrills: [
      { promptId: "Saya tidak tahu apakah besok cuaca cerah atau tidak.", answerJa: "あした 晴れるかどうか わかりません。", answerReading: "あした はれるかどうか わかりません。" },
      { promptId: "Tolong cek apakah ada kesalahan pada alamatnya.", answerJa: "住所に 間違いが ないかどうか 確かめて ください。", answerReading: "じゅうしょに まちがいが ないかどうか たしかめて ください。" },
      { promptId: "Sekali seumur hidup saya ingin mencoba pergi ke luar angkasa.", answerJa: "一度 宇宙へ 行って みたいです。", answerReading: "いちど うちゅうへ いって みたいです。" },
    ],
    extraQuiz: [
      {
        id: "b40-q4",
        prompt: "Pilih kalimat yang BENAR:",
        options: ["だれが 来るかどうか 知って いますか。", "だれが 来るか 知って いますか。", "だれが 来ますか 知って いますか。", "だれが 来るのかどうか 知って いますか。"],
        answerIndex: 1,
        explanationId: "Karena ada kata tanya だれ, cukup gunakan Bentuk Biasa + か (だれが来るか).",
      },
      {
        id: "b40-q5",
        prompt: "Arti dari 「忘年会」 (Bounenkai) di perusahaan Jepang adalah...",
        options: ["Rapat bulanan", "Pesta makan bersama akhir tahun untuk melupakan lelah setahun", "Ujian kenaikan pangkat", "Libur musim panas"],
        answerIndex: 1,
        explanationId: "忘年会 adalah tradisi kantor Jepang di bulan Desember untuk mempererat tim.",
      },
    ],
  },
  41: {
    extraVocab: [
      { ja: "呼びます / 取り替えます", reading: "よびます / とりかえます", romaji: "yobimasu / torikaemasu", id: "mengundang / menukar barang", category: "Kata Kerja" },
      { ja: "親切に します / かわいがります", reading: "しんせつに / かわいがります", romaji: "shinsetsu ni / kawaigarimasu", id: "bersikap baik / menyayangi (anak/hewan)", category: "Kata Kerja" },
      { ja: "お年玉 / おみやげ", reading: "おとしだま / おみやげ", romaji: "otoshidama / omiyage", id: "uang angpao tahun baru / oleh-oleh", category: "Budaya" },
      { ja: "興味 / 情報 / 文法 / 発音", reading: "きょうみ / じょうほう / ぶんぽう / はつおん", romaji: "kyoumi / jouhou / bunpou / hatsuon", id: "minat / informasi / tata bahasa / pelafalan", category: "Belajar" },
      { ja: "猿 / 亀 / 昔話", reading: "さる / かめ / むかしばなし", romaji: "saru / kame / mukashibanashi", id: "monyet / kura-kura / cerita rakyat", category: "Budaya" },
      { ja: "いじめます / 助けます", reading: "いじめます / たすけます", romaji: "ijimemasu / tasukemasu", id: "mengganggu-bully / menolong", category: "Kata Kerja" },
      { ja: "ひとこと", reading: "ひとこと", romaji: "hitokoto", id: "sepatah kata", category: "Ungkapan" },
    ],
    commonMistakes: [
      {
        wrong: "社長は わたしに プレゼントを いただきました。",
        right: "わたしは 社長に プレゼントを いただきました。",
        whyId: "いただきました subjeknya adalah SAYA (penerima). Jika subjeknya 社長 (pemberi), wajib pakai くださいました!",
      },
      {
        wrong: "先生に 教えて くださって ありがとうございます。",
        right: "先生が 教えて くださって ありがとうございます。",
        whyId: "Pada Vてくださいます, pemberi bantuan (先生) adalah subjek sehingga memakai partikel が/は.",
      },
    ],
    renshuuDrills: [
      { promptId: "Saya mendapat oleh-oleh dari Pak Direktur.", answerJa: "わたしは 社長に おみやげを いただきました。", answerReading: "わたしは しゃちょうに おみやげを いただきました。" },
      { promptId: "Guru berkenan mengajari saya cara menulis huruf Kanji.", answerJa: "先生が わたしに 漢字の 書き方を 教えて くださいました。", answerReading: "せんせいが わたしに かんじの かきかたを おしえて くださいました。" },
      { promptId: "Saya memberi makan kucing setiap pagi.", answerJa: "毎朝 猫に えさを やります。", answerReading: "まいあさ ねこに えさを やります。" },
    ],
    extraQuiz: [
      {
        id: "b41-q4",
        prompt: "Lengkapi: 部長、この 書類を チェックして ( ___ )。",
        options: ["いただけませんか", "くださいませんかか", "やりませんか", "あげませんか"],
        answerIndex: 0,
        explanationId: "Vていただけませんか = bentuk permintaan sangat sopan kepada atasan.",
      },
      {
        id: "b41-q5",
        prompt: "Arti dari 「お見舞い」 (Omimai) adalah...",
        options: ["Hadiah ulang tahun", "Menjenguk / bingkisan untuk orang sakit", "Uang tahun baru", "Pesta perpisahan"],
        answerIndex: 1,
        explanationId: "お見舞い adalah budaya menjenguk atau mengirim bingkisan bagi orang yang sakit/tertimpa musibah.",
      },
    ],
  },
  42: {
    extraVocab: [
      { ja: "目覚まし時計 / やかん", reading: "めざましどけい / やかん", romaji: "mezamashidokei / yakan", id: "jam beker / teko perebus air", category: "Rumah Tangga" },
      { ja: "ふろしき / そろばん", reading: "ふろしき / そろばん", romaji: "furoshiki / soroban", id: "kain pembungkus Jepang / sempoa", category: "Budaya" },
      { ja: "体温計 / 材料 / 石", reading: "たいおんけい / ざいりょう / いし", romaji: "taionkei / zairyou / ishi", id: "termometer / bahan / batu", category: "Benda" },
      { ja: "ボーナス / ローン / 給料", reading: "ボーナス / ローン / きゅうりょう", romaji: "boonasu / roon / kyuuryou", id: "bonus / cicilan pinjaman / gaji", category: "Keuangan" },
      { ja: "平和 / 文化 / 法律", reading: "へいわ / ぶんか / ほうりつ", romaji: "heiwa / bunka / houritsu", id: "perdamaian / budaya / hukum", category: "Sosial" },
      { ja: "引っ越し / 進学", reading: "ひっこし / しんがく", romaji: "hikkoshi / shingaku", id: "pindahan / lanjut pendidikan", category: "Kehidupan" },
      { ja: "役に立ちます", reading: "やくにたちます", romaji: "yaku ni tachimasu", id: "bermanfaat / berguna", category: "Ungkapan" },
    ],
    commonMistakes: [
      {
        wrong: "健康 ために、毎日 歩きます。",
        right: "健康の ために、毎日 歩きます。",
        whyId: "Kata Benda sebelum ために WAJIB memakai partikel の (健康のために / 家族のために).",
      },
      {
        wrong: "この バッグは 旅行する ために 便利です。",
        right: "この バッグは 旅行する のに 便利です。",
        whyId: "Sebelum 便利です・いいです・使います・かかります untuk menjelaskan kegunaan/evaluasi, pakai のに!",
      },
    ],
    renshuuDrills: [
      { promptId: "Demi kesehatan, saya berlari 30 menit setiap pagi.", answerJa: "健康の ために、毎朝 30分 走って います。", answerReading: "けんこうの ために、まいあさ さんじゅっぷん はしって います。" },
      { promptId: "Teko ini digunakan untuk mendidihkan air.", answerJa: "この やかんは お湯を 沸かす のに 使います。", answerReading: "この やかんは おゆを わかす のに つかいます。" },
      { promptId: "Untuk pindah rumah dibutuhkan biaya sekitar 200.000 yen.", answerJa: "引っ越しする のに 20万円ぐらい かかります。", answerReading: "ひっこしする のに にじゅうまんえんぐらい かかります。" },
    ],
    extraQuiz: [
      {
        id: "b42-q4",
        prompt: "Lengkapi: 日本へ 留学する ( ___ )、一生懸命 貯金して います。",
        options: ["ために", "のに", "ように", "ので"],
        answerIndex: 0,
        explanationId: "留学する adalah kata kerja kehendak/tujuan jelas → 留学するために.",
      },
      {
        id: "b42-q5",
        prompt: "Lengkapi: ここから 空港まで 行く ( ___ ) 1時間 かかります。",
        options: ["ために", "のに", "ように", "から"],
        answerIndex: 1,
        explanationId: "Menyatakan durasi/biaya yang dibutuhkan untuk V (〜かかります) selalu memakai のに.",
      },
    ],
  },
  43: {
    extraVocab: [
      { ja: "なくなります（ガソリンが）", reading: "なくなります", romaji: "nakunarimasu", id: "habis (bensin/stok)", category: "Intransitif" },
      { ja: "生まれます", reading: "うまれます", romaji: "umaremasu", id: "lahir", category: "Kata Kerja" },
      { ja: "変[な] / 幸せ[な]", reading: "へん[な] / しあわせ[な]", romaji: "hen / shiawase [na]", id: "aneh / bahagia", category: "KS-な" },
      { ja: "うまい / まずい", reading: "うまい / まずい", romaji: "umai / mazui", id: "enak-mahir / tidak enak", category: "KS-い" },
      { ja: "つまらない", reading: "つまらない", romaji: "tsumaranai", id: "membosankan", category: "KS-い" },
      { ja: "ガソリン / 火 / 暖房 / 冷房", reading: "ガソリン / ひ / だんぼう / れいぼう", romaji: "gasorin / hi / danbou / reibou", id: "bensin / api / pemanas / pendingin", category: "Kehidupan" },
      { ja: "センス / バラ / ドライブ", reading: "センス / バラ / ドライブ", romaji: "sensu / bara / doraibu", id: "selera gaya / bunga mawar / jalan-jalan naik mobil", category: "Kata Benda" },
    ],
    commonMistakes: [
      {
        wrong: "この ケーキは おいしいそうです。(melihat tampilannya)",
        right: "この ケーキは おいしそうです。",
        whyId: "Untuk kesan visual ('kelihatannya enak'), HAPUS huruf い dari KS-い → おいしそうです!",
      },
      {
        wrong: "ボタンが 取れそうじゃありません。(negatif 'tampaknya tidak')",
        right: "ボタンが 取れそうに ありません。",
        whyId: "Bentuk negatif 'tampaknya tidak akan V' adalah Vます形 + そうにありません (atau そうもありません).",
      },
    ],
    renshuuDrills: [
      { promptId: "Kancingnya kelihatannya hampir lepas!", answerJa: "ボタンが 取れそうですよ！", answerReading: "ボタンが とれそうですよ！" },
      { promptId: "Dia kelihatannya sangat bahagia.", answerJa: "彼女は とても 幸せそうです。", answerReading: "かのじょは とても しあわせそうです。" },
      { promptId: "Saya pergi fotokopi dokumen sebentar ya.", answerJa: "ちょっと 資料を コピーして 来ます。", answerReading: "ちょっと しりょうを コピーして きます。" },
    ],
    extraQuiz: [
      {
        id: "b43-q4",
        prompt: "Ubah 「元気が ないです」 menjadi 'kelihatannya tidak bersemangat':",
        options: ["元気が ないそうです", "元気が なさそうです", "元気が なくそうです", "元気が なそうです"],
        answerIndex: 1,
        explanationId: "Pengecualian wajib: ない berubah menjadi なさそうです.",
      },
      {
        id: "b43-q5",
        prompt: "「この 料理は 辛そうです」 berarti...",
        options: ["Katanya masakan ini pedas", "Masakan ini kelihatannya pedas (dari tampilannya)", "Masakan ini terlalu pedas", "Masakan ini pasti pedas"],
        answerIndex: 1,
        explanationId: "KS-い (hapus い) + そうです = kesan visual 'kelihatannya ~'.",
      },
    ],
  },
  44: {
    extraVocab: [
      { ja: "眠ります / 噛みます", reading: "ねむります / かみます", romaji: "nemurimasu / kamimasu", id: "tidur lelap / menggigit-mengunyah", category: "Kata Kerja" },
      { ja: "安全[な] / ていねい[な]", reading: "あんぜん[な] / ていねい[な]", romaji: "anzen / teinei [na]", id: "aman / sopan-rapi", category: "KS-な" },
      { ja: "細かい / 濃い / 薄い", reading: "こまかい / こい / うすい", romaji: "komakai / koi / usui", id: "detail-kecil / kental-asin / tipis-hambar", category: "KS-い" },
      { ja: "空気 / 涙 / 和食 / 洋食", reading: "くうき / なみだ / わしょく / ようしょく", romaji: "kuuki / namida / washoku / youshoku", id: "udara / air mata / makanan Jepang / Barat", category: "Kata Benda" },
      { ja: "おかず / 量 / 倍 / 半分", reading: "おかず / りょう / ばい / はんぶん", romaji: "okazu / ryou / bai / hanbun", id: "lauk pauk / porsi / 2× lipat / setengah", category: "Makanan" },
      { ja: "シングル / ツイン", reading: "シングル / ツイン", romaji: "shinguru / tsuin", id: "kamar single / kamar twin", category: "Hotel" },
      { ja: "どう なさいますか", reading: "どう なさいますか", romaji: "dou nasaimasu ka", id: "bagaimana keinginan Anda? (salon/toko)", category: "Layanan" },
    ],
    commonMistakes: [
      {
        wrong: "この 漢字は 覚えにくいすぎます。",
        right: "この 漢字は とても 覚えにくいです。",
        whyId: "Jangan menumpuk にくい + すぎます secara berlebihan; cukup gunakan とても + 覚えにくいです.",
      },
      {
        wrong: "音を 小さい して ください。",
        right: "音を 小さく して ください。",
        whyId: "KS-い sebelum します wajib berubah ke bentuk keterangan く (小さくします / 大きくします).",
      },
    ],
    renshuuDrills: [
      { promptId: "Karena kemarin kerja terlalu keras, hari ini badan saya lelah.", answerJa: "きのう 働きすぎましたから、きょうは 疲れました。", answerReading: "きのう はたらきすぎましたから、きょうは つかれました。" },
      { promptId: "Kamus ini hurufnya besar dan mudah dilihat.", answerJa: "この 辞書は 字が 大きくて、見やすいです。", answerReading: "この じしょは じが おおきくて、みやすいです。" },
      { promptId: "Tolong potong rambut saya sedikit lebih pendek.", answerJa: "髪を もう少し 短く して ください。", answerReading: "かみを もうすこし みじかく して ください。" },
    ],
    extraQuiz: [
      {
        id: "b44-q4",
        prompt: "Ubah 「食べます」 menjadi 'sulit dimakan':",
        options: ["食べにくいです", "食べるにくいです", "食べてにくいです", "食べすぎます"],
        answerIndex: 0,
        explanationId: "Akar Vます (食べ) + にくいです = 食べにくいです.",
      },
      {
        id: "b44-q5",
        prompt: "Saat memesan kamar hotel tipe single, kita berkata...",
        options: ["シングルに なります。", "シングルに します。", "シングルすぎます。", "シングルやすいです。"],
        answerIndex: 1,
        explanationId: "N に します digunakan untuk menyatakan pilihan atau pesanan.",
      },
    ],
  },
  45: {
    extraVocab: [
      { ja: "間に合います / 遅れます", reading: "まにあいます / おくれます", romaji: "maniaimasu / okuremasu", id: "tepat waktu / terlambat", category: "Waktu" },
      { ja: "信じます / 用意します", reading: "しんじます / よういします", romaji: "shinjimasu / youi shimasu", id: "percaya / mempersiapkan", category: "Kata Kerja" },
      { ja: "楽しみ[な]", reading: "たのしみ[な]", romaji: "tanoshimi [na]", id: "menantikan / menyenangkan", category: "Perasaan" },
      { ja: "救急車 / 消防車 / 警察", reading: "きゅうきゅうしゃ / しょうぼうしゃ / けいさつ", romaji: "kyuukyuusha / shoubousha / keisatsu", id: "ambulans / pemadam kebakaran / polisi", category: "Darurat" },
      { ja: "110番 / 119番", reading: "ひゃくとおばん / ひゃくじゅうきゅうばん", romaji: "hyakutouban / hyakujuukyuuban", id: "nomor polisi (110) / ambulans-damkar (119)", category: "Darurat" },
      { ja: "悩み / 目覚まし", reading: "なやみ / めざまし", romaji: "nayami / mezamashi", id: "kekhawatiran / alarm", category: "Kata Benda" },
      { ja: "せっかく", reading: "せっかく", romaji: "sekkaku", id: "padahal sudah susah payah ~", category: "Keterangan" },
    ],
    commonMistakes: [
      {
        wrong: "雨が 降る のに、出かけましょう。",
        right: "雨が 降って いても、出かけましょう。",
        whyId: "のに menyatakan fakta nyata yang sudah terjadi/mengecewakan, TIDAK bisa dipakai untuk ajakan/kehendak masa depan (pakai ても!).",
      },
      {
        wrong: "パスポートを なくした ばあいに、大使館へ 連絡します。",
        right: "パスポートを なくした ばあいは、大使館へ 連絡して ください。",
        whyId: "ばあいは (dengan は) adalah bentuk standar untuk aturan & panduan situasi darurat.",
      },
    ],
    renshuuDrills: [
      { promptId: "Apabila akan terlambat masuk kerja, tolong hubungi kantor sebelumnya.", answerJa: "会社に 遅れる ばあいは、まえに 連絡して ください。", answerReading: "かいしゃに おくれる ばあいは、まえに れんらくして ください。" },
      { promptId: "Padahal sudah susah payah membuat kue, tidak ada yang memakannya.", answerJa: "せっかく ケーキを 作った のに、だれも 食べませんでした。", answerReading: "せっかく ケーキを つくった のに、だれも たべませんでした。" },
      { promptId: "Padahal sudah minum obat, demamnya belum turun juga.", answerJa: "薬を 飲んだ のに、まだ 熱が 下がりません。", answerReading: "くすりを のんだ のに、まだ ねつが さがりません。" },
    ],
    extraQuiz: [
      {
        id: "b45-q4",
        prompt: "Nomor telepon darurat untuk memanggil AMBULANS atau PEMADAM KEBAKARAN di Jepang adalah...",
        options: ["110", "119", "911", "112"],
        answerIndex: 1,
        explanationId: "Di Jepang: 110 = Polisi, 119 = Ambulans & Pemadam Kebakaran.",
      },
      {
        id: "b45-q5",
        prompt: "Lengkapi: 安い ( ___ )、この 店は あまり 人が いません。",
        options: ["のに", "ばあいは", "ために", "ように"],
        answerIndex: 0,
        explanationId: "Kontras mengejutkan ('padahal murah, tetapi sepi') memakai のに.",
      },
    ],
  },
  46: {
    extraVocab: [
      { ja: "届きます / 焼けます", reading: "とどきます / やけます", romaji: "todokimasu / yakemasu", id: "sampai / terpanggang matang", category: "Intransitif" },
      { ja: "向かいます / ついています", reading: "むかいます / ついています", romaji: "mukaimasu / tsuite imasu", id: "menuju ke / sedang beruntung", category: "Kata Kerja" },
      { ja: "留守 / 宅配便 / ガスレンジ", reading: "るす / たくはいびん / ガスレンジ", romaji: "rusu / takuhaibin / gasurenji", id: "tidak di rumah / kurir paket / kompor gas", category: "Kehidupan" },
      { ja: "ころ / ごろ", reading: "ころ / ごろ", romaji: "koro / goro", id: "sekitar masa / sekitar jam", category: "Waktu" },
      { ja: "ちょうど / たった今", reading: "ちょうど / たったいま", romaji: "choudo / tatta ima", id: "tepat sekali / baru saja detik ini", category: "Waktu" },
      { ja: "今度 / ずいぶん", reading: "こんど / ずいぶん", romaji: "kondo / zuibun", id: "kali berikutnya / sangat-cukup", category: "Keterangan" },
      { ja: "直接 / いつでも", reading: "ちょくせつ / いつでも", romaji: "chokusetsu / itsudemo", id: "secara langsung / kapan saja", category: "Keterangan" },
    ],
    commonMistakes: [
      {
        wrong: "3か月まえに 結婚した ところです。",
        right: "3か月まえに 結婚した ばかりです。",
        whyId: "ところです hanya untuk hitungan detik/menit ('baru saja detik ini'); jika sudah berbulan-bulan tapi terasa baru, pakai ばかりです!",
      },
      {
        wrong: "あしたは 休みだ はずです。",
        right: "あしたは 休みの はずです。",
        whyId: "Kata Benda sebelum はずです wajib memakai の (休みのはず), sedangkan KS-な memakai な (簡単なはず).",
      },
    ],
    renshuuDrills: [
      { promptId: "Sekarang tepat sedang memeriksa dokumen.", answerJa: "今、資料を 調べて いる ところです。", answerReading: "いま、しりょうを しらべて いる ところです。" },
      { promptId: "Saya baru saja lulus universitas tahun ini.", answerJa: "今年 大学を 卒業した ばかりです。", answerReading: "ことし だいがくを そつぎょうした ばかりです。" },
      { promptId: "Karena sudah berlatih keras, seharusnya dia bisa lulus.", answerJa: "一生懸命 練習しましたから、合格できる はずです。", answerReading: "いっしょうけんめい れんしゅうしましたから、ごうかくできる はずです。" },
    ],
    extraQuiz: [
      {
        id: "b46-q4",
        prompt: "Lengkapi: ミラーさんは まだ 寝て いる ( ___ ) ですよ。部屋が 暗いですから。",
        options: ["はず", "ところ", "ばかり", "ために"],
        answerIndex: 0,
        explanationId: "Dugaan logis kuat berdasarkan bukti (kamar gelap) memakai はずです.",
      },
      {
        id: "b46-q5",
        prompt: "Arti dari 「ちょうど 今 帰って 来た ところです」:",
        options: ["Baru akan pulang", "Tepat baru saja pulang detik ini", "Sudah pulang 3 hari lalu", "Tidak jadi pulang"],
        answerIndex: 1,
        explanationId: "ちょうど今 + Vた + ところです = tepat baru saja selesai detik ini.",
      },
    ],
  },
  47: {
    extraVocab: [
      { ja: "吹きます / 燃えます", reading: "ふきます / もえます", romaji: "fukimasu / moemasu", id: "bertiup / terbakar menyala", category: "Alam" },
      { ja: "亡くなります / 助かります", reading: "なくなります / たすかります", romaji: "nakunarimasu / tasukarimasu", id: "wafat / tertolong-terbantu", category: "Kata Kerja" },
      { ja: "ひどい / 怖い", reading: "ひどい / こわい", romaji: "hidoi / kowai", id: "parah-kejam / menakutkan", category: "KS-い" },
      { ja: "実験 / データ / 人口", reading: "じっけん / データ / じんこう", romaji: "jikken / deeta / jinkou", id: "eksperimen / data / jumlah penduduk", category: "Berita" },
      { ja: "恋 / 恋人 / 婚約します", reading: "こい / こいびと / こんやくします", romaji: "koi / koibito / kon'yaku shimasu", id: "cinta / pacar / bertunangan", category: "Hubungan" },
      { ja: "女性 / 男性 / 相手", reading: "じょせい / だんせい / あいて", romaji: "josei / dansei / aite", id: "wanita / pria / pasangan-lawan bicara", category: "Orang" },
      { ja: "知り合います", reading: "しりあいます", romaji: "shiriaimasu", id: "saling berkenalan", category: "Sosial" },
    ],
    commonMistakes: [
      {
        wrong: "新聞に よると、あした 雪が 降りそうです。",
        right: "新聞に よると、あした 雪が 降るそうです。",
        whyId: "Kabar dari berita/orang lain (伝聞) WAJIB pakai Bentuk Biasa penuh (降るそうです), BUKAN akar Vます (降りそうです = melihat langit gelap)!",
      },
      {
        wrong: "彼は 医者だようです。",
        right: "彼は 医者のようです。",
        whyId: "Kata Benda sebelum ようです memakai の (医者のようです), KS-な memakai な (暇なようです).",
      },
    ],
    renshuuDrills: [
      { promptId: "Menurut berita, katanya minggu depan harga bensin akan naik.", answerJa: "ニュースに よると、来週 ガソリン代が 上がる そうです。", answerReading: "ニュースに よると、らいしゅう ガソリンだいが あがる そうです。" },
      { promptId: "Di luar terdengar suara ribut. Sepertinya terjadi kecelakaan.", answerJa: "外で 騒がしい 音が します。事故が あった ようです。", answerReading: "そとで さわがしい おとが します。じこが あった ようです。" },
      { promptId: "Kudengar Pak Yamada akan pindah kerja ke Osaka bulan depan.", answerJa: "山田さんは 来月 大阪へ 転勤する そうです。", answerReading: "やまださんは らいげつ おおさかへ てんきんする そうです。" },
    ],
    extraQuiz: [
      {
        id: "b47-q4",
        prompt: "Perbedaan 「雨が 降りそうです」 vs 「雨が 降るそうです」:",
        options: ["降りそう = melihat awan gelap (tampak mau hujan); 降るそう = dengar dari berita (katanya mau hujan)", "Sama saja artinya", "降るそう = sudah hujan", "降りそう = dengar dari radio"],
        answerIndex: 0,
        explanationId: "Akar Vます + そう (Bab 43 = visual) vs Bentuk Biasa + そう (Bab 47 = kabar/berita).",
      },
      {
        id: "b47-q5",
        prompt: "Lengkapi: あの 人は 熱が ある ( ___ ) です。顔が 赤いですから。",
        options: ["よう", "そう", "はず", "ところ"],
        answerIndex: 0,
        explanationId: "Dugaan pribadi berdasarkan pengamatan visual/bukti (wajah merah) memakai ようです.",
      },
    ],
  },
  48: {
    extraVocab: [
      { ja: "世話を します", reading: "せわを します", romaji: "sewa o shimasu", id: "merawat / mengurus", category: "Kata Kerja" },
      { ja: "楽しみます", reading: "たのしみます", romaji: "tanoshimimasu", id: "menikmati", category: "Kata Kerja" },
      { ja: "厳しい / 優しい", reading: "きびしい / やさしい", romaji: "kibishii / yasashii", id: "tegas-ketat / lembut-baik hati", category: "KS-い" },
      { ja: "スケジュール / 生徒 / 社員", reading: "スケジュール / せいと / しゃいん", romaji: "sukejuuru / seito / shain", id: "jadwal / murid / karyawan", category: "Orang" },
      { ja: "無理な / 勝手な", reading: "むりな / かってな", romaji: "murina / kattena", id: "memaksakan / seenaknya sendiri", category: "KS-な" },
      { ja: "それでは", reading: "それでは", romaji: "soredewa", id: "kalau begitu (formal)", category: "Ungkapan" },
      { ja: "お先に 失礼します", reading: "おさきに しつれいします", romaji: "osaki ni shitsurei shimasu", id: "permisi saya pulang duluan", category: "Etika Kerja" },
    ],
    commonMistakes: [
      {
        wrong: "先生は 生徒を 作文を 書かせました。",
        right: "先生は 生徒に 作文を 書かせました。",
        whyId: "Partikel を tidak boleh muncul 2 kali dalam satu klausa! Karena sudah ada 作文を, orangnya (生徒) pakai に.",
      },
      {
        wrong: "すみません、きょう 早退して いただけませんか。(kurang pas)",
        right: "すみません、きょう 早退させて いただけませんか。",
        whyId: "Saat meminta izin untuk tindakan DIRI SENDIRI (pulang cepat/cuti), pakai bentuk Kausatif させていただけませんか!",
      },
    ],
    renshuuDrills: [
      { promptId: "Karena badan kurang sehat, bolehkah saya izin pulang lebih awal hari ini?", answerJa: "体調が 悪いので、きょうは 早く 帰らせて いただけませんか。", answerReading: "たいちょうが わるいので、きょうは はやく かえらせて いただけませんか。" },
      { promptId: "Orang tua saya mengizinkan saya belajar ke Jepang.", answerJa: "両親は わたしを 日本へ 留学させて くれました。", answerReading: "りょうしんは わたしを にほんへ りゅうがくさせて くれました。" },
      { promptId: "Tolong beri saya waktu berpikir sebentar (izinkan saya berpikir).", answerJa: "少し 考えさせて いただけませんか。", answerReading: "すこし かんがえさせて いただけませんか。" },
    ],
    extraQuiz: [
      {
        id: "b48-q4",
        prompt: "Bentuk Kausatif dari 「食べます」 (Gol. II: menyuruh/mengizinkan makan) adalah...",
        options: ["食べせます", "食べさせます", "食べられます", "食べれます"],
        answerIndex: 1,
        explanationId: "Gol. II membentuk Kausatif dengan mengganti ます menjadi させます (食べさせます).",
      },
      {
        id: "b48-q5",
        prompt: "Bentuk Kausatif dari 「来ます」 (Gol. III: menyuruh datang) dibaca...",
        options: ["きさせます", "こさせます", "くさせます", "かさせます"],
        answerIndex: 1,
        explanationId: "来ます (Gol. III) Kausatifnya adalah 来させます (dibaca こさせます).",
      },
    ],
  },
  49: {
    extraVocab: [
      { ja: "お休みに なります", reading: "おやすみに なります", romaji: "oyasumi ni narimasu", id: "tidur / beristirahat (Sonkeigo)", category: "Sonkeigo" },
      { ja: "おかけに なります", reading: "おかけに なります", romaji: "okake ni narimasu", id: "duduk (Sonkeigo)", category: "Sonkeigo" },
      { ja: "ご出席 / ご利用", reading: "ごしゅっせき / ごりよう", romaji: "goshusseki / goriyou", id: "kehadiran / penggunaan (sopan)", category: "Keigo" },
      { ja: "どちら様", reading: "どちらさま", romaji: "dochirasama", id: "siapa nama Anda? (sangat sopan)", category: "Bisnis" },
      { ja: "少々 お待ち ください", reading: "しょうしょう おまち ください", romaji: "shoushou omachi kudasai", id: "mohon tunggu sebentar", category: "Layanan" },
      { ja: "〜様 / 皆様", reading: "〜さま / みなさま", romaji: "~sama / minasama", id: "Yth. Bapak/Ibu ~ / hadirin sekalian", category: "Sapaan" },
      { ja: "失礼いたします", reading: "しつれいいたします", romaji: "shitsurei itashimasu", id: "permisi (sangat sopan)", category: "Bisnis" },
    ],
    commonMistakes: [
      {
        wrong: "わたしは 今 コーヒーを 召し上がって います。",
        right: "わたしは 今 コーヒーを いただいて います。（atau 飲んで います）",
        whyId: "召し上がります adalah Sonkeigo (hanya untuk atasan/tamu), DILARANG dipakai untuk diri sendiri!",
      },
      {
        wrong: "社長は もう お帰り しました。",
        right: "社長は もう お帰りに なりました。",
        whyId: "お〜します adalah Kenjougo (untuk diri sendiri), sedangkan untuk atasan wajib pakai お〜になります!",
      },
    ],
    renshuuDrills: [
      { promptId: "Apakah Pak Direktur sudah membaca laporan ini?", answerJa: "社長は もう この レポートを お読みに なりましたか。", answerReading: "しゃちょうは もう この レポートを およみに なりましたか。" },
      { promptId: "Silakan tunggu sebentar di ruang tunggu.", answerJa: "ロビーで 少々 お待ち ください。", answerReading: "ロビーで しょうしょう おまち ください。" },
      { promptId: "Apakah Anda mengenal Pak Tanaka (Sonkeigo)?", answerJa: "田中様を ご存じですか。", answerReading: "たなかさまを ごぞんじですか。" },
    ],
    extraQuiz: [
      {
        id: "b49-q4",
        prompt: "Sonkeigo khusus dari 「見ます」 (melihat) adalah...",
        options: ["拝見します", "ご覧に なります", "おっしゃいます", "参ります"],
        answerIndex: 1,
        explanationId: "ご覧になります = melihat (Sonkeigo), sedangkan 拝見します = melihat (Kenjougo).",
      },
      {
        id: "b49-q5",
        prompt: "Sonkeigo khusus dari 「言います」 (berkata) adalah...",
        options: ["申します", "おっしゃいます", "召し上がります", "なさいます"],
        answerIndex: 1,
        explanationId: "おっしゃいます = berkata (Sonkeigo untuk atasan/guru/tamu).",
      },
    ],
  },
  50: {
    extraVocab: [
      { ja: "差し上げます", reading: "さしあげます", romaji: "sashiagemasu", id: "memberi (Kenjougo dari あげます)", category: "Kenjougo Khusus" },
      { ja: "存じ上げて おります", reading: "ぞんじあげて おります", romaji: "zonjiagete orimasu", id: "mengenal beliau (Kenjougo)", category: "Kenjougo Khusus" },
      { ja: "お目に かかります", reading: "おめに かかります", romaji: "ome ni kakarimasu", id: "bertemu (Kenjougo dari 会います)", category: "Kenjougo Khusus" },
      { ja: "御社 / 弊社", reading: "おんしゃ / へいしゃ", romaji: "onsha / heisha", id: "perusahaan Anda / perusahaan kami", category: "Wawancara" },
      { ja: "本日 / ただいま", reading: "ほんじつ / ただいま", romaji: "honjitsu / tadaima", id: "hari ini (formal) / saat ini juga", category: "Bisnis" },
      { ja: "恐れ入りますが", reading: "おそれいりますが", romaji: "osoreirimasu ga", id: "mohon maaf merepotkan, ...", category: "Bisnis" },
      { ja: "よろしく お願いいたします", reading: "よろしく おねがいいたします", romaji: "yoroshiku onegai itashimasu", id: "mohon kerja samanya (super sopan)", category: "Bisnis" },
    ],
    commonMistakes: [
      {
        wrong: "わたしは アンドリと おっしゃいます。",
        right: "わたしは アンドリと 申します。",
        whyId: "おっしゃいます adalah Sonkeigo (orang lain berkata). Untuk memperkenalkan nama diri sendiri wajib 「〜と 申します」!",
      },
      {
        wrong: "あした 10時に 会社へ いらっしゃいます。(maksudnya saya akan datang)",
        right: "あした 10時に 御社へ 参ります。（atau 伺います）",
        whyId: "Untuk tindakan diri sendiri pergi/berkunjung ke perusahaan lain, pakai Kenjougo 参ります atau 伺います!",
      },
    ],
    renshuuDrills: [
      { promptId: "Saya akan segera mengirim dokumennya lewat email (Kenjougo).", answerJa: "すぐ メールで 資料を お送りします。", answerReading: "すぐ メールで しりょうを おおくりします。" },
      { promptId: "Saya senang bisa bertemu dengan Anda hari ini (Kenjougo).", answerJa: "本日は お目に かかれて うれしいです。", answerReading: "ほんじつは おめに かかれて うれしいです。" },
      { promptId: "Izinkan saya memandu Anda ke ruang rapat (Kenjougo).", answerJa: "会議室へ ご案内いたします。", answerReading: "かいぎしつへ ごあんないいたします。" },
    ],
    extraQuiz: [
      {
        id: "b50-q4",
        prompt: "Kenjougo khusus dari 「会います」 (bertemu dengan klien/atasan) adalah...",
        options: ["お目に かかります", "ご覧に なります", "いらっしゃいます", "召し上がります"],
        answerIndex: 0,
        explanationId: "お目にかかります adalah bentuk merendah khusus untuk 'bertemu'.",
      },
      {
        id: "b50-q5",
        prompt: "Saat wawancara, cara menyebut 'perusahaan Anda' secara lisan yang benar adalah...",
        options: ["弊社 (へいしゃ)", "御社 (おんしゃ)", "会社さん", "あなたの会社"],
        answerIndex: 1,
        explanationId: "御社 (onsha) dipakai saat berbicara lisan untuk menyebut perusahaan lawan bicara; 弊社 (heisha) untuk perusahaan sendiri.",
      },
    ],
  },
};
