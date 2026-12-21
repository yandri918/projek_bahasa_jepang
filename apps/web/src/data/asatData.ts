export type AsatTrackId =
  | "crop-tg1"
  | "crop-tg2"
  | "livestock-tg1"
  | "livestock-tg2";

export interface AsatChapter {
  id: string;
  titleJa: string;
  titleId: string;
  points: {
    termJa: string;
    reading: string;
    detailId: string;
  }[];
  examTip: string;
}

export interface AsatTerm {
  ja: string;
  reading: string;
  id: string;
  category: string;
}

export interface AsatQuestion {
  id: string;
  category: "学科 (Teori)" | "安全衛生 (K3)" | "管理・指導 (Manajemen TG-2)" | "聞き取り (Audio)";
  promptJa: string;
  promptReading?: string;
  promptId?: string;
  audioText?: string;
  options: string[];
  correctIndex: number;
  explanationId: string;
}

export interface AsatTrack {
  id: AsatTrackId;
  badge: string;
  titleId: string;
  titleJa: string;
  level: "TG-1" | "TG-2";
  domain: "Pertanian" | "Peternakan";
  durationMin: number;
  questionCountDesc: string;
  examLanguage: string;
  officialUrl: string;
  summaryId: string;
  chapters: AsatChapter[];
  terms: AsatTerm[];
  questions: AsatQuestion[];
}

