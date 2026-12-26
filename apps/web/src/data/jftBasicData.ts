import { japaneseQuestion } from "./jftJapanese";
import { JFT_LIFE } from "./jftLife";
import { competencyFor } from "./jftCompetencies";
import { PLUS_MOJI_GOI } from "./jftPlus_moji_goi";
import { PLUS_KAIWA } from "./jftPlus_kaiwa";
import { PLUS_CHOUKAI } from "./jftPlus_choukai";
import { PLUS_DOKKAI } from "./jftPlus_dokkai";
import { JFT_DAILY_PRACTICE } from "./jftDailyPractice";
import { JFT_PDF_PACK_VOCAB } from "@/data/jftPdfPackVocab";
import { JFT_PDF_PACK_KAIWA_DOKKAI } from "@/data/jftPdfPackKaiwaDokkai";
import { JFT_PDF_PACK2_VOCAB } from "@/data/jftPdfPack2Vocab";
import { JFT_PDF_PACK2_KAIWA_DOKKAI } from "@/data/jftPdfPack2KaiwaDokkai";
import { JFT_PDF_PACK3 } from "@/data/jftPdfPack3";
import { JFT_PDF_PACK4 } from "@/data/jftPdfPack4";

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
  stimulusId?: string;
  contextJa?: string;
  contextReading?: string;
  audioScriptJa?: string;
  visualEmoji?: string;
  visualCaptionId?: string;
  showCouponTable?: boolean;
  promptJa?: string;
  originalOptions?: string[];
  visualCaptionJa?: string;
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
      { ja: "住所 / 市役所 / 郵便局", reading: "じゅうしょ / しやくしょ / ゆうびんきょく", id: "Alamat / Balai kota / Kantor pos", note: "Kanji inti Nihongo Challenge N4 untuk urusan administrasi." },
      { ja: "出発 / 到着 / 乗り換え", reading: "しゅっぱつ / とうちゃく / のりかえ", id: "Berangkat / Tiba / Transit", note: "Wajib hafal untuk jadwal kereta & bus di Jepang." },
      { ja: "立入禁止 / 注意 / 非常口", reading: "たちいりきんし / ちゅうい / ひじょうぐち", id: "Dilarang masuk / Perhatian / Pintu darurat", note: "Papan keselamatan di pabrik, gudang, dan fasilitas umum." },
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
      { ja: "かしこまりました / 承知しました", reading: "かしこまりました / しょうち しました", id: "Baik, saya mengerti (sangat sopan)", note: "Digunakan staf kepada pelanggan atau bawahan ke atasan." },
      { ja: "お大事にどうぞ", reading: "おだいじ に どうぞ", id: "Semoga lekas sembuh", note: "Diucapkan kepada rekan/teman yang sedang sakit atau di klinik." },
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
      { ja: "〜番線から発車します", reading: "〜ばんせん から はっしゃ します", id: "Berangkat dari peron nomor ~", note: "Pengumuman stasiun kereta yang sering diujikan." },
      { ja: "〜までにお集まりください", reading: "〜までに おあつまり ください", id: "Harap berkumpul paling lambat pukul ~", note: "Perhatikan batas waktu kumpul & lokasi." },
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
      { ja: "入場無料 / 要予約", reading: "にゅうじょう むりょう / ようよやく", id: "Masuk gratis / Wajib reservasi", note: "Sering muncul pada brosur acara warga atau klinik." },
      { ja: "※ただし〜を除く", reading: "※ただし〜を のぞく", id: "*Namun kecuali ~", note: "Selalu periksa tanda ※ (catatan pengecualian) di bawah teks." },
    ],
  },
];

