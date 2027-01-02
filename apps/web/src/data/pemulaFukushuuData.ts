export type FukushuuExamId =
  | "fuk-1-8"
  | "fuk-9-17"
  | "fuk-18-25"
  | "fuk-1-25"
  | "fuk2-26-33"
  | "fuk2-34-41"
  | "fuk2-42-50"
  | "fuk2-26-50";

export type FukushuuBook = "I" | "II";

export interface FukushuuQuestion {
  id: string;
  category: string;
  promptJa: string;
  promptId: string;
  options: string[];
  answerIndex: number;
  explanationId: string;
}

export interface FukushuuExam {
  id: FukushuuExamId;
  book?: FukushuuBook;
  title: string;
  jpTitle: string;
  rangeLabel: string;
  descriptionId: string;
  passingScore: number;
  questions: FukushuuQuestion[];
}

type CompactQ = [string, string, string, string, string[], number, string];

function buildQuestions(rows: CompactQ[]): FukushuuQuestion[] {
  return rows.map(([id, category, promptJa, promptId, options, answerIndex, explanationId]) => ({
    id,
    category,
    promptJa,
    promptId,
    options,
    answerIndex,
    explanationId,
  }));
}

export const PEMULA_FUKUSHUU_EXAMS: FukushuuExam[] = [
  {
    id: "fuk-1-8",
    title: "Pengulangan 1 (Bab 1–8)",
    jpTitle: "復習テスト（第1〜8課）",
    rangeLabel: "Bab 1–8 · 100 Poin",
    descriptionId:
      "Evaluasi dasar: angka, jam, tanggal, partikel inti (は・の・に・で・を・から・まで), kata tanya, kata sifat-i/na, dan salam dasar.",
    passingScore: 80,
    questions: buildQuestions([
      ["f1-1", "Angka & Harga", "このかばんは【7,300円】です。", "Cara baca yang benar untuk 7,300円 adalah...", ["ななせんさんびゃくえん", "ななせんさんひゃくえん", "しちせんさんびゃくえん", "ななひゃくさんじゅうえん"], 0, "7,000 = ななせん, 300 = さんびゃく → ななせんさんびゃくえん."],
      ["f1-2", "Jam & Menit", "会議は【9時15分】からです。", "Cara baca yang benar untuk 9時15分 adalah...", ["きゅうじじゅうごふん", "くじじゅうごふん", "くじじゅうごぷん", "くうじじゅうごふん"], 1, "Jam 9 selalu dibaca くじ, dan 15 menit dibaca じゅうごふん."],
      ["f1-3", "Tanggal", "テストは【4月8日】です。", "Cara baca yang benar untuk 4月8日 adalah...", ["よんがつはちにち", "しがつようか", "しがつやっか", "よんがつようか"], 1, "Bulan 4 = しがつ, tanggal 8 = ようか."],
      ["f1-4", "Partikel", "これは わたし（　）日本語（　）辞書です。", "Lengkapi kedua partikel yang tepat:", ["は / の", "の / の", "の / を", "が / の"], 1, "Partikel の menghubungkan kepemilikan (わたしの) dan keterangan jenis (日本語の辞書)."],
      ["f1-5", "Partikel", "毎朝 6時半（　）起きます。", "Pilih partikel penanda waktu spesifik:", ["で", "を", "に", "へ"], 2, "Partikel に digunakan setelah jam/waktu spesifik."],
      ["f1-6", "Partikel", "図書館は 午前9時（　）午後6時（　）です。", "Pilih pasangan partikel 'dari ... sampai ...':", ["に / まで", "から / まで", "で / から", "へ / まで"], 1, "〜から〜まで menyatakan rentang waktu dari ... sampai ...."],
      ["f1-7", "Partikel", "きのう 自転車（　）スーパー（　）行きました。", "Pilih partikel sarana transportasi & tujuan:", ["で / へ", "に / を", "を / へ", "で / で"], 0, "で menandai alat transportasi (自転車で), へ menandai arah tujuan (スーパーへ)."],
      ["f1-8", "Partikel", "はさみ（　）紙（　）切ります。", "Pilih partikel alat & objek langsung:", ["に / を", "で / が", "で / を", "を / で"], 2, "で menandai alat yang dipakai (はさみで), を menandai objek (紙を)."],
      ["f1-9", "Partikel", "日曜日は どこ（　）行きませんでした。", "Pilih partikel untuk arti 'tidak pergi ke mana pun':", ["へ", "も", "に", "が"], 1, "どこも + bentuk negatif = tidak ke mana pun."],
      ["f1-10", "Partikel", "誕生日に 友だち（　）時計（　）もらいました。", "Pilih partikel pemberi & barang yang diterima:", ["を / に", "に / を", "で / を", "が / に"], 1, "Orang に (atau から) + Barang を + もらいます."],
      ["f1-11", "Kata Sifat", "これは（静か）＿＿＿ 部屋です。", "Ubah 静か untuk menerangkan kata benda 部屋:", ["静かい", "静かな", "静かで", "静かの"], 1, "静か adalah kata sifat-na → tambahkan な sebelum kata benda."],
      ["f1-12", "Kata Sifat", "この辞書は あまり（いい）＿＿＿。", "Pilih bentuk negatif sopan dari いい (bagus):", ["いいじゃないです", "いくないです", "よくないです", "いいくないです"], 2, "いい memiliki konjugasi khusus: negatifnya よくないです."],
      ["f1-13", "Kata Sifat", "わたしの部屋は あまり（きれい）＿＿＿。", "Pilih bentuk negatif sopan dari きれい:", ["きれくないです", "きれいじゃありません", "きれくありません", "きれいなくないです"], 1, "きれい adalah kata sifat-na (bukan -i), sehingga negatifnya きれいじゃありません."],
      ["f1-14", "Kata Tanya", "A：そのネクタイは［　］ですか。\nB：3,500円です。", "Pilih kata tanya untuk menanyakan harga:", ["いくつ", "いくら", "なんばん", "どちら"], 1, "いくら digunakan untuk menanyakan harga."],
      ["f1-15", "Kata Tanya", "A：インドネシアは［　］国ですか。\nB：暑くて、にぎやかな国です。", "Pilih kata tanya sifat/ciri suatu benda/tempat:", ["どう", "どんな", "どれ", "だれ"], 1, "どんな diikuti langsung oleh kata benda (どんな国ですか)."],
      ["f1-16", "Kata Tanya", "A：日本の生活は［　］ですか。\nB：とても楽しいです。", "Pilih kata tanya untuk menanyakan kesan/pendapat:", ["どんな", "どう", "どこ", "いつ"], 1, "どうですか menanyakan kesan/keadaan tanpa diikuti kata benda."],
      ["f1-17", "Kata Kerja", "A：もう昼ごはんを食べましたか。\nB：いいえ、［　］。これから食べます。", "Pilih jawaban 'belum' yang paling tepat:", ["もうです", "まだです", "食べました", "食べません"], 1, "Jawaban negatif sopan untuk もう〜ましたか adalah いいえ、まだです."],
      ["f1-18", "Kata Kerja", "いっしょに 公園で 写真を［　］か。…ええ、いいですね。", "Pilih bentuk ajakan sopan ('maukah berfoto bersama?'):", ["撮ります", "撮りませんか", "撮りました", "撮りませんでした"], 1, "Vませんか digunakan untuk mengajak lawan bicara dengan sopan."],
      ["f1-19", "Ungkapan", "A：どうぞ お上がりください。\nB：［　］。", "Pilih balasan saat dipersilakan masuk ke rumah orang:", ["どういたしまして", "失礼します", "いらっしゃい", "お帰りなさい"], 1, "失礼します (atau おじゃまします) diucapkan saat masuk rumah orang lain."],
      ["f1-20", "Ungkapan", "A：お茶、もう一杯いかがですか。\nB：いいえ、［　］。", "Pilih cara sopan menolak tawaran tambahan minuman:", ["もうけっこうです", "どうぞ", "かしこまりました", "こちらこそ"], 0, "いいえ、もうけっこうです berarti 'tidak, terima kasih sudah cukup'."],
    ]),
  },
  {
    id: "fuk-9-17",
    title: "Pengulangan 2 (Bab 9–17)",
    jpTitle: "復習テスト（第9〜17課）",
    rangeLabel: "Bab 9–17 · 100 Poin",
    descriptionId:
      "Evaluasi menengah awal: kata bantu bilangan, keberadaan, perbandingan, keinginan, bentuk-te (instruksi/izin/larangan/urutan), dan bentuk-nai (kewajiban).",
    passingScore: 80,
    questions: buildQuestions([
      ["f2-1", "Partikel", "この漢字の読み方（　）わかりますか。", "Pilih partikel sebelum わかります:", ["を", "が", "に", "で"], 1, "Dalam kalimat ini, が menandai hal yang dipahami (わかります). Umumnya わかります, 好きです, dan 上手です memakai が, sedangkan dalam konteks kontras は juga bisa digunakan."],
      ["f2-2", "Keberadaan", "エレベーターの前に 女の人（　）［　］。", "Pilih partikel & kata kerja keberadaan untuk orang:", ["が / あります", "が / います", "を / います", "に / あります"], 1, "Untuk orang/makhluk hidup gunakan が います."],
      ["f2-3", "Kata Bilangan", "はがきを 10（　）と 切手を 2（　）ください。", "Pilih satuan hitung untuk kartu pos & prangko:", ["本 / 本", "枚 / 枚", "台 / 枚", "個 / 個"], 1, "Benda tipis/lembaran (kartu pos, kertas, prangko) memakai 〜枚 (まい)."],
      ["f2-4", "Kata Bilangan", "学校の前に 自転車が 6（　）あります。", "Pilih satuan hitung untuk sepeda/mesin:", ["枚", "本", "台", "人"], 2, "Kendaraan dan mesin memakai satuan 〜台 (だい)."],
      ["f2-5", "Perbandingan", "地下鉄は バス（　）速いです。", "Pilih partikel pembanding 'lebih cepat daripada':", ["から", "より", "ほど", "まで"], 1, "Aは Bより KSです = A lebih [KS] daripada B."],
      ["f2-6", "Superlatif", "果物（　）みかん（　）いちばん好きです。", "Pilih pasangan partikel untuk tingkat 'paling':", ["に / は", "で / が", "で / を", "の / が"], 1, "Kategori で + Objek が + いちばん + KSです."],
      ["f2-7", "Keinginan", "新しい 辞書（　）欲しいです。", "Pilih partikel sebelum 欲しいです:", ["を", "が", "に", "で"], 1, "Kata sifat 欲しい (ingin memiliki benda) memakai partikel が."],
      ["f2-8", "Tujuan Pergi", "図書館へ 本を［　］に行きます。", "Ubah 借ります (meminjam) untuk pola 'pergi untuk ~':", ["借りて", "借り", "借りる", "借りた"], 1, "Tempat へ + V(masu-stem) + に 行きます → 借りに行きます."],
      ["f2-9", "Bentuk-Te", "ここで 靴を（脱ぎます → ＿＿＿）ください。", "Ubah 脱ぎます (melepas sepatu) menjadi bentuk-te:", ["脱いて", "脱いで", "脱ぎて", "脱って"], 1, "Golongan 1 berakhiran ぎ → いで (脱ぎます → 脱いで)."],
      ["f2-10", "Izin", "すみません、このカタログを（もらいます → ＿＿＿）もいいですか。", "Ubah もらいます menjadi bentuk-te untuk meminta izin:", ["もらいて", "もらって", "もらいで", "もらんで"], 1, "Golongan 1 berakhiran い → って (もらいます → もらって)."],
      ["f2-11", "Larangan", "ここに 自転車を（置きます → ＿＿＿）はいけません。", "Ubah 置きます (meletakkan) untuk pola larangan:", ["置いて", "置いで", "置って", "置きって"], 0, "Golongan 1 berakhiran き → いて (置きます → 置いて)."],
      ["f2-12", "Urutan Kerja", "電話を（かけます → ＿＿＿）から、友だちのうちへ行きます。", "Ubah かけます untuk pola 'setelah V1, lalu V2':", ["かけて", "かけって", "かけいて", "かきて"], 0, "Golongan 2 (かけます) → buang ます + て = かけてから."],
      ["f2-13", "Sambung Sifat", "あのレストランは 料理が（おいしい → ＿＿＿）、サービスがいいです。", "Ubah おいしい untuk menyambung dua sifat positif:", ["おいしく", "おいしくて", "おいしいで", "おいしな"], 1, "Kata sifat-i disambung dengan mengubah い → くて (おいしくて)."],
      ["f2-14", "Sambung Sifat", "このパソコンは 使い方が（簡単 → ＿＿＿）、とても便利です。", "Ubah 簡単 (KS-na) untuk menyambung dua sifat:", ["簡単くて", "簡単で", "簡単な", "簡単に"], 1, "Kata sifat-na disambung dengan で (簡単で)."],
      ["f2-15", "Bentuk-Nai", "パスポートを（なくします → ＿＿＿）ないでください。", "Ubah なくします (menghilangkan) ke bentuk-nai:", ["なくし", "なくさ", "なくせ", "なくす"], 1, "Golongan 1 berakhiran し → さ (なくします → なくさないでください)."],
      ["f2-16", "Kewajiban", "仕事がたくさんありますから、（残業します → ＿＿＿）なければなりません。", "Ubah 残業します untuk pola 'harus lembur':", ["残業さ", "残業し", "残業す", "残業せ"], 1, "Golongan 3 します → しない → 残業しなければなりません."],
      ["f2-17", "Tidak Perlu", "今 お金を（払います → ＿＿＿）なくてもいいです。", "Ubah 払います (membayar) untuk 'tidak perlu membayar':", ["払あ", "払わ", "払い", "払ら"], 1, "Golongan 1 berakhiran い → わ (払います → 払わなくてもいいです)."],
      ["f2-18", "Batas Waktu", "次の会議（　）この資料を読まなければなりません。", "Pilih penanda tenggat waktu ('paling lambat sebelum rapat berikut'):", ["まで", "までに", "から", "ごろ"], 1, "までに menandai batas akhir/deadline suatu tindakan."],
      ["f2-19", "Konjungsi", "薬が嫌いです。（　）飲まなければなりません。", "Pilih kata sambung kontras ('tetapi'):", ["ですから", "それから", "でも", "そして"], 2, "でも berarti 'tetapi' untuk menghubungkan dua hal yang berlawanan."],
      ["f2-20", "Konjungsi", "日本の会社で働きたいです。（　）今 日本語を勉強しています。", "Pilih kata sambung sebab-akibat ('oleh karena itu'):", ["でも", "ですから", "それから", "しかし"], 1, "ですから berarti 'oleh karena itu / makanya'."],
    ]),
  },
  {
    id: "fuk-18-25",
    title: "Pengulangan 3 (Bab 18–25)",
    jpTitle: "復習テスト（第18〜25課）",
    rangeLabel: "Bab 18–25 · 100 Poin",
    descriptionId:
      "Evaluasi lanjutan Shokyuu 1: bentuk kamus, bentuk-ta, bentuk biasa, と思います・と言いました, modifikasi kata benda, とき・と, てくれます・もらいます, dan pengandaian たら・ても.",
    passingScore: 80,
    questions: buildQuestions([
      ["f3-1", "Bentuk Kamus", "このカードで 切符を（買います → ＿＿＿）ことができます。", "Ubah 買います ke bentuk kamus sebelum ことができます:", ["買い", "買う", "買って", "買った"], 1, "Pola ことができます selalu memakai V(bentuk kamus) → 買うことができます."],
      ["f3-2", "Sebelum V", "旅行に（行きます → ＿＿＿）まえに、ホテルを予約します。", "Ubah 行きます sebelum まえに:", ["行って", "行った", "行く", "行き"], 2, "Pola 'sebelum V' selalu memakai V(bentuk kamus) + まえに → 行くまえに."],
      ["f3-3", "Pengalaman", "富士山に（登ります → ＿＿＿）ことがありますか。", "Ubah 登ります ke bentuk-ta untuk menyatakan pengalaman:", ["登る", "登って", "登った", "登らない"], 2, "Pola 'pernah V' adalah Vた + ことがあります → 登ったことがあります."],
      ["f3-4", "Kegiatan", "日曜日は 本を（読みます → ＿＿＿）り、音楽を聞いたりします。", "Ubah 読みます untuk pola 〜たり〜たりします:", ["読んで", "読んだ", "読む", "読み"], 1, "Pola 〜たり memakai bentuk-ta (読みます → 読んだ + り = 読んだり)."],
      ["f3-5", "Perubahan", "最近 この川は［　］なりました。", "Pilih bentuk sambung kata sifat-na sebelum なりました:", ["きれいで", "きれいに", "きれいな", "きれいく"], 1, "Kata sifat-na / Kata benda + に なります → きれいになりました."],
      ["f3-6", "Bentuk Biasa", "あした 雨が（降ります → ＿＿＿）と思います。", "Ubah 降ります ke bentuk biasa sebelum と思います:", ["降り", "降る", "降って", "降ります"], 1, "Sebelum と思います gunakan bentuk biasa (降ると思います)."],
      ["f3-7", "Kutipan", "部長は 4時までに（帰ります → ＿＿＿）と言いました。", "Ubah 帰ります ke bentuk biasa sebelum と言いました:", ["帰る", "帰り", "帰って", "帰ります"], 0, "Kutipan tidak langsung memakai Bentuk Biasa + と言いました."],
      ["f3-8", "Dugaan", "松本さんは とても（親切です → ＿＿＿）と思います。", "Ubah 親切です ke bentuk biasa sebelum と思います:", ["親切", "親切だ", "親切な", "親切で"], 1, "Kata sifat-na & kata benda memakai だ sebelum と思います (親切だと思います)."],
      ["f3-9", "Modifikasi KB", "これは 友だちに（借りました → ＿＿＿）カメラです。", "Ubah 借りました untuk memodifikasi kata benda カメラ:", ["借りて", "借りた", "借ります", "借り"], 1, "Modifikasi kata benda memakai bentuk biasa (借りたカメラ)."],
      ["f3-10", "Modifikasi KB", "あそこで 絵を（描いています → ＿＿＿）人は だれですか。", "Ubah 描いています ke bentuk biasa sebelum 人:", ["描いていて", "描いている", "描いていた", "描きます"], 1, "Sedang menggambar → bentuk biasa 描いている + 人."],
      ["f3-11", "Saat (~とき)", "パスポートを（なくします → ＿＿＿）とき、大使館へ行きます。", "Pilih bentuk yang tepat untuk 'ketika kehilangan paspor (sudah hilang)':", ["なくす", "なくした", "なくして", "なくさない"], 1, "Karena pergi ke kedutaan SETELAH paspor hilang, gunakan bentuk-ta なくしたとき."],
      ["f3-12", "Kondisi (~と)", "ここに カードを入れて、ボタンを（押します → ＿＿＿）と、切符が出ます。", "Ubah 押します sebelum と (hasil otomatis mesin):", ["押した", "押して", "押す", "押し"], 2, "Pola mekanisme otomatis selalu memakai V(kamus) + と → 押すと."],
      ["f3-13", "Arah Jalan", "あの橋を［　］、まっすぐ［　］、右にあります。", "Pilih pasangan bentuk untuk petunjuk arah:", ["渡って / 行くと", "渡ると / 行って", "渡って / 行って", "渡り / 行く"], 0, "Urutan pertama memakai Vて (渡って), langkah terakhir sebelum hasil lokasi memakai V(kamus)+と (行くと)."],
      ["f3-14", "Memberi Bantuan", "友だちが 駅まで 車で 送って［　］。", "Pilih akhiran saat teman berbaik hati mengantar kita:", ["あげました", "くれました", "もらいました", "やりました"], 1, "Subjeknya 友だちが (orang lain melakukan kebaikan untuk saya) → 〜てくれました."],
      ["f3-15", "Menerima Bantuan", "わたしは 佐藤さんに すき焼きの作り方を 教えて［　］。", "Pilih akhiran saat kita (わたしは) meminta/menerima bantuan dari Sato-san:", ["あげました", "くれました", "もらいました", "しました"], 2, "Subjeknya わたしは + 佐藤さんに → 〜てもらいました."],
      ["f3-16", "Pengandaian たら", "駅に［　］、電話をください。", "Pilih bentuk pengandaian yang cocok diikuti kalimat perintah (ください):", ["着くと", "着いても", "着いたら", "着き"], 2, "Vたら boleh diikuti permintaan/perintah (ください), sedangkan Vと tidak boleh."],
      ["f3-17", "Pengandaian たら", "このコート、もう少し［　］、買いたいです。", "Pilih bentuk たら dari kata sifat-i 安い ('kalau lebih murah'):", ["安くて", "安くても", "安かったら", "安いなら"], 2, "Kata sifat-i bentuk たら: 安い → 安かった + ら = 安かったら."],
      ["f3-18", "Meskipun ても", "父は 病気に［　］、病院へ行きません。", "Pilih bentuk 'meskipun sakit, tetap tidak ke RS':", ["なったら", "なっても", "なると", "なって"], 1, "Vても menyatakan 'meskipun ~, tetap ~' (病気になっても)."],
      ["f3-19", "Meskipun ても", "いくら（高いです → ＿＿＿）も、必要なら買います。", "Ubah 高い ke bentuk ても ('semahal apa pun'):", ["高くて", "高かった", "高いで", "高って"], 0, "Kata sifat-i + ても: 高い → 高くても."],
      ["f3-20", "Ungkapan", "A：奥さんのかぜはどうですか。\nB：［　］よくなりました。", "Pilih ungkapan sopan menjawab kabar kesembuhan:", ["お大事に", "おかげさまで", "どうぞお元気で", "しかたがありません"], 1, "おかげさまで ('berkat perhatian Anda, sudah membaik')."],
    ]),
  },
  {
    id: "fuk-1-25",
    title: "Ujian Akhir (Bab 1–25)",
    jpTitle: "総復習テスト（第1〜25課）",
    rangeLabel: "Komprehensif Bab 1–25 · 100 Poin",
    descriptionId:
      "Simulasi ujian akhir Shokyuu 1 gabungan seluruh Bab 1–25: partikel, konjugasi lintas pola, kata tanya, kata keterangan, dan ungkapan sopan.",
    passingScore: 80,
    questions: buildQuestions([
      ["f4-1", "Angka Besar", "このパソコンは【93,648円】です。", "Cara baca 93,648 yang benar adalah...", ["きゅうまんさんぜんろっぴゃくよんじゅうはち", "くまんさんぜんろくひゃくよんじゅうはち", "きゅうせんさんびゃくろくじゅうはち", "きゅうまんさんせんろくびゃくしじゅうはち"], 0, "9万(きゅうまん) 3千(さんぜん) 6百(ろっぴゃく) 48(よんじゅうはち)."],
      ["f4-2", "Tanggal Khusus", "出発は【4月20日】です。", "Cara baca 4月20日 yang benar adalah...", ["よんがつにじゅうにち", "しがつはつか", "しがつにじゅうか", "しがつふつか"], 1, "Tanggal 20 selalu dibaca はつか (bukan にじゅうにち)."],
      ["f4-3", "Kata Tanya", "A：［　］ぐらい 漢字を覚えましたか。\nB：50ぐらい覚えました。", "Pilih kata tanya jumlah ('kira-kira berapa banyak'):", ["いくら", "いくつ", "どちら", "どう"], 1, "いくつ menanyakan jumlah benda/hal (termasuk jumlah huruf kanji)."],
      ["f4-4", "Kata Tanya", "A：このコピー機、［　］紙のサイズを変えますか。\nB：ここを押してください。", "Pilih kata tanya cara melakukan ('bagaimana caranya'):", ["どうして", "どうやって", "どんな", "どれ"], 1, "どうやって menanyakan cara/langkah melakukan sesuatu."],
      ["f4-5", "Partikel", "会議（　）まえに、資料を準備しなければなりません。", "Pilih partikel penghubung kata benda + まえに:", ["に", "の", "を", "で"], 1, "Kata Benda + の + まえに (会議のまえに)."],
      ["f4-6", "Partikel", "東京駅（　）地下鉄（　）乗り換えます。", "Pilih partikel untuk 'ganti/transit ke kereta bawah tanah di Stasiun Tokyo':", ["に / を", "で / に", "を / へ", "で / を"], 1, "Tempat transit pakai で (東京駅で), kendaraan tujuan transit pakai に (地下鉄に乗り換えます)."],
      ["f4-7", "Partikel", "おなかが痛かったですから、何（　）食べませんでした。", "Pilih partikel untuk arti 'tidak makan apa pun':", ["を", "が", "も", "に"], 2, "何も + bentuk negatif = tidak ... apa pun."],
      ["f4-8", "Partikel", "あの角（　）左（　）曲がると、右（　）あります。", "Pilih 3 partikel petunjuk arah yang tepat:", ["を / へ / に", "に / を / で", "で / に / を", "を / で / に"], 0, "角を (melewati/di sudut) + 左へ (ke kiri) + 右にあります (ada di kanan)."],
      ["f4-9", "Partikel", "北海道（　）沖縄まで 自転車（　）旅行したこと（　）あります。", "Lengkapi 3 partikel yang tepat:", ["から / で / が", "に / で / を", "から / に / が", "で / を / が"], 0, "北海道から〜まで, 自転車で (naik sepeda), 〜たことがあります."],
      ["f4-10", "Konjugasi", "細かいお金が（ありません → ＿＿＿）ら、貸しますよ。", "Ubah ありません ke bentuk たら ('kalau tidak ada uang kecil'):", ["ない", "なかった", "なく", "あらない"], 1, "ありません → bentuk-ta なかった + ら = なかったら."],
      ["f4-11", "Konjugasi", "バスを（降ります → ＿＿＿）から、20分ぐらい歩かなければなりません。", "Ubah 降ります untuk pola 'setelah turun bus':", ["降りた", "降りて", "降りる", "降り"], 1, "Golongan 2 降ります → 降りてから."],
      ["f4-12", "Konjugasi", "（暇です → ＿＿＿）とき、本を読んだり、絵を描いたりします。", "Ubah 暇です (KS-na) sebelum とき:", ["暇", "暇な", "暇の", "暇だ"], 1, "Kata sifat-na + な + とき → 暇なとき."],
      ["f4-13", "Konjugasi", "（疲れました → ＿＿＿）とき、子どもの顔を見ると、元気になります。", "Ubah 疲れました sebelum とき ('saat merasa lelah'):", ["疲れる", "疲れた", "疲れて", "疲れない"], 1, "Keadaan lelah memakai bentuk-ta 疲れたとき."],
      ["f4-14", "Konjugasi", "車が（故障します → ＿＿＿）も、簡単な故障だったら自分で直せます。", "Ubah 故障します untuk pola 'meskipun mogok/rusak':", ["故障して", "故障した", "故障する", "故障し"], 0, "Vて + も = 故障しても (meskipun rusak)."],
      ["f4-15", "Konjugasi", "足が弱く（なります → ＿＿＿）まえに、いろいろな国を旅行したいです。", "Ubah なります sebelum まえに:", ["なった", "なって", "なる", "なり"], 2, "V(kamus) + まえに → なるまえに."],
      ["f4-16", "Kata Keterangan", "この本は とてもおもしろいので、［　］読みました。", "Pilih kata keterangan frekuensi ('berkali-kali'):", ["一度も", "何回も", "あまり", "まだ"], 1, "何回も (なんかいも) berarti 'berkali-kali' (kalimat positif)."],
      ["f4-17", "Kata Keterangan", "漢字は 難しいですから、［　］覚えることができません。", "Pilih kata keterangan yang selalu berpasangan dengan bentuk negatif ('tidak mudah / sulit sekali'):", ["ぜひ", "きっと", "なかなか", "もうすぐ"], 2, "なかなか + negatif berarti 'tidak kunjung / sulit sekali ~'."],
      ["f4-18", "Kata Keterangan", "A：お祭りはどうでしたか。\nB：［　］、熱があって行くことができませんでした。", "Pilih kata pembuka saat menyampaikan fakta sebenarnya ('sebenarnya...'):", ["たぶん", "きっと", "実は", "ぜひ"], 2, "実は (じつは) berarti 'sebenarnya / sejujurnya...'."],
      ["f4-19", "Ungkapan", "A：熱がありますから、これから病院へ行って帰ります。\nB：そうですか。［　］。", "Pilih ungkapan yang tepat untuk rekan yang sakit:", ["おかげさまで", "お大事に", "ごちそうさまでした", "かしこまりました"], 1, "お大事に (おだいじに) berarti 'semoga lekas sembuh / jaga kesehatan'."],
      ["f4-20", "Ungkapan", "A：来月 大阪に転勤します。［　］。\nB：どうぞお元気で。", "Pilih salam perpisahan kerja yang paling sopan:", ["そろそろ失礼します", "いろいろお世話になりました", "これからお世話になります", "ごめんください"], 1, "いろいろお世話になりました berarti 'terima kasih banyak atas segala bantuan selama ini' (saat pindah/berpisah)."],
    ]),
  },
];
