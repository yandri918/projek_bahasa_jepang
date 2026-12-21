export type SswFieldId =
  | "perhotelan"
  | "kaigo"
  | "makanan"
  | "manufaktur"
  | "pertanian"
  | "kantor_it";

export interface SswFieldOption {
  id: SswFieldId;
  labelId: string;
  labelJa: string;
}

export interface MensetsuQuestion {
  id: string;
  order: number;
  category: string;
  questionJa: string;
  questionReading: string;
  questionId: string;
  etiquetteTip: string;
  sampleAnswerJa: string;
  sampleAnswerReading: string;
  sampleAnswerId: string;
}

export const SSW_FIELDS: SswFieldOption[] = [
  { id: "perhotelan", labelId: "Perhotelan (SSW 1/2)", labelJa: "宿泊（しゅくはく）" },
  { id: "kaigo", labelId: "Kaigo / Perawatan Lansia", labelJa: "介護（かいご）" },
  { id: "makanan", labelId: "Restoran & Pengolahan Makanan", labelJa: "外食・飲食料品製造" },
  { id: "manufaktur", labelId: "Manufaktur / Pabrik", labelJa: "素形材・産業機械・電気電子" },
  { id: "pertanian", labelId: "Pertanian & Peternakan", labelJa: "農業（のうぎょう）" },
  { id: "kantor_it", labelId: "Kantor / Engineer / IT", labelJa: "事務・エンジニア" },
];

