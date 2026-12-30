import appliedCases from "./sswFoodCases.json";
import { tg1Bank, type AdditionalPackId } from "./sswTg1Applied";
import { FOOD_BANK_ALL } from "./sswFoodBank";

const applied = tg1Bank("fp", 6, appliedCases);

export type FoodPackId = AdditionalPackId<"fp"> | "fp1" | "fp2" | "fp3" | "fp4" | "fp5" | "fp6";

export interface FoodChapter {
  id: string;
  code: string;
  titleId: string;
  titleJa: string;
  reading: string;
  summaryId: string;
  sections: Array<{
    heading: string;
    points: string[];
  }>;
  examTipId: string;
}

export interface FoodMetricRow {
  topic: string;
  standard: string;
  detail: string;
}

export interface FoodVocabItem {
  id: string;
  ja: string;
  reading: string;
  romaji: string;
  meaningId: string;
  category: "higiene" | "haccp" | "k3" | "pabrik";
  usageId: string;
}

export interface FoodQuestion {
  id: string;
  packId: FoodPackId;
  subTopic: string;
  questionJa: string;
  questionId: string;
  options: Array<{ key: "A" | "B" | "C" | "D"; textJa: string; textId: string }>;
  correctKey: "A" | "B" | "C" | "D";
  explanationId: string;
}

export const FOOD_OFFICIAL_PDFS = [
  {
    id: "otaff-food-id-2026",
    title: "Buku Teks Resmi OTAFF Pengolahan Makanan SSW 1 (Indonesia · 2026)",
    subtitle: "飲食料品製造業 · Edisi final terbaru resmi OTAFF Jepang",
    sizeLabel: "2.9 MB",
    url: "https://otaff.or.jp/tokutei/wp-content/uploads/2026/04/%E3%82%A4%E3%83%B3%E3%83%89%E3%83%8D%E3%82%B7%E3%82%A2%E8%AA%9E_138598%EF%BC%88%E5%8E%9F%E7%A8%BF%EF%BC%89_%E6%96%B01%E5%8F%B7%E5%AD%A6%E7%BF%92%E3%83%86%E3%82%AD%E3%82%B9%E3%83%88%E6%9C%80%E7%B5%82%E7%89%88.pdf",
    highlight: true,
  },
  {
    id: "otaff-food-jp-2026",
    title: "Buku Teks Resmi OTAFF Pengolahan Makanan (Jepang Ver 5.1 · 2026)",
    subtitle: "2026特定技能1号テキスト Ver5.1 · Referensi istilah Kanji asli",
    sizeLabel: "8.8 MB",
    url: "https://otaff.or.jp/tokutei/wp-content/uploads/2026/05/2026%E7%89%B9%E5%AE%9A%E6%8A%80%E8%83%BD1%E5%8F%B7%E3%83%86%E3%82%AD%E3%82%B9%E3%83%88Ver5.1-0518%EF%BC%88%E5%8A%B4%E5%83%8D%E5%AE%89%E5%85%A8%E5%8B%95%E7%94%BB%E3%83%AA%E3%83%B3%E3%82%AF%E8%BF%BD%E5%8A%A0%EF%BC%89.pdf",
  },
];

export const FOOD_EXAM_PACKS: Array<{
  id: FoodPackId;
  code: string;
  group: string;
  label: string;
  desc: string;
}> = [
  { id: "fp1", code: "Paket 1", group: "Keracunan Pangan", label: "Bakteri, Virus, Jamur & Suhu", desc: "3 prinsip keracunan, infeksi vs toksin, spora, Norovirus & zona bahaya" },
  { id: "fp2", code: "Paket 2", group: "Higiene & 5S", label: "Baju Kerja, Cuci Tangan & 5S", desc: "Aturan seragam, roller/air shower, toilet, zona bersih-kotor & 5S" },
  { id: "fp3", code: "Paket 3", group: "HACCP & Mutu", label: "7 Prinsip HACCP, FIFO & Benda Asing", desc: "3 bahaya HACCP, CCP/CL, verifikasi, sampel arsip, FIFO & benda asing" },
  { id: "fp4", code: "Paket 4", group: "Alergen & Kimia", label: "Alergen, Kontaminasi Silang & Food Defense", desc: "8 alergen wajib, cegah kontaminasi silang, hipoklorit & Food Defense" },
  { id: "fp5", code: "Paket 5", group: "K3 & Hitungan", label: "Keselamatan Mesin, K3 & Hitung Resep", desc: "Kecelakaan terjepit/terpeleset, forklift, heatstroke & hitung bahan" },
  { id: "fp6", code: "Paket 6", group: "Bahasa Jepang", label: "Kosakata & Kalimat Ujian OTAFF JP", desc: "25 soal istilah Kanji & situasi kerja berbahasa Jepang + audio" },
  ...applied.packs,
];

