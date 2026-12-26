import type { HotelPackId, HotelQuestion } from "./sswHotelData";
import { buildHotelQuestions } from "./sswHotelBank1";

type OptTuple = [string, string];
type RawQ = [
  string,
  HotelPackId,
  string,
  string,
  string,
  OptTuple,
  OptTuple,
  OptTuple,
  OptTuple,
  string
];

const RAW_HOTEL_2: RawQ[] = [
  // =========================================================================
  // PAKET 4 (hp4): Layanan Restoran & Banquet Hotel (25 soal)
  // =========================================================================
  [
    "hq076", "hp4", "Layanan Prasmanan",
    "ホテルの朝食（ちょうしょく）ビュッフェ（バイキング）会場（かいじょう）で、スタッフが常（つね）に注意（ちゅうい）すべきことはどれですか。",
    "Hal apa yang harus selalu diperhatikan staf di area sarapan prasmanan (buffet) hotel?",
    ["料理（りょうり）の残量（ざんりょう）・温度（おんど）・トングの清潔（せいけつ）さを保（たも）ち、空（あ）いたお皿（さら）をタイミングよく下（さ）げる", "Menjaga ketersediaan & suhu makanan, kebersihan penjepit (tong), serta mengangkat piring kosong tepat waktu"],
    ["料理（りょうり）が空（から）になっても補充（ほじゅう）しない", "Membiarkan nampan makanan kosong tanpa diisi ulang"],
    ["トングが床（ゆか）に落（お）ちてもそのまま戻（もど）す", "Mengembalikan penjepit yang jatuh ke lantai begitu saja"],
    ["お客（きゃく）さまがまだ食事中（しょくじちゅう）のお皿（さら）を無言（むごん）で引（ひ）く", "Menarik piring yang masih dimakan tanpa bicara"],
    "Pengawasan suhu, kebersihan alat ambil, isi ulang tepat waktu, dan bussing sopan adalah kunci kualitas buffet hotel."
  ],
  [
    "hq077", "hp4", "Table Setting Barat",
    "ホテルの洋食（ようしょく）コース料理（りょうり）で、ナイフとフォークを使（つか）う基本（きほん）の順番（じゅんばん）はどれですか。",
    "Dalam jamuan makan gaya Barat (コース料理) di hotel, bagaimana urutan penggunaan pisau dan garpu yang benar?",
    ["外側（そとがわ）に並（なら）んでいるものから内側（うちがわ）へ向（む）かって使（つか）う", "Digunakan mulai dari yang paling luar menuju ke bagian dalam"],
    ["内側（うちがわ）から外側（そとがわ）へ向（む）かって使（つか）う", "Dari bagian dalam menuju ke luar"],
    ["すべて最初（さいしょ）の1本（ぽん）だけで食（た）べる", "Semua hidangan memakai satu pasang yang sama"],
    ["左右（さゆう）逆（ぎゃく）に並（なら）べる", "Ditukar posisi kiri dan kanannya"],
    "Peralatan makan Barat disusun sesuai urutan menu dari luar ke dalam (pembuka di luar, hidangan utama di dalam)."
  ],
  [
    "hq078", "hp4", "Posisi Layanan Barat",
    "洋食（ようしょく）サービスで、ワインなどの飲（の）み物（もの）をお客（きゃく）さまへ注（そそ）ぐとき、基本（きほん）としてどちら側（がわ）から行（おこな）いますか。",
    "Dalam layanan restoran gaya Barat di hotel, dari sisi manakah minuman (seperti air atau wine) umumnya dituangkan?",
    ["お客（きゃく）さまの右側（みぎがわ）から", "Dari sisi kanan tamu"],
    ["お客（きゃく）さまの真後ろ（まうしろ）から頭（あたま）を越（こ）えて", "Dari tepat belakang melewati atas kepala tamu"],
    ["お客（きゃく）さまの左側（ひだりがわ）から手（て）を交差（こうさ）させて", "Dari sisi kiri menyilang badan tamu"],
    ["テーブルの反対側（はんたいがわ）から腕（うで）を伸（の）ばして", "Menjulurkan tangan dari seberang meja"],
    "Gelas berada di sisi kanan tamu sehingga minuman dituangkan dari sebelah kanan tamu."
  ],
  [
    "hq079", "hp4", "Urutan Layanan Tamu",
    "フォーマルな会食（かいしょく）やバンケット（宴会・えんかい）で、料理（りょうり）を提供（ていきょう）する基本（きほん）の順番（じゅんばん）はどれですか。",
    "Dalam jamuan resmi/banquet hotel, urutan dasar penyajian makanan kepada tamu yang duduk bersama adalah...",
    ["主賓（しゅひん）（上座（かみざ）のゲスト）・女性（じょせい）・年配者（ねんぱいしゃ）から先（さき）に提供（ていきょう）し、最後（さいご）にホスト（主催者（しゅさいしゃ））へ提供（ていきょう）する", "Dahulukan tamu kehormatan (主賓), tamu wanita/senior, dan terakhir tuan rumah/penyelenggara (ホスト)"],
    ["一番入口（いちばんいりぐち）に近（ちか）い下座（しもざ）の人（ひと）から提供（ていきょう）する", "Dahulukan orang di kursi paling dekat pintu (下座)"],
    ["ランダムに近くから置（お）く", "Acak tanpa memperhatikan posisi tamu"],
    ["主催者（しゅさいしゃ）だけ先（さき）に出（だ）す", "Hanya mendahulukan tuan rumah"],
    "Aturan protokol jamuan (レディーファースト & 主賓優先) menunjukkan profesionalisme hotel."
  ],
  [
    "hq080", "hp4", "Tata Meja Washoku / Kaiseki",
    "旅館（りょかん）の会席料理（かいせきりょうり）で、ご飯（はん）と吸い物（すいもの）（みそ汁（しる））を出（だ）す正（ただ）しい位置（いち）はどれですか。",
    "Pada jamuan Kaiseki di ryokan, di manakah posisi benar mangkuk nasi dan sup (吸い物/みそ汁) dari sisi tamu?",
    ["ご飯（はん）を左手前（ひだりてまえ）、吸い物（すいもの）を右手前（みぎてまえ）", "Nasi di kiri depan, sup di kanan depan"],
    ["ご飯（はん）を右手前（みぎてまえ）、吸い物（すいもの）を左手前（ひだりてまえ）", "Nasi di kanan depan, sup di kiri depan"],
    ["両方（りょうほう）とも左側（ひだりがわ）に縦（たて）に並（なら）べる", "Keduanya di sisi kiri"],
    ["お盆（ぼん）の外（そと）に置（お）く", "Di luar nampan"],
    "Sama seperti standar Washoku: nasi di kiri depan, sup di kanan depan, dan sumpit horizontal di paling depan."
  ],
  [
    "hq081", "hp4", "Room Service",
    "客室（きゃくしつ）へルームサービスを運（はこ）ぶときの基本（きほん）マナーとして正（ただ）しいものはどれですか。",
    "Etika yang benar saat mengantar pesanan Room Service ke kamar tamu adalah...",
    ["料理（りょうり）が冷（さ）めないようカバーをかけ、ノックして入室許可（にゅうしつきょか）を得（え）てから希望（きぼう）の場所（ばしょ）へセッティングする", "Tutup hidangan agar tetap hangat & higienis, ketuk dan tunggu izin masuk, lalu tata di meja sesuai keinginan tamu"],
    ["ドアの外（そと）の床（ゆか）に無言（むごん）で置（お）いて帰（かえ）る", "Menaruh di lantai luar pintu tanpa izin"],
    ["カバーを外（はず）したまま廊下（ろうか）を運（はこ）ぶ", "Membawa makanan terbuka tanpa penutup di koridor"],
    ["部屋（へや）に入（はい）ったら伝票（でんぴょう）だけ投（な）げて出（で）る", "Melempar bon tagihan lalu langsung keluar"],
    "Penutup hidangan (クロッシュ/カバー) menjaga suhu & higiene selama perjalanan di lift/koridor."
  ],
  [
    "hq082", "hp4", "Alergi Makanan di Hotel",
    "宿泊客（しゅくはくきゃく）から事前（じぜん）に「えび・かにのアレルギーがある」と連絡（れんらく）があったとき、ホテル側（がわ）の正（ただ）しい対応（たいおう）はどれですか。",
    "Jika tamu menginformasikan sebelumnya memiliki alergi udang & kepiting, tindakan yang benar oleh pihak hotel adalah...",
    ["予約データに明記（めいき）し、厨房（ちゅうぼう）・レストラン・フロント全体（ぜんたい）で共有（きょうゆう）して代替料理（だいたいりょうり）や出汁（だし）の混入防止（こんにゅうぼうし）を徹底（てってい）する", "Catat jelas di sistem, bagikan ke dapur/restoran/front, siapkan menu pengganti, dan cegah kontaminasi silang"],
    ["えびだけ見た目を外（はず）せば同（おな）じ鍋（なべ）で作（つく）ってよい", "Cukup menyingkirkan potongan udangnya dari masakan yang sama"],
    ["当日（とうじつ）まで誰（だれ）にも伝（つた）えない", "Tidak memberi tahu dapur sampai hari-H"],
    ["アレルギー対応（たいおう）は一切（いっさい）不要（ふよう）と答（こた）える", "Mengabaikan informasi alergi tersebut"],
    "Kontaminasi jejak alergen (termasuk kaldu/minyak goreng yang sama) bisa memicu reaksi berat; koordinasi lintas tim wajib dilakukan."
  ],
  [
    "hq083", "hp4", "Bawa Nampan (Tray)",
    "トレイ（お盆（ぼん））に複数（ふくすう）のグラスを乗（の）せて運（はこ）ぶときの安全（あんぜん）な配置（はいち）はどれですか。",
    "Cara aman menata beberapa gelas di atas nampan (トレイ) saat berjalan melayani tamu adalah...",
    ["重（おも）いもの・背（せ）の高（たか）いものを中央（ちゅうおう）（体（からだ）に近（ちか）い側（がわ））に置（お）き、安定（あんてい）させる", "Meletakkan gelas yang lebih berat dan tinggi di tengah/dekat tubuh agar seimbang"],
    ["重（おも）いものをトレイの端（はし）に集中（しゅうちゅう）させる", "Menaruh semua gelas berat di tepi luar nampan"],
    ["グラスを2段（だん）に積（つ）み重（かさ）ねる", "Menumpuk gelas berisi minuman menjadi 2 tingkat"],
    ["トレイを頭（あたま）の上（うえ）に乗（の）せて走（はし）る", "Berlari sambil mengangkat nampan di atas kepala"],
    "Menempatkan beban berat di pusat gravitasi (tengah nampan) mencegah nampan miring atau tumpah."
  ],
  [
    "hq084", "hp4", "Layanan Minuman Alkohol",
    "ホテルのレストランやバーで、20歳未満（さいみまん）とみられるお客（きゃく）さまがお酒（さけ）を注文（ちゅうもん）されたときの正（ただ）しい対応（たいおう）はどれですか。",
    "Jika tamu yang tampak berusia di bawah 20 tahun memesan minuman beralkohol di restoran/bar hotel Jepang, tindakan yang benar adalah...",
    ["年齢確認（ねんれいかくにん）（身分証（みぶんしょう）の提示（ていじ））をお願いし、20歳未満（さいみまん）であれば提供（ていきょう）をお断（ことわ）りする", "Minta verifikasi usia (ID/paspor) dengan sopan dan tolak penyajian alkohol jika di bawah 20 tahun"],
    ["宿泊客（しゅくはくきゃく）なので年齢（ねんれい）を聞（き）かずに出（だ）す", "Tetap menyajikan tanpa cek usia karena tamu hotel"],
    ["薄（うす）めたお酒（さけ）なら出（だ）してよい", "Boleh menyajikan asal dicampur air"],
    ["保護者（ほごしゃ）がいれば法律上（ほうりつじょう）提供（ていきょう）してよい", "Boleh disajikan asal ada orang tua"],
    "Hukum Jepang (二十歳未満ノ者ノ飲酒ノ禁止ニ関スル法律) melarang penyajian alkohol di bawah 20 tahun bahkan jika didampingi orang tua."
  ],
  [
    "hq085", "hp4", "Higiene Restoran Hotel",
    "ホテル厨房（ちゅうぼう）でノロウイルス食中毒（しょくちゅうどく）を防（ふせ）ぐための加熱（かねつ）目安（めやす）と消毒剤（しょうどくざい）はどれですか。",
    "Standar pemanasan inti dan disinfektan yang efektif untuk mencegah Norovirus di dapur restoran hotel adalah...",
    ["中心部（ちゅうしんぶ）85〜90℃で90秒以上（びょういじょう）加熱（かねつ）、消毒（しょうどく）は次亜塩素酸（じあえんそさん）ナトリウム", "Pemanasan inti 85–90°C ≥ 90 detik dan disinfeksi natrium hipoklorit"],
    ["60℃で10秒（びょう）加熱（かねつ）、アルコールのみ", "Pemanasan 60°C 10 detik dan hanya alkohol"],
    ["冷凍（れいとう）すれば完全（かんぜん）に死滅（しめつ）する", "Cukup dibekukan agar mati total"],
    ["水洗（みずあら）いだけで十分（じゅうぶん）である", "Cukup dibilas air biasa"],
    "Norovirus tidak mati oleh alkohol maupun pembekuan; butuh pemanasan 85–90°C ≥ 90 detik dan klorin (次亜塩素酸ナトリウム)."
  ],
  [
    "hq086", "hp4", "Sajian Halal & Vegetarian",
    "ホテルレストランでムスリム（イスラム教徒（きょうと））のお客（きゃく）さまへ料理（りょうり）を案内（あんない）するとき、特（とく）に確認（かくにん）が必要な日本（にほん）の調味料（ちょうみりょう）はどれですか。",
    "Bumbu Jepang apa yang wajib dicek kandungannya saat melayani tamu Muslim (Halal) di restoran hotel?",
    ["みりん・料理酒（りょうりしゅ）・しょうゆ（アルコール含有（がんゆう））や豚由来（ぶたゆらい）エキス", "Mirin, sake masak (料理酒), kecap beralkohol, serta ekstrak/kaldu turunan babi"],
    ["食塩（しょくえん）と水（みず）だけ", "Hanya garam dan air"],
    ["砂糖（さとう）とごま油（あぶら）だけ", "Hanya gula dan minyak wijen"],
    ["みりんは甘（あま）いのでアルコールを含（ふく）まない", "Mirin tidak mengandung alkohol karena manis"],
    "Mirin dan ryourishu mengandung alkohol, dan beberapa kaldu/saus mengandung ekstrak babi; selalu konfirmasi ke dapur."
  ],
  [
    "hq087", "hp4", "Persiapan Banquet",
    "ホテルの宴会場（えんかいじょう）（バンケット）で会議（かいぎ）やパーティーを開（ひら）く前（まえ）に、必（かなら）ず確認（かくにん）する指示書（しじしょ）を何（なん）と言（い）いますか。",
    "Dokumen panduan operasional detail acara (layout kursi, jadwal, menu, AV) yang dicek sebelum event/banquet di hotel disebut apa?",
    ["宴会（えんかい）イベントオーダー（BEO：Banquet Event Order／施行書（しこうしょ））", "BEO / Banquet Event Order (施行書)"],
    ["宿泊者名簿（しゅくはくしゃめいぼ）", "Daftar tamu menginap"],
    ["領収書（りょうしゅうしょ）", "Kuitansi"],
    ["パスポートコピー", "Fotokopi paspor"],
    "BEO (Banquet Event Order) menjadi acuan utama lintas departemen (Banquet, Dapur, AV, Front) agar acara berjalan tanpa kesalahan."
  ],
  [
    "hq088", "hp4", "Layout Ruang Rapat",
    "ホテルの会議室（かいぎしつ）で、全員（ぜんいん）が正面（しょうめん）の演台（えんだい）に向（む）かって机（つくえ）といすを並（なら）べる形式（けいしき）を何（なん）と言（い）いますか。",
    "Penataan ruang rapat hotel di mana meja dan kursi disusun berbaris menghadap panggung/layar depan (seperti ruang kelas) disebut apa?",
    ["スクール形式（けいしき）（Classroom style）", "School / Classroom style (スクール形式)"],
    ["シアター形式（けいしき）（机（つくえ）なし）", "Theater style (tanpa meja)"],
    ["正餐（せいさん）円卓（えんたく）形式（けいしき）", "Round table banquet style"],
    ["立食（りっしょく）ビュッフェ形式（けいしき）", "Standing buffet style"],
    "スクール形式 memakai meja + kursi menghadap depan; シアター形式 hanya kursi tanpa meja."
  ],
  [
    "hq089", "hp4", "Piring Kosong (下膳)",
    "レストランで空（あ）いたお皿（さら）を下（さ）げる（下膳（げぜん））ときの正（ただ）しいマナーはどれですか。",
    "Etika yang tepat saat mengangkat piring kosong (下膳) di restoran hotel adalah...",
    ["「お下（さ）げしてもよろしいでしょうか」と確認（かくにん）し、お客（きゃく）さまの食事（しょくじ）を妨（さまた）げないよう静（しず）かに下（さ）げる", "Minta izin dengan sopan terlebih dahulu dan angkat perlahan tanpa menimbulkan suara berisik"],
    ["まだ食（た）べている皿（さら）も黙（だま）って引（ひ）く", "Menarik piring yang masih dimakan tanpa bicara"],
    ["テーブルの上（うえ）で食べ残（の）しを別（べつ）の皿（さら）へ移（うつ）す", "Menyortir sisa makanan di depan tamu di atas meja"],
    ["グラスの飲（の）み口（くち）に指（ゆび）を入（い）れて複数（ふくすう）まとめて持（も）つ", "Memasukkan jari ke dalam bibir gelas"],
    "Meminta izin sebelum 下膳 dan menjaga ketenangan adalah standar etiket restoran hotel."
  ],
  [
    "hq090", "hp4", "Insiden Tumpah",
    "サービス中（ちゅう）にお客（きゃく）さまの衣服（いふく）に飲（の）み物（もの）をこぼしてしまったときの最初（さいしょ）の対応（たいおう）はどれですか。",
    "Jika staf tidak sengaja menumpahkan minuman ke pakaian tamu saat melayani, tindakan pertama yang tepat adalah...",
    ["すぐ深（ふか）くお詫（わ）びし、清潔（せいけつ）なおしぼりやタオルを差（さ）し出（だ）してやけどの有無（うむ）を確認（かくにん）し、直（ただ）ちに責任者（せきにんしゃ）へ報告（ほうこく）する", "Segera minta maaf tulus, berikan handuk bersih, cek apakah ada luka bakar, dan langsung lapor manajer untuk tindak lanjut (seperti biaya laundry)"],
    ["お客（きゃく）さまの服（ふく）を勝手（かって）に強（つよ）くこする", "Menggosok baju tamu secara paksa tanpa izin"],
    ["「お客（きゃく）さまが動（うご）いたからです」と言（い）う", "Menyalahkan tamu karena bergerak"],
    ["何（なに）も言（い）わずに厨房（ちゅうぼう）へ戻（もど）る", "Kembali ke dapur tanpa berkata apa-apa"],
    "Prioritaskan keselamatan (cek panas/luka bakar), minta maaf tulus, jangan menyentuh tubuh/pakaian tamu sembarangan, dan libatkan manajer."
  ],
  [
    "hq091", "hp4", "Kupon Sarapan",
    "朝食会場（ちょうしょくかいじょう）の入口（いりぐち）で、お客（きゃく）さまが朝食券（ちょうしょくけん）を部屋（へや）に忘（わす）れたと言（い）ったときの親切（しんせつ）な対応（たいおう）はどれですか。",
    "Jika tamu lupa membawa kupon sarapan (朝食券) saat tiba di pintu restoran hotel, sikap pelayanan yang tepat adalah...",
    ["部屋番号（へやばんごう）とお名前（なまえ）を伺（うかが）って朝食付（ちょうしょくつ）きプランかフロント・名簿（めいぼ）で確認（かくにん）し、取（と）りに戻（もど）らせず案内（あんない）する", "Tanyakan nomor kamar & nama untuk memverifikasi paket sarapan di sistem/daftar tanpa menyuruh tamu bolak-balik ke kamar"],
    ["「券（けん）がないと絶対（ぜったい）に入（い）れません」と部屋（へや）へ戻（もど）らせる", "Menolak tegas dan menyuruh tamu kembali ke kamar mengambil kupon"],
    ["確認（かくにん）せず有料（ゆうりょう）で二重請求（にじゅうせいきゅう）する", "Langsung menagih bayar lagi tanpa cek sistem"],
    ["入口（いりぐち）で長時間（ちょうじかん）立たせたまま放置（ほうち）する", "Membiarkan tamu berdiri menunggu lama di pintu"],
    "Verifikasi langsung lewat daftar/front office menghemat tenaga tamu dan menciptakan kesan layanan yang hangat."
  ],
  [
    "hq092", "hp4", "Sajian Teh & Kopi",
    "洋食（ようしょく）でコーヒーカップをお客（きゃく）さまの前（まえ）に置（お）くとき、カップの取（と）っ手（て）とスプーンの正（ただ）しい向（む）きはどれですか。",
    "Saat menyajikan cangkir kopi gaya Barat, bagaimana arah gagang cangkir dan sendok yang benar?",
    ["取（と）っ手（て）を右（みぎ）（または左（ひだり）の店規程（てんきてい））にそろえ、スプーンは手前（てまえ）に横置（よこお）きして柄（え）を右（みぎ）に向（む）ける", "Gagang cangkir rapi sesuai standar (umumnya ke kanan) dan sendok diletakkan di sisi depan piring kecil dengan gagang mengarah ke kanan"],
    ["スプーンをカップの中（なか）に差（さ）したまま出（だ）す", "Menyajikan dengan sendok sudah tertancap di dalam kopi"],
    ["取（と）っ手（て）を奥（おく）に向（む）ける", "Gagang cangkir menghadap menjauh ke belakang"],
    ["受け皿（うけざら）を使（つか）わずカップだけ置（お）く", "Tanpa tatakan (saucer) pada layanan formal"],
    "Penataan rapi gagang dan sendok memudahkan tamu langsung mengambil dengan tangan kanan."
  ],
  [
    "hq093", "hp4", "Wine & Sommelier",
    "ホテルのレストランで、料理（りょうり）に合（あ）うワインの選定（せんてい）や管理（かんり）・サービスを専門（せんもん）に行（おこな）う職種（しょくしゅ）はどれですか。",
    "Profesi spesialis di restoran hotel yang ahli memilih, mengelola, dan menyajikan wine sesuai hidangan disebut apa?",
    ["ソムリエ（Sommelier）", "Sommelier (ソムリエ)"],
    ["ベルマン", "Bellman"],
    ["ドアマン", "Doorman"],
    ["ハウスキーパー", "Housekeeper"],
    "Sommelier bertugas mengelola cellar wine dan memberi rekomendasi pairing minuman kepada tamu."
  ],
  [
    "hq094", "hp4", "Higiene Tangan F&B",
    "レストランスタッフが配膳前（はいぜんまえ）に必（かなら）ず手洗（てあら）いをすべきタイミングはどれですか。",
    "Kapan staf restoran hotel WAJIB mencuci tangan sebelum kembali menyajikan makanan?",
    ["トイレの後（あと）、下膳（げぜん）（残飯処理（ざんぱんしょり））の後（あと）、現金（げんきん）を触（さわ）った後（あと）、顔（かお）や髪（かみ）に触（ふ）れた後（あと）", "Setelah dari toilet, setelah mengangkat piring kotor/sampah, setelah memegang uang tunai, dan setelah menyentuh wajah/rambut"],
    ["出勤時（しゅっきんじ）に1回（かい）だけ", "Hanya sekali saat datang kerja"],
    ["手（て）が目（め）に見（み）えて汚（よご）れたときだけ", "Hanya jika tangan terlihat kotor secara kasat mata"],
    ["手袋（てぶくろ）をしていれば1日（にち）洗（あら）わなくてよい", "Tidak perlu cuci tangan seharian asal pakai sarung tangan"],
    "Cuci tangan rutin di setiap perpindahan tugas kotor ke bersih mencegah kontaminasi silang ke hidangan tamu."
  ],
  [
    "hq095", "hp4", "Suhu Makanan Siap Saji",
    "ビュッフェで提供（ていきょう）する温（あたた）かい料理（りょうり）と冷（つめ）たい料理（りょうり）の理想的（りそうてき）な温度管理（おんどかんり）はどれですか。",
    "Standar suhu penyajian yang aman untuk hidangan hangat dan hidangan dingin di buffet hotel adalah...",
    ["温（あたた）かい料理（りょうり）は60〜65℃以上（いじょう）、冷（つめ）たい料理（りょうり）は10℃以下（いか）に保（たも）つ", "Hidangan hangat dijaga ≥ 60–65°C, hidangan dingin dijaga ≤ 10°C"],
    ["両方（りょうほう）とも常温（じょうおん）25℃で3時間（じかん）置（お）く", "Keduanya dibiarkan di suhu ruang 25°C selama 3 jam"],
    ["温（あたた）かい料理（りょうり）を35℃に保（たも）つ", "Hidangan hangat dijaga di 35°C (zona puncak bakteri!)"],
    ["冷（つめ）たいサラダを20℃で提供（ていきょう）する", "Salad dingin disajikan di suhu 20°C"],
    "Menjaga makanan di luar zona bahaya (10–60°C) mencegah pertumbuhan bakteri keracunan makanan di meja prasmanan."
  ],
  [
    "hq096", "hp4", "Sarapan Kontinental vs Amerika",
    "洋食（ようしょく）の朝食（ちょうしょく）メニューで、パン・コーヒー・ジュースなど軽（かる）めの内容（ないよう）を中心（ちゅうしん）とした形式（けいしき）を何（なん）と言（い）いますか。",
    "Menu sarapan gaya Barat ringan yang terutama terdiri dari roti, kopi/teh, dan jus (tanpa olahan telur/daging panas) disebut apa?",
    ["コンチネンタル・ブレックファスト（Continental Breakfast）", "Continental Breakfast"],
    ["アメリカン・ブレックファスト", "American Breakfast (dengan telur & sosis/bacon)"],
    ["和朝食（わちょうしょく）", "Sarapan Jepang (nasi, ikan bakar, sup miso)"],
    ["アフタヌーンティー", "Afternoon Tea"],
    "Continental Breakfast adalah sarapan ringan gaya Eropa; American Breakfast lebih lengkap dengan hidangan telur dan daging."
  ],
  [
    "hq097", "hp4", "Pencatatan Kamar (Room Charge)",
    "宿泊客（しゅくはくきゃく）がホテル内（ない）レストランの飲食代（いんしょくだい）を「部屋付（へやづ）け（ルームチャージ）」にしたいと言（い）ったとき、必（かなら）ず確認（かくにん）することはどれですか。",
    "Jika tamu hotel ingin membebankan tagihan restoran ke tagihan kamar (部屋付け / Room Charge), apa yang wajib dilakukan?",
    ["部屋番号（へやばんごう）と氏名（しめい）を確認（かくにん）し、伝票（でんぴょう）にお客（きゃく）さまのサインをいただく", "Verifikasi nomor kamar & nama tamu, lalu minta tanda tangan tamu pada bon tagihan"],
    ["サインなしで部屋番号（へやばんごう）だけ聞（き）く", "Hanya menanyakan nomor kamar tanpa tanda tangan"],
    ["確認（かくにん）せず別（べつ）の部屋（へや）に請求（せいきゅう）する", "Membebankan ke nomor kamar lain"],
    ["現金（げんきん）しか使（つか）えないと断（ことわ）る", "Menolak meski hotel mendukung room charge"],
    "Verifikasi nama + nomor kamar dan tanda tangan tamu mencegah penyalahgunaan room charge oleh orang lain."
  ],
  [
    "hq098", "hp4", "Pelayanan Anak di Restoran",
    "レストランへ小（ちい）さなお子（こ）さま連（づ）れのお客（きゃく）さまが来店（らいてん）されたときの親切（しんせつ）な配慮（はいりょ）はどれですか。",
    "Perhatian pelayanan yang tepat untuk keluarga dengan anak kecil di restoran hotel adalah...",
    ["子ども用（よう）のいす・割（わ）れにくい食器（しょっき）を用意（ようい）し、熱（あつ）い料理（りょうり）は手（て）が届（とど）かない位置（いち）へ置（お）く", "Menyiapkan kursi anak & alat makan aman, serta menaruh makanan panas jauh dari jangkauan anak"],
    ["大人用（おとなよう）の鋭（するど）いステーキナイフをお子（こ）さまの前（まえ）に置（お）く", "Meletakkan pisau steak tajam di depan balita"],
    ["熱（あつ）いコーヒーをお子（こ）さまのすぐ横（よこ）に置（お）く", "Meletakkan kopi panas di sisi anak kecil"],
    ["お子（こ）さま用（よう）メニューは案内（あんない）しない", "Tidak menawarkan menu anak"],
    "Keselamatan dan kenyamanan anak membuat orang tua dapat menikmati jamuan dengan tenang."
  ],
  [
    "hq099", "hp4", "Pelayanan Kursi & Penyambutan",
    "レストランへお客（きゃく）さまを案内（あんない）するとき、席（せき）への着席（ちゃくせき）を助（たす）けるスマートな動作（どうさ）はどれですか。",
    "Tindakan sopan staf saat mengantar tamu duduk di meja restoran hotel adalah...",
    ["いすを少（すこ）し引（ひ）いて「どうぞお掛（か）けくださいませ」と案内（あんない）し、着席（ちゃくせき）に合（あ）わせて静（しず）かに戻（もど）す", "Menarik kursi perlahan sambil mempersilakan duduk, lalu mendorongnya kembali dengan lembut saat tamu duduk"],
    ["いすを引（ひ）かずに席（せき）を指（ゆび）さすだけ", "Hanya menunjuk meja dari jauh"],
    ["お客（きゃく）さまが座（すわ）る前（まえ）にいすを強（つよ）く押（お）す", "Mendorong kursi terlalu keras sebelum tamu siap"],
    ["荷物（にもつ）を床（ゆか）にそのまま置（お）かせる", "Tidak menawarkan keranjang tas bila tersedia"],
    "Menarikkan kursi (チェアサービス) dan menawarkan keranjang tas (荷物かご) mencerminkan standar hospitality hotel."
  ],
  [
    "hq100", "hp4", "Pencegahan Benda Asing F&B",
    "ホテルレストランで異物混入（いぶつこんにゅう）を防（ふせ）ぐための配膳前（はいぜんまえ）チェックはどれですか。",
    "Pengecekan terakhir sebelum mengantarkan makanan ke meja tamu untuk mencegah komplain benda asing (異物混入) adalah...",
    ["お皿（さら）の欠（か）け・汚れ（よごれ）・髪の毛（かみのけ）やラップ片（へん）の混入（こんにゅう）がないか目視確認（もくしかくにん）する", "Memeriksa secara visual tidak ada piring retak/gompal, noda, rambut, atau potongan plastik wrap"],
    ["暗（くら）い場所（ばしょ）で見（み）ずに運（はこ）ぶ", "Langsung membawa tanpa melihat piring"],
    ["少（すこ）し欠（か）けた皿（さら）でも端（はし）なら使（つか）う", "Tetap memakai piring gompal sedikit"],
    ["お皿（さら）の縁（ふち）のソース汚れ（よごれ）を素手（すで）で拭（ふ）く", "Mengelap noda saus di tepi piring dengan jari telanjang"],
    "Piring yang gompal/retak (欠け) berbahaya karena serpihan keramik bisa tertelan tamu; wajib disingkirkan."
  ],

  // =========================================================================
  // PAKET 5 (hp5): Perencanaan, Humas & Operasional KPI Hotel (25 soal)
  // =========================================================================
  [
    "hq101", "hp5", "KPI Tingkat Hunian",
    "販売可能（はんばいかのう）な客室（きゃくしつ）が100室（しつ）あり、そのうち80室（しつ）が売（う）れたとき、客室稼働率（きゃくしつかどうりつ）（OCC）は何（なん）%ですか。",
    "Jika terdapat 100 kamar siap jual dan 80 kamar terjual malam ini, berapakah Tingkat Hunian Kamar (客室稼働率 / OCC)?",
    ["80%", "80% (80 ÷ 100 × 100%)"],
    ["20%", "20%"],
    ["125%", "125%"],
    ["8%", "8%"],
    "客室稼働率 (OCC) = (Jumlah kamar terjual ÷ Jumlah kamar siap jual) × 100% = (80 ÷ 100) × 100% = 80%."
  ],
  [
    "hq102", "hp5", "KPI ADR",
    "ホテルの経営指標（けいえいしひょう）「ADR（Average Daily Rate／平均客室単価（へいきんきゃくしつたんか））」の計算式（けいさんしき）はどれですか。",
    "Manakah rumus yang benar untuk indikator 'ADR (Average Daily Rate / Tarif Rata-Rata Kamar Terjual)'?",
    ["客室売上高（きゃくしつうりあげだか） ÷ 販売済（はんばいず）み客室数（きゃくしつすう）", "Total omzet kamar ÷ Jumlah kamar yang terjual"],
    ["販売済（はんばいず）み客室数（きゃくしつすう） ÷ 総客室数（そうきゃくしつすう）", "Jumlah kamar terjual ÷ Total kamar"],
    ["レストラン売上（うりあげ） ÷ 従業員数（じゅうぎょういんすう）", "Omzet restoran ÷ Jumlah staf"],
    ["総客室数（そうきゃくしつすう） × 100", "Total kamar × 100"],
    "ADR mengukur rata-rata harga jual per kamar yang laku (Omzet Kamar ÷ Kamar Terjual)."
  ],
  [
    "hq103", "hp5", "KPI RevPAR",
    "客室売上（きゃくしつうりあげ）を「販売可能（はんばいかのう）な総客室数（そうきゃくしつすう）」で割（わ）った収益指標（しゅうえきしひょう）（ADR × 稼働率（かどうりつ））を何（なん）と言（い）いますか。",
    "Indikator pendapatan per kamar tersedia (Omzet Kamar ÷ Total Kamar Siap Jual, atau ADR × OCC) disebut apa?",
    ["RevPAR（レブパー：Revenue Per Available Room）", "RevPAR (Revenue Per Available Room)"],
    ["FIFO（先入（さきい）れ先出（さきだ）し）", "FIFO"],
    ["HACCP（ハサップ）", "HACCP"],
    ["DND（Do Not Disturb）", "DND"],
    "RevPAR menggabungkan tingkat hunian dan harga kamar sekaligus untuk menilai efisiensi pendapatan hotel."
  ],
  [
    "hq104", "hp5", "Hitung RevPAR",
    "ADR（平均客室単価（へいきんきゃくしつたんか））が10,000円（えん）、稼働率（かどうりつ）が70%のとき、RevPARはいくらですか。",
    "Jika ADR (harga rata-rata kamar) adalah ¥10.000 dan tingkat hunian (OCC) adalah 70%, berapakah RevPAR-nya?",
    ["7,000円（えん）", "¥7.000 (10.000 × 70%)"],
    ["10,000円（えん）", "¥10.000"],
    ["3,000円（えん）", "¥3.000"],
    ["17,000円（えん）", "¥17.000"],
    "RevPAR = ADR × OCC = ¥10.000 × 0,70 = ¥7.000."
  ],
  [
    "hq105", "hp5", "OTA & Reservasi Online",
    "宿泊予約（しゅくはくよやく）サイト（楽天トラベル、じゃらん、Booking.comなど）の総称（そうしょう）を何（なん）と言（い）いますか。",
    "Singkatan umum di industri perhotelan untuk situs pemesanan hotel online (seperti Rakuten Travel, Jalan, Booking.com) adalah...",
    ["OTA（Online Travel Agent）", "OTA (Online Travel Agent)"],
    ["OOO（Out of Order）", "OOO (Out of Order)"],
    ["POS（Point of Sale）", "POS"],
    ["BEO（Banquet Event Order）", "BEO"],
    "OTA (Online Travel Agent) adalah agen perjalanan daring tempat hotel menjual kamar dan menerima ulasan tamu."
  ],
  [
    "hq106", "hp5", "Musim Ramai vs Sepi",
    "ゴールデンウィークや夏休（なつやす）みのように予約（よやく）が集中（しゅうちゅう）して忙（いそが）しい時期（じき）を何（なん）と言（い）いますか。",
    "Periode puncak liburan (seperti Golden Week atau libur musim panas) saat reservasi hotel sangat padat disebut apa?",
    ["繁忙期（はんぼうき）（ハイシーズン）", "Hanbouki / High Season (繁忙期)"],
    ["閑散期（かんさんき）（オフシーズン）", "Kansanki / Off Season (閑散期)"],
    ["休館日（きゅうかんび）", "Hari tutup hotel"],
    ["定休期（ていきゅうき）", "Masa libur rutin"],
    "繁忙期 (musim ramai) biasanya menerapkan tarif lebih tinggi, sedangkan 閑散期 (musim sepi) membutuhkan promosi/paket menarik."
  ],
  [
    "hq107", "hp5", "Strategi Musim Sepi",
    "閑散期（かんさんき）（オフシーズン）の客室稼働率（きゃくしつかどうりつ）を上（あ）げるための企画（きかく）として有効（ゆうこう）なのはどれですか。",
    "Strategi promosi/perencanaan apa yang efektif untuk meningkatkan tingkat hunian di musim sepi (閑散期)?",
    ["早割（はやわり）・連泊割引（れんぱくわりびき）・地元観光（じもとかんこう）と組（く）み合（あ）わせた季節限定（きせつげんてい）プランを企画（きかく）する", "Membuat paket diskon pesan awal (早割), diskon menginap beberapa malam, atau paket wisata lokal musiman"],
    ["料金（りょうきん）を繁忙期（はんぼうき）の2倍（ばい）に値上（ねあ）げする", "Menaikkan harga 2 kali lipat dari musim ramai"],
    ["広告（こうこく）やSNS発信（はっしん）をすべて止（と）める", "Menghentikan seluruh promosi dan media sosial"],
    ["客室清掃（きゃくしつせいそう）を省（はぶ）く", "Mengurangi kebersihan kamar"],
    "Paket kreatif di musim sepi (早割, paket kuliner musiman, workation) membantu menjaga arus kas hotel tetap stabil."
  ],
  [
    "hq108", "hp5", "Dynamic Pricing",
    "需要（じゅよう）や予約状況（よやくじょうきょう）、曜日（ようび）・季節（きせつ）に応（おう）じて宿泊料金（しゅくはくりょうきん）を柔軟（じゅうなん）に変（か）える価格設定（かかくせってい）を何（なん）と言（い）いますか。",
    "Strategi penyesuaian harga kamar secara fleksibel mengikuti permintaan, hari, dan musim disebut apa?",
    ["ダイナミックプライシング（レベニューマネジメント）", "Dynamic Pricing / Revenue Management"],
    ["定額制（ていがくせい）のみ", "Harga tetap sepanjang tahun"],
    ["無料提供（むりょうていきょう）", "Gratis seluruhnya"],
    ["原価割（げんかわ）れ販売（はんばい）", "Jual rugi di bawah modal"],
    "Dynamic Pricing mengoptimalkan pendapatan hotel dengan menyesuaikan tarif saat permintaan tinggi maupun rendah."
  ],
  [
    "hq109", "hp5", "Ulasan Tamu (口コミ)",
    "予約サイト（OTA）に厳（きび）しい低評価（ていひょうか）の口コミが投稿（とうこう）されたとき、ホテルの広報担当（こうほうたんとう）として望（のぞ）ましい対応（たいおう）はどれですか。",
    "Jika ada ulasan bintang rendah/kritik keras di situs OTA, bagaimana sikap humas hotel yang profesional?",
    ["ご宿泊（しゅくはく）への感謝（かんしゃ）と不快（ふかい）な思（おも）いへのお詫（わ）びを丁寧（ていねい）に返信（へんしん）し、具体的（ぐたいてき）な改善策（かいぜんさく）を社内（しゃない）で実行（じっこう）する", "Membalas sopan dengan terima kasih & permintaan maaf, lalu menindaklanjuti perbaikan nyata secara internal"],
    ["お客（きゃく）さまのせいだと言い返（いいかえ）す", "Membalas dengan menyalahkan tamu secara emosional"],
    ["お客（きゃく）さまの本名（ほんみょう）や住所（じゅうしょ）を返信欄（へんしんらん）に書（か）く", "Membocorkan nama asli/alamat tamu di balasan ulasan"],
    ["低評価（ていひょうか）の口コミはすべて無視（むし）する", "Mengabaikan semua kritik"],
    "Balasan ulasan yang sopan, tulus, dan solutif justru meningkatkan kepercayaan calon tamu lain yang membaca review."
  ],
  [
    "hq110", "hp5", "Tamu Rombongan vs Individu",
    "旅行会社（りょこうがいしゃ）のツアーではなく、個人（こじん）で航空券（こうくうけん）やホテルを手配（てはい）して訪（おとず）れる外国人旅行者（がいこくじんりょこうしゃ）を何（なん）と言（い）いますか。",
    "Wisatawan mancanegara yang mengatur sendiri tiket dan hotelnya (bukan tur rombongan agen) disebut apa?",
    ["FIT（Foreign Independent Tour／個人旅行客（こじんりょこうきゃく））", "FIT (Foreign Independent Tour)"],
    ["団体客（だんたいきゃく）（GIT）", "GIT / Tamu Rombongan (団体客)"],
    ["リピーターのみ", "Hanya tamu berulang"],
    ["ウォークインのみ", "Hanya walk-in"],
    "FIT (wisatawan individu mandiri) biasanya sangat aktif memakai OTA, media sosial, dan mencari informasi wisata lokal."
  ],
  [
    "hq111", "hp5", "Inbound Tourism",
    "海外（かいがい）から日本（にほん）へ訪（おとず）れる外国人観光客（がいこくじんかんこうきゃく）を指（さ）す言葉（ことば）はどれですか。",
    "Istilah yang merujuk pada wisatawan mancanegara yang berkunjung masuk ke Jepang adalah...",
    ["インバウンド（Inbound）", "Inbound (インバウンド)"],
    ["アウトバウンド（Outbound）", "Outbound (warga Jepang wisata ke luar negeri)"],
    ["ドメスティック", "Domestic (wisatawan lokal Jepang)"],
    ["ノーショー", "No-show"],
    "Pasar インバウンド sangat besar bagi industri perhotelan Jepang sehingga butuh informasi multibahasa, Wi-Fi, dan pembayaran cashless."
  ],
  [
    "hq112", "hp5", "Promosi Media Sosial",
    "ホテルの公式（こうしき）SNSで情報発信（じょうほうはっしん）する際（さい）に守（まも）るべき重要（じゅうよう）なルールはどれですか。",
    "Aturan penting yang wajib dipatuhi saat memposting konten promosi di media sosial resmi hotel adalah...",
    ["お客（きゃく）さまの顔（かお）や個人情報（こじんじょうほう）が許可（きょか）なく写（うつ）り込（こ）まないよう確認（かくにん）し、正確（せいかく）な情報（じょうほう）を発信（はっしん）する", "Memastikan tidak ada wajah/data pribadi tamu terekam tanpa izin serta informasi harga/fasilitas akurat"],
    ["宿泊中（しゅくはくちゅう）の有名人（ゆうめいじん）を無断（むだん）で撮影（さつえい）して載（の）せる", "Memotret selebriti yang menginap tanpa izin"],
    ["実際（じっさい）にはない設備（せつび）を加工（かこう）して載（の）せる", "Mengedit foto menampilkan fasilitas palsu"],
    ["他社（たしゃ）ホテルの悪口（わるくち）を書（か）く", "Menjelekkan hotel pesaing"],
    "Hak potret (肖像権), privasi tamu, dan kejujuran promosi (景品表示法) wajib dijaga dalam humas hotel."
  ],
  [
    "hq113", "hp5", "Repeater & Loyalitas",
    "一度（いちど）宿泊（しゅくはく）したお客（きゃく）さまに何度（なんど）も利用（りよう）してもらう（リピーター化（か））ために効果的（こうかてき）な施策（しさく）はどれですか。",
    "Langkah efektif untuk mendorong tamu kembali menginap berulang kali (リピーター) adalah...",
    ["会員特典（かいいんとくてん）・お礼メール・前回の好（この）み（枕（まくら）やアレルギー等（など））を記憶（きおく）したきめ細（こま）かい接客（せっきゃく）", "Program member, email ucapan terima kasih, dan pelayanan personal mengingat preferensi kunjungan sebelumnya"],
    ["2回目以降（かいめいこう）の料金（りょうきん）を割高（わりだか）にする", "Menaikkan harga khusus tamu yang datang kedua kalinya"],
    ["常連客（じょうれんきゃく）への挨拶（あいさつ）を省（はぶ）く", "Tidak perlu menyapa tamu langganan"],
    ["不満（ふまん）の声（こえ）を記録（きろく）しない", "Tidak mencatat masukan tamu"],
    "Mempertahankan tamu berulang jauh lebih hemat biaya pemasaran dan menaikkan rekomendasi mulut ke mulut."
  ],
  [
    "hq114", "hp5", "MICE di Perhotelan",
    "国際会議（こくさいかいぎ）・報奨旅行（ほうしょうりょこう）・展示会（てんじかい）などビジネスイベント全般（ぜんぱん）を指（さ）す用語（ようご）はどれですか。",
    "Singkatan industri pariwisata/hotel untuk pertemuan bisnis, perjalanan insentif, konferensi, dan pameran adalah...",
    ["MICE（マイス：Meeting, Incentive, Convention, Exhibition）", "MICE (Meeting, Incentive, Convention, Exhibition)"],
    ["FIFO", "FIFO"],
    ["HACCP", "HACCP"],
    ["OCC", "OCC"],
    "MICE mendatangkan tamu bisnis dalam jumlah besar dengan nilai belanja ruang rapat, banquet, dan kamar yang tinggi."
  ],
  [
    "hq115", "hp5", "Workation",
    "観光地（かんこうち）やリゾートホテルに滞在（たいざい）しながらテレワーク（仕事（しごと））と休暇（きゅうか）を両立（りょうりつ）させるスタイルを何（なん）と言（い）いますか。",
    "Gaya menginap di hotel wisata/resor sambil bekerja jarak jauh (remote work) sekaligus berlibur disebut apa?",
    ["ワーケーション（Workation）", "Workation (ワーケーション)"],
    ["チェックアウト", "Check-out"],
    ["ノーショー", "No-show"],
    ["素泊（すど）まり", "Sudomari"],
    "Paket Workation mengandalkan Wi-Fi cepat, meja kerja nyaman, dan akses ruang rapat bagi pekerja jarak jauh."
  ],
  [
    "hq116", "hp5", "Sistem PMS Hotel",
    "予約（よやく）・チェックイン／アウト・客室状態（きゃくしつじょうたい）・会計（かいけい）を一元管理（いちげんかんり）するホテルの基幹システムを何（なん）と言（い）いますか。",
    "Sistem perangkat lunak inti hotel yang mengelola reservasi, check-in/out, status kamar, dan tagihan disebut apa?",
    ["PMS（Property Management System）", "PMS (Property Management System)"],
    ["GPS", "GPS"],
    ["PDF", "PDF"],
    ["USB", "USB"],
    "PMS adalah pusat operasional digital yang menghubungkan Front Office, Housekeeping, dan akuntansi hotel."
  ],
  [
    "hq117", "hp5", "Site Controller",
    "複数（ふくすう）のOTA（予約サイト）の空室在庫（くうしつざいこ）と料金（りょうきん）を自動（じどう）で一括連動（いっかつれんどう）し、オーバーブッキングを防（ふせ）ぐ仕組みを何（なん）と言（い）いますか。",
    "Sistem yang menyinkronkan ketersediaan kamar dan harga di berbagai situs OTA secara otomatis untuk mencegah overbooking disebut apa?",
    ["サイトコントローラー（チャネルマネージャー）", "Site Controller / Channel Manager"],
    ["エレベーター", "Elevator"],
    ["オートロック", "Auto-lock"],
    ["タイムカード", "Time card"],
    "Site Controller (seperti TL-Lincoln / Temairazu di Jepang) otomatis memperbarui stok kamar di semua OTA secara real-time."
  ],
  [
    "hq118", "hp5", "Up-selling",
    "チェックイン時（じ）に「プラス3,000円（えん）で広（ひろ）い高層階（こうそうかい）の部屋（へや）へ変更（へんこう）できます」と上位（じょうい）プランを提案（ていあん）する手法（しゅほう）はどれですか。",
    "Menawarkan upgrade ke kamar tipe lebih tinggi/luas dengan tambahan biaya tertentu saat check-in disebut teknik apa?",
    ["アップセル（Up-selling）", "Up-selling (アップセル)"],
    ["ダンピング", "Dumping"],
    ["キャンセル", "Cancel"],
    ["ダウンサイジング", "Downsizing"],
    "Up-selling meningkatkan pendapatan kamar sekaligus memberi pengalaman menginap yang lebih memuaskan bagi tamu."
  ],
  [
    "hq119", "hp5", "Cross-selling",
    "素泊（すど）まり予約（よやく）のお客（きゃく）さまに「朝食（ちょうしょく）ビュッフェやスパのご利用（りよう）はいかがですか」と関連サービスを提案（ていあん）することを何（なん）と言（い）いますか。",
    "Menawarkan layanan tambahan seperti sarapan prasmanan atau spa kepada tamu paket kamar saja disebut apa?",
    ["クロスセル（Cross-selling）", "Cross-selling (クロスセル)"],
    ["ノーショー", "No-show"],
    ["オーバーブッキング", "Overbooking"],
    ["チェックアウト", "Check-out"],
    "Cross-selling meningkatkan pendapatan tambahan (F&B/spa) dengan menawarkan layanan pelengkap yang relevan."
  ],
  [
    "hq120", "hp5", "Survei Kepuasan",
    "お客（きゃく）さまアンケートを実施（じっし）する最（もっと）も重要（じゅうよう）な目的（もくてき）はどれですか。",
    "Apakah tujuan paling utama dari survei kepuasan tamu (お客様アンケート) di hotel?",
    ["お客（きゃく）さまの本音（ほんね）や課題（かだい）を把握（はあく）し、サービス品質（ひんしつ）の改善（かいぜん）と新企画（しんきかく）につなげること", "Mengetahui masukan jujur & kekurangan layanan untuk perbaikan kualitas serta pengembangan paket baru"],
    ["回答用紙（かいとうようし）を回収（かいしゅう）して読（よ）まずに捨（す）てること", "Mengumpulkan formulir lalu membuangnya tanpa dibaca"],
    ["お客（きゃく）さまの不満（ふまん）を隠（かく）すこと", "Menyembunyikan keluhan tamu"],
    ["従業員（じゅうぎょういん）を叱（しか）るためだけに使（つか）うこと", "Hanya untuk memarahi staf"],
    "Suara tamu (VOC) adalah dasar siklus perbaikan berkelanjutan (PDCA) dalam manajemen hotel."
  ],
  [
    "hq121", "hp5", "Kerja Sama Wisata Lokal",
    "地域（ちいき）の商店街（しょうてんがい）や観光施設（かんこうしせつ）と連携（れんけい）して宿泊プランを作（つく）るメリットはどれですか。",
    "Apakah keuntungan bekerja sama dengan objek wisata atau pelaku usaha lokal dalam membuat paket menginap hotel?",
    ["その土地（とち）ならではの体験価値（たいけんかち）が高（たか）まり、他社（たしゃ）ホテルとの差別化（さべつか）と地域活性化（ちいきかっせいか）につながる", "Meningkatkan daya tarik unik lokal, membedakan dari hotel pesaing, dan menghidupkan pariwisata daerah"],
    ["ホテルの独自性（どくじせい）が失（うしな）われる", "Menghilangkan keunikan hotel"],
    ["観光客（かんこうきゃく）が減（へ）る", "Mengurangi jumlah wisatawan"],
    ["メリットはまったくない", "Tidak ada manfaat sama sekali"],
    "Kolaborasi wisata lokal (tiket masuk, kuliner daerah, kerajinan) menjadi daya tarik kuat terutama bagi wisatawan FIT."
  ],
  [
    "hq122", "hp5", "Target Pelanggan (ペルソナ)",
    "新（あたら）しい宿泊プランを企画（きかく）するとき、最初（さいしょ）に明確（めいかく）にすべきことはどれですか。",
    "Saat merancang paket menginap baru di hotel, hal pertama yang perlu ditentukan dengan jelas adalah...",
    ["誰（だれ）に向（む）けたプランか（ターゲット層（そう）：ファミリー・カップル・ビジネス等（など））と提供（ていきょう）する価値（かち）", "Siapa target tamunya (keluarga, pasangan, bisnis, dll.) dan nilai manfaat apa yang ditawarkan"],
    ["チラシの色（いろ）だけ", "Hanya warna brosur"],
    ["ターゲットを一切（いっさい）決（き）めずに価格（かかく）だけ決（き）める", "Langsung menentukan harga tanpa tahu target pasarnya"],
    ["季節（きせつ）を無視（むし）して真冬（まふゆ）に海水浴（かいすいよく）プランを出（だ）す", "Mengabaikan musim"],
    "Menetapkan target pelanggan yang jelas membuat fasilitas, harga, dan pesan promosi tepat sasaran."
  ],
  [
    "hq123", "hp5", "Pembayaran Cashless",
    "インバウンド（外国人客（がいこくじんきゃく））対応（たいおう）のフロント会計（かいけい）で導入（どうにゅう）が進（すす）んでいる決済手段（けっさいしゅだん）はどれですか。",
    "Metode pembayaran apa yang semakin penting disediakan di front office untuk melayani tamu mancanegara (inbound)?",
    ["主要（しゅよう）クレジットカードやQRコード決済（けっさい）・電子マネーなどのキャッシュレス決済（けっさい）", "Pembayaran nontunai (kartu kredit internasional, QR code, dan uang elektronik)"],
    ["日本円（にほんえん）の硬貨（こうか）のみ", "Hanya uang koin yen Jepang"],
    ["小切手（こぎって）のみ", "Hanya cek kertas"],
    ["物々交換（ぶつぶつこうかん）", "Barter barang"],
    "Kemudahan pembayaran cashless mempercepat antrean check-out dan sangat disukai wisatawan asing."
  ],
  [
    "hq124", "hp5", "Aksesibilitas Informasi",
    "ホテルの公式（こうしき）ホームページに必（かなら）ず分かりやすく掲載（けいさい）すべき基本情報（きほんじょうほう）はどれですか。",
    "Informasi dasar apa yang wajib tampil jelas di situs resmi hotel?",
    ["アクセス（最寄（もよ）り駅（えき）・駐車場（ちゅうしゃじょう））、チェックイン／アウト時刻（じこく）、料金（りょうきん）、キャンセル規定（きてい）、設備（せつび）", "Akses/stasiun terdekat/parkir, jam check-in/out, tarif, kebijakan pembatalan, dan fasilitas"],
    ["従業員（じゅうぎょういん）の自宅住所（じたくじゅうしょ）", "Alamat rumah pribadi karyawan"],
    ["バックヤードの暗証番号（あんしょうばんごう）", "Kode PIN ruang staf"],
    ["客室（きゃくしつ）のマスターキーの保管場所（ほかんばしょ）", "Lokasi penyimpanan master key"],
    "Informasi akses, jam check-in/out, dan kebijakan pembatalan yang jelas mencegah salah paham dan mengurangi telepon berulang."
  ],
  [
    "hq125", "hp5", "SDGs di Hotel",
    "ホテル業界（ぎょうかい）でのSDGs（持続可能（じぞくかのう）な開発目標（かいはつもくひょう））の取組（とりく）みとして正（ただ）しい例（れい）はどれですか。",
    "Manakah contoh penerapan SDGs (keberlanjutan) yang nyata di industri perhotelan Jepang?",
    ["食品ロス削減（しょくひんロスさくげん）、プラスチックアメニティの削減（さくげん）・必要分（ひつようぶん）セルフ提供（ていきょう）、節電（せつでん）・節水（せっすい）", "Mengurangi food waste, menyediakan amenitas plastik secukupnya di amenity bar, serta hemat listrik & air"],
    ["使（つか）っていない部屋のエアコンを24時間（じかん）最大（さいだい）でつけっぱなしにする", "Menyalakan AC maksimal 24 jam di kamar kosong"],
    ["毎日（まいにち）大量（たいりょう）の料理（りょうり）をわざと作（つく）りすぎて捨（す）てる", "Sengaja memasak berlebih lalu membuang makanan"],
    ["リサイクルを一切（いっさい）行（おこな）わない", "Tidak melakukan pemilahan sampah sama sekali"],
    "Sejak berlakunya UU Pengurangan Plastik Jepang (2022), banyak hotel beralih ke amenity bar & pengurangan food waste."
  ],

  // =========================================================================
  // PAKET 6 (hp6): Keselamatan, Darurat, Hukum Penginapan & Kotoba CAIPT JP (25 soal)
  // =========================================================================
  [
    "hq126", "hp6", "Darurat Kebakaran",
    "ホテル館内（かんない）で火災（かさい）が発生（はっせい）し、お客（きゃく）さまを避難誘導（ひなんゆうどう）するとき、絶対（ぜったい）に使（つか）ってはいけない設備（せつび）はどれですか。",
    "Saat terjadi kebakaran di hotel dan staf mengevakuasi tamu, fasilitas apa yang SANGAT DILARANG digunakan?",
    ["エレベーター（停電（ていでん）で閉（と）じ込（こ）められる危険（きけん）があるため非常階段（ひじょうかいだん）を使（つか）う）", "Lift / Elevator (berisiko macet saat listrik padam; wajib lewat tangga darurat)"],
    ["非常階段（ひじょうかいだん）", "Tangga darurat (非常階段)"],
    ["非常口（ひじょうぐち）誘導灯（ゆうどうとう）", "Lampu penunjuk pintu darurat"],
    ["館内放送（かんないほうそう）", "Pengeras suara pengumuman gedung"],
    "Saat kebakaran atau gempa, jangan pernah memakai lift; arahkan tamu menunduk menghindari asap menuju tangga darurat."
  ],
  [
    "hq127", "hp6", "Darurat Gempa",
    "滞在中（たいざいちゅう）に大（おお）きな地震（じしん）が起（お）きたとき、フロント・スタッフが最初（さいしょ）にとるべき行動（こうどう）はどれですか。",
    "Saat terjadi gempa bumi besar di hotel, tindakan pertama yang harus dilakukan staf adalah...",
    ["まず自身（じしん）の安全（あんぜん）を確保（かくほ）し、揺（ゆ）れが収（おさ）まったら館内放送（かんないほうそう）でお客（きゃく）さまへ落（お）ち着（つ）いて行動（こうどう）するよう案内（あんない）し、安否（あんぴ）・エレベーター閉（と）じ込（こ）めを確認（かくにん）する", "Lindungi diri dulu, lalu setelah guncangan mereda tenangkan tamu lewat pengumuman, cek keselamatan tamu & kemungkinan terjebak di lift"],
    ["スタッフだけ真っ先（まっさき）に外（そと）へ逃（に）げて帰（かえ）る", "Staf kabur pulang duluan meninggalkan tamu"],
    ["揺（ゆ）れている最中（さいちゅう）にエレベーターに乗（の）って全階（ぜんかい）を見（み）て回（まわ）る", "Naik lift keliling lantai saat gempa masih berguncang"],
    ["非常口（ひじょうぐち）に鍵（かぎ）をかける", "Mengunci pintu keluar darurat"],
    "Utamakan keselamatan nyawa, buka jalur evakuasi, cek keamanan api/gas, dan konfirmasi keselamatan seluruh tamu (安否確認)."
  ],
  [
    "hq128", "hp6", "Pencegahan Asap Kebakaran",
    "火災（かさい）で廊下（ろうか）に煙（けむり）が充満（じゅうまん）しているとき、お客（きゃく）さまへ案内（あんない）する安全（あんぜん）な避難姿勢（ひなんしせい）はどれですか。",
    "Jika koridor hotel dipenuhi asap kebakaran, posisi evakuasi paling aman yang harus diarahkan kepada tamu adalah...",
    ["濡（ぬ）れたタオルやハンカチで口（くち）と鼻（はな）を押（お）さえ、煙（けむり）を吸（す）わないよう姿勢（しせい）を低（ひく）くして壁際（かべぎわ）を進（すす）む", "Tutup hidung & mulut dengan handuk basah, merunduk rendah menghindari asap panas, dan menyusuri dinding ke pintu darurat"],
    ["背筋（せすじ）をまっすぐ伸（の）ばして走（はし）る", "Berlari tegak lurus menembus asap tebal"],
    ["深呼吸（しんこきゅう）しながら歩（ある）く", "Menarik napas dalam-dalam di tengah asap"],
    ["一度（いちど）避難（ひなん）したあと荷物（にもつ）を取（と）りに戻（もど）る", "Kembali masuk ke kamar mengambil koper"],
    "Asap beracun berkumpul di bagian atas ruangan; merunduk rendah dan menutup hidung/mulut menyelamatkan nyawa."
  ],
  [
    "hq129", "hp6", "Hukum Penginapan (旅館業法)",
    "日本（にほん）の「旅館業法（りょかんぎょうほう）」で、ホテルが正当（せいとう）な理由（りゆう）なく行（おこな）ってはいけないことはどれですか。",
    "Menurut Undang-Undang Bisnis Penginapan Jepang (旅館業法), hal apa yang DILARANG dilakukan hotel tanpa alasan sah menurut hukum?",
    ["正当（せいとう）な理由（りゆう）なくお客（きゃく）さまの宿泊（しゅくはく）を拒（こば）むこと", "Menolak tamu menginap tanpa alasan yang sah secara hukum"],
    ["宿泊者名簿（しゅくはくしゃめいぼ）を保管（ほかん）すること", "Menyimpan daftar tamu menginap"],
    ["客室（きゃくしつ）を清潔（せいけつ）に清掃（せいそう）すること", "Membersihkan kamar agar higienis"],
    ["外国人客（がいこくじんきゃく）のパスポートを確認（かくにん）すること", "Memeriksa paspor tamu asing"],
    "Pasal 5 旅館業法 melarang penolakan tamu kecuali alasan sah (seperti penuh/満室, penyakit menular tertentu, atau perilaku meresahkan berat)."
  ],
  [
    "hq130", "hp6", "Penyimpanan Daftar Tamu",
    "旅館業法（りょかんぎょうほう）により、宿泊者名簿（しゅくはくしゃめいぼ）は原則（げんそく）として何年間（なんねんかん）保存（ほぞん）する義務（ぎむ）がありますか。",
    "Menurut 旅館業法, berapa tahun hotel wajib menyimpan daftar tamu menginap (宿泊者名簿)?",
    ["3年間（ねんかん）", "3 tahun (3年間)"],
    ["1週間（しゅうかん）", "1 minggu"],
    ["1ヶ月（かげつ）", "1 bulan"],
    ["保存義務（ほぞんぎむ）はない", "Tidak wajib disimpan"],
    "Daftar tamu (宿泊者名簿) wajib disimpan dengan aman (menjaga kerahasiaan data pribadi) selama 3 tahun."
  ],
  [
    "hq131", "hp6", "Keamanan Barang Mencurigakan",
    "ロビーや廊下（ろうか）に持（も）ち主（ぬし）不明（ふめい）の不審物（ふしんぶつ）（怪（あや）しいかばん等（など））を見（み）つけたときの正（ただ）しい行動（こうどう）はどれですか。",
    "Jika menemukan benda mencurigakan tanpa pemilik (不審物) di lobi atau koridor hotel, tindakan yang benar adalah...",
    ["自分（じぶん）で触（さわ）ったり開（あ）けたりせず、周囲（しゅうい）のお客（きゃく）さまを遠（とお）ざけて直（ただ）ちに責任者（せきにんしゃ）・警備（けいび）へ報告（ほうこく）する", "Jangan menyentuh atau membuka; jauhkan tamu dari sekitar benda tersebut dan segera lapor manajer/keamanan"],
    ["中身（なかみ）を確認（かくにん）するためすぐ開（あ）ける", "Langsung membuka tas untuk melihat isinya"],
    ["足（あし）で蹴（け）って端（はし）へ寄（よ）せる", "Menendangnya ke pinggir"],
    ["ごみ箱（ばこ）へ捨（す）てる", "Membuangnya ke tempat sampah"],
    "Jangan menyentuh benda mencurigakan karena berisiko bahan berbahaya; amankan area dan lapor atasan/polisi."
  ],
  [
    "hq132", "hp6", "AED Darurat",
    "ロビーなどに設置（せっち）されている「AED（自動体外式除細動器（じどうたいがいしきじょさいどうき））」はどのような緊急時（きんきゅうじ）に使（つか）いますか。",
    "Dalam keadaan darurat apa perangkat 'AED' yang terpasang di lobi hotel digunakan?",
    ["お客（きゃく）さまが意識（いしき）・呼吸（こきゅう）を失（うしな）い、心肺停止（しんぱいていし）が疑（うたが）われるとき", "Saat tamu pingsan tanpa kesadaran & napas (dugaan henti jantung) sambil menunggu ambulans 119"],
    ["軽（かる）い切り傷（きりきず）の消毒（しょうどく）", "Untuk mengobati luka gores ringan"],
    ["部屋（へや）の鍵（かぎ）を開（あ）けるとき", "Untuk membuka kunci kamar"],
    ["停電時（ていでんじ）の懐中電灯（かいちゅうでんとう）として", "Sebagai senter saat mati lampu"],
    "AED memberikan panduan suara otomatis dan kejut listrik penyelamat nyawa saat henti jantung mendadak."
  ],
  [
    "hq133", "hp6", "Privasi & Media Sosial Staf",
    "ホテル従業員（じゅうぎょういん）の守秘義務（しゅひぎむ）違反（いはん）にあたる危険（きけん）な行為（こうどう）はどれですか。",
    "Tindakan manakah yang merupakan pelanggaran berat kerahasiaan data (守秘義務違反) bagi staf hotel?",
    ["有名人（ゆうめいじん）が宿泊（しゅくはく）していることや部屋番号（へやばんごう）を個人（こじん）のSNSへ投稿（とうこう）する", "Memposting di media sosial pribadi bahwa ada tokoh terkenal menginap beserta nomor kamarnya"],
    ["宿泊者名簿（しゅくはくしゃめいぼ）を施錠（せじょう）された場所（ばしょ）に保管（ほかん）する", "Menyimpan daftar tamu di tempat terkunci"],
    ["仕事（しごと）の質問（しつもん）を上司（じょうし）へ相談（そうだん）する", "Berkonsultasi soal pekerjaan ke atasan"],
    ["避難訓練（ひなんくんれん）に参加（さんか）する", "Mengikuti latihan evakuasi kebakaran"],
    "Membocorkan data tamu merusak reputasi hotel dan melanggar Undang-Undang Perlindungan Informasi Pribadi (個人情報保護法)."
  ],
  [
    "hq134", "hp6", "K3 Mengangkat Koper",
    "重（おも）いスーツケースを持（も）ち上（あ）げるとき、腰痛（ようつう）を防（ふせ）ぐ正（ただ）しい姿勢（しせい）はどれですか。",
    "Posisi tubuh yang benar saat mengangkat koper berat tamu untuk mencegah cedera punggung/pinggang (腰痛) adalah...",
    ["荷物（にもつ）に体（からだ）を近（ちか）づけ、ひざを曲（ま）げて腰（こし）を落（お）とし、脚（あし）の力（ちから）で持（も）ち上（あ）げる", "Dekatkan koper ke tubuh, tekuk lutut (jongkok), dan angkat menggunakan kekuatan kaki"],
    ["ひざを伸（の）ばしたまま腰（こし）だけ曲（ま）げて持（も）ち上（あ）げる", "Membungkuk dengan lutut lurus memakai tumpuan pinggang"],
    ["体（からだ）をひねりながら片手（かたて）で振（ふ）り上（あ）げる", "Mengangkat satu tangan sambil memutar pinggang"],
    ["1人（ひとり）で無理（むり）をして4個（こ）同時（どうじ）に抱（かか）える", "Memaksakan mengangkat 4 koper berat sendirian"],
    "Gunakan kekuatan tungkai/lutut dan manfaatkan troli koper (バゲージカート) untuk muatan berat."
  ],
  [
    "hq135", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「宿泊業（しゅくはくぎょう）」の正（ただ）しい読（よ）み方（かた）はどれですか。",
    "Apakah bacaan yang tepat dari istilah Kanji 「宿泊業」?",
    ["しゅくはくぎょう（Industri perhotelan / akomodasi）", "shukuhakugyou (Industri perhotelan / akomodasi)"],
    ["やどまりぎょう", "yadomarigyou"],
    ["がいしょくぎょう", "gaishokugyou (Restoran)"],
    ["かいごぎょう", "kaigogyou (Perawatan lansia)"],
    "宿泊業 (しゅくはくぎょう) adalah nama resmi bidang SSW Perhotelan/Akomodasi."
  ],
  [
    "hq136", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「空室（くうしつ）」と「満室（まんしつ）」の正（ただ）しい意味（いみ）の組（く）み合（あ）わせはどれですか。",
    "Apakah arti yang tepat dari pasangan istilah 「空室」 dan 「満室」?",
    ["空室（くうしつ）＝kamar kosong tersedia、満室（まんしつ）＝semua kamar penuh", "Kuushitsu = kamar kosong, Manshitsu = kamar penuh"],
    ["空室（くうしつ）＝kamar penuh、満室（まんしつ）＝kamar kosong", "Kuushitsu = kamar penuh, Manshitsu = kamar kosong"],
    ["空室（くうしつ）＝ruang makan、満室（まんしつ）＝pemandian umum", "Kuushitsu = ruang makan, Manshitsu = pemandian"],
    ["どちらも「掃除中（そうじちゅう）」の意味（いみ）", "Keduanya berarti sedang dibersihkan"],
    "空室 (くうしつ) = kamar kosong siap huni; 満室 (まんしつ) = penuh (no vacancy)."
  ],
  [
    "hq137", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「連泊（れんぱく）」と「日帰（ひがえ）り」の違（ちが）いとして正（ただ）しいものはどれですか。",
    "Apakah perbedaan antara 「連泊（れんぱく）」 dan 「日帰り（ひがえり）」?",
    ["連泊（れんぱく）は2泊以上（はくいじょう）続（つづ）けて泊（と）まること、日帰（ひがえ）りは泊（と）まらずに利用（りよう）すること", "Renpaku = menginap beberapa malam berturut-turut; Higaeri = berkunjung tanpa menginap"],
    ["連泊（れんぱく）は1時間（じかん）だけ休（やす）むこと", "Renpaku adalah istirahat 1 jam saja"],
    ["日帰（ひがえ）りは1週間（しゅうかん）泊（と）まること", "Higaeri adalah menginap seminggu"],
    ["どちらも同（おな）じ意味（いみ）である", "Keduanya sama artinya"],
    "連泊 (consecutive nights) vs 日帰り (day trip tanpa menginap, misalnya hanya berendam onsen siang hari)."
  ],
  [
    "hq138", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「宿泊者名簿（しゅくはくしゃめいぼ）」の意味（いみ）はどれですか。",
    "Apakah arti istilah 「宿泊者名簿（しゅくはくしゃめいぼ）」?",
    ["ホテルに泊（と）まるお客（きゃく）さまの氏名（しめい）・住所（じゅうしょ）などを記入（きにゅう）する登録台帳（とうろくだいちょう）", "Buku/daftar registrasi tamu yang menginap (guest register)"],
    ["レストランのメニュー表（ひょう）", "Daftar menu restoran"],
    ["清掃用具（せいそうようぐ）の在庫表（ざいこひょう）", "Daftar stok alat kebersihan"],
    ["周辺観光マップ", "Peta wisata sekitar"],
    "宿泊者名簿 adalah formulir/kartu registrasi tamu yang wajib diisi saat check-in."
  ],
  [
    "hq139", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「貴重品（きちょうひん）」の正（ただ）しい読（よ）み方（かた）と意味（いみ）はどれですか。",
    "Apakah bacaan dan arti yang tepat dari 「貴重品」?",
    ["きちょうひん（Barang berharga seperti uang tunai, paspor, perhiasan）", "kichouhin (Barang berharga)"],
    ["きじゅうひん（Barang berat）", "kijuuhin (Barang berat)"],
    ["きほんひん（Barang dasar）", "kihonhin (Barang dasar)"],
    ["きゅうきゅうひん（Obat darurat）", "kyuukyuuhin (Obat darurat)"],
    "貴重品 (きちょうひん) berarti barang berharga milik tamu."
  ],
  [
    "hq140", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「領収書（りょうしゅうしょ）」と「明細書（めいさいしょ）」の違（ちが）いはどれですか。",
    "Apakah perbedaan antara 「領収書」 dan 「明細書」 saat tamu membayar di front office?",
    ["領収書（りょうしゅうしょ）は支払（しはら）いの証明書（しょうめいしょ）（kuitansi）、明細書（めいさいしょ）は項目（こうもく）ごとの内訳（うちわけ）（rincian tagihan）", "Ryoushuusho adalah kuitansi bukti bayar, sedangkan Meisaisho adalah rincian item tagihan"],
    ["どちらも観光パンフレットのこと", "Keduanya adalah brosur wisata"],
    ["領収書（りょうしゅうしょ）は部屋（へや）の鍵（かぎ）のこと", "Ryoushuusho adalah kunci kamar"],
    ["明細書（めいさいしょ）は避難経路図（ひなんけいろず）のこと", "Meisaisho adalah peta evakuasi"],
    "領収書 = kuitansi resmi pembayaran; 明細書 = folio/rincian biaya kamar, pajak, dan tambahan."
  ],
  [
    "hq141", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「非常口（ひじょうぐち）」の正（ただ）しい読（よ）み方（かた）と意味（いみ）はどれですか。",
    "Apakah bacaan dan arti yang tepat dari 「非常口」?",
    ["ひじょうぐち（Pintu keluar darurat）", "hijouguchi (Pintu keluar darurat)"],
    ["ふつうぐち（Pintu masuk biasa）", "futsuuguchi"],
    ["ひょうじぐち（Papan pengumuman）", "hyoujiguchi"],
    ["ひじょうくち（Pintu gudang）", "hijoukuchi"],
    "非常口 (ひじょうぐち) selalu ditandai lampu hijau berlambang orang berlari (誘導灯) dan tidak boleh terhalang barang."
  ],
  [
    "hq142", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「内線（ないせん）」の意味（いみ）として正（ただ）しいものはどれですか。",
    "Apakah arti istilah 「内線（ないせん）」 pada telepon di kamar hotel?",
    ["ホテル館内（かんない）のフロントや他（ほか）の客室（きゃくしつ）とつなぐ内部電話（ないぶでんわ）", "Sambungan telepon internal di dalam gedung hotel (mis. ke front office)"],
    ["海外（かいがい）へかける国際電話（こくさいでんわ）", "Telepon internasional ke luar negeri"],
    ["鉄道（てつどう）の路線名（ろせんめい）", "Nama jalur kereta"],
    ["非常階段（ひじょうかいだん）の別名（べつめい）", "Nama lain tangga darurat"],
    "内線 adalah nomor sambungan internal hotel (berbeda dengan 外線 / sambungan keluar)."
  ],
  [
    "hq143", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「送迎（そうげい）」の正（ただ）しい意味（いみ）はどれですか。",
    "Apakah arti layanan 「送迎（そうげい）」 di hotel atau ryokan?",
    ["最寄（もよ）り駅（えき）や空港（くうこう）とホテルの間（あいだ）をバスや車（くるま）で送り迎え（おくりむかえ）すること", "Layanan antar-jemput tamu antara stasiun terdekat/bandara dengan hotel"],
    ["荷物を宅配便（たくはいびん）で送（おく）ること", "Mengirim koper lewat kurir"],
    ["客室（きゃくしつ）へ料理（りょうり）を運（はこ）ぶこと", "Mengantar makanan ke kamar"],
    ["予約（よやく）をキャンセルすること", "Membatalkan reservasi"],
    "送迎 (そうげい) sangat umum di ryokan/resor yang lokasinya jauh dari stasiun."
  ],
  [
    "hq144", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「前払（まえばら）い」と「追加料金（ついかりょうきん）」の意味（いみ）はどれですか。",
    "Apakah arti istilah 「前払い」 dan 「追加料金」?",
    ["前払（まえばら）い＝bayar di muka (saat check-in)、追加料金（ついかりょうきん）＝biaya tambahan (di luar tarif dasar)", "Maebarai = pembayaran di muka; Tsuika ryoukin = biaya tambahan"],
    ["前払（まえばら）い＝gratis、追加料金（ついかりょうきん）＝diskon", "Maebarai = gratis; Tsuika ryoukin = diskon"],
    ["どちらも返金（へんきん）の意味（いみ）", "Keduanya berarti pengembalian dana"],
    ["前払（まえばら）い＝bayar bulan depan", "Maebarai = bayar bulan depan"],
    "Banyak hotel bisnis di Jepang menerapkan sistem 前払い (bayar di muka saat check-in)."
  ],
  [
    "hq145", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「眺望（ちょうぼう）」の意味（いみ）として正（ただ）しいものはどれですか。",
    "Apakah arti istilah 「眺望（ちょうぼう）」 dalam deskripsi kamar hotel?",
    ["客室（きゃくしつ）の窓（まど）から見（み）える景色（けしき）（オーシャンビュー・マウンテンビュー等（など））", "Pemandangan yang terlihat dari jendela kamar (seperti ocean view/mountain view)"],
    ["客室（きゃくしつ）の広（ひろ）さ（面積（めんせき））", "Luas kamar"],
    ["ベッドの硬（かた）さ", "Tingkat keempukan kasur"],
    ["朝食（ちょうしょく）の品数（しなかず）", "Jumlah menu sarapan"],
    "眺望 (ちょうぼう) adalah salah satu nilai jual utama kamar hotel (mis. 海側眺望 / 夜景眺望)."
  ],
  [
    "hq146", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「貸切（かしきり）」の意味（いみ）はどれですか。",
    "Apakah arti 「貸切（かしきり）」 pada fasilitas onsen atau ruang banquet hotel?",
    ["他（ほか）のお客（きゃく）さまが入（はい）らず、1組（くみ）または1グループ専用（せんよう）で利用（りよう）すること", "Penggunaan eksklusif/privat khusus untuk 1 keluarga atau 1 rombongan saja"],
    ["誰（だれ）でも無料（むりょう）で自由（じゆう）に入（はい）れること", "Terbuka gratis untuk umum"],
    ["改装中（かいそうちゅう）で使（つか）えないこと", "Sedang direnovasi"],
    ["深夜（しんや）に閉鎖（へいさ）すること", "Tutup tengah malam"],
    "貸切風呂 (kashikiri-buro) adalah pemandian onsen privat yang sangat populer untuk keluarga & tamu bertato/berhijab."
  ],
  [
    "hq147", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「返金（へんきん）」と「両替（りょうがえ）」の正（ただ）しい意味（いみ）はどれですか。",
    "Apakah arti istilah 「返金（へんきん）」 dan 「両替（りょうがえ）」?",
    ["返金（へんきん）＝pengembalian uang (refund)、両替（りょうがえ）＝penukaran uang/mata uang (money exchange)", "Henkin = refund/pengembalian uang; Ryougae = penukaran uang/pecahan"],
    ["返金（へんきん）＝biaya tambahan、両替（りょうがえ）＝diskon", "Henkin = biaya tambahan; Ryougae = diskon"],
    ["どちらもクレジットカードの意味（いみ）", "Keduanya berarti kartu kredit"],
    ["返金（へんきん）＝bayar di muka", "Henkin = bayar di muka"],
    "返金 (refund) dan 両替 (tukar mata uang/uang pecahan) adalah istilah transaksi wajib di front office."
  ],
  [
    "hq148", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「館内図（かんないず）」とは何（なん）ですか。",
    "Apakah yang dimaksud dengan 「館内図（かんないず）」 di hotel?",
    ["フロント・客室（きゃくしつ）・レストラン・大浴場（だいよくじょう）などの配置（はいち）を示（しめ）した建物内（たてものない）の案内図（あんないず）", "Denah lantai/peta fasilitas di dalam gedung hotel"],
    ["日本全国（にほんぜんこく）の道路地図（どうろちず）", "Peta jalan seluruh Jepang"],
    ["ホテルの売上（うりあげ）グラフ", "Grafik omzet hotel"],
    ["料理（りょうり）のレシピ本（ほん）", "Buku resep masakan"],
    "館内図 sangat membantu saat menjelaskan lokasi fasilitas kepada tamu lokal maupun mancanegara."
  ],
  [
    "hq149", "hp6", "Kotoba CAIPT JP",
    "漢字（かんじ）「配膳（はいぜん）」と「下膳（げぜん）」の正（ただ）しい組（く）み合（あ）わせはどれですか。",
    "Apakah arti pasangan istilah restoran hotel 「配膳」 dan 「下膳」?",
    ["配膳（はいぜん）＝menyajikan hidangan ke meja tamu、下膳（げぜん）＝mengangkat peralatan makan kotor setelah selesai", "Haizen = menyajikan hidangan; Gezen = mengangkat piring/gelas bekas"],
    ["配膳（はいぜん）＝mengangkat piring、下膳（げぜん）＝memasak", "Haizen = mengangkat piring; Gezen = memasak"],
    ["配膳（はいぜん）＝membersihkan kamar、下膳（げぜん）＝check-in", "Haizen = bersih kamar; Gezen = check-in"],
    ["どちらも会計（かいけい）の意味（いみ）", "Keduanya berarti pembayaran"],
    "配膳 (serving) dan 下膳 (bussing/clearing) adalah dua istilah operasional inti di layanan makan hotel & ryokan."
  ],
  [
    "hq150", "hp6", "Struktur Ujian CAIPT",
    "特定技能（とくていぎのう）1号（ごう）「宿泊業（しゅくはくぎょう）技能測定試験（ぎのうそくていしけん）」で出題（しゅつだい）される5つの基本業務分野（きほんぎょうむぶんや）に含（ふく）まれる組（く）み合（あ）わせはどれですか。",
    "Manakah kombinasi 5 bidang operasional resmi yang diujikan dalam ujian SSW 1 Perhotelan (CAIPT 宿泊業)?",
    ["フロント業務（ぎょうむ）・企画（きかく）広報（こうほう）・接客（せっきゃく）・レストランサービス・安全衛生（あんぜんえいせい）その他（た）", "Front Office, Perencanaan & Humas, Pelayanan/Hospitality, Layanan Restoran, serta Keselamatan/Higiene & Lainnya"],
    ["耕種農業（こうしゅのうぎょう）・畜産農業（ちくさんのうぎょう）・林業（りんぎょう）", "Pertanian, peternakan, dan kehutanan"],
    ["介護（かいご）の基本（きほん）・こころとからだ・生活支援（せいかつしえん）", "Dasar kaigo, tubuh & jiwa, dukungan hidup"],
    ["溶接（ようせつ）・塗装（とそう）・板金（ばんきん）", "Pengelasan, pengecatan, dan pelat logam"],
    "Ujian SSW 1 Perhotelan (CAIPT) menguji 5 bidang utama tersebut baik pada sesi tertulis (CBT) maupun praktik pelayanan."
  ],
];

export const HOTEL_BANK_2: HotelQuestion[] = buildHotelQuestions(RAW_HOTEL_2, 1);
