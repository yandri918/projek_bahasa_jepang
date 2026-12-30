import type {
  OfficialTryoutConfig,
  OfficialTryoutQuestion,
} from "@/lib/jlptOfficialScoring";

type CompactN3 = [
  string,
  "gengo" | "dokkai" | "choukai",
  string,
  string,
  string,
  [string, string, string, string],
  number,
  string,
  { contextJa?: string; audioScriptJa?: string; visualEmoji?: string; visualCaptionId?: string; showInfoTable?: boolean }?,
];

function buildN3(rows: CompactN3[]): OfficialTryoutQuestion[] {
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

const N3_QUESTIONS_CLEAN: OfficialTryoutQuestion[] = buildN3([
  // === SESI 1: GENGO CHISHIKI (25 SOAL) ===
  ["n3-g-01", "gengo", "問題1 漢字読み", "会議の【結果】は明日メールで連絡します。", "Cara baca kata【結果】adalah...", ["けっか", "けつか", "げっか", "けっが"], 0, "結果 dibaca けっか (hasil)."],
  ["n3-g-02", "gengo", "問題1 漢字読み", "自分の【意見】をはっきり言うことが大切です。", "Cara baca kata【意見】adalah...", ["いけん", "いげん", "いっけん", "きけん"], 0, "意見 dibaca いけん (pendapat)."],
  ["n3-g-03", "gengo", "問題1 漢字読み", "この薬は食後に飲むように【説明】されました。", "Cara baca kata【説明】adalah...", ["せつめい", "せいめい", "せつめん", "ぜつめい"], 0, "説明 dibaca せつめい (penjelasan)."],
  ["n3-g-04", "gengo", "問題1 漢字読み", "最近、野菜の【値段】が上がっています。", "Cara baca kata【値段】adalah...", ["ねだん", "ちだん", "ねたん", "めだん"], 0, "値段 dibaca ねだん (harga)."],
  ["n3-g-05", "gengo", "問題1 漢字読み", "あしたの試合で勝つために毎日【努力】しています。", "Cara baca kata【努力】adalah...", ["どりょく", "ぬりょく", "どうりょく", "とりょく"], 0, "努力 dibaca どりょく (usaha keras)."],

  ["n3-g-06", "gengo", "問題2 表記", "友だちと映画を見る【やくそく】をしました。", "Kanji untuk【やくそく】adalah...", ["約束", "約速", "薬束", "訳束"], 0, "約束 (やくそく) = janji."],
  ["n3-g-07", "gengo", "問題2 表記", "日本での生活にだいぶ【なれ】ました。", "Kanji untuk【なれ】adalah...", ["慣れ", "馴れ", "成れ", "鳴れ"], 0, "慣れる (なれる) = terbiasa."],
  ["n3-g-08", "gengo", "問題2 表記", "この仕事には高い【せきにん】がある。", "Kanji untuk【せきにん】adalah...", ["責任", "責人", "積任", "績任"], 0, "責任 (せきにん) = tanggung jawab."],
  ["n3-g-09", "gengo", "問題2 表記", "古いデータをすべて【ほぞん】しました。", "Kanji untuk【ほぞん】adalah...", ["保存", "保在", "補存", "歩存"], 0, "保存 (ほぞん) = menyimpan data/barang."],

  ["n3-g-10", "gengo", "問題3 文脈規定", "台風が近づいているので、屋外イベントは（　　　）になった。", "Pilih kata yang tepat untuk 'dibatalkan':", ["中止", "開始", "成功", "参加"], 0, "中止 (ちゅうし) = dibatalkan."],
  ["n3-g-11", "gengo", "問題3 文脈規定", "この店は味がよくて、近所で（　　　）が高い。", "Pilih kata yang tepat untuk 'reputasi/ulasan tinggi':", ["評判", "反省", "苦労", "後悔"], 0, "評判が高い = reputasinya sangat bagus."],
  ["n3-g-12", "gengo", "問題3 文脈規定", "パスポートの有効期限が来月で（　　　）しまう。", "Pilih kata kerja untuk 'habis masa berlaku':", ["切れて", "割れて", "折れて", "壊れて"], 0, "期限が切れる = masa berlaku habis."],
  ["n3-g-13", "gengo", "問題3 文脈規定", "長い間会っていなかった友だちに、駅で（　　　）会った。", "Pilih kata keterangan untuk 'secara kebetulan':", ["たまたま", "だんだん", "わざわざ", "ますます"], 0, "たまたま = secara kebetulan."],

  ["n3-g-14", "gengo", "問題4 言い換え類義", "会議の開始時間が【急に】変更された。", "Makna yang paling dekat dengan【急に】adalah...", ["突然", "徐々に", "すでに", "めったに"], 0, "急に = 突然 (tiba-tiba/mendadak)."],
  ["n3-g-15", "gengo", "問題4 言い換え類義", "この書類は今週中に【必ず】提出してください。", "Makna yang paling dekat dengan【必ず】adalah...", ["絶対に", "たぶん", "なるべく", "たまに"], 0, "必ず (wajib/pasti) ≈ 絶対に."],

  ["n3-g-16", "gengo", "問題5 用法", "Kata target: 【せっかく】", "Pilih kalimat yang menggunakan【せっかく】dengan BENAR:", ["せっかく予約したのに、熱が出て行けなくなった。", "せっかく雨が降っているので、傘を持っていこう。", "明日はせっかくテストがあるから寝ます。", "せっかく道に迷って遅刻した。"], 0, "せっかく dipakai untuk usaha/kesempatan berharga yang sayang jika gagal (〜のに)."],
  ["n3-g-17", "gengo", "問題5 用法", "Kata target: 【おかげで】", "Pilih kalimat yang menggunakan【おかげで】dengan BENAR:", ["先生のおかげで、N3に合格できました。", "台風のおかげで、電車が止まってしまった。", "風邪のおかげで、会社を休んだ。", "寝坊のおかげで、遅刻した。"], 0, "おかげで dipakai untuk sebab dengan akibat POSITIF (berkat ...)."],

  ["n3-g-18", "gengo", "問題6 文の文法1", "お忙しい（　　　）、わざわざ来てくださってありがとうございます。", "Pilih pola N3 untuk 'di tengah kesibukan Anda':", ["ところを", "ばかりに", "くせに", "ついでに"], 0, "お忙しいところを = di tengah waktu sibuk Anda."],
  ["n3-g-19", "gengo", "問題6 文の文法1", "日本の生活に慣れる（　　　）、毎日が楽しくなってきた。", "Pilih pola N3 untuk 'seiring dengan':", ["につれて", "かわりに", "せいで", "おかげで"], 0, "V-る + につれて = seiring dengan terbiasanya hidup di Jepang."],
  ["n3-g-20", "gengo", "問題6 文の文法1", "彼は日本に10年住んでいる（　　　）、日本の歴史をよく知っている。", "Pilih pola N3 untuk 'pantas saja / sesuai pengalamannya':", ["だけあって", "わりに", "どころか", "かわりに"], 0, "〜だけあって = pantas saja (sebanding dengan 10 tahun tinggal di Jepang)."],
  ["n3-g-21", "gengo", "問題6 文の文法1", "田中さんは体調が悪い（　　　）、今日は欠席した。", "Pilih pola N3 untuk menyatakan alasan formal:", ["ため", "のに", "ように", "ほど"], 0, "〜ため = karena (alasan formal)."],

  ["n3-g-22", "gengo", "問題7 ★ 文の組み立て", "スーパーへ行った ＿＿＿ ＿＿＿ ★ ＿＿＿ きた。", "Susun (1. 郵便局に / 2. 寄って / 3. ついでに / 4. 手紙を出して) lalu pilih posisi ★:", ["寄って", "ついでに", "郵便局に", "手紙を出して"], 0, "Urutan: スーパーへ行った [ついでに] [郵便局に] [★寄って] [手紙を出して] きた (Sekalian ke supermarket, mampir ke kantor pos mengirim surat)."],
  ["n3-g-23", "gengo", "問題7 ★ 文の組み立て", "このレストランは ＿＿＿ ＿＿＿ ★ ＿＿＿ とてもおいしい。", "Susun (1. わりに / 2. 値段が / 3. 料理が / 4. 安い) lalu pilih posisi ★:", ["わりに", "値段が", "安い", "料理が"], 0, "Urutan: このレストランは [値段が] [安い] [★わりに] [料理が] とてもおいしい (Dibandingkan harganya yang murah, masakannya sangat enak)."],

  ["n3-g-24", "gengo", "問題8 文章の文法 (1/2)", "Isian [ 24 ] yang paling tepat adalah...", "Pilih pola kontras yang tepat untuk [ 24 ]:", ["一方で", "そのため", "たとえば", "なぜなら"], 0, "一方で (di sisi lain) menghubungkan kelebihan dan kekurangan belanja online.", { contextJa: "最近、ネットショッピングを利用する人が増えている。家から出ずに24時間いつでも買えるのでとても便利だ。[ 24 ]、実物を手に取って確認できないため、届いてからサイズが合わないことに気づく [ 25 ]。" }],
  ["n3-g-25", "gengo", "問題8 文章の文法 (2/2)", "Isian [ 25 ] yang paling tepat adalah...", "Pilih penutup kalimat untuk 'terkadang terjadi hal seperti itu':", ["こともある", "はずがない", "わけにはいかない", "ばかりだ"], 0, "V-ることもある = kadang-kadang terjadi (ukuran tidak pas saat barang tiba).", { contextJa: "届いてからサイズが合わないことに気づく [ 25 ]。" }],

  // === SESI 2: DOKKAI (20 SOAL) ===
  // Tanbun (6)
  ["n3-d-01", "dokkai", "問題9 内容理解（短文）", "このお知らせで、会員が来月から気をつけなければならないことは何か。", "Apa yang harus diperhatikan anggota gym mulai bulan depan?", ["夜10時までに退館すること", "日曜日は休みになること", "タオルを自分で持参すること", "会費が2倍になること"], 0, "Jam tutup dimajukan dari 23:00 menjadi 22:00 mulai bulan depan.", { contextJa: "【スポーツジム営業時間変更のお知らせ】\n来月1日より、営業時間を午前7時〜午後10時に変更します（現在は午後11時まで）。午後10時までに退館をお願いいたします。" }],
  ["n3-d-02", "dokkai", "問題9 内容理解（短文）", "佐藤さんはどうしてメールを書いたのか。", "Mengapa Sato menulis email ini?", ["会議の日程変更を相談するため", "出張の感想を報告するため", "新しい社員を紹介するため", "資料の誤りを謝るため"], 0, "Sato meminta jadwal rapat tanggal 12 diganti ke tanggal 14 karena dinas luar kota.", { contextJa: "山本様 お疲れ様です。12日の打ち合わせですが、急に名古屋出張が入ってしまいました。14日の午後に変更していただけないでしょうか。佐藤" }],
  ["n3-d-03", "dokkai", "問題9 内容理解（短文）", "筆者は散歩についてどう考えているか。", "Apa pendapat penulis tentang jalan kaki santai?", ["考えを整理し、気分転換するのに役立つ", "毎日2時間以上歩かないと意味がない", "仕事が忙しいときはやめたほうがいい", "雨の日だけ効果がある"], 0, "Berjalan 20 menit membantu menjernihkan pikiran dan memunculkan ide baru.", { contextJa: "仕事で行き詰まったとき、机に向かい続けるよりも外に出て20分ほど散歩するほうがよい。体を動かすと気分が変わり、思わぬアイデアが浮かぶことがある。" }],
  ["n3-d-04", "dokkai", "問題9 内容理解（短文）", "この店で無料配送を利用するための条件は何か。", "Apa syarat untuk mendapat gratis ongkir di toko ini?", ["1回の買い物で合計5,000円以上買うこと", "会員登録をして100円払うこと", "平日の午前中に注文すること", "重い商品だけを選ぶこと"], 0, "Gratis ongkir berlaku untuk total belanja ≥ 5.000 yen dalam sekali transaksi.", { contextJa: "【配送サービス】1回のお買い上げ合計が5,000円以上の場合は配送料無料です。5,000円未満の場合は一律500円かかります。" }],
  ["n3-d-05", "dokkai", "問題9 内容理解（短文）", "この文章からわかることはどれか。", "Apa yang dapat disimpulkan dari catatan tentang menanam tomat?", ["水を与えすぎず、日当たりのよい場所で育てると甘くなる", "毎日大量の水をあげると一番甘くなる", "暗い部屋で育てたほうがよい", "ベランダでは育てることができない"], 0, "Tomat menjadi lebih manis di tempat cerah dan tidak terlalu banyak disiram.", { contextJa: "ベランダでミニトマトを育てるときは、日当たりのよい場所に置くことが大切だ。また、水をやりすぎると味が薄くなるので、土が乾いてから水をあげると甘くなる。" }],
  ["n3-d-06", "dokkai", "問題9 内容理解（短文）", "図書館の本を延長したい場合、どうすればいいか。", "Bagaimana cara memperpanjang peminjaman buku perpustakaan?", ["返却期限前にウェブサイトから手続きする（予約がない場合）", "期限が過ぎてから電話する", "必ず新しい本を1冊買う", "延長は一切できない"], 0, "Perpanjangan 1 minggu bisa dilakukan lewat web sebelum jatuh tempo jika tidak ada antrean reservasi.", { contextJa: "【貸出期間の延長】次の予約が入っていない本に限り、返却期限前であれば図書館のウェブサイトから1週間延長できます。" }],

  // Chuubun (6 = 2 teks × 3 soal)
  ["n3-d-07", "dokkai", "問題10 内容理解（中文A 1/3）", "筆者が自転車通勤を始めたきっかけは何だったか。", "Apa pemicu penulis mulai berangkat kerja naik sepeda?", ["満員電車のストレスを減らして運動不足も解消したかったから", "電車代が会社から出なくなったから", "会社が家のすぐ隣に引っ越したから", "医者に自転車を買うよう命じられたから"], 0, "Penulis ingin menghindari kereta penuh sesak sekaligus mengatasi kurang olahraga.", { contextJa: "半年前から、わたしは電車をやめて自転車で会社へ通うことにした。毎朝の満員電車に疲れていたし、運動不足も気になっていたからだ。\n最初の2週間は足が痛くて大変だったが、1か月ほどすると体力が付いて、朝の風がとても気持ちよく感じられるようになった。さらに、季節ごとに道端の花が変わることにも気づき、通勤時間が楽しみになった。雨の日だけはバスを使うが、これからも続けたいと思っている。" }],
  ["n3-d-08", "dokkai", "問題10 内容理解（中文A 2/3）", "自転車通勤を1か月続けた後、筆者にどんな変化があったか。", "Perubahan apa yang dirasakan penulis setelah 1 bulan bersepeda?", ["体力が付き、季節の花を楽しみながら通勤できるようになった", "足がますます痛くなって会社を休んだ", "毎日バスに乗るようになった", "通勤時間が3倍になった"], 0, "Stamina meningkat, angin pagi terasa segar, dan ia menikmati bunga musiman di sepanjang jalan.", { contextJa: "1か月ほどすると体力が付いて、朝の風がとても気持ちよく感じられるようになった。さらに、季節ごとに道端の花が変わることにも気づき、通勤時間が楽しみになった。" }],
  ["n3-d-09", "dokkai", "問題10 内容理解（中文A 3/3）", "雨の日、筆者はどうやって会社へ行くか。", "Saat hari hujan, naik apa penulis pergi ke kantor?", ["バスを使う", "雨合羽を着て自転車に乗る", "歩いて行く", "会社を休む"], 0, "Tertulis: 雨の日だけはバスを使う (khusus hari hujan naik bus).", { contextJa: "雨の日だけはバスを使うが、これからも続けたいと思っている。" }],

  ["n3-d-10", "dokkai", "問題10 内容理解（中文B 1/3）", "日本のコンビニが外国人観光客に人気の理由として書かれていないものはどれか。", "Manakah yang TIDAK disebutkan sebagai alasan konbini populer di kalangan turis?", ["店内で映画を無料で見られること", "24時間開いていて便利なこと", "おにぎりやスイーツの質が高いこと", "ATMやコピー機などサービスが豊富なこと"], 0, "Menonton film gratis tidak disebutkan dalam teks.", { contextJa: "日本のコンビニエンスストアは、24時間営業の便利さだけでなく、おにぎりや弁当、スイーツの味の良さでも外国人観光客から高く評価されている。さらに、ATMやコピー機、宅配便の受付など、生活に必要なサービスが一か所で利用できる点も魅力だ。\n一方で、深夜の人員確保やプラスチックごみの削減など、今後の課題も議論されている。" }],
  ["n3-d-11", "dokkai", "問題10 内容理解（中文B 2/3）", "コンビニの今後の課題として挙げられていることは何か。", "Tantangan masa depan apa yang disebutkan untuk konbini?", ["深夜の人員確保とプラスチックごみの削減", "おにぎりの種類を増やすこと", "店舗数を半分に減らすこと", "ATMを廃止すること"], 0, "Tantangannya adalah tenaga kerja shift malam (深夜の人員確保) dan pengurangan sampah plastik.", { contextJa: "一方で、深夜の人員確保やプラスチックごみの削減など、今後の課題も議論されている。" }],
  ["n3-d-12", "dokkai", "問題10 内容理解（中文B 3/3）", "この文章の全体のテーマとして最も適切なものはどれか。", "Judul/tema mana yang paling tepat untuk teks ini?", ["日本のコンビニの魅力と今後の課題", "おにぎりの歴史と作り方", "24時間営業を禁止する法律", "観光客が減っている理由"], 0, "Paragraf 1 membahas daya tarik konbini, paragraf 2 membahas tantangannya.", { contextJa: "（中文B全体のまとめ）" }],

  // Choubun (4 = 1 teks × 4 soal)
  ["n3-d-13", "dokkai", "問題11 内容理解（長文 1/4）", "筆者が留学当初に一番困ったことは何か。", "Hal apa yang paling menyulitkan penulis di awal masa studinya di Jepang?", ["教科書と違う自然な会話の速さや話し方についていけなかったこと", "日本の料理がまったく食べられなかったこと", "アパートが見つからなかったこと", "漢字を1文字も読めなかったこと"], 0, "Bahasa percakapan nyata mahasiswa Jepang jauh lebih cepat dan berbeda dari buku teks.", { contextJa: "わたしは3年前、日本の大学に留学した。来日前に国で2年間日本語を勉強していたので、日常会話は大丈夫だと思っていた。ところが実際に授業やサークルに参加してみると、日本人の学生が話すスピードがとても速く、教科書では習わなかった表現ばかりで、最初はほとんど聞き取れなかった。\n落ち込んでいたとき、日本語の先生から「全部を完璧に聞き取ろうとせず、キーワードだけつかんで、わからない言葉はその場で聞いてごらん」とアドバイスをもらった。それからは恥ずかしがらずに「それはどういう意味ですか」と質問するようにした。すると、日本の友だちも丁寧に教えてくれて、少しずつ会話が楽しくなってきた。\n今ではアルバイト先でお客さんと冗談を言えるまでになった。失敗を恐れず、わからないことを素直に聞く姿勢が一番の成長につながったと感じている。" }],
  ["n3-d-14", "dokkai", "問題11 内容理解（長文 2/4）", "日本語の先生は筆者にどんなアドバイスをしたか。", "Nasihat apa yang diberikan guru bahasa Jepang kepada penulis?", ["キーワードをつかみ、わからない言葉はその場で質問すること", "日本のドラマを毎日5時間見ること", "教科書を最初からもう一度暗記すること", "サークルをやめて部屋で一人で勉強すること"], 0, "Tangkap kata kunci dan langsung tanyakan kata yang tidak dipahami di tempat.", { contextJa: "「全部を完璧に聞き取ろうとせず、キーワードだけつかんで、わからない言葉はその場で聞いてごらん」" }],
  ["n3-d-15", "dokkai", "問題11 内容理解（長文 3/4）", "今の筆者の日本語力はどうなっているか。", "Bagaimana kemampuan bahasa Jepang penulis sekarang?", ["アルバイト先でお客さんと冗談を言えるほど上達した", "まだ授業の内容がまったくわからない", "質問するのが怖くて話せない", "国へ帰ることに決めた"], 0, "Sekarang sudah bisa bercanda dengan pelanggan di tempat kerja paruh waktu.", { contextJa: "今ではアルバイト先でお客さんと冗談を言えるまでになった。" }],
  ["n3-d-16", "dokkai", "問題11 内容理解（長文 4/4）", "筆者が一番の成長につながったと感じていることは何か。", "Menurut penulis, sikap apa yang paling mendorong kemajuannya?", ["失敗を恐れず、わからないことを素直に聞く姿勢", "2年間国で勉強したことだけ", "アルバイトを毎日10時間したこと", "辞書を常に持ち歩かないこと"], 0, "Sikap tidak takut salah dan jujur bertanya saat tidak mengerti.", { contextJa: "失敗を恐れず、わからないことを素直に聞く姿勢が一番の成長につながったと感じている。" }],

  // Jouhou Kensaku (4)
  ["n3-d-17", "dokkai", "問題12 情報検索 (1/4)", "平日の夜しか時間がない社会人が参加できるクラブはどれか。", "Lihat tabel klub komunitas: Klub mana yang bisa diikuti pekerja yang hanya luang malam hari kerja?", ["① 夜のランニングクラブ", "② 週末カメラ散歩", "③ 日本語おしゃべり会", "④ ボランティア清掃"], 0, "① Running Club diadakan Rabu malam 19:30–21:00.", { showInfoTable: true }],
  ["n3-d-18", "dokkai", "問題12 情報検索 (2/4)", "参加費が無料で、持ち物も特に必要ないクラブはどれか。", "Klub mana yang GRATIS dan tidak memerlukan barang bawaan khusus?", ["③ 日本語おしゃべり会", "① 夜のランニングクラブ", "② 週末カメラ散歩", "④ ボランティア清掃"], 0, "③ Nihongo Oshaberi-kai gratis dan tidak ada syarat barang bawaan (持ち物なし).", { showInfoTable: true }],
  ["n3-d-19", "dokkai", "問題12 情報検索 (3/4)", "② 週末カメラ散歩に参加したいが、カメラを持っていない人はどうすればいいか。", "Jika ingin ikut ② Foto Akhir Pekan tapi tidak punya kamera, apa pilihannya?", ["スマートフォンでも参加できる", "参加できない", "5,000円でカメラを買う必要がある", "見学だけならできる"], 0, "Catatan ②: スマホ参加もOK (boleh ikut pakai smartphone).", { showInfoTable: true }],
  ["n3-d-20", "dokkai", "問題12 情報検索 (4/4)", "④ ボランティア清掃に参加すると、会場で借りられるものは何か。", "Jika ikut ④ Aksi Bersih-Bersih, perlengkapan apa yang disediakan panitia?", ["軍手とごみ袋", "カメラと三脚", "運動靴とタオル", "お茶とお弁当"], 0, "Catatan ④: 軍手・ごみ袋は貸し出しあり (sarung tangan kerja & kantong sampah disediakan).", { showInfoTable: true }],

  // === SESI 3: CHOUKAI AUDIO TTS (15 SOAL) ===
  ["n3-c-01", "choukai", "問題1 課題理解", "女の人はこの後まず何をしますか。", "Apa yang akan dilakukan wanita itu PERTAMA KALI?", ["店長にシフト変更の連絡をする", "新しいユニフォームを洗う", "レジの締め作業をする", "アルバイトの面接に行く"], 0, "Ia akan menghubungi manajer toko dulu untuk minta tukar shift hari Sabtu.", { audioScriptJa: "男：今週の土曜日、バイト休めそう？\n女：うーん、代わりに山田くんが入ってくれるって言ってくれたから、これからまず店長に電話して確認してみるね。" }],
  ["n3-c-02", "choukai", "問題1 課題理解", "男の人は荷物をどうやって送ることにしましたか。", "Dengan cara apa pria itu memutuskan mengirim paketnya?", ["クール便（冷蔵）で送る", "普通の宅急便で送る", "郵便局から船便で送る", "自分で新幹線で運ぶ"], 0, "Karena isinya makanan segar/kue, staf menyarankan Cool Bin (berpendingin) dan pria setuju.", { audioScriptJa: "男：このケーキ、大阪の実家に送りたいんですが。\n店員：生菓子ですので、普通の便ではなく冷蔵のクール便をおすすめします。\n男：じゃあ、クール便でお願いします。" }],
  ["n3-c-03", "choukai", "問題1 課題理解", "学生はレポートをいつまでにどこへ出さなければなりませんか。", "Kapan dan ke mana mahasiswa harus mengumpulkan laporan?", ["金曜日の17時までにオンラインで提出する", "木曜日の授業で紙で出す", "来週月曜日に研究室へ持っていく", "メールに添付していつでも出す"], 0, "Dosen meminta laporan dikumpulkan online paling lambat Jumat jam 17:00.", { audioScriptJa: "先生：今度のレポートですが、紙ではなく大学のオンラインシステムから提出してください。締め切りは今週金曜日の午後5時です。" }],
  ["n3-c-04", "choukai", "問題1 課題理解", "二人は昼ごはんに何を食べることにしましたか。", "Apa yang akhirnya mereka pilih untuk makan siang?", ["駅前のそば屋", "新しいラーメン屋", "社員食堂のカレー", "コンビニの弁当"], 0, "Kedai ramen penuh antre panjang, jadi mereka pergi ke kedai soba depan stasiun.", { audioScriptJa: "男：新しくできたラーメン屋に行ってみない？\n女：さっき前を通ったら、すごく並んでいたよ。時間がないから駅前のそば屋にしない？\n男：そうだね、そうしよう。" }],

  ["n3-c-05", "choukai", "問題2 ポイント理解", "女の人はどうして新しいパソコンを買いましたか。", "Mengapa wanita itu membeli laptop baru?", ["古いパソコンの動きが遅くてバッテリーも持たなくなったから", "古いパソコンを電車に忘れたから", "会社から最新機種を買うよう言われたから", "ゲームをするために大きい画面が欲しかったから"], 0, "Laptop lamanya sudah lambat dan baterainya cepat habis.", { audioScriptJa: "男：あれ、パソコン新しくしたんだね。\n女：うん、前のは5年も使って動きが遅いし、バッテリーもすぐ切れちゃって、仕事にならなかったんだ。" }],
  ["n3-c-06", "choukai", "問題2 ポイント理解", "男の人が引っ越しで一番大変だったことは何ですか。", "Apa hal tersulit bagi pria itu saat pindahan?", ["市役所や銀行の住所変更の手続き", "重い家具を運ぶこと", "新しい部屋を探すこと", "友だちに手伝いを頼むこと"], 0, "Mengangkut barang dibantu jasa pindahan, yang paling repot adalah urus ganti alamat di balai kota & bank.", { audioScriptJa: "女：引っ越しお疲れ様！荷物運び、大変だったでしょ？\n男：荷物は業者に頼んだから楽だったんだけど、市役所とか銀行の住所変更の手続きが多くて一番大変だったよ。" }],
  ["n3-c-07", "choukai", "問題2 ポイント理解", "このイベントが中止になるのはどんなときですか。", "Dalam kondisi apa acara ini akan dibatalkan?", ["強い雨が降ったとき", "少し曇ったとき", "参加者が10人以上のとき", "風が弱いとき"], 0, "Hujan ringan tetap jalan, tetapi dibatalkan jika turun hujan deras (強い雨が降った場合).", { audioScriptJa: "係員：明日のハイキングですが、小雨なら予定通り行います。ただし、強い雨が降った場合は中止となりますので、朝7時にホームページをご確認ください。" }],
  ["n3-c-08", "choukai", "問題2 ポイント理解", "女の人はどうして料理教室に通い始めましたか。", "Mengapa wanita itu mulai ikut kelas memasak?", ["和食の基本をきちんと習ってレパートリーを増やしたかったから", "レストランのシェフになりたいから", "友だちに無料券をもらったから", "ダイエットのため"], 0, "Ia ingin belajar dasar masakan Jepang dengan benar agar variasi masakannya bertambah.", { audioScriptJa: "男：料理教室に通ってるんだって？\n女：うん、いつも同じメニューばかりになっちゃうから、和食の基本をきちんと習ってレパートリーを増やしたくて。" }],

  ["n3-c-09", "choukai", "問題3 概要理解", "男の人はこの話で何を勧めていますか。", "Apa yang disarankan pria tersebut dalam pembicaraan ini?", ["毎日短い時間でも声を出しながら音読を続けること", "1週間に1回だけ5時間まとめて勉強すること", "単語帳を黙って眺めること", "難しい小説だけを辞書なしで読むこと"], 0, "Ia menyarankan membaca nyaring (音読) meski 10 menit setiap hari secara rutin.", { audioScriptJa: "男：語学を伸ばすコツは、週末にまとめて勉強するより、毎日10分でもいいから声に出して音読を続けることです。口と耳を同時に使うと記憶に残りやすくなります。" }],
  ["n3-c-10", "choukai", "問題3 概要理解", "店の店長は新商品についてどう話していますか。", "Apa poin utama yang disampaikan manajer tentang produk baru ini?", ["砂糖を控えめにして健康志向のお客さん向けに開発した", "今までで一番甘いケーキにした", "値段を2倍に引き上げた", "冬の間だけ販売を中止する"], 0, "Produk baru dibuat rendah gula khusus bagi pelanggan yang peduli kesehatan.", { audioScriptJa: "店長：今月から発売する新しいプリンは、健康を気にするお客さんの声に応えて、砂糖をいつもの半分に抑えながらもコクのある味に仕上げました。" }],

  ["n3-c-11", "choukai", "問題4 発話表現", "会議に5分遅れてしまいました。入るとき何と言いますか。", "Apa yang kamu ucapkan saat terlambat 5 menit masuk ruang rapat?", ["遅れて申し訳ありません。", "お先に失礼します。", "ごちそうさまでした。", "いらっしゃいませ。"], 0, "遅れて申し訳ありません = Mohon maaf saya terlambat.", { visualEmoji: "⏰🚪", visualCaptionId: "Situasi: Terlambat 5 menit memasuki ruang rapat kantor.", audioScriptJa: "会議に少し遅れてしまいました。部屋に入るとき何と言いますか。" }],
  ["n3-c-12", "choukai", "問題4 発話表現", "電車の席を高齢の方に譲りたいです。何と言いますか。", "Apa yang kamu ucapkan saat menawarkan kursi kereta kepada lansia?", ["よろしければ、どうぞお座りください。", "ここに座ってもいいですか。", "早く立ってください。", "お疲れ様でした。"], 0, "よろしければ、どうぞお座りください = Jika berkenan, silakan duduk.", { visualEmoji: "🚃💺", visualCaptionId: "Situasi: Menawarkan tempat duduk di kereta kepada lansia.", audioScriptJa: "電車で年配の方に席を譲りたいです。何と言いますか。" }],

  ["n3-c-13", "choukai", "問題5 即時応答", "Dengarkan ucapan rekan kerja, lalu pilih balasan yang tepat:", "Pilih respons saat rekan kerja memuji presentasimu:", ["ありがとうございます。そう言っていただけて嬉しいです。", "はい、わたしが一番上手ですから。", "すみません、もうやりません。", "いいえ、どういたしまして。"], 0, "ありがとうございます。そう言っていただけて嬉しいです adalah respons sopan dan rendah hati.", { audioScriptJa: "女：さっきのプレゼン、すごくわかりやすかったですよ！" }],
  ["n3-c-14", "choukai", "問題5 即時応答", "Dengarkan pertanyaan, lalu pilih balasan yang tepat:", "Pilih balasan saat ditanya apakah sempat hadir rapat besok:", ["はい、調整して出席できるようにします。", "はい、昨日出席しました。", "いいえ、とても美味しかったです。", "はい、お大事にしてください。"], 0, "調整して出席できるようにします = Baik, saya akan atur jadwal agar bisa hadir.", { audioScriptJa: "男：明日の午後のミーティング、参加できそう？" }],
  ["n3-c-15", "choukai", "問題5 即時応答", "Dengarkan ucapan, lalu pilih balasan yang tepat:", "Pilih balasan saat seseorang berkata mereka akan pulang kampung minggu depan:", ["いいですね。気をつけて行ってらっしゃい。", "おかえりなさい。大変でしたね。", "おめでとうございます。", "おじゃましました。"], 0, "気をつけて行ってらっしゃい = Hati-hati di jalan / selamat berangkat.", { audioScriptJa: "女：来週、久しぶりに国へ帰るんです。" }],
]);

export const JLPT_N3_TRYOUT_CONFIG: OfficialTryoutConfig = {
  level: 3,
  title: "Tryout JLPT N3 Lengkap (60 Soal · 3 Seksi × 60 = 180)",
  subtitle:
    "Simulasi JLPT N3 (100% soal orisinal): 25 soal Pengetahuan Bahasa (Huruf dan Kosakata & Tata Bahasa ★), 20 soal Membaca (Tanbun, Chuubun, Choubun, Tabel Info), dan 15 soal Menyimak Audio TTS ja-JP.",
  storageKey: "ai_sensei_jlpt_n3_tryout_best_v1",
  durationMinutes: 140,
  passTotal: 95,
  scoringMode: "three_bucket_60_60_60",
  infoTableTitle: "地域コミュニティクラブ案内 (Tabel Info Klub Komunitas)",
  infoTableHeaders: ["クラブ名", "日時", "場所", "参加費", "備考"],
  infoTableRows: [
    { col1: "① 夜のランニングクラブ", col2: "毎週水曜 19:30〜21:00", col3: "中央公園", col4: "無料", col5: "運動靴・飲み物持参" },
    { col1: "② 週末カメラ散歩", col2: "第1・3土曜 10:00〜12:00", col3: "駅前集合", col4: "500円", col5: "スマホ参加もOK" },
    { col1: "③ 日本語おしゃべり会", col2: "毎週日曜 14:00〜16:00", col3: "市民センター", col4: "無料", col5: "持ち物なし・予約不要" },
    { col1: "④ ボランティア清掃", col2: "第2日曜 09:00〜10:30", col3: "川沿い広場", col4: "無料", col5: "軍手・ごみ袋は貸し出しあり" },
  ],
  sessions: [
    { id: "gengo", title: "Sesi 1 · Huruf dan Kosakata & Tata Bahasa", shortTitle: "言語知識", jpTitle: "文字・語彙・文法", startIndex: 0, count: 25 },
    { id: "dokkai", title: "Sesi 2 · Membaca (Bacaan)", shortTitle: "読解", jpTitle: "短文・中文・長文・情報", startIndex: 25, count: 20 },
    { id: "choukai", title: "Sesi 3 · Menyimak (Audio)", shortTitle: "聴解", jpTitle: "課題・ポイント・概要・即時", startIndex: 45, count: 15 },
  ],
  questions: N3_QUESTIONS_CLEAN,
};
