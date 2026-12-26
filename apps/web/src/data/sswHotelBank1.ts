import type { HotelPackId, HotelQuestion } from "./sswHotelData";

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

const KEYS: Array<"A" | "B" | "C" | "D"> = ["A", "B", "C", "D"];

export function buildHotelQuestions(raw: RawQ[], offset: number): HotelQuestion[] {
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

const RAW_HOTEL_1: RawQ[] = [
  // =========================================================================
  // PAKET 1 (hp1): Front Office, Reservasi & Check-in/out (25 soal)
  // =========================================================================
  [
    "hq001", "hp1", "Check-in & Daftar Tamu",
    "チェックインの際（さい）、日本（にほん）に住所（じゅうしょ）を持（も）たない外国人（がいこくじん）のお客（きゃく）さまに、法律（ほうりつ）で提示（ていじ）とコピーをお願いする書類（しょるい）はどれですか。",
    "Saat check-in tamu asing yang tidak berdomisili di Jepang, dokumen apa yang wajib diminta untuk diperlihatkan dan difotokopi menurut hukum Jepang?",
    ["パスポート（旅券・りょけん）", "Paspor (パスポート)"],
    ["国際運転免許証（こくさいうんてんめんきょしょう）", "SIM Internasional"],
    ["クレジットカードのみ", "Hanya kartu kredit"],
    ["学生証（がくせいしょう）", "Kartu pelajar"],
    "Menurut Undang-Undang Penginapan Jepang (旅館業法), tamu asing tanpa domisili di Jepang wajib menunjukkan paspor untuk dicatat kewarganegaraan/nomor paspor dan disimpan salinannya."
  ],
  [
    "hq002", "hp1", "Privasi Nomor Kamar",
    "チェックインでルームキーを渡（わた）すとき、防犯（ぼうはん）とプライバシー保護（ほご）のために注意（ちゅうい）すべきことはどれですか。",
    "Saat menyerahkan kunci kamar ketika check-in, hal apa yang harus diperhatikan demi keamanan dan privasi tamu?",
    ["部屋番号（へやばんごう）を大（おお）きな声（こえ）で読（よ）み上（あ）げず、紙（かみ）やカードを指（ゆび）さして案内（あんない）する", "Tidak menyebutkan nomor kamar keras-keras; cukup tunjuk nomor di kartu/kertas"],
    ["ロビー全体（ぜんたい）に聞（き）こえる声（こえ）で部屋番号（へやばんごう）を復唱（ふくしょう）する", "Menyebutkan nomor kamar keras-keras agar terdengar seisi lobi"],
    ["他（ほか）のお客（きゃく）さまの宿泊者名簿（しゅくはくしゃめいぼ）を見（み）える場所（ばしょ）に置（お）く", "Meletakkan daftar tamu lain di meja terbuka"],
    ["ルームキーをカウンターの上（うえ）に投（な）げて渡（わた）す", "Melempar kunci kamar ke atas meja"],
    "Menyebut nomor kamar keras-keras berisiko diketahui orang tak berkepentingan; selalu tunjuk tertulis untuk melindungi privasi dan keamanan tamu."
  ],
  [
    "hq003", "hp1", "Reservasi",
    "予約（よやく）を受け付（うけつ）けるとき、必（かなら）ず確認（かくにん）して復唱（ふくしょう）すべき基本情報（きほんじょうほう）はどれですか。",
    "Informasi dasar apa yang wajib dikonfirmasi dan diulangi (復唱) saat menerima reservasi kamar?",
    ["宿泊日（しゅくはくび）・泊数（はくすう）・人数（にんずう）・部屋（へや）タイプ・氏名（しめい）・連絡先（れんらくさき）・料金（りょうきん）", "Tanggal menginap, jumlah malam, jumlah tamu, tipe kamar, nama, kontak, dan tarif"],
    ["お客（きゃく）さまの趣味（しゅみ）と血液型（けつえきがた）", "Hobi dan golongan darah tamu"],
    ["名前（なまえ）だけ聞（き）けば十分（じゅうぶん）である", "Cukup menanyakan nama saja"],
    ["料金（りょうきん）はチェックアウトまで一切（いっさい）教（おし）えない", "Tidak memberi tahu tarif sampai check-out"],
    "Konfirmasi lengkap tanggal, durasi, jumlah orang, tipe kamar, nama, kontak, dan tarif mencegah perselisihan saat tamu tiba."
  ],
  [
    "hq004", "hp1", "Status Kamar",
    "フロント業務（ぎょうむ）で使（つか）われる部屋状態（へやじょうたい）「VC（Vacant Clean）」の意味（いみ）はどれですか。",
    "Apakah arti kode status kamar 'VC (Vacant Clean)' di operasional Front Office hotel?",
    ["空室（くうしつ）で清掃済（せいそうず）み（すぐ販売（はんばい）・案内可能（あんないかのう））", "Kamar kosong dan sudah bersih (siap dijual/ditempati tamu)"],
    ["空室（くうしつ）だがまだ清掃前（せいそうまえ）", "Kamar kosong namun belum dibersihkan"],
    ["滞在中（たいざいちゅう）で清掃済（せいそうず）み", "Sedang ditempati tamu dan sudah dibersihkan"],
    ["故障中（こしょうちゅう）で販売不可（はんばいふか）", "Sedang rusak/perbaikan sehingga tidak bisa dijual"],
    "VC = Vacant Clean (kosong bersih siap jual); VD = Vacant Dirty; OC = Occupied Clean; OD = Occupied Dirty; OOO = Out of Order."
  ],
  [
    "hq005", "hp1", "Status Kamar",
    "設備故障（せつびこしょう）や改修工事（かいしゅうこうじ）のため販売（はんばい）できない客室（きゃくしつ）を表（あらわ）す用語（ようご）はどれですか。",
    "Kode status kamar yang sedang mengalami kerusakan fasilitas/perbaikan sehingga tidak bisa dijual disebut apa?",
    ["OOO（Out of Order）", "OOO (Out of Order)"],
    ["VC（Vacant Clean）", "VC (Vacant Clean)"],
    ["VIP（Very Important Person）", "VIP (Very Important Person)"],
    ["FIT（Foreign Independent Tour）", "FIT (Foreign Independent Tour)"],
    "OOO (Out of Order) menandakan kamar rusak berat/sedang direnovasi sehingga dikeluarkan dari inventaris jual."
  ],
  [
    "hq006", "hp1", "Tipe Menginap",
    "食事（しょくじ）が付（つ）かず、客室（きゃくしつ）の利用（りよう）のみの宿泊プランを日本語（にほんご）で何（なん）と言（い）いますか。",
    "Paket menginap yang hanya mencakup kamar tanpa makanan disebut apa dalam bahasa Jepang?",
    ["素泊（すど）まり", "Sudomari (素泊まり)"],
    ["一泊二食（いっぱくにしょく）", "Ippaku nishoku (1 malam 2 kali makan)"],
    ["日帰（ひがえ）りプラン", "Higaeri plan (tanpa menginap)"],
    ["連泊（れんぱく）プラン", "Renpaku plan (menginap beberapa malam)"],
    "素泊まり (Room Only) adalah menginap tanpa sarapan maupun makan malam."
  ],
  [
    "hq007", "hp1", "Tipe Menginap",
    "旅館（りょかん）で一般的（いっぱんてき）な、1泊（ぱく）に夕食（ゆうしょく）と朝食（ちょうしょく）の両方（りょうほう）が含（ふく）まれるプランはどれですか。",
    "Paket khas ryokan Jepang yang mencakup 1 malam menginap plus makan malam dan sarapan disebut apa?",
    ["一泊二食（いっぱくにしょく）", "Ippaku nishoku (一泊二食)"],
    ["素泊（すど）まり", "Sudomari (素泊まり)"],
    ["デイユース", "Day use (pakai siang hari saja)"],
    ["レイトチェックアウト", "Late check-out"],
    "一泊二食 (Half Board) mencakup 1 malam menginap beserta makan malam (夕食) dan sarapan (朝食)."
  ],
  [
    "hq008", "hp1", "Tamu Tanpa Reservasi",
    "事前（じぜん）に予約（よやく）をせず、当日（とうじつ）直接（ちょくせつ）フロントへ来（き）て宿泊（しゅくはく）を希望（きぼう）するお客（きゃく）さまを何（なん）と言（い）いますか。",
    "Tamu yang datang langsung ke resepsionis pada hari itu tanpa reservasi sebelumnya disebut apa?",
    ["ウォークイン（Walk-in）", "Walk-in (ウォークイン)"],
    ["ノーショー（No-show）", "No-show (ノーショー)"],
    ["リピーター（Repeater）", "Repeater (リピーター)"],
    ["アーリーチェックイン", "Early check-in"],
    "Walk-in adalah tamu tanpa reservasi sebelumnya; sedangkan No-show adalah tamu yang sudah memesan tapi tidak datang tanpa kabar."
  ],
  [
    "hq009", "hp1", "No-show & Pembatalan",
    "予約（よやく）していたのに連絡（れんらく）なく到着（とうちゃく）しない状態（じょうたい）をホテル用語（ようご）で何（なん）と言（い）いますか。",
    "Kondisi tamu yang sudah memesan kamar tetapi tidak datang tanpa pemberitahuan disebut apa?",
    ["ノーショー（No-show）", "No-show (ノーショー)"],
    ["オーバーブッキング", "Overbooking (オーバーブッキング)"],
    ["アップグレード", "Upgrade (アップグレード)"],
    ["デイユース", "Day use (デイユース)"],
    "No-show (無断不泊) berarti tamu tidak datang tanpa pembatalan, dan biasanya dikenakan biaya pembatalan 100% sesuai kebijakan hotel."
  ],
  [
    "hq010", "hp1", "Overbooking",
    "ホテルの空室数（くうしつすう）を超（こ）えて予約（よやく）を受（う）けてしまった状態（じょうたい）を何（なん）と言（い）いますか。",
    "Kondisi ketika hotel menerima reservasi melebihi jumlah kamar kosong yang tersedia disebut apa?",
    ["オーバーブッキング（Overbooking）", "Overbooking (オーバーブッキング)"],
    ["ノーショー（No-show）", "No-show (ノーショー)"],
    ["チェックアウト", "Check-out"],
    ["ターンダウン", "Turndown"],
    "Overbooking terjadi ketika jumlah pesanan melebihi kapasitas kamar; bila terjadi, hotel harus mencarikan hotel pengganti setara/lebih baik dan menanggung selisih serta transportasi."
  ],
  [
    "hq011", "hp1", "Tipe Kamar",
    "シングルベッドが2台（だい）置（お）かれた洋室（ようしつ）を何（なん）と言（い）いますか。",
    "Kamar gaya Barat yang memiliki 2 buah tempat tidur ukuran single disebut apa?",
    ["ツインルーム（Twin room）", "Twin room (ツインルーム)"],
    ["ダブルルーム（Double room）", "Double room (ダブルルーム)"],
    ["シングルルーム（Single room）", "Single room (シングルルーム)"],
    ["和室（わしつ）", "Washitsu (和室)"],
    "Twin room memiliki 2 tempat tidur terpisah, sedangkan Double room memiliki 1 tempat tidur besar untuk 2 orang."
  ],
  [
    "hq012", "hp1", "Pembayaran & Kuitansi",
    "お客（きゃく）さまから「会社（かいしゃ）の経費（けいひ）で落（お）とすので領収書（りょうしゅうしょ）をください」と頼（たの）まれたとき、必（かなら）ず確認（かくにん）すべきことはどれですか。",
    "Jika tamu meminta kuitansi (領収書) untuk klaim kantor, hal apa yang wajib ditanyakan saat menerbitkannya?",
    ["宛名（あてな）（会社名（かいしゃめい）など）と但（ただ）し書（が）き（ご宿泊代（しゅくはくだい）として等（など））", "Nama penerima di kuitansi (宛名) dan keterangan peruntukan (但し書き)"],
    ["お客（きゃく）さまの年収（ねんしゅう）", "Penghasilan tahunan tamu"],
    ["金額（きんがく）を実際（じっさい）より高（たか）く書（か）くこと", "Menulis nominal lebih tinggi dari pembayaran asli"],
    ["宛名（あてな）は必（かなら）ず空欄（くうらん）にする", "Selalu mengosongkan nama penerima"],
    "Konfirmasi 宛名 (nama perusahaan/pribadi) dan 但し書き (mis. ご宿泊代として), serta dilarang menulis nominal palsu atau menerbitkan dobel tanpa prosedur."
  ],
  [
    "hq013", "hp1", "Penitipan Barang",
    "チェックイン前（まえ）のお客（きゃく）さまからスーツケースを預（あず）かるとき、取（と）り違（ちが）いを防（ふせ）ぐための基本手順（きほんてじゅん）はどれですか。",
    "Prosedur dasar menitipkan koper tamu sebelum check-in agar tidak tertukar atau hilang adalah...",
    ["個数（こすう）と傷（きず）の有無（うむ）を確認（かくにん）し、荷物札（にもつふだ）（バゲージタグ）の半券（はんけん）をお客（きゃく）さまに渡（わた）す", "Periksa jumlah & kondisi koper, pasang tag nomor, dan serahkan potongan nomor (バゲージタグ) ke tamu"],
    ["ロビーの入口（いりぐち）に札（ふだ）なしでそのまま置（お）く", "Meletakkan begitu saja di pintu lobi tanpa tag"],
    ["預（あず）かり証（しょう）を渡（わた）さず口頭（こうとう）だけで覚（おぼ）える", "Hanya menghafal secara lisan tanpa tanda terima"],
    ["中身（なかみ）を勝手（かって）に開（あ）けて確認（かくにん）する", "Membuka isi koper tanpa izin"],
    "Selalu cek jumlah & kerusakan luar, catat nama/waktu, pasang luggage tag, dan serahkan claim tag kepada tamu."
  ],
  [
    "hq014", "hp1", "Barang Berharga",
    "お客（きゃく）さまから高額（こうがく）な現金（げんきん）や宝石（ほうせき）などの貴重品（きちょうひん）を預（あず）けたいと相談（そうだん）されたときの正（ただ）しい案内（あんない）はどれですか。",
    "Jika tamu ingin menitipkan uang tunai dalam jumlah besar atau perhiasan berharga (貴重品), panduan yang tepat adalah...",
    ["客室（きゃくしつ）のセーフティボックスまたはフロントの貴重品（きちょうひん）金庫（きんこ）の利用（りよう）を案内（あんない）する", "Arahkan penggunaan brankas kamar (セーフティボックス) atau brankas penitipan resmi di front office"],
    ["自分の制服（せいふく）のポケットで預（あず）かる", "Menyimpannya di saku seragam pribadi staf"],
    ["スーツケースと一緒（いっしょ）にクロークの床（ゆか）に置（お）く", "Meletakkannya di lantai ruang koper"],
    ["そのままテーブルの上（うえ）に置（お）いてよいと言（い）う", "Menyarankan ditaruh saja di atas meja kamar"],
    "Barang berharga wajib disimpan di brankas kamar atau safe deposit box front office dengan pencatatan resmi."
  ],
  [
    "hq015", "hp1", "Telepon Internal & Eksternal",
    "外部（がいぶ）から宿泊客（しゅくはくきゃく）あてに電話（でんわ）がかかってきたとき、プライバシー保護（ほご）の観点（かんてん）から正（ただ）しい対応（たいおう）はどれですか。",
    "Jika ada penelepon dari luar mencari tamu yang menginap, tindakan paling aman demi privasi tamu adalah...",
    ["在室（ざいしつ）の有無（うむ）をすぐ答（こた）えず、相手（あいて）の名前（なまえ）と用件（ようけん）を確認（かくにん）してからお客（きゃく）さまへ取（と）り次（つ）ぐか確認（かくにん）する", "Jangan langsung mengonfirmasi keberadaan tamu; tanyakan nama & keperluan penelepon lalu konfirmasi ke tamu terlebih dahulu"],
    ["すぐ部屋番号（へやばんごう）と滞在中（たいざいちゅう）であることを教（おし）える", "Langsung memberi tahu nomor kamar dan bahwa tamu ada di dalam"],
    ["電話（でんわ）を無言（むごん）で切（き）る", "Langsung menutup telepon tanpa bicara"],
    ["個人情報（こじんじょうほう）である住所（じゅうしょ）も一緒（いっしょ）に教（おし）える", "Sekalian memberi tahu alamat rumah tamu"],
    "Hotel tidak boleh membocorkan status menginap atau nomor kamar tamu kepada pihak ketiga tanpa persetujuan tamu."
  ],
  [
    "hq016", "hp1", "Check-out",
    "チェックアウトの際（さい）にフロントスタッフが確認（かくにん）すべき重要項目（じゅうようこうもく）はどれですか。",
    "Hal penting apa yang wajib diperiksa staf front office saat tamu melakukan check-out?",
    ["追加料金（ついかりょうきん）（ミニバー・レストラン等（など））の有無（うむ）、精算（せいさん）、ルームキーの返却（へんきゃく）、忘れ物（わすれもの）の確認（かくにん）", "Ada/tidaknya biaya tambahan (minibar/restoran), pelunasan, pengembalian kunci kamar, dan cek barang tertinggal"],
    ["お客（きゃく）さまの次（つぎ）の旅行先（りょこうさき）のホテル名（めい）", "Nama hotel tujuan perjalanan tamu berikutnya"],
    ["ルームキーはお土産（みやげ）として持（も）ち帰（かえ）ってもらう", "Membiarkan tamu membawa pulang kunci kamar sebagai suvenir"],
    ["精算（せいさん）はせず挨拶（あいさつ）だけで見送（みおく）る", "Melepas tamu tanpa mengecek tagihan"],
    "Saat check-out, pastikan seluruh biaya tambahan lunas, kunci dikembalikan, dan ingatkan tamu soal barang bawaan."
  ],
  [
    "hq017", "hp1", "Pajak Penginapan & Onsen",
    "温泉地（おんせんち）の旅館（りょかん）やホテルで、温泉（おんせん）を利用（りよう）する宿泊客（しゅくはくきゃく）に課（か）される地方税（ちほうぜい）を何（なん）と言（い）いますか。",
    "Pajak daerah khusus yang dikenakan kepada tamu penginapan di area pemandian air panas (onsen) Jepang disebut apa?",
    ["入湯税（にゅうとうぜい）", "Nyuutouzei / Pajak Pemandian Onsen (入湯税)"],
    ["自動車税（じどうしゃぜい）", "Pajak kendaraan"],
    ["関税（かんぜい）", "Bea cukai"],
    ["贈与税（ぞうよぜい）", "Pajak hibah"],
    "入湯税 (biasanya sekitar ¥150/orang/malam) adalah pajak daerah di area onsen Jepang yang sering dibayar terpisah saat check-in/out."
  ],
  [
    "hq018", "hp1", "Early Check-in / Late Check-out",
    "所定（しょてい）のチェックアウト時間（じかん）を過（す）ぎて客室（きゃくしつ）の利用（りよう）を延長（えんちょう）することを何（なん）と言（い）いますか。",
    "Memperpanjang penggunaan kamar melewati jam check-out standar disebut apa?",
    ["レイトチェックアウト（Late check-out）", "Late check-out (レイトチェックアウト)"],
    ["アーリーチェックイン（Early check-in）", "Early check-in (アーリーチェックイン)"],
    ["エクスプレスチェックアウト", "Express check-out"],
    ["ノーショー", "No-show"],
    "Late check-out berarti memperpanjang waktu keluar kamar (biasanya ada biaya tambahan tergantung ketersediaan kamar)."
  ],
  [
    "hq019", "hp1", "Layanan Kurir",
    "お客（きゃく）さまがスーツケースやお土産（みやげ）を自宅（じたく）や空港（くうこう）へ送（おく）りたいとき、フロントで案内（あんない）するサービスはどれですか。",
    "Layanan apa di front office yang ditawarkan jika tamu ingin mengirim koper atau oleh-oleh ke rumah atau bandara?",
    ["宅配便（たくはいびん）（宅急便・たっきゅうびん）の取次（とりつぎ）", "Layanan pengiriman paket/kurir (宅配便)"],
    ["クリーニングのみ", "Hanya laundry"],
    ["モーニングコール", "Wake-up call"],
    ["ルームサービス", "Room service"],
    "Hotel di Jepang umumnya menyediakan layanan 宅配便 (kurir koper) dengan pilihan bayar di muka (元払い) atau bayar tujuan (着払い)."
  ],
  [
    "hq020", "hp1", "Wake-up Call",
    "お客（きゃく）さまから指定（してい）の時刻（じこく）に部屋（へや）の電話（でんわ）を鳴（な）らしてほしいと頼（たの）まれるサービスを何（なん）と言（い）いますか。",
    "Layanan menelepon kamar tamu pada jam tertentu di pagi hari sesuai permintaan disebut apa?",
    ["モーニングコール（ウェイクアップコール）", "Morning call / Wake-up call (モーニングコール)"],
    ["ターンダウンサービス", "Turndown service"],
    ["ベルサービス", "Bell service"],
    ["コンシェルジュ", "Concierge"],
    "モーニングコール adalah layanan bangun pagi melalui telepon internal kamar sesuai jam permintaan tamu."
  ],
  [
    "hq021", "hp1", "Kartu Kunci Hilang",
    "お客（きゃく）さまから「ルームキーを部屋（へや）の中（なか）に忘（わす）れて鍵（かぎ）がかかってしまった（インロック）」と言（い）われたとき、開錠前（かいじょうまえ）に必（かなら）ず行（おこな）うことはどれですか。",
    "Jika tamu melaporkan kunci tertinggal di dalam kamar (インロック), apa yang WAJIB dilakukan staf sebelum membukakan pintu?",
    ["本人確認（ほんにんかくにん）（氏名（しめい）・生年月日（せいねんがっぴ）・身分証（みぶんしょう）など）を行（おこな）う", "Melakukan verifikasi identitas tamu terlebih dahulu (nama, data reservasi, atau kartu identitas)"],
    ["確認（かくにん）せずすぐマスターキーで開（あ）ける", "Langsung membuka dengan master key tanpa verifikasi"],
    ["他（ほか）の客室（きゃくしつ）へ勝手（かって）に案内（あんない）する", "Memindahkan ke kamar lain secara sepihak"],
    ["翌朝（よくあさ）まで待（ま）たせる", "Meminta tamu menunggu sampai besok pagi"],
    "Demi keamanan mencegah orang asing masuk kamar tamu, verifikasi identitas (本人確認) wajib dilakukan sebelum membuka pintu dengan master key."
  ],
  [
    "hq022", "hp1", "Penukaran Uang",
    "ホテルで外貨両替（がいか）（例（れい）：ドルから日本円（にほんえん））を行（おこな）う際（さい）に大切（たいせつ）なことはどれですか。",
    "Hal penting apa yang harus diperhatikan saat memproses penukaran mata uang asing (両替) di front office?",
    ["当日（とうじつ）のレート・手数料（てすうりょう）を事前（じぜん）に案内（あんない）し、金額（きんがく）を双方（そうほう）で数（かぞ）えて確認（かくにん）する", "Infokan kurs & biaya hari itu terlebih dahulu, lalu hitung dan konfirmasi nominal bersama tamu"],
    ["レートを伝（つた）えず適当（てきとう）に換算（かんさん）する", "Menukar dengan perkiraan tanpa memberi tahu kurs"],
    ["金額（きんがく）を確認（かくにん）せず封筒（ふうとう）に入（い）れる", "Memasukkan ke amplop tanpa dihitung di depan tamu"],
    ["破（やぶ）れた偽札（にせさつ）でもそのまま受（う）け取（と）る", "Menerima uang rusak/palsu tanpa pemeriksaan"],
    "Transparansi kurs harian dan penghitungan bersama di depan tamu mencegah sengketa keuangan."
  ],
  [
    "hq023", "hp1", "Pajak Konsumsi & Pembayaran",
    "事前決済（じぜんけっさい）（オンライン決済（けっさい））済（ず）みの予約（よやく）でチェックインしたお客（きゃく）さまへの正（ただ）しい対応（たいおう）はどれですか。",
    "Bagaimana sikap yang benar saat menerima tamu yang sudah membayar penuh secara online (事前決済)?",
    ["宿泊代（しゅくはくだい）は精算済（せいさんず）みであることを確認（かくにん）・伝達（でんたつ）し、二重請求（にじゅうせいきゅう）を防（ふせ）ぐ", "Konfirmasi bahwa tarif kamar sudah lunas agar tidak terjadi penagihan ganda (二重請求)"],
    ["念（ねん）のためフロントでもう一度（いちど）同（おな）じ金額（きんがく）を請求（せいきゅう）する", "Menagih ulang nominal yang sama untuk jaga-jaga"],
    ["予約（よやく）をキャンセル扱（あつか）いにする", "Menganggap reservasi batal"],
    ["領収書（りょうしゅうしょ）をフロントで二重発行（にじゅうはっこう）する", "Menerbitkan kuitansi ganda di front office untuk pembayaran OTA"],
    "Selalu cek status pembayaran di sistem PMS untuk mencegah tagihan ganda; untuk pembayaran via OTA, kuitansi biasanya diterbitkan oleh OTA."
  ],
  [
    "hq024", "hp1", "Concierge",
    "ホテルで周辺（しゅうへん）の観光案内（かんこうあんない）、レストラン予約（よやく）、チケット手配（てはい）などを専門（せんもん）に担当（たんとう）するスタッフを何（なん）と言（い）いますか。",
    "Staf hotel yang bertugas khusus membantu informasi wisata sekitar, reservasi restoran, dan pemesanan tiket untuk tamu disebut apa?",
    ["コンシェルジュ（Concierge）", "Concierge (コンシェルジュ)"],
    ["ハウスキーパー", "Housekeeper"],
    ["ソムリエ", "Sommelier"],
    ["スチュワード", "Steward"],
    "Concierge adalah spesialis informasi dan permintaan personal tamu di lobi hotel."
  ],
  [
    "hq025", "hp1", "Shift Operasional",
    "夜勤（やきん）（ナイトシフト）のフロント業務（ぎょうむ）で行（おこな）う、当日（とうじつ）の売上（うりあげ）集計（しゅうけい）と日付更新（ひづけこうしん）作業（さぎょう）を何（なん）と言（い）いますか。",
    "Tugas staf front office shift malam untuk merekap penjualan harian dan memperbarui tanggal sistem hotel disebut apa?",
    ["ナイトオーディット（Night Audit）", "Night Audit (ナイトオーディット)"],
    ["ベルボーイ", "Bellboy"],
    ["ターンダウン", "Turndown"],
    ["チェックイン", "Check-in"],
    "Night Audit adalah proses audit akuntansi harian dan pergantian tanggal sistem PMS yang dilakukan shift malam."
  ],

  // =========================================================================
  // PAKET 2 (hp2): Pelayanan & Hospitality, Keigo & Komplain (25 soal)
  // =========================================================================
  [
    "hq026", "hp2", "Keigo Hotel",
    "お客（きゃく）さまに名前（なまえ）を尋（たず）ねるときの最（もっと）も丁寧（ていねい）な表現（ひょうげん）はどれですか。",
    "Ungkapan bahasa sopan (敬語) yang paling tepat untuk menanyakan nama tamu di resepsionis hotel adalah...",
    ["お名前（なまえ）を伺（うかが）ってもよろしいでしょうか", "Onamae o ukagatte mo yoroshii deshou ka (Bolehkah saya menanyakan nama Anda?)"],
    ["あんたの名前（なまえ）は何（なん）ですか", "Anta no namae wa nan desu ka"],
    ["名前（なまえ）を言（い）ってください", "Namae o itte kudasai"],
    ["お名前（なまえ）を申（もう）してください", "Onamae o moushite kudasai (salah pakai kenjougo untuk tamu)"],
    "伺う (ukagau) adalah bentuk merendah (謙譲語) yang sopan dari 'menanyakan'; jangan gunakan 申す untuk lawan bicara/tamu."
  ],
  [
    "hq027", "hp2", "Keigo Hotel",
    "お客（きゃく）さまに「座（すわ）ってください」と丁寧（ていねい）に案内（あんない）するときの表現（ひょうげん）はどれですか。",
    "Ungkapan hormat (敬語) yang tepat untuk mempersilakan tamu duduk di lobi hotel adalah...",
    ["どうぞお掛（か）けくださいませ", "Douzo okake kudasaimase (Silakan duduk)"],
    ["そこへ座（すわ）れ", "Soko e suware"],
    ["座（すわ）ってもいいよ", "Suwatte mo ii yo"],
    ["お座（すわ）りいたします", "Osuwari itashimasu (salah pakai untuk diri sendiri)"],
    "お掛けください(ませ) adalah ungkapan sopan standar perhotelan untuk mempersilakan tamu duduk."
  ],
  [
    "hq028", "hp2", "Keigo Hotel",
    "お客（きゃく）さまを客室（きゃくしつ）へ案内（あんない）するとき、「こちらへどうぞ」と同（おな）じ意味（いみ）の丁寧（ていねい）な言葉（ことば）はどれですか。",
    "Ungkapan sopan saat mengarahkan tamu berjalan menuju kamar adalah...",
    ["お部屋（へや）へご案内（あんない）いたします。こちらへどうぞ", "Oheya e go-annai itashimasu. Kochira e douzo"],
    ["ついて来（き）てください", "Tsuite kite kudasai"],
    ["あっちの部屋（へや）に行（い）って", "Atchi no heya ni itte"],
    ["自分（じぶん）で探（さが）してください", "Jibun de sagashite kudasai"],
    "ご案内いたします + こちらへどうぞ disertai gestur telapak tangan terbuka adalah standar pelayanan hotel Jepang."
  ],
  [
    "hq029", "hp2", "Etika Lift",
    "お客（きゃく）さまと一緒（いっしょ）にエレベーターに乗（の）るときの正（ただ）しいマナーはどれですか。",
    "Etika yang benar saat mengantar tamu naik lift bersama di hotel adalah...",
    ["先（さき）に乗（の）って「開（ひら）く」ボタンを押（お）しながらお客（きゃく）さまを案内（あんない）し、降（お）りるときはお客（きゃく）さまを先（さき）に案内（あんない）する", "Masuk duluan sambil menahan tombol 'Buka' untuk tamu, lalu saat keluar persilakan tamu keluar lebih dulu"],
    ["お客（きゃく）さまより先（さき）に降（お）りて走（はし）っていく", "Keluar duluan lalu berlari meninggalkan tamu"],
    ["操作盤（そうさばん）の操作（そうさ）をお客（きゃく）さまに任（まか）せる", "Menyuruh tamu memencet tombol lift sendiri"],
    ["エレベーターの中（なか）でずっと背中（せなか）を向（む）けてスマホを見（み）る", "Bermain ponsel sambil membelakangi tamu"],
    "Staf menjaga pintu lift agar aman, menekan tombol lantai, dan mempersilakan tamu keluar terlebih dahulu saat tiba."
  ],
  [
    "hq030", "hp2", "Etika Gestur",
    "お客（きゃく）さまに方向（ほうこう）や場所（ばしょ）を案内（あんない）するときの手（て）の動（うご）かし方で正（ただ）しいのはどれですか。",
    "Gestur tangan yang sopan saat menunjukkan arah atau lokasi kepada tamu hotel adalah...",
    ["指先（ゆびさき）をそろえて手（て）のひらを上向（うわむ）きにして示す", "Merapatkan kelima jari dengan telapak tangan terbuka menghadap ke atas"],
    ["人差（ひとさ）し指（ゆび）1本（ぽん）で指（ゆび）さす", "Menunjuk dengan satu jari telunjuk"],
    ["あごで方向（ほうこう）を示（しめ）す", "Menunjuk arah dengan dagu"],
    ["ポケットに手（て）を入（い）れたまま話（はな）す", "Berbicara sambil memasukkan tangan ke saku"],
    "Menunjuk dengan satu jari dianggap tidak sopan di Jepang; gunakan seluruh telapak tangan rapat menghadap ke atas."
  ],
  [
    "hq031", "hp2", "Tiga Sudut Ojigi",
    "ホテルの廊下（ろうか）でお客（きゃく）さまとすれ違（ちが）うときの挨拶（あいさつ）に適（てき）したお辞儀（じぎ）はどれですか。",
    "Jenis ojigi (membungkuk) yang tepat saat berpapasan dengan tamu di koridor hotel adalah...",
    ["会釈（えしゃく）（約（やく）15度（ど））", "Eshaku (~15°)"],
    ["最敬礼（さいけいれい）（約（やく）45度（ど））", "Saikeirei (~45°)"],
    ["90度（ど）の深（ふか）い礼（れい）", "Membungkuk 90°"],
    ["目（め）をそらして無言（むごん）で通（とお）り過（す）ぎる", "Membuang muka dan lewat tanpa menyapa"],
    "Saat berpapasan di koridor, berdiri sedikit menepi, tersenyum, ucapkan salam (こんにちは/いらっしゃいませ), dan lakukan 会釈 (15°)."
  ],
  [
    "hq032", "hp2", "Penanganan Komplain",
    "お客（きゃく）さまから「隣（となり）の部屋（へや）がうるさくて眠（ねむ）れない」と苦情（くじょう）があったとき、最初（さいしょ）の適切（てきせつ）な対応（たいおう）はどれですか。",
    "Jika tamu mengeluh 'Kamar sebelah berisik sehingga tidak bisa tidur', langkah pertama yang paling tepat adalah...",
    ["ご迷惑（めいわく）をおかけしていることにお詫（わ）びし、状況（じょうきょう）を確認（かくにん）して隣室（りんしつ）への配慮依頼（はいりょいらい）や部屋変更（へやへんこう）を検討（けんとう）する", "Minta maaf atas ketidaknyamanan, cek situasi, lalu ingatkan kamar sebelah dengan sopan atau tawarkan pindah kamar"],
    ["「ホテルなので仕方（しかた）ないです」と断（ことわ）る", "Menolak dengan alasan wajar di hotel"],
    ["隣（となり）の部屋（へや）のお客（きゃく）さまの名前（なまえ）を教（おし）える", "Memberi tahu nama tamu kamar sebelah"],
    ["翌朝（よくあさ）まで放置（ほうち）する", "Membiarkan hingga esok pagi"],
    "Tangani keluhan kebisingan dengan cepat: minta maaf, verifikasi di koridor, hubungi kamar sebelah dengan sopan, atau tawarkan ganti kamar jika memungkinkan."
  ],
  [
    "hq033", "hp2", "Penanganan Komplain",
    "クレーム対応（たいおう）の際（さい）、スタッフが使（つか）ってはいけない「NG対応（たいおう）」はどれですか。",
    "Sikap manakah yang termasuk 'NG' (dilarang keras) saat menangani keluhan tamu hotel?",
    ["「私（わたし）の担当（たんとう）ではないので分（わ）かりません」と責任（せきにん）を逃（のが）れる", "Menghindar dengan berkata 'Bukan tugas saya, jadi saya tidak tahu'"],
    ["クッション言葉（ことば）を使（つか）って丁寧（ていねい）に説明（せつめい）する", "Menggunakan kata pengantar sopan (cushion words)"],
    ["お客（きゃく）さまの話をメモを取りながら傾聴（けいちょう）する", "Mendengarkan sambil mencatat poin keluhan"],
    ["責任者（せきにんしゃ）へ速（すみ）やかに報連相（ほうれんそう）する", "Segera melapor kepada atasan/manajer"],
    "Bagi tamu, setiap staf mewakili hotel; jangan pernah melempar tanggung jawab ('bukan bagian saya')."
  ],
  [
    "hq034", "hp2", "Cushion Words",
    "お客（きゃく）さまにお断（ことわ）りやお願いをする前（まえ）に添（そ）える、印象（いんしょう）をやわらかくする言葉を何（なん）と言（い）いますか。",
    "Ungkapan pengantar seperti 「恐れ入りますが」 atau 「申し訳ございませんが」 sebelum menolak/meminta sesuatu ke tamu disebut apa?",
    ["クッション言葉（ことば）", "Cushion words (クッション言葉)"],
    ["流行語（りゅうこうご）", "Bahasa gaul"],
    ["略語（りゃくご）", "Singkatan"],
    ["専門用語（せんもんようご）", "Istilah teknis"],
    "クッション言葉 memperhalus penyampaian saat menolak permintaan atau meminta tamu menunggu/melakukan sesuatu."
  ],
  [
    "hq035", "hp2", "Tamu Berkebutuhan Khusus",
    "視覚障害（しかくしょうがい）のあるお客（きゃく）さまを案内（あんない）するときの適切（てきせつ）な介助方法（かいじょほうほう）はどれですか。",
    "Cara pendampingan yang benar saat memandu tamu dengan disabilitas penglihatan (tunanetra) di hotel adalah...",
    ["まず声（こえ）をかけてお手伝（てつだ）いが必要（ひつよう）か確認（かくにん）し、自分（じぶん）のひじや肩（かた）につかまってもらって半歩前（はんぽまえ）を歩（ある）く", "Tanyakan dulu apakah butuh bantuan, persilakan memegang siku/bahu staf, dan berjalan setengah langkah di depan sambil menjelaskan arah"],
    ["無言（むごん）で後ろから背中（せなか）を押（お）す", "Mendorong punggung dari belakang tanpa bicara"],
    ["白杖（はくじょう）を勝手（かって）につかんで引（ひ）っ張（ぱ）る", "Menarik tongkat putih tamu secara paksa"],
    ["「あそこ」「そこ」と指示語（しじご）だけで説明（せつめい）する", "Hanya menunjuk dengan kata 'di sana' / 'di situ'"],
    "Selalu minta izin dulu, hindari menarik tongkat putih, dan jelaskan posisi secara konkret (seperti arah jam atau jarak langkah)."
  ],
  [
    "hq036", "hp2", "Tamu Kursi Roda",
    "車（くるま）いすをご利用（りよう）のお客（きゃく）さまと話（はな）すときの姿勢（しせい）として望（のぞ）ましいのはどれですか。",
    "Posisi tubuh yang sopan saat berbicara dengan tamu pengguna kursi roda adalah...",
    ["腰（こし）を落（お）として、お客（きゃく）さまと同（おな）じ目線（めせん）の高さで話（はな）す", "Merendahkan posisi tubuh agar sejajar dengan pandangan mata tamu"],
    ["真上（まうえ）から見下（みお）ろしながら話（はな）す", "Berbicara sambil menunduk memandang dari atas"],
    ["車（くるま）いすの後ろに回（まわ）って顔（かお）を見（み）せずに話（はな）す", "Berbicara dari belakang kursi roda tanpa bertatap muka"],
    ["勝手（かって）にブレーキを解除（かいじょ）して動（うご）かす", "Melepas rem dan mendorong tanpa izin"],
    "Menyamakan tinggi pandangan mata (目線を合わせる) membuat komunikasi terasa setara, hangat, dan menghormati tamu."
  ],
  [
    "hq037", "hp2", "Tamu Asing & Budaya",
    "外国人（がいこくじん）のお客（きゃく）さまに言葉（ことば）がうまく通（つう）じないときの望（のぞ）ましい対応（たいおう）はどれですか。",
    "Sikap yang tepat ketika mengalami kendala bahasa dengan tamu mancanegara adalah...",
    ["笑顔（えがお）で落（お）ち着（つ）いて、やさしい言葉（ことば）・翻訳（ほんやく）ツール・写真（しゃしん）や館内図（かんないず）を使（つか）って案内（あんない）する", "Tetap tenang dan tersenyum, gunakan bahasa sederhana, alat terjemahan, gambar, atau denah gedung"],
    ["分（わ）からないので逃（に）げる", "Menghindar dan meninggalkan tamu"],
    ["早口（はやくち）の日本語（にほんご）を大声（おおごえ）で繰（く）り返（かえ）す", "Mengulang bahasa Jepang cepat dengan suara keras"],
    ["相手（あいて）の英語（えいご）を笑（わら）う", "Menertawakan aksen tamu"],
    "Sikap ramah, komunikasi visual (denah/gambar), dan alat bantu terjemahan mencerminkan semangat おもてなし."
  ],
  [
    "hq038", "hp2", "Kamar Anak & Keluarga",
    "乳幼児（にゅうようじ）連（づ）れのお客（きゃく）さまへの配慮（はいりょ）として喜（よろこ）ばれるサービスはどれですか。",
    "Bentuk perhatian pelayanan yang sangat dihargai oleh tamu yang membawa bayi/balita adalah...",
    ["ベビーベッド・おむつ用（よう）ごみ箱（ばこ）・調乳用（ちょうにゅうよう）ポットなどの貸出備品（かしだしびひん）を案内（あんない）する", "Menawarkan perlengkapan pinjaman seperti ranjang bayi, tempat sampah popok, atau ketel air hangat untuk susu"],
    ["子どもは館内（かんない）立入禁止（たちいりきんし）と言（い）う", "Melarang anak berada di area lobi"],
    ["エレベーターから一番遠（とお）い階段（かいだん）の部屋（へや）にする", "Memberi kamar paling jauh tanpa lift"],
    ["熱（あつ）いポットを床（ゆか）の手（て）が届（とど）く場所（ばしょ）に置（お）く", "Menaruh teko panas di lantai yang mudah dijangkau balita"],
    "Proaktif menawarkan fasilitas keluarga sambil memperhatikan keselamatan anak meningkatkan kepuasan tamu."
  ],
  [
    "hq039", "hp2", "Tamu Sakit / Darurat Medis",
    "宿泊中（しゅくはくちゅう）のお客（きゃく）さまが急（きゅう）に体調（たいちょう）を崩（くず）したとき、ホテルスタッフが行（おこな）うべき対応（たいおう）はどれですか。",
    "Jika tamu tiba-tiba jatuh sakit saat menginap, apa tindakan yang tepat oleh staf hotel?",
    ["すぐ責任者（せきにんしゃ）に報告（ほうこく）し、症状（しょうじょう）に応（おう）じて近隣（きんりん）病院（びょういん）の案内（あんない）や救急車（きゅうきゅうしゃ）（119番（ばん））の手配（てはい）を行（おこな）う", "Segera lapor manajer, bantu arahkan ke klinik/RS terdekat atau panggil ambulans (119) jika darurat"],
    ["スタッフ個人の判断（はんだん）で市販薬（しはんやく）を飲（の）ませる", "Memberikan obat pribadi staf secara sembarangan (melanggar aturan medis/farmasi)"],
    ["チェックアウトするまで様子（ようす）を見（み）る", "Membiarkan hingga waktu check-out"],
    ["廊下（ろうか）で休（やす）んでもらう", "Menyuruh tamu istirahat di koridor"],
    "Di Jepang staf hotel tidak boleh memberikan obat sembarangan (薬機法); segera lapor manajer dan bantu akses medis / 119."
  ],
  [
    "hq040", "hp2", "Nomor Darurat Jepang",
    "日本（にほん）で火事（かじ）や救急車（きゅうきゅうしゃ）を呼（よ）ぶときの緊急通報番号（きんきゅうつうほうばんごう）はどれですか。",
    "Berapakah nomor telepon darurat pemadam kebakaran dan ambulans di Jepang?",
    ["119番（ばん）", "119 (Kebakaran & Ambulans)"],
    ["110番（ばん）", "110 (Polisi)"],
    ["118番（ばん）", "118 (Penjaga Pantai)"],
    ["911番（ばん）", "911 (Amerika Serikat)"],
    "Di Jepang: 119 untuk kebakaran & ambulans, sedangkan 110 untuk polisi."
  ],
  [
    "hq041", "hp2", "Etika Telepon",
    "ホテルの代表電話（だいひょうでんわ）が鳴（な）ったら、原則（げんそく）として何コール以内（いない）に出（で）るのがマナーですか。",
    "Menurut etika pelayanan hotel Jepang, idealnya telepon masuk diangkat dalam berapa kali dering?",
    ["3コール以内（いない）（超（こ）えたら「大変（たいへん）お待（ま）たせいたしました」と添（そ）える）", "Maksimal 3 kali dering (jika lebih, awali dengan 'Maaf membuat Anda menunggu')"],
    ["10コール以上（いじょう）鳴（な）らしてから出（で）る", "Setelah berdering lebih dari 10 kali"],
    ["留守番電話（るすばんでんわ）に任（まか）せる", "Dibiarkan masuk kotak suara"],
    ["「もしもし」と出（で）る", "Menjawab dengan 'Moshi-moshi'"],
    "Standar telepon bisnis Jepang: angkat dalam 3 dering, ucapkan nama hotel & staf (bukan もしもし)."
  ],
  [
    "hq042", "hp2", "Penampilan Kerja",
    "ホテルのフロント・接客スタッフの身（み）だしなみとして正（ただ）しいものはどれですか。",
    "Standar penampilan (身だしなみ) yang benar bagi staf resepsionis & pelayanan hotel adalah...",
    ["清潔（せいけつ）な制服（せいふく）・磨（みが）かれた靴（くつ）・短（みじか）く整（ととの）えた爪（つめ）・控（ひか）えめな髪型（かみがた）と化粧（けしょう）", "Seragam bersih rapi, sepatu tersemir, kuku pendek bersih, rambut & riasan sopan tidak berlebihan"],
    ["強（つよ）い香（かお）りの香水（こうすい）と派手（はで）なアクセサリー", "Parfum menyengat dan perhiasan mencolok"],
    ["靴（くつ）のかかとを踏（ふ）んで歩（ある）く", "Menginjak bagian tumit sepatu saat berjalan"],
    ["名札（なふだ）をポケットにしまっておく", "Menyembunyikan papan nama di saku"],
    "身だしなみ bukan untuk gaya pribadi (おしゃれ), melainkan demi rasa aman, bersih, dan nyaman bagi tamu."
  ],
  [
    "hq043", "hp2", "Layanan Ryokan (Omotenashi)",
    "日本（にほん）の旅館（りょかん）で、お客（きゃく）さまの到着後（とうちゃくご）にお茶（ちゃ）とお菓子（かし）でおもてなしする際（さい）の主（おも）な目的（もくてき）はどれですか。",
    "Apakah tujuan utama menyajikan teh dan kudapan selamat datang (ウェルカム茶・お菓子) di ryokan Jepang?",
    ["旅（たび）の疲（つか）れを癒（いや）し、くつろいでいただくため", "Menghilangkan lelah perjalanan dan membuat tamu merasa rileks serta disambut hangat"],
    ["夕食（ゆうしょく）を食（た）べられなくするため", "Agar tamu kekenyangan sebelum makan malam"],
    ["追加料金（ついかりょうきん）を必（かなら）ず請求（せいきゅう）するため", "Untuk memaksa biaya tambahan"],
    ["館内案内（かんないあんない）を省略（しょうりゃく）するため", "Untuk meniadakan penjelasan fasilitas"],
    "Teh hangat dan kue manis ringan membantu memulihkan energi setelah perjalanan dan menenangkan tamu sebelum berendam onsen."
  ],
  [
    "hq044", "hp2", "Penyambutan & Pelepasan",
    "ホテルでお客（きゃく）さまを見送（みおく）るとき、最（もっと）も丁寧（ていねい）な言葉（ことば）と行動（こうどう）はどれですか。",
    "Ucapan dan sikap pelepasan (お見送り) yang paling sopan saat tamu meninggalkan hotel adalah...",
    ["「ありがとうございました。またのお越（こ）しをお待（ま）ち申（もう）し上（あ）げております」と笑顔（えがお）で敬礼（けいれい）（30度（ど））する", "Tersenyum dan membungkuk keirei (30°) sambil mengucapkan terima kasih dan menantikan kedatangan kembali"],
    ["会計（かいけい）が終（お）わったらすぐパソコンだけ見（み）る", "Langsung menunduk menatap komputer begitu pembayaran selesai"],
    ["「バイバイ、気（き）をつけてね」と言（い）う", "Mengucapkan 'Bye-bye, hati-hati ya'"],
    ["背中（せなか）を向（む）けて挨拶（あいさつ）する", "Menyapa sambil membelakangi tamu"],
    "Kesan terakhir (お見送り) sangat menentukan ulasan tamu dan keinginan mereka kembali menginap."
  ],
  [
    "hq045", "hp2", "Etika Menyerahkan Benda",
    "お客（きゃく）さまにルームキーや領収書（りょうしゅうしょ）、クレジットカードなどを渡（わた）すときの基本マナーはどれですか。",
    "Etika dasar saat menyerahkan kunci kamar, kuitansi, atau kartu kredit kepada tamu adalah...",
    ["両手（りょうて）で、相手（あいて）が読（よ）みやすい・受（う）け取（と）りやすい向（む）きにして渡（わた）す", "Menggunakan kedua tangan dengan posisi menghadap ke arah tamu agar mudah dibaca/diterima"],
    ["片手（かたて）で素早（すばや）く差（さ）し出（だ）す", "Menyodorkan cepat dengan satu tangan"],
    ["カードの裏面（うらめん）を上（うえ）にして机（つくえ）に滑（すべ）らせる", "Menggeser kartu di atas meja"],
    ["目（め）を見（み）ずに渡（わた）す", "Menyerahkan tanpa melihat tamu"],
    "Menyerahkan barang dengan dua tangan sambil menatap ramah adalah standar dasar 接客 di Jepang."
  ],
  [
    "hq046", "hp2", "Pengantaran Koper",
    "ベルスタッフが客室（きゃくしつ）へお客（きゃく）さまを案内（あんない）し終（お）えたあと、室内（しつない）で簡単（かんたん）に説明（せつめい）すると親切（しんせつ）な内容はどれですか。",
    "Setelah mengantar tamu masuk kamar, informasi singkat apa yang sangat membantu dijelaskan oleh bell staff?",
    ["エアコン・照明（しょうめい）の操作（そうさ）、非常口（ひじょうぐち）の位置（いち）、Wi-Fiや館内施設（かんないしせつ）の利用時間（りようじかん）", "Cara pakai AC/lampu, lokasi pintu darurat, Wi-Fi, dan jam operasional fasilitas hotel"],
    ["他（ほか）の部屋（へや）の宿泊客（しゅくはくきゃく）の個人情報（こじんじょうほう）", "Informasi tamu kamar lain"],
    ["ホテルの赤字（あかじ）や経営（けいえい）の愚痴（ぐち）", "Keluhan internal manajemen hotel"],
    ["説明（せつめい）は一切（いっさい）せず無言（むごん）で帰（かえ）る", "Langsung pergi tanpa sepatah kata"],
    "Menjelaskan kontrol dasar kamar, lokasi pintu darurat (非常口), dan jam sarapan/onsen mengurangi kebingungan tamu."
  ],
  [
    "hq047", "hp2", "Pelayanan VIP",
    "VIP（特別賓客・とくべつひんきゃく）のお客（きゃく）さまをお迎（むか）えするとき、事前準備（じぜんじゅんび）として重要（じゅうよう）なことはどれですか。",
    "Hal penting apa yang perlu dipersiapkan sebelum menyambut tamu VIP di hotel?",
    ["アレルギー・好（この）み・到着予定時刻（とうちゃくよていじこく）・担当責任者（たんとうせきにんしゃ）を関係部署（かんけいぶしょ）で事前共有（じぜんきょうゆう）し、客室（きゃくしつ）を最終点検（さいしゅうてんけん）する", "Membagikan profil preferensi/alergi/jam tiba ke seluruh departemen terkait dan memeriksa kamar secara menyeluruh"],
    ["当日（とうじつ）到着（とうちゃく）してから部屋（へや）を掃除（そうじ）し始（はじ）める", "Baru mulai membersihkan kamar setelah tamu tiba"],
    ["VIPの宿泊情報（しゅくはくじょうほう）をSNSに投稿（とうこう）する", "Mengunggah info kedatangan VIP ke media sosial"],
    ["通常（つうじょう）より雑（ざつ）に対応する", "Melayani lebih santai dari biasanya"],
    "Koordinasi lintas departemen (Front, Housekeeping, F&B) dan kerahasiaan ketat (守秘義務) sangat wajib untuk tamu VIP."
  ],
  [
    "hq048", "hp2", "Komunikasi Tim",
    "フロントと客室清掃（きゃくしつせいそう）（ハウスキーピング）の間（あいだ）で常（つね）に情報共有（じょうほうきょうゆう）すべき重要（じゅうよう）な連絡（れんらく）はどれですか。",
    "Informasi penting apa yang harus selalu disinkronkan antara Front Office dan Housekeeping?",
    ["チェックアウト完了（かんりょう）、アーリーチェックイン希望（きぼう）、清掃完了（せいそうかんりょう）（VC）、忘れ物（わすれもの）、設備故障（せつびこしょう）", "Status check-out, permintaan early check-in, kamar selesai bersih (VC), barang tertinggal, dan kerusakan alat"],
    ["スタッフの休（やす）みの日（ひ）の旅行予定（りょこうよてい）", "Rencana liburan pribadi staf"],
    ["天気予報（てんきよほう）だけ", "Hanya ramalan cuaca"],
    ["連絡（れんらく）は1週間に1回（かい）でよい", "Cukup berkoordinasi seminggu sekali"],
    "Sinergi cepat antara Front dan Housekeeping mempercepat kesiapan kamar untuk check-in tamu berikutnya."
  ],
  [
    "hq049", "hp2", "Etika Penggunaan Bahasa",
    "「すみません」や「わかりました」をホテルの接客（せっきゃく）にふさわしい敬語（けいご）に言い換（か）えた組（く）み合（あ）わせはどれですか。",
    "Padanan bahasa sopan (敬語) perhotelan yang tepat untuk 「すみません」 dan 「わかりました」 adalah...",
    ["「恐（おそ）れ入（い）ります／申（もう）し訳（わけ）ございません」と「かしこまりました」", "Osoreirimasu / Moushiwake gozaimasen dan Kashikomarimashita"],
    ["「ごめん」と「了解（りょうかい）」", "Gomen dan Ryoukai"],
    ["「わるいね」と「オッケー」", "Warui ne dan OK"],
    ["「すいません」と「承知（しょうち）した」", "Suimasen dan Shouchi shita"],
    "Gunakan 恐れ入ります/申し訳ございません dan かしこまりました (atau 承知いたしました) dalam situasi pelayanan hotel."
  ],
  [
    "hq050", "hp2", "Kepuasan Pelanggan",
    "ホテルにおける「おもてなし」の本質（ほんしつ）として最（もっと）も適切（てきせつ）な考（かんが）え方はどれですか。",
    "Manakah penjelasan yang paling tepat mengenai inti semangat 'Omotenashi' (おもてなし) dalam perhotelan Jepang?",
    ["お客（きゃく）さまの立場（たちば）に立（た）ち、言（い）われる前（まえ）に気（き）づいて心（こころ）から快適（かいてき）な滞在（たいざい）を支（ささ）えること", "Menempatkan diri di posisi tamu, peka terhadap kebutuhan bahkan sebelum diminta, dan melayani dengan tulus"],
    ["マニュアル通（どお）りに機械的（きかいてき）に動（うご）くことだけ", "Hanya bergerak kaku seperti robot mengikuti manual"],
    ["見返（みかえ）りやチップを要求（ようきゅう）すること", "Mengharapkan tip atau imbalan tambahan"],
    ["高級（こうきゅう）な建物（たてもの）さえあれば接客（せっきゃく）は不要（ふよう）", "Asal gedung mewah, pelayanan tidak penting"],
    "Omotenashi adalah kepekaan (気配り) dan ketulusan untuk membuat setiap tamu merasa aman dan dihargai."
  ],

  // =========================================================================
  // PAKET 3 (hp3): Housekeeping, Washitsu & Onsen (25 soal)
  // =========================================================================
  [
    "hq051", "hp3", "Etika Masuk Kamar",
    "客室清掃（きゃくしつせいそう）のために客室（きゃくしつ）へ入（はい）る前（まえ）の正（ただ）しい手順（てじゅん）はどれですか。",
    "Prosedur yang benar sebelum staf housekeeping memasuki kamar tamu untuk membersihkan adalah...",
    ["ノックを3回（かい）ほどして「失礼（しつれい）いたします、ハウスキーピングでございます」と声（こえ）をかけ、応答（おうとう）がないことを確認（かくにん）してから入室（にゅうしつ）する", "Ketuk pintu 3 kali sambil mengucapkan salam identitas housekeeping, tunggu respons, baru masuk dengan hati-hati"],
    ["ノックせずいきなりマスターキーで開（あ）ける", "Langsung membuka pintu dengan master key tanpa mengetuk"],
    ["ドアに「起（お）こさないでください（DND）」札（ふだ）があっても強引（ごういん）に入（はい）る", "Tetap masuk paksa meski ada tanda Do Not Disturb (DND)"],
    ["大声（おおごえ）で歌（うた）いながら入（はい）る", "Masuk sambil bernyanyi keras"],
    "Selalu hormati tanda DND (Do Not Disturb), ketuk perlahan 3 kali, sebutkan identitas, dan buka pintu perlahan."
  ],
  [
    "hq052", "hp3", "Kartu DND",
    "客室（きゃくしつ）のドアノブに「DND（Do Not Disturb／起（お）こさないでください）」の表示（ひょうじ）が掛（か）かっているときの正（ただ）しい対応（たいおう）はどれですか。",
    "Apa yang harus dilakukan jika terdapat tanda 'DND (Do Not Disturb)' di gagang pintu kamar tamu?",
    ["ノックや入室（にゅうしつ）をせず、フロントや責任者（せきにんしゃ）へ報告（ほうこく）してルールに従（したが）う", "Jangan mengetuk atau masuk kamar; catat dan laporkan ke front office/supervisor sesuai SOP"],
    ["札（ふだ）を外（はず）してすぐ掃除（そうじ）を始（はじ）める", "Melepas tanda tersebut dan langsung membersihkan"],
    ["ドアを強（つよ）く叩（たた）いて起（お）こす", "Menggedor pintu untuk membangunkan tamu"],
    ["無視（むし）してタオルだけ投（な）げ込（こ）む", "Mengabaikan tanda dan membuka pintu untuk menaruh handuk"],
    "Tanda DND harus dihormati demi privasi tamu; laporkan ke atasan (jika DND berlangsung berhari-hari baru dilakukan pengecekan keselamatan sesuai SOP hotel)."
  ],
  [
    "hq053", "hp3", "Urutan Pembersihan Kamar",
    "客室清掃（きゃくしつせいそう）を効率的（こうりつてき）かつ衛生的（えいせいてき）に進（すす）める基本（きほん）の順番（じゅんばん）はどれですか。",
    "Prinsip urutan pembersihan kamar hotel yang paling higienis dan efisien adalah...",
    ["換気（かんき）→ごみ・使用済（しようず）みリネン回収（かいしゅう）→上（うえ）から下（した）・奥（おく）から入口（いりぐち）へ向（む）かって清掃（せいそう）→最終点検（さいしゅうてんけん）", "Buka ventilasi → ambil sampah & linen kotor → bersihkan dari atas ke bawah & dalam ke pintu keluar → inspeksi akhir"],
    ["床（ゆか）に掃除機（そうじき）をかけてからベッドのほこりを払（はら）う", "Menyedot debu lantai dulu baru menepuk debu tempat tidur"],
    ["便器（べんき）を拭（ふ）いたタオルでそのままグラスを拭（ふ）く", "Mengelap gelas memakai lap bekas toilet"],
    ["窓（まど）を閉（し）め切（き）ったまま換気（かんき）せずに作業（さぎょう）する", "Bekerja tanpa ventilasi sama sekali"],
    "Membersihkan dari atas ke bawah mencegah debu jatuh ke permukaan yang sudah bersih, dan selalu pisahkan kain lap toilet dari area minum/meja."
  ],
  [
    "hq054", "hp3", "Barang Tertinggal",
    "チェックアウト後（ご）の客室（きゃくしつ）で、お客（きゃく）さまの忘れ物（わすれもの）（腕時計（うでどけい）など）を見（み）つけたときの正（ただ）しい対応（たいおう）はどれですか。",
    "Jika menemukan barang tertinggal (忘れ物) seperti jam tangan di kamar setelah tamu check-out, tindakan yang benar adalah...",
    ["発見日時（はっけんにちじ）・部屋番号（へやばんごう）・発見場所（はっけんばしょ）・品名（ひんめい）を記録（きろく）し、速（すみ）やかに責任者（せきにんしゃ）／フロントへ届（とど）ける", "Catat waktu, nomor kamar, lokasi penemuan, & deskripsi barang, lalu segera serahkan ke supervisor/front office"],
    ["1時間（じかん）待（ま）って連絡（れんらく）がなければごみ箱（ばこ）へ捨（す）てる", "Membuangnya ke tempat sampah jika 1 jam tidak ada kabar"],
    ["見（み）つけたスタッフがもらってよい", "Boleh diambil oleh staf yang menemukan"],
    ["清掃カートの上（うえ）に置（お）いたまま忘（わす）れる", "Membiarkannya di troli tanpa dicatat"],
    "Setiap barang tertinggal wajib dicatat di Lost & Found log dan diserahkan ke front/atasan untuk penyimpanan aman sesuai hukum (遺失物法)."
  ],
  [
    "hq055", "hp3", "Bed Making",
    "ホテルのベッドメイキングで大切（たいせつ）な仕上（しあ）がりポイントとして正（ただ）しいものはどれですか。",
    "Hal terpenting dalam hasil akhir bed making di kamar hotel adalah...",
    ["シーツにしわやたるみがなく、髪の毛（かみのけ）や汚れ（よごれ）・破（やぶ）れがないことを確認（かくにん）する", "Seprai terpasang kencang tanpa kerutan, bebas rambut, noda, maupun sobekan"],
    ["前（まえ）のお客（きゃく）さまが使（つか）ったシーツがきれいそうなら交換（こうかん）しない", "Tidak mengganti seprai bekas tamu sebelumnya jika terlihat bersih"],
    ["枕（まくら）カバーを裏返（うらがえ）して再利用（さいりよう）する", "Membalik sarung bantal bekas untuk dipakai ulang"],
    ["シーツの端（はし）を床（ゆか）に引（ひ）きずりながら作業（さぎょう）する", "Membiarkan ujung seprai bersih menyapu lantai"],
    "Kamar check-out wajib diganti seluruh linennya dengan yang bersih, bebas rambut (毛髪チェック), dan rapi tanpa kerutan."
  ],
  [
    "hq056", "hp3", "Kamar Menginap Lanjutan (連泊)",
    "連泊（れんぱく）（複数泊（ふくすうはく））のお客（きゃく）さまの客室（きゃくしつ）を清掃（せいそう）するとき、私物（しぶつ）の扱（あつか）いで正（ただ）しいのはどれですか。",
    "Saat membersihkan kamar tamu yang menginap beberapa malam (連泊), bagaimana cara memperlakukan barang pribadi tamu?",
    ["お客（きゃく）さまの私物（しぶつ）にはむやみに触（ふ）れず、やむを得（え）ず動（うご）かした場合（ばあい）も元（もと）の位置（いち）へ戻（もど）す", "Jangan sembarangan menyentuh/memindahkan barang pribadi; jika terpaksa geser untuk mengelap, kembalikan ke posisi semula"],
    ["散（ち）らかっている書類（しょるい）を勝手（かって）に捨（す）てる", "Membuang kertas-kertas di meja karena dikira sampah"],
    ["机（つくえ）の上（うえ）の財布（さいふ）を開（あ）けて中身（なかみ）を数（かぞ）える", "Membuka dompet tamu di atas meja"],
    ["ごみ箱（ばこ）の外（そと）にある袋（ふくろ）もすべてごみとして処分（しょぶん）する", "Membuang semua kantong di luar tempat sampah"],
    "Hanya buang benda yang jelas berada di dalam tempat sampah (ごみ箱の中); barang di luar tempat sampah tidak boleh dibuang tanpa izin."
  ],
  [
    "hq057", "hp3", "Kamar Gaya Jepang (和室)",
    "旅館（りょかん）の和室（わしつ）で、畳（たたみ）を拭（ふ）いたり掃除機（そうじき）をかけたりするときの正（ただ）しい方向（ほうこう）はどれですか。",
    "Bagaimanakah arah yang benar saat menyapu, menyedot debu, atau mengelap lantai tatami (畳) di kamar Washitsu?",
    ["畳（たたみ）の目（め）に沿（そ）って丁寧（ていねい）にかける", "Mengikuti arah serat/anyaman tatami (畳の目に沿って)"],
    ["畳（たたみ）の目（め）に逆（さか）らって強（つよ）くこする", "Menggosok keras berlawanan arah serat tatami"],
    ["大量（たいりょう）の水（みず）をバケツでまいて洗（あら）う", "Menyiram air seember penuh ke atas tatami"],
    ["土足（どそく）（外靴（そとぐつ））のまま畳（たたみ）に上（あ）がる", "Menginjak tatami dengan sepatu luar"],
    "Mengikuti arah serat tatami menjaga keawetan anyaman igusa dan mengangkat debu dari celah serat tanpa merusaknya."
  ],
  [
    "hq058", "hp3", "Pakaian Yukata",
    "旅館（りょかん）で宿泊客（しゅくはくきゃく）に浴衣（ゆかた）の着方（きかた）を案内（あんない）するとき、正（ただ）しい合わせ方（あわせかた）はどれですか。",
    "Saat menjelaskan cara memakai Yukata (浴衣) di ryokan kepada tamu asing, bagaimana lipatan kerah yang benar?",
    ["右前（みぎまえ）（自分（じぶん）から見（み）て左側（ひだりがわ）の襟（えり）を上（うえ）に重（かさ）ねる）", "Migimae (sisi kiri di atas sisi kanan — membentuk huruf 'y')"],
    ["左前（ひだりまえ）（右側（みぎがわ）の襟（えり）を上（うえ）に重（かさ）ねる）", "Hidarimae (sisi kanan di atas sisi kiri — khusus jenazah!)"],
    ["どちらを重（かさ）ねてもまったく問題（もんだい）ない", "Mana saja boleh"],
    ["帯（おび）を首（くび）に巻（ま）く", "Mengikat obi di leher"],
    "Di Jepang, melapisi sisi kanan di atas kiri (左前) hanya digunakan untuk jenazah; untuk orang hidup selalu sisi kiri di atas (右前)."
  ],
  [
    "hq059", "hp3", "Etika Onsen / Daiyokujou",
    "大浴場（だいよくじょう）（温泉（おんせん））を利用（りよう）するお客（きゃく）さまへ案内（あんない）する日本（にほん）の基本マナーとして正（ただ）しいものはどれですか。",
    "Manakah aturan etiket pemandian umum/onsen (大浴場) Jepang yang wajib dijelaskan kepada tamu?",
    ["湯船（ゆぶね）に入（はい）る前（まえ）にかけ湯（ゆ）や体（からだ）を洗（あら）い、タオルは湯船（ゆぶね）につけない", "Bilas/cuci badan sebelum masuk kolam, dan jangan mencelupkan handuk ke dalam air kolam"],
    ["水着（みずぎ）を着（き）たまま湯船（ゆぶね）に入（はい）る", "Masuk ke kolam onsen sambil memakai baju renang"],
    ["湯船（ゆぶね）の中（なか）でせっけんを使（つか）って体（からだ）を洗（あら）う", "Sabunan di dalam kolam berendam"],
    ["濡（ぬ）れた体のまま脱衣所（だついじょ）へ戻（もど）る", "Kembali ke ruang ganti dalam keadaan badan basah kuyup"],
    "Tamu wajib membilas badan (かけ湯), tidak merendam handuk di kolam, mengikat rambut panjang, dan mengeringkan badan sebelum masuk ruang ganti."
  ],
  [
    "hq060", "hp3", "Higiene Air Onsen",
    "大浴場（だいよくじょう）や循環式（じゅんかんしき）浴槽（よくそう）の衛生管理（えいせいかんり）で、特（とく）に予防（よぼう）が重要（じゅうよう）な細菌感染症（さいきんかんせんしょう）はどれですか。",
    "Infeksi bakteri apa yang menjadi fokus utama pencegahan dalam pengelolaan sanitasi air pemandian umum/onsen sirkulasi?",
    ["レジオネラ属菌（ぞくきん）によるレジオネラ症（しょう）", "Bakteri Legionella (レジオネラ属菌)"],
    ["アニサキス", "Anisakis"],
    ["虫歯菌（むしばきん）", "Bakteri gigi berlubang"],
    ["乳酸菌（にゅうさんきん）", "Bakteri asam laktat"],
    "Bakteri Legionella berkembang biak di biofilm pipa air hangat; kolam sirkulasi wajib dibersihkan rutin dan dijaga kadar klorin bebasnya."
  ],
  [
    "hq061", "hp3", "Peralatan Kamar",
    "チェックアウト清掃（せいそう）の最終点検（さいしゅうてんけん）（インスペクション）で確認（かくにん）すべきこととして不適切（ふてきせつ）なのはどれですか。",
    "Manakah kegiatan yang TIDAK termasuk standar inspeksi akhir (インスペクション) kamar sebelum dijual kembali?",
    ["テレビやエアコンの動作確認（どうさかくにん）を省略（しょうりゃく）する", "Melewatkan pengecekan fungsi TV, AC, dan lampu kamar"],
    ["アメニティ（歯（は）ブラシ・タオル等（など））の数量（すうりょう）と補充（ほじゅう）を確認（かくにん）する", "Memeriksa kelengkapan dan jumlah amenitas (sikat gigi, handuk, dll.)"],
    ["悪臭（あくしゅう）（たばこ臭（しゅう）等（など））や髪の毛（かみのけ）の残（のこ）りがないか確認（かくにん）する", "Memeriksa tidak ada bau tak sedap maupun sisa rambut"],
    ["忘れ物（わすれもの）がないか引き出し（ひきだし）や冷蔵庫内（れいぞうこない）を確認（かくにん）する", "Mengecek laci dan kulkas dari barang tertinggal"],
    "Inspeksi akhir memastikan seluruh perangkat elektronik berfungsi, amenitas lengkap, kamar wangi bersih, dan tidak ada barang tertinggal."
  ],
  [
    "hq062", "hp3", "Kamar Bebas Rokok",
    "禁煙室（きんえんしつ）でたばこのにおいが残（のこ）っていた場合（ばあい）の適切（てきせつ）な対応（たいおう）はどれですか。",
    "Apa yang harus dilakukan jika kamar bebas rokok (禁煙室) tercium bau asap rokok setelah tamu check-out?",
    ["すぐ責任者（せきにんしゃ）へ報告（ほうこく）し、オゾン脱臭（だっしゅう）や十分（じゅうぶん）な換気（かんき）・消臭処理（しょうしゅうしょり）を行（おこな）う", "Segera lapor supervisor dan lakukan ventilasi/deodorisasi (seperti mesin ozon) sebelum kamar dijual kembali"],
    ["そのまま次（つぎ）の禁煙希望（きんえんきぼう）のお客（きゃく）さまへ販売（はんばい）する", "Langsung menjualnya begitu saja ke tamu non-perokok berikutnya"],
    ["強（つよ）い香水（こうすい）を大量（たいりょう）にまいてごまかす", "Menyemprotkan parfum menyengat berlebihan"],
    ["窓（まど）を閉（し）めたまま放置（ほうち）する", "Membiarkannya dengan jendela tertutup"],
    "Bau rokok di kamar bebas rokok adalah salah satu penyebab komplain paling sering; wajib dilaporkan dan dinetralkan tuntas."
  ],
  [
    "hq063", "hp3", "Turndown Service",
    "高級ホテルなどで夕方（ゆうがた）に行（おこな）う、就寝（しゅうしん）しやすいようにベッドカバーを外（はず）し照明（しょうめい）やカーテンを整（ととの）えるサービスを何（なん）と言（い）いますか。",
    "Layanan sore/malam di hotel berbintang untuk menyiapkan kamar tidur (membuka bed cover, menutup tirai, mengatur lampu) disebut apa?",
    ["ターンダウンサービス（Turndown service）", "Turndown service (ターンダウンサービス)"],
    ["モーニングコール", "Morning call"],
    ["チェックインサービス", "Check-in service"],
    ["シャトルサービス", "Shuttle service"],
    "Turndown service menyiapkan suasana nyaman menjelang tidur termasuk mengganti handuk basah dan menutup tirai."
  ],
  [
    "hq064", "hp3", "Keselamatan Bahan Kimia",
    "浴室（よくしつ）やトイレの清掃（せいそう）で、塩素系（えんそけい）洗剤（せんざい）と酸性（さんせい）洗剤（せんざい）を同時（どうじ）に使（つか）ってはいけない理由（りゆう）はどれですか。",
    "Mengapa pembersih klorin (塩素系) dan pembersih asam (酸性) DILARANG dicampur saat membersihkan kamar mandi hotel?",
    ["有毒（ゆうどく）な塩素（えんそ）ガスが発生（はっせい）し、重大（じゅうだい）な事故（じこ）につながるため", "Menghasilkan gas klorin beracun yang sangat berbahaya bagi nyawa"],
    ["汚れ（よごれ）がよく落（お）ちすぎるから", "Karena terlalu bersih"],
    ["色（いろ）が青（あお）くなるだけだから", "Hanya berubah warna jadi biru"],
    ["香り（かおり）が良（よ）くなるから", "Karena baunya harum"],
    "Aturan keselamatan bahan kimia (まぜるな危険): jangan pernah mencampur bahan klorin dan asam, serta pastikan ventilasi menyala."
  ],
  [
    "hq065", "hp3", "Keamanan Troli & Kunci",
    "清掃中（せいそうちゅう）に清掃カートやマスターキーを管理（かんり）する上（うえ）での安全ルールはどれですか。",
    "Aturan keamanan dalam mengelola troli pembersih dan master key saat membersihkan kamar adalah...",
    ["マスターキーは肌身離（はだみはな）さず管理（かんり）し、カートは廊下（ろうか）の通行（つうこう）を妨（さまた）げない位置（いち）に置（お）く", "Master key selalu melekat di staf (tidak ditinggal di troli), dan troli diparkir rapi tanpa menghalangi jalan tamu/jalur darurat"],
    ["マスターキーを廊下（ろうか）のカートの上（うえ）に置（お）きっぱなしにする", "Meninggalkan master key di atas troli di koridor"],
    ["カートで非常口（ひじょうぐち）をふさぐ", "Memarkir troli menutupi pintu darurat"],
    ["客室（きゃくしつ）のドアを完全（かんぜん）に閉（し）めて中（なか）から施錠（せじょう）して清掃（せいそう）する", "Mengunci diri dari dalam saat membersihkan"],
    "Master key yang hilang membahayakan keamanan seluruh hotel; selalu bawa di badan dan jaga koridor tetap lapang."
  ],
  [
    "hq066", "hp3", "Pengisian Amenitas",
    "客室（きゃくしつ）のアメニティや備品（びひん）を補充（ほじゅう）するときに注意（ちゅうい）すべきことはどれですか。",
    "Hal apa yang perlu diperhatikan saat mengisi ulang (補充) amenitas kamar hotel?",
    ["予約人数（よやくにんずう）に過不足（かぶそく）がないか、賞味期限（しょうみきげん）（お茶（ちゃ）・コーヒー等（など））が切（き）れていないか確認（かくにん）する", "Pastikan jumlah sesuai jumlah tamu dan cek tanggal kedaluwarsa minuman (teh/kopi/air mineral)"],
    ["人数（にんずう）に関係（かんけい）なく1人分（ひとりぶん）だけ置（お）く", "Selalu menaruh untuk 1 orang saja meski kamar untuk 2 orang"],
    ["封（ふう）の開（あ）いた歯（は）ブラシをそのまま残（のこ）す", "Membiarkan sikat gigi yang kemasannya sudah terbuka"],
    ["賞味期限（しょうみきげん）は確認（かくにん）しなくてよい", "Tidak perlu mengecek tanggal kedaluwarsa kopi/teh"],
    "Ketepatan jumlah amenitas sesuai jumlah tamu dan kesegaran minuman gratis adalah standar dasar kualitas kamar."
  ],
  [
    "hq067", "hp3", "Pintu Darurat & Denah",
    "客室（きゃくしつ）のドア内側（うちがわ）に必（かなら）ず掲示（けいじ）されている重要（じゅうよう）な案内図（あんないず）は何（なん）ですか。",
    "Peta penting apa yang selalu terpasang di bagian dalam pintu setiap kamar hotel?",
    ["避難経路図（ひなんけいろず）（非常口（ひじょうぐち）の位置（いち））", "Peta jalur evakuasi darurat (避難経路図)"],
    ["周辺（しゅうへん）のショッピング広告（こうこく）のみ", "Hanya iklan belanja"],
    ["従業員（じゅうぎょういん）のシフト表（ひょう）", "Jadwal shift karyawan"],
    ["ホテルの財務諸表（ざいむしょひょう）", "Laporan keuangan hotel"],
    "Peta jalur evakuasi wajib terpasang jelas dan tidak boleh tertutup barang atau rusak."
  ],
  [
    "hq068", "hp3", "Kamar Bebas Hambatan",
    "段差（だんさ）をなくし、手（て）すりや広（ひろ）い出入口（でいりぐち）を備（そな）えた、高齢者（こうれいしゃ）や車（くるま）いす利用者（りようしゃ）にも使（つか）いやすい客室（きゃくしつ）を何（なん）と言（い）いますか。",
    "Kamar hotel tanpa undakan, berpintu lebar, dan dilengkapi pegangan tangan (handrail) untuk lansia/kursi roda disebut apa?",
    ["ユニバーサルルーム（バリアフリールーム）", "Universal room / Barrier-free room"],
    ["カプセルルーム", "Capsule room"],
    ["コネクティングルーム", "Connecting room"],
    ["ペントハウス", "Penthouse"],
    "Universal room / Barrier-free room dirancang aksesibel untuk semua tamu termasuk lansia dan pengguna kursi roda."
  ],
  [
    "hq069", "hp3", "Connecting Room",
    "隣（とな）り合（あ）う2つの客室（きゃくしつ）が室内（しつない）の専用（せんよう）ドアで直接（ちょくせつ）行き来（いきき）できる部屋（へや）を何（なん）と言（い）いますか。",
    "Dua kamar bersebelahan yang dihubungkan oleh pintu dalam ruangan (cocok untuk keluarga besar) disebut apa?",
    ["コネクティングルーム（Connecting room）", "Connecting room (コネクティングルーム)"],
    ["シングルルーム", "Single room"],
    ["ドミトリー", "Dormitory"],
    ["デイユースルーム", "Day-use room"],
    "Connecting room memungkinkan keluarga/rombongan berpindah antar dua kamar tanpa harus keluar ke koridor."
  ],
  [
    "hq070", "hp3", "Kerusakan Fasilitas",
    "客室清掃中（きゃくしつせいそうちゅう）にエアコンの故障（こしょう）や水漏（みずも）れを見（み）つけたときの正（ただ）しい対応（たいおう）はどれですか。",
    "Apa yang harus dilakukan jika staf housekeeping menemukan AC rusak atau kebocoran air saat membersihkan kamar?",
    ["すぐ責任者（せきにんしゃ）・フロント・施設管理（しせつかんり）へ報告（ほうこく）し、必要（ひつよう）に応（おう）じて販売停止（はんばいていし）（OOO）にする", "Segera laporkan ke supervisor, front office, & teknisi (engineering) agar segera diperbaiki atau ditandai OOO"],
    ["見（み）なかったことにして清掃完了（せいそうかんりょう）にする", "Pura-pura tidak melihat dan menandai kamar siap jual"],
    ["次（つぎ）のお客（きゃく）さまからクレームが来（き）てから考（かんが）える", "Menunggu sampai tamu berikutnya komplain"],
    ["専門知識（せんもんちしき）がないまま電気配線（でんきはいせん）を分解（ぶんかい）する", "Membongkar kabel listrik sendiri tanpa keahlian"],
    "Laporan cepat (報連相) mencegah tamu mendapatkan kamar rusak dan menghindari bahaya korsleting/kerusakan lebih parah."
  ],
  [
    "hq071", "hp3", "Pengelolaan Linen",
    "使用済（しようず）みのタオルやシーツに血液（けつえき）やおう吐物（とぶつ）が付（つ）いているときの衛生的（えいせいてき）な扱（あつか）いはどれですか。",
    "Bagaimana penanganan higienis linen/handuk bekas yang terkena darah atau muntahan tamu?",
    ["使い捨（つか）て手袋（てぶくろ）・マスクを着（つ）けて他（ほか）の清潔（せいけつ）リネンと分（わ）け、専用袋（せんようぶくろ）に入（い）れて消毒（しょうどく）・処理（しょり）する", "Pakai sarung tangan & masker, pisahkan dari linen lain ke kantong khusus, lalu sanitasi sesuai prosedur infeksi"],
    ["素手（すで）でつかんで清潔（せいけつ）なシーツの上（うえ）に置（お）く", "Memegang dengan tangan kosong dan menaruh di atas seprai bersih"],
    ["そのまま普通（ふつう）のタオルと混（ま）ぜて運（はこ）ぶ", "Mencampurnya begitu saja dengan handuk biasa"],
    ["水（みず）で軽（かる）く拭（ふ）いて乾（かわ）かして再利用（さいりよう）する", "Mengelap dengan air lalu dipakai lagi"],
    "Muntahan/darah berisiko menularkan Norovirus atau patogen darah; gunakan APD (sarung tangan/masker) dan natrium hipoklorit sesuai SOP."
  ],
  [
    "hq072", "hp3", "Hemat Energi & Lingkungan",
    "連泊客（れんぱくきゃく）の希望（きぼう）に応（おう）じてシーツやタオル交換（こうかん）を省（はぶ）く環境配慮（かんきょうはいりょ）の取組（とりく）みを何（なん）と言（い）いますか。",
    "Program ramah lingkungan hotel yang menawarkan opsi tidak mengganti seprai/handuk setiap hari bagi tamu menginap beberapa malam disebut apa?",
    ["エコ清掃（せいそう）（グリーンカード・環境配慮（かんきょうはいりょ）プログラム）", "Eco cleaning / Green program (エコ清掃)"],
    ["オーバーブッキング", "Overbooking"],
    ["ノーショー", "No-show"],
    ["ナイトオーディット", "Night Audit"],
    "Banyak hotel di Jepang menerapkan エコ清掃 untuk menghemat air, deterjen, dan energi atas persetujuan tamu."
  ],
  [
    "hq073", "hp3", "Futon di Ryokan",
    "和室（わしつ）の旅館（りょかん）で、お客（きゃく）さまが夕食会場（ゆうしょくかいじょう）へ行（い）っている間（あいだ）に布団（ふとん）を敷（し）くとき、注意（ちゅうい）すべきことはどれですか。",
    "Saat menyiapkan kasur futon (布団敷き) di kamar Washitsu sementara tamu sedang makan malam, hal apa yang wajib diperhatikan?",
    ["お客（きゃく）さまの荷物（にもつ）や貴重品（きちょうひん）に注意（ちゅうい）し、入室（にゅうしつ）の事前案内（じぜんあんない）を行（おこな）った上（うえ）で手早（てばや）く清潔（せいけつ）に敷（し）く", "Pastikan tamu sudah diinfokan sebelumnya saat check-in, hati-hati terhadap barang tamu, dan siapkan futon dengan rapi & bersih"],
    ["事前（じぜん）の案内（あんない）なしで勝手（かって）に荷物（にもつ）を廊下（ろうか）へ出（だ）す", "Mengeluarkan koper tamu ke koridor tanpa izin"],
    ["布団（ふとん）を汚（よご）れた靴下（くつした）で踏（ふ）みながら敷（し）く", "Menginjak-injak futon dengan kaus kaki kotor"],
    ["部屋（へや）の照明（しょうめい）をすべて消（け）して真っ暗（まっくら）にして出（で）る", "Mematikan semua lampu hingga gelap gulita"],
    "Informasikan jam 布団敷き sejak check-in agar tamu merasa privasinya dihormati."
  ],
  [
    "hq074", "hp3", "Kebersihan Area Umum",
    "ロビーや廊下（ろうか）、エレベーターなどの共用部（きょうようぶ）を定期的（ていきてき）に巡回清掃（じゅんかいせいそう）する目的（もくてき）はどれですか。",
    "Apakah tujuan patroli kebersihan rutin di area umum hotel (lobi, koridor, toilet umum, lift)?",
    ["ホテルの第一印象（だいいちいんしょう）を清潔（せいけつ）に保（たも）ち、転倒事故（てんとうじこ）や不審物（ふしんぶつ）を早期発見（そうきはっけん）するため", "Menjaga kesan pertama tetap bersih serta mendeteksi dini bahaya terpeleset atau benda mencurigakan"],
    ["お客（きゃく）さまの会話（かいわ）を盗（ぬす）み聞（ぎ）きするため", "Menguping pembicaraan tamu"],
    ["ロビーのいすを撤去（てっきょ）するため", "Menyingkirkan kursi lobi"],
    ["1ヶ月（かげつ）に1回（かい）だけ掃除（そうじ）するため", "Agar cukup dibersihkan sebulan sekali"],
    "Area publik adalah wajah hotel; kebersihan dan keamanan lobi/toilet umum sangat memengaruhi penilaian tamu."
  ],
  [
    "hq075", "hp3", "Pencegahan Hama Kamar",
    "近年（きんねん）ホテルの客室管理（きゃくしつかんり）で特（とく）に早期発見（そうきはっけん）が重要視（じゅうようし）されている、ベッドの隙間（すきま）に潜（ひそ）む害虫（がいちゅう）はどれですか。",
    "Hama kasur yang bersembunyi di celah matras/rangka tempat tidur dan menjadi fokus deteksi dini housekeeping hotel modern adalah...",
    ["トコジラミ（南京虫・なんきんむし／ベッドバグ）", "Kutu busuk / Bedbug (トコジラミ)"],
    ["ミツバチ", "Lebah madu"],
    ["カブトムシ", "Kumbang tanduk"],
    ["トンボ", "Capung"],
    "トコジラミ (bedbug) sering terbawa koper wisatawan; staf housekeeping perlu memeriksa tanda bintik hitam di jahitan matras dan segera melapor jika ditemukan."
  ],
];

export const HOTEL_BANK_1: HotelQuestion[] = buildHotelQuestions(RAW_HOTEL_1, 0);