export const FOOD_KEY_METRICS: FoodMetricRow[] = [
  { topic: "Zona Bahaya Pertumbuhan Mikroba", standard: "10°C – 60°C (puncak 30–40°C)", detail: "Hindari menyimpan bahan pada suhu kamar; simpan ≤ 10°C atau ≥ 60°C" },
  { topic: "Pemanasan Bakteri Keracunan Umum", standard: "Suhu inti ≥ 75°C selama ≥ 1 menit", detail: "Membunuh sebagian besar bakteri seperti E. coli, Salmonella, Campylobacter" },
  { topic: "Pemanasan Norovirus (Kerang Bivalvia)", standard: "Suhu inti 85–90°C selama ≥ 90 detik", detail: "Norovirus lebih tahan panas dibanding bakteri umum" },
  { topic: "Bakteri Pembentuk Spora (Gahoukin)", standard: "Tahan meski > 100°C", detail: "Contoh: Clostridium botulinum, C. perfringens, Bacillus cereus → wajib dinginkan cepat!" },
  { topic: "Suhu Penyimpanan UU Sanitasi Pangan", standard: "Freezer ≤ -15°C · Kulkas ≤ 10°C", detail: "Khusus daging mentah & hasil laut segar wajib disimpan ≤ 4°C" },
  { topic: "Larutan Natrium Hipoklorit (Sanitasi)", standard: "100 – 200 ppm", detail: "Dipakai untuk disinfeksi peralatan & permukaan; bilas sesuai prosedur" },
  { topic: "3 Prinsip Pencegahan Keracunan", standard: "つけない · ふやさない · やっつける", detail: "Jangan menempelkan · Jangan memperbanyak · Basmi/bunuh" },
  { topic: "HACCP (Prinsip & Bahaya)", standard: "7 Prinsip · 3 Faktor Bahaya", detail: "Bahaya Biologis, Bahaya Kimia, & Bahaya Fisik" },
];

