export type ResourceCategory =
  | "youtube-id"
  | "youtube-jp"
  | "reading-free"
  | "official-portal";

export interface ImmersionResource {
  id: string;
  name: string;
  handleOrDomain: string;
  url: string;
  category: ResourceCategory;
  levelTag: string;
  language: string;
  descriptionId: string;
  bestFor: string;
}

export const CATEGORY_LABELS: Record<ResourceCategory, string> = {
  "youtube-id": "YouTube Pengajar Indonesia",
  "youtube-jp": "YouTube Penutur Asli Jepang",
  "reading-free": "Buku Gratis & Berita Ringan",
  "official-portal": "Portal Resmi Ujian & Imigrasi",
};

export type VideoTopic =
  | "jft-basic"
  | "irodori"
  | "minna"
  | "choukai-n4"
  | "jlpt-n3"
  | "kaiwa-kerja"
  | "podcast-jp";

export interface CuratedYoutubeVideo {
  id: string;
  videoId: string;
  title: string;
  channelName: string;
  channelHandle: string;
  url: string;
  thumbnailUrl: string;
  duration: string;
  viewsLabel: string;
  topic: VideoTopic;
  levelTag: string;
}

export const VIDEO_TOPIC_LABELS: Record<VideoTopic, string> = {
  "jft-basic": "JFT-Basic A2",
  irodori: "Irodori A2",
  minna: "Minna no Nihongo",
  "choukai-n4": "Choukai JLPT N4",
  "jlpt-n3": "Bunpou JLPT N3",
  "kaiwa-kerja": "Kaiwa Kerja & 5S",
  "podcast-jp": "Podcast Jepang (N3–N1)",
};

