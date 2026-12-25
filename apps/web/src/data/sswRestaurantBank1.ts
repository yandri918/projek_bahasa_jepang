import type { RestaurantPackId, RestaurantQuestion } from "./sswRestaurantData";

type OptTuple = [string, string]; // [textJa, textId]
type RawQ = [
  string, // id
  RestaurantPackId,
  string, // subTopic
  string, // questionJa (with furigana)
  string, // questionId
  OptTuple, // correct
  OptTuple, // distractor 1
  OptTuple, // distractor 2
  OptTuple, // distractor 3
  string // explanationId
];

const KEYS: Array<"A" | "B" | "C" | "D"> = ["A", "B", "C", "D"];

export function buildRestaurantQuestions(raw: RawQ[], offset: number): RestaurantQuestion[] {
  return raw.map((item, idx) => {
    const [id, packId, subTopic, questionJa, questionId, correct, d1, d2, d3, explanationId] = item;
    const targetIdx = (idx + offset) % 4;
    const pool: OptTuple[] = [d1, d2, d3];
    pool.splice(targetIdx, 0, correct);
    return {
      id,
      packId,
      subTopic,
      questionJa,
      questionId,
      options: pool.map(([textJa, textId], i) => ({
        key: KEYS[i],
        textJa,
        textId,
      })),
      correctKey: KEYS[targetIdx],
      explanationId,
    };
  });
}