const sourceQuestions: JftQuestion[] = [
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
  // ===================== EXPANSI SOAL JFT-BASIC + NIHONGO CHALLENGE N4 (+16 SOAL) =====================
  // MOJI TO GOI (+4)
  {
    id: "jft-mg-8",
    section: "moji_goi",
    situation: "Nihongo Challenge N4 · Formulir Balai Kota",
    contextJa: "申込用紙に名前と【住所】を漢字で書いてください。",
    contextReading: "もうしこみようし に なまえ と じゅうしょ を かんじ で かいて ください。",
    promptId: "Apa bacaan dan arti【住所】?",
    options: ["じゅうしょ (Alamat)", "ばしょ (Tempat umum)", "しやくしょ (Balai kota)", "きょくしょ (Kantor pos)"],
    correctAnswer: "じゅうしょ (Alamat)",
    explanationId:
      "住 (tinggal) + 所 (tempat) = 住所 (じゅうしょ / alamat). Materi inti Nihongo Challenge N4 Lesson 1.",
    distractorNote: "場所 (ばしょ) = lokasi/tempat umum; 市役所 (しやくしょ) = balai kota.",
  },
  {
    id: "jft-mg-9",
    section: "moji_goi",
    situation: "Nihongo Challenge N4 · Jadwal Bus & Kereta",
    contextJa: "次のバスは8時15分に駅前を【出発】します。",
    contextReading: "つぎ の バス は はちじ じゅうごふん に えきまえ を しゅっぱつ します。",
    promptId: "Apa bacaan dan arti【出発】?",
    options: ["しゅっぱつ (Berangkat)", "とうちゃく (Tiba)", "うんてん (Menyetir)", "のりかえ (Transit)"],
    correctAnswer: "しゅっぱつ (Berangkat)",
    explanationId:
      "出 + 発 = 出発 (しゅっぱつ / berangkat). Lawan katanya adalah 到着 (とうちゃく / tiba).",
    distractorNote: "Hati-hati perubahan bunyi っ pada しゅっぱつ.",
  },
  {
    id: "jft-mg-10",
    section: "moji_goi",
    situation: "Nihongo Challenge N4 · Pengumuman Cuaca",
    contextJa: "週末は大きい【台風】が来るそうです。",
    contextReading: "しゅうまつ は おおきい たいふう が くる そうです。",
    promptId: "Apa arti【台風】pada berita cuaca tersebut?",
    options: ["Angin topan (たいふう)", "Hujan salju (おおゆき)", "Gempa bumi (じしん)", "Petir (かみなり)"],
    correctAnswer: "Angin topan (たいふう)",
    explanationId:
      "台風 (たいふう) berarti angin topan. Materi Nihongo Challenge N4 Lesson 7 (自然).",
    distractorNote: "Gempa bumi = 地震 (じしん); salju lebat = 大雪 (おおゆき).",
  },
  {
    id: "jft-mg-11",
    section: "moji_goi",
    situation: "Nihongo Challenge N4 · Papan Peringatan Pabrik",
    contextJa: "機械が動いていますので、手を入れないように【注意】してください。",
    contextReading: "きかい が うごいて います ので、て を いれない ように ちゅうい して ください。",
    promptId: "Apa arti【注意】dalam konteks keselamatan kerja ini?",
    options: ["Berhati-hati / waspada (ちゅうい)", "Memesan barang (ちゅうもん)", "Memperbaiki mesin", "Mematikan listrik"],
    correctAnswer: "Berhati-hati / waspada (ちゅうい)",
    explanationId:
      "注意 (ちゅうい) = perhatian / harap berhati-hati. Sangat sering ditemukan di pabrik SSW dan fasilitas umum Jepang.",
    distractorNote: "注文 (ちゅうもん) = memesan makanan/barang.",
  },
  // KAIWA (+4)
  {
    id: "jft-kw-8",
    section: "kaiwa",
    situation: "Di Klinik / Rumah Sakit",
    contextJa: "受付：保険証をお持ちですか。\nあなた：＿＿＿＿＿＿。",
    promptId: "Jawaban paling natural saat kamu membawa kartu asuransi kesehatan adalah...",
    options: [
      "はい、これです。お願いします。",
      "いいえ、元気です。",
      "はい、薬を飲みました。",
      "お大事にしてください。",
    ],
    correctAnswer: "はい、これです。お願いします。",
    explanationId:
      "Petugas menanyakan 保険証 (kartu asuransi kesehatan). Jawaban tepat adalah menyerahkannya sambil berkata はい、これです。お願いします。",
    distractorNote: "お大事に diucapkan oleh staf/dokter kepada pasien, bukan sebaliknya.",
  },
  {
    id: "jft-kw-9",
    section: "kaiwa",
    situation: "Di Tempat Kerja (SSW) — Meminta Izin Pulang Awal",
    contextJa: "あなた：すみません、店長。少し熱があるので、今日は早退してもいいですか。\n店長：それはいけませんね。分かりました。＿＿＿＿＿＿。",
    promptId: "Ungkapan paling tepat yang diucapkan manajer (店長) adalah...",
    options: [
      "今日はゆっくり休んでくださいね。お大事に。",
      "じゃあ、明日も遅刻してください。",
      "お疲れ様でした、また1時間後に来てください。",
      "それは残念ですね、頑張ってください。",
    ],
    correctAnswer: "今日はゆっくり休んでくださいね。お大事に。",
    explanationId:
      "Saat bawahan izin pulang awal (早退) karena demam, respon empatik yang wajar adalah menyuruhnya beristirahat dan mendoakan lekas sembuh (お大事に).",
    distractorNote: "早退 (そうたい) berarti pulang lebih awal dari jam kerja.",
  },
  {
    id: "jft-kw-10",
    section: "kaiwa",
    situation: "Di Restoran — Mengonfirmasi Alergi / Pantangan Makanan",
    contextJa: "あなた：すみません、このラーメンに豚肉は入っていますか。\n店員：＿＿＿＿＿＿。",
    promptId: "Jika ramen tersebut TIDAK mengandung daging babi, jawaban pegawai toko adalah...",
    options: [
      "いいえ、鶏肉だけを使っていますよ。",
      "はい、とても辛いですよ。",
      "いいえ、10分ぐらいかかります。",
      "はい、こちらでお召し上がりですか。",
    ],
    correctAnswer: "いいえ、鶏肉だけを使っていますよ。",
    explanationId:
      "鶏肉 (とりにく) = daging ayam. Pegawai menjawab bahwa menu itu tidak memakai babi (豚肉), melainkan hanya daging ayam.",
    distractorNote: "Wajib bedakan: 豚肉 (ぶたにく = babi), 牛肉 (ぎゅうにく = sapi), 鶏肉 (とりにく = ayam).",
  },
  {
    id: "jft-kw-11",
    section: "kaiwa",
    situation: "Di Kantor Pos — Mengirim Paket ke Indonesia",
    contextJa: "局員：この荷物、船便にしますか、航空便にしますか。\nあなた：急いでいるので、＿＿＿＿＿＿。",
    promptId: "Karena sedang terburu-buru, pengiriman mana yang harus dipilih?",
    options: [
      "航空便でお願いします。",
      "船便でお願いします。",
      "歩いて持っていきます。",
      "来月また来ます。",
    ],
    correctAnswer: "航空便でお願いします。",
    explanationId:
      "航空便 (こうくうびん) adalah pos udara (cepat), sedangkan 船便 (ふなびん) adalah pos laut (lebih murah tapi lama).",
    distractorNote: "急いでいる (terburu-buru) menjadi kata kunci utama untuk memilih 航空便.",
  },
  // CHOUKAI (+4)
  {
    id: "jft-ck-8",
    section: "choukai",
    situation: "Pengumuman Peron Stasiun",
    audioScriptJa:
      "まもなく、3番線に東京行きの急行がまいります。なお、この電車は新宿には止まりませんのでご注意ください。",
    promptId: "Dengarkan pengumuman stasiun. Informasi mana yang BENAR?",
    options: [
      "Kereta ekspres tujuan Tokyo datang di peron 3 dan TIDAK berhenti di Shinjuku",
      "Kereta berhenti di semua stasiun termasuk Shinjuku",
      "Kereta datang di peron 4 tujuan Shinjuku",
      "Kereta dibatalkan karena hujan lebat",
    ],
    correctAnswer: "Kereta ekspres tujuan Tokyo datang di peron 3 dan TIDAK berhenti di Shinjuku",
    explanationId:
      "Audio menyebut 3番線 (peron 3), 東京行きの急行 (ekspres tujuan Tokyo), dan 新宿には止まりません (tidak berhenti di Shinjuku).",
    distractorNote: "Perhatikan kalimat negatif 止まりません (tidak berhenti).",
  },
  {
    id: "jft-ck-9",
    section: "choukai",
    situation: "Instruksi Senior di Gudang / Pabrik",
    audioScriptJa:
      "アリさん、この箱を2階の倉庫に運んでくれますか。あ、赤いシールが貼ってある箱は壊れやすいから、上に乗せないで下に置いてね。",
    promptId: "Bagaimana cara menaruh kotak yang memiliki stiker merah?",
    options: [
      "Taruh di bagian bawah, jangan ditumpuk di atas karena mudah pecah",
      "Taruh di paling atas supaya mudah dilihat",
      "Tinggalkan di lantai 1 saja",
      "Buang ke tempat sampah daur ulang",
    ],
    correctAnswer: "Taruh di bagian bawah, jangan ditumpuk di atas karena mudah pecah",
    explanationId:
      "壊れやすい (mudah pecah/rusak) → 上に乗せないで下に置いてね (jangan taruh di atas, letakkan di bawah).",
    distractorNote: "Kata kunci: 壊れやすい (こわれやすい = fragile) dan 下に置く (letakkan di bawah).",
  },
  {
    id: "jft-ck-10",
    section: "choukai",
    situation: "Telepon Perubahan Jadwal Shift Kerja",
    audioScriptJa:
      "もしもし、山田です。明日のシフトなんだけど、朝9時から15時までの予定だったよね。ごめん、人が足りなくて、10時から16時に変更してもいい？",
    promptId: "Jam kerja baru yang diminta atasan untuk besok adalah...",
    options: ["10:00 – 16:00", "09:00 – 15:00", "09:00 – 16:00", "10:00 – 15:00"],
    correctAnswer: "10:00 – 16:00",
    explanationId:
      "Jadwal awal 9:00–15:00 (予定だった), tetapi diubah (変更) menjadi 10時から16時 (10:00–16:00).",
    distractorNote: "Khas JFT-Basic Choukai: jadwal lama disebut dulu sebagai pengecoh, lalu diganti di akhir.",
  },
  {
    id: "jft-ck-11",
    section: "choukai",
    situation: "Penjelasan Apoteker tentang Cara Minum Obat",
    audioScriptJa:
      "白い薬は朝と夜、ご飯を食べた後に1錠ずつ飲んでください。黄色い薬は、熱が38度以上ある時だけ飲んでくださいね。",
    promptId: "Kapan pasien harus meminum obat berwarna KUNING?",
    options: [
      "Hanya saat demam 38°C atau lebih",
      "Setiap pagi dan malam setelah makan",
      "Sebelum makan siang setiap hari",
      "Sebelum tidur meski tidak demam",
    ],
    correctAnswer: "Hanya saat demam 38°C atau lebih",
    explanationId:
      "Obat putih (白い薬) diminum pagi & malam setelah makan, sedangkan obat kuning (黄色い薬) hanya diminum saat suhu ≥ 38°C (38度以上ある時だけ).",
    distractorNote: "Bedakan instruksi 2 benda (putih vs kuning) dan perhatikan 以上 (atau lebih).",
  },
  {
    id: "jft-ck-12",
    section: "choukai",
    situation: "Pengumuman Kereta di Peron Stasiun",
    audioScriptJa:
      "まもなく2番線に新宿行きの快速電車が参ります。この電車は中野、新宿の順に停まります。高円寺には停まりませんのでご注意ください。",
    promptId: "Dengarkan audio: Apa yang harus diperhatikan penumpang yang ingin turun di Stasiun Koenji (高円寺)?",
    options: [
      "Kereta cepat ini TIDAK berhenti di Koenji",
      "Kereta ini berangkat dari peron 1",
      "Kereta berhenti di semua stasiun termasuk Koenji",
      "Penumpang harus transit di Shinjuku dulu baru ke Nakano",
    ],
    correctAnswer: "Kereta cepat ini TIDAK berhenti di Koenji",
    explanationId:
      "Pengumuman menyatakan 高円寺には停まりませんのでご注意ください (harap diperhatikan kereta ini tidak berhenti di Koenji).",
    distractorNote: "快速電車 (かいそくでんしゃ = kereta cepat) melewatkan stasiun kecil; bedakan dengan 各駅停車 (kereta lokal).",
  },
  {
    id: "jft-ck-13",
    section: "choukai",
    situation: "Instruksi Pemilahan Sampah Apartemen",
    audioScriptJa:
      "ペットボトルは火曜日の朝8時までに出してください。出す前にキャップとラベルを取って、中を水で軽く洗ってから透明な袋に入れてくださいね。",
    promptId: "Apa yang HARUS dilakukan sebelum membuang botol plastik (ペットボトル)?",
    options: [
      "Melepas tutup dan label, membilas bagian dalam, lalu memasukkannya ke kantong transparan",
      "Membuangnya hari Senin malam bersama tutup dan labelnya",
      "Memasukkannya ke kantong hitam tanpa perlu dibilas",
      "Menaruhnya di depan pintu kantor pos sebelum jam 8 malam",
    ],
    correctAnswer:
      "Melepas tutup dan label, membilas bagian dalam, lalu memasukkannya ke kantong transparan",
    explanationId:
      "Instruksi menyebutkan: キャップとラベルを取って (lepas tutup & label), 中を水で軽く洗って (bilas dalam dengan air), 透明な袋に入れて (masukkan ke kantong transparan).",
    distractorNote: "Aturan pemilahan sampah (ゴミの分別) adalah topik super populer di JFT-Basic Choukai.",
  },
  {
    id: "jft-ck-14",
    section: "choukai",
    situation: "Pesan Suara di Kantor — Barang Tertinggal",
    audioScriptJa:
      "お疲れ様です、鈴木です。さっき会議室に青い傘を忘れてしまったみたいです。今は外回り中で戻れないので、見つかったら私の机の横に置いておいてもらえますか。",
    promptId: "Suzuki meminta rekan kerjanya melakukan apa jika payungnya ditemukan?",
    options: [
      "Meletakkannya di samping meja kerja Suzuki",
      "Mengantarkannya langsung ke lokasi dinas luar Suzuki",
      "Menitipkannya di resepsionis lantai 1",
      "Membawanya pulang sampai besok pagi",
    ],
    correctAnswer: "Meletakkannya di samping meja kerja Suzuki",
    explanationId:
      "Suzuki berkata: 見つかったら私の机の横に置いておいてもらえますか (jika ketemu, tolong letakkan di samping meja saya).",
    distractorNote: "外回り (そとまわり) berarti sedang tugas luar kantor, sehingga ia tidak bisa langsung kembali.",
  },
  {
    id: "jft-ck-15",
    section: "choukai",
    situation: "Pemesanan Tempat di Restoran lewat Telepon",
    audioScriptJa:
      "はい、居酒屋さくらでございます。今週の土曜日、夜7時から6名様ですね。申し訳ございません、6名様の個室はあいにく満席でして、テーブル席でしたらご用意できますが、いかがでしょうか。",
    promptId: "Berdasarkan jawaban staf restoran, kursi jenis apa yang masih tersedia untuk Sabtu malam jam 19.00?",
    options: [
      "Kursi meja biasa (テーブル席)",
      "Ruang privat (個室) untuk 6 orang",
      "Tidak ada kursi sama sekali karena penuh total",
      "Hanya tersedia untuk 2 orang di konter",
    ],
    correctAnswer: "Kursi meja biasa (テーブル席)",
    explanationId:
      "Ruang privat (個室) penuh (満席), tetapi kursi meja biasa masih bisa disiapkan (テーブル席でしたらご用意できます).",
    distractorNote: "あいにく (sayangnya) dan 満席 (penuh) adalah kata kunci penolakan halus dalam bahasa Jepang layanan.",
  },
  {
    id: "jft-ck-16",
    section: "choukai",
    situation: "Instruksi Keselamatan Kerja di Pabrik Makanan",
    audioScriptJa:
      "作業場に入る前に、まず帽子をかぶって髪の毛が出ないようにしてください。次に石けんで30秒以上手を洗って、最後にアルコールで消毒してから入ってください。",
    promptId: "Urutan langkah yang BENAR sebelum masuk ke ruang produksi adalah...",
    options: [
      "Pakai topi → cuci tangan pakai sabun ≥ 30 detik → disinfeksi alkohol",
      "Disinfeksi alkohol → pakai topi → cuci tangan pakai sabun",
      "Cuci tangan → masuk ruang produksi → pakai topi di dalam",
      "Pakai sarung tangan → disinfeksi alkohol → lepas topi",
    ],
    correctAnswer: "Pakai topi → cuci tangan pakai sabun ≥ 30 detik → disinfeksi alkohol",
    explanationId:
      "Perhatikan penanda urutan: まず帽子をかぶって (pertama pakai topi) → 次に石けんで30秒以上手を洗って (berikutnya cuci tangan sabun ≥ 30 detik) → 最後にアルコールで消毒 (terakhir disinfeksi alkohol).",
    distractorNote: "Kata urutan まず (pertama) → 次に (berikutnya) → 最後に (terakhir) wajib ditangkap di soal prosedur kerja SSW.",
  },
  // DOKKAI (+4)
  {
    id: "jft-dk-8",
    section: "dokkai",
    situation: "Nihongo Challenge N4 · Pengumuman Pemadaman Air Apartemen",
    contextJa:
      "【断水のお知らせ】\n水道工事のため、次の時間は水が出ません。\n日時：11月12日（木）13:00〜16:00\n※工事が終わった直後は赤い水が出ることがありますので、しばらく流してからお使いください。",
    promptId: "Apa yang harus dilakukan penghuni tepat setelah perbaikan pipa air selesai?",
    options: [
      "Mengalirkan air sebentar dulu sebelum dipakai karena mungkin keluar air kemerahan",
      "Segera memasak air tersebut untuk diminum",
      "Tidak boleh memakai air sampai besok pagi",
      "Menghubungi balai kota untuk melapor",
    ],
    correctAnswer: "Mengalirkan air sebentar dulu sebelum dipakai karena mungkin keluar air kemerahan",
    explanationId:
      "Catatan ※ menyatakan: 工事が終わった直後は赤い水が出ることがありますので、しばらく流してからお使いください (alirkan dulu sebentar sebelum dipakai).",
    distractorNote: "断水 (だんすい) = air mati / pemadaman air.",
  },
  {
    id: "jft-dk-9",
    section: "dokkai",
    situation: "Nihongo Challenge N4 · Papan Jam Buka Klinik",
    contextJa:
      "さくら内科クリニック\n診察時間：午前 9:00〜12:30 ／ 午後 15:00〜18:30\n休診日：水曜午後・土曜午後・日曜・祝日\n※初めての方は、受付終了の30分前までにお越しください。",
    promptId: "Pasien BARU ingin periksa pada hari Rabu. Kapan batas akhir ia harus datang?",
    options: [
      "Pukul 12:00 siang (karena Rabu sore tutup, dan pasien baru maks 30 menit sebelum tutup)",
      "Pukul 18:00 sore",
      "Pukul 12:30 siang tepat",
      "Hari Rabu tutup seharian",
    ],
    correctAnswer:
      "Pukul 12:00 siang (karena Rabu sore tutup, dan pasien baru maks 30 menit sebelum tutup)",
    explanationId:
      "Rabu sore tutup (水曜午後休診), jadi hanya buka pagi 9:00–12:30. Karena pasien baru harus datang 30 menit sebelum tutup (30分前まで), batasnya pukul 12:00.",
    distractorNote: "Ini tipe soal favorit JFT-Basic Dokkai: gabungkan jadwal tutup + syarat pasien baru!",
  },
  {
    id: "jft-dk-10",
    section: "dokkai",
    situation: "Email Undangan Orientasi Karyawan Baru",
    contextJa:
      "新入社員のみなさんへ\n明日の説明会は第2会議室（3階）で行います。開始は9:30ですが、資料を配りますので9:15までに集まってください。\n持ち物：筆記用具、社員証\n※ノートパソコンは会社で用意します。",
    promptId: "Barang apa yang TIDAK perlu dibawa sendiri oleh karyawan baru?",
    options: ["Laptop (ノートパソコン)", "Alat tulis (筆記用具)", "Kartu karyawan (社員証)", "Semua wajib dibawa"],
    correctAnswer: "Laptop (ノートパソコン)",
    explanationId:
      "Pada baris ※ tertulis: ノートパソコンは会社で用意します (laptop disediakan oleh perusahaan).",
    distractorNote: "筆記用具 (ひっきようぐ) = alat tulis (pulpen/pensil).",
  },
  {
    id: "jft-dk-11",
    section: "dokkai",
    situation: "Poster Kelas Bahasa Jepang Gratis Balai Kota",
    contextJa:
      "【市民日本語教室 参加者募集】\n対象：市内に住んでいる外国人、または市内で働いている外国人\n料金：無料（ただしテキスト代として最初だけ1,000円かかります）\n申込方法：市役所2階の国際交流課へ直接お越しください。",
    promptId: "Siapa yang boleh mendaftar dan berapa biayanya?",
    options: [
      "WNA yang tinggal atau bekerja di kota itu; kelas gratis tetapi bayar 1.000 yen di awal untuk buku",
      "Hanya WNA yang tinggal di kota itu; benar-benar 0 yen tanpa biaya apa pun",
      "Semua orang dari kota mana pun; mendaftar lewat email saja",
      "Bayar 1.000 yen setiap kali pertemuan",
    ],
    correctAnswer:
      "WNA yang tinggal atau bekerja di kota itu; kelas gratis tetapi bayar 1.000 yen di awal untuk buku",
    explanationId:
      "Syarat (対象): tinggal ATAU bekerja di kota tersebut (住んでいる、または働いている). Biaya (料金): gratis, namun ada biaya buku 1.000 yen sekali di awal (最初だけ1,000円).",
    distractorNote: "Perhatikan kata または (atau) dan 最初だけ (hanya di awal).",
  },
  ...JFT_PDF_PACK_VOCAB,
  ...JFT_PDF_PACK_KAIWA_DOKKAI,
  ...JFT_PDF_PACK2_VOCAB,
  ...JFT_PDF_PACK2_KAIWA_DOKKAI,
  ...JFT_PDF_PACK3,
  ...JFT_PDF_PACK4,
  ...JFT_DAILY_PRACTICE,
  ...PLUS_MOJI_GOI,
  ...PLUS_KAIWA,
  ...PLUS_CHOUKAI,
  ...PLUS_DOKKAI,
  ...JFT_LIFE,
];

export const JFT_PRACTICE_QUESTIONS = sourceQuestions.map(q => ({
  ...japaneseQuestion(q), competency: competencyFor(q),
}));