export const IMMERSION_RESOURCES: ImmersionResource[] = [
  // YouTube Pengajar Indonesia
  {
    id: "yt-wagomu",
    name: "WaGoMu #JapaneseClass",
    handleOrDomain: "youtube.com/@WaGoMu",
    url: "https://www.youtube.com/@WaGoMu",
    category: "youtube-id",
    levelTag: "N5 – N4 · JFT-Basic",
    language: "Bahasa Indonesia",
    descriptionId:
      "Pembelajaran bahasa Jepang dari nol (Hiragana, Katakana, partikel, kosakata N5–N4) serta panduan persiapan JFT-Basic & kerja ke Jepang.",
    bestFor: "Pemula otodidak & persiapan JFT-Basic A2",
  },
  {
    id: "yt-mantappu",
    name: "Nihongo Mantappu",
    handleOrDomain: "youtube.com/@nihongomantappu",
    url: "https://www.youtube.com/@nihongomantappu",
    category: "youtube-id",
    levelTag: "N5 – N4 · Budaya",
    language: "Bahasa Indonesia & Jepang",
    descriptionId:
      "Vlog keseharian di Jepang, budaya hidup di Jepang, serta seri percakapan dan ungkapan dasar bahasa Jepang yang santai dan mudah diikuti.",
    bestFor: "Mengenal budaya Jepang & motivasi belajar harian",
  },
  {
    id: "yt-nassusensei",
    name: "Muzukashii Nihongo (Nassu Sensei)",
    handleOrDomain: "youtube.com/@nassusensei",
    url: "https://www.youtube.com/@nassusensei",
    category: "youtube-id",
    levelTag: "N5 – N3 · Otodidak",
    language: "Bahasa Indonesia",
    descriptionId:
      "Channel pengajar Indonesia (550K+ subscriber) dengan seri belajar otodidak dari Bab 1 hingga maraton 10 jam pola kalimat JLPT N3.",
    bestFor: "Belajar otodidak terstruktur dari nol sampai N3",
  },
  {
    id: "yt-ryusensei",
    name: "Ryu Sensei's Japanese Class",
    handleOrDomain: "youtube.com/@Ryusensei_id",
    url: "https://www.youtube.com/@Ryusensei_id",
    category: "youtube-id",
    levelTag: "N5 – N4 · Minna",
    language: "Bahasa Indonesia",
    descriptionId:
      "Pembahasan lengkap buku Minna no Nihongo bab demi bab (495K+ subscriber) dengan penjelasan tata bahasa dan contoh kalimat yang mudah dicerna.",
    bestFor: "Pendamping video untuk kurikulum Minna no Nihongo",
  },
  {
    id: "yt-yasashii",
    name: "Yasashii Nihongo",
    handleOrDomain: "youtube.com/@Yasashii.Nihongo39",
    url: "https://www.youtube.com/@Yasashii.Nihongo39",
    category: "youtube-id",
    levelTag: "A2 · Irodori & JFT",
    language: "Bahasa Indonesia",
    descriptionId:
      "Membahas tuntas buku Irodori Shokyuu 1 & 2 (A2) per bab secara rinci, sangat cocok untuk calon peserta JFT-Basic dan Tokutei Ginou.",
    bestFor: "Pendalaman buku Irodori A2 bab 1–18",
  },
  {
    id: "yt-nippontime",
    name: "Nippon Time",
    handleOrDomain: "youtube.com/@nippontime6991",
    url: "https://www.youtube.com/@nippontime6991",
    category: "youtube-id",
    levelTag: "JFT-Basic · N4 – N3",
    language: "Bahasa Indonesia",
    descriptionId:
      "Fokus pada pembahasan latihan soal JFT-Basic A2, rangkuman Irodori, latihan Choukai N4, serta pola kalimat wajib JLPT N3.",
    bestFor: "Drilling soal JFT-Basic & persiapan JLPT N4–N3",
  },
  {
    id: "yt-nihongoonlinegakkou",
    name: "Nihongo Online Gakkou",
    handleOrDomain: "youtube.com/@NihongoOnlineGakkou",
    url: "https://www.youtube.com/@NihongoOnlineGakkou",
    category: "youtube-id",
    levelTag: "N5 – N4 · Minna",
    language: "Bahasa Indonesia",
    descriptionId:
      "Penjelasan detail partikel dan pola dasar Minna no Nihongo langkah demi langkah untuk pemula.",
    bestFor: "Memahami partikel dasar & struktur kalimat awal",
  },
  {
    id: "yt-rikibahasajepang",
    name: "Riki Bahasa Jepang (JLPT & JFT)",
    handleOrDomain: "youtube.com/@riki.bahasajepang",
    url: "https://www.youtube.com/@riki.bahasajepang",
    category: "youtube-id",
    levelTag: "JFT-Basic · N3",
    language: "Bahasa Indonesia",
    descriptionId:
      "Video maraton bunpou & kosakata wajib hafal untuk JLPT N3 dan JFT-Basic, cocok untuk review cepat menjelang ujian.",
    bestFor: "Review maraton pola kalimat & kosakata ujian",
  },
  {
    id: "yt-mrdj",
    name: "Bahasa Jepang MrDJ",
    handleOrDomain: "youtube.com/@BahasaJepangMrDJ",
    url: "https://www.youtube.com/@BahasaJepangMrDJ",
    category: "youtube-id",
    levelTag: "Kaiwa Kerja · 5S · IM Japan",
    language: "Bahasa Indonesia",
    descriptionId:
      "Percakapan dunia kerja Jepang, istilah 5S pabrik (整理・整頓・清掃・清潔・躾), serta simulasi wawancara kerja perusahaan Jepang.",
    bestFor: "Persiapan wawancara kerja, IM Japan, & budaya pabrik",
  },
  {
    id: "yt-nihongonook",
    name: "The Nihongo Nook",
    handleOrDomain: "youtube.com/@TheNihongoNook",
    url: "https://www.youtube.com/@TheNihongoNook",
    category: "youtube-jp",
    levelTag: "N5 – N3 · Choukai",
    language: "Jepang & Inggris",
    descriptionId:
      "Simulasi latihan mendengar (Choukai) JLPT N5–N3 berdurasi penuh lengkap dengan kunci jawaban dan audio jernih.",
    bestFor: "Latihan intensif Choukai JLPT N4 & N3",
  },

  // YouTube Penutur Asli Jepang
  {
    id: "yt-comprehensible",
    name: "Comprehensible Japanese",
    handleOrDomain: "youtube.com/@ComprehensibleJapanese",
    url: "https://www.youtube.com/@ComprehensibleJapanese",
    category: "youtube-jp",
    levelTag: "N5 – N3",
    language: "Jepang Asli (Visual)",
    descriptionId:
      "Metode Comprehensible Input: bercerita dalam bahasa Jepang pelan disertai gambar/ilustrasi sehingga pemula bisa paham langsung tanpa terjemahan.",
    bestFor: "Melatih telinga (listening) dari level pemula",
  },
  {
    id: "yt-nihongonomori",
    name: "日本語の森 (Nihongo no Mori)",
    handleOrDomain: "youtube.com/@nihongonomori2013",
    url: "https://www.youtube.com/@nihongonomori2013",
    category: "youtube-jp",
    levelTag: "N3 – N1",
    language: "Jepang Asli",
    descriptionId:
      "Channel legendaris untuk persiapan JLPT N3, N2, hingga N1. Penjelasan bunpou, kosakata, dan perbedaan pola mirip sangat terstruktur.",
    bestFor: "Persiapan intensif JLPT N3, N2 & N1",
  },
  {
    id: "yt-sambonjuku",
    name: "Sambon Juku (三本塾)",
    handleOrDomain: "youtube.com/@SambonJuku",
    url: "https://www.youtube.com/@SambonJuku",
    category: "youtube-jp",
    levelTag: "N4 – N1",
    language: "Jepang Asli",
    descriptionId:
      "Guru penutur asli Jepang (Akira-sensei) menjelaskan nuansa tata bahasa, keigo, dan ungkapan alami dengan bahasa Jepang yang sangat jelas dan sopan.",
    bestFor: "Memahami nuansa halus Bunpou & percakapan sopan",
  },
  {
    id: "yt-mikureal",
    name: "Miku Real Japanese",
    handleOrDomain: "youtube.com/@mikurealjapanese",
    url: "https://www.youtube.com/@mikurealjapanese",
    category: "youtube-jp",
    levelTag: "N4 – N2",
    language: "Jepang & Inggris",
    descriptionId:
      "Latihan shadowing, percakapan alami sehari-hari, dan wawancara jalanan di Jepang untuk transisi dari bahasa buku teks ke bahasa nyata.",
    bestFor: "Latihan shadowing & berbicara alami",
  },
  {
    id: "yt-bitesize",
    name: "The Bite Size Japanese Podcast",
    handleOrDomain: "youtube.com/@BiteSizeJapanese",
    url: "https://www.youtube.com/@BiteSizeJapanese",
    category: "youtube-jp",
    levelTag: "N4 – N2",
    language: "Jepang Asli (Subtitle JP)",
    descriptionId:
      "Podcast pendek 10–15 menit tentang topik kehidupan nyata di Jepang dengan kecepatan natural, ideal didengarkan sambil beraktivitas.",
    bestFor: "Immersion audio harian (15 menit/hari)",
  },
  {
    id: "yt-harunonihongo",
    name: "Haru no Nihongo",
    handleOrDomain: "youtube.com/@harunonihongo",
    url: "https://www.youtube.com/@harunonihongo",
    category: "youtube-jp",
    levelTag: "N3 – N1 · Podcast",
    language: "Jepang Asli (Natural)",
    descriptionId:
      "Podcast bahasa Jepang natural oleh Haru-sensei (67K+ subscriber) membahas kehidupan sehari-hari, bahasa santai (tameguchi), dan obrolan panjang untuk melatih Choukai tingkat menengah–lanjut.",
    bestFor: "Latihan listening natural & transisi ke N3–N1",
  },

  // Bacaan & Buku Gratis
  {
    id: "read-irodori",
    name: "Irodori — Japan Foundation (PDF & Audio Resmi)",
    handleOrDomain: "irodori.jpf.go.jp",
    url: "https://www.irodori.jpf.go.jp/",
    category: "reading-free",
    levelTag: "A1 – A2 (JFT-Basic)",
    language: "Jepang & Indonesia",
    descriptionId:
      "Buku teks resmi GRATIS dari The Japan Foundation khusus kehidupan & kerja di Jepang (Starter A1, Elementary 1 & 2 A2) lengkap dengan audio MP3.",
    bestFor: "Referensi utama lulus JFT-Basic A2 & Tokutei Ginou",
  },
  {
    id: "read-nhk-easy",
    name: "NHK News Web Easy",
    handleOrDomain: "nhk.or.jp/news/easy",
    url: "https://www3.nhk.or.jp/news/easy/",
    category: "reading-free",
    levelTag: "N4 – N3",
    language: "Jepang (Furigana + Audio)",
    descriptionId:
      "Berita harian Jepang asli yang ditulis ulang memakai kosakata sederhana, dilengkapi furigana otomatis dan audio pembacaan berita.",
    bestFor: "Latihan Dokkai (membaca) & menambah kosakata berita",
  },
  {
    id: "read-tadoku",
    name: "Tadoku — Buku Cerita Gratis Berjenjang",
    handleOrDomain: "tadoku.org",
    url: "https://tadoku.org/japanese/free-books/",
    category: "reading-free",
    levelTag: "N5 – N3 (Level 0–5)",
    language: "Jepang (Ilustrasi)",
    descriptionId:
      "Koleksi buku cerita pendek bergambar gratis dari Level 0 (sangat dasar) hingga Level 5 untuk membiasakan membaca bahasa Jepang tanpa kamus.",
    bestFor: "Extensive reading (membaca santai tanpa stres)",
  },

  // Portal Resmi Ujian & Imigrasi
  {
    id: "portal-myjees",
    name: "MyJLPT (JEES) — Pendaftaran JLPT di Jepang",
    handleOrDomain: "my.jees-jlpt.jp",
    url: "https://my.jees-jlpt.jp/user/VCPGCLGN010.php",
    category: "official-portal",
    levelTag: "JLPT N5 – N1 (Jepang)",
    language: "Jepang / Inggris",
    descriptionId:
      "Portal resmi MyJLPT (JEES) untuk daftar akun MyJLPT ID, mendaftar ujian JLPT (Juli & Desember) di Jepang, dan cek hasil kelulusan.",
    bestFor: "Daftar ujian & cek hasil JLPT di Jepang",
  },
  {
    id: "portal-jlpt-id",
    name: "JLPT Online Indonesia — Pendaftaran JLPT di Indonesia",
    handleOrDomain: "jlptonline.or.id",
    url: "https://jlptonline.or.id/",
    category: "official-portal",
    levelTag: "JLPT N5 – N1 (Indonesia)",
    language: "Bahasa Indonesia",
    descriptionId:
      "Portal resmi pendaftaran ujian JLPT untuk lokasi tes di Indonesia (Jakarta, Bandung, Surabaya, Yogyakarta, Medan, dll.).",
    bestFor: "Daftar ujian JLPT di Indonesia",
  },
  {
    id: "portal-prometric",
    name: "Prometric — Pendaftaran JFT-Basic & SSW",
    handleOrDomain: "prometric-jp.com/ssw",
    url: "https://www.prometric-jp.com/ssw/",
    category: "official-portal",
    levelTag: "JFT-Basic · TG-1/TG-2",
    language: "Indonesia / Jepang",
    descriptionId:
      "Portal resmi pemesanan jadwal tes CBT JFT-Basic A2 serta berbagai ujian keterampilan Tokutei Ginou (SSW) di Indonesia dan Jepang.",
    bestFor: "Daftar ujian JFT-Basic & SSW secara resmi",
  },
  {
    id: "portal-isa",
    name: "Imigrasi Jepang (ISA) — Formulir Resmi SSW",
    handleOrDomain: "moj.go.jp/isa",
    url: "https://www.moj.go.jp/isa/applications/ssw/nyuukokukanri07_00018.html",
    category: "official-portal",
    levelTag: "Visa TG-1 & TG-2",
    language: "Jepang & Indonesia",
    descriptionId:
      "Daftar resmi seluruh formulir 参考様式 Tokutei Ginou (Word/PDF dwibahasa Jepang–Indonesia) langsung dari 出入国在留管理庁.",
    bestFor: "Verifikasi versi terbaru formulir Imigrasi Jepang",
  },
];