const RAW_BANK_1: RawQ[] = [
  // =========================================================================
  // PAKET 1 (rp1): Bahan Makanan, Klasifikasi Sayur, Musim (旬), Ayam & Ikan (25 soal)
  // =========================================================================
  [
    "rq001", "rp1", "Klasifikasi Sayuran",
    "次（つぎ）のうち、根菜類（こんさいるい）に分類（ぶんるい）される野菜（やさい）の組（く）み合（あ）わせはどれですか。",
    "Manakah di antara berikut ini yang termasuk kelompok sayuran akar (根菜類 / Konsairui)?",
    ["にんじん・じゃがいも・だいこん", "Wortel, kentang, dan lobak putih"],
    ["キャベツ・ほうれんそう・たまねぎ", "Kubis, bayam, dan bawang bombai"],
    ["トマト・きゅうり・なす", "Tomat, mentimun, dan terong"],
    ["スイカ・いちご・メロン", "Semangka, stroberi, dan melon"],
    "根菜類 (sayuran akar) adalah sayuran yang bagian akar atau umbinya di dalam tanah dikonsumsi, seperti wortel (にんじん), kentang (じゃがいも), dan lobak (だいこん)."
  ],
  [
    "rq002", "rp1", "Klasifikasi Sayuran",
    "キャベツ、たまねぎ、ほうれんそうは、野菜（やさい）のどの分類（ぶんるい）に入（はい）りますか。",
    "Kubis (キャベツ), bawang bombai (たまねぎ), dan bayam (ほうれんそう) termasuk dalam klasifikasi sayuran apa?",
    ["葉茎菜類（ようけいさいるい）", "Sayuran daun & batang (葉茎菜類)"],
    ["根菜類（こんさいるい）", "Sayuran akar (根菜類)"],
    ["果菜類（かさいるい）", "Sayuran buah (果菜類)"],
    ["果実的野菜（かじつてきやさい）", "Sayuran berciri buah (果実的野菜)"],
    "Kubis, bawang bombai (umbi lapis daun), dan bayam termasuk 葉茎菜類 (sayuran daun & batang)."
  ],
  [
    "rq003", "rp1", "Klasifikasi Sayuran",
    "トマト、きゅうり、なすは、野菜（やさい）のどの分類（ぶんるい）に入（はい）りますか。",
    "Tomat (トマト), mentimun (きゅうり), dan terong (なす) termasuk ke dalam klasifikasi sayuran apa?",
    ["果菜類（かさいるい）", "Sayuran buah (果菜類)"],
    ["根菜類（こんさいるい）", "Sayuran akar (根菜類)"],
    ["葉茎菜類（ようけいさいるい）", "Sayuran daun & batang (葉茎菜類)"],
    ["海藻類（かいそうるい）", "Rumput laut (海藻類)"],
    "Tomat, mentimun, dan terong adalah tanaman sayur yang bagian buahnya dimasak sebagai sayur (果菜類)."
  ],
  [
    "rq004", "rp1", "Klasifikasi Sayuran",
    "スイカ、いちご、メロンは、日本（にほん）の食品分類（しょくひんぶんるい）ではどれにあたりますか。",
    "Semangka (スイカ), stroberi (いちご), dan melon (メロン) diklasifikasikan sebagai apa dalam buku teks SSW Restoran Jepang?",
    ["果実的野菜（かじつてきやさい）", "Sayuran berciri buah (果実的野菜)"],
    ["根菜類（こんさいるい）", "Sayuran akar (根菜類)"],
    ["葉茎菜類（ようけいさいるい）", "Sayuran daun & batang (葉茎菜類)"],
    ["きのこ類（るい）", "Jamur (きのこ類)"],
    "Secara botani semangka, stroberi, dan melon tumbuh dari tanaman sayur semusim tetapi dikonsumsi seperti buah, sehingga disebut 果実的野菜."
  ],
  [
    "rq005", "rp1", "Klasifikasi Sayuran",
    "次（つぎ）のうち、果菜類（かさいるい）ではないものはどれですか。",
    "Manakah di antara berikut ini yang BUKAN termasuk sayuran buah (果菜類)?",
    ["だいこん", "Lobak putih (だいこん)"],
    ["トマト", "Tomat (トマト)"],
    ["きゅうり", "Mentimun (きゅうり)"],
    ["なす", "Terong (なす)"],
    "Lobak putih (だいこん) adalah sayuran akar (根菜類), bukan sayuran buah (果菜類)."
  ],
  [
    "rq006", "rp1", "Musim Puncak (旬)",
    "食材（しょくざい）が最（もっと）もおいしく、栄養（えいよう）も豊富（ほうふ）な季節（きせつ）を日本語（にほんご）で何（なん）と言（い）いますか。",
    "Musim ketika bahan makanan paling lezat, segar, dan bergizi disebut apa dalam bahasa Jepang?",
    ["旬（しゅん）", "Shun (旬)"],
    ["熟成（じゅくせい）", "Jukusei / pematangan (熟成)"],
    ["保存（ほぞん）", "Hozon / penyimpanan (保存)"],
    ["解凍（かいとう）", "Kaitou / pencairan (解凍)"],
    "旬 (shun) adalah musim puncak panen suatu bahan makanan ketika rasa, nutrisi, dan ketersediaannya paling optimal."
  ],
  [
    "rq007", "rp1", "Musim Puncak (旬)",
    "春（はる）が旬（しゅん）の野菜（やさい）・果物（くだもの）として正（ただ）しいものはどれですか。",
    "Manakah sayur/buah yang musim puncaknya (旬) pada musim semi (春)?",
    ["いちご・そらまめ", "Stroberi dan kacang fava (いちご・そらまめ)"],
    ["さつまいも・なし", "Ubi jalar dan pir (さつまいも・なし)"],
    ["はくさい・ブロッコリー", "Sawi putih dan brokoli (はくさい・ブロッコリー)"],
    ["スイカ・トマト", "Semangka dan tomat (スイカ・トマト)"],
    "Pada musim semi (春), bahan yang sedang musim puncak antara lain stroberi (いちご) dan kacang fava (そらまめ)."
  ],
  [
    "rq008", "rp1", "Musim Puncak (旬)",
    "夏（なつ）が旬（しゅん）の野菜（やさい）の組（く）み合（あ）わせはどれですか。",
    "Manakah kombinasi sayuran yang musim puncaknya (旬) pada musim panas (夏)?",
    ["トマト・きゅうり", "Tomat dan mentimun (トマト・きゅうり)"],
    ["はくさい・ブロッコリー", "Sawi putih dan brokoli (はくさい・ブロッコリー)"],
    ["さつまいも・くり", "Ubi jalar dan kastanye (さつまいも・くり)"],
    ["そらまめ・たけのこ", "Kacang fava dan rebung (そらまめ・たけのこ)"],
    "Tomat (トマト) dan mentimun (きゅうり) adalah sayuran khas musim panas (夏) di Jepang."
  ],
  [
    "rq009", "rp1", "Musim Puncak (旬)",
    "秋（あき）が旬（しゅん）の食材（しょくざい）として正（ただ）しいものはどれですか。",
    "Manakah bahan makanan yang musim puncaknya (旬) pada musim gugur (秋)?",
    ["さつまいも・なし", "Ubi jalar dan pir (さつまいも・なし)"],
    ["いちご・アサリ", "Stroberi dan kerang asari (いちご・アサリ)"],
    ["トマト・アユ", "Tomat dan ikan ayu (トマト・アユ)"],
    ["ズワイガニ・ブロッコリー", "Kepiting salju dan brokoli (ズワイガニ・ブロッコリー)"],
    "Ubi jalar (さつまいも) dan buah pir (なし) merupakan bahan panen khas musim gugur (秋)."
  ],
  [
    "rq010", "rp1", "Musim Puncak (旬)",
    "冬（ふゆ）が旬（しゅん）の野菜（やさい）として正（ただ）しいものはどれですか。",
    "Manakah sayuran yang musim puncaknya (旬) pada musim dingin (冬)?",
    ["はくさい・ブロッコリー", "Sawi putih dan brokoli (はくさい・ブロッコリー)"],
    ["きゅうり・なす", "Mentimun dan terong (きゅうり・なす)"],
    ["いちご・そらまめ", "Stroberi dan kacang fava (いちご・そらまめ)"],
    ["メロン・スイカ", "Melon dan semangka (メロン・スイカ)"],
    "Sawi putih (はくさい) dan brokoli (ブロッコリー) paling manis dan segar di musim dingin (冬)."
  ],
  [
    "rq011", "rp1", "Musim Puncak Ikan",
    "春（はる）が旬（しゅん）の貝類（かいるい）はどれですか。",
    "Kerang manakah yang musim puncaknya (旬) pada musim semi (春)?",
    ["アサリ", "Kerang asari (アサリ)"],
    ["ズワイガニ", "Kepiting salju (ズワイガニ)"],
    ["アユ", "Ikan ayu (アユ)"],
    ["サケ類（るい）", "Ikan salmon (サケ類)"],
    "Kerang asari (アサリ) gemuk dan lezat pada musim semi (春)."
  ],
  [
    "rq012", "rp1", "Musim Puncak Ikan",
    "夏（なつ）が旬（しゅん）の魚介類（ぎょかいるい）の組（く）み合（あ）わせはどれですか。",
    "Manakah hasil laut/ikan yang musim puncaknya pada musim panas (夏)?",
    ["アユ・カツオ・スルメイカ", "Ikan ayu, cakalang, dan cumi-cumi"],
    ["ズワイガニ・たら", "Kepiting salju dan ikan kod"],
    ["サケ類・さんま", "Ikan salmon dan sauri"],
    ["アサリ・わかめ", "Kerang asari dan rumput laut wakame"],
    "Pada musim panas (夏), ikan ayu (アユ), cakalang (カツオ), dan cumi-cumi (スルメイカ) berada di musim puncaknya."
  ],
  [
    "rq013", "rp1", "Musim Puncak Ikan",
    "秋（あき）が旬（しゅん）の魚（さかな）として、テキストに挙（あ）げられているものはどれですか。",
    "Ikan manakah yang musim puncaknya pada musim gugur (秋) menurut buku teks SSW Restoran?",
    ["サケ類（るい）・カツオ", "Ikan salmon (サケ類) dan cakalang (カツオ)"],
    ["アサリ・はまぐり", "Kerang asari dan hamaguri"],
    ["アユ・スルメイカ", "Ikan ayu dan cumi-cumi"],
    ["ズワイガニ", "Kepiting salju (ズワイガニ)"],
    "Pada musim gugur (秋), ikan salmon (サケ類) dan cakalang gugur (戻りガツオ) memiliki kandungan lemak terbaik."
  ],
  [
    "rq014", "rp1", "Musim Puncak Ikan",
    "冬（ふゆ）が旬（しゅん）の魚介類（ぎょかいるい）として正（ただ）しいものはどれですか。",
    "Hasil laut manakah yang musim puncaknya pada musim dingin (冬)?",
    ["ズワイガニ", "Kepiting salju (ズワイガニ)"],
    ["アユ", "Ikan ayu (アユ)"],
    ["アサリ", "Kerang asari (アサリ)"],
    ["スルメイカ", "Cumi-cumi surume (スルメイカ)"],
    "Kepiting salju (ズワイガニ) ditangkap dan paling lezat pada musim dingin (冬)."
  ],
  [
    "rq015", "rp1", "Bagian Daging Ayam",
    "鶏肉（とりにく）の「もも」の特徴（とくちょう）として正（ただ）しいものはどれですか。",
    "Manakah ciri yang tepat dari daging ayam bagian paha (もも)?",
    ["脂肪（しぼう）が多（おお）く、肉（にく）は少（すこ）し硬（かた）めでコクがある", "Lemaknya cukup banyak, daging sedikit padat/kenyal, dan rasanya gurih pekat (コク)"],
    ["脂肪（しぼう）が最（もっと）も少（すく）なく、あっさりしている", "Lemaknya paling sedikit dan rasanya sangat ringan"],
    ["コラーゲンが多（おお）く、骨（ほね）がついている手羽（てば）の部分（ぶぶん）", "Kaya kolagen dan merupakan bagian sayap bertulang"],
    ["加熱（かねつ）せずに生（なま）で食（た）べるのに適（てき）している", "Cocok dimakan mentah tanpa pemanasan"],
    "Bagian paha ayam (もも) memiliki lemak lebih banyak daripada dada, tekstur agak kenyal, dan rasa gurih kaya (コク)."
  ],
  [
    "rq016", "rp1", "Bagian Daging Ayam",
    "鶏肉（とりにく）の「むね」の特徴（とくちょう）として正（ただ）しいものはどれですか。",
    "Manakah ciri yang tepat dari daging ayam bagian dada (むね)?",
    ["肉（にく）はやわらかく、脂肪（しぼう）が少（すく）ない", "Dagingnya lembut dan rendah lemak"],
    ["脂肪（しぼう）が最（もっと）も多（おお）く、こってりしている", "Lemaknya paling banyak dan sangat berminyak"],
    ["皮（かわ）と骨（ほね）だけで肉（にく）がほとんどない", "Hanya kulit dan tulang tanpa daging"],
    ["赤身（あかみ）が濃（こ）く、牛肉（ぎゅうにく）と同（おな）じ色（いろ）をしている", "Berwarna merah pekat seperti daging sapi"],
    "Bagian dada ayam (むね) bertekstur lembut (やわらかい) dan rendah lemak (脂肪が少ない)."
  ],
  [
    "rq017", "rp1", "Bagian Daging Ayam",
    "鶏肉（とりにく）の部位（ぶい）の中（なか）で、脂肪（しぼう）が最（もっと）も少（すく）なく、味（あじ）があっさりしているのはどれですか。",
    "Di antara bagian daging ayam berikut, manakah yang lemaknya PALING SEDIKIT dan rasanya paling ringan (あっさり)?",
    ["ささみ", "Sasami / has dalam ayam (ささみ)"],
    ["もも", "Paha (もも)"],
    ["てば", "Sayap (てば)"],
    ["かわ", "Kulit (かわ)"],
    "ささみ (tenderloin ayam) adalah bagian dengan kadar lemak paling rendah dan rasa paling ringan (あっさり)."
  ],
  [
    "rq018", "rp1", "Bagian Daging Ayam",
    "鶏肉（とりにく）の「てば（手羽）」の特徴（とくちょう）はどれですか。",
    "Apakah ciri khas daging ayam bagian sayap (てば / 手羽)?",
    ["コラーゲンが多（おお）く含（ふく）まれている", "Mengandung banyak kolagen"],
    ["脂肪（しぼう）がまったく含（ふく）まれていない", "Sama sekali tidak mengandung lemak"],
    ["骨（ほね）がまったくなく、切（き）り身（み）にしやすい", "Tidak memiliki tulang sama sekali"],
    ["ささみの別名（べつめい）である", "Merupakan nama lain dari sasami"],
    "Bagian sayap ayam (てば) kaya akan kolagen dan gelatin sehingga gurih untuk sup maupun panggang."
  ],
  [
    "rq019", "rp1", "Status Olahan Ikan",
    "魚（さかな）の加工状態（かこうじょうたい）で、何（なに）も処理（しょり）していない丸（まる）ごとの魚（さかな）を何（なん）と言（い）いますか。",
    "Dalam status pemrosesan ikan, ikan utuh yang belum dibuang bagian apa pun disebut apa?",
    ["ラウンド（丸魚・まるうお）", "Round / Maru-uo (ラウンド・丸魚)"],
    ["セミドレス", "Semi-dress (セミドレス)"],
    ["ドレス", "Dress (ドレス)"],
    ["フィレ", "Fillet (フィレ)"],
    "ラウンド (Round / 丸魚) adalah ikan utuh yang sama sekali belum diolah atau dibuang jeroannya."
  ],
  [
    "rq020", "rp1", "Status Olahan Ikan",
    "魚（さかな）の加工状態（かこうじょうたい）で、「内臓（ないぞう）のみ」を取（と）り除（のぞ）いた状態（じょうたい）はどれですか。",
    "Status olahan ikan yang HANYA dibuang bagian jeroannya (内臓のみ) disebut apa?",
    ["セミドレス", "Semi-dress (セミドレス)"],
    ["ラウンド", "Round (ラウンド)"],
    ["ドレス", "Dress (ドレス)"],
    ["フィレ", "Fillet (フィレ)"],
    "セミドレス (Semi-dress) berarti hanya organ dalam/jeroan (内臓) yang dibuang; kepala dan insang masih ada."
  ],
  [
    "rq021", "rp1", "Status Olahan Ikan",
    "魚（さかな）の「頭（あたま）・えら・内臓（ないぞう）」を取（と）り除（のぞ）いた加工状態（かこうじょうたい）を何（なん）と言（い）いますか。",
    "Status olahan ikan yang sudah dibuang kepala (頭), insang (えら), dan jeroannya (内臓) disebut apa?",
    ["ドレス", "Dress (ドレス)"],
    ["ラウンド", "Round (ラウンド)"],
    ["セミドレス", "Semi-dress (セミドレス)"],
    ["フィレ", "Fillet (フィレ)"],
    "ドレス (Dress) adalah ikan yang sudah dibuang kepala, insang, dan jeroannya."
  ],
  [
    "rq022", "rp1", "Status Olahan Ikan",
    "ドレスの状態（じょうたい）から、さらに「中骨（なかぼね）・ひれ・尾（お）」を取（と）り除（のぞ）いた状態（じょうたい）はどれですか。",
    "Status lanjutan dari dress dengan membuang tulang tengah (中骨), sirip (ひれ), dan ekor (尾) disebut apa?",
    ["フィレ", "Fillet (フィレ)"],
    ["ラウンド", "Round (ラウンド)"],
    ["セミドレス", "Semi-dress (セミドレス)"],
    ["丸魚（まるうお）", "Maru-uo (丸魚)"],
    "フィレ (Fillet) adalah potongan daging ikan yang sudah dibuang tulang tengah, sirip, dan ekornya."
  ],
  [
    "rq023", "rp1", "Status Olahan Ikan",
    "魚（さかな）の加工（かこう）の進（すす）み方（かた）として、処理（しょり）が少（すく）ない順（じゅん）に並（なら）んでいるものはどれですか。",
    "Manakah urutan pemrosesan ikan dari yang paling sedikit diolah hingga paling lengkap diolah?",
    ["ラウンド → セミドレス → ドレス → フィレ", "Round → Semi-dress → Dress → Fillet"],
    ["フィレ → ドレス → セミドレス → ラウンド", "Fillet → Dress → Semi-dress → Round"],
    ["セミドレス → ラウンド → フィレ → ドレス", "Semi-dress → Round → Fillet → Dress"],
    ["ドレス → セミドレス → ラウンド → フィレ", "Dress → Semi-dress → Round → Fillet"],
    "Urutannya: ラウンド (utuh) → セミドレス (buang jeroan) → ドレス (buang kepala+insang+jeroan) → フィレ (buang tulang tengah+sirip+ekor)."
  ],
  [
    "rq024", "rp1", "Kualitas Bahan Segar",
    "新鮮（しんせん）な魚（さかな）を見分（みわ）けるポイントとして正（ただ）しいものはどれですか。",
    "Manakah ciri ikan segar yang baik saat penerimaan bahan di restoran?",
    ["目（め）が澄（す）んでいて、えらが鮮（あざ）やかな赤色（あかいろ）をしている", "Matanya jernih dan insangnya berwarna merah cerah"],
    ["目（め）が白（しろ）く濁（にご）り、うろこがはがれている", "Matanya keruh putih dan sisiknya banyak terkelupas"],
    ["えらが茶色（ちゃいろ）っぽく、強（つよ）い生臭（なまぐさ）いにおいがする", "Insangnya kecokelatan dan berbau amis menyengat"],
    ["お腹（なか）の部分（ぶぶん）がやわらかく崩（くず）れている", "Bagian perutnya lembek dan hancur"],
    "Ikan segar ditandai mata bening menonjol, insang merah cerah, daging kenyal, dan tidak berbau amis busuk."
  ],
  [
    "rq025", "rp1", "Penyimpanan Bahan",
    "じゃがいもを保存（ほぞん）する際（さい）に注意（ちゅうい）すべきことはどれですか。",
    "Hal apa yang perlu diperhatikan saat menyimpan kentang (じゃがいも) di dapur restoran?",
    ["直射日光（ちょくしゃにっこう）を避（さ）け、風通（かぜとお）しのよい暗（くら）い場所（ばしょ）に置（お）く", "Hindari sinar matahari langsung, simpan di tempat gelap dan berventilasi baik"],
    ["直射日光（ちょくしゃにっこう）に当（あ）てて芽（め）を出（だ）させる", "Jemur di bawah matahari agar bertunas"],
    ["芽（め）や緑色（みどりいろ）の部分（ぶぶん）は栄養（えいよう）があるのでそのまま使（つか）う", "Tunas dan bagian hijau bergizi sehingga langsung dimasak"],
    ["必（かなら）ず冷凍庫（れいとうこ）に丸（まる）ごと入（い）れる", "Selalu masukkan utuh ke dalam freezer"],
    "Sinar matahari memicu kentang bertunas dan menghijau yang mengandung racun alami solanin; simpan di tempat gelap sejuk dan buang tunas/bagian hijau dengan dalam."
  ],

  // =========================================================================
  // PAKET 2 (rp2): Teknik Memasak & Pencegahan Pencokelatan (25 soal)
  // =========================================================================
  [
    "rq026", "rp2", "Pencegahan Pencokelatan",
    "りんごやなしを切（き）ったあと、色（いろ）が茶色（ちゃいろ）になる（褐変・かっぺん）のを防（ふせ）ぐために何（なに）につけますか。",
    "Setelah memotong apel (りんご) atau pir (なし), direndam dalam cairan apa untuk mencegah pencokelatan (褐変防止)?",
    ["食塩水（しょくえんすい）", "Air garam (食塩水)"],
    ["しょうゆ", "Kecap asin (しょうゆ)"],
    ["サラダ油（あぶら）", "Minyak goreng (サラダ油)"],
    ["牛乳（ぎゅうにゅう）", "Susu (牛乳)"],
    "Apel dan pir direndam sebentar dalam larutan air garam encer (食塩水) untuk menghambat oksidasi enzim."
  ],
  [
    "rq027", "rp2", "Pencegahan Pencokelatan",
    "ごぼうやれんこんの変色（へんしょく）とアクを防（ふせ）ぐために、一般（いっぱん）的（てき）に何（なに）につけますか。",
    "Untuk mencegah pencokelatan dan getah (アク) pada gobo (ごぼう) dan akar teratai (れんこん), biasanya direndam dalam apa?",
    ["酢水（すみず）", "Air cuka (酢水)"],
    ["砂糖水（さとうみず）", "Air gula (砂糖水)"],
    ["熱湯（ねっとう）", "Air mendidih (熱湯)"],
    ["みそ汁（しる）", "Sup miso (みそ汁)"],
    "Gobo dan renkon direndam dalam air cuka (酢水) agar tetap putih cerah dan tidak menghitam."
  ],
  [
    "rq028", "rp2", "Pencegahan Pencokelatan",
    "じゃがいもやさつまいもを切（き）ったあと、空気（くうき）にふれて茶色（ちゃいろ）くなるのを防（ふせ）ぐために何（なに）につけますか。",
    "Setelah memotong kentang (じゃがいも) atau ubi jalar (さつまいも), direndam dalam apa agar tidak berubah cokelat karena udara?",
    ["水（みず）", "Air biasa (水)"],
    ["濃（こ）い食塩水（しょくえんすい）", "Air garam pekat"],
    ["アルコール", "Alkohol"],
    ["食用油（しょくようあぶら）", "Minyak makan"],
    "Kentang dan ubi jalar cukup direndam dalam air bersih (水) agar tidak kontak dengan oksigen sekaligus mengurangi kelebihan pati."
  ],
  [
    "rq029", "rp2", "Pencegahan Pencokelatan",
    "なすを切（き）ったあとの褐変防止（かっぺんぼうし）に使（つか）われるのはどれですか。",
    "Cairan apa yang digunakan untuk mencegah pencokelatan pada terong (なす) setelah dipotong?",
    ["水（みず）または酢水（すみず）", "Air biasa (水) atau air cuka (酢水)"],
    ["熱（あつ）い油（あぶら）", "Minyak panas"],
    ["ソース", "Saus"],
    ["重曹（じゅうそう）のみ", "Hanya soda kue kering"],
    "Terong (なす) cepat menghitam karena polifenol, sehingga direndam dalam air biasa (水) atau air cuka (酢水)."
  ],
  [
    "rq030", "rp2", "Pencegahan Pencokelatan",
    "切（き）った野菜（やさい）や果物（くだもの）が茶色（ちゃいろ）に変化（へんか）する現象（げんしょう）を何（なん）と言（い）いますか。",
    "Fenomena perubahan warna buah atau sayur yang dipotong menjadi kecokelatan disebut apa?",
    ["褐変（かっぺん）", "Kappen / pencokelatan (褐変)"],
    ["発酵（はっこう）", "Hakkou / fermentasi (発酵)"],
    ["凝固（ぎょうこ）", "Gyouko / penggumpalan (凝固)"],
    ["蒸発（じょうはつ）", "Jouhatsu / penguapan (蒸発)"],
    "褐変 (kappen) adalah reaksi pencokelatan akibat oksidasi enzim saat permukaan bahan terpotong terkena udara."
  ],
  [
    "rq031", "rp2", "Teknik Memasak",
    "直接火（ちょくせつひ）に当（あ）てたり、鉄板（てっぱん）やオーブンなどの高（たか）い温度（おんど）で加熱（かねつ）する調理方法（ちょうりほうほう）はどれですか。",
    "Teknik memasak dengan memanaskan bahan menggunakan api langsung, plat besi, atau oven bersuhu tinggi disebut apa?",
    ["やく（焼く）", "Yaku / memanggang-membakar (やく)"],
    ["むす（蒸す）", "Musu / mengukus (むす)"],
    ["ゆでる（茹でる）", "Yuderu / merebus air (ゆでる)"],
    ["あえる（和える）", "Aeru / mencampur (あえる)"],
    "やく (焼く) adalah memasak dengan panas kering bersuhu tinggi melalui api langsung, wajan besi, atau oven."
  ],
  [
    "rq032", "rp2", "Teknik Memasak",
    "水（みず）やだし汁（じる）に、しょうゆや砂糖（さとう）などの調味料（ちょうみりょう）を加（くわ）え、約（やく）100℃で加熱（かねつ）して味（あじ）をしみこませる方法はどれですか。",
    "Metode memasak bahan dalam air/kaldu dashi ditambah bumbu seperti kecap dan gula di sekitar 100°C agar bumbu meresap disebut apa?",
    ["にる（煮る）", "Niru / merebus bumbu (にる)"],
    ["あげる（揚げる）", "Ageru / menggoreng (あげる)"],
    ["いためる（炒める）", "Itameru / menumis (いためる)"],
    ["あえる（和える）", "Aeru / mencampur (あえる)"],
    "にる (煮る) memasak bahan dalam cairan berbumbu sekitar 100°C agar rasa bumbu meresap ke dalam bahan."
  ],
  [
    "rq033", "rp2", "Teknik Memasak",
    "フライパンや中華鍋（ちゅうかなべ）に少量（しょうりょう）の油（あぶら）をひき、高（たか）い温度（おんど）でかき混（ま）ぜながら短時間（たんじかん）で加熱（かねつ）する方法はどれですか。",
    "Metode memasak menggunakan sedikit minyak di wajan bersuhu tinggi sambil terus diaduk dalam waktu singkat disebut apa?",
    ["いためる（炒める）", "Itameru / menumis (いためる)"],
    ["むす（蒸す）", "Musu / mengukus (むす)"],
    ["たく（炊く）", "Taku / menanak (たく)"],
    ["ゆでる（茹でる）", "Yuderu / merebus air (ゆでる)"],
    "いためる (炒める) adalah menumis dengan sedikit minyak di wajan panas sambil diaduk cepat."
  ],
  [
    "rq034", "rp2", "Teknik Memasak",
    "水蒸気（すいじょうき）の熱（ねつ）を使（つか）って食材（しょくざい）を加熱（かねつ）する調理方法（ちょうりほうほう）はどれですか。",
    "Metode memasak yang memanfaatkan panas uap air (水蒸気) untuk mematangkan bahan disebut apa?",
    ["むす（蒸す）", "Musu / mengukus (むす)"],
    ["やく（焼く）", "Yaku / memanggang (やく)"],
    ["あげる（揚げる）", "Ageru / menggoreng (あげる)"],
    ["いためる（炒める）", "Itameru / menumis (いためる)"],
    "むす (蒸す) mematangkan makanan dengan uap air panas sehingga bentuk bahan tidak mudah hancur dan sari rasa terjaga."
  ],
  [
    "rq035", "rp2", "Teknik Memasak",
    "たっぷりのお湯（ゆ）で食材（しょくざい）を加熱（かねつ）し、やわらかくしたりアクを取（と）ったりする調理方法はどれですか。",
    "Metode memasak bahan di dalam air panas yang banyak untuk melunakkan bahan atau menghilangkan getah (アク) disebut apa?",
    ["ゆでる（茹でる）", "Yuderu / merebus air (ゆでる)"],
    ["あげる（揚げる）", "Ageru / menggoreng (あげる)"],
    ["たく（炊く）", "Taku / menanak (たく)"],
    ["やく（焼く）", "Yaku / memanggang (やく)"],
    "ゆでる (茹でる) merebus bahan dalam air mendidih, misalnya merebus bayam, pasta, atau telur."
  ],
  [
    "rq036", "rp2", "Teknik Memasak",
    "お米（こめ）を洗（あら）って水（みず）に浸（ひた）し、98℃以上（いじょう）で20分以上（ぷんいじょう）加熱（かねつ）する調理方法はどれですか。",
    "Metode memasak beras dengan mencuci, merendam air, lalu memanaskan ≥ 98°C selama ≥ 20 menit disebut apa?",
    ["たく（炊く）", "Taku / menanak nasi (たく)"],
    ["あげる（揚げる）", "Ageru / menggoreng (あげる)"],
    ["あえる（和える）", "Aeru / mencampur (あえる)"],
    ["いためる（炒める）", "Itameru / menumis (いためる)"],
    "たく (炊く) adalah menanak beras hingga air terserap habis dan pati tergelatinisasi pada suhu ≥ 98°C selama minimal 20 menit."
  ],
  [
    "rq037", "rp2", "Teknik Memasak",
    "約（やく）180℃のたっぷりとした油（あぶら）の中（なか）で、短時間（たんじかん）で加熱（かねつ）する調理方法はどれですか。",
    "Metode memasak bahan di dalam minyak banyak bersuhu sekitar 180°C dalam waktu singkat disebut apa?",
    ["あげる（揚げる）", "Ageru / menggoreng (あげる)"],
    ["にる（煮る）", "Niru / merebus bumbu (にる)"],
    ["むす（蒸す）", "Musu / mengukus (むす)"],
    ["ゆでる（茹でる）", "Yuderu / merebus air (ゆでる)"],
    "あげる (揚げる) adalah menggoreng rendam (deep frying) dalam minyak banyak sekitar 160–180°C seperti tempura dan karaage."
  ],
  [
    "rq038", "rp2", "Teknik Memasak",
    "2種類以上（しゅるいいじょう）の食材（しょくざい）と調味料（ちょうみりょう）を混（ま）ぜ合（あ）わせる調理方法（ちょうりほうほう）はどれですか。",
    "Metode mencampurkan dua jenis bahan atau lebih dengan bumbu/saus menjadi satu hidangan disebut apa?",
    ["あえる（和える）", "Aeru / mencampur (あえる)"],
    ["たく（炊く）", "Taku / menanak (たく)"],
    ["やく（焼く）", "Yaku / memanggang (やく)"],
    ["あげる（揚げる）", "Ageru / menggoreng (あげる)"],
    "あえる (和える) adalah mencampur bahan dengan bumbu/saus, misalnya ほうれんそうの胡麻和え (bayam bumbu wijen)."
  ],
  [
    "rq039", "rp2", "Teknik Memasak",
    "ごはんを「たく（炊く）」とき、お米（こめ）を水（みず）に浸（ひた）す（浸水・しんすい）理由（りゆう）は何（なん）ですか。",
    "Mengapa beras perlu direndam dalam air (浸水) sebelum ditanak (たく)?",
    ["米（こめ）の芯（しん）まで水（みず）を吸（す）わせ、ふっくら炊（た）き上（あ）げるため", "Agar air meresap hingga ke inti beras sehingga nasi matang pulen merata"],
    ["米（こめ）の表面（ひょうめん）を硬（かた）くするため", "Agar permukaan beras menjadi keras"],
    ["米（こめ）の重（おも）さを減（へ）らすため", "Untuk mengurangi berat beras"],
    ["加熱温度（かねつおんど）を50℃以下（いか）に下（さ）げるため", "Agar suhu memasak turun di bawah 50°C"],
    "Perendaman (浸水) membuat air masuk hingga inti butir beras sehingga saat dipanaskan ≥ 98°C nasi tidak mentah di tengah (芯が残らない)."
  ],
  [
    "rq040", "rp2", "Teknik Memasak",
    "「にる（煮る）」と「ゆでる（茹でる）」の主（おも）な違（ちが）いは何（なん）ですか。",
    "Apakah perbedaan utama antara にる (merebus bumbu) dan ゆでる (merebus air)?",
    ["「にる」は調味料（ちょうみりょう）で味（あじ）をつけ、「ゆでる」は主（おも）に湯（ゆ）でやわらかくする", "にる memberi rasa dengan bumbu dalam kuah, sedangkan ゆでる terutama melunakkan bahan dalam air panas"],
    ["「にる」は油（あぶら）を使（つか）い、「ゆでる」は水蒸気（すいじょうき）を使（つか）う", "にる memakai minyak, sedangkan ゆでる memakai uap"],
    ["「にる」は加熱（かねつ）せず、「ゆでる」は加熱（かねつ）する", "にる tanpa pemanasan, sedangkan ゆでる dengan pemanasan"],
    ["違（ちが）いはまったくなく、同（おな）じ意味（いみ）である", "Tidak ada perbedaan sama sekali"],
    "にる menggunakan kaldu/bumbu agar rasa meresap (seperti nikujaga), sedangkan ゆでる merebus di air panas untuk melunakkan/menghilangkan getah."
  ],
  [
    "rq041", "rp2", "Teknik Memasak",
    "「むす（蒸す）」調理（ちょうり）の利点（りてん）として正（ただ）しいものはどれですか。",
    "Manakah keuntungan dari teknik memasak mengukus (むす)?",
    ["食材（しょくざい）の形（かたち）が崩（くず）れにくく、うま味（み）や栄養（えいよう）が逃（に）げにくい", "Bentuk bahan tidak mudah hancur serta rasa gurih dan nutrisi tidak mudah larut hilang"],
    ["油（あぶら）をたくさん吸（す）って香（こう）ばしくなる", "Menyerap banyak minyak sehingga renyah"],
    ["表面（ひょうめん）に強（つよ）い焦（こ）げ目（め）がつく", "Menghasilkan lapisan gosong kecokelatan di permukaan"],
    ["冷凍（れいとう）のまま生（なま）で提供（ていきょう）できる", "Bisa disajikan mentah dalam keadaan beku"],
    "Mengukus menjaga keutuhan bentuk (seperti chawanmushi/ikan kukus) dan mencegah vitamin larut air terbuang ke kuah rebusan."
  ],
  [
    "rq042", "rp2", "Bumbu Dasar Jepang",
    "和食（わしょく）の調味料（ちょうみりょう）を入（い）れる基本（きほん）の順番（じゅんばん）「さしすせそ」の最初（さいしょ）「さ」は何（なん）ですか。",
    "Dalam urutan dasar memasukkan bumbu masakan Jepang 'Sa-Shi-Su-Se-So' (さしすせそ), apakah arti huruf pertama 'Sa (さ)'?",
    ["砂糖（さとう）", "Gula (砂糖)"],
    ["塩（しお）", "Garam (塩)"],
    ["酢（す）", "Cuka (酢)"],
    ["しょうゆ", "Kecap asin (しょうゆ)"],
    "Urutan さしすせそ adalah: さ (砂糖/gula) → し (塩/garam) → す (酢/cuka) → せ (しょうゆ/kecap) → そ (みそ/miso). Gula masuk duluan karena molekulnya besar dan butuh waktu lama meresap."
  ],
  [
    "rq043", "rp2", "Bumbu Dasar Jepang",
    "「さしすせそ」で、しょうゆ（せ）やみそ（そ）を最後（さいご）に入（い）れる主（おも）な理由（りゆう）は何（なん）ですか。",
    "Dalam urutan bumbu 'さしすせそ', mengapa kecap asin (しょうゆ) dan miso (みそ) dimasukkan paling akhir?",
    ["加熱（かねつ）しすぎると香（かお）りや風味（ふうみ）が飛（と）んでしまうため", "Karena jika dipanaskan terlalu lama aroma dan cita rasanya akan hilang"],
    ["最初（さいしょ）に入（い）れると溶（と）けないため", "Karena tidak bisa larut jika dimasukkan di awal"],
    ["色（いろ）を白（しろ）くするため", "Agar warna masakan menjadi putih"],
    ["料理（りょうり）の温度（おんど）を下（さ）げるため", "Untuk menurunkan suhu masakan"],
    "Kecap asin dan miso kaya aroma fermentasi yang mudah menguap bila direbus terlalu lama, sehingga ditambahkan di tahap akhir."
  ],
  [
    "rq044", "rp2", "Peralatan Dapur",
    "揚（あ）げ物（もの）用（よう）の油（あぶら）が劣化（れっか）しているサインとして正（ただ）しいものはどれですか。",
    "Manakah tanda bahwa minyak goreng (揚げ油) di dapur restoran sudah rusak/teroksidasi dan harus diganti?",
    ["色（いろ）が黒（くろ）っぽく、粘（ねば）り気（け）や細（こま）かい泡（あわ）が消（き）えない", "Warnanya gelap kehitaman, mengental, dan busa halusnya tidak kunjung hilang"],
    ["透明（とうめい）でサラサラしている", "Jernih transparan dan encer"],
    ["煙（けむり）がまったく出（で）ない", "Tidak mengeluarkan asap sama sekali"],
    ["においがまったくしない", "Tidak berbau sama sekali"],
    "Minyak yang rusak berwarna gelap, kental, berbau tengik, mudah berasap pada suhu rendah, dan busanya tidak hilang — harus segera diganti."
  ],
  [
    "rq045", "rp2", "Peralatan Dapur",
    "ガスコンロやフライヤーを使（つか）い終（お）わったあとの正（ただ）しい確認（かくにん）はどれですか。",
    "Tindakan pemeriksaan yang benar setelah selesai menggunakan kompor gas atau deep fryer adalah...",
    ["火（ひ）が完全（かんぜん）に消（き）えていることと、元栓（もとせん）が閉（し）まっていることを確認（かくにん）する", "Memastikan api benar-benar padam dan keran gas utama (元栓) tertutup rapat"],
    ["翌日（よくじつ）すぐ使（つか）えるように弱火（よわび）のままにしておく", "Membiarkan api kecil menyala untuk besok"],
    ["油（あぶら）が熱（あつ）いうちに水（みず）をかけて冷（ひ）やす", "Menyiram air saat minyak masih panas agar cepat dingin"],
    ["元栓（もとせん）は開（あ）けたまま帰（かえ）る", "Pulang dengan membiarkan keran gas utama terbuka"],
    "Selalu pastikan api padam total dan tutup keran gas utama (元栓) setelah selesai bekerja untuk mencegah kebakaran dan kebocoran gas."
  ],
  [
    "rq046", "rp2", "Teknik Memasak",
    "冷凍（れいとう）された肉（にく）や魚（さかな）を衛生的（えいせいてき）に解凍（かいとう）する最（もっと）も適切（てきせつ）な方法はどれですか。",
    "Manakah cara mencairkan (解凍) daging atau ikan beku yang paling higienis di dapur restoran?",
    ["冷蔵庫内（れいぞうこない）または流水（りゅうすい）で低温（ていおん）のまま解凍（かいとう）する", "Dicairkan di dalam kulkas atau di bawah air mengalir bersuhu dingin"],
    ["夏場（なつば）の調理台（ちょうりだい）の上（うえ）に半日（はんにち）放置（ほうち）する", "Dibiarkan di meja dapur pada suhu kamar setengah hari"],
    ["60℃のお湯（ゆ）に長時間（ちょうじかん）つける", "Direndam lama dalam air hangat 60°C"],
    ["一度（いちど）解凍（かいとう）したものを何度（なんど）も再冷凍（さいれいとう）する", "Membekukan ulang berkali-kali setelah dicairkan"],
    "Pencairan di suhu kamar memicu perkembangbiakan bakteri; selalu cairkan di dalam kulkas (低温解凍) atau dengan air dingin mengalir dan jangan dibekukan ulang."
  ],
  [
    "rq047", "rp2", "Peralatan Dapur",
    "スチームコンベクションオーブン（スチコン）の主（おも）な特徴（とくちょう）はどれですか。",
    "Apakah keunggulan utama Steam Convection Oven (スチコン) di dapur restoran modern?",
    ["「焼く」「蒸す」「煮る」など複数（ふくすう）の加熱調理（かねつちょうり）を1台（だい）で管理（かんり）できる", "Dapat menjalankan berbagai metode (panggang, kukus, rebus) dengan kontrol suhu & uap dalam 1 mesin"],
    ["食品（しょくひん）を-20℃以下（いか）に急速冷凍（きゅうそくれいとう）する機械（きかい）である", "Mesin untuk membekukan cepat di bawah -20°C"],
    ["食器（しょっき）を自動（じどう）で洗（あら）う機械（きかい）である", "Mesin pencuci piring otomatis"],
    ["野菜（やさい）を千切（せんぎ）りにする機械（きかい）である", "Mesin pengiris sayur otomatis"],
    "Steam Convection Oven menggabungkan udara panas konveksi dan uap air sehingga mampu memanggang, mengukus, hingga merebus dengan presisi suhu."
  ],
  [
    "rq048", "rp2", "Teknik Memasak",
    "だし（出汁）をとる際（さい）に、日本料理（にほんりょうり）で代表的（だいひょうてき）な素材（そざい）の組（く）み合（あ）わせはどれですか。",
    "Kombinasi bahan klasik manakah yang digunakan untuk membuat kaldu dashi (出汁) dasar masakan Jepang?",
    ["昆布（こんぶ）とかつお節（ぶし）", "Rumput laut kombu (昆布) dan serutan ikan cakalang (かつお節)"],
    ["バターと生（なま）クリーム", "Mentega dan krim kental"],
    ["オリーブオイルとにんにく", "Minyak zaitun dan bawang putih"],
    ["トウガラシと山椒（さんしょう）", "Cabai merah dan lada sansho"],
    "Ichiban dashi (一番だし) dibuat dari kombu (asam glutamat) dan katsuobushi (asam inosinat) yang menciptakan sinergi rasa umami."
  ],
  [
    "rq049", "rp2", "Teknik Memasak",
    "「いためる（炒める）」とき、強火（つよび）で手早（てばや）く調理（ちょうり）する理由（りゆう）は何（なん）ですか。",
    "Mengapa saat menumis sayuran (いためる) sebaiknya dilakukan dengan api besar dan waktu singkat?",
    ["野菜（やさい）から水分（すいぶん）が出（で）すぎるのを防（ふせ）ぎ、シャキシャキした食感（しょっかん）を保（たも）つため", "Agar sayur tidak mengeluarkan terlalu banyak air dan tetap renyah"],
    ["野菜（やさい）を完全（かんぜん）にドロドロにするため", "Agar sayur hancur menjadi bubur"],
    ["油（あぶら）の温度（おんど）を下（さ）げるため", "Untuk menurunkan suhu minyak"],
    ["塩（しお）を使（つか）わなくて済（す）むため", "Agar tidak perlu memakai garam"],
    "Api besar dan waktu singkat menjaga tekstur renyah sayuran serta mencegah tumisan menjadi berair."
  ],
  [
    "rq050", "rp2", "Teknik Memasak",
    "天（てん）ぷらや唐揚（からあ）げを「あげる（揚げる）」とき、一度（いちど）に大量（たいりょう）の食材（しょくざい）を油（あぶら）に入（い）れてはいけない理由（りゆう）はどれですか。",
    "Mengapa saat menggoreng tempura atau karaage (あげる) tidak boleh memasukkan terlalu banyak bahan sekaligus ke dalam minyak?",
    ["油（あぶら）の温度（おんど）が急（きゅう）に下（さ）がり、べたついたり生焼（なまや）けになったりするため", "Suhu minyak turun drastis sehingga hasil gorengan berminyak/lembek dan kurang matang di tengah"],
    ["油（あぶら）の温度（おんど）が300℃以上（いじょう）に上（あ）がるため", "Suhu minyak melonjak di atas 300°C"],
    ["食材（しょくざい）が透明（とうめい）になるため", "Bahan menjadi transparan"],
    ["油（あぶら）の量（りょう）が増（ふ）えるため", "Volume minyak bertambah"],
    "Memasukkan terlalu banyak bahan menurunkan suhu minyak secara drastis sehingga lapisan luar menyerap minyak dan bagian dalam berisiko tidak matang merata."
  ],

  // =========================================================================
  // PAKET 3 (rp3): 16 Teknik Potong Pisau (切り方) (25 soal)
  // =========================================================================
  [
    "rq051", "rp3", "Teknik Potong Pisau",
    "だいこんやきゅうりなどの丸（まる）い野菜（やさい）を、端（はし）から丸（まる）い形（かたち）のまま切（き）る方法（ほうほう）を何（なん）と言（い）いますか。",
    "Teknik memotong sayuran berbentuk silinder (seperti lobak atau mentimun) melintang sehingga berbentuk lingkaran utuh disebut apa?",
    ["輪切（わぎ）り", "Wagiri (輪切り)"],
    ["半月切（はんげつぎ）り", "Hangetsugiri (半月切り)"],
    ["乱切（らんぎ）り", "Rangiri (乱切り)"],
    ["ささがき", "Sasagaki (ささがき)"],
    "輪切り (wagiri) menghasilkan potongan bulat utuh seperti roda."
  ],
  [
    "rq052", "rp3", "Teknik Potong Pisau",
    "丸（まる）い野菜（やさい）を縦（たて）に半分（はんぶん）に切（き）ってから、端（はし）から切（き）る半円（はんえん）の形（かたち）の切り方はどれですか。",
    "Memotong sayur bulat menjadi dua secara memanjang lalu mengirisnya melintang sehingga berbentuk setengah lingkaran disebut apa?",
    ["半月切（はんげつぎ）り", "Hangetsugiri (半月切り)"],
    ["輪切（わぎ）り", "Wagiri (輪切り)"],
    ["いちょう切（ぎ）り", "Ichougiri (いちょう切り)"],
    ["小口切（こぐちぎ）り", "Koguchigiri (小口切り)"],
    "半月切り (hangetsugiri) berarti potongan setengah bulan (setengah lingkaran)."
  ],
  [
    "rq053", "rp3", "Teknik Potong Pisau",
    "だいこんやにんじんを縦（たて）に4等分（とうぶん）にしてから薄（うす）く切（き）る、扇（おうぎ）のような形（かたち）の切り方はどれですか。",
    "Memotong lobak/wortel menjadi 4 bagian memanjang lalu mengiris tipis hingga berbentuk kipas/seperempat lingkaran disebut apa?",
    ["いちょう切（ぎ）り", "Ichougiri (いちょう切り)"],
    ["半月切（はんげつぎ）り", "Hangetsugiri (半月切り)"],
    ["短冊切（たんざくぎ）り", "Tanzakugiri (短冊切り)"],
    ["色紙切（しきしぎ）り", "Shikishigiri (色紙切り)"],
    "いちょう切り (ichougiri) menyerupai bentuk daun ginkgo (seperempat lingkaran)."
  ],
  [
    "rq054", "rp3", "Teknik Potong Pisau",
    "長（なが）ねぎやきゅうりなど細長（ほそなが）い野菜（やさい）を、端（はし）から薄（うす）く輪切（わぎ）りにする切り方を何（なん）と言（い）いますか。",
    "Mengiris tipis sayuran ramping memanjang (seperti daun bawang atau mentimun) dari ujungnya secara tegak lurus disebut apa?",
    ["小口切（こぐちぎ）り", "Koguchigiri (小口切り)"],
    ["斜（なな）め切（ぎ）り", "Nanamegiri (斜め切り)"],
    ["乱切（らんぎ）り", "Rangiri (乱切り)"],
    ["かつらむき", "Katsuramuki (かつらむき)"],
    "小口切り (koguchigiri) adalah irisan tipis bulat dari ujung sayuran ramping seperti daun bawang untuk taburan sup miso."
  ],
  [
    "rq055", "rp3", "Teknik Potong Pisau",
    "長（なが）ねぎやきゅうりなどを、包丁（ほうちょう）を斜（なな）めに入（い）れて切（き）り口（くち）を広（ひろ）くする切り方はどれですか。",
    "Memotong daun bawang atau mentimun dengan posisi pisau miring agar penampangnya lebih lebar disebut apa?",
    ["斜（なな）め切（ぎ）り", "Nanamegiri (斜め切り)"],
    ["小口切（こぐちぎ）り", "Koguchigiri (小口切り)"],
    ["さいの目切（めぎ）り", "Sainomegiri (さいの目切り)"],
    ["みじん切（ぎ）り", "Mijingiri (みじん切り)"],
    "斜め切り (nanamegiri) adalah irisan serong/miring sehingga bentuknya oval memanjang."
  ],
  [
    "rq056", "rp3", "Teknik Potong Pisau",
    "長（なが）さ4〜5cm、幅（はば）1cmくらいの薄（うす）い長方形（ちょうほうけい）に切（き）る方法（ほうほう）はどれですか。",
    "Teknik memotong berbentuk persegi panjang tipis berukuran sekitar panjang 4–5 cm dan lebar 1 cm disebut apa?",
    ["短冊切（たんざくぎ）り", "Tanzakugiri (短冊切り)"],
    ["色紙切（しきしぎ）り", "Shikishigiri (色紙切り)"],
    ["あられ切（ぎ）り", "Araregiri (あられ切り)"],
    ["乱切（らんぎ）り", "Rangiri (乱切り)"],
    "短冊切り (tanzakugiri) berbentuk persegi panjang tipis seperti kertas harapan tanzaku."
  ],
  [
    "rq057", "rp3", "Teknik Potong Pisau",
    "1辺（ぺん）が約（やく）3cmの薄（うす）い正方形（せいほうけい）に切（き）る方法（ほうほう）を何（なん）と言（い）いますか。",
    "Teknik memotong berbentuk persegi sama sisi yang tipis berukuran sekitar 3 cm × 3 cm disebut apa?",
    ["色紙切（しきしぎ）り", "Shikishigiri (色紙切り)"],
    ["短冊切（たんざくぎ）り", "Tanzakugiri (短冊切り)"],
    ["拍子木切（ひょうしぎぎ）り", "Hyoushigigiri (拍子木切り)"],
    ["千切（せんぎ）り", "Sengiri (千切り)"],
    "色紙切り (shikishigiri) berbentuk kotak persegi tipis seperti kertas shikishi."
  ],
  [
    "rq058", "rp3", "Teknik Potong Pisau",
    "長（なが）さ4〜5cm、幅（はば）と厚（あつ）さが約（やく）1cmの四角柱（しかくちゅう）に切（き）る方法（ほうほう）はどれですか。",
    "Teknik memotong berbentuk balok panjang (stik) dengan panjang 4–5 cm serta lebar dan tebal ~1 cm disebut apa?",
    ["拍子木切（ひょうしぎぎ）り", "Hyoushigigiri (拍子木切り)"],
    ["短冊切（たんざくぎ）り", "Tanzakugiri (短冊切り)"],
    ["色紙切（しきしぎ）り", "Shikishigiri (色紙切り)"],
    ["みじん切（ぎ）り", "Mijingiri (みじん切り)"],
    "拍子木切り (hyoushigigiri) berbentuk balok stik seperti alat pukul kayu hyoushigi."
  ],
  [
    "rq059", "rp3", "Teknik Potong Pisau",
    "キャベツやにんじんなどを、ごく細（ほそ）い糸（いと）のように切（き）る方法（ほうほう）を何（なん）と言（い）いますか。",
    "Teknik mengiris kubis atau wortel sangat tipis dan halus memanjang seperti benang/korek api halus disebut apa?",
    ["千切（せんぎ）り", "Sengiri (千切り)"],
    ["乱切（らんぎ）り", "Rangiri (乱切り)"],
    ["拍子木切（ひょうしぎぎ）り", "Hyoushigigiri (拍子木切り)"],
    ["さいの目切（めぎ）り", "Sainomegiri (さいの目切り)"],
    "千切り (sengiri) adalah irisan memanjang super tipis, sangat umum untuk kubis pendamping tonkatsu."
  ],
  [
    "rq060", "rp3", "Teknik Potong Pisau",
    "長（なが）ねぎの白（しろ）い部分（ぶぶん）を、繊維（せんい）にそってごく細（ほそ）い千切（せんぎ）りにする切り方はどれですか。",
    "Mengiris bagian putih daun bawang (長ねぎ) mengikuti seratnya hingga sehalus rambut untuk hiasan ramen/masakan disebut apa?",
    ["しらが（白髪ねぎ）", "Shiraga / Shiraganegi (しらが)"],
    ["小口切（こぐちぎ）り", "Koguchigiri (小口切り)"],
    ["輪切（わぎ）り", "Wagiri (輪切り)"],
    ["ささがき", "Sasagaki (ささがき)"],
    "しらが (白髪ねぎ) adalah irisan super halus bagian putih daun bawang yang menyerupai rambut putih."
  ],
  [
    "rq061", "rp3", "Teknik Potong Pisau",
    "たまねぎやにんにくなどを、細（こま）かく刻（きざ）む切り方を何（なん）と言（い）いますか。",
    "Teknik mencincang bawang bombai atau bawang putih hingga menjadi potongan sangat kecil/halus disebut apa?",
    ["みじん切（ぎ）り", "Mijingiri (みじん切り)"],
    ["輪切（わぎ）り", "Wagiri (輪切り)"],
    ["かつらむき", "Katsuramuki (かつらむき)"],
    ["色紙切（しきしぎ）り", "Shikishigiri (色紙切り)"],
    "みじん切り (mijingiri) adalah potongan cincang sangat halus."
  ],
  [
    "rq062", "rp3", "Teknik Potong Pisau",
    "1辺（ぺん）が1〜1.5cmのサイコロのような立方体（りっぽうたい）に切（き）る方法（ほうほう）はどれですか。",
    "Teknik memotong berbentuk dadu kubus berukuran sisi sekitar 1–1,5 cm disebut apa?",
    ["さいの目切（めぎ）り", "Sainomegiri (さいの目切り)"],
    ["あられ切（ぎ）り", "Araregiri (あられ切り)"],
    ["千切（せんぎ）り", "Sengiri (千切り)"],
    ["半月切（はんげつぎ）り", "Hangetsugiri (半月切り)"],
    "さいの目切り (sainomegiri) berbentuk kubus dadu ~1–1,5 cm (seperti potongan tahu sup miso)."
  ],
  [
    "rq063", "rp3", "Teknik Potong Pisau",
    "さいの目切（めぎ）りよりさらに小（ちい）さい、約（やく）5mm角（かく）の立方体（りっぽうたい）に切（き）る方法はどれですか。",
    "Potongan dadu kubus yang lebih kecil dari sainomegiri, yaitu berukuran sekitar 5 mm × 5 mm, disebut apa?",
    ["あられ切（ぎ）り", "Araregiri (あられ切り)"],
    ["拍子木切（ひょうしぎぎ）り", "Hyoushigigiri (拍子木切り)"],
    ["短冊切（たんざくぎ）り", "Tanzakugiri (短冊切り)"],
    ["乱切（らんぎ）り", "Rangiri (乱切り)"],
    "あられ切り (araregiri) adalah potongan dadu kecil (~5 mm), berada di antara さいの目切り (~1 cm) dan みじん切り (cincang)."
  ],
  [
    "rq064", "rp3", "Teknik Potong Pisau",
    "ごぼうなどを回（まわ）しながら、鉛筆（えんぴつ）を削（けず）るように薄（うす）くそぎ切（ぎ）りにする方法はどれですか。",
    "Teknik menyerut miring tipis gobo sambil diputar seperti meraut pensil hingga berbentuk seperti daun bambu disebut apa?",
    ["ささがき", "Sasagaki (ささがき)"],
    ["かつらむき", "Katsuramuki (かつらむき)"],
    ["輪切（わぎ）り", "Wagiri (輪切り)"],
    ["色紙切（しきしぎ）り", "Shikishigiri (色紙切り)"],
    "ささがき (sasagaki) adalah teknik menyerut tipis seperti daun bambu (笹の葉), khas untuk gobo."
  ],
  [
    "rq065", "rp3", "Teknik Potong Pisau",
    "だいこんなどを回（まわ）しながら、長（なが）い帯状（おびじょう）に薄（うす）くむいていく日本料理（にほんりょうり）の技術（ぎじゅつ）はどれですか。",
    "Teknik khas masakan Jepang mengupas lobak sambil diputar menjadi lembaran tipis panjang (untuk tsuma sashimi) disebut apa?",
    ["かつらむき", "Katsuramuki (かつらむき)"],
    ["ささがき", "Sasagaki (ささがき)"],
    ["乱切（らんぎ）り", "Rangiri (乱切り)"],
    ["小口切（こぐちぎ）り", "Koguchigiri (小口切り)"],
    "かつらむき (katsuramuki) mengupas melingkar tipis menjadi satu lembaran panjang kontinu."
  ],
  [
    "rq066", "rp3", "Teknik Potong Pisau",
    "にんじんやなすなどを回（まわ）しながら斜（なな）めに切（き）り、大（おお）きさをそろえつつ表面積（ひょうめんせき）を広（ひろ）くする切り方はどれですか。",
    "Teknik memotong wortel atau terong secara miring sambil diputar agar ukurannya seragam namun luas permukaannya besar disebut apa?",
    ["乱切（らんぎ）り", "Rangiri (乱切り)"],
    ["輪切（わぎ）り", "Wagiri (輪切り)"],
    ["千切（せんぎ）り", "Sengiri (千切り)"],
    ["みじん切（ぎ）り", "Mijingiri (みじん切り)"],
    "乱切り (rangiri) memperluas permukaan potongan sehingga panas dan bumbu cepat meresap (cocok untuk kare dan semur)."
  ],
  [
    "rq067", "rp3", "Perbandingan Potongan",
    "「短冊切（たんざくぎ）り」と「拍子木切（ひょうしぎぎ）り」の違（ちが）いとして正（ただ）しいものはどれですか。",
    "Apakah perbedaan antara 短冊切り (tanzakugiri) dan 拍子木切り (hyoushigigiri)?",
    ["短冊切（たんざくぎ）りは薄（うす）い板状（いたじょう）、拍子木切（ひょうしぎぎ）りは厚（あつ）みのある棒状（ぼうじょう）", "Tanzakugiri berbentuk lempengan tipis, sedangkan hyoushigigiri berbentuk balok/stik tebal"],
    ["短冊切（たんざくぎ）りは丸（まる）く、拍子木切（ひょうしぎぎ）りは三角形（さんかくけい）", "Tanzakugiri bulat, sedangkan hyoushigigiri segitiga"],
    ["短冊切（たんざくぎ）りは魚（さかな）専用（せんよう）である", "Tanzakugiri khusus ikan"],
    ["どちらも全（まった）く同（おな）じ形（かたち）である", "Keduanya persis sama"],
    "Keduanya punya panjang ~4–5 cm dan lebar ~1 cm, tetapi 短冊切り diiris tipis (~2 mm), sedangkan 拍子木切り tebal (~1 cm)."
  ],
  [
    "rq068", "rp3", "Perbandingan Potongan",
    "「さいの目切（めぎ）り」「あられ切（ぎ）り」「みじん切（ぎ）り」を大（おお）きい順（じゅん）に並（なら）べたものはどれですか。",
    "Urutan ukuran potongan dari yang PALING BESAR ke yang PALING KECIL adalah...",
    ["さいの目切（めぎ）り → あられ切（ぎ）り → みじん切（ぎ）り", "Sainomegiri (~1 cm) → Araregiri (~5 mm) → Mijingiri (cincang halus)"],
    ["みじん切（ぎ）り → あられ切（ぎ）り → さいの目切（めぎ）り", "Mijingiri → Araregiri → Sainomegiri"],
    ["あられ切（ぎ）り → さいの目切（めぎ）り → みじん切（ぎ）り", "Araregiri → Sainomegiri → Mijingiri"],
    ["さいの目切（めぎ）り → みじん切（ぎ）り → あられ切（ぎ）り", "Sainomegiri → Mijingiri → Araregiri"],
    "さいの目切り (~1–1,5 cm) paling besar, diikuti あられ切り (~5 mm), lalu みじん切り (cincang sangat halus)."
  ],
  [
    "rq069", "rp3", "Perbandingan Potongan",
    "「輪切（わぎ）り」「半月切（はんげつぎ）り」「いちょう切（ぎ）り」の関係（かんけい）として正（ただ）しいものはどれですか。",
    "Hubungan yang benar antara 輪切り, 半月切り, dan いちょう切り adalah...",
    ["丸（まる）い形（かたち）を、そのまま＝輪切（わぎ）り、1/2＝半月切（はんげつぎ）り、1/4＝いちょう切（ぎ）り", "Lingkaran utuh = wagiri, 1/2 = hangetsugiri, 1/4 = ichougiri"],
    ["すべて長方形（ちょうほうけい）の切り方である", "Semuanya potongan persegi panjang"],
    ["輪切（わぎ）りが最（もっと）も小（ちい）さく、いちょう切（ぎ）りが最（もっと）も大（おお）きい", "Wagiri paling kecil dan ichougiri paling besar"],
    ["すべてねぎ専用（せんよう）の切り方である", "Semuanya khusus daun bawang"],
    "Ketiganya berbasis irisan penampang bulat: utuh (輪切り), setengah (半月切り), dan seperempat (いちょう切り)."
  ],
  [
    "rq070", "rp3", "Aplikasi Potongan",
    "刺身（さしみ）の「つま（細（ほそ）いだいこん）」を作（つく）るとき、最初（さいしょ）に行（おこな）う切り方はどれですか。",
    "Untuk membuat hiasan lobak halus (つま) pada sashimi, teknik potong apa yang dilakukan terlebih dahulu?",
    ["かつらむきをしてから千切（せんぎ）りにする", "Melakukan katsuramuki terlebih dahulu lalu diiris sengiri"],
    ["乱切（らんぎ）りをしてからみじん切（ぎ）りにする", "Melakukan rangiri lalu mijingiri"],
    ["ささがきをしてから輪切（わぎ）りにする", "Melakukan sasagaki lalu wagiri"],
    ["あられ切（ぎ）りにする", "Memotong araregiri"],
    "Lobak dikupas lembaran panjang tipis (かつらむき) lalu ditumpuk dan diiris halus memanjang (千切り) menjadi tsuma sashimi."
  ],
  [
    "rq071", "rp3", "Aplikasi Potongan",
    "きんぴらごぼうや豚汁（とんじる）のごぼうを、味（あじ）がしみやすく薄（うす）く切（き）るのに適（てき）した方法はどれですか。",
    "Teknik potong yang paling cocok untuk gobo pada sup tonjiru agar cepat empuk dan meresap adalah...",
    ["ささがき", "Sasagaki (ささがき)"],
    ["色紙切（しきしぎ）り", "Shikishigiri (色紙切り)"],
    ["かつらむき", "Katsuramuki (かつらむき)"],
    ["しらが", "Shiraga (しらが)"],
    "ささがき menghasilkan irisan tipis meruncing yang mempercepat pematangan gobo yang berserat keras."
  ],
  [
    "rq072", "rp3", "Aplikasi Potongan",
    "みそ汁（しる）の薬味（やくみ）として長（なが）ねぎを薄（うす）く丸（まる）く切（き）るとき、どの切り方を使（つか）いますか。",
    "Untuk memotong daun bawang tipis melingkar sebagai taburan sup miso, teknik apa yang dipakai?",
    ["小口切（こぐちぎ）り", "Koguchigiri (小口切り)"],
    ["かつらむき", "Katsuramuki (かつらむき)"],
    ["乱切（らんぎ）り", "Rangiri (乱切り)"],
    ["拍子木切（ひょうしぎぎ）り", "Hyoushigigiri (拍子木切り)"],
    "小口切り menghasilkan irisan bulat tipis dari ujung daun bawang."
  ],
  [
    "rq073", "rp3", "Aplikasi Potongan",
    "筑前煮（ちくぜんに）やカレーのように、根菜（こんさい）に火（ひ）と味（あじ）を通（とお）しやすくする切り方はどれですか。",
    "Pada masakan semur (筑前煮) atau kari, teknik potong apa yang membuat sayuran akar cepat matang dan bumbu meresap?",
    ["乱切（らんぎ）り", "Rangiri (乱切り)"],
    ["しらが", "Shiraga (しらが)"],
    ["かつらむき", "Katsuramuki (かつらむき)"],
    ["小口切（こぐちぎ）り", "Koguchigiri (小口切り)"],
    "乱切り memperbesar luas permukaan bahan dibanding potongan biasa sehingga bumbu cepat meresap."
  ],
  [
    "rq074", "rp3", "Keselamatan Pisau",
    "包丁（ほうちょう）を使（つか）って野菜（やさい）を切（き）るとき、食材（しょくざい）を押（お）さえる左（ひだり）手（て）（きき手（て）と反対（はんたい）の手）の形（かたち）として安全（あんぜん）なのはどれですか。",
    "Posisi jari tangan kiri (tangan penahan bahan) yang aman saat memotong sayuran dengan pisau adalah...",
    ["指先（ゆびさき）を内側（うちがわ）に軽（かる）く曲（ま）げる（猫（ねこ）の手（て））", "Menekuk ujung jari sedikit ke dalam (posisi 'tangan kucing' / 猫の手)"],
    ["指（ゆび）をまっすぐ伸（の）ばして刃（は）の前（まえ）に置（お）く", "Meluruskan jari tepat di depan mata pisau"],
    ["食材（しょくざい）を空（くう）中（ちゅう）に持（も）って切（き）る", "Memegang bahan di udara tanpa talenan"],
    ["包丁（ほうちょう）の刃（は）を手（て）で押（お）さえる", "Menahan bagian tajam pisau dengan tangan"],
    "Posisi 猫の手 (jari ditekuk ke dalam) melindungi ujung jari dari mata pisau sambil menjadikan ruas jari sebagai pemandu."
  ],
  [
    "rq075", "rp3", "Jenis Pisau Jepang",
    "魚（さかな）をおろしたり骨（ほね）を切（き）ったりするのに適（てき）した、刃（は）に厚（あつ）みのある和包丁（わぼうちょう）はどれですか。",
    "Pisau Jepang berbilah tebal yang dirancang khusus untuk memfillet ikan dan memotong tulang ikan adalah...",
    ["出刃包丁（でばぼうちょう）", "Deba bouchou (出刃包丁)"],
    ["菜切（なき）り包丁（ぼうちょう）", "Nakiri bouchou (菜切り包丁)"],
    ["ペティナイフ", "Petty knife (ペティナイフ)"],
    ["パン切（き）り包丁（ぼうちょう）", "Pisau roti bergerigi (パン切り包丁)"],
    "出刃包丁 (Deba) memiliki bilah tebal dan kuat khusus untuk mengolah ikan, sedangkan 菜切り untuk sayuran dan 柳刃 (yanagiba) untuk mengiris sashimi."
  ],
];

export const RESTAURANT_BANK_1: RestaurantQuestion[] = buildRestaurantQuestions(RAW_BANK_1, 0);