export const FOOD_CHAPTERS: FoodChapter[] = [
  {
    id: "fd-ch1",
    code: "Bab 1",
    titleId: "Dasar Keamanan Pangan & Pencegahan Keracunan Makanan",
    titleJa: "食品安全と食中毒防止の基礎",
    reading: "しょくひんあんぜんとしょくちゅうどくぼうしのきそ",
    summaryId:
      "Mengapa keamanan pangan wajib dijaga, 3 prinsip pencegahan keracunan makanan, jenis bakteri (infeksi, toksin, pembentuk spora), Norovirus, jamur, serta standar suhu penyimpanan & pemanasan.",
    sections: [
      {
        heading: "1. Pengertian & 3 Prinsip Pencegahan Keracunan",
        points: [
          "Keracunan makanan (shokuchuudoku) adalah gangguan kesehatan akibat mengonsumsi makanan/minuman yang mengandung mikroorganisme berbahaya atau zat kimia beracun. Tujuannya membuat makanan aman agar konsumen merasa tenang (anshin) dan bebas gangguan kesehatan.",
          "3 Prinsip Pencegahan Keracunan Bakteri: (1) Tsukenai (つけない — jangan menempelkan: cuci tangan & sanitasi), (2) Fuyasanai (ふやさない — jangan memperbanyak: kontrol suhu dingin/panas & cepat dinginkan), (3) Yattsukeru / Korosu (やっつける — basmi: panaskan suhu & waktu tepat serta disinfeksi).",
          "3 Syarat Pertumbuhan Mikroorganisme: Suhu yang sesuai (zona bahaya 10–60°C, paling cepat 30–40°C), Air/kelembapan, dan Nutrisi.",
        ],
      },
      {
        heading: "2. Jenis Patogen: Infeksi, Toksin, Spora & Virus",
        points: [
          "Keracunan Tipe Infeksi (bakteri masuk ke perut lalu berkembang biak): E. coli O157 (腸管出血性大腸菌), Campylobacter (banyak pada daging ayam mentah), Salmonella (telur ayam & daging), Vibrio parahaemolyticus (ikan laut/sashimi).",
          "Keracunan Tipe Toksin (bakteri menghasilkan racun di makanan sebelum dimakan): Staphylococcus aureus (黄色ブドウ球菌 — berasal dari luka di tangan manusia!), Bacillus cereus, Clostridium botulinum.",
          "Bakteri Pembentuk Spora (芽胞菌 / gahoukin seperti C. botulinum, C. perfringens, B. cereus) tidak mati meski dipanaskan 100°C → cegah dengan pendinginan cepat dan kontrol suhu!",
          "Norovirus (ノロウイルス): penyebab utama dari kerang bivalvia (二枚貝) & tangan pekerja terinfeksi; gejala diare, muntah, sakit perut, demam; nonaktifkan dengan suhu inti 85–90°C minimal 90 detik.",
          "Jamur/Kapang (カビ) termasuk mikroorganisme yang tumbuh subur di suhu & kelembapan tinggi (高温多湿); cegah dengan cuci bahan baku bersih dan simpan di suhu rendah/kering.",
        ],
      },
      {
        heading: "3. Standar Suhu UU Sanitasi Pangan Jepang",
        points: [
          "Pemanasan bakteri keracunan umum: suhu inti makanan ≥ 75°C minimal 1 menit. Jika suhu/waktu produksi tidak tercapai, WAJIB hentikan produksi dan lapor penanggung jawab.",
          "Penyimpanan menurut UU Sanitasi Pangan: Freezer (冷凍庫) ≤ -15°C, Kulkas (冷蔵庫) ≤ 10°C, khusus daging mentah & hasil laut (食肉・魚介類) ≤ 4°C.",
          "Metode pendinginan utama di pabrik makanan: pendinginan udara dingin (風冷) dan pendinginan air dingin (冷水) agar makanan cepat melewati zona bahaya.",
        ],
      },
    ],
    examTipId:
      "Soal OTAFF sangat sering membedakan suhu inti bakteri umum (75°C · 1 menit) vs Norovirus (85–90°C · 90 detik), serta kulkas (≤ 10°C), freezer (≤ -15°C), dan daging/ikan (≤ 4°C)!",
  },
  {
    id: "fd-ch2",
    code: "Bab 2",
    titleId: "Higiene Umum, Pakaian Kerja, 5S & Sanitasi Pabrik",
    titleJa: "一般衛生管理・服装・5S活動",
    reading: "いっぱんえいせいかんり・ふくそう・ごえすかつどう",
    summaryId:
      "Aturan seragam & kebersihan pribadi pekerja pabrik makanan, prosedur masuk ruang produksi, pemisahan zona tercemar vs bersih, pengelolaan toilet & sampah, serta implementasi 5S.",
    sections: [
      {
        heading: "1. Kesehatan Pribadi & Aturan Seragam Kerja",
        points: [
          "Jika sakit perut, diare, demam, terluka di tangan, atau orang serumah terinfeksi penyakit menular (mis. COVID-19/Norovirus), WAJIB melapor ke penanggung jawab sebelum bekerja dan ikuti instruksi (jangan masuk produksi diam-diam).",
          "Seragam pabrik makanan (作業服): selalu bersih, TANPA saku luar dan TANPA kancing luar, ujung baju atasan dimasukkan ke dalam celana. Dilarang memakai jam tangan, cincin, perhiasan, kuteks, parfum, atau membawa barang pribadi/pisau di saku.",
          "Dilarang melilitkan handuk/dasi di leher (rawan terlilit mesin). Kenakan hairnet menutupi seluruh rambut & telinga, masker, dan ganti sepatu luar dengan sepatu kerja khusus.",
        ],
      },
      {
        heading: "2. Prosedur Masuk Ruang Produksi, Toilet & Zona",
        points: [
          "Sebelum masuk area produksi: bersihkan rambut & debu dengan roller perekat (粘着ローラー) dan air shower (エアーシャワー), lalu cuci tangan dengan sabun dan disinfeksi alkohol.",
          "Saat ke toilet: lepas baju kerja/celemek sesuai aturan pabrik; toilet karyawan dipisah dari tamu luar. Setelah dari toilet wajib cuci tangan dengan sabun + alkohol; DILARANG menyeka tangan basah ke baju kerja!",
          "Bedakan tegas Zona Tercemar (汚染区 — penerimaan bahan mentah) dan Zona Bersih/Non-tercemar (非汚染区 — pemasakan/pengemasan). Jangan sentuh rambut/hidung saat bekerja.",
        ],
      },
      {
        heading: "3. Aktivitas 5S, Sampah, & Pembersihan Pasca Kerja",
        points: [
          "5S Pabrik: Seiri (整理 — pilah & buang yang tidak perlu), Seiton (整頓 — rapikan & tentukan tempat agar mudah diambil), Seisou (清掃 — bersihkan), Seiketsu (清潔 — jaga kondisi bersih), Shitsuke (躾 — biasakan patuh aturan). Seiri meningkatkan efisiensi kerja dan menurunkan risiko terpeleset/jatuh.",
          "Tempat sampah: harus bertutup, diletakkan jauh dari area produksi, tidak langsung menyentuh lantai (cegah kotoran menumpuk, bau & serangga), dan dibersihkan berkala. Celah di pintu gudang wajib segera diperbaiki agar serangga tertarik cahaya tidak masuk.",
          "Setelah kerja: cuci & sterilkan mesin/alat, kembalikan ke tempatnya, cuci & keringkan sepatu kerja, cuci baju kerja rutin (bukan dibuang) dan pisahkan baju kotor dari baju bersih.",
        ],
      },
    ],
    examTipId:
      "Ingat urutan kerja: (1) Cek isi pekerjaan → (2) Cek mesin/alat sebelum dipakai → (3) Cuci & sterilkan setelah dipakai! Dan ingat beda Seiri (buang tak perlu) vs Seiton (tentukan tempat simpan).",
  },
  {
    id: "fd-ch3",
    code: "Bab 3",
    titleId: "HACCP, Alergen, Kontaminasi Silang, FIFO & Food Defense",
    titleJa: "HACCP・アレルゲン・交差汚染・フードディフェンス",
    reading: "はさっぷ・あれるげん・こうさおせん・ふーどでぃふぇんす",
    summaryId:
      "Konsep 7 Prinsip HACCP & 3 faktor bahaya, pelabelan alergen Jepang, pencegahan kontaminasi silang & benda asing, sistem FIFO, sampel arsip, pengelolaan bahan kimia, dan Food Defense.",
    sections: [
      {
        heading: "1. HACCP (7 Prinsip & 3 Bahaya)",
        points: [
          "HACCP memiliki 7 Prinsip dan mengendalikan 3 faktor bahaya kesehatan: (1) Bahaya Biologis (bakteri/virus), (2) Bahaya Kimia (pestisida/deterjen/alergen), dan (3) Bahaya Fisik (logam/kaca/batu/plastik keras).",
          "Peran pekerja di lapangan HACCP: mengetahui letak Titik Kendali Kritis (CCP / 重要管理点), mengetahui nilai batas kritis (CL / 管理基準), memantau (monitoring) secara teratur, serta mencatat hasilnya. Verifikasi (検証) memeriksa apakah rencana HACCP berjalan sesuai standar.",
          "Sistem FIFO (先入先出 / sakiire-sakidashi): bahan/produk yang masuk atau diproduksi lebih dulu harus dipakai/dikirim lebih dulu.",
          "Sampel Arsip (保管サンプル) disimpan dari setiap lot produksi untuk pemeriksaan bila suatu saat terjadi keluhan/komplain konsumen (クレーム).",
        ],
      },
      {
        heading: "2. Alergen & Pencegahan Kontaminasi Silang",
        points: [
          "Bahan baku alergen wajib label di Jepang (特定原材料): Telur, Susu, Gandum, Soba, Kacang tanah, Udang, Kepiting, dan Kenari (ditambah bahan anjuran label seperti salmon, cumi, kedelai, dll. — nasi kepal/bawang putih/tuna bukan alergen wajib).",
          "Kontaminasi silang (交差汚染): tercampurnya alergen atau bakteri dari bahan mentah ke produk lain. Pencegahannya: pisahkan penyimpanan bahan alergen, gunakan wadah/alat bertanda terpisah, jangan menumpuk bahan sembarangan, cuci & sterilkan jalur produksi menyeluruh, dan jadwalkan produk beralergen di AKHIR hari produksi (bukan di awal!).",
        ],
      },
      {
        heading: "3. Benda Asing, Bahan Kimia & Food Defense",
        points: [
          "Kontaminasi benda asing (異物混入) paling sering terjadi adalah RAMBUT dan SERANGGA; sedangkan benda asing berbahaya (危険異物) yang melukai konsumen adalah batu, kaca, dan potongan logam. Bila menemukan benda asing saat produksi, hentikan proses dan lapor penanggung jawab (jangan buang diam-diam sendiri!).",
          "Pengelolaan bahan kimia/deterjen (薬剤): simpan terpisah dari ruang produksi dalam lemari terkunci, catat di buku stok keluar-masuk (入出庫台帳) dan segera lapor jika jumlah tidak cocok, cek konsentrasi (Natrium Hipoklorit umum 100–200 ppm) & bilas sampai bersih tak bersisa.",
          "Food Defense (フードディフェンス): langkah pencegahan agar pekerja maupun pihak luar tidak mencampurkan bahan kimia/berbahaya ke produk secara DISENGAJA (意図的).",
        ],
      },
    ],
    examTipId:
      "Hati-hati jebakan ujian: Produk mengandung alergen diproduksi di AKHIR hari (bukan awal hari!), dan Food Defense mencegah kontaminasi yang DISENGAJA (意図的)!",
  },
  {
    id: "fd-ch4",
    code: "Bab 4",
    titleId: "Keselamatan Kerja Pabrik (K3) & Hitungan Produksi",
    titleJa: "労働安全衛生と製造計算",
    reading: "ろうどうあんぜんえいせいとせいぞうけいさん",
    summaryId:
      "Pencegahan kecelakaan kerja di pabrik makanan (terjepit, terpeleset, forklift, fryer, kulkas besar), penanganan heatstroke & bencana sekunder, serta rumus hitung proporsi bahan produksi.",
    sections: [
      {
        heading: "1. Kecelakaan Kerja Terbanyak & K3 Mesin",
        points: [
          "Pekerja yang paling rawan mengalami kecelakaan kerja (労働災害) adalah pekerja dengan pengalaman kerja masih sedikit. Jenis kecelakaan paling sering di pabrik makanan: terjepit/terlilit mesin (はさまれ・巻き込まれ), terpeleset/jatuh (転倒), dan tersayat pisau.",
          "Aturan K3 Mesin: jangan operasikan mesin yang belum dipahami caranya; JANGAN pernah memasukkan tangan ke mesin menyala, merangkak di bawah mesin, atau melepas alat pengaman (安全装置) demi kecepatan; matikan sakelar saat listrik padam (停電); tekan tombol berhenti darurat (非常停止ボタン) bila bahaya; bila mesin rusak hentikan & lapor (jangan perbaiki sendiri!).",
          "Di tempat kerja: dilarang berlari, mengobrol tak perlu, meleng/melihat ke arah lain (よそ見), atau bekerja dengan postur tidak wajar. Baca dan hafalkan manual prosedur kerja (作業手順書).",
        ],
      },
      {
        heading: "2. K3 Lantai Basah, Fryer, Kulkas, Troli, Forklift & Heatstroke",
        points: [
          "Lantai basah: segera lap kering, pakai sepatu anti-selip, dan jangan berjalan membawa barang sampai kedua tangan penuh tanpa pandangan jelas. Saat mengangkut barang berat: angkat BERDUA dan pasang pengunci roda (stopper) pada troli.",
          "Fryer & Kulkas besar: cek suhu minyak sudah dingin sebelum mengganti minyak penggorengan; pastikan tidak ada orang di dalam walk-in freezer/kulkas sebelum menutup pintu.",
          "Forklift: kurangi tinggi tumpukan muatan agar pandangan depan sopir jelas dan tempatkan pemandu/pengawas kerja di area peti kemas.",
          "Heatstroke (熱中症): gejala meliputi pusing (めまい), mual (はきけ), dan muntah (おうと) — bukan gatal/mengantuk biasa. Bencana sekunder (二次災害): bencana susulan yang terjadi akibat kecelakaan pertama. Hindari 3M (3つの密): 密閉 (ruang tertutup), 密集 (kerumunan), 密接 (kontak jarak dekat).",
        ],
      },
      {
        heading: "3. Rumus Hitung Proporsi Produksi & Deterjen",
        points: [
          "Rumus Rasio Bahan: Kebutuhan Bahan = (Target Produk ÷ Produk Standar) × Bahan Standar. Contoh: 500 g ramen butuh 300 g tepung → untuk 5 kg (5.000 g = 10× lipat) butuh 300 g × 10 = 3.000 g = 3 kg tepung.",
          "Rumus Sebaliknya: Jika 500 g ramen butuh 400 g tepung, maka 20 kg (20.000 g = 50× lipat) tepung menghasilkan 500 g × 50 = 25.000 g = 25 kg ramen.",
          "Rumus Deterjen: 10 baju butuh 30 mL deterjen (= 3 mL/baju) → untuk 15 baju butuh 15 × 3 mL = 45 mL deterjen.",
        ],
      },
    ],
    examTipId:
      "Pada soal hitung OTAFF, samakan satuan dulu (1 kg = 1.000 g), lalu cari kelipatannya — sangat mudah dan pasti dapat poin penuh!",
  },
];

