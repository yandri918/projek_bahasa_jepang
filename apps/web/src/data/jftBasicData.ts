import { coreQuestions } from "./jftCoreQuestions";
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
  ...coreQuestions,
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
