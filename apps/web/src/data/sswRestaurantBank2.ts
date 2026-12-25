import type { RestaurantPackId, RestaurantQuestion } from "./sswRestaurantData";
import { buildRestaurantQuestions } from "./sswRestaurantBank1";

type OptTuple = [string, string];
type RawQ = [
  string,
  RestaurantPackId,
  string,
  string,
  string,
  OptTuple,
  OptTuple,
  OptTuple,
  OptTuple,
  string
];

const RAW_BANK_2: RawQ[] = [
  // =========================================================================
  // PAKET 4 (rp4): Higiene Dapur Restoran, Suhu & HACCP 3 Kelompok (25 soal)
  // =========================================================================
  [
    "rq076", "rp4", "3 Prinsip Keracunan",
    "細菌性（さいきんせい）食中毒（しょくちゅうどく）を予防（よぼう）するための「3原則（げんそく）」として正（ただ）しい組（く）み合（あ）わせはどれですか。",
    "Manakah kombinasi 3 prinsip utama pencegahan keracunan makanan akibat bakteri?",
    ["つけない・増（ふ）やさない・やっつける", "Jangan menempelkan, jangan memperbanyak, dan musnahkan"],
    ["見（み）ない・聞（き）かない・言（い）わない", "Tidak melihat, tidak mendengar, tidak bicara"],
    ["冷（ひ）やす・凍（こお）らせる・捨（す）てる", "Dinginkan, bekukan, dan buang"],
    ["切（き）る・焼（や）く・盛（も）り付（つ）ける", "Potong, panggang, dan sajikan"],
    "3 prinsip pencegahan keracunan bakteri: つけない (kebersihan/cuci tangan), 増やさない (kontrol suhu dingin), やっつける (pemanasan memadai)."
  ],
  [
    "rq077", "rp4", "Suhu Pemanasan",
    "一般（いっぱん）的（てき）な食中毒菌（しょくちゅうどくきん）をやっつけるための加熱（かねつ）の目安（めやす）はどれですか。",
    "Berapakah standar pemanasan inti (中心部) untuk memusnahkan bakteri keracunan makanan umum?",
    ["中心部（ちゅうしんぶ）を75℃以上（いじょう）で1分間以上（ぷんかんいじょう）", "Bagian inti ≥ 75°C selama minimal 1 menit"],
    ["表面（ひょうめん）だけを50℃で10秒間（びょうかん）", "Hanya permukaan 50°C selama 10 detik"],
    ["中心部（ちゅうしんぶ）を40℃で5分間（ふんかん）", "Bagian inti 40°C selama 5 menit"],
    ["常温（じょうおん）で1時間（じかん）置（お）く", "Didiamkan di suhu kamar selama 1 jam"],
    "Standar umum pemanasan aman di Jepang adalah suhu inti makanan ≥ 75°C selama minimal 1 menit."
  ],
  [
    "rq078", "rp4", "Norovirus",
    "ノロウイルスによる食中毒（しょくちゅうどく）を防（ふせ）ぐための、二枚貝（にまいがい）などの中心部（ちゅうしんぶ）の加熱（かねつ）目安（めやす）はどれですか。",
    "Berapakah standar pemanasan inti kerang/makanan untuk menonaktifkan Norovirus?",
    ["85〜90℃で90秒間以上（びょうかんいじょう）", "85–90°C selama minimal 90 detik"],
    ["60℃で30秒間（びょうかん）", "60°C selama 30 detik"],
    ["50℃で1分間（ぷんかん）", "50°C selama 1 menit"],
    ["冷蔵庫（れいぞうこ）で1時間（じかん）冷（ひ）やす", "Didinginkan di kulkas 1 jam"],
    "Norovirus lebih tahan panas dibanding bakteri umum, sehingga butuh pemanasan inti 85–90°C selama minimal 90 detik."
  ],
  [
    "rq079", "rp4", "Norovirus",
    "ノロウイルスの消毒（しょうどく）に有効（ゆうこう）な薬剤（やくざい）はどれですか。",
    "Bahan disinfektan manakah yang efektif menonaktifkan Norovirus pada peralatan atau permukaan dapur?",
    ["次亜塩素酸（じあえんそさん）ナトリウム水溶液（すいようえき）", "Larutan natrium hipoklorit (次亜塩素酸ナトリウム)"],
    ["アルコール消毒液（しょうどくえき）のみ", "Hanya cairan alkohol"],
    ["水道水（すいどうすい）のみ", "Hanya air keran"],
    ["食用油（しょくようあぶら）", "Minyak makan"],
    "Alkohol tidak efektif terhadap Norovirus; gunakan larutan natrium hipoklorit (klorin) dengan konsentrasi sesuai prosedur."
  ],
  [
    "rq080", "rp4", "Bakteri Keracunan",
    "生（なま）の鶏肉（とりにく）に付（つ）いていることが多（おお）く、加熱不足（かねつぶそく）で食中毒（しょくちゅうどく）を起（お）こしやすい細菌（さいきん）はどれですか。",
    "Bakteri apa yang sering terdapat pada daging ayam mentah dan menyebabkan keracunan bila dimasak kurang matang?",
    ["カンピロバクター", "Campylobacter (カンピロバクター)"],
    ["ボツリヌス菌（きん）", "Clostridium botulinum"],
    ["アニサキス", "Anisakis (parasit ikan laut)"],
    ["黄色（おうしょく）ブドウ球菌（きゅうきん）のみ", "Hanya Staphylococcus aureus"],
    "Campylobacter sangat sering mengontaminasi daging ayam mentah; pastikan ayam selalu matang hingga ke tengah dan pisahkan talenannya."
  ],
  [
    "rq081", "rp4", "Bakteri Keracunan",
    "手（て）の傷口（きずぐち）や化膿（かのう）した部分（ぶぶん）に多（おお）く存在（そんざい）し、おにぎりなどを素手（すで）で握（にぎ）ると増（ふ）える毒素型（どくそがた）の菌（きん）はどれですか。",
    "Bakteri penghasil toksin tahan panas yang banyak terdapat pada luka bernanah di tangan saat membuat onigiri dengan tangan kosong adalah...",
    ["黄色（おうしょく）ブドウ球菌（きゅうきん）", "Staphylococcus aureus (黄色ブドウ球菌)"],
    ["腸炎（ちょうえん）ビブリオ", "Vibrio parahaemolyticus"],
    ["カンピロバクター", "Campylobacter"],
    ["ノロウイルス", "Norovirus"],
    "Staphylococcus aureus menghasilkan racun enterotoksin tahan panas; staf dengan luka di tangan wajib memakai sarung tangan sekali pakai."
  ],
  [
    "rq082", "rp4", "Bakteri Spora",
    "カレーやシチューを大鍋（おおなべ）で作（つく）って常温（じょうおん）でゆっくり冷（さ）ますと増（ふ）えやすい、芽胞（がほう）を作（つく）る細菌（さいきん）はどれですか。",
    "Bakteri pembentuk spora (芽胞) yang mudah berkembang biak saat kari atau sup porsi besar dibiarkan mendingin perlahan di suhu kamar adalah...",
    ["ウェルシュ菌（きん）", "Clostridium perfringens (ウェルシュ菌)"],
    ["腸炎（ちょうえん）ビブリオ", "Vibrio parahaemolyticus"],
    ["アニサキス", "Anisakis"],
    ["ノロウイルス", "Norovirus"],
    "Clostridium perfringens membentuk spora tahan panas dan tumbuh cepat di suhu hangat anaerobik dalam panci besar; dinginkan cepat dalam wadah kecil/dangkal."
  ],
  [
    "rq083", "rp4", "Parasit Ikan",
    "サバやイカなどの生鮮魚介類（せいせんぎょかいるい）に寄生（きせい）し、刺身（さしみ）などで激（はげ）しい腹痛（ふくつう）を起（お）こす寄生虫（きせいちゅう）はどれですか。",
    "Parasit pada ikan laut mentah (seperti makarel/saba atau cumi) yang menyebabkan sakit perut hebat jika termakan hidup pada sashimi adalah...",
    ["アニサキス", "Anisakis (アニサキス)"],
    ["サルモネラ属菌（ぞくきん）", "Salmonella"],
    ["ウェルシュ菌（きん）", "Clostridium perfringens"],
    ["大腸菌（だいちょうきん）O157", "E. coli O157"],
    "Anisakis mati dengan pembekuan -20°C selama ≥ 24 jam atau pemanasan ≥ 60°C selama ≥ 1 menit, serta pemeriksaan visual saat memotong ikan."
  ],
  [
    "rq084", "rp4", "Suhu Penyimpanan",
    "食中毒菌（しょくちゅうどくきん）が最（もっと）も増（ふ）えやすい「危険温度帯（きけんおんどたい）」はおよそ何度（なんど）ですか。",
    "Berapakah rentang 'zona suhu bahaya' (危険温度帯) di mana bakteri keracunan makanan tumbuh paling cepat?",
    ["10℃〜60℃（特（とく）に30℃〜40℃）", "10°C – 60°C (terutama puncak di 30°C – 40°C)"],
    ["-20℃〜-15℃", "-20°C – -15°C"],
    ["0℃〜4℃", "0°C – 4°C"],
    ["80℃〜100℃", "80°C – 100°C"],
    "Bakteri berkembang biak pesat di suhu 10°C–60°C, dengan puncak sekitar 30–40°C (suhu tubuh manusia)."
  ],
  [
    "rq085", "rp4", "Suhu Penyimpanan",
    "飲食店（いんしょくてん）における冷蔵庫（れいぞうこ）と冷凍庫（れいとうこ）の標準的（ひょうじゅんてき）な管理温度（かんりおんど）はどれですか。",
    "Berapakah standar suhu penyimpanan kulkas dan freezer di restoran Jepang?",
    ["冷蔵庫（れいぞうこ）10℃以下（いか）（肉（にく）・魚（さかな）は4℃以下）、冷凍庫（れいとうこ）-15℃以下", "Kulkas ≤ 10°C (daging/ikan ≤ 4°C) dan Freezer ≤ -15°C"],
    ["冷蔵庫（れいぞうこ）20℃以下（いか）、冷凍庫（れいとうこ）0℃以下", "Kulkas ≤ 20°C dan Freezer ≤ 0°C"],
    ["冷蔵庫（れいぞうこ）15℃以下（いか）、冷凍庫（れいとうこ）-5℃以下", "Kulkas ≤ 15°C dan Freezer ≤ -5°C"],
    ["温度管理（おんどかんり）は夏（なつ）だけ行（おこな）えばよい", "Pengukuran suhu cukup di musim panas saja"],
    "Standar restoran: kulkas ≤ 10°C (khusus daging & ikan mentah ≤ 4°C) dan freezer ≤ -15°C, diperiksa dan dicatat rutin."
  ],
  [
    "rq086", "rp4", "Kontaminasi Silang",
    "生肉（なまにく）を切（き）ったまな板（いた）と包丁（ほうちょう）で、そのままサラダ用（よう）のきゅうりを切（き）ると何が起（お）きますか。",
    "Apa yang terjadi jika talenan dan pisau bekas memotong daging mentah langsung dipakai memotong mentimun untuk salad?",
    ["交差汚染（こうさおせん）（二次汚染・にじおせん）が起（お）き、食中毒（しょくちゅうどく）の原因（げんいん）になる", "Terjadi kontaminasi silang (交差汚染) yang memicu keracunan makanan"],
    ["きゅうりの味（あじ）がおいしくなる", "Rasa mentimun menjadi lebih gurih"],
    ["加熱（かねつ）しなくても菌（きん）は自動的（じどうてき）に消（き）える", "Bakteri otomatis hilang tanpa pemanasan"],
    ["まな板（いた）の寿命（じゅみょう）が延（の）びる", "Talenan menjadi lebih awet"],
    "Selalu pisahkan talenan/pisau (misalnya dibedakan warna) antara bahan mentah dan makanan siap saji, serta cuci & sanitasi setiap selesai pakai."
  ],
  [
    "rq087", "rp4", "HACCP Restoran",
    "飲食店（いんしょくてん）のHACCP（ハサップ）では、メニューを調理工程（ちょうりこうてい）によっていくつのグループに分（わ）けますか。",
    "Dalam panduan HACCP restoran Jepang, menu makanan dikelompokkan menjadi berapa kelompok berdasarkan proses pemanasannya?",
    ["3つのグループ（非加熱・加熱後提供・加熱後冷却再加熱）", "3 kelompok (tanpa pemanasan, dipanaskan lalu disajikan, dipanaskan-didinginkan-dipanaskan lagi)"],
    ["1つのグループのみ", "Hanya 1 kelompok"],
    ["10のグループ", "10 kelompok"],
    ["メニューの値段（ねだん）ごとに分（わ）ける", "Dibagi berdasarkan harga menu"],
    "HACCP restoran mengelompokkan menu ke dalam 3 kelompok: Kelompok 1 (tanpa pemanasan), Kelompok 2 (panaskan & sajikan hangat), Kelompok 3 (panaskan-dinginkan-panaskan ulang)."
  ],
  [
    "rq088", "rp4", "HACCP Restoran",
    "飲食店（いんしょくてん）HACCPの「第（だい）1グループ（加熱（かねつ）しないもの）」に該当（がいとう）するメニューはどれですか。",
    "Menu manakah yang masuk Kelompok 1 (tanpa pemanasan) dalam HACCP restoran?",
    ["刺身（さしみ）・生野菜（なまやさい）サラダ・冷奴（ひややっこ）", "Sashimi, salad sayur segar, dan tahu dingin (hiyayakko)"],
    ["ステーキ・ハンバーグ・唐揚（からあ）げ", "Steak, hamburg, dan karaage"],
    ["カレー・シチュー・煮物（にもの）", "Kari, semur, dan nimono"],
    ["ラーメンの熱（あつ）いスープ", "Kuah ramen panas"],
    "Kelompok 1 adalah hidangan tanpa proses pemanasan sehingga kontrol utamanya adalah suhu dingin dan cegah kontaminasi silang."
  ],
  [
    "rq089", "rp4", "HACCP Restoran",
    "飲食店（いんしょくてん）HACCPの「第（だい）2グループ（加熱（かねつ）して熱（あつ）いうちに提供（ていきょう）するもの）」はどれですか。",
    "Menu manakah yang termasuk Kelompok 2 (dipanaskan dan langsung disajikan hangat) dalam HACCP restoran?",
    ["ステーキ・焼（や）き魚（ざかな）・天（てん）ぷら", "Steak, ikan bakar, dan tempura"],
    ["刺身（さしみ）・生（なま）サラダ", "Sashimi dan salad mentah"],
    ["冷（つめ）たいアイスクリーム", "Es krim dingin"],
    ["前日（ぜんじつ）に作（つく）って冷（ひ）やしたカレー", "Kari yang dimasak kemarin lalu didinginkan"],
    "Kelompok 2 dipanaskan matang lalu segera disajikan hangat kepada pelanggan; fokus utamanya memastikan pemanasan inti cukup."
  ],
  [
    "rq090", "rp4", "HACCP Restoran",
    "飲食店（いんしょくてん）HACCPの「第（だい）3グループ（加熱（かねつ）→冷却（れいきゃく）→再加熱（さいかねつ））」で特（とく）に重要（じゅうよう）な管理（かんり）はどれですか。",
    "Pada Kelompok 3 HACCP restoran (panaskan → dinginkan → panaskan ulang), titik kontrol apakah yang paling kritis?",
    ["危険温度帯（きけんおんどたい）を素早（すばや）く通過（つうか）させる急速冷却（きゅうそくれいきゃく）と十分（じゅうぶん）な再加熱（さいかねつ）", "Pendinginan cepat melewati zona bahaya dan pemanasan ulang yang cukup"],
    ["常温（じょうおん）で一晩（ひとばん）ゆっくり冷（さ）ますこと", "Mendinginkan perlahan di suhu kamar semalaman"],
    ["再加熱（さいかねつ）をぬるい40℃で止（と）めること", "Menghentikan pemanasan ulang di suhu hangat 40°C"],
    ["記録（きろく）を一切（いっさい）つけないこと", "Tidak mencatat suhu sama sekali"],
    "Kelompok 3 (seperti kari/sup) melewati zona suhu bahaya dua kali, sehingga pendinginan cepat dan pemanasan ulang sempurna sangat krusial."
  ],
  [
    "rq091", "rp4", "Kebersihan Pribadi",
    "調理従事者（ちょうりじゅうじしゃ）が下痢（げり）やおう吐（と）などの症状（しょうじょう）があるとき、どう対応（たいおう）すべきですか。",
    "Apa yang harus dilakukan staf dapur jika mengalami gejala diare atau muntah?",
    ["すぐ責任者（せきにんしゃ）に報告（ほうこく）し、調理作業（ちょうりさぎょう）を行（おこな）わない", "Segera lapor ke penanggung jawab/manajer dan tidak melakukan pekerjaan memasak"],
    ["薬（くすり）を飲（の）んで誰（だれ）にも言（い）わずに働（はたら）く", "Minum obat lalu bekerja diam-diam tanpa melapor"],
    ["マスクだけしていれば生（なま）ものを触（さわ）ってもよい", "Boleh menyentuh bahan mentah asal memakai masker"],
    ["手洗（てあら）いを省略（しょうりゃく）して早（はや）く帰（かえ）る", "Melewatkan cuci tangan agar cepat pulang"],
    "Staf dengan diare/muntah berisiko menularkan Norovirus ke makanan; wajib segera melapor ke manajer dan tidak menangani makanan."
  ],
  [
    "rq092", "rp4", "Cuci Tangan",
    "衛生的（えいせいてき）な手洗（てあら）いで、特（とく）に洗（あら）い残（のこ）しが多（おお）いため丁寧（ていねい）に洗（あら）うべき場所（ばしょ）はどれですか。",
    "Bagian tangan manakah yang paling sering terlewat saat mencuci tangan sehingga harus digosok ekstra teliti?",
    ["指先（ゆびさき）・爪（つめ）の間（あいだ）・指（ゆび）の間（あいだ）・親指（おやゆび）の付（つ）け根（ね）・手首（てくび）", "Ujung jari, sela kuku, sela jari, pangkal ibu jari, dan pergelangan tangan"],
    ["手（て）のひらの中央（ちゅうおう）だけ", "Hanya bagian tengah telapak tangan"],
    ["ひじの上（うえ）だけ", "Hanya di atas siku"],
    ["水（みず）でさっと流（なが）すだけでよい", "Cukup dibilas air sebentar"],
    "Ujung jari, bawah kuku, sela jari, pangkal ibu jari, dan pergelangan tangan adalah area paling sering tertinggal kuman."
  ],
  [
    "rq093", "rp4", "Batas Tanggal",
    "「消費期限（しょうひきげん）」と「賞味期限（しょうみきげん）」の違（ちが）いとして正（ただ）しいものはどれですか。",
    "Apakah perbedaan yang benar antara 消費期限 (shouhi kigen) dan 賞味期限 (shoumi kigen)?",
    ["消費期限（しょうひきげん）は安全（あんぜん）に食（た）べられる期限（きげん）、賞味期限（しょうみきげん）はおいしく食（た）べられる期限（きげん）", "消費期限 adalah batas aman konsumsi (produk cepat rusak), sedangkan 賞味期限 adalah batas rasa terbaik"],
    ["どちらも期限（きげん）が過（す）ぎても問題（もんだい）なく提供（ていきょう）できる", "Keduanya tetap aman disajikan walau sudah lewat"],
    ["消費期限（しょうひきげん）は缶詰（かんづめ）など長持（ながも）ちする食品（しょくひん）に使（つか）う", "消費期限 dipakai untuk makanan awet seperti kalengan"],
    ["賞味期限（しょうみきげん）を1日（にち）でも過（す）ぎるとすぐ毒（どく）になる", "賞味期限 lewat 1 hari langsung beracun"],
    "消費期限 berlaku untuk makanan mudah basi (bento, daging segar) dan tidak boleh dipakai jika lewat; 賞味期限 adalah batas kualitas rasa terbaik."
  ],
  [
    "rq094", "rp4", "FIFO Restoran",
    "食材（しょくざい）の在庫管理（ざいこかんり）の基本（きほん）「先入（さきい）れ先出（さきだ）し（FIFO）」の意味（いみ）はどれですか。",
    "Apakah arti prinsip manajemen stok dapur 'First-In, First-Out' (先入れ先出し)?",
    ["先（さき）に仕入（しい）れた（期限（きげん）が近（ちか）い）食材（しょくざい）から順（じゅん）に使（つか）うこと", "Menggunakan bahan yang lebih dulu masuk (atau lebih dekat kedaluwarsa) terlebih dahulu"],
    ["新（あたら）しく届（とど）いた食材（しょくざい）から先（さき）に使（つか）うこと", "Menggunakan bahan yang paling baru datang terlebih dahulu"],
    ["高（たか）い食材（しょくざい）から順（じゅん）に使（つか）うこと", "Menggunakan bahan termahal terlebih dahulu"],
    ["冷蔵（れいぞう）と冷凍（れいとう）を混（ま）ぜて置（お）くこと", "Mencampur bahan kulkas dan freezer"],
    "先入れ先出し (FIFO) mencegah bahan lama menumpuk dan kedaluwarsa di belakang rak."
  ],
  [
    "rq095", "rp4", "Alergen Wajib",
    "日本（にほん）で表示（ひょうじ）が義務（ぎむ）づけられている特定原材料（とくていげんざいりょう）（8品目・ひんもく）に含（ふく）まれる組（く）み合（あ）わせはどれですか。",
    "Manakah kombinasi bahan yang termasuk dalam 8 alergen wajib label di Jepang (特定原材料 8品目)?",
    ["えび・かに・くるみ・小麦（こむぎ）・そば・卵（たまご）・乳（にゅう）・落花生（らっかせい）", "Udang, kepiting, kenari (walnut), gandum, soba, telur, susu, dan kacang tanah"],
    ["りんご・バナナ・もも・オレンジ", "Apel, pisang, persik, dan jeruk"],
    ["にんじん・だいこん・キャベツ・ねぎ", "Wortel, lobak, kubis, dan daun bawang"],
    ["米（こめ）・水（みず）・塩（しお）・砂糖（さとう）", "Beras, air, garam, dan gula"],
    "8 alergen wajib (特定原材料) di Jepang: えび, かに, くるみ (ditambahkan terbaru), 小麦, そば, 卵, 乳, 落花生."
  ],
  [
    "rq096", "rp4", "Kebersihan Dapur",
    "食材（しょくざい）や食器（しょっき）の箱（はこ）を厨房（ちゅうぼう）の床（ゆか）に直接（ちょくせつ）置（お）いてはいけない理由（りゆう）はどれですか。",
    "Mengapa kotak bahan makanan atau piring tidak boleh diletakkan langsung di atas lantai dapur?",
    ["床（ゆか）の水（みず）はねや汚れ（よごれ）、細菌（さいきん）による汚染（おせん）を防（ふせ）ぐため", "Untuk mencegah kontaminasi dari percikan air lantai, kotoran, dan bakteri"],
    ["床（ゆか）が傷（きず）つくだけだから", "Hanya karena takut lantai tergores"],
    ["箱（はこ）が重（おも）くなるから", "Karena kotak menjadi lebih berat"],
    ["冷蔵（れいぞう）効果（こうか）が高（たか）すぎるから", "Karena efek pendinginan lantai terlalu tinggi"],
    "Bahan dan peralatan harus diletakkan di atas rak/palet (スノコ/ラック) dengan jarak aman dari lantai agar bebas cipratan air kotor."
  ],
  [
    "rq097", "rp4", "Pengendalian Hama",
    "厨房（ちゅうぼう）にゴキブリやネズミなどの害虫（がいちゅう）・害獣（がいじゅう）を発生（はっせい）させないための基本（きほん）はどれですか。",
    "Langkah dasar mencegah kecoak dan tikus di dapur restoran adalah...",
    ["残飯（ざんぱん）や水気（みずけ）を残（のこ）さず毎日清掃（まいにちせいそう）し、ごみ箱（ばこ）にふたをする", "Membersihkan sisa makanan dan genangan air setiap hari serta menutup rapat tempat sampah"],
    ["ごみ箱（ばこ）のふたを開（あ）けたままにしておく", "Membiarkan tutup tempat sampah terbuka"],
    ["排水溝（はいすいこう）の掃除（そうじ）を1年（ねん）に1回（かい）だけにする", "Membersihkan saluran air cukup setahun sekali"],
    ["食材（しょくざい）の袋（ふくろ）を開（あ）けたまま床（ゆか）に置（お）く", "Membiarkan kantong bahan terbuka di lantai"],
    "Hama tertarik pada sisa makanan, air, dan celah gelap; kebersihan harian, penutupan sampah, dan perawatan grease trap sangat penting."
  ],
  [
    "rq098", "rp4", "Pencucian Piring",
    "食器洗浄機（しょっきせんじょうき）を使（つか）う前（まえ）に「予備洗（よびあら）い」を行（おこな）う理由（りゆう）はどれですか。",
    "Mengapa perlu melakukan pembilasan awal (予備洗い) sebelum memasukkan piring ke mesin pencuci piring?",
    ["食べ残（の）しや大（おお）きな汚れ（よごれ）を落（お）とし、洗浄（せんじょう）効果（こうか）を高（たか）め機械（きかい）の詰（つ）まりを防（ふせ）ぐため", "Membuang sisa makanan besar agar pencucian maksimal dan mencegah mesin tersumbat"],
    ["洗剤（せんざい）を使（つか）わないようにするため", "Agar tidak perlu memakai deterjen"],
    ["食器（しょっき）を冷（ひ）やすため", "Untuk mendinginkan piring"],
    ["時間（じかん）を長（なが）くかけるため", "Agar proses mencuci lebih lama"],
    "予備洗い membuang sisa makanan padat agar air mesin tetap bersih, hasil higienis, dan filter mesin tidak tersumbat."
  ],
  [
    "rq099", "rp4", "Pencatatan Higiene",
    "HACCPに沿（そ）った衛生管理（えいせいかんり）で、毎日（まいにち）の点検結果（てんけんけっか）を記録（きろく）・保存（ほぞん）する理由（りゆう）はどれですか。",
    "Mengapa hasil pengecekan higiene harian (suhu kulkas, kesehatan staf, pemanasan) wajib dicatat dan disimpan dalam HACCP?",
    ["衛生管理（えいせいかんり）が適切（てきせつ）に行（おこな）われた証拠（しょうこ）になり、問題（もんだい）の原因追及（げんいんついきゅう）や改善（かいぜん）に役立（やくだ）つため", "Menjadi bukti pelaksanaan higiene serta membantu melacak penyebab dan perbaikan bila terjadi masalah"],
    ["お客（きゃく）さまに毎回（まいかい）見（み）せるメニュー表（ひょう）にするため", "Untuk dijadikan daftar menu bagi pelanggan"],
    ["記録（きろく）があれば手洗（てあら）いをしなくてよいため", "Karena jika ada catatan tidak perlu cuci tangan"],
    ["法律（ほうりつ）で禁止（きんし）されているため", "Karena dilarang oleh hukum"],
    "Catatan harian (記録) adalah syarat wajib HACCP restoran sebagai bukti kontrol higiene dan bahan evaluasi perbaikan."
  ],
  [
    "rq100", "rp4", "Sanitasi Kain Lap",
    "厨房（ちゅうぼう）で使（つか）うふきん（布巾）の衛生的（えいせいてき）な管理方法（かんりほうほう）はどれですか。",
    "Bagaimanakah cara pengelolaan kain lap (ふきん) yang higienis di dapur restoran?",
    ["用途別（ようとべつ）に色分（いろわ）けし、使用後（しようご）は洗浄（せんじょう）・殺菌（さっきん）してしっかり乾燥（かんそう）させる", "Dipisahkan warnanya sesuai fungsi, lalu dicuci, disanitasi, dan dikeringkan sempurna setelah dipakai"],
    ["1枚（まい）のふきんで床（ゆか）も食器（しょっき）も拭（ふ）く", "Satu lap dipakai untuk lantai sekaligus piring"],
    ["ぬれたまま一晩（ひとばん）調理台（ちょうりだい）に置（お）く", "Dibiarkan basah semalaman di meja dapur"],
    ["洗剤（せんざい）を使（つか）わず水（みず）だけで絞（しぼ）る", "Hanya diperas dengan air tanpa deterjen/sanitasi"],
    "Kain lap lembap adalah sarang bakteri; pisahkan fungsi (meja vs peralatan), cuci, sanitasi (rebus/klorin), dan keringkan tuntas."
  ],

  // =========================================================================
  // PAKET 5 (rp5): Pelayanan Pelanggan (接客全般), Keigo, Meja & Komplain (25 soal)
  // =========================================================================
  [
    "rq101", "rp5", "7 Ungkapan Pelayanan",
    "お客（きゃく）さまが来店（らいてん）されたとき、最初（さいしょ）にかける正（ただ）しい言葉（ことば）はどれですか。",
    "Ungkapan pertama yang tepat saat pelanggan baru memasuki restoran adalah...",
    ["いらっしゃいませ", "Irasshaimase (Selamat datang)"],
    ["お待（ま）たせいたしました", "Omatase itashimashita (Maaf membuat menunggu)"],
    ["かしこまりました", "Kashikomarimashita (Baik, dimengerti)"],
    ["ごちそうさまでした", "Gochisousama deshita (Terima kasih atas makanannya)"],
    "いらっしゃいませ adalah salam sambutan wajib dengan senyum dan kontak mata saat pelanggan datang."
  ],
  [
    "rq102", "rp5", "7 Ungkapan Pelayanan",
    "お客（きゃく）さまの注文（ちゅうもん）を承（うけたまわ）ったとき、丁寧（ていねい）に返事（へんじ）する言葉（ことば）はどれですか。",
    "Ungkapan sopan yang tepat saat menerima dan menyanggupi pesanan pelanggan adalah...",
    ["かしこまりました", "Kashikomarimashita (Baik, pesanan kami terima)"],
    ["わかりました", "Wakarimashita (bahasa kurang formal untuk restoran)"],
    ["了解（りょうかい）です", "Ryoukai desu (bahasa kasual antar rekan)"],
    ["いいですよ", "Ii desu yo (tidak sopan untuk pelanggan)"],
    "Dalam standar 接客7大用語 restoran Jepang, gunakan かしこまりました (bukan わかりました/了解です)."
  ],
  [
    "rq103", "rp5", "7 Ungkapan Pelayanan",
    "料理（りょうり）をお客（きゃく）さまのテーブルへ運（はこ）んだときに添（そ）える正（ただ）しい言葉（ことば）はどれですか。",
    "Ungkapan yang tepat saat mengantarkan hidangan ke meja pelanggan adalah...",
    ["お待（ま）たせいたしました", "Omatase itashimashita (Maaf membuat Anda menunggu)"],
    ["少々（しょうしょう）お待（ま）ちください", "Shoushou omachi kudasai (Mohon tunggu sebentar)"],
    ["いらっしゃいませ", "Irasshaimase (Selamat datang)"],
    ["またお越（こ）しください", "Mata okoshi kudasai (Silakan datang kembali)"],
    "お待たせいたしました diucapkan saat menyajikan hidangan atau saat kembali setelah meminta pelanggan menunggu."
  ],
  [
    "rq104", "rp5", "7 Ungkapan Pelayanan",
    "お客（きゃく）さまに少（すこ）し待（ま）っていただきたいときの正（ただ）しい表現（ひょうげん）はどれですか。",
    "Ungkapan sopan yang tepat ketika meminta pelanggan menunggu sebentar adalah...",
    ["少々（しょうしょう）お待（ま）ちくださいませ", "Shoushou omachi kudasaimase (Mohon tunggu sebentar)"],
    ["ちょっと待（ま）ってね", "Chotto matte ne (bahasa kasual)"],
    ["待（ま）ってくださいよ", "Matte kudasai yo (nada memaksa)"],
    ["今（いま）いそがしいです", "Ima isogashii desu (tidak sopan)"],
    "Gunakan 少々お待ちください(ませ) dengan sikap tenang dan sopan."
  ],
  [
    "rq105", "rp5", "7 Ungkapan Pelayanan",
    "お客（きゃく）さまにご迷惑（めいわく）をおかけしたときの最（もっと）も丁寧（ていねい）なお詫（わ）びの言葉（ことば）はどれですか。",
    "Ungkapan permintaan maaf yang paling sopan saat terjadi kesalahan pelayanan kepada pelanggan adalah...",
    ["申（もう）し訳（わけ）ございません", "Moushiwake gozaimasen (Mohon maaf sebesar-besarnya)"],
    ["ごめんなさい", "Gomen nasai (bahasa kasual)"],
    ["すみませんね", "Sumimasen ne (kurang formal)"],
    ["ドンマイです", "Donmai desu (tidak pantas)"],
    "申し訳ございません adalah bentuk permintaan maaf standar profesional di industri jasa Jepang."
  ],
  [
    "rq106", "rp5", "Derajat Ojigi",
    "お辞儀（じぎ）の種類（しゅるい）のうち、約（やく）15度（ど）の軽（かる）いお辞儀（じぎ）で、通路（つうろ）ですれ違（ちが）うときなどに使（つか）うものはどれですか。",
    "Jenis ojigi (membungkuk) ringan sekitar 15° yang digunakan saat berpapasan dengan pelanggan di lorong adalah...",
    ["会釈（えしゃく）（約（やく）15度（ど））", "Eshaku (~15°)"],
    ["敬礼（けいれい）（約（やく）30度（ど））", "Keirei (~30°)"],
    ["最敬礼（さいけいれい）（約（やく）45度（ど））", "Saikeirei (~45°)"],
    ["直立（ちょくりつ）（0度（ど））", "Berdiri tegak (0°)"],
    "会釈 (15°) untuk sapaan ringan/berpapasan; 敬礼 (30°) untuk menyambut & mengantar; 最敬礼 (45°) untuk permintaan maaf mendalam."
  ],
  [
    "rq107", "rp5", "Derajat Ojigi",
    "お客（きゃく）さまをお迎（むか）えするときやお見送（みおく）りするときに行（おこな）う、約（やく）30度（ど）のお辞儀（じぎ）はどれですか。",
    "Jenis ojigi sekitar 30° yang dilakukan saat menyambut dan mengantar kepulangan pelanggan adalah...",
    ["敬礼（けいれい）（約（やく）30度（ど））", "Keirei (~30°)"],
    ["会釈（えしゃく）（約（やく）15度（ど））", "Eshaku (~15°)"],
    ["最敬礼（さいけいれい）（約（やく）45度（ど））", "Saikeirei (~45°)"],
    ["片手礼（かたてれい）", "Hormat satu tangan"],
    "敬礼 (30°) adalah standar hormat menyambut (お迎え) dan mengantar (お見送り) pelanggan."
  ],
  [
    "rq108", "rp5", "Derajat Ojigi",
    "深（ふか）いお詫（わ）びや特別（とくべつ）な感謝（かんしゃ）を伝（つた）えるときに行（おこな）う、約（やく）45度（ど）のお辞儀（じぎ）はどれですか。",
    "Jenis ojigi terdalam sekitar 45° yang dilakukan saat menyampaikan permintaan maaf mendalam atau terima kasih khusus adalah...",
    ["最敬礼（さいけいれい）（約（やく）45度（ど））", "Saikeirei (~45°)"],
    ["会釈（えしゃく）（約（やく）15度（ど））", "Eshaku (~15°)"],
    ["敬礼（けいれい）（約（やく）30度（ど））", "Keirei (~30°)"],
    ["うなずき", "Sekadar mengangguk"],
    "最敬礼 (45°) digunakan untuk permintaan maaf mendalam (クレーム) dan ungkapan terima kasih paling hormat."
  ],
  [
    "rq109", "rp5", "Tata Meja Jepang",
    "和食（わしょく）の配膳（はいぜん）で、お客（きゃく）さまから見（み）て「ご飯（はん）」と「みそ汁（しる）」を置（お）く正（ただ）しい位置（いち）はどれですか。",
    "Dalam penataan meja masakan Jepang (和食の配膳), di manakah posisi benar mangkuk nasi (ご飯) dan sup miso (みそ汁) dilihat dari sisi pelanggan?",
    ["ご飯（はん）を左手前（ひだりてまえ）、みそ汁（しる）を右手前（みぎてまえ）", "Nasi di kiri depan, sup miso di kanan depan"],
    ["ご飯（はん）を右手前（みぎてまえ）、みそ汁（しる）を左手前（ひだりてまえ）", "Nasi di kanan depan, sup miso di kiri depan"],
    ["ご飯（はん）を奥（おく）、みそ汁（しる）を一番前（いちばんまえ）", "Nasi di belakang, sup miso di paling depan"],
    ["決（き）まりはなく、どこに置（お）いてもよい", "Tidak ada aturan, boleh diletakkan di mana saja"],
    "Aturan baku Washoku: dari sudut pelanggan, nasi di kiri depan, sup miso di kanan depan, lauk utama di kanan belakang, dan sumpit melintang di paling depan."
  ],
  [
    "rq110", "rp5", "Tata Meja Jepang",
    "和食（わしょく）の配膳（はいぜん）で、箸（はし）を置（お）く正（ただ）しい向（む）きはどれですか。",
    "Bagaimanakah posisi yang benar meletakkan sumpit (箸) pada set meja masakan Jepang?",
    ["一番手前（いちばんてまえ）に横置（よこお）きし、箸先（はしさき）を左（ひだり）に向（む）ける", "Diletakkan melintang horizontal di paling depan dengan ujung sumpit menunjuk ke kiri"],
    ["一番手前（いちばんてまえ）に縦置（たてお）きし、箸先（はしさき）を奥（おく）に向（む）ける", "Diletakkan vertikal dengan ujung menunjuk ke belakang"],
    ["箸先（はしさき）を右（みぎ）に向（む）ける", "Ujung sumpit menunjuk ke kanan"],
    ["ご飯（はん）の上（うえ）に直接（ちょくせつ）のせる", "Diletakkan langsung di atas mangkuk nasi"],
    "Sumpit pada Washoku diletakkan horizontal di paling depan dengan ujung tipis (箸先) menghadap ke kiri agar mudah diambil tangan kanan."
  ],
  [
    "rq111", "rp5", "Tata Meja Barat",
    "洋食（ようしょく）のテーブルセッティングで、ナイフとフォークの正（ただ）しい配置（はいち）はどれですか。",
    "Pada penataan meja gaya Barat (洋食), bagaimana posisi benar pisau dan garpu?",
    ["ナイフは右（みぎ）（刃（は）を内側（うちがわ））、フォークは左（ひだり）に置（お）く", "Pisau di kanan (sisi tajam menghadap ke dalam/piring), garpu di kiri"],
    ["ナイフは左（ひだり）、フォークは右（みぎ）に置（お）く", "Pisau di kiri, garpu di kanan"],
    ["ナイフの刃（は）を外側（そとがわ）に向（む）けて置（お）く", "Sisi tajam pisau menghadap ke luar"],
    ["両方（りょうほう）ともお皿（さら）の上（うえ）に置（お）く", "Keduanya diletakkan di atas piring"],
    "Standar table setting Barat: garpu di kiri, pisau di kanan dengan mata pisau menghadap ke dalam ke arah piring."
  ],
  [
    "rq112", "rp5", "Konfirmasi Pesanan",
    "お客（きゃく）さまから注文（ちゅうもん）を聞（き）いたあと、間違（まちが）いを防（ふせ）ぐために必（かなら）ず行（おこな）うことはどれですか。",
    "Apa yang wajib dilakukan setelah mencatat pesanan pelanggan untuk mencegah kesalahan?",
    ["注文内容（ちゅうもんないよう）と数量（すうりょう）を声（こえ）に出（だ）して復唱（ふくしょう）する", "Mengulangi isi pesanan dan jumlahnya dengan jelas (復唱)"],
    ["メモを見（み）せずにすぐ厨房（ちゅうぼう）へ走（はし）る", "Langsung berlari ke dapur tanpa mengonfirmasi"],
    ["自分（じぶん）の記憶（きおく）だけを頼（たよ）りにする", "Hanya mengandalkan ingatan tanpa konfirmasi"],
    ["お客（きゃく）さまにメモを書（か）かせる", "Menyuruh pelanggan menulis sendiri"],
    "復唱 (fukushou / mengulangi pesanan) memastikan menu, jumlah, dan permintaan khusus (seperti tanpa bawang/alergi) akurat."
  ],
  [
    "rq113", "rp5", "Layanan Alergi",
    "お客（きゃく）さまから「この料理（りょうり）に卵（たまご）は入（はい）っていますか」と質問（しつもん）されたとき、自分（じぶん）で確信（かくしん）がない場合（ばあい）どうしますか。",
    "Jika pelanggan bertanya 'Apakah masakan ini mengandung telur?' dan Anda tidak yakin 100%, apa tindakan yang benar?",
    ["自分（じぶん）で判断（はんだん）せず、必（かなら）ず厨房（ちゅうぼう）・責任者（せきにんしゃ）またはマニュアルで確認（かくにん）してから答（こた）える", "Jangan menebak sendiri; wajib cek manual atau tanya dapur/manajer sebelum menjawab"],
    ["たぶん入（はい）っていないと思（おも）いますと答（こた）える", "Menjawab 'Mungkin tidak ada'"],
    ["見た目（みため）で卵（たまご）が見（み）えなければ入（はい）っていないと言（い）う", "Menjawab tidak ada karena tidak terlihat secara kasat mata"],
    ["質問（しつもん）を無視（むし）して別（べつ）のメニューをすすめる", "Mengabaikan pertanyaan dan menyodorkan menu lain"],
    "Kesalahan informasi alergen dapat mengancam nyawa (syok anafilaksis); jangan pernah menebak sendiri, selalu verifikasi ke dapur/manual/manajer."
  ],
  [
    "rq114", "rp5", "Layanan Agama & Diet",
    "イスラム教徒（きょうと）（ムスリム）のお客（きゃく）さまへの食事対応（しょくきたいおう）で注意（ちゅうい）すべきものはどれですか。",
    "Hal apa yang wajib diperhatikan dalam melayani makanan untuk pelanggan Muslim (Halal)?",
    ["豚肉（ぶたにく）や豚由来成分（ぶたゆらいせいぶん）、アルコール（みりん・料理酒（りょうりしゅ）を含（ふく）む）を避（さ）ける", "Menghindari daging/turunan babi serta alkohol (termasuk mirin dan sake masak)"],
    ["野菜（やさい）を一切（いっさい）使（つか）わない", "Tidak memakai sayuran sama sekali"],
    ["魚（さかな）はすべて禁止（きんし）されている", "Semua jenis ikan dilarang"],
    ["みりんはアルコールではないので自由（じゆう）に使（つか）える", "Mirin bebas dipakai karena bukan alkohol"],
    "Makanan halal melarang daging/turunan babi dan alkohol termasuk bumbu Jepang yang mengandung alkohol seperti mirin dan ryourishu."
  ],
  [
    "rq115", "rp5", "Layanan Vegetarian",
    "ベジタリアンやヴィーガンのお客（きゃく）さまに和食（わしょく）を提供（ていきょう）する際（さい）、見落（みお）としやすい注意点（ちゅういてん）はどれですか。",
    "Hal apa yang sering terlewat saat menyajikan masakan Jepang untuk pelanggan vegetarian/vegan?",
    ["かつお節（ぶし）や煮干（にぼ）しなど魚（さかな）由来（ゆらい）のだし（出汁）が使（つか）われていないか確認（かくにん）する", "Memeriksa apakah kuahnya memakai kaldu ikan (katsuobushi/niboshi) atau tidak"],
    ["昆布（こんぶ）だしは動物性（どうぶつせい）なので使（つか）えない", "Kaldu kombu berasal dari hewan sehingga tidak boleh dipakai"],
    ["塩（しお）は動物性（どうぶつせい）である", "Garam berasal dari hewan"],
    ["肉（にく）をあとから取り除（のぞ）けば問題（もんだい）ない", "Tidak masalah asal daging diambil setelah dimasak"],
    "Banyak masakan sayur Jepang memakai kaldu ikan (かつおだし) yang bukan vegetarian; gunakan kaldu nabati seperti kombu atau jamur shiitake."
  ],
  [
    "rq116", "rp5", "Penanganan Komplain",
    "お客（きゃく）さまからクレーム（苦情・くじょう）を受（う）けたとき、最初（さいしょ）にとるべき正（ただ）しい態度（たいど）はどれですか。",
    "Sikap pertama yang paling tepat saat menerima keluhan/komplain (クレーム) dari pelanggan adalah...",
    ["まず不快（ふかい）な思（おも）いをさせたことにお詫（わ）びし、言い訳（いいわけ）をせず話（はなし）を最後（さいご）まで聞（き）く", "Segera minta maaf atas ketidaknyamanan dan dengarkan keluhan sampai selesai tanpa mencari alasan"],
    ["自分（じぶん）のせいではないとすぐ反論（はんろん）する", "Segera membantah bahwa itu bukan salah kita"],
    ["お客（きゃく）さまの話（はなし）を途中でさえぎる", "Memotong pembicaraan pelanggan"],
    ["笑（わら）いながら軽（かる）くあしらう", "Menanggapi sambil tertawa santai"],
    "Langkah pertama penanganan komplain adalah 謝罪と傾聴 (minta maaf tulus dan mendengarkan penuh perhatian), lalu konfirmasi fakta dan lapor manajer."
  ],
  [
    "rq117", "rp5", "Penanganan Komplain",
    "料理（りょうり）に異物（いぶつ）が入（はい）っていたなどの重大（じゅうだい）なクレームが発生（はっせい）したとき、どう対応（たいおう）すべきですか。",
    "Jika terjadi komplain serius seperti ditemukannya benda asing (異物) di dalam makanan, apa tindakan yang tepat?",
    ["すぐにお詫（わ）びし、現物（げんぶつ）を保管（ほかん）して直（ただ）ちに責任者（せきにんしゃ）（店長（てんちょう）など）へ報告（ほうこく）する", "Segera minta maaf, simpan barang bukti, dan langsung lapor ke manajer/penanggung jawab"],
    ["異物（いぶつ）をその場（ば）でこっそり捨（す）てる", "Membuang benda asing diam-diam agar tidak ketahuan"],
    ["自分（じぶん）の判断（はんだん）だけで料金（りょうきん）を無料（むりょう）にする", "Menggratiskan tagihan atas keputusan sendiri tanpa melapor"],
    ["次（つぎ）のシフトの人（ひと）に任（まか）せる", "Menyerahkan ke staf shift berikutnya"],
    "Barang bukti (現物) penting untuk investigasi penyebab, dan keputusan ganti rugi/tindak lanjut harus melalui manajer (責任者)."
  ],
  [
    "rq118", "rp5", "Layanan Minuman Alkohol",
    "日本（にほん）の法律（ほうりつ）で、お酒（さけ）（アルコール飲料（いんりょう））を提供（ていきょう）してはいけないお客（きゃく）さまはどれですか。",
    "Menurut hukum Jepang, kepada siapa restoran DILARANG menyajikan minuman beralkohol?",
    ["20歳未満（さいみまん）の方（かた）および車（くるま）・自転車（じてんしゃ）を運転（うんてん）する方（かた）", "Pelanggan di bawah usia 20 tahun serta pengemudi mobil/sepeda"],
    ["18歳以上（さいいじょう）なら誰（だれ）にでも提供（ていきょう）できる", "Siapa pun yang berusia 18 tahun ke atas boleh dilayani"],
    ["外国人（がいこくじん）観光客（かんこうきゃく）には年齢確認（ねんれいかくにん）がいらない", "Wisatawan asing tidak perlu dicek usianya"],
    ["少量（しょうりょう）なら運転者（うんてんしゃ）にも提供（ていきょう）してよい", "Pengemudi boleh diberi alkohol dalam jumlah sedikit"],
    "Di Jepang batas usia legal minum alkohol adalah 20 tahun (20歳未満飲酒禁止), dan dilarang keras menyajikan alkohol kepada pengemudi (termasuk sepeda)."
  ],
  [
    "rq119", "rp5", "Pelayanan Khusus",
    "車（くるま）いすをご利用（りよう）のお客（きゃく）さまを案内（あんない）するときの適切（てきせつ）な配慮（はいりょ）はどれですか。",
    "Perhatian pelayanan yang tepat saat mengarahkan pelanggan pengguna kursi roda adalah...",
    ["通路（つうろ）が広（ひろ）く出入口（でいりぐち）に近（ちか）い席（せき）へ案内（あんない）し、必要（ひつよう）に応（おう）じていすを1脚（きゃく）外（はず）す", "Arahkan ke meja berlorong lebar dekat akses masuk dan pindahkan satu kursi bila diperlukan"],
    ["断（ことわ）りなく勝手（かって）に車（くるま）いすを押（お）す", "Mendorong kursi roda tiba-tiba tanpa izin"],
    ["階段（かいだん）の上（うえ）の一番奥（いちばんおく）の席（せき）へ案内（あんない）する", "Mengarahkan ke meja paling ujung di lantai tangga"],
    ["声（こえ）をかけずに放置（ほうち）する", "Membiarkan saja tanpa menyapa"],
    "Selalu tawarkan bantuan dengan sopan terlebih dahulu, siapkan ruang akses kursi roda dengan melepas satu kursi, dan utamakan keamanan."
  ],
  [
    "rq120", "rp5", "Layanan Kasir",
    "会計（かいけい）（レジ）でお客（きゃく）さまから現金（げんきん）を受（う）け取（と）るときの正（ただ）しい手順（てじゅん）はどれですか。",
    "Prosedur yang benar saat menerima uang tunai dari pelanggan di kasir (会計) adalah...",
    ["「〇〇円（えん）お預（あず）かりいたします」と金額（きんがく）を声（こえ）に出（だ）して確認（かくにん）し、おつりとレシートを両手（りょうて）で渡（わた）す", "Sebutkan nominal uang yang diterima untuk konfirmasi, lalu serahkan kembalian dan struk dengan dua tangan"],
    ["無言（むごん）でお金（かね）を片手（かたて）で受（う）け取（と）る", "Menerima uang dengan satu tangan tanpa bicara"],
    ["おつりを投（な）げるようにトレイに置（お）く", "Melempar kembalian ke atas nampan"],
    ["レシートは渡（わた）さずに捨（す）てる", "Langsung membuang struk tanpa ditawarkan"],
    "Mengucapkan nominal uang diterima (〇〇円お預かりいたします) mencegah salah hitung, dan menyerahkan kembalian dengan dua tangan menunjukkan rasa hormat."
  ],
  [
    "rq121", "rp5", "Etika Membawa Piring",
    "料理（りょうり）の乗（の）ったお皿（さら）やグラスを運（はこ）ぶときの正（ただ）しい持ち方（もちかた）はどれですか。",
    "Cara memegang piring berisi makanan atau gelas minuman yang benar saat melayani pelanggan adalah...",
    ["お皿（さら）の縁（ふち）の裏側（うらがわ）やグラスの下部（かぶ）を持（も）ち、親指（おやゆび）が料理（りょうり）や飲（の）み口（くち）に触（ふ）れないようにする", "Pegang bagian tepi bawah piring atau bagian bawah gelas agar ibu jari tidak menyentuh makanan atau bibir gelas"],
    ["グラスの飲（の）み口（くち）を上からつかむ", "Memegang bagian bibir atas gelas"],
    ["親指（おやゆび）をスープの中（なか）に入（い）れて支（ささ）える", "Menahan mangkuk dengan ibu jari masuk ke dalam kuah"],
    ["一度（いちど）に10枚（まい）重（かさ）ねて運（はこ）ぶ", "Menumpuk 10 piring sekaligus di atas makanan"],
    "Jangan pernah menyentuh permukaan makanan atau bibir gelas (飲み口) karena melanggar higiene dan etika pelayanan."
  ],
  [
    "rq122", "rp5", "Pengelolaan Meja",
    "お客（きゃく）さまの空（あ）いたお皿（さら）を下（さ）げる（バッシング）ときの正（ただ）しいマナーはどれですか。",
    "Etika yang benar saat mengangkat piring kosong (バッシング) dari meja pelanggan adalah...",
    ["「空（あ）いたお皿（さら）をお下（さ）げしてもよろしいでしょうか」と声（こえ）をかけてから下（さ）げる", "Meminta izin dengan sopan terlebih dahulu sebelum mengangkat piring kosong"],
    ["お客（きゃく）さまが食（た）べている途中（とちゅう）でも無言（むごん）で引（ひ）く", "Langsung menarik piring tanpa bicara meski masih makan"],
    ["まだ料理（りょうり）が残（のこ）っている皿（さら）を勝手（かって）に片（かた）づける", "Membereskan piring yang masih ada makanannya tanpa izin"],
    ["テーブルの上（うえ）で音（おと）を立（た）てて皿（さら）を重（かさ）ねる", "Menumpuk piring dengan suara keras di depan pelanggan"],
    "Selalu minta izin dengan sopan sebelum mengangkat piring (お下げしてもよろしいでしょうか) dan hindari suara berisik."
  ],
  [
    "rq123", "rp5", "Penampilan Kerja",
    "飲食店（いんしょくてん）のホールスタッフの身（み）だしなみとして不適切（ふてきせつ）なものはどれですか。",
    "Manakah penampilan staf hall restoran yang TIDAK sesuai standar (身だしなみ)?",
    ["長（なが）い爪（つめ）に派手（はで）なマニキュアをし、香（かお）りの強（つよ）い香水（こうすい）をつけている", "Kuku panjang bercat kuku mencolok serta memakai parfum beraroma kuat"],
    ["清潔（せいけつ）な制服（せいふく）を着（き）て、髪（かみ）をきれいにまとめている", "Memakai seragam bersih dan mengikat rambut rapi"],
    ["爪（つめ）を短（みじか）く切（き）り、手（て）を清潔（せいけつ）にしている", "Kuku dipotong pendek dan tangan bersih"],
    ["笑顔（えがお）で明（あか）るい挨拶（あいさつ）をしている", "Tersenyum dan menyapa dengan ramah"],
    "Parfum menyengat mengganggu aroma makanan, dan kuku panjang/cat kuku berisiko mengontaminasi hidangan."
  ],
  [
    "rq124", "rp5", "Pelayanan Anak",
    "小（ちい）さなお子（こ）さま連（づ）れのお客（きゃく）さまへの安全配慮（あんぜんはいりょ）として正（ただ）しいものはどれですか。",
    "Tindakan perhatian keselamatan yang tepat untuk pelanggan yang membawa anak kecil adalah...",
    ["熱（あつ）い料理（りょうり）やナイフ類（るい）はお子（こ）さまの手（て）が届（とど）かない位置（いち）に置（お）く", "Meletakkan hidangan panas dan pisau di posisi yang tidak terjangkau tangan anak kecil"],
    ["熱（あつ）い鉄板（てっぱん）をお子（こ）さまの目の前（めのまえ）に置（お）く", "Meletakkan hotplate panas tepat di depan anak kecil"],
    ["お子（こ）さま用（よう）のいすのベルトを閉（し）めない", "Tidak mengancingkan sabuk kursi anak"],
    ["通路（つうろ）で走（はし）っていても注意（ちゅうい）しない", "Membiarkan anak berlari di jalur pengantaran makanan panas"],
    "Mencegah luka bakar dan cedera pada anak kecil adalah prioritas keselamatan layanan di restoran."
  ],
  [
    "rq125", "rp5", "Urutan Penyajian",
    "複数（ふくすう）のお客（きゃく）さまが一緒（いっしょ）に注文（ちゅうもん）された場合（ばあい）、料理（りょうり）の提供（ていきょう）タイミングで理想（りそう）なのはどれですか。",
    "Jika beberapa pelanggan dalam satu meja memesan bersama, bagaimana waktu penyajian makanan yang ideal?",
    ["同（おな）じテーブルのお客（きゃく）さまの料理（りょうり）ができるだけ同時（どうじ）にそろうよう提供（ていきょう）する", "Berusaha menyajikan hidangan seluruh pelanggan di satu meja sebersamaan mungkin"],
    ["1人目（ひとりめ）が食（た）べ終（お）わってから2人目（ふたりめ）を作（つく）り始（はじ）める", "Baru mulai memasak pesanan orang kedua setelah orang pertama selesai makan"],
    ["冷（さ）めてから全員分（ぜんいんぶん）まとめて運（はこ）ぶ", "Menunggu semuanya dingin baru diantar"],
    ["注文（ちゅうもん）していない席（せき）に先（さき）に置（お）く", "Meletakkan di meja lain yang tidak memesan"],
    "Menyelaraskan waktu masak agar satu meja dapat makan bersama (dengan tetap menjaga suhu hidangan) adalah standar pelayanan restoran yang baik."
  ],

  // =========================================================================
  // PAKET 6 (rp6): K3 Dapur Restoran & Kotoba Kanji OTAFF JP (25 soal)
  // =========================================================================
  [
    "rq126", "rp6", "K3 Api Minyak",
    "フライパンやフライヤーの油（あぶら）から火（ひ）が出（で）た（油火災・あぶらかさい）とき、絶対（ぜったい）にしてはいけない行為（こうい）はどれですか。",
    "Saat minyak goreng di wajan atau fryer terbakar (油火災), tindakan apa yang SANGAT DILARANG dilakukan?",
    ["水（みず）をかけること", "Menyiramkan air (水)"],
    ["ガスや電源（でんげん）を止（と）めること", "Mematikan gas atau sumber listrik"],
    ["ふたや固（かた）く絞（しぼ）ったぬれタオルで覆（おお）うこと", "Menutup rapat dengan tutup wajan atau kain basah yang diperas kuat"],
    ["油火災（あぶらかさい）対応（たいおう）の消火器（しょうかき）を使（つか）うこと", "Menggunakan APAR yang sesuai untuk api minyak"],
    "Menyiram air ke minyak panas terbakar menyebabkan air langsung menguap meledak dan menyebarkan bola api ke sekeliling."
  ],
  [
    "rq127", "rp6", "K3 Kebocoran Gas",
    "厨房（ちゅうぼう）でガス漏（も）れのにおいに気（き）づいたとき、最初（さいしょ）にとるべき安全行動（あんぜんこうどう）はどれですか。",
    "Jika tercium bau kebocoran gas di dapur, tindakan keselamatan pertama yang benar adalah...",
    ["火気（かき）や電気（でんき）スイッチ・換気扇（かんきせん）には絶対（ぜったい）触（ふ）れず、ガスの元栓（もとせん）を閉（し）めて窓（まど）を開（あ）ける", "Jangan sentuh api/sakelar listrik/kipas penyedot; tutup keran gas utama dan buka jendela/pintu"],
    ["すぐ換気扇（かんきせん）の電気（でんき）スイッチを入（い）れる", "Segera menyalakan sakelar listrik kipas penyedot"],
    ["ライターでどこから漏（も）れているか確（たし）かめる", "Menyalakan korek api untuk mengecek titik bocor"],
    ["窓（まど）をすべて閉（し）め切（き）る", "Menutup rapat semua jendela"],
    "Percikan listrik kecil saat menekan sakelar lampu atau kipas penyedot dapat memicu ledakan gas; buka ventilasi secara alami."
  ],
  [
    "rq128", "rp6", "K3 Pisau",
    "厨房内（ちゅうぼうない）で包丁（ほうちょう）を持（も）って移動（いどう）するときの安全（あんぜん）な持ち方（もちかた）はどれですか。",
    "Cara aman membawa pisau saat berpindah tempat di dalam dapur adalah...",
    ["刃先（はさき）を下（した）に向け、体（からだ）の脇（わき）に沿（そ）わせて声（こえ）をかけながら歩（ある）く", "Arahkan ujung pisau ke bawah merapat di samping tubuh sambil bersuara memberi tahu rekan"],
    ["刃先（はさき）を前（まえ）に向（む）けて走（はし）る", "Berlari dengan ujung pisau mengarah ke depan"],
    ["包丁（ほうちょう）を振（ふ）り回（まわ）しながら移動（いどう）する", "Mengayun-ayunkan pisau sambil berjalan"],
    ["エプロンのポケットにそのまま差（さ）す", "Menyelipkan pisau telanjang di saku celemek"],
    "Selalu arahkan ujung pisau ke bawah dekat tubuh, berjalan (jangan lari), dan beri aba-aba ('通ります') saat melewati rekan."
  ],
  [
    "rq129", "rp6", "K3 Bak Cuci",
    "使（つか）い終（お）わった包丁（ほうちょう）を洗（あら）うときの安全（あんぜん）ルールはどれですか。",
    "Aturan keselamatan yang benar saat mencuci pisau bekas pakai di bak cuci adalah...",
    ["泡（あわ）や水（みず）の中（なか）に沈（しず）めず、見（み）える状態（じょうたい）で1本（ぽん）ずつ洗（あら）う", "Jangan merendamnya tersembunyi dalam busa/air; cuci satu per satu dalam kondisi terlihat jelas"],
    ["洗剤（せんざい）の泡（あわ）の中（なか）に他（ほか）の食器（しょっき）と一緒（いっしょ）に沈（しず）めておく", "Merendamnya bersama piring lain di dalam air berbusa"],
    ["刃（は）の付（つ）いた側（がわ）から強く握（にぎ）って拭（ふ）く", "Mengelap dengan menggenggam sisi tajamnya"],
    ["調理台（ちょうりだい）の端（はし）に刃（は）を出（だ）して置（お）く", "Meletakkan pisau menjorok di tepi meja"],
    "Pisau yang terendam di air sabun sering melukai tangan staf lain yang tidak melihatnya; selalu cuci terpisah dan simpan di tempat pisau."
  ],
  [
    "rq130", "rp6", "K3 Terpeleset",
    "厨房（ちゅうぼう）の床（ゆか）で最（もっと）も起（お）きやすい労働災害（ろうどうさいがい）「転倒（てんとう）」を防（ふせ）ぐ対策（たいさく）はどれですか。",
    "Langkah pencegahan kecelakaan kerja paling umum di dapur restoran yaitu terpeleset/jatuh (転倒) adalah...",
    ["耐滑性（たいかっせい）の厨房靴（ちゅうぼうぐつ）を履（は）き、床（ゆか）の水（みず）や油（あぶら）はすぐ拭（ふ）き取（と）る", "Memakai sepatu dapur anti-selip dan segera mengelap air atau minyak yang tumpah di lantai"],
    ["サンダルやスリッパで作業（さぎょう）する", "Bekerja memakai sandal jepit"],
    ["こぼれた油（あぶら）は閉店後（へいてんご）まで放置（ほうち）する", "Membiarkan tumpahan minyak sampai restoran tutup"],
    ["両手（りょうて）いっぱいに荷物（にもつ）を持（も）って走（はし）る", "Berlari membawa barang tinggi hingga menutupi pandangan"],
    "Sepatu anti-selip (耐滑靴), lantai kering bebas tumpahan minyak/air, dan tidak berlari adalah kunci mencegah 転倒."
  ],
  [
    "rq131", "rp6", "K3 Luka Bakar",
    "作業中（さぎょうちゅう）に軽（かる）いやけど（火傷）をしてしまったとき、最初（さいしょ）の応急処置（おうきゅうしょち）はどれですか。",
    "Pertolongan pertama yang benar saat terkena luka bakar ringan di dapur adalah...",
    ["すぐ清潔（せいけつ）な流水（りゅうすい）で15分以上（ふんいじょう）しっかり冷（ひ）やす", "Segera aliri dengan air bersih dingin selama minimal 15 menit"],
    ["しょうゆや油（あぶら）を塗（ぬ）る", "Mengoleskan kecap atau minyak"],
    ["水ぶくれ（みずぶくれ）を針（はり）でつぶす", "Memecahkan lepuhan kulit dengan jarum"],
    ["そのまま放置（ほうち）して揚（あ）げ物（もの）を続（つづ）ける", "Membiarkannya dan lanjut menggoreng"],
    "Mendinginkan segera dengan air mengalir dingin mengurangi kerusakan jaringan kulit; jangan memecahkan lepuhan dan segera lapor manajer."
  ],
  [
    "rq132", "rp6", "K3 Bahan Kimia",
    "塩素系（えんそけい）漂白剤（ひょうはくざい）と酸性（さんせい）洗剤（せんざい）を混（ま）ぜてはいけない理由（りゆう）は何（なん）ですか。",
    "Mengapa pemutih berbasis klorin (塩素系漂白剤) dan pembersih asam (酸性洗剤) DILARANG dicampur?",
    ["有毒（ゆうどく）な塩素（えんそ）ガスが発生（はっせい）し、命（いのち）にかかわる危険（きけん）があるため", "Menghasilkan gas klorin beracun yang sangat berbahaya bagi nyawa"],
    ["泡（あわ）が少（すく）なくなるだけだから", "Hanya mengurangi busa"],
    ["床（ゆか）が白（しろ）くなりすぎるから", "Membuat lantai terlalu putih"],
    ["洗剤（せんざい）の値段（ねだん）が高（たか）くなるから", "Membuat biaya deterjen mahal"],
    "Label 'まぜるな危険' pada pembersih klorin memperingatkan bahwa pencampuran dengan asam menghasilkan gas klorin beracun."
  ],
  [
    "rq133", "rp6", "K3 Mesin Iris",
    "スライサーなどの回転刃（かいてんば）がある機械（きかい）を清掃（せいそう）・点検（てんけん）するときの必須（ひっす）ルールはどれですか。",
    "Aturan wajib saat membersihkan atau memeriksa mesin berpisau putar (seperti slicer) adalah...",
    ["必（かなら）ず電源（でんげん）を切（き）り、コンセントを抜（ぬ）いて刃（は）が完全（かんぜん）に止（と）まってから作業（さぎょう）する", "Wajib matikan sakelar, cabut kabel listrik, dan pastikan pisau berhenti total sebelum menyentuh"],
    ["動（うご）かしながら布（ぬの）で拭（ふ）く", "Mengelap dengan kain saat mesin masih berputar"],
    ["電源（でんげん）を入（い）れたまま手（て）で食材（しょくざい）のカスを取（と）る", "Mengambil sisa bahan dengan tangan saat listrik masih menyala"],
    ["安全（あんぜん）カバーを外（はず）したまま使（つか）う", "Mengoperasikan tanpa penutup pengaman"],
    "Memutus sumber listrik (cabut steker) mencegah mesin hidup tak sengaja yang dapat menyebabkan luka potong berat."
  ],
  [
    "rq134", "rp6", "K3 Gempa & Evakuasi",
    "営業中（えいぎょうちゅう）に大（おお）きな地震（じしん）が起（お）きたとき、スタッフの最優先（さいゆうせん）行動（こうどう）はどれですか。",
    "Jika terjadi gempa bumi besar saat jam operasional restoran, apakah prioritas utama staf?",
    ["自身（じしん）の安全（あんぜん）を確保（かくほ）しつつ、お客（きゃく）さまの安全誘導（あんぜんゆうどう）と火元（ひもと）の確認（かくにん）を行（おこな）う", "Lindungi diri, amankan dan arahkan pelanggan dengan tenang, serta pastikan sumber api/gas aman"],
    ["レジのお金（かね）だけ持（も）って先（さき）に逃（に）げる", "Kabur duluan membawa uang kasir"],
    ["揺（ゆ）れている最中（さいちゅう）に熱（あつ）い油（あぶら）の鍋（なべ）を持（も）ち上（あ）げる", "Mengangkat panci minyak panas saat sedang berguncang kuat"],
    ["お客（きゃく）さまを店内（てんない）に閉（と）じ込（こ）める", "Mengunci pelanggan di dalam ruangan"],
    "Utamakan keselamatan nyawa (diri & pelanggan), lindungi kepala dari benda jatuh, matikan api saat guncangan mereda, dan buka pintu jalur evakuasi."
  ],
  [
    "rq135", "rp6", "Kotoba OTAFF JP",
    "漢字（かんじ）「衛生管理（えいせいかんり）」の正（ただ）しい読（よ）み方（かた）と意味（いみ）はどれですか。",
    "Apakah bacaan dan arti yang tepat dari istilah Kanji 「衛生管理」?",
    ["えいせいかんり（Pengelolaan higiene / kebersihan pangan）", "eisei kanri (Pengelolaan higiene / kebersihan pangan)"],
    ["えいようかんり（Pengelolaan gizi）", "eiyou kanri (Pengelolaan gizi)"],
    ["えいぎょうかんり（Pengelolaan penjualan）", "eigyou kanri (Pengelolaan penjualan)"],
    ["あんぜんかんり（Pengelolaan keselamatan）", "anzen kanri (Pengelolaan keselamatan)"],
    "衛生管理 (えいせいかんり) berarti pengelolaan higiene/sanitasi makanan."
  ],
  [
    "rq136", "rp6", "Kotoba OTAFF JP",
    "漢字（かんじ）「飲食物調理（いんしょくぶつちょうり）」の正（ただ）しい読（よ）み方（かた）はどれですか。",
    "Apakah bacaan yang benar dari 「飲食物調理」?",
    ["いんしょくぶつちょうり", "inshokubutsu chouri (Persiapan makanan & minuman)"],
    ["のみものたべものりょうり", "nomimono tabemono ryouri"],
    ["いんしょくてんちょうり", "inshokuten chouri"],
    ["しょくひんせいぞう", "shokuhin seizou"],
    "飲食物調理 (いんしょくぶつちょうり) adalah nama resmi mata uji persiapan memasak & minuman pada ujian SSW Restoran."
  ],
  [
    "rq137", "rp6", "Kotoba OTAFF JP",
    "漢字（かんじ）「接客全般（せっきゃくぜんぱん）」の正（ただ）しい読（よ）み方（かた）はどれですか。",
    "Apakah bacaan yang benar dari 「接客全般」?",
    ["せっきゃくぜんぱん", "sekkyaku zenpan (Pelayanan pelanggan umum)"],
    ["せっしょくぜんぱん", "sesshoku zenpan"],
    ["せつびぜんぱん", "setsubi zenpan"],
    ["せいそうぜんぱん", "seisou zenpan"],
    "接客全般 (せっきゃくぜんぱん) adalah pilar pelayanan pelanggan secara menyeluruh pada ujian SSW Restoran."
  ],
  [
    "rq138", "rp6", "Kotoba OTAFF JP",
    "言葉（ことば）「配膳（はいぜん）」の意味（いみ）として正（ただ）しいものはどれですか。",
    "Apakah arti istilah dapur/hall 「配膳（はいぜん）」?",
    ["料理（りょうり）をお盆（ぼん）やテーブルに並（なら）べてお客（きゃく）さまへ運（はこ）ぶこと", "Menata hidangan di nampan/meja dan menghidangkannya ke pelanggan"],
    ["食器（しょっき）を洗（あら）って片（かた）づけること", "Mencuci dan membereskan piring"],
    ["食材（しょくざい）を仕入（しい）れること", "Membeli bahan makanan dari pemasok"],
    ["レジで会計（かいけい）すること", "Memproses pembayaran di kasir"],
    "配膳 (はいぜん) berarti menata dan menyajikan hidangan ke meja pelanggan."
  ],
  [
    "rq139", "rp6", "Kotoba OTAFF JP",
    "言葉（ことば）「下処理（したしょり）」の意味（いみ）として正（ただ）しいものはどれですか。",
    "Apakah arti istilah dapur 「下処理（したしょり）」?",
    ["調理（ちょうり）の前（まえ）に、洗（あら）う・皮（かわ）をむく・内臓（ないぞう）を取（と）るなどの準備（じゅんび）をすること", "Persiapan awal bahan sebelum dimasak (mencuci, mengupas kulit, membuang jeroan)"],
    ["料理（りょうり）をお客（きゃく）さまに出（だ）したあとの掃除（そうじ）", "Pembersihan setelah makanan disajikan"],
    ["店（みせ）の看板（かんばん）を拭（ふ）くこと", "Mengelap papan nama restoran"],
    ["メニューの値段（ねだん）を決（き）めること", "Menentukan harga menu"],
    "下処理 (したしょり) adalah tahap preparasi awal bahan mentah sebelum dimasak."
  ],
  [
    "rq140", "rp6", "Kotoba OTAFF JP",
    "言葉（ことば）「盛り付け（もりつけ）」の意味（いみ）はどれですか。",
    "Apakah arti istilah 「盛り付け（もりつけ）」?",
    ["出来上（できあ）がった料理（りょうり）を器（うつわ）にきれいに並（なら）べること", "Menata hidangan yang sudah matang dengan indah di atas piring/mangkuk (plating)"],
    ["食材（しょくざい）を冷凍庫（れいとうこ）に入（い）れること", "Memasukkan bahan ke freezer"],
    ["油（あぶら）を捨（す）てること", "Membuang minyak bekas"],
    ["お客（きゃく）さまを席（せき）へ案内（あんない）すること", "Mengarahkan tamu ke meja"],
    "盛り付け (もりつけ) berarti menata/plating makanan di atas piring dengan estetika dan porsi sesuai standar."
  ],
  [
    "rq141", "rp6", "Kotoba OTAFF JP",
    "言葉（ことば）「仕込み（しこみ）」の意味（いみ）として正（ただ）しいものはどれですか。",
    "Apakah arti istilah restoran 「仕込み（しこみ）」?",
    ["営業前（えいぎょうまえ）に、だしをとったり食材（しょくざい）を切（き）ったりして事前準備（じぜんじゅんび）をすること", "Persiapan bahan dan masakan dasar sebelum jam buka restoran (prep)"],
    ["閉店後（へいてんご）のレジ締（じ）め", "Tutup kasir setelah restoran tutup"],
    ["お客（きゃく）さまの案内（あんない）", "Penyambutan pelanggan"],
    ["アルバイトの面接（めんせつ）", "Wawancara staf paruh waktu"],
    "仕込み (しこみ) adalah kegiatan prep sebelum jam operasional (membuat kaldu, saus, memotong bahan)."
  ],
  [
    "rq142", "rp6", "Kotoba OTAFF JP",
    "言葉（ことば）「お通し（とおし）」または「突き出し（つきだし）」とは何（なん）ですか。",
    "Apakah arti istilah 「お通し（おとおし）」 di restoran/izakaya Jepang?",
    ["居酒屋（いざかや）などで、注文（ちゅうもん）した料理（りょうり）が出（で）る前（まえ）に提供（ていきょう）される小皿料理（こざらりょうり）", "Hidangan pembuka porsi kecil yang disajikan di izakaya sebelum pesanan utama datang"],
    ["食後（しょくご）に出（だ）す無料（むりょう）のデザート", "Makanan penutup gratis setelah makan"],
    ["持（も）ち帰（かえ）り専用（せんよう）の弁当（べんとう）", "Bento khusus dibawa pulang"],
    ["店員（てんいん）のまかない料理（りょうり）", "Makanan khusus untuk staf restoran"],
    "お通し adalah hidangan pembuka kecil khas izakaya (biasanya berbayar sebagai table charge)."
  ],
  [
    "rq143", "rp6", "Kotoba OTAFF JP",
    "言葉（ことば）「まかない」とは飲食店（いんしょくてん）で何（なに）を指（さ）しますか。",
    "Apakah yang dimaksud dengan 「まかない」 di lingkungan kerja restoran Jepang?",
    ["従業員（じゅうぎょういん）（スタッフ）が食（た）べる食事（しょくじ）", "Makanan yang disiapkan untuk dikonsumsi oleh staf/karyawan restoran"],
    ["VIPのお客（きゃく）さま専用（せんよう）のコース料理（りょうり）", "Menu kursus khusus tamu VIP"],
    ["予約（よやく）キャンセルの料金（りょうきん）", "Biaya pembatalan reservasi"],
    ["厨房（ちゅうぼう）の清掃用具（せいそうようぐ）", "Peralatan kebersihan dapur"],
    "まかない adalah jatah makan karyawan restoran yang biasanya dimasak dari bahan dapur."
  ],
  [
    "rq144", "rp6", "Kotoba OTAFF JP",
    "漢字（かんじ）「異物混入（いぶつこんにゅう）」の正（ただ）しい意味（いみ）はどれですか。",
    "Apakah arti istilah 「異物混入（いぶつこんにゅう）」?",
    ["髪の毛（かみのけ）やプラスチック片（へん）など、食（た）べ物（もの）以外（いがい）のものが料理（りょうり）に入（はい）ること", "Masuknya benda asing (rambut, serpihan plastik, logam, serangga) ke dalam makanan"],
    ["2種類（しゅるい）のソースを混（ま）ぜること", "Mencampur dua jenis saus"],
    ["新（あたら）しいメニューを追加（ついか）すること", "Menambahkan menu baru"],
    ["料理（りょうり）の味（あじ）を濃（こ）くすること", "Membuat rasa masakan lebih pekat"],
    "異物混入 (kontaminasi benda asing) adalah salah satu penyebab komplain paling fatal di restoran."
  ],
  [
    "rq145", "rp6", "Kotoba OTAFF JP",
    "漢字（かんじ）「検温（けんおん）」の意味（いみ）として正（ただ）しいものはどれですか。",
    "Apakah arti istilah 「検温（けんおん）」?",
    ["体温（たいおん）や食品（しょくひん）・冷蔵庫（れいぞうこ）の温度（おんど）を測（はか）ること", "Mengukur suhu (suhu tubuh staf, suhu inti makanan, atau suhu kulkas)"],
    ["食材（しょくざい）の重（おも）さを量（はか）ること", "Menimbang berat bahan makanan"],
    ["料理（りょうり）の味見（あじみ）をすること", "Mencicipi rasa makanan"],
    ["食器（しょっき）の枚数（まいすう）を数（かぞ）えること", "Menghitung jumlah piring"],
    "検温 (けんおん) berarti pemeriksaan/pengukuran suhu."
  ],
  [
    "rq146", "rp6", "Kotoba OTAFF JP",
    "言葉（ことば）「テイクアウト（持（も）ち帰（かえ）り）」で特（とく）に注意（ちゅうい）すべき衛生管理（えいせいかんり）はどれですか。",
    "Dalam layanan takeaway (テイクアウト / bawa pulang), hal higiene apa yang paling penting diperhatikan?",
    ["加熱（かねつ）を十分（じゅうぶん）に行（おこな）い、お客（きゃく）さまに「早（はや）めに召し上（めしあ）がってください」と伝（つた）える", "Pastikan makanan matang sempurna dan ingatkan pelanggan agar segera mengonsumsinya"],
    ["生（なま）の鶏肉（とりにく）をそのまま詰（つ）める", "Mengemas daging ayam setengah matang"],
    ["熱（あつ）いままふたを密閉（みっぺい）して常温（じょうおん）で長時間（ちょうじかん）置（お）く", "Menutup rapat saat masih panas dan membiarkan lama di suhu kamar"],
    ["消費期限（しょうひきげん）の説明（せつめい）は不要（ふよう）である", "Tidak perlu memberi tahu batas konsumsi"],
    "Makanan takeaway membutuhkan waktu perjalanan di luar kulkas, sehingga pemanasan tuntas, pendinginan/pengemasan aman, dan imbauan segera dimakan sangat penting."
  ],
  [
    "rq147", "rp6", "Kotoba OTAFF JP",
    "言葉（ことば）「報連相（ほうれんそう）」が指（さ）す3つの行動（こうどう）はどれですか。",
    "Tiga tindakan komunikasi kerja apa yang disingkat sebagai 「報連相（ほうれんそう）」?",
    ["報告（ほうこく）・連絡（れんらく）・相談（そうだん）", "Melapor (報告), menghubungi/menginfokan (連絡), dan berkonsultasi (相談)"],
    ["掃除（そうじ）・洗濯（せんたく）・料理（りょうり）", "Menyapu, mencuci, dan memasak"],
    ["焼（や）く・煮（に）る・蒸（む）す", "Memanggang, merebus, dan mengukus"],
    ["挨拶（あいさつ）・笑顔（えがお）・お辞儀（じぎ）", "Menyapa, tersenyum, dan membungkuk"],
    "報連相 (Hou-Ren-Sou) adalah prinsip komunikasi wajib di tempat kerja Jepang: 報告 (lapor), 連絡 (info), 相談 (konsultasi)."
  ],
  [
    "rq148", "rp6", "Kotoba OTAFF JP",
    "言葉（ことば）「ヒヤリハット」とは何（なん）のことですか。",
    "Apakah arti istilah keselamatan kerja 「ヒヤリハット」 di dapur restoran?",
    ["事故（じこ）には至（いた）らなかったが、「ヒヤリ」としたり「ハッ」としたりした危険（きけん）な出来事（できごと）", "Kejadian nyaris celaka (near-miss) yang membuat kaget walau belum menimbulkan cedera"],
    ["冷（つめ）たい料理（りょうり）と温（あたた）かい料理（りょうり）のセット", "Paket hidangan dingin dan panas"],
    ["夏（なつ）の冷房（れいぼう）設定温度（せっていおんど）", "Suhu AC musim panas"],
    ["新（あたら）しい調理器具（ちょうりきぐ）の名前（なまえ）", "Nama alat masak baru"],
    "Berbagi pengalaman ヒヤリハット antar staf membantu mencegah terjadinya kecelakaan kerja yang sebenarnya."
  ],
  [
    "rq149", "rp6", "Kotoba OTAFF JP",
    "漢字（かんじ）「賞味期限（しょうみきげん）」の正（ただ）しい読（よ）み方（かた）はどれですか。",
    "Apakah bacaan yang tepat dari 「賞味期限」?",
    ["しょうみきげん", "shoumi kigen (Batas rasa terbaik)"],
    ["しょうひきげん", "shouhi kigen (Batas aman konsumsi)"],
    ["しょうかいきげん", "shoukai kigen"],
    ["ちょうみきげん", "choumi kigen"],
    "賞味期限 dibaca しょうみきげん (batas rasa terbaik), berbeda dengan 消費期限 (しょうひきげん / batas aman konsumsi)."
  ],
  [
    "rq150", "rp6", "Kotoba OTAFF JP",
    "外食業（がいしょくぎょう）特定技能（とくていぎのう）1号（ごう）試験（しけん）の3つの出題科目（しゅつだいかもく）はどれですか。",
    "Apakah 3 mata uji resmi pada ujian SSW 1 Bidang Restoran (外食業)?",
    ["衛生管理（えいせいかんり）・飲食物調理（いんしょくぶつちょうり）・接客全般（せっきゃくぜんぱん）", "Higiene Makanan (衛生管理), Persiapan Memasak & Minuman (飲食物調理), dan Pelayanan Pelanggan (接客全般)"],
    ["耕種農業（こうしゅのうぎょう）・畜産農業（ちくさんのうぎょう）・漁業（ぎょぎょう）", "Pertanian, peternakan, dan perikanan"],
    ["介護（かいご）の基本（きほん）・こころとからだ・生活支援（せいかつしえん）", "Dasar kaigo, tubuh & jiwa, dan dukungan hidup"],
    ["溶接（ようせつ）・塗装（とそう）・機械加工（きかいかこう）", "Pengelasan, pengecatan, dan pemesinan"],
    "Ujian resmi OTAFF SSW 1 外食業 terdiri dari 3 pilar: 衛生管理, 飲食物調理, dan 接客全般 dengan standar kelulusan 65%."
  ],
];

export const RESTAURANT_BANK_2: RestaurantQuestion[] = buildRestaurantQuestions(RAW_BANK_2, 1);
