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