export const MENSETSU_QUESTIONS: MensetsuQuestion[] = [
  {
    id: "mn-1",
    order: 1,
    category: "Perkenalan Diri (自己紹介)",
    questionJa: "それでは、自己紹介をお願いします。",
    questionReading: "それでは、じこしょうかい を おねがい します。",
    questionId: "Baiklah, silakan perkenalkan diri Anda.",
    etiquetteTip:
      "Awali dengan はじめまして, sebutkan nama, asal, usia/latar belakang singkat, lalu akhiri dengan よろしくお願いいたします sambil membungkuk ringan (ojigi).",
    sampleAnswerJa:
      "はじめまして。ディナと申します。インドネシアのジャカルタから参りました。日本語を毎日勉強しており、人と話すことが好きです。本日はよろしくお願いいたします。",
    sampleAnswerReading:
      "はじめまして。ディナ と もうします。インドネシア の ジャカルタ から まいりました。にほんご を まいにち べんきょう して おり、ひと と はなす こと が すき です。ほんじつ は よろしく おねがい いたします。",
    sampleAnswerId:
      "Perkenalkan, nama saya Dina. Saya berasal dari Jakarta, Indonesia. Saya belajar bahasa Jepang setiap hari dan senang berbicara dengan orang. Mohon bimbingannya hari ini.",
  },
  {
    id: "mn-2",
    order: 2,
    category: "Motivasi ke Jepang",
    questionJa: "どうして日本で働きたいのですか。",
    questionReading: "どうして にほん で はたらきたい のですか。",
    questionId: "Mengapa Anda ingin bekerja di Jepang?",
    etiquetteTip:
      "Hindari hanya menjawab soal gaji. Tekankan keinginan belajar etos kerja, teknologi/layanan Jepang, dan kontribusi nyata.",
    sampleAnswerJa:
      "日本の高い技術や丁寧なサービスを直接学び、自分のスキルを伸ばしたいと思ったからです。学んだことを活かして会社に貢献したいです。",
    sampleAnswerReading:
      "にほん の たかい ぎじゅつ や ていねいな サービス を ちょくせつ まなび、じぶん の スキル を のばしたい と おもった から です。まなんだ こと を いかして かいしゃ に こうけん したい です。",
    sampleAnswerId:
      "Karena saya ingin belajar langsung teknologi tinggi dan pelayanan teliti khas Jepang untuk mengembangkan keahlian saya, lalu berkontribusi bagi perusahaan.",
  },
  {
    id: "mn-3",
    order: 3,
    category: "Alasan Bidang Kerja (志望動機)",
    questionJa: "なぜこの仕事を選びましたか。",
    questionReading: "なぜ この しごと を えらびました か。",
    questionId: "Mengapa Anda memilih bidang pekerjaan ini?",
    etiquetteTip:
      "Hubungkan kekuatan pribadimu (teliti, ramah, kuat fisik, suka kerja tim) dengan kebutuhan bidang yang dilamar.",
    sampleAnswerJa:
      "人の役に立つ仕事にやりがいを感じるからです。体力と笑顔には自信があり、チームで協力しながら丁寧に仕事をしたいです。",
    sampleAnswerReading:
      "ひと の やく に たつ しごと に やりがい を かんじる から です。たいりょく と えがお に は じしん が あり、チーム で きょうりょく しながら ていねい に しごと を したい です。",
    sampleAnswerId:
      "Karena saya merasa pekerjaan yang bermanfaat bagi orang lain sangat bermakna. Saya percaya diri dengan stamina serta senyuman saya, dan ingin bekerja teliti bersama tim.",
  },
  {
    id: "mn-4",
    order: 4,
    category: "Kelebihan & Kekurangan (長所・短所)",
    questionJa: "あなたの長所と短所を教えてください。",
    questionReading: "あなた の ちょうしょ と たんしょ を おしえて ください。",
    questionId: "Tolong jelaskan kelebihan dan kekurangan Anda.",
    etiquetteTip:
      "Saat menyebut kekurangan (短所), selalu tambahkan upaya nyata yang sedang kamu lakukan untuk memperbaikinya!",
    sampleAnswerJa:
      "長所は時間を守り、最後まで諦めずに取り組むところです。短所は少し緊張しやすいところですが、事前にしっかり準備して落ち着いて行動するようにしています。",
    sampleAnswerReading:
      "ちょうしょ は じかん を まもり、さいご まで あきらめず に とりくむ ところ です。たんしょ は すこし きんちょう しやすい ところ ですが、じぜん に しっかり じゅんび して おちついて こうどう する ように して います。",
    sampleAnswerId:
      "Kelebihan saya adalah tepat waktu dan pantang menyerah hingga selesai. Kekurangan saya agak mudah gugup, tetapi saya mengatasinya dengan persiapan matang sebelumnya.",
  },
  {
    id: "mn-5",
    order: 5,
    category: "Menghadapi Kesulitan (報連相)",
    questionJa: "仕事で分からないことや困ったことがあったら、どうしますか。",
    questionReading: "しごと で わからない こと や こまった こと が あったら、どう します か。",
    questionId: "Jika ada hal yang tidak dipahami atau masalah di tempat kerja, apa yang Anda lakukan?",
    etiquetteTip:
      "Pewawancara Jepang sangat menghargai prinsip Horenso (報告 lapor, 連絡 kontak, 相談 konsultasi) daripada diam dan menebak sendiri.",
    sampleAnswerJa:
      "自分で勝手に判断せず、すぐに先輩や上司に報告・相談します。教えていただいたことはメモを取り、同じミスを繰り返さないようにします。",
    sampleAnswerReading:
      "じぶん で かって に はんだん せず、すぐ に せんぱい や じょうし に ほうこく・そうだん します。おしえて いただいた こと は メモ を とり、おなじ ミス を くりかえさない ように します。",
    sampleAnswerId:
      "Saya tidak memutuskan sendiri, melainkan segera melapor dan berkonsultasi kepada senior/atasan, lalu mencatatnya agar tidak mengulangi kesalahan yang sama.",
  },
  {
    id: "mn-6",
    order: 6,
    category: "Target Masa Depan",
    questionJa: "将来、日本でどんな目標がありますか。",
    questionReading: "しょうらい、にほん で どんな もくひょう が あります か。",
    questionId: "Apa target Anda di Jepang pada masa depan?",
    etiquetteTip:
      "Tunjukkan komitmen jangka panjang: menguasai pekerjaan, meningkatkan JLPT (mis. ke N3/N2), atau mengejar SSW 2.",
    sampleAnswerJa:
      "まずは今の仕事を早く覚え、先輩のように信頼されるスタッフになりたいです。同時に日本語もN3、N2とレベルアップし、長く日本で活躍したいです。",
    sampleAnswerReading:
      "まずは いま の しごと を はやく おぼえ、せんぱい の ように しんらい される スタッフ に なりたい です。どうじ に にほんご も N3、N2 と レベルアップ し、ながく にほん で かつやく したい です。",
    sampleAnswerId:
      "Pertama saya ingin cepat menguasai pekerjaan dan menjadi staf yang dipercaya seperti senior. Bersamaan dengan itu, saya ingin meningkatkan JLPT ke N3/N2 dan berkarya lama di Jepang.",
  },
  {
    id: "mn-7",
    order: 7,
    category: "Pertanyaan Balik (逆質問)",
    questionJa: "最後に、何か質問はありますか。",
    questionReading: "さいご に、なにか しつもん は あります か。",
    questionId: "Terakhir, apakah ada pertanyaan untuk kami?",
    etiquetteTip:
      "Jangan hanya menjawab ありません (tidak ada). Siapkan 1 pertanyaan positif tentang persiapan sebelum masuk kerja!",
    sampleAnswerJa:
      "はい、入社までに勉強しておいたほうがよい専門用語や、準備しておくべきことはありますでしょうか。",
    sampleAnswerReading:
      "はい、にゅうしゃ まで に べんきょう して おいた ほう が よい せんもんようご や、じゅんび して おく べき こと は あります でしょうか。",
    sampleAnswerId:
      "Ya, apakah ada istilah teknis yang sebaiknya saya pelajari atau hal yang perlu saya persiapkan sebelum mulai bekerja?",
  },
];
