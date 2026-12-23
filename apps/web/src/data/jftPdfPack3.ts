import type { JftQuestion } from "@/data/jftBasicData";

export const JFT_PDF_PACK3: JftQuestion[] = [
  // === NO. 1–10: MOJI-GOI BERGAMBAR (10 SOAL) ===
  {
    id: "jft-pdf3-01",
    section: "moji_goi",
    situation: "Paket 3 · No. 1 · Kosakata Bergambar",
    visualEmoji: "🌷 ➡️ 🌸",
    visualCaptionId: "Gambar: Kuncup bunga di pot yang kemudian mekar penuh.",
    promptId: "Pilih kata kerja bahasa Jepang yang tepat untuk gambar di atas:",
    options: ["はきます", "さきます", "ききます"],
    correctAnswer: "さきます",
    explanationId:
      "咲きます (さきます) berarti 'mekar' (untuk bunga). はきます = memakai (celana/sepatu), ききます = mendengar/bertanya.",
    distractorNote: "Perhatikan perbedaan bunyi awal: さきます (mekar) vs はきます (memakai di kaki) vs ききます (mendengar).",
  },
  {
    id: "jft-pdf3-02",
    section: "moji_goi",
    situation: "Paket 3 · No. 2 · Kosakata Bergambar",
    visualEmoji: "😣💧",
    visualCaptionId: "Gambar: Seorang pria berkeringat dingin dengan ekspresi bingung / kesulitan.",
    promptId: "Pilih kata kerja bahasa Jepang yang menggambarkan kondisi pada gambar:",
    options: ["こまります", "まもります", "まとめます"],
    correctAnswer: "こまります",
    explanationId:
      "困ります (こまります) berarti 'bingung / kesulitan / repot'. まもります = mematuhi/melindungi, まとめます = merangkum.",
    distractorNote: "Pola umum JFT-Basic: 困っています (sedang kesulitan).",
  },
  {
    id: "jft-pdf3-03",
    section: "moji_goi",
    situation: "Paket 3 · No. 3 · Kosakata Bergambar",
    visualEmoji: "👧🍾🗑️",
    visualCaptionId: "Gambar: Seorang anak membungkuk memungut botol sampah dari tanah ke kantong plastik.",
    promptId: "Pilih kata kerja yang tepat untuk aktivitas pada gambar:",
    options: ["とります", "まけます", "ひろいます"],
    correctAnswer: "ひろいます",
    explanationId:
      "拾います (ひろいます) berarti 'memungut' (benda jatuh/sampah). とります = mengambil/memotret, まけます = kalah.",
    distractorNote: "ゴミを拾う (memungut sampah) dan 財布を拾う (menemukan/memungut dompet) sangat sering muncul di JFT.",
  },
  {
    id: "jft-pdf3-04",
    section: "moji_goi",
    situation: "Paket 3 · No. 4 · Kosakata Bergambar",
    visualEmoji: "🏡🌾⛰️",
    visualCaptionId: "Gambar: Pemandangan desa tradisional dengan rumah beratap jerami, sawah, dan bukit.",
    promptId: "Pilih kata benda yang paling tepat untuk tempat pada gambar:",
    options: ["とかい", "まち", "むら"],
    correctAnswer: "むら",
    explanationId:
      "村 (むら) berarti 'desa'. とかい (都会) = kota besar/metropolitan, まち (町/街) = kota/kawasan pertokoan.",
    distractorNote: "Bedakan skala tempat: 都会 (kota besar) > 町 (kota kecil) > 村 (desa).",
  },
  {
    id: "jft-pdf3-05",
    section: "moji_goi",
    situation: "Paket 3 · No. 5 · Kosakata Bergambar",
    visualEmoji: "⚙️🏭",
    visualCaptionId: "Gambar: Sebuah mesin industri/pabrik berwarna hijau.",
    promptId: "Pilih kata benda yang tepat untuk benda pada gambar:",
    options: ["きかい", "かいき", "いきか"],
    correctAnswer: "きかい",
    explanationId:
      "機械 (きかい) berarti 'mesin'. Pilihan lain hanyalah acakan suku kata sebagai pengecoh.",
    distractorNote: "Jangan tertukar dengan 機会 (きかい = kesempatan) yang bunyinya sama namun kanjinya berbeda.",
  },
  {
    id: "jft-pdf3-06",
    section: "moji_goi",
    situation: "Paket 3 · No. 6 · Kosakata Bergambar",
    visualEmoji: "🪟🔴",
    visualCaptionId: "Gambar: Jendela rumah yang dipasangi tirai / gorden berwarna merah.",
    promptId: "Pilih penulisan katakana yang benar untuk benda pada gambar:",
    options: ["カーデン", "カテン", "カーテン"],
    correctAnswer: "カーテン",
    explanationId:
      "Gorden/tirai dalam bahasa Jepang ditulis カーテン (kaaten, dari 'curtain') dengan vokal panjang ー dan テ tanpa tenten.",
    distractorNote: "Hati-hati pengecoh tanda panjang (ー) dan tenten (デ vs テ).",
  },
  {
    id: "jft-pdf3-07",
    section: "moji_goi",
    situation: "Paket 3 · No. 7 · Kosakata Bergambar",
    visualEmoji: "🚏🚌🧍",
    visualCaptionId: "Gambar: Beberapa orang berdiri mengantre di papan rambu pemberhentian bus.",
    promptId: "Pilih kata yang tepat untuk tempat pada gambar:",
    options: ["バスでい", "パスてい", "バスてい"],
    correctAnswer: "バスてい",
    explanationId:
      "バス停 (バスてい) adalah singkatan dari バス停留所 (halte bus). Perhatikan バ (ba) bukan パ (pa), dan てい bukan でい.",
    distractorNote: "Pengecoh klasik: バ (tenten) vs パ (maru) dan て vs で.",
  },
  {
    id: "jft-pdf3-08",
    section: "moji_goi",
    situation: "Paket 3 · No. 8 · Kosakata Bergambar",
    visualEmoji: "🪢",
    visualCaptionId: "Gambar: Segulung tali tambang / tali ikat.",
    promptId: "Pilih kata benda yang tepat untuk benda pada gambar:",
    options: ["まめ", "ひも", "ひま"],
    correctAnswer: "ひも",
    explanationId:
      "紐 (ひも) berarti 'tali'. まめ (豆) = kacang, ひま (暇) = waktu luang.",
    distractorNote: "Bedakan ひも (tali) dengan ひま (waktu luang).",
  },
  {
    id: "jft-pdf3-09",
    section: "moji_goi",
    situation: "Paket 3 · No. 9 · Kosakata Bergambar",
    visualEmoji: "🥺💧",
    visualCaptionId: "Gambar: Seorang anak meneteskan air mata karena merasa sangat terharu/tersentuh.",
    promptId: "Pilih ungkapan yang paling tepat menggambarkan perasaan pada gambar:",
    options: ["おもしろかった", "たのしかった", "かんどうした"],
    correctAnswer: "かんどうした",
    explanationId:
      "感動した (かんどうした) berarti 'terharu / sangat tersentuh'. おもしろかった = menarik/lucu, たのしかった = menyenangkan.",
    distractorNote: "Ekspresi menangis haru (pipi merona & berkaca-kaca) merujuk pada 感動する (terharu).",
  },
  {
    id: "jft-pdf3-10",
    section: "moji_goi",
    situation: "Paket 3 · No. 10 · Kosakata Bergambar",
    visualEmoji: "🥾🟡",
    visualCaptionId: "Gambar: Sepasang sepatu bot hujan tinggi berwarna kuning.",
    promptId: "Pilih bacaan yang benar untuk sepatu bot pada gambar:",
    options: ["ながぐつ", "ながくつ", "たかくつ"],
    correctAnswer: "ながぐつ",
    explanationId:
      "長靴 dibaca ながぐつ (sepatu bot hujan/panjang). Terjadi perubahan bunyi (rendaku) dari くつ menjadi ぐつ.",
    distractorNote: "Ingat rendaku: なが + くつ → ながぐつ (bukan ながくつ).",
  },

  // === NO. 11–25: KANJI & BACAAN (15 SOAL) ===
  {
    id: "jft-pdf3-11",
    section: "moji_goi",
    situation: "Paket 3 · No. 11 · Bacaan Kanji",
    contextJa: "【今月】のとおかにえんそくにいきます。",
    promptId: "Pilih cara baca yang benar untuk kata【今月】:",
    options: ["こんげつ", "こんがつ", "ほんげつ", "ほんがつ"],
    correctAnswer: "こんげつ",
    explanationId:
      "今月 dibaca こんげつ (bulan ini). Kanji 月 saat digabung dengan 今/先/来 dibaca げつ (こんげつ, せんげつ, らいげつ).",
    distractorNote: "がつ hanya dipakai untuk nama bulan kalender (いちがつ, にがつ, dst.).",
  },
  {
    id: "jft-pdf3-12",
    section: "moji_goi",
    situation: "Paket 3 · No. 12 · Bacaan Kanji",
    contextJa: "北のまちに【電車】ででかけました。",
    promptId: "Pilih cara baca yang benar untuk kata【電車】:",
    options: ["てんしゃ", "てんじゃ", "でんしゃ", "でんじゃ"],
    correctAnswer: "でんしゃ",
    explanationId:
      "電車 dibaca でんしゃ (kereta listrik). 電 = でん (memakai tenten), 車 = しゃ (tanpa tenten).",
    distractorNote: "Jangan tertukar dengan 自転車 (じてんしゃ = sepeda).",
  },
  {
    id: "jft-pdf3-13",
    section: "moji_goi",
    situation: "Paket 3 · No. 13 · Penulisan Kanji",
    contextJa: "このかばんを【だいじ】につかっています。",
    promptId: "Pilih penulisan kanji yang benar untuk【だいじ】:",
    options: ["大字", "大事", "犬字", "犬事"],
    correctAnswer: "大事",
    explanationId:
      "大事 (だいじ) berarti 'berharga / penting'. 大事に使う berarti merawat/memakai dengan hati-hati.",
    distractorNote: "Hati-hati pengecoh bentuk mirip: 大 (besar) vs 犬 (anjing) dan 事 (hal) vs 字 (huruf).",
  },
  {
    id: "jft-pdf3-14",
    section: "moji_goi",
    situation: "Paket 3 · No. 14 · Penulisan Kanji",
    contextJa: "あの【えいがかん】はおとがいいです。",
    promptId: "Pilih penulisan kanji yang benar untuk【えいがかん】:",
    options: ["眩写館", "映写館", "映画館", "眩画館"],
    correctAnswer: "映画館",
    explanationId:
      "映画館 (えいがかん) berarti 'bioskop' (映画 = film + 館 = gedung).",
    distractorNote: "Perhatikan radikal kiri 映 adalah 日 (matahari), bukan 目 (眩).",
  },
  {
    id: "jft-pdf3-15",
    section: "moji_goi",
    situation: "Paket 3 · No. 15 · Bacaan Kanji",
    contextJa: "ちちはいましんぶんを【読んで】います。",
    promptId: "Pilih cara baca yang benar untuk【読んで】:",
    options: ["よんで", "のんで", "とんで", "しんで"],
    correctAnswer: "よんで",
    explanationId:
      "読んで dibaca よんで (bentuk -te dari 読む = membaca). のんで = 飲んで (minum), とんで = 飛んで (terbang), しんで = 死んで (mati).",
    distractorNote: "Kanji 読 memiliki radikal kiri 言 (kata/bicara) → berhubungan dengan membaca.",
  },
  {
    id: "jft-pdf3-16",
    section: "moji_goi",
    situation: "Paket 3 · No. 16 · Bacaan Kanji",
    contextJa: "父は目も【耳】もおおきい。",
    promptId: "Pilih cara baca yang benar untuk kanji【耳】:",
    options: ["くち", "あたま", "みみ", "からだ"],
    correctAnswer: "みみ",
    explanationId:
      "耳 dibaca みみ (telinga). くち = 口 (mulut), あたま = 頭 (kepala), からだ = 体 (tubuh).",
    distractorNote: "Pasangan populer: 目 (め = mata) dan 耳 (みみ = telinga).",
  },
  {
    id: "jft-pdf3-17",
    section: "moji_goi",
    situation: "Paket 3 · No. 17 · Penulisan Kanji",
    contextJa: "そのほんを【みせて】ください。",
    promptId: "Pilih penulisan kanji yang benar untuk【みせて】:",
    options: ["目せて", "覚せて", "聞せて", "見せて"],
    correctAnswer: "見せて",
    explanationId:
      "見せて (みせて) adalah bentuk -te dari 見せる (memperlihatkan/menunjukkan).",
    distractorNote: "Jangan tertukar dengan 目 (mata) atau 覚える (mengingat).",
  },
  {
    id: "jft-pdf3-18",
    section: "moji_goi",
    situation: "Paket 3 · No. 18 · Penulisan Kanji",
    contextJa: "わたしのこどもは【はな】がすきです。",
    promptId: "Pilih penulisan kanji yang benar untuk【はな】:",
    options: ["衣", "芘", "笩", "花"],
    correctAnswer: "花",
    explanationId:
      "花 (はな) berarti 'bunga', terdiri dari radikal rumput (艹) di atas 化.",
    distractorNote: "Pilihan lain adalah kanji pengecoh yang bentuknya menyerupai 花.",
  },
  {
    id: "jft-pdf3-19",
    section: "moji_goi",
    situation: "Paket 3 · No. 19 · Bacaan Kanji",
    contextJa: "らいねん【外国】へりゅうがくにいきます。",
    promptId: "Pilih cara baca yang benar untuk【外国】:",
    options: ["がいこく", "がいごく", "かいこく", "かいごく"],
    correctAnswer: "がいこく",
    explanationId:
      "外国 dibaca がいこく (luar negeri). 外 = がい (dengan tenten), 国 = こく (tanpa tenten).",
    distractorNote: "Hafalkan juga 外国人 (がいこくじん = orang asing).",
  },
  {
    id: "jft-pdf3-20",
    section: "moji_goi",
    situation: "Paket 3 · No. 20 · Bacaan Kanji",
    contextJa: "【妹】の代わりに手紙を書きました。",
    promptId: "Pilih cara baca yang benar untuk kanji【妹】:",
    options: ["いもと", "むすめ", "いもうと", "むすうめ"],
    correctAnswer: "いもうと",
    explanationId:
      "妹 dibaca いもうと (adik perempuan), dengan vokal panjang う setelah も.",
    distractorNote: "Perhatikan panjang-pendek vokal: いもうと (benar) vs いもと (salah). むすめ = 娘 (anak perempuan).",
  },
  {
    id: "jft-pdf3-21",
    section: "moji_goi",
    situation: "Paket 3 · No. 21 · Penulisan Kanji",
    contextJa: "知らない人がさいふを【ひろって】くれました。",
    promptId: "Pilih penulisan kanji yang benar untuk【ひろって】:",
    options: ["広って", "拾って", "配って", "飼って"],
    correctAnswer: "拾って",
    explanationId:
      "拾って (ひろって) berasal dari 拾う (memungut/menemukan barang jatuh). Radikal kiri 扌 (tangan) menandakan aksi tangan.",
    distractorNote: "広 = ひろい (luas), 配る = くばる (membagikan), 飼う = かう (memelihara hewan).",
  },
  {
    id: "jft-pdf3-22",
    section: "moji_goi",
    situation: "Paket 3 · No. 22 · Bacaan Kanji",
    contextJa: "外国にいくとき、りょこう【案内】や安全じょうほうをよくみてください。",
    promptId: "Pilih cara baca yang benar untuk【案内】:",
    options: ["えんない", "えんね", "あんない", "あんねい"],
    correctAnswer: "あんない",
    explanationId:
      "案内 dibaca あんない (panduan / informasi / mengantar). 旅行案内 = panduan wisata.",
    distractorNote: "Kata 案内所 (あんないじょ = pusat informasi) sering muncul di stasiun & bandara.",
  },
  {
    id: "jft-pdf3-23",
    section: "moji_goi",
    situation: "Paket 3 · No. 23 · Bacaan Kanji",
    contextJa: "家でゲームやパソコンの画面に【向かって】いるほうが楽だけど学校にはちゃんと通っている。",
    promptId: "Pilih cara baca yang benar untuk【向かって】:",
    options: ["たたかって", "いかって", "さかって", "むかって"],
    correctAnswer: "むかって",
    explanationId:
      "向かって dibaca むかって (dari 向かう = menghadap ke / menuju ke). 画面に向かっている = menghadap layar.",
    distractorNote: "Bedakan dengan たたかう (戦う = bertarung) dan 怒る (いかる/おこる = marah).",
  },
  {
    id: "jft-pdf3-24",
    section: "moji_goi",
    situation: "Paket 3 · No. 24 · Bacaan Kanji",
    contextJa: "きのう【暇】があって、家族といっしょに花見にいきました。",
    promptId: "Pilih cara baca yang benar untuk kanji【暇】:",
    options: ["ひま", "とき", "じかん", "ま"],
    correctAnswer: "ひま",
    explanationId:
      "暇 dibaca ひま (waktu luang / senggang). とき = 時, じかん = 時間, ま = 間.",
    distractorNote: "暇なとき (saat senggang) adalah frasa wajib level N4/A2.",
  },
  {
    id: "jft-pdf3-25",
    section: "moji_goi",
    situation: "Paket 3 · No. 25 · Penulisan Kanji",
    contextJa: "学校側が【しょうせつ】書いたくらいで、生徒を退学にするわけないじゃないの。",
    promptId: "Pilih penulisan kanji yang benar untuk【しょうせつ】:",
    options: ["小脱", "小鋭", "小説", "小兄"],
    correctAnswer: "小説",
    explanationId:
      "小説 (しょうせつ) berarti 'novel' (小 + 説 yang punya radikal 言 = cerita/perkataan).",
    distractorNote: "Jangan tertukar antara 説 (cerita/penjelasan), 脱 (melepas), dan 鋭 (tajam).",
  },

  // === NO. 26–40: TATA BAHASA & PEMAKAIAN KATA (15 SOAL) ===
  {
    id: "jft-pdf3-26",
    section: "kaiwa",
    situation: "Paket 3 · No. 26 · Perbandingan",
    contextJa: "昨日より（　　　　　）寒いですね。",
    promptId: "Pilih bagian yang paling tepat untuk melengkapi kalimat:",
    options: ["今日ほど", "今日のほうが", "今日とおなじくらい", "今日とちがって"],
    correctAnswer: "今日のほうが",
    explanationId:
      "Pola perbandingan 'B lebih ... daripada A' adalah AよりBのほうが〜. Jadi: 昨日より今日のほうが寒いですね (Hari ini lebih dingin daripada kemarin).",
    distractorNote: "ほど dipakai bersama bentuk negatif (〜ほど〜ない), bukan dengan より.",
  },
  {
    id: "jft-pdf3-27",
    section: "kaiwa",
    situation: "Paket 3 · No. 27 · Respons Tawaran",
    contextJa: "A：「まどを開けましょうか？」\nB：「はい、（　　　　）。」",
    promptId: "Pilih jawaban paling sopan untuk menerima tawaran di atas:",
    options: ["おねがいします", "どうぞ", "わかりました", "もちろん"],
    correctAnswer: "おねがいします",
    explanationId:
      "Saat seseorang menawarkan bantuan dengan 〜ましょうか (Bolehkah saya bukakan jendelanya?), jawaban sopan untuk menerima adalah はい、お願いします (Ya, tolong ya).",
    distractorNote: "どうぞ dipakai saat mempersilakan orang lain mengambil/melakukan sesuatu untuk dirinya sendiri.",
  },
  {
    id: "jft-pdf3-28",
    section: "kaiwa",
    situation: "Paket 3 · No. 28 · Menanyakan Pilihan",
    contextJa: "コーヒーと紅茶と、（　　　　　）ですか。",
    promptId: "Pilih frasa tanya yang tepat untuk memilih di antara 2 minuman:",
    options: ["なんのほう", "どれがいい", "どっちのほう", "どちらがいい"],
    correctAnswer: "どちらがいい",
    explanationId:
      "Untuk menanyakan pilihan antara 2 benda (kopi vs teh) secara sopan digunakan AとBと、どちらがいいですか (Mana yang lebih Anda suka?).",
    distractorNote: "どれ dipakai untuk 3 pilihan atau lebih; どっち terlalu kasual untuk akhiran ですか.",
  },
  {
    id: "jft-pdf3-29",
    section: "kaiwa",
    situation: "Paket 3 · No. 29 · Kata Keterangan Waktu",
    contextJa: "このスーパーは（　　　）まで開いているので便利です。",
    promptId: "Pilih kata yang tepat untuk melengkapi kalimat tentang supermarket:",
    options: ["やすく", "とおく", "おそく", "ひろく"],
    correctAnswer: "おそく",
    explanationId:
      "おそくまで (sampai larut malam) cocok dengan 開いている (buka) sehingga praktis/nyaman (便利).",
    distractorNote: "やすく = murah, とおく = jauh, ひろく = luas — tidak cocok berpasangan dengan まで開いている.",
  },
  {
    id: "jft-pdf3-30",
    section: "kaiwa",
    situation: "Paket 3 · No. 30 · Perbandingan Negatif",
    contextJa: "富士山はエベレスト（　　　　　　）。",
    promptId: "Pilih kelanjutan kalimat yang benar secara tata bahasa & fakta:",
    options: ["より高い", "ほど高くない", "のほうが高い", "のようより高くない"],
    correctAnswer: "ほど高くない",
    explanationId:
      "Gunung Fuji (3.776 m) lebih rendah dari Everest (8.848 m). Pola 'A tidak se-... B' adalah AはBほど〜ない → 富士山はエベレストほど高くない.",
    distractorNote: "より高い dan のほうが高い salah secara fakta; のようより tidak gramatikal.",
  },
  {
    id: "jft-pdf3-31",
    section: "kaiwa",
    situation: "Paket 3 · No. 31 · Kata Keterangan もう vs まだ",
    contextJa: "宿題は（　　　）終わりましたか。",
    promptId: "Pilih kata keterangan yang tepat untuk kalimat tanya bentuk lampau ini:",
    options: ["まだ", "もう", "あちで", "もうすぐ"],
    correctAnswer: "もう",
    explanationId:
      "もう〜ましたか berarti 'Apakah sudah ...?'. Kalimat ini menanyakan: Apakah PR sudah selesai?",
    distractorNote: "まだ dipakai pada bentuk negatif (まだ終わっていません = belum selesai), sedangkan もうすぐ untuk hal yang segera terjadi.",
  },
  {
    id: "jft-pdf3-32",
    section: "kaiwa",
    situation: "Paket 3 · No. 32 · Kolokasi Kata Kerja",
    contextJa: "夜中に何度も目が（　　　　）。",
    promptId: "Pilih kata kerja yang tepat untuk frasa 'terbangun di tengah malam':",
    options: ["あけました", "さめました", "とまりました", "おきました"],
    correctAnswer: "さめました",
    explanationId:
      "目が覚める (めがさめる) adalah ungkapan baku untuk 'terbangun (dari tidur)'. Jadi 夜中に何度も目がさめました = terbangun berkali-kali di tengah malam.",
    distractorNote: "目が開く (あく, intransitif) bukan あける; 起きます memakai subjek orang (私が起きました), bukan 目が.",
  },
  {
    id: "jft-pdf3-33",
    section: "kaiwa",
    situation: "Paket 3 · No. 33 · Percakapan Penyangkalan",
    contextJa: "A：「これ、あなたがしたの？」\nB：「いや、（　　　　）しないよ。」",
    promptId: "Pilih ungkapan yang paling natural untuk menyangkal tuduhan:",
    options: ["それを", "そう", "そんなに", "そんなこと"],
    correctAnswer: "そんなこと",
    explanationId:
      "いや、そんなことしないよ berarti 'Nggak kok, aku tidak melakukan hal seperti itu!'. Frasa そんなこと(は)しない sangat alami dalam percakapan.",
    distractorNote: "そう biasanya berpasangan dengan じゃない / 思わない, sedangkan そんなに diikuti kata sifat/keterangan.",
  },
  {
    id: "jft-pdf3-34",
    section: "kaiwa",
    situation: "Paket 3 · No. 34 · Prefiks Sopan ご〜",
    contextJa: "ご（　　　　）はお元気ですか。",
    promptId: "Pilih kata keluarga yang tepat setelah prefiks sopan ご〜:",
    options: ["いもうと", "かあさま", "おくさん", "りょうしん"],
    correctAnswer: "りょうしん",
    explanationId:
      "ご両親 (ごりょうしん = kedua orang tua Anda) menggunakan prefiks ご karena merupakan kata kango (bacaan on'yomi). Kata お母様/奥さん tidak memakai ご.",
    distractorNote: "Aturan umum: ご〜 untuk kata kango (ご家族, ご両親, ご主人), お〜 untuk wago (お母さん, お姉さん).",
  },
  {
    id: "jft-pdf3-35",
    section: "kaiwa",
    situation: "Paket 3 · No. 35 · Kata Penunjuk Derajat",
    contextJa: "A：「今日のしけん、ぜんぜんできませんでした。」\nB：「（　　　　）むずかしかったんですか。」",
    promptId: "Pilih kata keterangan derajat yang tepat untuk merespons cerita lawan bicara:",
    options: ["どんなように", "そんなに", "こんなに", "あんなに"],
    correctAnswer: "そんなに",
    explanationId:
      "そんなにむずかしかったんですか berarti 'Sesulit itukah?'. そんなに dipakai untuk merujuk informasi yang baru saja dikatakan lawan bicara.",
    distractorNote: "こんなに = se-ini (pengalaman pembicara sendiri); あんなに = se-itu (sama-sama tahu/jauh).",
  },
  {
    id: "jft-pdf3-36",
    section: "kaiwa",
    situation: "Paket 3 · No. 36 · Kolokasi Merokok",
    contextJa: "最近、タバコを（　　）人が減りましたね。",
    promptId: "Pilih kata kerja yang tepat untuk 'merokok':",
    options: ["くう", "すう", "ふくはく"],
    correctAnswer: "すう",
    explanationId:
      "タバコを吸う (すう) adalah kolokasi baku untuk 'merokok' (secara harfiah: menghisap rokok).",
    distractorNote: "くう (食う) berarti makan (kasar); ふく/はく = meniup/mengembuskan.",
  },
  {
    id: "jft-pdf3-37",
    section: "kaiwa",
    situation: "Paket 3 · No. 37 · Bentuk 〜ないで",
    contextJa: "（　　　　　）ぜんぶ食べました。",
    promptId: "Pilih bentuk negatif-sambung yang benar untuk 'tanpa menyisakan':",
    options: ["のこしないで", "のこらないで", "のこさないで", "のこってないで"],
    correctAnswer: "のこさないで",
    explanationId:
      "残す (のこす = menyisakan, transitif, golongan 1) bentuk -nai-nya adalah 残さない → 残さないでぜんぶ食べました (makan semuanya tanpa menyisakan).",
    distractorNote: "のこる (残る) adalah intransitif (tersisa), sedangkan subjek di sini sengaja tidak menyisakan makanan.",
  },
  {
    id: "jft-pdf3-38",
    section: "kaiwa",
    situation: "Paket 3 · No. 38 · Izin Pulang Awal (Kesehatan)",
    contextJa: "（　　　）が悪いんです。早く帰ってもいいですか。",
    promptId: "Pilih kata yang tepat untuk menyatakan 'merasa tidak enak badan':",
    options: ["からだ", "げんき", "くうき", "きぶん"],
    correctAnswer: "きぶん",
    explanationId:
      "気分が悪い (きぶんがわるい) berarti 'merasa tidak enak badan / mual / pusing'. Sangat sering dipakai saat izin pulang awal (早退).",
    distractorNote: "Jika memakai kata lain, kolokasinya adalah 体調が悪い (kondisi tubuh buruk) atau 体の調子が悪い.",
  },
  {
    id: "jft-pdf3-39",
    section: "kaiwa",
    situation: "Paket 3 · No. 39 · Pola 〜かた (Cara)",
    contextJa: "このゲームをしたいけれど、（　　　　）がわからない。",
    promptId: "Pilih bentuk 'cara melakukannya / cara memainkannya' yang benar:",
    options: ["やりこと", "やりかた", "あそぶこと", "あそぶかた"],
    correctAnswer: "やりかた",
    explanationId:
      "Pola 'cara melakukan' dibentuk dari akar bentuk -masu + かた: やります → やりかた (cara melakukan/memainkan).",
    distractorNote: "あそぶかた salah secara morfologi (seharusnya あそびかた); 〜こと berarti 'hal melakukan', bukan 'cara'.",
  },
  {
    id: "jft-pdf3-40",
    section: "kaiwa",
    situation: "Paket 3 · No. 40 · Meminta Izin 〜てもいいですか",
    contextJa: "あのう、ここに（　　　　）いいですか。",
    promptId: "Pilih bentuk yang tepat untuk bertanya 'Bolehkah saya duduk di sini?':",
    options: ["すわっても", "さわっても", "まわって", "わって"],
    correctAnswer: "すわっても",
    explanationId:
      "座る (すわる = duduk) + 〜てもいいですか → すわってもいいですか (Bolehkah saya duduk di sini?).",
    distractorNote: "さわっても = menyentuh (触る); まわって = berputar (tanpa も).",
  },

  // === NO. 41–45: DOKKAI (5 SOAL) ===
  {
    id: "jft-pdf3-41",
    section: "dokkai",
    situation: "Paket 3 · No. 41 · Email John kepada Takeshi (1/3)",
    contextJa:
      "（ジョンさんはたけしくんの中学校で英語を教えていました。つぎのぶんはジョンさんからたけしくんへのメールです。）\n\nたけしくん\nメール、ありがとう。前のメールに「英語の勉強はつまらない」と書いてありましたが、まず好きなことから始めたらどうですか。\nぼくが日本語の勉強を始めたのは中学１年のときです。友だちの家ではじめて日本のまんがを見ました。そのときは日本語がぜんぜんわからなかったのですが、えがあるから話はだいたいわかりました。日本語で読めるようになりたいと思って、自分で勉強を始めました。かんじは、むずかしかったですが、まんがを何さつも読んでいたら、かんたんなかんじはおぼえていました。まんがはよくないと言う人もいますが、どんなものにもいいものと悪いものがあると思います。だから、まんがもえらんで読めばいいと思います。人をいじめるようなまんがはよくないですが、サッカーやバスケットボールなどスポーツのまんがはおもしろいし、読むと元気になります。たけしくんは、何かきょうみがありますか。音楽ですか、映画ですか。（　　　）\nじゃ、またメールします。\nジョン",
    promptId: "ジョンさんが日本語の勉強を始めたのはどうしてですか。(Mengapa John mulai belajar bahasa Jepang?)",
    options: [
      "漢字をたくさんおぼえたかったから",
      "日本語でまんがを読みたいと思ったから",
      "友だちに日本のまんがをもらったから",
      "日本のまんががぜんぜんわからなかったから",
    ],
    correctAnswer: "日本語でまんがを読みたいと思ったから",
    explanationId:
      "Di paragraf kedua tertulis jelas: 日本語で読めるようになりたいと思って、自分で勉強を始めました (Karena ingin bisa membaca manga dalam bahasa Jepang, ia mulai belajar sendiri).",
    distractorNote: "Ia melihat manga di rumah teman (bukan diberi), dan hafal kanji adalah efek samping setelah membaca banyak manga.",
  },
  {
    id: "jft-pdf3-42",
    section: "dokkai",
    situation: "Paket 3 · No. 42 · Email John kepada Takeshi (2/3)",
    contextJa:
      "（メール抜粋）\nまんがはよくないと言う人もいますが、どんなものにもいいものと悪いものがあると思います。だから、まんがもえらんで読めばいいと思います。人をいじめるようなまんがはよくないですが、サッカーやバスケットボールなどスポーツのまんがはおもしろいし、読むと元気になります。",
    promptId: "ジョンさんはまんがについてどう思っていますか。(Apa pendapat John tentang manga?)",
    options: [
      "日本語の勉強のためにどんなまんがでも読んだほうがいい",
      "サッカーやバスケットボールのまんが以外は読んではいけない。",
      "いろいろなまんががあるので、いいものだけえらんで読んだらいい。",
      "まんがばかり読むと人をいじめるようになるので、読まないほうがいい。",
    ],
    correctAnswer: "いろいろなまんががあるので、いいものだけえらんで読んだらいい。",
    explanationId:
      "John berpendapat semua hal ada sisi baik dan buruknya, sehingga manga pun sebaiknya dipilih yang bagus saja untuk dibaca (いいものと悪いものがある… えらんで読めばいい).",
    distractorNote: "Pilihan 'sembarang manga' (どんなまんがでも) dan 'selain olahraga dilarang' terlalu ekstrem dan tidak sesuai teks.",
  },
  {
    id: "jft-pdf3-43",
    section: "dokkai",
    situation: "Paket 3 · No. 43 · Email John kepada Takeshi (3/3)",
    contextJa:
      "（メール末尾）\n前のメールに「英語の勉強はつまらない」と書いてありましたが、まず好きなことから始めたらどうですか。……\nたけしくんは、何かきょうみがありますか。音楽ですか、映画ですか。（　　　）\nじゃ、またメールします。",
    promptId: "（　　　）には何を入れますか。(Kalimat mana yang paling tepat mengisi bagian kosong?)",
    options: [
      "映画がきらいでも、毎日見ればわかるようになりますよ。",
      "日本語のまんがを読めば、漢字がおぼえられるようになりますよ。",
      "毎日れんしゅうすれば、サッカーやバスケットボールがじょうずになりますよ。",
      "英語を使って好きなことをすれば、勉強が楽しくなりますよ。",
    ],
    correctAnswer: "英語を使って好きなことをすれば、勉強が楽しくなりますよ。",
    explanationId:
      "Takeshi mengeluh belajar bahasa Inggris membosankan, jadi John menyarankan memakai bahasa Inggris untuk hal yang disukai (musik/film) agar belajar jadi menyenangkan.",
    distractorNote: "Fokus nasihat John adalah membantu Takeshi menyukai pelajaran bahasa Inggris, bukan menyuruhnya main basket.",
  },
  {
    id: "jft-pdf3-44",
    section: "dokkai",
    situation: "Paket 3 · No. 44 · Pengumuman Biaya Pesta",
    contextJa:
      "こんしゅうのもくよう日のパーティーに出る人は、まえの日にキムさんに６００円はらってください。おかねをはらってパーティーに来なかった人には、つぎの日にキムさんがはんぶんかえします。",
    promptId:
      "リンさんはおかねをはらいましたが、パーティーに行きませんでした。キムさんはリンさんにいついくらかえしますか。(Kapan dan berapa uang yang dikembalikan Kim kepada Lin?)",
    options: [
      "もくよう日に６００円かえします",
      "もくよう日に３００円かえします",
      "きんよう日に６００円かえします",
      "きんよう日に３００円かえします",
    ],
    correctAnswer: "きんよう日に３００円かえします",
    explanationId:
      "Pesta diadakan hari Kamis (もくよう日). Bagi yang sudah bayar 600 yen tapi tidak hadir, dikembalikan separuhnya (はんぶん = 300 yen) pada hari berikutnya (つぎの日 = Jumat / きんよう日).",
    distractorNote: "Jangan terkecoh 'まえの日' (Rabu, hari bayar) vs 'つぎの日' (Jumat, hari pengembalian).",
  },
  {
    id: "jft-pdf3-45",
    section: "dokkai",
    situation: "Paket 3 · No. 45 · Hitungan Halaman Buku",
    contextJa:
      "きのう、本をかって、よる３時間ぐらい読みました。２５０ページの本ですが、まだ１００ページぐらいあります。",
    promptId: "この人は、何ページ読みましたか。(Kira-kira berapa halaman yang sudah dibaca orang ini?)",
    options: [
      "５０ページぐらい",
      "１５０ページぐらい",
      "２００ページぐらい",
      "２５０ページぐらい",
    ],
    correctAnswer: "１５０ページぐらい",
    explanationId:
      "Total buku 250 halaman, masih tersisa sekitar 100 halaman (まだ100ページぐらいあります) → sudah dibaca 250 − 100 = 150 halaman (１５０ページぐらい).",
    distractorNote: "Soal hitungan sederhana ini sering mengecoh peserta yang langsung memilih angka yang tertulis di teks (100 atau 250).",
  },

  // === NO. 46–50: CHOUKAI BERGAMBAR (5 SOAL AUDIO TTS ORISINAL) ===
  {
    id: "jft-pdf3-46",
    section: "choukai",
    situation: "Paket 3 · No. 46 · Choukai Belanja Alat Tulis",
    visualEmoji: "✏️📓",
    visualCaptionId:
      "Pilihan Gambar: [1] 6 penghapus + 2 pulpen | [2] 3 penghapus + 2 pulpen | [3] 6 penghapus + 2 buku tulis | [4] 3 penghapus + 2 buku tulis",
    audioScriptJa:
      "店員：いらっしゃいませ。何をお探しですか。\n客：すみません、消しゴムを3つと、ノートを2冊ください。\n店員：はい、消しゴム3つとノート2冊ですね。少々お待ちください。",
    promptId: "Dengarkan audio: Gambar nomor berapa yang sesuai dengan barang yang dibeli pelanggan?",
    options: [
      "1 (6 penghapus & 2 pulpen)",
      "2 (3 penghapus & 2 pulpen)",
      "3 (6 penghapus & 2 buku tulis)",
      "4 (3 penghapus & 2 buku tulis)",
    ],
    correctAnswer: "4 (3 penghapus & 2 buku tulis)",
    explanationId:
      "Pelanggan meminta 消しゴムを3つ (3 penghapus) dan ノートを2冊 (2 buku tulis), yang sesuai dengan gambar nomor 4.",
    distractorNote: "Perhatikan satuan: 冊 (さつ) untuk buku tulis, 本 (ほん) untuk pulpen.",
  },
  {
    id: "jft-pdf3-47",
    section: "choukai",
    situation: "Paket 3 · No. 47 · Choukai Ciri-Ciri Orang",
    visualEmoji: "👓👗",
    visualCaptionId:
      "Pilihan Gambar: [1] Pria rambut pendek berjalan | [2] Wanita berkacamata rok panjang | [3] Wanita rambut kuncir rok pendek | [4] Wanita rambut pendek bawa tas belanja",
    audioScriptJa:
      "男：あ、佐藤さんはどの人ですか。\n女：ええと、めがねをかけていて、長いスカートをはいている人ですよ。\n男：ああ、左から2番目の人ですね。わかりました。",
    promptId: "Dengarkan audio: Nomor berapakah Sato-san?",
    options: [
      "1 (Pria berjalan)",
      "2 (Wanita berkacamata rok panjang)",
      "3 (Wanita rambut kuncir rok pendek)",
      "4 (Wanita membawa tas)",
    ],
    correctAnswer: "2 (Wanita berkacamata rok panjang)",
    explanationId:
      "Ciri yang disebut: めがねをかけていて (memakai kacamata) dan 長いスカートをはいている (memakai rok panjang), yakni orang nomor 2.",
    distractorNote: "Kata kerja pakaian: めがねをかける (pakai kacamata), スカートをはく (pakai rok).",
  },
  {
    id: "jft-pdf3-48",
    section: "choukai",
    situation: "Paket 3 · No. 48 · Choukai Jadwal Kalender",
    visualEmoji: "📅",
    visualCaptionId:
      "Pilihan Kalender: [1] Senin tgl 4 | [2] Selasa tgl 5 | [3] Rabu tgl 6 | [4] Jumat tgl 8",
    audioScriptJa:
      "女：今度の会議、水曜日の6日でしたよね。\n男：あ、ごめん。部長が出張になって、2日あとの金曜日に変わったんだ。\n女：わかりました。じゃあ8日ですね。",
    promptId: "Dengarkan audio: Tanggal berapa rapat akan diadakan?",
    options: [
      "1 (Senin, tanggal 4)",
      "2 (Selasa, tanggal 5)",
      "3 (Rabu, tanggal 6)",
      "4 (Jumat, tanggal 8)",
    ],
    correctAnswer: "4 (Jumat, tanggal 8)",
    explanationId:
      "Rapat semula Rabu tanggal 6 (6日), lalu diganti 2 hari kemudian ke hari Jumat tanggal 8 (2日あとの金曜日・8日).",
    distractorNote: "Pengecoh klasik: tanggal awal (6日) disebut duluan, lalu diubah (変わった).",
  },
  {
    id: "jft-pdf3-49",
    section: "choukai",
    situation: "Paket 3 · No. 49 · Choukai Jumlah Makanan di Piring",
    visualEmoji: "🍽️🍪",
    visualCaptionId:
      "Pilihan Gambar Piring: [1] Penuh menggunung | [2] Terisi sedang | [3] Tersisa 3 potong kecil | [4] Kosong sama sekali",
    audioScriptJa:
      "女：テーブルの上のお菓子、もうぜんぶなくなっちゃった？\n男：いや、まだ3つだけ残っているよ。よかったら食べて。\n女：わあ、ありがとう！",
    promptId: "Dengarkan audio: Gambar piring nomor berapa yang sesuai kondisi sekarang?",
    options: [
      "1 (Penuh menggunung)",
      "2 (Terisi sedang)",
      "3 (Tersisa 3 potong)",
      "4 (Kosong)",
    ],
    correctAnswer: "3 (Tersisa 3 potong)",
    explanationId:
      "Pria menjawab まだ3つだけ残っているよ (masih tersisa 3 buah saja), sesuai dengan gambar nomor 3.",
    distractorNote: "ぜんぶなくなった (habis semua) hanya ditanyakan oleh si wanita, lalu disangkal dengan いや、まだ3つだけ.",
  },
  {
    id: "jft-pdf3-50",
    section: "choukai",
    situation: "Paket 3 · No. 50 · Choukai Prakiraan Cuaca",
    visualEmoji: "🌧️☁️☀️⛄",
    visualCaptionId:
      "Pilihan Gambar Cuaca: [1] Hujan deras | [2] Mendung/berawan | [3] Cerah ber matahari | [4] Bersalju",
    audioScriptJa:
      "アナウンサー：今日の天気予報です。朝は曇っていますが、昼からは強い雨が降るでしょう。お出かけの際は、必ず傘をお持ちください。",
    promptId: "Dengarkan audio: Bagaimana cuaca mulai siang hari nanti?",
    options: [
      "1 (Hujan deras)",
      "2 (Mendung / berawan)",
      "3 (Cerah)",
      "4 (Bersalju)",
    ],
    correctAnswer: "1 (Hujan deras)",
    explanationId:
      "Pagi memang mendung (朝は曇っています), tetapi mulai siang akan turun hujan deras (昼からは強い雨が降るでしょう), sesuai gambar nomor 1.",
    distractorNote: "Perhatikan rentang waktu yang ditanyakan: 朝 (pagi = mendung) vs 昼から (mulai siang = hujan).",
  },
];
