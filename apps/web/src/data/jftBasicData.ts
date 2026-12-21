export type JftSectionId = "moji_goi" | "kaiwa" | "choukai" | "dokkai";

export interface JftKeyExpression {
  ja: string;
  reading: string;
  id: string;
  note: string;
}

export interface JftSectionGuide {
  id: JftSectionId;
  title: string;
  jpTitle: string;
  summary: string;
  strategyTip: string;
  expressions: JftKeyExpression[];
}

export interface JftQuestion {
  id: string;
  section: JftSectionId;
  situation: string;
  contextJa?: string;
  contextReading?: string;
  audioScriptJa?: string;
  promptId: string;
  options: string[];
  correctAnswer: string;
  explanationId: string;
  distractorNote: string;
}

export const JFT_SECTION_GUIDES: JftSectionGuide[] = [
  {
    id: "moji_goi",
    title: "1. Huruf & Kosakata",
    jpTitle: "文字と語彙 (Moji to Goi)",
    summary:
      "Menguji pemahaman kata dan kanji yang sering muncul dalam kehidupan sehari-hari di Jepang: tanda peringatan, jadwal, belanja, transportasi, kesehatan, dan tempat kerja.",
    strategyTip:
      "Fokus pada kata-kata praktis (入口 pintu masuk, 出口 pintu keluar, 禁煙 dilarang merokok, 燃えるゴミ sampah bakar, 休憩 istirahat). Jangan hanya hafal arti, tapi kenali konteks pemakaiannya.",
    expressions: [
      { ja: "禁煙 / 喫煙所", reading: "きんえん / きつえんじょ", id: "Dilarang merokok / Area merokok", note: "Sangat sering muncul di papan pengumuman & restoran." },
      { ja: "燃えるゴミ / 資源ゴミ", reading: "もえるゴミ / しげんゴミ", id: "Sampah dapat dibakar / Sampah daur ulang", note: "Wajib tahu untuk aturan apartemen di Jepang." },
      { ja: "予約 / キャンセル", reading: "よやく / キャンセル", id: "Reservasi / Pembatalan", note: "Umum di klinik, hotel, dan restoran." },
      { ja: "遅刻 / 早退 / 欠勤", reading: "ちこく / そうたい / けっきん", id: "Terlambat / Pulang awal / Absen kerja", note: "Kosakata inti untuk pekerja SSW." },
    ],
  },
  {
    id: "kaiwa",
    title: "2. Percakapan & Ungkapan",
    jpTitle: "会話と表現 (Kaiwa to Hyougen)",
    summary:
      "Menguji kemampuan memilih respons percakapan yang natural dan sopan sesuai situasi (di toko, kantor, rumah sakit, transportasi, dan bertetangga).",
    strategyTip:
      "Perhatikan siapa lawan bicaranya (teman vs atasan/pelanggan) dan maksud tersiratnya—misalnya penolakan halus dengan ちょっと… atau permintaan izin dengan 〜てもいいですか.",
    expressions: [
      { ja: "お先に失礼します。", reading: "おさき に しつれい します。", id: "Permisi, saya pulang duluan.", note: "Diucapkan saat meninggalkan kantor/tempat kerja lebih dulu." },
      { ja: "お疲れ様でした。", reading: "おつかれさま でした。", id: "Terima kasih atas kerja kerasnya.", note: "Balasan standar di tempat kerja saat selesai shift." },
      { ja: "すみません、もう一度お願いします。", reading: "すみません、もういちど おねがい します。", id: "Maaf, tolong ulangi sekali lagi.", note: "Sangat berguna saat tidak menangkap instruksi." },
      { ja: "ちょっと用事があって…", reading: "ちょっと ようじ が あって…", id: "Maaf, saya ada sedikit urusan…", note: "Cara menolak ajakan secara sopan di Jepang." },
    ],
  },
  {
    id: "choukai",
    title: "3. Pemahaman Mendengar",
    jpTitle: "聴解 (Choukai)",
    summary:
      "Mendengarkan pengumuman singkat, percakapan rekan kerja, atau instruksi di tempat umum lalu memilih informasi penting (waktu, tempat, barang yang dibawa, atau tindakan selanjutnya).",
    strategyTip:
      "Di JFT-Basic sering ada perubahan rencana di tengah percakapan (misalnya awalnya hari Selasa lalu berubah jadi Rabu). Dengarkan sampai kalimat terakhir sebelum memilih jawaban!",
    expressions: [
      { ja: "〜に変更になりました", reading: "〜に へんこう に なりました", id: "Berubah menjadi ~", note: "Tanda adanya perubahan jadwal/lokasi." },
      { ja: "〜を持ってきてください", reading: "〜を もって きて ください", id: "Tolong bawa ~", note: "Perhatikan benda apa yang wajib dibawa." },
      { ja: "まず〜、それから〜", reading: "まず〜、それから〜", id: "Pertama ~, kemudian ~", note: "Menandai urutan langkah kerja." },
    ],
  },
  {
    id: "dokkai",
    title: "4. Pemahaman Membaca",
    jpTitle: "読解 (Dokkai)",
    summary:
      "Membaca teks fungsional nyata seperti memo kantor, pengumuman apartemen, pesan chat/email, jadwal bus, atau poster acara.",
    strategyTip:
      "Jangan menerjemahkan kata per kata. Cari langsung kata kunci pertanyaan: tanggal (日時), tempat (場所), biaya (料金), syarat (持ち物), dan pengecualian (ただし / 注意).",
    expressions: [
      { ja: "日時 / 場所 / 持ち物", reading: "にちじ / ばしょ / もちもの", id: "Tanggal & waktu / Tempat / Barang bawaan", note: "Header standar pada pengumuman Jepang." },
      { ja: "〜までにご連絡ください", reading: "〜までに ごれんらく ください", id: "Mohon hubungi paling lambat ~", note: "Perhatikan tenggat waktu (までに)." },
      { ja: "雨天中止", reading: "うてん ちゅうし", id: "Dibatalkan jika hujan", note: "Sering muncul di poster acara luar ruangan." },
    ],
  },
];

