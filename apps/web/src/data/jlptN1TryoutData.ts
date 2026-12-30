import type {
  OfficialTryoutConfig,
  OfficialTryoutQuestion,
} from "@/lib/jlptOfficialScoring";

type CompactN1 = [
  string,
  "gengo" | "dokkai" | "choukai",
  string,
  string,
  string,
  [string, string, string, string],
  number,
  string,
  { contextJa?: string; audioScriptJa?: string; showInfoTable?: boolean }?,
];

function buildN1(rows: CompactN1[]): OfficialTryoutQuestion[] {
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

const N1_QUESTIONS: OfficialTryoutQuestion[] = buildN1([
  // === SESI 1: GENGO CHISHIKI N1 (25 SOAL) ===
  // Mondai 1: Kanji Yomi (5)
  ["n1-g-01", "gengo", "問題1 漢字読み", "安全管理のルールを全社で【徹底】することにした。", "Cara baca kata【徹底】adalah...", ["てってい", "てつてい", "せってい", "てつだい"], 0, "徹底 dibaca てってい (menerapkan secara menyeluruh/ketat)."],
  ["n1-g-02", "gengo", "問題1 漢字読み", "災害発生時には【迅速】な情報共有が不可欠である。", "Cara baca kata【迅速】adalah...", ["じんそく", "しんそく", "じゅんそく", "しゅんそく"], 0, "迅速 dibaca じんそく (cepat dan tanggap)."],
  ["n1-g-03", "gengo", "問題1 漢字読み", "新制度の導入により、規制が大幅に【緩和】された。", "Cara baca kata【緩和】adalah...", ["かんわ", "だんわ", "えんわ", "なんわ"], 0, "緩和 dibaca かんわ (pelonggaran / peredaan)."],
  ["n1-g-04", "gengo", "問題1 漢字読み", "気候変動の影響は近年ますます【顕著】になっている。", "Cara baca kata【顕著】adalah...", ["けんちょ", "げんちょ", "けんしゃ", "せんちょ"], 0, "顕著 dibaca けんちょ (sangat nyata / mencolok)."],
  ["n1-g-05", "gengo", "問題1 漢字読み", "現場の実態を正確に【把握】したうえで対策を練る。", "Cara baca kata【把握】adalah...", ["はあく", "ばあく", "はくあく", "はいあく"], 0, "把握 dibaca はあく (memahami / menguasai situasi secara akurat)."],

  // Mondai 2: Bunmyaku Kitei (5)
  ["n1-g-06", "gengo", "問題2 文脈規定", "行き詰まった交渉の現状を（　　　）ため、新たな妥協案を提示した。", "Pilih kata kerja N1 untuk 'memecahkan kebuntuan':", ["打開する", "踏襲する", "黙認する", "網羅する"], 0, "打開する (だかいする) = memecahkan kebuntuan / mencari terobosan."],
  ["n1-g-07", "gengo", "問題2 文脈規定", "前回の調査結果を（　　　）、次期計画の目標値を修正した。", "Pilih kata kerja N1 untuk 'berdasarkan / mempertimbangkan':", ["踏まえて", "そびえて", "さかのぼって", "ほどこして"], 0, "〜を踏まえて (ふまえて) = dengan mempertimbangkan/berlandaskan hasil sebelumnya."],
  ["n1-g-08", "gengo", "問題2 文脈規定", "国際会議を円滑に進めるには、高度な通訳の存在が（　　　）だ。", "Pilih kata sifat-na N1 untuk 'mutlak diperlukan / tak tergantikan':", ["不可欠", "無頓着", "曖昧", "煩雑"], 0, "不可欠 (ふかけつ) = sangat penting / mutlak diperlukan."],
  ["n1-g-09", "gengo", "問題2 文脈規定", "資金調達が難航し、大型開発プロジェクトは途中で（　　　）してしまった。", "Pilih kata kerja N1 untuk 'macet / terhenti di tengah jalan':", ["頓挫", "浸透", "躍進", "締結"], 0, "頓挫する (とんざする) = terhenti/gagal di tengah jalan."],
  ["n1-g-10", "gengo", "問題2 文脈規定", "製品に対する消費者の不安を（　　　）ため、品質データを全面公開した。", "Pilih kata kerja N1 untuk 'menghapus tuntas (keraguan/citra buruk)':", ["払拭する", "誇張する", "誘発する", "蓄積する"], 0, "払拭する (ふっしょくする) = menghilangkan sepenuhnya (keraguan/kekhawatiran)."],

  // Mondai 3: Iikae Ruigi (3)
  ["n1-g-11", "gengo", "問題3 言い換え類義", "この実験の成功確率は【極めて】低いと言わざるを得ない。", "Makna yang paling dekat dengan【極めて】adalah...", ["この上なく", "いくぶん", "おおむね", "かろうじて"], 0, "極めて (きわめて) = sangat luar biasa / この上なく."],
  ["n1-g-12", "gengo", "問題3 言い換え類義", "報告書の要点を【簡潔に】まとめてください。", "Makna yang paling dekat dengan【簡潔に】adalah...", ["短くわかりやすく", "長々と詳しく", "感情を込めて", "順番を逆にして"], 0, "簡潔に (かんけつに) = secara ringkas dan jelas."],
  ["n1-g-13", "gengo", "問題3 言い換え類義", "新システムへの移行は来年春にかけて【漸次】進められる予定だ。", "Makna yang paling dekat dengan【漸次】adalah...", ["少しずつ順を追って", "一気にその日のうちに", "突然予告なしに", "まったく行われずに"], 0, "漸次 (ぜんじ) = secara bertahap / sedikit demi sedikit."],

  // Mondai 4: Youhou (3)
  ["n1-g-14", "gengo", "問題4 用法", "Kata target: 【圧倒的】", "Pilih kalimat yang menggunakan【圧倒的】dengan BENAR:", ["その選手は圧倒的な実力差を見せて優勝した。", "今朝は圧倒的に少しだけ雨が降った。", "このペンは圧倒的に100円で買える。", "机の上に圧倒的な消しゴムが置いてある。"], 0, "圧倒的 (あっとうてき) = sangat dominan / mengungguli jauh sekali."],
  ["n1-g-15", "gengo", "問題4 用法", "Kata target: 【おろそか】", "Pilih kalimat yang menggunakan【おろそか】dengan BENAR:", ["仕事が忙しくても、健康管理をおろそかにしてはいけない。", "このスープはとてもおろそかな味がする。", "駅までおろそかに走って電車に間に合った。", "新しいパソコンはとてもおろそかに動く。"], 0, "おろそかにする = melalaikan / menyepelekan hal penting (kesehatan, belajar, dll.)."],
  ["n1-g-16", "gengo", "問題4 用法", "Kata target: 【露骨】", "Pilih kalimat yang menggunakan【露骨】dengan BENAR:", ["彼は自分の提案が却下されると、露骨に不機嫌な表情を見せた。", "この庭には露骨な花がきれいに咲いている。", "図書館は露骨に静かなので勉強しやすい。", "明日は露骨に晴れるという予報だ。"], 0, "露骨 (ろこつ) = terang-terangan / blak-blakan tanpa disembunyikan (sering bernuansa negatif)."],

  // Mondai 5: Bunpou N1 (5)
  ["n1-g-17", "gengo", "問題5 文の文法1", "記録的な大雪のため、イベントは中止（　　　）。", "Pilih pola N1 untuk 'terpaksa dibatalkan':", ["を余儀なくされた", "を皮切りに", "にかたくない", "をおいてほかにない"], 0, "〜を余儀なくされる (よぎなくされる) = terpaksa mengalami/melakukan karena keadaan memaksa."],
  ["n1-g-18", "gengo", "問題5 文の文法1", "東京公演（　　　）、全国10都市でコンサートツアーが開催される。", "Pilih pola N1 untuk 'dimulai dari ... lalu meluas ke ...':", ["を皮切りに", "をよそに", "にひきかえ", "ともあろう"], 0, "〜を皮切りに (かわきりに) = diawali dari (konser Tokyo) lalu berlanjut ke kota-kota lain."],
  ["n1-g-19", "gengo", "問題5 文の文法1", "このデータを見る限り、計画の見直しは避けられないと言わ（　　　）。", "Pilih pola N1 untuk 'mau tidak mau harus dikatakan':", ["ざるを得ない", "ずにはおかない", "ないまでも", "べくもない"], 0, "V-ざるを得ない = mau tidak mau harus (mengatakan/melakukan)."],
  ["n1-g-20", "gengo", "問題5 文の文法1", "プロの世界（　　　）、わずかなミスが勝敗を大きく左右する。", "Pilih pola N1 untuk 'jika sudah menyangkut level tinggi/khusus':", ["ともなると", "とあって", "ならではの", "ごときに"], 0, "〜ともなると = kalau sudah sampai tingkat (dunia profesional), maka wajar terjadi hal serius."],
  ["n1-g-21", "gengo", "問題5 文の文法1", "周囲の反対（　　　）、彼は自分の信念を貫いて起業した。", "Pilih pola N1 untuk 'tanpa memedulikan tentangan sekitar':", ["をよそに", "に即して", "をもって", "にかまけて"], 0, "〜をよそに = tanpa mengindahkan / mengabaikan reaksi atau kekhawatiran orang sekitar."],

  // Mondai 6: ★ Susun Kalimat N1 (2)
  ["n1-g-22", "gengo", "問題6 ★ 文の組み立て", "どれほど優れた技術であっても、使う人の倫理観 ＿＿＿ ＿＿＿ ★ ＿＿＿ なりかねない。", "Susun (1. 次第では / 2. 社会に / 3. 大きな危険を / 4. もたらす道具にも) lalu pilih posisi ★:", ["大きな危険を", "次第では", "社会に", "もたらす道具にも"], 0, "Urutan: 倫理観 [次第では] [社会に] [★大きな危険を] [もたらす道具にも] なりかねない (Tergantung etika penggunanya, bisa menjadi alat yang membawa bahaya besar bagi masyarakat)."],
  ["n1-g-23", "gengo", "問題6 ★ 文の組み立て", "長年の努力が実を結んだ ＿＿＿ ＿＿＿ ★ ＿＿＿ 想像に難くない。", "Susun (1. いかばかり / 2. 喜びは / 3. かと / 4. ときの) lalu pilih posisi ★:", ["いかばかり", "ときの", "喜びは", "かと"], 0, "Urutan: 実を結んだ [ときの] [喜びは] [★いかばかり] [かと] 想像に難くない (Tidak sulit membayangkan betapa besarnya kebahagiaan saat usaha bertahun-tahun membuahkan hasil)."],

  // Mondai 7: Cloze N1 (2)
  ["n1-g-24", "gengo", "問題7 文章の文法 (1/2)", "Isian [ 24 ] yang paling tepat adalah...", "Pilih kata sambung N1 untuk 'sebagai konsekuensi dari itu':", ["その結果", "もっとも", "さもなくば", "すくなくとも"], 0, "その結果 menghubungkan fenomena urbanisasi dengan dampak sepinya desa.", { contextJa: "地方から都市部への人口流出が長年続いている。[ 24 ]、地域社会の担い手が不足し、伝統行事の維持すら困難になる自治体が増えている。今後は移住支援にとどまらず、関係人口を増やす柔軟な施策が求められている [ 25 ]。" }],
  ["n1-g-25", "gengo", "問題7 文章の文法 (2/2)", "Isian [ 25 ] yang paling tepat untuk menutup paragraf editorial:", "Pilih penutup kalimat N1 ('dapat dikatakan demikian'):", ["と言えよう", "にすぎない", "どころではない", "はずがない"], 0, "〜と言えよう (bentuk formal dari と言えるだろう = dapat dikatakan bahwa kebijakan fleksibel sangat dibutuhkan).", { contextJa: "柔軟な施策が求められている [ 25 ]。" }],

  // === SESI 2: DOKKAI N1 (20 SOAL) ===
  // Tanbun (5)
  ["n1-d-01", "dokkai", "問題8 内容理解（短文）", "筆者が最も主張したいことは何か。", "Apa argumen utama penulis dalam esai singkat ini?", ["効率化ばかりを追求すると、偶発的な発見や創造の余白が失われる危険がある", "無駄な時間はすべて機械に任せて完全にゼロにすべきだ", "創造性は厳格なタイムスケジュールの中からしか生まれない", "現代人はもっと作業スピードを上げるべきだ"], 0, "Penulis memperingatkan bahwa obsesi menghilangkan semua 'ketidakefisienan' justru mematikan ruang bagi penemuan tak terduga (余白).", { contextJa: "あらゆる業務の効率化が進む現代では、「無駄」を徹底的に排除することが善とされる。しかし、歴史を振り返れば、革新的な発想の多くは一見無駄に思える試行錯誤や寄り道から生まれてきた。効率の追求が、かえって創造の余白を奪っているのではないか。" }],
  ["n1-d-02", "dokkai", "問題8 内容理解（短文）", "この通知で、助成金を申請する団体が特に注意すべき点は何か。", "Apa hal yang perlu diperhatikan pendaftar hibah ini?", ["締め切り直前はアクセスが集中するため、早めの提出が推奨されている", "郵送とオンラインの両方で二重提出しなければならない", "締め切り後に書類の不備を修正しても受理される", "前年度に採択された団体は申請できない"], 0, "Pemberitahuan menekankan pendaftaran hanya online dan disarankan lebih awal karena lonjakan trafik menjelang tenggat, serta berkas tak lengkap tidak diterima.", { contextJa: "【助成金申請に関するご注意】本年度より申請はオンライン限定となります。締め切り当日はサーバーへのアクセス集中が予想されるため、余裕をもって手続きを完了してください。なお、締切後の書類差し替えや不備の補正には一切応じられません。" }],
  ["n1-d-03", "dokkai", "問題8 内容理解（短文）", "筆者は「専門家の言葉」についてどのように述べているか。", "Apa pendapat penulis tentang penggunaan istilah pakar?", ["専門外の人にも伝わる平易な表現に言い換える努力が不可欠である", "専門用語を多用するほど信頼性が高まるのでそのまま使うべきだ", "一般市民に専門知識を理解してもらうことは不可能である", "専門家は一般向けの講演を控えるべきだ"], 0, "Pakar tidak cukup hanya menguasai disiplin ilmunya; mereka perlu menerjemahkan istilah teknis agar dipahami publik.", { contextJa: "専門知識を持つ者ほど、無意識のうちに難解な術語を並べてしまいがちだ。だが、社会的な合意形成が求められる場面では、専門外の聴衆にも本質が伝わるよう言葉を翻訳する力こそが、真の専門性の一部と言える。" }],
  ["n1-d-04", "dokkai", "問題8 内容理解（短文）", "この文章の内容と合致するものはどれか。", "Pernyataan mana yang sesuai dengan teks tentang arsip digital?", ["デジタルデータは劣化しにくいが、再生技術の変化により読めなくなる恐れがある", "紙の文書よりもデジタルデータのほうが常に永久保存に適している", "古い記録媒体は最新のパソコンでも問題なく読み取れる", "データの保存にはフォーマットの更新は不要である"], 0, "Meski data digital tidak lapuk seperti kertas, perubahan perangkat/format bisa membuatnya tak terbaca tanpa migrasi berkala.", { contextJa: "紙の資料は経年劣化を免れないが、デジタルデータであれば永久に残ると思われがちだ。ところが実際には、記憶媒体の寿命やファイル形式の陳腐化によって、数十年前のデータが読み出せなくなる「デジタルの暗黒時代」が懸念されている。" }],
  ["n1-d-05", "dokkai", "問題8 内容理解（短文）", "筆者が考える「良い聞き手」の条件は何か。", "Menurut penulis, apa ciri pendengar yang baik?", ["すぐに結論や助言を押しつけず、相手の言葉の背景をじっくり受け止めること", "相手の話の矛盾点を即座に指摘して正すこと", "自分の成功体験をたくさん語って励ますこと", "相手の話を途中で要約して会話を早く終わらせること"], 0, "Pendengar yang baik menahan diri untuk tidak langsung memberi solusi, melainkan memberi ruang agar lawan bicara menata pikirannya sendiri.", { contextJa: "相談を受けたとき、善意からすぐに解決策を提示してしまう人は多い。しかし、相手が本当に求めているのは正解の押しつけではなく、自分の気持ちを整理するまで黙って寄り添ってくれる存在であることが多い。" }],

  // Chuubun (6 = 2 teks × 3 soal)
  ["n1-d-06", "dokkai", "問題9 内容理解（中文A 1/3）", "筆者は生成AIの導入によって人間の役割がどう変わると述べているか。", "Menurut penulis, bagaimana peran manusia berubah akibat adopsi AI generatif?", ["定型的な作業から解放される一方、出力の妥当性を判断し責任を負う力がより重くなる", "人間の判断力はまったく不要になり、すべてAIが責任を負う", "定型的な作業が以前より増える", "AIの進化によって専門知識の学習は意味がなくなる"], 0, "AI mengambil alih pekerjaan rutin, tetapi manusia makin dituntut mampu memverifikasi kebenaran output dan memikul tanggung jawab.", { contextJa: "生成AIの急速な普及により、文章作成やデータ整理といった定型業務の多くが自動化されつつある。一見すると人間の負担が大幅に軽減されるように思えるが、そこには逆説的な課題が潜んでいる。\nAIは膨大な情報からもっともらしく答えを生成するものの、事実誤認や偏りを含む可能性を完全には排除できない。したがって、人間にはAIの出力をうのみにせず、その妥当性を批判的に検証し、最終的な判断と責任を引き受ける高度なリテラシーが求められる。基礎的な思考力を鍛える訓練を怠れば、AIを使いこなすどころか、AIに判断を委ねるだけの受け身な存在になりかねない。" }],
  ["n1-d-07", "dokkai", "問題9 内容理解（中文A 2/3）", "筆者が「逆説的な課題」と呼んでいるものは何か。", "Apa yang disebut penulis sebagai 'tantangan paradoks'?", ["業務が楽になるはずなのに、かえって人間に高度な検証力と責任が求められる点", "AIの料金が高すぎて企業が使えない点", "AIが文章を1文字も書けない点", "人間がAIより速く計算できるようになる点"], 0, "Meski AI meringankan tugas rutin, manusia justru menghadapi tuntutan literasi kritis dan tanggung jawab yang lebih tinggi.", { contextJa: "一見すると人間の負担が大幅に軽減されるように思えるが、そこには逆説的な課題が潜んでいる。" }],
  ["n1-d-08", "dokkai", "問題9 内容理解（中文A 3/3）", "基礎的な思考力の訓練を怠るとどうなると筆者は警告しているか。", "Apa peringatan penulis jika manusia melalaikan latihan berpikir dasar?", ["AIを使いこなせず、判断をAI任せにする受け身な存在になってしまう", "AIの性能が自動的に低下する", "定型業務を二度と自動化できなくなる", "事実誤認が完全に消滅する"], 0, "Manusia tidak akan menguasai AI, melainkan menjadi pasif dan menyerahkan keputusan sepenuhnya pada AI.", { contextJa: "基礎的な思考力を鍛える訓練を怠れば、AIを使いこなすどころか、AIに判断を委ねるだけの受け身な存在になりかねない。" }],

  ["n1-d-09", "dokkai", "問題9 内容理解（中文B 1/3）", "従来の都市計画に対する筆者の批判点は何か。", "Apa kritik penulis terhadap tata kota konvensional?", ["自動車の通行効率を優先するあまり、歩行者が立ち止まって交流する空間が削られたこと", "公園が多すぎて道路が全く作られなかったこと", "商業施設が少なすぎたこと", "建物の高さ制限が厳しすぎたこと"], 0, "Tata kota lama terlalu mengutamakan kelancaran mobil sehingga mengorbankan ruang publik bagi pejalan kaki.", { contextJa: "20世紀の都市計画は、自動車による移動の速さと効率を最優先に設計されてきた。その結果、道路は拡幅されたものの、人々が気軽に腰を下ろして語らう広場や歩道は縮小し、街からにぎわいが失われた地域も少なくない。\n近年、世界各地で車線を減らして歩行者専用空間や緑地を増やす「ウォーカブル・シティ」の試みが注目されている。単に環境負荷を下げるだけでなく、偶然の出会いや地域への愛着を育む場を取り戻すことが、持続可能な都市再生の核心なのである。" }],
  ["n1-d-10", "dokkai", "問題9 内容理解（中文B 2/3）", "「ウォーカブル・シティ」の取り組みの目的として文章に述べられているものはどれか。", "Tujuan apa yang disebutkan untuk konsep 'Walkable City'?", ["環境負荷の低減に加え、人々の交流や街への愛着を育む場を取り戻すこと", "すべての自動車の販売を法律で禁止すること", "高層ビルを解体して農地に戻すこと", "観光客の入場を有料化すること"], 0, "Selain mengurangi beban lingkungan, konsep ini menghidupkan kembali ruang interaksi dan rasa memiliki warga terhadap kota.", { contextJa: "単に環境負荷を下げるだけでなく、偶然の出会いや地域への愛着を育む場を取り戻すことが、持続可能な都市再生の核心なのである。" }],
  ["n1-d-11", "dokkai", "問題9 内容理解（中文B 3/3）", "この文章の結論として最もふさわしいものはどれか。", "Kesimpulan mana yang paling tepat untuk teks B?", ["持続可能な都市再生には、人中心の交流空間を再構築することが重要である", "自動車の速度をさらに上げる道路工事を優先すべきである", "都市の広場は管理費がかかるため縮小すべきである", "20世紀の都市計画はすべての面で完璧だった"], 0, "Inti regenerasi kota berkelanjutan adalah mengembalikan ruang interaksi berpusat pada manusia.", { contextJa: "（中文B全体のまとめ）" }],

  // Tougou Rikai N1 (3 soal)
  ["n1-d-12", "dokkai", "問題10 統合理解 (A・B比較 1/3)", "週休3日制の導入について、文章Aと文章Bの立場の違いはどれか。", "Apa perbedaan posisi Teks A dan Teks B tentang sistem kerja 4 hari/minggu?", ["Aは生産性向上と人材確保の利点を強調し、Bは業種による格差や業務圧縮の負担を懸念している", "Aは反対しており、Bは全面賛成している", "AもBも給与削減が最善策だと主張している", "AもBも介護・医療業界にしか導入できないと述べている"], 0, "Teks A menyoroti manfaat produktivitas & retensi talenta, sedangkan Teks B menyoroti ketimpangan sektor & beban pemadatan kerja.", { contextJa: "【文章A】週休3日制は、社員の心身の回復を促すだけでなく、限られた時間で成果を出そうとする意識を高め、結果的に生産性の向上につながる。育児や学び直しとの両立もしやすくなり、優秀な人材を惹きつける切り札となる。\n【文章B】週休3日制は一見理想的だが、医療・小売など対面サービス業では人員を増やさずに導入することが難しい。また、5日分の業務を4日に詰め込むことで1日の労働が過密化し、かえって疲労が蓄積する懸念もある。一律の導入ではなく、職種に応じた柔軟な設計が不可欠だ。" }],
  ["n1-d-13", "dokkai", "問題10 統合理解 (A・B比較 2/3)", "文章Bが指摘する週休3日制の懸念点として正しいものはどれか。", "Kekhawatiran apa yang disampaikan Teks B?", ["対面サービス業での導入が難しく、4日間に業務が集中して疲労が増す恐れがあること", "社員が学び直しをする時間がなくなること", "優秀な人材が応募しなくなること", "企業の光熱費が急増すること"], 0, "Sektor layanan tatap muka sulit menerapkan tanpa tambahan staf, dan pemadatan kerja 5 hari ke 4 hari bisa memicu kelelahan.", { contextJa: "（上記文章B参照）" }],
  ["n1-d-14", "dokkai", "問題10 統合理解 (A・B比較 3/3)", "文章Aと文章Bを踏まえ、今後の働き方改革に必要な視点は何か。", "Berdasarkan kedua teks, prinsip apa yang diperlukan untuk reformasi jam kerja?", ["生産性向上の利点を生かしつつ、業種や業務量に応じた無理のない制度設計を行うこと", "すべての企業に法律で同じ週休3日制を強制すること", "週休3日制の議論を一切やめること", "対面サービス業をすべて廃止すること"], 0, "Menggabungkan manfaat efisiensi (A) dengan desain fleksibel sesuai karakteristik industri (B).", { contextJa: "（文章A・Bの統合）" }],

  // Shuchou Rikai / Argumen Panjang (3 soal)
  ["n1-d-15", "dokkai", "問題11 主張理解（長文 1/3）", "SNS時代の情報空間について、筆者が問題視している現象は何か。", "Fenomena apa yang dikritik penulis tentang ruang informasi era media sosial?", ["自分の意見に近い情報ばかりが表示され、異なる視点に触れる機会が失われること", "インターネット上の情報量が極端に減っていること", "ニュース記事がすべて有料化されたこと", "若者がSNSをまったく使わなくなったこと"], 0, "Algoritma cenderung menyajikan informasi yang selaras dengan keyakinan pengguna (filter bubble) sehingga perspektif berbeda menghilang.", { contextJa: "現代のSNSでは、利用者の閲覧履歴を分析するアルゴリズムが発達し、自分の好みや意見に合致する情報が優先的に表示されるようになった。心地よい空間である一方、異なる価値観や批判的な意見に触れる機会が減り、社会全体の分断を深める要因になっていると指摘されている。\nこうした環境で求められるのが「情報リテラシー」だが、それは単に偽ニュースを見抜く技術にとどまらない。自分が無意識のうちに偏った情報に囲まれている可能性を自覚し、あえて異なる立場の主張にも耳を傾ける態度こそが、民主的な議論を支える土台となる。学校教育においても、正解を一つだけ覚える訓練ではなく、複数の情報源を比較検討して自分の見解を築く学びへと転換する必要がある。" }],
  ["n1-d-16", "dokkai", "問題11 主張理解（長文 2/3）", "筆者が定義する「情報リテラシー」の核心は何か。", "Apa inti 'literasi informasi' menurut penulis?", ["自分の情報の偏りを自覚し、異なる立場の意見にも意識的に耳を傾ける態度", "偽ニュースを自動削除するソフトを開発する技術", "SNSのアカウントをすべて削除すること", "教科書の正解を暗記する能力"], 0, "Bukan sekadar mendeteksi hoaks, melainkan menyadari bias informasi diri sendiri dan mau mendengarkan sudut pandang berbeda.", { contextJa: "自分が無意識のうちに偏った情報に囲まれている可能性を自覚し、あえて異なる立場の主張にも耳を傾ける態度こそが、民主的な議論を支える土台となる。" }],
  ["n1-d-17", "dokkai", "問題11 主張理解（長文 3/3）", "学校教育に対して筆者が提言していることは何か。", "Apa rekomendasi penulis untuk pendidikan sekolah?", ["複数の情報源を比較検討し、自ら見解を組み立てる学びへ転換すべきだ", "デジタル機器の使用を全面禁止すべきだ", "単一の正解を速く暗記するテストを増やすべきだ", "議論の授業を減らして講義中心にすべきだ"], 0, "Beralih dari hafalan satu jawaban benar ke pembelajaran membandingkan banyak sumber untuk membangun argumen sendiri.", { contextJa: "複数の情報源を比較検討して自分の見解を築く学びへと転換する必要がある。" }],

  // Jouhou Kensaku N1 (3 soal)
  ["n1-d-18", "dokkai", "問題12 情報検索 (1/3)", "日本語能力試験N1を取得している大学院生（修士課程）が、返済不要で月額10万円以上受け取れる奨学金はどれか。", "Lihat tabel beasiswa: Mahasiswa S2 ber-N1 ingin beasiswa hibah (tanpa cicil kembali) ≥ 100.000 yen/bulan. Mana yang cocok?", ["② 未来研究フェローシップ", "① 国際交流奨学金", "③ 地域イノベーション貸与型", "④ 短期学会派遣助成"], 0, "② adalah hibah (給付) 120.000 yen/bulan untuk S2/S3 dengan syarat N1. ③ adalah pinjaman (貸与).", { showInfoTable: true }],
  ["n1-d-19", "dokkai", "問題12 情報検索 (2/3)", "④ 短期学会派遣助成に申し込むために必要な条件は何か。", "Apa syarat wajib mendaftar ④ Bantuan Konferensi Singkat?", ["国際学会での発表が採択されていること", "日本語能力試験N1の証明書があること", "卒業後に返還契約を結ぶこと", "学部1年生であること"], 0, "Catatan ④: 国際学会での発表採択通知が必要 (harus ada surat penerimaan presentasi di konferensi internasional).", { showInfoTable: true }],
  ["n1-d-20", "dokkai", "問題12 情報検索 (3/3)", "卒業後に返済の義務がある制度はどれか。", "Program mana yang memiliki kewajiban pengembalian (pinjaman) setelah lulus?", ["③ 地域イノベーション貸与型", "① 国際交流奨学金", "② 未来研究フェローシップ", "④ 短期学会派遣助成"], 0, "③ berjenis 貸与 (pinjaman tanpa bunga, wajib dicicil setelah lulus).", { showInfoTable: true }],

  // === SESI 3: CHOUKAI N1 AUDIO TTS (15 SOAL) ===
  ["n1-c-01", "choukai", "問題1 課題理解", "女の社員はまず何をする必要がありますか。", "Apa yang harus dilakukan karyawan wanita PERTAMA KALI?", ["法務部に契約書の修正案を確認してもらう", "取引先に契約書をそのまま発送する", "役員会議の日程を来月に延期する", "新しい見積書を作り直す"], 0, "Sebelum dikirim ke klien, klausul pembayaran halaman 4 harus dicek bagian Hukum (法務部) terlebih dahulu.", { audioScriptJa: "部長：例の新規契約書、先方へ送る前に法務部のチェックは通した？\n女：あ、金額の部分は経理に確認してもらいましたが、4ページ目の支払い条件の修正箇所はまだ法務部に回していません。\n部長：そこが一番重要だから、発送は一旦止めて、まず法務部に確認を依頼してきて。\n女：承知いたしました。すぐ対応します。" }],
  ["n1-c-02", "choukai", "問題1 課題理解", "大学院生は研究計画書を提出する前に何を直さなければなりませんか。", "Apa yang harus diperbaiki mahasiswa S2 sebelum mengumpulkan proposal riset?", ["先行研究との違いをより明確に書き加える", "研究テーマを全く別の分野に変える", "アンケートの対象人数を半分に減らす", "タイトルを英語だけに書き換える"], 0, "Profesor menilai tema & metode sudah bagus, tetapi pembedaan dengan riset terdahulu (先行研究との違い) masih lemah.", { audioScriptJa: "教授：研究計画書を読んだよ。テーマ設定も調査手法も妥当だね。ただ、これまでの先行研究と比べて、君の研究にどんな独自性があるのかが少し見えにくいんだ。そこを明確に書き加えてから提出しなさい。\n学生：わかりました。先行研究との差異を整理して書き直します。" }],
  ["n1-c-03", "choukai", "問題1 課題理解", "システムの障害対応で、男の社員は今すぐ何をしますか。", "Dalam insiden gangguan sistem ini, apa yang harus dilakukan pria itu SEGERA?", ["公式サイトにお詫びと復旧見込みの案内を掲載する", "サーバーの電源をすべて切る", "翌朝まで様子を見る", "全顧客に郵送で謝罪文を送る"], 0, "Tim teknis sedang memperbaiki server; pria diminta segera memasang pengumuman maaf & estimasi pemulihan di situs resmi.", { audioScriptJa: "女：アクセス障害の原因、技術チームが特定して今復旧作業に入ってるよ。\n男：よかった！僕も何か手伝おうか？\n女：じゃあ、お客様からの問い合わせが増えているから、今すぐ公式サイトにお詫びと復旧見込み時刻のお知らせを出してもらえる？\n男：了解、すぐアップする。" }],
  ["n1-c-04", "choukai", "問題1 課題理解", "イベントの司会者はプログラム開始前に何を確認しますか。", "Apa yang akan dicek MC acara sebelum program dimulai?", ["登壇者の名前の読み方と肩書き", "会場の駐車場の空き台数", "配布用のお弁当のメニュー", "来年のイベント会場の予約"], 0, "Panitia mengingatkan agar mengecek pelafalan nama dan jabatan pembicara (登壇者の名前の読み方と肩書き) karena ada perubahan pembicara.", { audioScriptJa: "スタッフ：司会をお願いする佐藤さん、急きょ第2部の登壇者が副社長から専務に変更になりました。本番前に、新しい登壇者のお名前の読み方と正確な肩書きを確認しておいていただけますか。\n司会：承知しました。すぐ控室に挨拶がてら確認してまいります。" }],

  ["n1-c-05", "choukai", "問題2 ポイント理解", "この企業が新製品の価格を据え置いた一番の理由は何ですか。", "Apa alasan utama perusahaan menahan harga produk baru tidak naik?", ["長期的な顧客の信頼とリピート率を重視したから", "原材料の価格が大幅に下がったから", "法律で値上げが禁止されているから", "競合他社がすべて半額にしたから"], 0, "Meski biaya bahan baku naik, mereka menjaga harga demi kepercayaan pelanggan jangka panjang dan tingkat pembelian ulang.", { audioScriptJa: "記者：原材料費が高騰するなか、あえて価格を据え置かれたのはなぜですか。\n社長：短期的には利益が圧迫されますが、ここで値上げをすれば長年ご愛用いただいているお客様の信頼を損ねかねません。包装の簡素化などでコストを吸収し、長期的なリピート率を守る道を選びました。" }],
  ["n1-c-06", "choukai", "問題2 ポイント理解", "建築家がこの古い駅舎を建て替えず改装した理由は何ですか。", "Mengapa arsitek merenovasi gedung stasiun tua ini alih-alih merobohkannya?", ["地域の歴史的記憶を継承しながら耐震性と機能性を高められるから", "新しく建てる土地が全くなかったから", "改装のほうがデザインを考えなくて済むから", "住民が駅の利用をやめたから"], 0, "Renovasi melestarikan memori sejarah lokal sambil tetap meningkatkan ketahanan gempa dan fungsi modern.", { audioScriptJa: "建築家：老朽化を理由に壊してしまうのは簡単です。しかし、この木造駅舎は100年間町の顔でした。構造を補強して耐震性を確保しつつ内装を現代化すれば、地域の記憶を未来へ継承できると考えたのです。" }],
  ["n1-c-07", "choukai", "問題2 ポイント理解", "女の人が転職を決意した最大の決め手は何ですか。", "Apa faktor penentu terbesar wanita itu memutuskan pindah kerja?", ["自分の専門性を生かして裁量を持ってプロジェクトを動かせる点", "残業が一切ない点だけ", "オフィスが自宅から徒歩1分である点", "社員食堂が無料である点"], 0, "Faktor utamanya adalah otonomi (裁量) untuk memimpin proyek sesuai keahliannya.", { audioScriptJa: "男：前の会社、待遇もよかったのにどうして転職を決めたの？\n女：確かに給与には満足していたんだけど、大企業ゆえに意思決定が遅くて。新しい会社なら、自分の専門性を生かして裁量を持ってプロジェクトを動かせるのが最大の決め手だったの。" }],
  ["n1-c-08", "choukai", "問題2 ポイント理解", "研究者がこの調査結果の解釈に慎重になるべきだと言っている理由は何か。", "Mengapa peneliti mengingatkan agar berhati-hati menafsirkan hasil survei ini?", ["調査対象が都市部の若者に偏っており、全国全体の傾向とは限らないから", "アンケート用紙を紛失したから", "調査結果が100年前のデータだから", "回答者が1人もいなかったから"], 0, "Sampel survei bias ke kaum muda perkotaan sehingga belum tentu mencerminkan tren nasional.", { audioScriptJa: "研究者：今回のアンケートでは高い支持率が出ましたが、オンライン限定で実施したため回答者が都市部の20代〜30代に偏っています。全国全体の傾向と断定するには慎重であるべきでしょう。" }],

  ["n1-c-09", "choukai", "問題3 概要理解", "講演者が「失敗の共有」について最も強調していることは何か。", "Apa yang paling ditekankan pembicara tentang 'berbagi kegagalan'?", ["失敗を責めず組織全体で共有する文化が、重大事故の予防と革新につながる", "失敗した社員の氏名を公開して厳罰を与えるべきだ", "成功事例だけを報告すれば組織は自動的に成長する", "小さなミスは上司に隠して自分で解決すべきだ"], 0, "Budaya aman untuk berbagi kegagalan tanpa saling menyalahkan mencegah kecelakaan fatal dan memicu inovasi.", { audioScriptJa: "講演者：多くの組織では成功体験ばかりが称賛され、失敗は隠されがちです。しかし、小さなヒヤリハットや失敗を責めずに共有できる心理的安全性の高い組織こそが、致命的なミスを未然に防ぎ、新たな革新を生み出すのです。" }],
  ["n1-c-10", "choukai", "問題3 概要理解", "ラジオのコメンテーターは観光公害（オーバーツーリズム）への対策として何を提案しているか。", "Solusi apa yang diusulkan komentator radio untuk mengatasi overtourism?", ["訪問時期やエリアを分散させる仕組みと、地域住民の生活を守るルール作り", "すべての外国人観光客の入国を禁止すること", "観光地のホテルをすべて閉鎖すること", "SNSでの観光PRを法律で禁止すること"], 0, "Distribusi waktu/area kunjungan ditambah aturan jelas yang melindungi kehidupan warga lokal.", { audioScriptJa: "コメンテーター：観光客の増加は地域経済の追い風ですが、住民の生活が脅かされては本末転倒です。特定の季節や名所に集中する流れを周辺地域へ分散させる工夫と、住民の暮らしを守る明確なルール作りを両輪で進める必要があります。" }],
  ["n1-c-11", "choukai", "問題3 概要理解", "この大学講義の主なテーマは何か。", "Apa tema utama kuliah singkat ini?", ["人間の意思決定における認知バイアスの影響と対策", "古代ローマの建築技術の歴史", "最新のロボット工学の仕組み", "外国語の発音トレーニング法"], 0, "Kuliah membahas bias kognitif dalam pengambilan keputusan manusia dan cara menyadarinya.", { audioScriptJa: "教授：人間は合理的に判断しているつもりでも、最初に目にした数字に引きずられるアンカリング効果など、様々な認知バイアスの影響を受けています。重要な意思決定の場面では、こうした思考の癖を自覚することが不可欠です。" }],
  ["n1-c-12", "choukai", "問題3 概要理解", "アナウンサーが紹介している企業の取り組みの目的は何か。", "Apa tujuan inisiatif perusahaan yang dilaporkan penyiar berita?", ["廃棄予定の規格外野菜を加工して食品ロス削減と農家支援を両立させること", "野菜の輸入量を3倍に増やすこと", "スーパーマーケットをすべて無人化すること", "冷凍食品の販売を終了すること"], 0, "Mengolah sayuran non-standar yang hendak dibuang untuk mengurangi food waste sekaligus membantu pendapatan petani.", { audioScriptJa: "アナウンサー：ある食品メーカーは、形が不ぞろいで市場に出荷できない規格外野菜を農家から直接買い取り、スープやスムージーに加工して販売しています。食品ロスの削減と農家の所得向上を両立させる取り組みとして注目されています。" }],

  ["n1-c-13", "choukai", "問題4 即時応答", "Dengarkan ucapan atasan, lalu pilih balasan N1 yang paling tepat:", "Pilih balasan keigo tingkat tinggi atas pujian keberhasilan proyek:", ["ありがとうございます。ひとえに皆様のご協力のおかげです。", "ええ、わたしが一人で全部やりましたから。", "恐れ入りますが、それはご遠慮願います。", "お構いなく、すぐ帰ります。"], 0, "ひとえに皆様のご協力のおかげです (Semata-mata berkat kerja sama semua pihak) adalah respons keigo N1 paling elegan.", { audioScriptJa: "部長：今回のプロジェクト、見事に大成功だったね。本当にお疲れ様！" }],
  ["n1-c-14", "choukai", "問題4 即時応答", "Dengarkan pertanyaan klien, lalu pilih balasan penolakan halus N1:", "Pilih balasan menolak permintaan mendadak secara halus dan profesional:", ["せっかくのお話ですが、あいにく今月はスケジュールが立て込んでおりまして…", "無理です。ほかの会社に頼んでください。", "はい、いつでも喜んでお断りいたします。", "ご指摘ありがとうございます、気にしません。"], 0, "せっかくのお話ですが、あいにく〜 (Terima kasih atas tawarannya, namun sayangnya...) adalah penolakan bisnis standar N1.", { audioScriptJa: "取引先：急で恐縮ですが、今週中に追加のデザイン案を3つお願いできませんでしょうか。" }],
  ["n1-c-15", "choukai", "問題4 即時応答", "Dengarkan ucapan rekan, lalu pilih balasan N1 yang paling alami:", "Pilih respons yang tepat terhadap ungkapan idiomatik 手が回らない (kewalahan):", ["大変そうだね。僕にできることがあれば遠慮なく言って。", "それはよかった！たくさん回してね。", "手が痛いの？病院へ行ったほうがいいよ。", "おめでとう、うまくいったんだね。"], 0, "手が回らない berarti kewalahan / tidak cukup tenaga mengurus semuanya, sehingga respons tepat adalah menawarkan bantuan.", { audioScriptJa: "同僚：今月、案件が3つ重なってしまって、正直もう手が回らないんだよ…" }],
]);

export const JLPT_N1_TRYOUT_CONFIG: OfficialTryoutConfig = {
  level: 1,
  title: "Tryout JLPT N1 Lengkap (60 Soal · 3 Seksi × 60 = 180)",
  subtitle:
    "Simulasi JLPT N1 (100% soal orisinal tingkat lanjut): 25 soal Pengetahuan Bahasa (Kanji, Konteks, Sinonim, Pemakaian, Tata Bahasa N1, ★ Susun Kalimat, Cloze), 20 soal Membaca (Tanbun, Chuubun, Tougou Rikai A·B, Shuchou Rikai, Tabel Beasiswa), dan 15 soal Menyimak Audio TTS ja-JP.",
  storageKey: "ai_sensei_jlpt_n1_tryout_best_v1",
  durationMinutes: 165,
  passTotal: 100,
  scoringMode: "three_bucket_60_60_60",
  infoTableTitle: "大学院生向け 奨学金・研究助成一覧 (Tabel Beasiswa & Riset)",
  infoTableHeaders: ["制度名", "種別・金額", "対象", "語学要件", "備考"],
  infoTableRows: [
    { col1: "① 国際交流奨学金", col2: "給付・月額8万円", col3: "学部生・修士", col4: "N2以上", col5: "返済不要。指導教員の推薦書要。" },
    { col1: "② 未来研究フェローシップ", col2: "給付・月額12万円", col3: "修士・博士課程", col4: "N1必須", col5: "返済不要。年1回の研究報告あり。" },
    { col1: "③ 地域イノベーション貸与型", col2: "貸与・月額10万円", col3: "全大学院生", col4: "不問", col5: "無利子。卒業後10年以内に返済。" },
    { col1: "④ 短期学会派遣助成", col2: "給付・最大15万円（一時金）", col3: "修士・博士課程", col4: "不問", col5: "国際学会での発表採択通知が必要。" },
  ],
  sessions: [
    { id: "gengo", title: "Sesi 1 · Huruf dan Kosakata & Tata Bahasa", shortTitle: "言語知識", jpTitle: "文字・語彙・文法", startIndex: 0, count: 25 },
    { id: "dokkai", title: "Sesi 2 · Membaca (Bacaan N1)", shortTitle: "読解", jpTitle: "短文・中文・統合・主張・情報", startIndex: 25, count: 20 },
    { id: "choukai", title: "Sesi 3 · Menyimak (Audio N1)", shortTitle: "聴解", jpTitle: "課題・ポイント・概要・即時", startIndex: 45, count: 15 },
  ],
  questions: N1_QUESTIONS,
};