export const FOOD_VOCAB_LIST: FoodVocabItem[] = [
  { id: "fv-01", ja: "食中毒", reading: "しょくちゅうどく", romaji: "shokuchuudoku", meaningId: "Keracunan makanan", category: "higiene", usageId: "3 prinsip: つけない・ふやさない・やっつける" },
  { id: "fv-02", ja: "微生物", reading: "びせいぶつ", romaji: "biseibutsu", meaningId: "Mikroorganisme", category: "higiene", usageId: "Bakteri, jamur, dan virus" },
  { id: "fv-03", ja: "細菌", reading: "さいきん", romaji: "saikin", meaningId: "Bakteri", category: "higiene", usageId: "Tumbuh cepat pada suhu 30–40°C" },
  { id: "fv-04", ja: "芽胞菌", reading: "がほうきん", romaji: "gahoukin", meaningId: "Bakteri pembentuk spora", category: "higiene", usageId: "Tidak mati meski dipanaskan 100°C" },
  { id: "fv-05", ja: "増殖", reading: "ぞうしょく", romaji: "zoushoku", meaningId: "Berkembang biak", category: "higiene", usageId: "Butuh suhu, air, dan nutrisi" },
  { id: "fv-06", ja: "死滅", reading: "しめつ", romaji: "shimetsu", meaningId: "Mati / musnah (mikroba)", category: "higiene", usageId: "Bakteri umum mati di 75°C ≥ 1 menit" },
  { id: "fv-07", ja: "中心温度", reading: "ちゅうしんおんど", romaji: "chuushin ondo", meaningId: "Suhu inti makanan", category: "higiene", usageId: "Diukur di bagian tengah paling tebal" },
  { id: "fv-08", ja: "加熱", reading: "かねつ", romaji: "kanetsu", meaningId: "Pemanasan / pemasakan", category: "higiene", usageId: "Pemanasan cukup membunuh patogen" },
  { id: "fv-09", ja: "冷却", reading: "れいきゃく", romaji: "reikyaku", meaningId: "Pendinginan", category: "higiene", usageId: "Dinginkan cepat dengan udara/air dingin" },
  { id: "fv-10", ja: "冷凍庫", reading: "れいとうこ", romaji: "reitouko", meaningId: "Freezer (≤ -15°C)", category: "higiene", usageId: "Penyimpanan bahan beku" },
  { id: "fv-11", ja: "冷蔵庫", reading: "れいぞうこ", romaji: "reizouko", meaningId: "Kulkas (≤ 10°C)", category: "higiene", usageId: "Daging & ikan disimpan ≤ 4°C" },
  { id: "fv-12", ja: "殺菌・消毒", reading: "さっきん・しょうどく", romaji: "sakkin / shoudoku", meaningId: "Sterilisasi / disinfeksi", category: "higiene", usageId: "Alkohol tangan & hipoklorit 100–200 ppm" },
  { id: "fv-13", ja: "汚染区", reading: "おせんく", romaji: "osenku", meaningId: "Zona tercemar", category: "higiene", usageId: "Area penerimaan bahan mentah" },
  { id: "fv-14", ja: "非汚染区", reading: "ひおせんく", romaji: "hiosenku", meaningId: "Zona bersih (non-tercemar)", category: "higiene", usageId: "Area pemasakan akhir & pengemasan" },
  { id: "fv-15", ja: "衛生管理", reading: "えいせいかんり", romaji: "eisei kanri", meaningId: "Manajemen higiene / sanitasi", category: "higiene", usageId: "Dasar keamanan produksi makanan" },
  { id: "fv-16", ja: "重要管理点", reading: "じゅうようかんりてん", romaji: "juuyou kanriten", meaningId: "Titik Kendali Kritis (CCP)", category: "haccp", usageId: "Tahap krusial dalam sistem HACCP" },
  { id: "fv-17", ja: "管理基準", reading: "かんりきじゅん", romaji: "kanri kijun", meaningId: "Batas Kritis (CL)", category: "haccp", usageId: "Standar suhu/waktu yang wajib dipatuhi" },
  { id: "fv-18", ja: "危害要因", reading: "きがいよういん", romaji: "kigai youin", meaningId: "Faktor bahaya (Hazard)", category: "haccp", usageId: "Biologis, Kimia, dan Fisik" },
  { id: "fv-19", ja: "検証", reading: "けんしょう", romaji: "kenshou", meaningId: "Verifikasi HACCP", category: "haccp", usageId: "Memeriksa apakah rencana HACCP berjalan" },
  { id: "fv-20", ja: "修正措置", reading: "しゅうせいそち", romaji: "shuusei sochi", meaningId: "Tindakan korektif / perbaikan", category: "haccp", usageId: "Dilakukan bila CL terlampaui" },
  { id: "fv-21", ja: "交差汚染", reading: "こうさおせん", romaji: "kousa osen", meaningId: "Kontaminasi silang", category: "haccp", usageId: "Cegah dengan wadah & jadwal terpisah" },
  { id: "fv-22", ja: "特定原材料", reading: "とくていげんざいりょう", romaji: "tokutei genzairyou", meaningId: "Bahan alergen wajib label", category: "haccp", usageId: "Telur, susu, gandum, soba, kacang, udang, kepiting, kenari" },
  { id: "fv-23", ja: "異物混入", reading: "いぶつこんにゅう", romaji: "ibutsu konnyuu", meaningId: "Kontaminasi benda asing", category: "haccp", usageId: "Terbanyak: rambut & serangga" },
  { id: "fv-24", ja: "先入先出", reading: "さきいれさきだし", romaji: "sakiire sakidashi", meaningId: "FIFO (Masuk pertama keluar pertama)", category: "haccp", usageId: "Produk lebih awal dikirim lebih dulu" },
  { id: "fv-25", ja: "保管サンプル", reading: "ほかんさんぷる", romaji: "hokan sanpuru", meaningId: "Sampel arsip produk", category: "haccp", usageId: "Untuk investigasi bila ada komplain (クレーム)" },
  { id: "fv-26", ja: "フードディフェンス", reading: "ふーどでぃふぇんす", romaji: "fuudo difensu", meaningId: "Food Defense (pertahanan pangan)", category: "haccp", usageId: "Cegah pencemaran kimia disengaja" },
  { id: "fv-27", ja: "労働災害", reading: "ろうどうさいがい", romaji: "roudou saigai", meaningId: "Kecelakaan kerja", category: "k3", usageId: "Paling rawan pada pekerja baru" },
  { id: "fv-28", ja: "非常停止ボタン", reading: "ひじょうていしぼたん", romaji: "hijou teishi botan", meaningId: "Tombol berhenti darurat", category: "k3", usageId: "Tekan segera bila mesin darurat" },
  { id: "fv-29", ja: "安全装置", reading: "あんぜんそうち", romaji: "anzen souchi", meaningId: "Perangkat pengaman mesin", category: "k3", usageId: "Dilarang keras dilepas saat bekerja" },
  { id: "fv-30", ja: "転倒", reading: "てんとう", romaji: "tentou", meaningId: "Terpeleset / jatuh", category: "k3", usageId: "Lap lantai basah & pakai sepatu anti-selip" },
  { id: "fv-31", ja: "巻き込まれ", reading: "まきこまれ", romaji: "makikomare", meaningId: "Terlilit / terjepit mesin", category: "k3", usageId: "Kecelakaan paling sering di pabrik makanan" },
  { id: "fv-32", ja: "熱中症", reading: "ねっちゅうしょう", romaji: "necchuushou", meaningId: "Heatstroke (sengatan panas)", category: "k3", usageId: "Gejala: pusing (めまい), mual, muntah" },
  { id: "fv-33", ja: "二次災害", reading: "にじさいがい", romaji: "niji saigai", meaningId: "Bencana / kecelakaan sekunder", category: "k3", usageId: "Bencana susulan akibat kecelakaan awal" },
  { id: "fv-34", ja: "作業手順書", reading: "さぎょうてじゅんしょ", romaji: "sagyou tejunsho", meaningId: "Manual prosedur kerja (SOP)", category: "k3", usageId: "Wajib dipahami sebelum mengoperasikan alat" },
  { id: "fv-35", ja: "粘着ローラー", reading: "ねんちゃくろーらー", romaji: "nenchaku rooraa", meaningId: "Roller perekat rambut/debu", category: "pabrik", usageId: "Dipakai bersama air shower sebelum masuk" },
  { id: "fv-36", ja: "作業服", reading: "さぎょうふく", romaji: "sagyoufuku", meaningId: "Pakaian kerja pabrik", category: "pabrik", usageId: "Tanpa saku/kancing luar; dicuci teratur" },
  { id: "fv-37", ja: "入出庫台帳", reading: "にゅうしゅっこだいちょう", romaji: "nyuushukko daichou", meaningId: "Buku stok keluar-masuk", category: "pabrik", usageId: "Mencatat jumlah bahan kimia/obat sanitasi" },
  { id: "fv-38", ja: "責任者", reading: "せきにんしゃ", romaji: "sekininsha", meaningId: "Penanggung jawab / atasan", category: "pabrik", usageId: "Lapor segera bila sakit/luka/mesin rusak" },
  { id: "fv-39", ja: "整理・整頓", reading: "せいり・せいとん", romaji: "seiri / seiton", meaningId: "Ringkas & Rapi (bagian 5S)", category: "pabrik", usageId: "Buang tak perlu & tentukan tempat barang" },
  { id: "fv-40", ja: "次亜塩素酸ナトリウム", reading: "じあえんそさんなとりうむ", romaji: "jiaensosan natoriumu", meaningId: "Natrium hipoklorit (disinfektan)", category: "pabrik", usageId: "Konsentrasi umum 100–200 ppm" },
];

export const FOOD_CBT_QUESTIONS: FoodQuestion[] = [...FOOD_BANK_ALL, ...applied.questions];