export const CURATED_YOUTUBE_VIDEOS: CuratedYoutubeVideo[] = [
  // JFT-Basic A2
  {
    id: "vid-jft-wagomu",
    videoId: "z05hTkqUZe0",
    title: "CARA LULUS Test JFT BASIC A2 Untuk Syarat VISA TOKUTEI GINOU",
    channelName: "WaGoMu #JapaneseClass",
    channelHandle: "@WaGoMu",
    url: "https://www.youtube.com/watch?v=z05hTkqUZe0",
    thumbnailUrl: "https://i.ytimg.com/vi/z05hTkqUZe0/hqdefault.jpg",
    duration: "33:00",
    viewsLabel: "199K views",
    topic: "jft-basic",
    levelTag: "JFT-Basic A2",
  },
  {
    id: "vid-jft-nippontime-1",
    videoId: "KEI5ptPYSGc",
    title: "Pembahasan dan Penjelasan Latihan Soal JFT-Basic Part 1",
    channelName: "Nippon Time",
    channelHandle: "@nippontime6991",
    url: "https://www.youtube.com/watch?v=KEI5ptPYSGc",
    thumbnailUrl: "https://i.ytimg.com/vi/KEI5ptPYSGc/hqdefault.jpg",
    duration: "1:03:54",
    viewsLabel: "73K views",
    topic: "jft-basic",
    levelTag: "JFT-Basic A2",
  },
  {
    id: "vid-jft-nippontime-2",
    videoId: "j7AYzqpMV44",
    title: "Pembahasan dan Penjelasan Latihan Soal JFT-Basic A2 Part 2",
    channelName: "Nippon Time",
    channelHandle: "@nippontime6991",
    url: "https://www.youtube.com/watch?v=j7AYzqpMV44",
    thumbnailUrl: "https://i.ytimg.com/vi/j7AYzqpMV44/hqdefault.jpg",
    duration: "53:50",
    viewsLabel: "36K views",
    topic: "jft-basic",
    levelTag: "JFT-Basic A2",
  },
  {
    id: "vid-jft-arassy",
    videoId: "8vd7neH-9aA",
    title: "Prediksi & Latihan Soal JFT-Basic A2 + Pembahasan Lengkap",
    channelName: "Arassy sensei",
    channelHandle: "@arassysensei",
    url: "https://www.youtube.com/watch?v=8vd7neH-9aA",
    thumbnailUrl: "https://i.ytimg.com/vi/8vd7neH-9aA/hqdefault.jpg",
    duration: "15:40",
    viewsLabel: "11K views",
    topic: "jft-basic",
    levelTag: "JFT-Basic A2",
  },

  // Irodori A2
  {
    id: "vid-irodori-bab1",
    videoId: "jvAfpUkbDzw",
    title: "IRODORI A2 (1) - Bab 1 - 日本ではたらいています",
    channelName: "Yasashii Nihongo",
    channelHandle: "@Yasashii.Nihongo39",
    url: "https://www.youtube.com/watch?v=jvAfpUkbDzw",
    thumbnailUrl: "https://i.ytimg.com/vi/jvAfpUkbDzw/hqdefault.jpg",
    duration: "48:44",
    viewsLabel: "22K views",
    topic: "irodori",
    levelTag: "Irodori A2-1",
  },
  {
    id: "vid-irodori-bab5",
    videoId: "2_boH2NUYC8",
    title: "IRODORI A2 (1) - Bab 5 - わたしのまち (Kota Saya)",
    channelName: "Yasashii Nihongo",
    channelHandle: "@Yasashii.Nihongo39",
    url: "https://www.youtube.com/watch?v=2_boH2NUYC8",
    thumbnailUrl: "https://i.ytimg.com/vi/2_boH2NUYC8/hqdefault.jpg",
    duration: "43:50",
    viewsLabel: "8.4K views",
    topic: "irodori",
    levelTag: "Irodori A2-1",
  },
  {
    id: "vid-irodori-250verb",
    videoId: "4MFlSN4-NC8",
    title: "Full Kumpulan 250 Kata Kerja A2 - Persiapan Ujian JFT-Basic",
    channelName: "Puput Sensei",
    channelHandle: "@PuputSensei",
    url: "https://www.youtube.com/watch?v=4MFlSN4-NC8",
    thumbnailUrl: "https://i.ytimg.com/vi/4MFlSN4-NC8/hqdefault.jpg",
    duration: "35:31",
    viewsLabel: "13K views",
    topic: "irodori",
    levelTag: "Kosakata A2",
  },
  {
    id: "vid-irodori-shokyuu2",
    videoId: "VArm79jQpGA",
    title: "Rangkuman Buku Irodori Shokyuu 2 A2 Bab 1 - Persiapan JFT-Basic",
    channelName: "Nippon Time",
    channelHandle: "@nippontime6991",
    url: "https://www.youtube.com/watch?v=VArm79jQpGA",
    thumbnailUrl: "https://i.ytimg.com/vi/VArm79jQpGA/hqdefault.jpg",
    duration: "18:47",
    viewsLabel: "11K views",
    topic: "irodori",
    levelTag: "Irodori A2-2",
  },

  // Minna no Nihongo
  {
    id: "vid-minna-ryu",
    videoId: "wNQWL9zNW9k",
    title: "Belajar Bahasa Jepang – Bab 1 Minna no Nihongo",
    channelName: "Ryu Sensei's Japanese Class",
    channelHandle: "@Ryusensei_id",
    url: "https://www.youtube.com/watch?v=wNQWL9zNW9k",
    thumbnailUrl: "https://i.ytimg.com/vi/wNQWL9zNW9k/hqdefault.jpg",
    duration: "14:49",
    viewsLabel: "1.79M views",
    topic: "minna",
    levelTag: "JLPT N5 · Bab 1",
  },
  {
    id: "vid-minna-nassu",
    videoId: "lrhkh5WPfy8",
    title: "BAB 1 - Belajar Bahasa Jepang Secara Otodidak",
    channelName: "Muzukashii Nihongo",
    channelHandle: "@nassusensei",
    url: "https://www.youtube.com/watch?v=lrhkh5WPfy8",
    thumbnailUrl: "https://i.ytimg.com/vi/lrhkh5WPfy8/hqdefault.jpg",
    duration: "16:41",
    viewsLabel: "228K views",
    topic: "minna",
    levelTag: "JLPT N5 · Bab 1",
  },
  {
    id: "vid-minna-gakkou",
    videoId: "Ax0Wko5xl28",
    title: "BAB 1 Minna no Nihongo || Partikel は, です, じゃありません & か",
    channelName: "Nihongo Online Gakkou",
    channelHandle: "@NihongoOnlineGakkou",
    url: "https://www.youtube.com/watch?v=Ax0Wko5xl28",
    thumbnailUrl: "https://i.ytimg.com/vi/Ax0Wko5xl28/hqdefault.jpg",
    duration: "18:35",
    viewsLabel: "224K views",
    topic: "minna",
    levelTag: "JLPT N5 · Partikel",
  },
  {
    id: "vid-minna-manabu",
    videoId: "KbMdQyiz9pM",
    title: "Belajar Bahasa Jepang dari Nol! Minna no Nihongo Bab 1 (Perkenalan Diri)",
    channelName: "manabudesu",
    channelHandle: "@manabudesu",
    url: "https://www.youtube.com/watch?v=KbMdQyiz9pM",
    thumbnailUrl: "https://i.ytimg.com/vi/KbMdQyiz9pM/hqdefault.jpg",
    duration: "15:50",
    viewsLabel: "20K views",
    topic: "minna",
    levelTag: "JLPT N5 · Bab 1",
  },

  // Choukai N4
  {
    id: "vid-choukai-nook-1",
    videoId: "7vv2YNmlROc",
    title: "JLPT N4 Japanese Listening Practice Test with Answers (ちょうかい)",
    channelName: "The Nihongo Nook",
    channelHandle: "@TheNihongoNook",
    url: "https://www.youtube.com/watch?v=7vv2YNmlROc",
    thumbnailUrl: "https://i.ytimg.com/vi/7vv2YNmlROc/hqdefault.jpg",
    duration: "36:02",
    viewsLabel: "420K views",
    topic: "choukai-n4",
    levelTag: "JLPT N4 · Choukai",
  },
  {
    id: "vid-choukai-vireak",
    videoId: "AqKtZYmsyCk",
    title: "N4 Japanese Listening Practice | 日本語 聴解練習 | With Answers",
    channelName: "Vireak JP Study",
    channelHandle: "@VireakJP-h8q",
    url: "https://www.youtube.com/watch?v=AqKtZYmsyCk",
    thumbnailUrl: "https://i.ytimg.com/vi/AqKtZYmsyCk/hqdefault.jpg",
    duration: "29:59",
    viewsLabel: "55K views",
    topic: "choukai-n4",
    levelTag: "JLPT N4 · Choukai",
  },
  {
    id: "vid-choukai-nippontime",
    videoId: "7--yDgWK3-c",
    title: "Latihan Choukai JLPT N4 Lengkap dengan Pembahasan",
    channelName: "Nippon Time",
    channelHandle: "@nippontime6991",
    url: "https://www.youtube.com/watch?v=7--yDgWK3-c",
    thumbnailUrl: "https://i.ytimg.com/vi/7--yDgWK3-c/hqdefault.jpg",
    duration: "42:10",
    viewsLabel: "25K views",
    topic: "choukai-n4",
    levelTag: "JLPT N4 · Choukai",
  },

  // JLPT N3 Bunpou
  {
    id: "vid-n3-nippontime",
    videoId: "LWEDEYCeAOc",
    title: "20 Pola Kalimat Wajib JLPT N3 — Pembahasan dengan Contoh Kalimat",
    channelName: "Nippon Time",
    channelHandle: "@nippontime6991",
    url: "https://www.youtube.com/watch?v=LWEDEYCeAOc",
    thumbnailUrl: "https://i.ytimg.com/vi/LWEDEYCeAOc/hqdefault.jpg",
    duration: "38:58",
    viewsLabel: "270K views",
    topic: "jlpt-n3",
    levelTag: "JLPT N3 · Bunpou",
  },
  {
    id: "vid-n3-riki-maraton",
    videoId: "MCAMn98YyH0",
    title: "JLPT N3 Bunpou Maraton Lengkap (Week 1–6) — 6 Jam Review Ujian",
    channelName: "Riki Bahasa Jepang (JLPT & JFT)",
    channelHandle: "@riki.bahasajepang",
    url: "https://www.youtube.com/watch?v=MCAMn98YyH0",
    thumbnailUrl: "https://i.ytimg.com/vi/MCAMn98YyH0/hqdefault.jpg",
    duration: "6:34:38",
    viewsLabel: "57K views",
    topic: "jlpt-n3",
    levelTag: "JLPT N3 · Maraton",
  },
  {
    id: "vid-n3-nassu-10h",
    videoId: "wwnMmW7pi1s",
    title: "Pola Kalimat JLPT N3 Super Lengkap 10 Jam (Part 1/2)",
    channelName: "Muzukashii Nihongo",
    channelHandle: "@nassusensei",
    url: "https://www.youtube.com/watch?v=wwnMmW7pi1s",
    thumbnailUrl: "https://i.ytimg.com/vi/wwnMmW7pi1s/hqdefault.jpg",
    duration: "10:33:20",
    viewsLabel: "15K views",
    topic: "jlpt-n3",
    levelTag: "JLPT N3 · Komplet",
  },

  // Kaiwa Kerja & 5S
  {
    id: "vid-kerja-5s",
    videoId: "7JKosy4KjEs",
    title: "Percakapan Bahasa Jepang (日本語会話) — 5S (整理・整頓・清掃・清潔・躾)",
    channelName: "Bahasa Jepang MrDJ",
    channelHandle: "@BahasaJepangMrDJ",
    url: "https://www.youtube.com/watch?v=7JKosy4KjEs",
    thumbnailUrl: "https://i.ytimg.com/vi/7JKosy4KjEs/hqdefault.jpg",
    duration: "14:09",
    viewsLabel: "238K views",
    topic: "kaiwa-kerja",
    levelTag: "Kerja Jepang · 5S",
  },
  {
    id: "vid-kerja-kiara",
    videoId: "hKNCiCy8qAA",
    title: "Obrolan Sehari-hari Bahasa Jepang Mudah Dipraktikkan (Magang & Kerja)",
    channelName: "Kiara chan",
    channelHandle: "@kiarachan27",
    url: "https://www.youtube.com/watch?v=hKNCiCy8qAA",
    thumbnailUrl: "https://i.ytimg.com/vi/hKNCiCy8qAA/hqdefault.jpg",
    duration: "11:04",
    viewsLabel: "68K views",
    topic: "kaiwa-kerja",
    levelTag: "Kaiwa · Magang",
  },
  {
    id: "vid-kerja-kaigo",
    videoId: "rvraq-3oRKI",
    title: "Kaiwa Kaigo — Percakapan Sehari-hari Perawatan Lansia di Jepang Ep. 1",
    channelName: "Kolaka Japan",
    channelHandle: "@KolakaJapan",
    url: "https://www.youtube.com/watch?v=rvraq-3oRKI",
    thumbnailUrl: "https://i.ytimg.com/vi/rvraq-3oRKI/hqdefault.jpg",
    duration: "03:44",
    viewsLabel: "30K views",
    topic: "kaiwa-kerja",
    levelTag: "SSW Kaigo",
  },
  {
    id: "vid-kerja-wawancara",
    videoId: "VcrCjdyyBbg",
    title: "Percakapan Bahasa Jepang — Persiapan Wawancara Kerja di Perusahaan Jepang",
    channelName: "Bahasa Jepang MrDJ",
    channelHandle: "@BahasaJepangMrDJ",
    url: "https://www.youtube.com/watch?v=VcrCjdyyBbg",
    thumbnailUrl: "https://i.ytimg.com/vi/VcrCjdyyBbg/hqdefault.jpg",
    duration: "13:48",
    viewsLabel: "2.6K views",
    topic: "kaiwa-kerja",
    levelTag: "Wawancara Kerja",
  },

  // Podcast Jepang (N3–N1) — Haru no Nihongo
  {
    id: "vid-haru-tameguchi",
    videoId: "m85TzAJeyTQ",
    title: "日本人は友達とどう話す？自然なタメ口を学ぼう！｜日本語ポッドキャスト (N2–N1)",
    channelName: "Haru no Nihongo",
    channelHandle: "@harunonihongo",
    url: "https://www.youtube.com/watch?v=m85TzAJeyTQ",
    thumbnailUrl: "https://i.ytimg.com/vi/m85TzAJeyTQ/hqdefault.jpg",
    duration: "28:11",
    viewsLabel: "10K views",
    topic: "podcast-jp",
    levelTag: "JLPT N2–N1 · Tameguchi",
  },
  {
    id: "vid-haru-1hour",
    videoId: "9FrreQ-WrmQ",
    title: "自分のこと好きですか？自己肯定感と生きやすさ｜1 Hour Japanese Podcast (N3–N1)",
    channelName: "Haru no Nihongo",
    channelHandle: "@harunonihongo",
    url: "https://www.youtube.com/watch?v=9FrreQ-WrmQ",
    thumbnailUrl: "https://i.ytimg.com/vi/9FrreQ-WrmQ/hqdefault.jpg",
    duration: "59:20",
    viewsLabel: "57K views",
    topic: "podcast-jp",
    levelTag: "JLPT N3–N1 · 1 Jam",
  },
  {
    id: "vid-haru-kuse",
    videoId: "84Rslfl5WVU",
    title: "変な癖、ありますか？日常の癖やこだわり｜日本語ポッドキャスト",
    channelName: "Haru no Nihongo",
    channelHandle: "@harunonihongo",
    url: "https://www.youtube.com/watch?v=84Rslfl5WVU",
    thumbnailUrl: "https://i.ytimg.com/vi/84Rslfl5WVU/hqdefault.jpg",
    duration: "39:34",
    viewsLabel: "26K views",
    topic: "podcast-jp",
    levelTag: "Podcast Natural",
  },
  {
    id: "vid-haru-oya",
    videoId: "dVNJ8t-xSVY",
    title: "親はいつの間にか年を取る。今できることを考えた｜日本語ポッドキャスト",
    channelName: "Haru no Nihongo",
    channelHandle: "@harunonihongo",
    url: "https://www.youtube.com/watch?v=dVNJ8t-xSVY",
    thumbnailUrl: "https://i.ytimg.com/vi/dVNJ8t-xSVY/hqdefault.jpg",
    duration: "39:05",
    viewsLabel: "20K views",
    topic: "podcast-jp",
    levelTag: "Podcast N3–N1",
  },
];