export const JFT_PRACTICE_QUESTIONS: JftQuestion[] = [
  // MOJI TO GOI (4)
  {
    id: "jft-mg-1",
    section: "moji_goi",
    situation: "Papan di Stasiun",
    contextJa: "ここは【禁煙】ですから、たばこを吸わないでください。",
    contextReading: "ここ は きんえん ですから、たばこ を すわないで ください。",
    promptId: "Apa arti kata bertanda【禁煙】pada kalimat di atas?",
    options: ["Dilarang merokok", "Area merokok", "Pintu keluar darurat", "Dilarang memotret"],
    correctAnswer: "Dilarang merokok",
    explanationId:
      "禁 (larang) + 煙 (asap/rokok) = 禁煙 (きんえん) berarti dilarang merokok. Didukung konteks たばこを吸わないでください (tolong jangan merokok).",
    distractorNote: "Area merokok adalah 喫煙所 (きつえんじょ); dilarang memotret adalah 撮影禁止.",
  },
  {
    id: "jft-mg-2",
    section: "moji_goi",
    situation: "Aturan Apartemen",
    contextJa: "ペットボトルは【資源ゴミ】の日出してください。",
    contextReading: "ペットボトル は しげんゴミ の ひ に だして ください。",
    promptId: "Botol plastik harus dibuang pada hari sampah jenis apa?",
    options: ["Sampah daur ulang", "Sampah dapat dibakar", "Sampah besar/perabot", "Sampah berbahaya"],
    correctAnswer: "Sampah daur ulang",
    explanationId:
      "資源ゴミ (しげんゴミ) adalah sampah sumber daya / daur ulang (botol plastik, kaleng, kardus).",
    distractorNote: "Sampah bakar = 燃えるゴミ; sampah besar = 粗大ゴミ (そだいゴミ).",
  },
  {
    id: "jft-mg-3",
    section: "moji_goi",
    situation: "Di Tempat Kerja",
    contextJa: "12時から1時間【休憩】です。食堂で昼ご飯を食べましょう。",
    contextReading: "じゅうにじ から いちじかん きゅうけい です。",
    promptId: "Apa bacaan & arti yang tepat untuk【休憩】?",
    options: ["きゅうけい (Istirahat)", "しゅっきん (Masuk kerja)", "ざんぎょう (Lembur)", "かいぎ (Rapat)"],
    correctAnswer: "きゅうけい (Istirahat)",
    explanationId:
      "休憩 dibaca きゅうけい dan berarti waktu istirahat (sesuai konteks makan siang di kantin).",
    distractorNote: "Lembur = 残業 (ざんぎょう); masuk kerja = 出勤 (しゅっきん).",
  },
  {
    id: "jft-mg-4",
    section: "moji_goi",
    situation: "Klinik / Rumah Sakit",
    contextJa: "熱があるので、病院で【診察】を受けました。",
    contextReading: "ねつ が ある ので、びょういん で しんさつ を うけました。",
    promptId: "Apa maksud kalimat di atas?",
    options: [
      "Karena demam, saya menjalani pemeriksaan dokter di rumah sakit.",
      "Karena demam, saya membeli obat di apotek.",
      "Karena demam, saya membatalkan janji dokter.",
      "Karena demam, saya dirawat inap seminggu.",
    ],
    correctAnswer: "Karena demam, saya menjalani pemeriksaan dokter di rumah sakit.",
    explanationId:
      "熱がある (demam), 診察を受ける (しんさつをうける = menerima pemeriksaan medis dari dokter).",
    distractorNote: "Rawat inap = 入院 (にゅういん); membatalkan = キャンセルする.",
  },

  // KAIWA TO HYOUGEN (4)
  {
    id: "jft-kw-1",
    section: "kaiwa",
    situation: "Selesai Jam Kerja",
    contextJa: "A: 仕事が終わりましたね。お先に失礼します。\nB: （　　　　　　）",
    contextReading: "A: しごと が おわりました ね。おさき に しつれい します。",
    promptId: "Pilih balasan yang paling tepat untuk rekan kerja B:",
    options: ["お疲れ様でした。", "いらっしゃいませ。", "いただきます。", "はじめまして。"],
    correctAnswer: "お疲れ様でした。",
    explanationId:
      "Saat rekan kerja berpamitan pulang lebih dulu dengan お先に失礼します, balasan standar di tempat kerja Jepang adalah お疲れ様でした (terima kasih atas kerja kerasnya).",
    distractorNote: "いらっしゃいませ hanya untuk menyambut pelanggan toko; いただきます sebelum makan.",
  },
  {
    id: "jft-kw-2",
    section: "kaiwa",
    situation: "Menolak Ajakan Secara Halus",
    contextJa: "A: 今晩、みんなで飲みに行きませんか。\nB: すみません、今晩は（　　　　　　）。",
    contextReading: "A: こんばん、みんな で のみ に いきませんか。",
    promptId: "Ungkapan mana yang paling sopan untuk menolak ajakan rekan kerja?",
    options: [
      "ちょっと用事があって…",
      "行きたくないです。",
      "絶対に無理です。",
      "どういたしまして。",
    ],
    correctAnswer: "ちょっと用事があって…",
    explanationId:
      "Dalam budaya komunikasi Jepang, penolakan dilakukan secara tidak langsung memakai ちょっと用事があって… (maaf, ada sedikit urusan…).",
    distractorNote: "行きたくないです terlalu kasar/langsung kepada rekan kerja.",
  },
  {
    id: "jft-kw-3",
    section: "kaiwa",
    situation: "Di Kasir Konbini",
    contextJa: "店員: お弁当、温めますか。\n客: （　　　　　　）",
    contextReading: "てんいん: おべんとう、あたためますか。",
    promptId: "Jika kamu ingin bento-nya dihangatkan, jawaban yang tepat adalah:",
    options: [
      "はい、お願いします。",
      "いいえ、温めます。",
      "ごちそうさまでした。",
      "お邪魔します。",
    ],
    correctAnswer: "はい、お願いします。",
    explanationId:
      "Kasir bertanya apakah bento ingin dipanaskan di microwave (温めますか). Jawab はい、お願いします (ya, tolong) atau いいえ、大丈夫です (tidak, tidak apa-apa).",
    distractorNote: "お邪魔します diucapkan saat bertamu masuk ke rumah orang lain.",
  },
  {
    id: "jft-kw-4",
    section: "kaiwa",
    situation: "Melapor Terlambat ke Atasan",
    contextJa: "A: すみません、電車が遅れていて、10分ほど（　　　　　　）。",
    contextReading: "すみません、でんしゃ が おくれて いて、じゅっぷん ほど…",
    promptId: "Lengkapi laporan keterlambatan yang natural melalui telepon:",
    options: ["遅れそうです", "遅れました", "遅れたいです", "遅れてください"],
    correctAnswer: "遅れそうです",
    explanationId:
      "Karena masih di perjalanan dan diperkirakan terlambat sekitar 10 menit, gunakan bentuk 〜そうです (kelihatannya akan terlambat → 遅れそうです).",
    distractorNote: "遅れました dipakai jika sudah sampai dan keterlambatan sudah terjadi.",
  },

  // CHOUKAI AUDIO (4)
  {
    id: "jft-ch-1",
    section: "choukai",
    situation: "Pengumuman Perubahan Jadwal Rapat",
    audioScriptJa:
      "お知らせします。明日の朝9時のミーティングですが、部長が出張になったため、木曜日の午後2時に変更になりました。場所は第2会議室です。",
    promptId: "Dengarkan audio: Kapan rapat akan dilaksanakan sekarang?",
    options: ["Kamis jam 14.00", "Besok jam 09.00", "Kamis jam 09.00", "Jumat jam 14.00"],
    correctAnswer: "Kamis jam 14.00",
    explanationId:
      "Jadwal awal besok jam 9 pagi dibatalkan karena kepala bagian dinas luar (出張), lalu berubah menjadi 木曜日の午後2時 (Kamis pukul 14.00) di ruang rapat 2.",
    distractorNote: "Hati-hati jebakan waktu awal (jam 9 pagi) yang disebut pertama di audio.",
  },
  {
    id: "jft-ch-2",
    section: "choukai",
    situation: "Instruksi Persiapan Kerja",
    audioScriptJa:
      "新人の皆さん、明日の研修では動きやすい靴を履いてきてください。ノートとペンは会社で用意しますので、持ってこなくてもいいです。ただし、社員証は忘れないでください。",
    promptId: "Dengarkan audio: Benda apa yang WAJIB dibawa peserta besok?",
    options: [
      "Kartu identitas karyawan (社員証)",
      "Buku catatan dan pulpen",
      "Komputer laptop",
      "Seragam formal jas",
    ],
    correctAnswer: "Kartu identitas karyawan (社員証)",
    explanationId:
      "Buku catatan & pulpen sudah disiapkan perusahaan (持ってこなくてもいい), sedangkan 社員証 (kartu karyawan) tidak boleh lupa (忘れないでください).",
    distractorNote: "Perhatikan kata kunci 持ってこなくてもいい (tidak perlu bawa) vs 忘れないでください (jangan lupa).",
  },
  {
    id: "jft-ch-3",
    section: "choukai",
    situation: "Di Resepsionis Hotel (SSW Perhotelan)",
    audioScriptJa:
      "お客様、チェックインは午後3時からとなっております。まだお時間がありますので、よろしければお荷物をお預かりいたしましょうか。",
    promptId: "Dengarkan audio: Apa yang ditawarkan staf resepsionis kepada tamu?",
    options: [
      "Menitipkan barang bawaan tamu sementara",
      "Langsung mengantar tamu ke kamar sekarang",
      "Membatalkan reservasi karena datang terlalu awal",
      "Meminta tamu membayar biaya tambahan",
    ],
    correctAnswer: "Menitipkan barang bawaan tamu sementara",
    explanationId:
      "Check-in baru dimulai pukul 15.00, sehingga staf menawarkan お荷物をお預かりいたしましょうか (bolehkah kami titipkan/simpan barang bawaan Anda?).",
    distractorNote: "お預かりする adalah bentuk keigo (merendah) dari 預かる (menjaga/menyimpan titipan).",
  },
  {
    id: "jft-ch-4",
    section: "choukai",
    situation: "Pesan Rekan Kerja",
    audioScriptJa:
      "アリさん、さっき田中さんから電話がありました。今日の資料のコピーは20部じゃなくて、30部お願いしたいそうです。会議の前に机の上に置いておいてください。",
    promptId: "Dengarkan audio: Berapa rangkap dokumen yang harus difotokopi Ali?",
    options: ["30 rangkap", "20 rangkap", "10 rangkap", "50 rangkap"],
    correctAnswer: "30 rangkap",
    explanationId:
      "Perhatikan koreksi angka: 20部じゃなくて、30部 (bukan 20 rangkap, melainkan 30 rangkap).",
    distractorNote: "Pola Aじゃなくて、B (bukan A, melainkan B) adalah jebakan klasik Choukai JFT-Basic.",
  },

  // DOKKAI (4)
  {
    id: "jft-dk-1",
    section: "dokkai",
    situation: "Pengumuman Apartemen",
    contextJa:
      "【水道工事のお知らせ】\n日時：5月12日（火）午前10時〜午後1時\n上記の時間、アパート全体で水が出なくなります。必要な水は前もって準備しておいてください。",
    promptId: "Apa yang harus dilakukan penghuni apartemen berdasarkan pengumuman ini?",
    options: [
      "Menyiapkan air terlebih dahulu sebelum Selasa 12 Mei jam 10.00",
      "Mengosongkan apartemen selama seharian penuh",
      "Menghubungi petugas air pada jam 1 siang",
      "Membayar biaya perbaikan pipa air",
    ],
    correctAnswer: "Menyiapkan air terlebih dahulu sebelum Selasa 12 Mei jam 10.00",
    explanationId:
      "Pengumuman perbaikan pipa air (水道工事) membuat air mati (水が出なくなります) pada 12 Mei jam 10.00–13.00, sehingga penghuni diminta menyiapkan air sebelumnya (前もって準備しておいてください).",
    distractorNote: "Pengumuman tidak meminta penghuni keluar apartemen atau membayar biaya.",
  },
  {
    id: "jft-dk-2",
    section: "dokkai",
    situation: "Memo Jam Buka Klinik",
    contextJa:
      "さくらクリニック 診療時間\n月〜金：9:00〜12:30 / 15:00〜18:30\n土：9:00〜13:00\n休診日：日曜・祝日\n※初診の方は受付終了の30分前までにお越しください。",
    promptId: "Jika pasien baru (初診) ingin datang pada hari Sabtu, paling lambat jam berapa?",
    options: ["12:30", "13:00", "18:00", "12:00"],
    correctAnswer: "12:30",
    explanationId:
      "Hari Sabtu buka 9:00–13:00. Catatan ※ menyebutkan pasien baru (初診の方) harus datang 30 menit sebelum pendaftaran tutup (受付終了の30分前) → 13:00 dikurangi 30 menit = 12:30.",
    distractorNote: "Selalu baca baris catatan bertanda ※ di akhir teks Dokkai JFT-Basic!",
  },
  {
    id: "jft-dk-3",
    section: "dokkai",
    situation: "Pesan Chat Grup Kerja",
    contextJa:
      "お疲れ様です。来週のシフト表を休憩室に貼りました。変更したい日がある人は、今週の金曜日17時までに店長に連絡してください。それ以降は変更できません。",
    promptId: "Kapan batas terakhir jika ingin mengubah jadwal shift minggu depan?",
    options: [
      "Jumat minggu ini jam 17.00",
      "Senin minggu depan jam 09.00",
      "Kapan saja sebelum shift dimulai",
      "Sabtu minggu ini jam 17.00",
    ],
    correctAnswer: "Jumat minggu ini jam 17.00",
    explanationId:
      "Kalimat 今週の金曜日17時までに店長に連絡してください menyatakan tenggat paling lambat Jumat minggu ini jam 17.00; setelah itu tidak bisa diubah (それ以降は変更できません).",
    distractorNote: "Perhatikan 今週 (minggu ini) vs 来週 (minggu depan).",
  },
  {
    id: "jft-dk-4",
    section: "dokkai",
    situation: "Poster Kelas Bahasa Jepang Gratis",
    contextJa:
      "市民センター 日本語教室\n毎週日曜日 10:00〜11:30\n参加費：無料（テキスト代のみ500円）\n対象：市内に住んでいる外国人\n※予約はいりません。直接会場へお越しください。",
    promptId: "Pernyataan mana yang BENAR sesuai poster di atas?",
    options: [
      "Tidak perlu reservasi sebelumnya, namun ada biaya buku 500 yen.",
      "Benar-benar 0 yen termasuk buku dan wajib reservasi lewat telepon.",
      "Hanya untuk orang yang bekerja di luar kota.",
      "Diadakan setiap hari Sabtu malam.",
    ],
    correctAnswer: "Tidak perlu reservasi sebelumnya, namun ada biaya buku 500 yen.",
    explanationId:
      "Biaya ikut gratis (参加費：無料), tetapi ada biaya buku 500 yen (テキスト代のみ500円), dan tidak perlu reservasi (予約はいりません).",
    distractorNote: "Kata のみ berarti 'hanya' — sering dipakai untuk menyisipkan pengecualian biaya.",
  },

  // === TAMBAHAN SOAL BERBASIS IRODORI A2-1 & A2-2 (12 SOAL BARU -> TOTAL 28 SOAL) ===
  {
    id: "jft-mg-5",
    section: "moji_goi",
    situation: "Irodori A2-2 · Bencana Alam",
    contextJa: "大きい地震のときは、近くの小学校の【避難所】へ行ってください。",
    contextReading: "おおきい じしん の とき は、ちかく の しょうがっこう の ひなんじょ へ いって ください。",
    promptId: "Apa arti kata【避難所】pada kalimat di atas?",
    options: ["Tempat evakuasi / pengungsian", "Kantor polisi", "Stasiun kereta", "Apotek 24 jam"],
    correctAnswer: "Tempat evakuasi / pengungsian",
    explanationId:
      "避難 (ひなん = evakuasi/mengungsi) + 所 (tempat) = 避難所 (ひなんじょ), tempat pengungsian darurat saat gempa atau topan.",
    distractorNote: "Kantor polisi = 交番/警察署; apotek = 薬局.",
  },
  {
    id: "jft-mg-6",
    section: "moji_goi",
    situation: "Irodori A2-2 · Belanja Cerdas",
    contextJa: "このコートはサイズが小さいので、【交換】してもらえますか。",
    contextReading: "この コート は サイズ が ちいさい ので、こうかん して もらえます か。",
    promptId: "Apa maksud pelanggan dengan kata【交換】?",
    options: ["Menukar barang (ukuran lain)", "Membungkus kado", "Meminta diskon setengah harga", "Membayar dengan kartu poin"],
    correctAnswer: "Menukar barang (ukuran lain)",
    explanationId:
      "交換 (こうかん) berarti menukar barang (misalnya tukar ukuran). Jika mengembalikan barang dan minta uang kembali disebut 返品 (へんぴん).",
    distractorNote: "Setengah harga = 半額 (はんがく); diskon = 割引 (わりびき).",
  },
  {
    id: "jft-mg-7",
    section: "moji_goi",
    situation: "Irodori A2-1 · Klinik & Obat",
    contextJa: "この薬は【毎食後】に1錠ずつ飲んでください。",
    contextReading: "この くすり は まいしょくご に いちじょう ずつ のんで ください。",
    promptId: "Kapan obat tersebut harus diminum?",
    options: ["Setiap sesudah makan", "Setiap sebelum makan", "Hanya sebelum tidur malam", "Hanya saat demam tinggi"],
    correctAnswer: "Setiap sesudah makan",
    explanationId:
      "毎 (setiap) + 食 (makan) + 後 (sesudah) = 毎食後 (まいしょくご), artinya diminum setiap selesai makan (pagi, siang, malam).",
    distractorNote: "Sebelum makan = 食前 (しょくぜん); sebelum tidur = 就寝前 (しゅうしんまえ).",
  },
  {
    id: "jft-kw-5",
    section: "kaiwa",
    situation: "Irodori A2-2 · Alergi di Restoran",
    contextJa: "客: すみません、えびアレルギーがあるので、（　　　　　　）。\n店員: かしこまりました。",
    contextReading: "すみません、えび アレルギー が ある ので…",
    promptId: "Pilih permintaan yang paling tepat kepada pelayan restoran:",
    options: [
      "えび抜きにしていただけますか",
      "えびをたくさん入れてください",
      "えびを食べてしまいました",
      "えびの作り方を教えてください",
    ],
    correctAnswer: "えび抜きにしていただけますか",
    explanationId:
      "Kata 〜抜き (ぬき) berarti 'tanpa bahan tersebut'. えび抜きにしていただけますか = bisakah dibuat tanpa udang?",
    distractorNote: "Perhatikan pola sopan 〜にしていただけますか saat meminta penyesuaian pesanan.",
  },
  {
    id: "jft-kw-6",
    section: "kaiwa",
    situation: "Irodori A2-1 · Izin Cuti Kerja",
    contextJa: "社員: 課長、来週の金曜日ですが、用事があるので（　　　　　　）。",
    contextReading: "かちょう、らいしゅう の きんようび です が、ようじ が ある ので…",
    promptId: "Bagaimana cara sopan meminta izin cuti kepada atasan (課長)?",
    options: [
      "休みを取ってもよろしいでしょうか",
      "休みを取らなければなりません",
      "休みを取らないでください",
      "休みを取りましたよ",
    ],
    correctAnswer: "休みを取ってもよろしいでしょうか",
    explanationId:
      "〜てもよろしいでしょうか adalah bentuk lebih sopan dari 〜てもいいですか, sangat tepat untuk meminta izin kepada atasan.",
    distractorNote: "Jangan memakai bentuk perintah atau pengumuman sepihak (取りましたよ) kepada atasan.",
  },
  {
    id: "jft-kw-7",
    section: "kaiwa",
    situation: "Irodori A2-2 · Di Salon",
    contextJa: "美容師: 前髪はどうなさいますか。\n客: （　　　　　　）。",
    contextReading: "びようし: まえがみ は どう なさいます か。",
    promptId: "Jika ingin poni dipotong sedikit lebih pendek, pilih jawaban yang natural:",
    options: [
      "もう少し短くしてもらえますか",
      "もう少し短くなりました",
      "もう少し短いですか",
      "もう少し短くしてくださいませんか",
    ],
    correctAnswer: "もう少し短くしてもらえますか",
    explanationId:
      "Kata sifat い (短い) diubah menjadi 短く + してもらえますか (bisakah dibuat sedikit lebih pendek?).",
    distractorNote: "短くなりました berarti 'sudah menjadi pendek' (bukan permintaan).",
  },
  {
    id: "jft-ch-5",
    section: "choukai",
    situation: "Irodori A2-1 · Petunjuk Jalan",
    audioScriptJa:
      "郵便局ですか。この道をまっすぐ行って、二つ目の信号を右に曲がってください。少し歩くと、左側にコンビニがあります。郵便局はその隣です。",
    promptId: "Dengarkan audio: Di manakah letak kantor pos (郵便局)?",
    options: [
      "Belok kanan di lampu merah kedua, di sebelah konbini (sisi kiri)",
      "Belok kiri di lampu merah pertama, di seberang stasiun",
      "Lurus terus tanpa belok, tepat di sebelah kanan",
      "Belok kanan di lampu merah ketiga, di lantai dua",
    ],
    correctAnswer: "Belok kanan di lampu merah kedua, di sebelah konbini (sisi kiri)",
    explanationId:
      "Urutan petunjuk: まっすぐ行って (lurus) → 二つ目の信号を右に曲がる (belok kanan di lampu merah kedua) → 左側にコンビニ (konbini di sisi kiri) → その隣 (di sebelahnya).",
    distractorNote: "Perhatikan angka 二つ目 (kedua) dan arah 右 (kanan) vs 左側 (sisi kiri).",
  },
  {
    id: "jft-ch-6",
    section: "choukai",
    situation: "Irodori A2-2 · Acara Daerah & Cuaca",
    audioScriptJa:
      "今度の日曜日の国際交流パーティーですが、天気予報によると雨が降りそうです。雨の場合は、公園ではなく市民ホールの2階で行いますので、間違えないようにしてください。",
    promptId: "Dengarkan audio: Jika hari Minggu hujan, di mana pesta pertukaran internasional diadakan?",
    options: [
      "Lantai 2 Balai Warga (市民ホール)",
      "Taman kota (公園)",
      "Dibatalkan dan dipindah minggu depan",
      "Lantai 1 Stasiun",
    ],
    correctAnswer: "Lantai 2 Balai Warga (市民ホール)",
    explanationId:
      "Kalimat 雨の場合は、公園ではなく市民ホールの2階で行います menyatakan bahwa jika hujan, bukan di taman melainkan di lantai 2 Balai Warga.",
    distractorNote: "AではなくB berarti 'bukan A, melainkan B'.",
  },
  {
    id: "jft-ch-7",
    section: "choukai",
    situation: "Irodori A2-1 · Progres Kerja",
    audioScriptJa:
      "すみません、店長。ホールの掃除はもう終わりました。今、テーブルの消毒をしています。あと5分ぐらいで終わりそうです。そのあと、レジの準備をしましょうか。",
    promptId: "Dengarkan audio: Apa yang sedang dikerjakan staf tersebut SEKARANG?",
    options: [
      "Menyemprot/disinfeksi meja",
      "Menyapu/membersihkan ruang aula",
      "Menyiapkan mesin kasir",
      "Beristirahat di ruang staf",
    ],
    correctAnswer: "Menyemprot/disinfeksi meja",
    explanationId:
      "Pembersihan aula sudah selesai (もう終わりました), SEKARANG sedang disinfeksi meja (今、テーブルの消毒をしています), dan kasir baru akan dikerjakan setelahnya.",
    distractorNote: "Bedakan tiga waktu: sudah selesai (終わりました), sedang berlangsung (しています), dan rencana berikutnya (そのあと).",
  },
  {
    id: "jft-dk-5",
    section: "dokkai",
    situation: "Irodori A2-2 · Aturan Peminjaman Perpustakaan",
    contextJa:
      "【市立図書館のご案内】\n本は1人10冊まで、2週間借りられます。\nDVDは2点まで、1週間です。\n休館日：毎週月曜日・年末年始\n※初めて借りる方は、住所が分かる身分証明書をお持ちください。",
    promptId: "Jika kamu baru pertama kali meminjam buku di perpustakaan ini, apa yang wajib dibawa?",
    options: [
      "Kartu identitas yang mencantumkan alamat",
      "Uang jaminan 1.000 yen",
      "Surat rekomendasi dari perusahaan",
      "Tidak perlu membawa apa pun",
    ],
    correctAnswer: "Kartu identitas yang mencantumkan alamat",
    explanationId:
      "Pada baris ※ tertulis: 初めて借りる方は、住所が分かる身分証明書をお持ちください (bagi peminjam pertama kali, harap bawa kartu identitas yang memuat alamat, mis. Zairyu Card).",
    distractorNote: "Hati-hati angka batas pinjam: buku 10 buah (2 minggu), DVD 2 buah (1 minggu).",
  },
  {
    id: "jft-dk-6",
    section: "dokkai",
    situation: "Irodori A2-2 · Pengumuman Diskon Supermarket",
    contextJa:
      "本日限り！ポイント5倍デー\n肉・魚コーナー：夕方6時から全品30％引き\n※ポイントカードをお忘れの場合は、ポイントが付きませんのでご注意ください。",
    promptId: "Apa yang terjadi jika kamu belanja daging pukul 18.30 tetapi lupa membawa kartu poin?",
    options: [
      "Tetap mendapat diskon 30%, tetapi tidak mendapat poin 5x lipat",
      "Tidak mendapat diskon 30% maupun poin",
      "Dapat poin 5x lipat jika menunjukkan struk besok",
      "Daging sudah tidak dijual setelah jam 6 sore",
    ],
    correctAnswer: "Tetap mendapat diskon 30%, tetapi tidak mendapat poin 5x lipat",
    explanationId:
      "Diskon 30% berlaku mulai pukul 18.00 (夕方6時から), sementara catatan ※ hanya menyebutkan bahwa jika lupa kartu poin maka poin tidak diberikan (ポイントが付きません).",
    distractorNote: "Pisahkan syarat diskon harga dengan syarat kartu poin!",
  },
  {
    id: "jft-dk-7",
    section: "dokkai",
    situation: "Irodori A2-2 · Pesan Peringatan Gempa",
    contextJa:
      "【防災訓練のお知らせ】\n日時：9月1日（日）9:00〜11:00\n場所：みどり小学校グラウンド\n内容：消火器の使い方、避難経路の確認\n参加した方に非常用の水とパンを差し上げます。",
    promptId: "Apa manfaat/kegiatan yang didapat peserta latihan bencana ini?",
    options: [
      "Belajar cara pakai alat pemadam, cek jalur evakuasi, dan dapat air & roti darurat",
      "Mendapat pelatihan memasak makanan Jepang gratis",
      "Wajib membawa alat pemadam api sendiri dari rumah",
      "Diadakan di malam hari pada hari kerja",
    ],
    correctAnswer: "Belajar cara pakai alat pemadam, cek jalur evakuasi, dan dapat air & roti darurat",
    explanationId:
      "Isi latihan (内容): cara pakai APAR (消火器の使い方) & cek jalur evakuasi (避難経路の確認), dan peserta diberi air & roti darurat (非常用の水とパンを差し上げます).",
    distractorNote: "差し上げます adalah bentuk sopan dari あげます (memberikan kepada peserta).",
  },
];