export const ASAT_TRACKS: AsatTrack[] = [
  /* ==========================================================================
     1. PERTANIAN TG-1 (1号 耕種農業全般)
     ========================================================================== */
  {
    id: "crop-tg1",
    badge: "Pertanian TG-1",
    titleId: "Pertanian Tanaman (TG-1)",
    titleJa: "1号 農業技能測定試験（耕種農業全般）",
    level: "TG-1",
    domain: "Pertanian",
    durationMin: 60,
    questionCountDesc: "±70 soal CBT (Teori, Praktik Gambar & Audio)",
    examLanguage: "Bahasa Indonesia / Jepang (CBT Prometric)",
    officialUrl: "https://asat-nca.jp/",
    summaryId:
      "Dasar budidaya tanaman (padi, sayuran ladang, rumah kaca, buah & bunga), pemupukan, pengendalian hama, alat pertanian, keselamatan kerja, dan instruksi bahasa Jepang lapangan.",
    chapters: [
      {
        id: "c1-soil",
        titleJa: "第1章：土づくり・肥料の基礎",
        titleId: "Bab 1: Pengolahan Tanah & Dasar Pemupukan (N-P-K)",
        points: [
          {
            termJa: "肥料の三要素（窒素・リン酸・カリ）",
            reading: "ひりょうのさんようそ（ちっそ・りんさん・かり）",
            detailId:
              "Nitrogen (N) untuk pertumbuhan daun/batang (葉肥), Fosfor (P) untuk bunga & buah (実肥), Kalium (K) untuk akar & ketahanan penyakit (根肥).",
          },
          {
            termJa: "元肥（もとごえ）と 追肥（ついひ）",
            reading: "もとごえ と ついひ",
            detailId:
              "Motogoe = pupuk dasar sebelum tanam; Tsuihi = pupuk susulan saat tanaman sedang tumbuh.",
          },
          {
            termJa: "土壌pH（酸度）と石灰",
            reading: "どじょうペーハー と せっかい",
            detailId:
              "Tanah Jepang cenderung asam; kapur pertanian (苦土石灰 / kudo sekkai) dipakai untuk menetralkan pH tanah.",
          },
        ],
        examTip:
          "Sering keluar di CBT TG-1: fungsi masing-masing N (daun), P (bunga/buah), K (akar) serta beda 元肥 vs 追肥.",
      },
      {
        id: "c1-cultivation",
        titleJa: "第2章：栽培管理（施設園芸・露地・水稲）",
        titleId: "Bab 2: Manajemen Budidaya (Greenhouse, Ladang & Padi)",
        points: [
          {
            termJa: "マルチング（マルチ）",
            reading: "まるちんぐ",
            detailId:
              "Menutup bedengan (畝 / une) dengan plastik mulsa untuk menjaga suhu & kelembapan tanah serta menekan gulma (雑草).",
          },
          {
            termJa: "間引き（まびき）・摘心（てきしん）・わき芽かき",
            reading: "まびき・てきしん・わきめかき",
            detailId:
              "Mabiki = penjarangan bibit; Tekishin = pemangkasan pucuk; Wakimekaki = membuang tunas ketiak (mis. pada tomat).",
          },
          {
            termJa: "連作障害（れんさくしょうがい）",
            reading: "れんさくしょうがい",
            detailId:
              "Gangguan tumbuh karena menanam famili tanaman yang sama terus-menerus di lahan yang sama; dicegah dengan rotasi tanaman (輪作 / rinsaku).",
          },
        ],
        examTip:
          "Hafalkan istilah pekerjaan harian: 播種 (semai), 定植 (pindah tanam), 収穫 (panen), 選別 (sortasi), 箱詰め (packing).",
      },
      {
        id: "c1-safety",
        titleJa: "第3章：農薬の安全な使用と作業安全",
        titleId: "Bab 3: Penggunaan Pestisida Aman & K3 Pertanian",
        points: [
          {
            termJa: "農薬ラベルの確認（希釈倍数・使用回数・収穫前日数）",
            reading: "のうやくらべるのかくにん",
            detailId:
              "Wajib cek rasio pengenceran (希釈倍数), batas frekuensi pakai, dan masa tunggu sebelum panen (収穫前日数). Dilarang menyemprot melawan angin!",
          },
          {
            termJa: "熱中症対策（ねっちゅうしょうたいさく）",
            reading: "ねっちゅうしょうたいさく",
            detailId:
              "Di dalam rumah kaca (ビニールハウス) suhu sangat tinggi: wajib minum air + garam (水分・塩分補給) dan istirahat berkala.",
          },
          {
            termJa: "トラクター・刈払機の安全",
            reading: "とらくたー・かりはらいきのあんぜん",
            detailId:
              "Saat mesin macet/dibersihkan, WAJIB matikan mesin (エンジンを止める) terlebih dahulu. Gunakan kacamata pelindung saat memakai mesin babat rumput.",
          },
        ],
        examTip:
          "Aturan emas K3 ASAT: jika ada gangguan pada mesin/pisau, jawaban benar selalu 'matikan mesin dulu sebelum memeriksa/membersihkan'.",
      },
    ],
    terms: [
      { ja: "耕種農業", reading: "こうしゅのうぎょう", id: "Pertanian tanaman / budidaya", category: "Umum" },
      { ja: "ビニールハウス", reading: "びにーるはうす", id: "Rumah kaca plastik (greenhouse)", category: "Fasilitas" },
      { ja: "畝（うね）", reading: "うね", id: "Bedengan tanam", category: "Budidaya" },
      { ja: "播種（はしゅ）", reading: "はしゅ", id: "Menabur benih / semai", category: "Budidaya" },
      { ja: "定植（ていしょく）", reading: "ていしょく", id: "Pindah tanam bibit ke lahan", category: "Budidaya" },
      { ja: "追肥（ついひ）", reading: "ついひ", id: "Pupuk susulan", category: "Pupuk" },
      { ja: "雑草（ざっそう）", reading: "ざっそう", id: "Gulma / rumput liar", category: "Hama" },
      { ja: "農薬（のうやく）", reading: "のうやく", id: "Pestisida", category: "Hama" },
      { ja: "収穫（しゅうかく）", reading: "しゅうかく", id: "Panen", category: "Panen" },
      { ja: "選別・出荷", reading: "せんべつ・しゅっか", id: "Sortasi & pengiriman hasil panen", category: "Panen" },
      { ja: "刈払機", reading: "かりはらいき", id: "Mesin pemotong rumput", category: "Mesin" },
      { ja: "保護メガネ", reading: "ほごめがね", id: "Kacamata pelindung", category: "K3" },
    ],
    questions: [
      {
        id: "c1-q1",
        category: "学科 (Teori)",
        promptJa: "肥料の三要素のうち、主に葉や茎の成長を助ける「葉肥」はどれですか。",
        promptId: "Dari tiga unsur hara utama (N-P-K), manakah yang terutama membantu pertumbuhan daun dan batang?",
        options: ["窒素（N）", "リン酸（P）", "カリ（K）"],
        correctIndex: 0,
        explanationId:
          "窒素 (Nitrogen / N) disebut 葉肥 (pupuk daun) karena berperan utama dalam pertumbuhan daun dan batang. リン酸 (P) untuk bunga/buah, カリ (K) untuk akar.",
      },
      {
        id: "c1-q2",
        category: "学科 (Teori)",
        promptJa: "同じ畑で同じ科の作物を毎年続けて栽培すると発生する障害は何ですか。",
        promptId: "Gangguan apa yang terjadi jika menanam tanaman dari famili yang sama terus-menerus di lahan yang sama setiap tahun?",
        options: ["連作障害（れんさくしょうがい）", "高温障害（こうおんしょうがい）", "霜害（そうがい）"],
        correctIndex: 0,
        explanationId:
          "連作障害 (rensaku shougai) disebabkan penumpukan patogen tanah spesifik dan ketidakseimbangan hara; pencegahannya adalah 輪作 (rotasi tanaman).",
      },
      {
        id: "c1-q3",
        category: "学科 (Teori)",
        promptJa: "トマトの栽培で、主枝と葉の間から出てくる不要な芽を取り除く作業を何と言いますか。",
        promptId: "Dalam budidaya tomat, membuang tunas liar yang tumbuh di ketiak antara batang utama dan daun disebut apa?",
        options: ["わき芽かき", "耕起（こうき）", "代かき（しろかき）"],
        correctIndex: 0,
        explanationId:
          "わき芽かき (wakimekaki) membuang tunas ketiak agar nutrisi terfokus ke batang utama dan buah. 耕起 = membajak, 代かき = melumpurkan sawah.",
      },
      {
        id: "c1-q4",
        category: "学科 (Teori)",
        promptJa: "マルチング（マルチシートを張ること）の効果として正しくないものはどれですか。",
        promptId: "Manakah yang BUKAN merupakan manfaat penggunaan mulsa plastik (mulching)?",
        options: [
          "雑草の発生を抑える (Menekan gulma)",
          "地温を保ち、乾燥を防ぐ (Menjaga suhu & kelembapan tanah)",
          "農薬の希釈倍率を変える (Mengubah rasio pengenceran pestisida)",
        ],
        correctIndex: 2,
        explanationId:
          "Mulsa berfungsi menjaga suhu tanah, mencegah penguapan air, mencegah erosi pupuk, dan menekan gulma — tidak ada kaitannya dengan rasio pestisida.",
      },
      {
        id: "c1-q5",
        category: "安全衛生 (K3)",
        promptJa: "農薬を散布するとき、風向きに対してどのように作業すべきですか。",
        promptId: "Saat menyemprot pestisida, bagaimana posisi kerja yang benar terhadap arah angin?",
        options: [
          "風上（かざかみ）から風下（かざしも）へ向かって散布する",
          "風下から風上に向かって散布する",
          "強風の日にまとめて散布する",
        ],
        correctIndex: 0,
        explanationId:
          "Selalu semprot dari arah datangnya angin (風上) ke arah perginya angin (風下) agar kabut pestisida tidak mengenai wajah/tubuh pekerja. Hindari penyemprotan saat angin kencang.",
      },
      {
        id: "c1-q6",
        category: "安全衛生 (K3)",
        promptJa: "刈払機（草刈り機）の刃に草が絡まったとき、最初にすべきことは何ですか。",
        promptId: "Saat rumput tersangkut di pisau mesin pemotong rumput, apa yang WAJIB dilakukan pertama kali?",
        options: [
          "エンジンを完全に止め、刃の回転が止まってから取り除く",
          "エンジンをかけたまま棒で草を落とす",
          "回転を弱くして手で引き抜く",
        ],
        correctIndex: 0,
        explanationId:
          "Keselamatan kerja wajib: matikan mesin total (エンジンを止める) dan pastikan pisau benar-benar berhenti berputar sebelum menyentuh area pisau.",
      },
      {
        id: "c1-q7",
        category: "安全衛生 (K3)",
        promptJa: "夏場のビニールハウス作業で熱中症を防ぐために最も適切な行動はどれですか。",
        promptId: "Tindakan paling tepat untuk mencegah heatstroke saat bekerja di rumah kaca pada musim panas?",
        options: [
          "のどが渇く前にこまめに水分と塩分を補給し、涼しい場所で休憩する",
          "作業が終わるまで一切水を飲まない",
          "ハウスの換気をすべて閉め切る",
        ],
        correctIndex: 0,
        explanationId:
          "Minum air & garam (水分・塩分補給) secara berkala sebelum merasa haus, buka ventilasi rumah kaca, dan istirahat di tempat teduh.",
      },
      {
        id: "c1-q8",
        category: "聞き取り (Audio)",
        promptJa: "【音声を聞いて答えてください】上司の指示として正しいものはどれですか。",
        promptId: "Dengarkan audio instruksi atasan, lalu pilih tindakan yang benar:",
        audioText: "今日は午前中にトマトの収穫をして、午後はハウスの中の雑草を取ってください。",
        options: [
          "Pagi panen tomat, siang mencabut gulma di dalam rumah kaca",
          "Pagi mencabut gulma, siang menyemprot pestisida",
          "Seharian memanen tomat di ladang terbuka",
        ],
        correctIndex: 0,
        explanationId:
          "Audio: 「午前中にトマトの収穫をして (pagi panen tomat)、午後はハウスの中の雑草を取ってください (siang cabut gulma di dalam greenhouse)。」",
      },
    ],
  },

  /* ==========================================================================
     2. PERTANIAN TG-2 (2号 耕種農業全般)
     ========================================================================== */
  {
    id: "crop-tg2",
    badge: "Pertanian TG-2",
    titleId: "Pertanian Tanaman — Level Supervisor (TG-2)",
    titleJa: "2号 農業技能測定試験（耕種農業全般）",
    level: "TG-2",
    domain: "Pertanian",
    durationMin: 60,
    questionCountDesc: "±50 soal CBT (Teori, Praktik & Manajemen Pengawas)",
    examLanguage: "Bahasa Jepang SAJA (日本語のみ — Tanpa terjemahan)",
    officialUrl: "https://asat-nca.jp/asat2",
    summaryId:
      "Standar pengawas/mandor (管理者・班長): manajemen budidaya lanjutan, GAP & ketertelusuran (トレーサビリティ), penilaian risiko K3 (リスクアセスメント), serta manajemen jadwal & pembinaan pekerja.",
    chapters: [
      {
        id: "c2-gap",
        titleJa: "第1章：GAP（農業生産工程管理）と食品安全・品質管理",
        titleId: "Bab 1: GAP, Keamanan Pangan & Manajemen Kualitas Panen",
        points: [
          {
            termJa: "GAP（適正農業規範）と記帳・トレーサビリティ",
            reading: "ぎゃっぷ と きちょう・とれーさびりてぃ",
            detailId:
              "Setiap penggunaan pestisida, pupuk, dan riwayat panen wajib dicatat (栽培履歴の記帳) agar produk dapat ditelusuri (トレーサビリティ) bila terjadi masalah.",
          },
          {
            termJa: "異物混入防止（いぶつこんにゅうぼうし）",
            reading: "いぶつこんにゅうぼうし",
            detailId:
              "Di ruang sortasi/packing (選果場), cegah kontaminasi benda asing (pecahan kaca, rambut, serangga, plastik) dan pisahkan kotak panen kotor dari produk bersih.",
          },
          {
            termJa: "ポジティブリスト制度（残留農薬基準）",
            reading: "ぽじてぃぶりすとせいど",
            detailId:
              "Pencegahan drift pestisida (農薬ドリフト) ke lahan tetangga agar residu pestisida tidak melampaui batas hukum.",
          },
        ],
        examTip:
          "Di TG-2, Anda diuji sebagai PENGAWAS: selalu utamakan pencatatan (記録), pengecekan ulang, dan pencegahan drift/kontaminasi silang.",
      },
      {
        id: "c2-mgmt",
        titleJa: "第2章：工程管理・作業員指導・労務管理",
        titleId: "Bab 2: Manajemen Proses, Pembinaan Anggota & Ketepatan Kerja",
        points: [
          {
            termJa: "PDCAサイクル（計画・実行・評価・改善）",
            reading: "ぴーでぃーしーえーさいくる",
            detailId:
              "Plan (rencana kerja) → Do (pelaksanaan) → Check (evaluasi hasil/mutu) → Act (perbaikan untuk periode berikutnya).",
          },
          {
            termJa: "作業手順書（マニュアル）とOJT指導",
            reading: "さぎょうてじゅんしょ と おーじぇーてぃーしどう",
            detailId:
              "Saat membimbing pekerja baru: tunjukkan contoh (やってみせる), jelaskan alasannya (説明する), biarkan mencoba (やらせてみる), lalu beri umpan balik.",
          },
          {
            termJa: "ヒヤリハットとリスクアセスメント",
            reading: "ひやりはっと と りすくあせすめんと",
            detailId:
              "Catat kejadian nyaris celaka (ヒヤリハット) dan bahas bersama tim sebelum berubah menjadi kecelakaan kerja fatal (ハインリッヒの法則 1:29:300).",
          },
        ],
        examTip:
          "Soal TG-2 sering berbentuk studi kasus: 'Jika pekerja baru salah menyortir / hampir celaka, tindakan pengawas yang paling tepat adalah...'",
      },
      {
        id: "c2-env",
        titleJa: "第3章：高度な栽培・環境制御と機械安全管理",
        titleId: "Bab 3: Kontrol Lingkungan Greenhouse & Manajemen Keselamatan Mesin",
        points: [
          {
            termJa: "光合成・温度・湿度・CO2管理",
            reading: "こうごうせい・おんど・しつど・しーおーつーかんり",
            detailId:
              "Mengatur ventilasi, tirai naungan (遮光カーテン), dan kelembapan (飽差) untuk mencegah penyakit jamur (灰色かび病・うどんこ病).",
          },
          {
            termJa: "トラクターの安全フレーム（ROPS）とシートベルト",
            reading: "とらくたーのあんぜんふれーむ",
            detailId:
              "Kecelakaan fatal #1 di pertanian Jepang adalah traktor terguling (転倒・転落). Wajib pasang safety frame & sabuk pengaman, serta periksa jalan miring/tanggul.",
          },
        ],
        examTip:
          "Untuk TG-2, seluruh soal dalam BAHASA JEPANG penuh. Biasakan membaca kanji teknis seperti 農薬ドリフト, 異物混入, 安全フレーム, 栽培履歴.",
      },
    ],
    terms: [
      { ja: "工程管理", reading: "こうていかんり", id: "Manajemen alur/proses kerja", category: "Manajemen" },
      { ja: "作業員指導", reading: "さぎょういんしどう", id: "Pembinaan / pengarahan pekerja", category: "Manajemen" },
      { ja: "ヒヤリハット", reading: "ひやりはっと", id: "Kejadian nyaris celaka (near-miss)", category: "K3" },
      { ja: "リスクアセスメント", reading: "りすくあせすめんと", id: "Penilaian risiko bahaya", category: "K3" },
      { ja: "トレーサビリティ", reading: "とれーさびりてぃ", id: "Ketertelusuran produk", category: "GAP" },
      { ja: "異物混入", reading: "いぶつこんにゅう", id: "Kontaminasi benda asing", category: "GAP" },
      { ja: "農薬ドリフト", reading: "のうやくどりふと", id: "Pestisida terbawa angin ke lahan lain", category: "GAP" },
      { ja: "栽培履歴", reading: "さいばいりれき", id: "Catatan riwayat budidaya", category: "GAP" },
      { ja: "出荷規格", reading: "しゅっかきかく", id: "Standar grade/ukuran pengiriman", category: "Kualitas" },
      { ja: "安全フレーム", reading: "あんぜんふれーむ", id: "Rangka pelindung traktor (ROPS)", category: "K3" },
    ],
    questions: [
      {
        id: "c2-q1",
        category: "管理・指導 (Manajemen TG-2)",
        promptJa: "新人作業員に収穫と選別の方法を指導する際、管理者として最も適切な進め方はどれですか。",
        options: [
          "作業基準や見本を示しながら理由を説明し、実際にやってもらって確認・助言する",
          "忙しいので口頭で一度だけ伝え、あとは本人の判断に完全に任せる",
          "ミスをしたときは理由を聞かずに厳しく叱責し、他の作業員の前で注意する",
        ],
        correctIndex: 0,
        explanationId:
          "Prinsip pembinaan OJT (TWI) yang benar untuk pengawas TG-2: tunjukkan standar/contoh, jelaskan alasan, biarkan mencoba, lalu evaluasi dengan konstruktif.",
      },
      {
        id: "c2-q2",
        category: "学科 (Teori)",
        promptJa: "農薬散布時の「ドリフト（飛散）」を防止するための管理対策として最も適切なものはどれですか。",
        options: [
          "風の弱い時間帯を選び、飛散低減ノズルを使用して隣接圃場への飛散を防ぐ",
          "ノズルを高く上げて圧力を最大にし、広い範囲に一気に散布する",
          "隣接する畑の作物に関係なく、予定通り強風でも散布する",
        ],
        correctIndex: 0,
        explanationId:
          "Drift pestisida ke lahan tetangga dapat menyebabkan pelanggaran batas residu (ポジティブリスト違反). Cegah dengan menyemprot saat angin lemah dan memakai nozzle anti-drift.",
      },
      {
        id: "c2-q3",
        category: "安全衛生 (K3)",
        promptJa: "日本の農作業死亡事故で最も多いトラクターの「転倒・転落」を防ぐための管理措置はどれですか。",
        options: [
          "安全フレーム（ROPS）を確実に立ててシートベルトを着用させ、傾斜地や路肩を事前確認する",
          "急な坂道ではギアをニュートラルにして惰性で下らせる",
          "作業効率を上げるため安全フレームを外して運転させる",
        ],
        correctIndex: 0,
        explanationId:
          "Memasang ROPS (安全フレーム) + sabuk pengaman + mengecek kondisi jalan/tanggul adalah langkah wajib mencegah kecelakaan fatal traktor terguling.",
      },
      {
        id: "c2-q4",
        category: "管理・指導 (Manajemen TG-2)",
        promptJa: "現場で作業員から「コンテナを運ぶ際に段差でつまずきそうになった」と報告を受けた。管理者の対応として最も適切なものはどれですか。",
        options: [
          "ヒヤリハットとして記録し、段差の解消や注意表示・作業動線の改善をチームで共有する",
          "けががなかったので問題ないと考え、記録せずに終わらせる",
          "本人の不注意だけだと判断し、対策は取らない",
        ],
        correctIndex: 0,
        explanationId:
          "Sesuai prinsip ヒヤリハット (near-miss) & リスクアセスメント, kejadian nyaris celaka wajib dicatat dan segera diperbaiki lingkungan kerjanya sebelum timbul korban.",
      },
      {
        id: "c2-q5",
        category: "学科 (Teori)",
        promptJa: "GAP（農業生産工程管理）において、農薬使用記録や出荷記録を保存する主な目的は何ですか。",
        options: [
          "食品安全の確保と、問題発生時に原因を迅速に特定できるトレーサビリティの確立",
          "作業員の残業時間を増やすため",
          "農薬の使用量を基準以上に増やすため",
        ],
        correctIndex: 0,
        explanationId:
          "Pencatatan (栽培履歴・出荷記録) adalah inti GAP untuk menjamin keamanan pangan dan ketertelusuran (トレーサビリティ) produk.",
      },
      {
        id: "c2-q6",
        category: "学科 (Teori)",
        promptJa: "施設園芸（ハウス）で湿度が高すぎる状態が続くと発生しやすい病害と、その対策はどれですか。",
        options: [
          "灰色かび病が発生しやすいため、適切な換気と排水・かん水管理で湿度を下げる",
          "乾燥害が発生するため、換気を完全に止めて散水を増やす",
          "湿度と病害は関係ないため管理不要である",
        ],
        correctIndex: 0,
        explanationId:
          "Kelembapan berlebih di rumah kaca memicu penyakit jamur seperti 灰色かび病 (gray mold). Pengawas wajib mengatur ventilasi (換気) dan penyiraman.",
      },
      {
        id: "c2-q7",
        category: "管理・指導 (Manajemen TG-2)",
        promptJa: "出荷繁忙期に作業が遅れそうな場合、工程管理者（2号特定技能）として最も適切な対応はどれですか。",
        options: [
          "作業ごとの進捗を確認し、人員配置の調整や優先順位の見直しを行い責任者に相談する",
          "品質チェック（選別）をすべて省略して出荷量を優先する",
          "誰にも報告せず、作業員に休憩なしで長時間働かせる",
        ],
        correctIndex: 0,
        explanationId:
          "Pengawas TG-2 harus menjaga keseimbangan kualitas, keselamatan (istirahat tetap wajib), dan jadwal dengan mengatur alokasi personel serta melapor (ホウレンソウ).",
      },
    ],
  },

  /* ==========================================================================
     3. PETERNAKAN TG-1 (1号 畜産農業全般)
     ========================================================================== */
  {
    id: "livestock-tg1",
    badge: "Peternakan TG-1",
    titleId: "Peternakan (TG-1)",
    titleJa: "1号 農業技能測定試験（畜産農業全般）",
    level: "TG-1",
    domain: "Peternakan",
    durationMin: 60,
    questionCountDesc: "±70 soal CBT (Sapi, Babi, Ayam, Higiene & Audio)",
    examLanguage: "Bahasa Indonesia / Jepang (CBT Prometric)",
    officialUrl: "https://asat-nca.jp/",
    summaryId:
      "Dasar pemeliharaan sapi perah (乳用牛), sapi potong (肉用牛), babi (養豚), ayam (養鶏), pakan, biosekuriti kandang, keselamatan kerja dengan ternak besar, dan bahasa Jepang peternakan.",
    chapters: [
      {
        id: "l1-species",
        titleJa: "第1章：家畜の種類と日常の飼養管理",
        titleId: "Bab 1: Jenis Ternak & Pemeliharaan Harian (Sapi, Babi, Ayam)",
        points: [
          {
            termJa: "乳用牛（ホルスタイン種）と搾乳（さくにゅう）",
            reading: "にゅうようぎゅう と さくにゅう",
            detailId:
              "Sapi perah utama Jepang adalah Holstein (hitam-putih). Sebelum pemerahan wajib cuci/lap puting & cek susu awal (前搾り / maeshibori) untuk deteksi mastitis (乳房炎).",
          },
          {
            termJa: "肉用牛（和牛・交雑種）と飼料",
            reading: "にくようぎゅう と しりょう",
            detailId:
              "Sapi adalah hewan ruminansia (反すう動物) dengan 4 lambung. Pakan terdiri dari hijauan/serat (粗飼料 / soshiryou) dan konsentrat (濃厚飼料 / noukou shiryou).",
          },
          {
            termJa: "養豚（ようとん）と養鶏（ようけい）",
            reading: "ようとん と ようけい",
            detailId:
              "Babi sensitif terhadap suhu (anak babi butuh penghangat, induk tidak tahan panas). Ayam terbagi menjadi petelur (採卵鶏) dan pedaging (ブロイラー).",
          },
        ],
        examTip:
          "Sering ditanyakan: ciri ternak sehat (nafsu makan baik, bulu mengilap, mata cerah) vs sakit (tidak mau makan, diare/下痢, demam, menyendiri).",
      },
      {
        id: "l1-hygiene",
        titleJa: "第2章：飼養衛生管理（バイオセキュリティ）",
        titleId: "Bab 2: Biosekuriti & Pencegahan Penyakit Menular",
        points: [
          {
            termJa: "踏込消毒槽（ふみこみしょうどくそう）と専用作業服",
            reading: "ふみこみしょうどくそう と せんようさぎょうふく",
            detailId:
              "Saat masuk kandang, WAJIB ganti sepatu/baju khusus kandang dan celupkan sepatu ke bak disinfektan (踏込消毒槽). Bersihkan kotoran dulu sebelum celup!",
          },
          {
            termJa: "オールイン・オールアウト（All-in / All-out）",
            reading: "おーるいん・おーるあうと",
            detailId:
              "Memasukkan dan mengeluarkan ternak secara serentak dalam 1 kandang, lalu cuci-disinfeksi dan kosongkan kandang (空舎期間) untuk memutus rantai penyakit.",
          },
        ],
        examTip:
          "Kotoran/lumpur yang menempel di sepatu melemahkan cairan disinfektan — jadi SELALU cuci lumpur dulu sebelum masuk ke 踏込消毒槽.",
      },
      {
        id: "l1-safety",
        titleJa: "第3章：畜産現場の安全作業",
        titleId: "Bab 3: Keselamatan Kerja di Kandang Ternak",
        points: [
          {
            termJa: "牛の死角（しかく）と声かけ",
            reading: "うしのしかく と こえかけ",
            detailId:
              "Jangan mendekati sapi secara tiba-tiba dari belakang (titik buta / 死角) karena berisiko ditendang. Selalu beri suara (声かけ) saat mendekat.",
          },
          {
            termJa: "ガス中毒防止（硫化水素・アンモニア）",
            reading: "がすちゅうどくぼうし",
            detailId:
              "Di tangki penampungan kotoran (スラリータンク) dapat terkumpul gas beracun seperti hidrogen sulfida (硫化水素). Wajib ventilasi baik dan jangan masuk sendiri.",
          },
        ],
        examTip:
          "Hafalkan etika mendekati sapi: bicara dulu (声をかける), jangan berteriak/memukul, hindari berdiri tepat di belakang kaki belakang sapi.",
      },
    ],
    terms: [
      { ja: "畜産農業", reading: "ちくさんのうぎょう", id: "Peternakan", category: "Umum" },
      { ja: "乳用牛", reading: "にゅうようぎゅう", id: "Sapi perah", category: "Sapi" },
      { ja: "搾乳（さくにゅう）", reading: "さくにゅう", id: "Pemerahan susu", category: "Sapi" },
      { ja: "乳房炎（にゅうぼうえん）", reading: "にゅうぼうえん", id: "Mastitis (radang ambing)", category: "Kesehatan" },
      { ja: "粗飼料・濃厚飼料", reading: "そしりょう・のうこうしりょう", id: "Pakan hijauan & konsentrat", category: "Pakan" },
      { ja: "踏込消毒槽", reading: "ふみこみしょうどくそう", id: "Bak celup disinfektan sepatu", category: "Biosekuriti" },
      { ja: "発情（はつじょう）", reading: "はつじょう", id: "Birahi (estrus)", category: "Reproduksi" },
      { ja: "分娩（ぶんべん）", reading: "ぶんべん", id: "Kelahiran ternak", category: "Reproduksi" },
      { ja: "採卵鶏・ブロイラー", reading: "さいらんけい・ぶろいらー", id: "Ayam petelur & pedaging", category: "Unggas" },
      { ja: "除ふん（じょふん）", reading: "じょふん", id: "Pembersihan kotoran ternak", category: "Kandang" },
    ],
    questions: [
      {
        id: "l1-q1",
        category: "学科 (Teori)",
        promptJa: "乳用牛の搾乳を始める前に、異常乳（乳房炎など）がないか確認するために最初に行う作業は何ですか。",
        promptId: "Sebelum memulai pemerahan susu sapi perah, tindakan awal apa yang dilakukan untuk memeriksa susu abnormal (mastitis)?",
        options: ["前搾り（まえしぼり）", "断尾（だんび）", "剪定（せんてい）"],
        correctIndex: 0,
        explanationId:
          "前搾り (maeshibori / forestripping) dilakukan di wadah gelap (ストリップカップ) untuk mengecek gumpalan/darah tanda mastitis sebelum memasang mesin perah (ミルカー).",
      },
      {
        id: "l1-q2",
        category: "学科 (Teori)",
        promptJa: "牛の胃の数はいくつありますか。",
        promptId: "Berapa jumlah ruang lambung yang dimiliki sapi (hewan ruminansia)?",
        options: ["4つ", "2つ", "1つ"],
        correctIndex: 0,
        explanationId:
          "Sapi (反すう動物) memiliki 4 ruang lambung (第1胃〜第4胃), sehingga mampu mencerna serat kasar (粗飼料).",
      },
      {
        id: "l1-q3",
        category: "安全衛生 (K3)",
        promptJa: "牛舎に入るとき、踏込消毒槽（ふみこみしょうどくそう）を正しく使う方法はどれですか。",
        promptId: "Bagaimana cara benar menggunakan bak disinfektan sepatu saat masuk kandang?",
        options: [
          "長靴についた泥やふんを水で洗い落としてから消毒液に浸す",
          "泥がついたまま素早く飛び越える",
          "外用のスニーカーのまま入る",
        ],
        correctIndex: 0,
        explanationId:
          "Bahan organik (lumpur/kotoran) menonaktifkan disinfektan. Wajib bersihkan kotoran dengan air/sikat dulu, baru celupkan sepatu khusus kandang.",
      },
      {
        id: "l1-q4",
        category: "安全衛生 (K3)",
        promptJa: "牛の後ろから近づくときの注意点として正しいものはどれですか。",
        promptId: "Hal apa yang benar saat mendekati sapi?",
        options: [
          "後ろは牛の死角で蹴られる危険があるため、声をかけながら斜め前から近づく",
          "静かに真後ろから急に体を触る",
          "大声で驚かせて動かす",
        ],
        correctIndex: 0,
        explanationId:
          "Bagian belakang adalah titik buta (死角) sapi. Beri suara tenang (声かけ) dan dekati dari arah yang terlihat oleh sapi agar tidak ditendang.",
      },
      {
        id: "l1-q5",
        category: "学科 (Teori)",
        promptJa: "養豚や養鶏で、畜舎内の家畜をすべて出し、洗浄・消毒して空舎期間を設けた後に新しい家畜を入れる衛生管理方法を何と言いますか。",
        promptId: "Metode biosekuriti mengosongkan seluruh kandang, mencuci-disinfeksi, lalu memasukkan ternak baru serentak disebut apa?",
        options: ["オールイン・オールアウト", "輪作（りんさく）", "マルチング"],
        correctIndex: 0,
        explanationId:
          "オールイン・オールアウト (All-in All-out) sangat efektif memutus siklus bakteri/virus di kandang babi dan ayam.",
      },
      {
        id: "l1-q6",
        category: "学科 (Teori)",
        promptJa: "生まれたばかりの子牛に必ず飲ませるべき、免疫（抗体）を多く含む初めの乳を何と言いますか。",
        promptId: "Susu pertama yang kaya antibodi/imunitas yang wajib diberikan kepada anak sapi yang baru lahir disebut apa?",
        options: ["初乳（しょにゅう）", "脱脂粉乳（だっしふんにゅう）", "生クリーム"],
        correctIndex: 0,
        explanationId:
          "初乳 (shonyuu / kolostrum) wajib diberikan segera setelah lahir (idealnya dalam beberapa jam pertama) agar anak sapi mendapat kekebalan tubuh.",
      },
      {
        id: "l1-q7",
        category: "聞き取り (Audio)",
        promptJa: "【音声を聞いて答えてください】指示の内容として正しいものはどれですか。",
        promptId: "Dengarkan audio instruksi di kandang, lalu pilih arti yang benar:",
        audioText: "3番の牛が朝からエサを食べていないので、体温を測って報告してください。",
        options: [
          "Sapi nomor 3 tidak makan sejak pagi, ukur suhu tubuhnya lalu laporkan",
          "Sapi nomor 3 sudah melahirkan, segera beri pakan tambahan",
          "Bersihkan kandang nomor 3 lalu ganti air minumnya",
        ],
        correctIndex: 0,
        explanationId:
          "Audio: 「3番の牛が朝からエサを食べていないので (Sapi no.3 tidak makan sejak pagi)、体温を測って報告してください (ukur suhu tubuhnya lalu laporkan)。」",
      },
    ],
  },

  /* ==========================================================================
     4. PETERNAKAN TG-2 (2号 畜産農業全般)
     ========================================================================== */
  {
    id: "livestock-tg2",
    badge: "Peternakan TG-2",
    titleId: "Peternakan — Level Supervisor (TG-2)",
    titleJa: "2号 農業技能測定試験（畜産農業全般）",
    level: "TG-2",
    domain: "Peternakan",
    durationMin: 60,
    questionCountDesc: "±50 soal CBT (Manajemen Ternak, Biosekuriti & Pengawas)",
    examLanguage: "Bahasa Jepang SAJA (日本語のみ — Tanpa terjemahan)",
    officialUrl: "https://asat-nca.jp/asat2",
    summaryId:
      "Standar pengawas/mandor peternakan (管理者・班長): manajemen reproduksi & mutu susu/daging, biosekuriti wabah nasional (CSF/Flu Burung/PMK), manajemen limbah (堆肥化), K3 kandang, dan pembinaan pekerja.",
    chapters: [
      {
        id: "l2-bio",
        titleJa: "第1章：家畜伝染病予防と衛生管理区域の徹底",
        titleId: "Bab 1: Pencegahan Wabah Menular & Zona Biosekuriti (衛生管理区域)",
        points: [
          {
            termJa: "特定症状の発見と家畜保健衛生所への早期通報",
            reading: "とくていしょうじょう と かちくほけんえいせいじょ",
            detailId:
              "Jika ada kematian mendadak massal atau gejala spesifik PMK (口蹄疫), Flu Burung (高病原性鳥インフルエンザ), atau CSF (豚熱), pengawas WAJIB segera lapor ke pimpinan/dokter hewan & Balai Kesehatan Hewan (家畜保健衛生所).",
          },
          {
            termJa: "衛生管理区域（えいせいかんりくいき）の出入り管理",
            reading: "えいせいかんりくいき",
            detailId:
              "Catat semua kendaraan/tamu yang masuk (立入記録), disinfeksi kendaraan, pasang jaring anti-burung liar (防鳥ネット) dan pengendalian tikus.",
          },
        ],
        examTip:
          "Di TG-2 Peternakan, soal tentang 衛生管理区域, 防鳥ネット, dan pelaporan cepat wabah hampir selalu keluar!",
      },
      {
        id: "l2-repro",
        titleJa: "第2章：高度な飼養・繁殖・品質管理",
        titleId: "Bab 2: Manajemen Reproduksi, Kualitas Susu & Nutrisi Lanjut",
        points: [
          {
            termJa: "体細胞数（たいさいぼうすう）と乳房炎対策",
            reading: "たいさいぼうすう",
            detailId:
              "Tingginya jumlah sel somatik (体細胞数) menandakan mastitis subklinis dan menurunkan kualitas susu. Jaga kebersihan mesin perah (CIP洗浄) & dipping puting pasca-perah.",
          },
          {
            termJa: "発情発見と分娩間隔の短縮",
            reading: "はつじょうはっけん と ぶんべんかんかく",
            detailId:
              "Deteksi birahi tepat waktu (standing heat / 乗駕許容) sangat menentukan keberhasilan inseminasi buatan (人工授精 / AI) dan profitabilitas peternakan.",
          },
          {
            termJa: "堆肥化（たいひか）と家畜排せつ物法",
            reading: "たいひか と かちくはいせつぶつほう",
            detailId:
              "Pengelolaan kotoran ternak wajib dilakukan di fasilitas berlantai kedap air & beratap untuk mencegah pencemaran air tanah dan bau tak sedap.",
          },
        ],
        examTip:
          "Pahami hubungan antara 休薬期間 (masa henti obat/antibiotik) dan keamanan pangan: susu/daging dari ternak yang sedang dalam masa henti obat DILARANG dikirim (出荷禁止)!",
      },
      {
        id: "l2-mgmt",
        titleJa: "第3章：畜産現場の労務・工程・安全衛生管理",
        titleId: "Bab 3: Manajemen Tim, Keselamatan Kerja & Penanganan Darurat",
        points: [
          {
            termJa: "作業手順の標準化と新人教育",
            reading: "さぎょうてじゅんのひょうじゅんか",
            detailId:
              "Menyamakan standar pemerahan, pemberian pakan, dan pencatatan agar tidak terjadi perbedaan kualitas antar-shift.",
          },
          {
            termJa: "動物用医薬品の管理と休薬期間（きゅうやくきかん）",
            reading: "どうぶつよういやくひん と きゅうやくきかん",
            detailId:
              "Ternak yang diobati antibiotik wajib diberi tanda jelas (penanda kaki/papan) agar pekerja shift lain tidak keliru mencampur susunya ke bulk tank!",
          },
        ],
        examTip:
          "Soal favorit TG-2: 'Jika 1 ekor sapi yang sedang diobati antibiotik susunya tercampur ke bulk tank (バルククーラー), seluruh tangki bisa ditolak — bagaimana mencegahnya?'",
      },
    ],
    terms: [
      { ja: "衛生管理区域", reading: "えいせいかんりくいき", id: "Zona manajemen sanitasi / biosekuriti", category: "Biosekuriti" },
      { ja: "家畜保健衛生所", reading: "かちくほけんえいせいじょ", id: "Balai Kesehatan Hewan Prefektur", category: "Biosekuriti" },
      { ja: "防鳥ネット", reading: "ぼうちょうねっと", id: "Jaring pelindung burung liar", category: "Biosekuriti" },
      { ja: "高病原性鳥インフルエンザ", reading: "こうびょうげんせいとりいんふるえんざ", id: "Flu burung patogenisitas tinggi", category: "Penyakit" },
      { ja: "豚熱（CSF）", reading: "ぶたねつ", id: "Demam babi klasik (CSF)", category: "Penyakit" },
      { ja: "体細胞数", reading: "たいさいぼうすう", id: "Jumlah sel somatik (indikator mutu susu)", category: "Kualitas" },
      { ja: "休薬期間", reading: "きゅうやくきかん", id: "Masa henti obat sebelum panen/perah", category: "Keamanan" },
      { ja: "人工授精", reading: "じんこうじゅせい", id: "Inseminasi buatan (IB)", category: "Reproduksi" },
      { ja: "バルククーラー", reading: "ばるくくーらー", id: "Tangki pendingin susu utama", category: "Fasilitas" },
      { ja: "堆肥化", reading: "たいひか", id: "Pengomposan kotoran ternak", category: "Lingkungan" },
    ],
    questions: [
      {
        id: "l2-q1",
        category: "管理・指導 (Manajemen TG-2)",
        promptJa: "抗生物質で治療中（休薬期間中）の乳牛の生乳がバルククーラーに混入するのを防ぐため、管理者として最も重要な措置はどれですか。",
        options: [
          "治療牛に脚バンド等で明確に識別表示し、ホワイトボードと申し送りで全作業員に周知・分離搾乳させる",
          "少しだけなら薄まるのでそのままバルククーラーに入れてよいと指示する",
          "担当者の記憶だけに頼り、記録や目印は付けない",
        ],
        correctIndex: 0,
        explanationId:
          "Residu antibiotik dalam susu sangat dilarang. Pengawas TG-2 wajib menerapkan penandaan fisik (脚バンド), pencatatan, dan pemerahan terpisah (分離搾乳).",
      },
      {
        id: "l2-q2",
        category: "学科 (Teori)",
        promptJa: "高病原性鳥インフルエンザや豚熱（CSF）の侵入を防ぐための「飼養衛生管理基準」として適切なものはどれですか。",
        options: [
          "防鳥ネットの破損を定期点検し、衛生管理区域への車両消毒と立入記録を徹底する",
          "野鳥が自由に入れるように鶏舎の窓を網なしで開放する",
          "外部業者の車両を消毒せずに畜舎のすぐ前まで乗り入れさせる",
        ],
        correctIndex: 0,
        explanationId:
          "Sesuai 飼養衛生管理基準, jaring anti-burung liar (防鳥ネット), disinfeksi kendaraan, dan pencatatan tamu masuk (立入記録) adalah pertahanan utama wabah.",
      },
      {
        id: "l2-q3",
        category: "学科 (Teori)",
        promptJa: "生乳の品質指標である「体細胞数」が急激に増加している場合、まず疑うべき問題と管理対策はどれですか。",
        options: [
          "乳房炎の増加を疑い、搾乳手順・ミルカー洗浄・牛床の衛生状態を見直す",
          "牛の水分不足が原因なので、搾乳を1週間完全に中止する",
          "品質向上のサインなので特別な対策は不要である",
        ],
        correctIndex: 0,
        explanationId:
          "Lonjakan 体細胞数 (somatic cell count) menandakan infeksi mastitis (乳房炎). Pengawas harus mengecek kebersihan kandang, prosedur pemerahan, dan sanitasi mesin perah.",
      },
      {
        id: "l2-q4",
        category: "安全衛生 (K3)",
        promptJa: "スラリータンク（液状ふん尿貯留槽）の周辺や内部で作業する際、管理者が作業員に徹底すべき安全対策はどれですか。",
        options: [
          "硫化水素などの有毒ガス中毒を防ぐため、十分な換気・ガス濃度確認・複数人監視を徹底する",
          "一人で素早く中に入って作業させる",
          "臭いが強いときは火をつけてガスを燃やす",
        ],
        correctIndex: 0,
        explanationId:
          "Gas hidrogen sulfida (硫化水素) dan metana sangat berbahaya (beracun & mudah meledak). Wajib ventilasi, cek gas, dan dilarang bekerja sendirian!",
      },
      {
        id: "l2-q5",
        category: "管理・指導 (Manajemen TG-2)",
        promptJa: "鶏舎で通常より明らかに多くの死亡鶏が連続して見つかった場合、管理者として直ちに取るべき行動はどれですか。",
        options: [
          "鶏や資材の移動を止め、直ちに農場責任者・獣医師・家畜保健衛生所へ通報する",
          "翌週の定期訪問まで様子を見て何もしない",
          "他の鶏舎の作業員にも応援に来てもらい、同じ長靴で往来させる",
        ],
        correctIndex: 0,
        explanationId:
          "Kematian massal mendadak adalah gejala spesifik (特定症状) Flu Burung. Wajib hentikan pergerakan (封じ込め) dan segera lapor ke dokter hewan & 家畜保健衛生所!",
      },
      {
        id: "l2-q6",
        category: "学科 (Teori)",
        promptJa: "家畜排せつ物の堆肥化（たいひか）において、好気性発酵を促進し悪臭を防ぐために重要な管理作業はどれですか。",
        options: [
          "適切な水分調整と定期的な切り返し（攪拌）を行い、酸素を供給する",
          "水を大量にかけて完全に密封し、酸素を遮断する",
          "屋根のない地面に直接積み上げて放置する",
        ],
        correctIndex: 0,
        explanationId:
          "Pengomposan aerobik (好気性発酵) membutuhkan kadar air tepat (~60%) dan pembalikan rutin (切り返し) agar oksigen masuk, suhu naik mematikan patogen, dan bau berkurang.",
      },
    ],
  },
];
