import type { AgriPackId, AgriQuestion } from "./sswAgricultureData";

import { questionJaById } from "./sswQuestionJa";
type ChoiceKey = "A" | "B" | "C" | "D";
type RawAgriQ = [
  id: string,
  packId: AgriPackId,
  subTopic: string,
  questionId: string,
  options: [string, string, string, string],
  correctKey: ChoiceKey,
  explanationId: string,
  questionJa?: string,
  colorSwatch?: { hex: string; borderHex?: string },
];

export function mapRawAgriQuestions(rows: RawAgriQ[]): AgriQuestion[] {
  const keys: ChoiceKey[] = ["A", "B", "C", "D"];
  return rows.map(([id, packId, subTopic, questionId, opts, correctKey, explanationId, questionJa, colorSwatch]) => {
    // Deterministic permutation by id hash so correct answers distribute evenly across A/B/C/D
    let hash = 0;
    for (let i = 0; i < id.length; i += 1) {
      hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
    }
    const shift = hash % 4;
    const origCorrectIdx = keys.indexOf(correctKey);
    const rotated = [0, 1, 2, 3].map((i) => opts[(i + shift) % 4]);
    const newCorrectIdx = (origCorrectIdx - shift + 4) % 4;

    return {
      id,
      packId,
      subTopic,
      questionId,
      questionJa: questionJa || questionJaById[id],
      ...(colorSwatch ? { colorSwatch } : {}),
      options: keys.map((k, idx) => ({ key: k, text: rotated[idx] })),
      correctKey: keys[newCorrectIdx],
      explanationId,
    };
  });
}

// PAKET 1 (25 soal): Dasar Padi, Sayuran & Pohon Buah
// PAKET 2 (25 soal): Organ Tanaman, Fotosintesis, Respirasi & Transpirasi
// PAKET 3 (25 soal): Perkecambahan, Benih F1, Diferensiasi Bunga & Famili Tanaman
const RAW_BANK_1: RawAgriQ[] = [
  // ==================== PAKET 1 (25 SOAL) ====================
  [
    "ag-001", "p1", "Klasifikasi Padi",
    "Dua kelompok utama padi budidaya asal Asia yang dikenal luas di dunia pertanian adalah...",
    ["Indica dan Japonica", "Arabica dan Liberica", "Andosol dan Aluvial", "Gandum dan Jelai"],
    "A", "Padi Asia terdiri atas tipe Indica (bulir panjang, kurang lengket) dan tipe Japonica (bulir pendek-bulat yang menjadi makanan pokok di Jepang).",
  ],
  [
    "ag-002", "p1", "Karakteristik Padi Japonica",
    "Ciri khas bulir beras tipe Japonica yang umum dibudidayakan di Jepang adalah...",
    ["Bulir pendek-bulat dan bertekstur pulen saat dimasak", "Bulir sangat panjang dan selalu berwarna hitam", "Hanya bisa tumbuh di padang pasir kering", "Tidak memiliki lapisan kulit sekam"],
    "A", "Beras Japonica berbentuk pendek-bulat dan menghasilkan nasi yang pulen serta sedikit lengket.",
  ],
  [
    "ag-003", "p1", "Produk Padi",
    "Buah padi yang telah dikupas kulit sekam luarnya tetapi belum dimasak disebut...",
    ["Nasi", "Beras", "Jerami kering", "Sekam bakar"],
    "B", "Buah padi tanpa sekam adalah beras (beras cokelat atau beras putih), sedangkan nasi adalah beras yang sudah ditanak.",
  ],
  [
    "ag-004", "p1", "Padi Pakan Ternak",
    "Dalam budidaya padi untuk pakan ternak di Jepang, singkatan WCS berarti...",
    ["Whole Crop Silage (seluruh batang dan bulir difermentasi untuk pakan)", "Water Control System untuk irigasi otomatis", "Winter Crop Storage untuk gudang salju", "Weed Control Solution untuk pembasmi rumput"],
    "A", "WCS (Whole Crop Silage) memanfaatkan seluruh bagian atas tanaman padi yang dipanen lalu difermentasi sebagai pakan sapi/ternak.",
  ],
  [
    "ag-005", "p1", "Beras Pakan Ternak",
    "Salah satu syarat penting dalam memilih varietas padi khusus untuk beras pakan ternak adalah...",
    ["Tahan penyakit dan memiliki hasil panen tinggi", "Harus ditanam di dalam pot kaca", "Tidak membutuhkan air sawah sama sekali", "Hanya boleh dipanen sekali dalam lima tahun"],
    "A", "Varietas beras pakan ternak dipilih yang tahan penyakit, kuat rebah, dan berproduktivitas tinggi untuk menekan biaya pakan.",
  ],
  [
    "ag-006", "p1", "Klasifikasi Sayuran",
    "Berdasarkan bagian tanaman yang dikonsumsi, sayuran dikelompokkan menjadi tiga kategori utama, yaitu...",
    ["Sayuran daun, sayuran akar, dan sayuran buah", "Sayuran manis, sayuran pahit, dan sayuran asin", "Sayuran tropis, subtropis, dan kutub", "Sayuran segar, beku, dan kalengan"],
    "A", "Klasifikasi dasar sayuran dalam kurikulum ASAT adalah sayuran daun/batang, sayuran akar/umbi, dan sayuran buah.",
  ],
  [
    "ag-007", "p1", "Sayuran Daun",
    "Manakah kelompok tanaman yang seluruhnya termasuk sayuran daun dan batang?",
    ["Bayam, kubis, dan selada", "Wortel, lobak, dan kentang", "Tomat, mentimun, dan terong", "Apel, anggur, dan pir"],
    "A", "Bayam, kubis, dan selada dimanfaatkan bagian daunnya sehingga termasuk sayuran daun.",
  ],
  [
    "ag-008", "p1", "Sayuran Akar",
    "Kelompok sayuran berikut yang seluruhnya termasuk kategori sayuran akar/umbi adalah...",
    ["Lobak, wortel, dan gobo (burdock)", "Tomat, paprika, dan stroberi", "Bayam, sawi hijau, dan seledri", "Semangka, melon, dan labu"],
    "A", "Lobak, wortel, dan gobo dikonsumsi bagian akarnya sehingga masuk kelompok sayuran akar.",
  ],
  [
    "ag-009", "p1", "Sayuran Buah",
    "Tomat, mentimun, terong, dan paprika dalam pengelompokan hortikultura termasuk...",
    ["Sayuran buah", "Sayuran akar", "Sayuran daun", "Pohon buah hijau abadi"],
    "A", "Karena bagian yang dikonsumsi adalah buahnya dan ditanam sebagai tanaman semusim/hortikultura, keempatnya disebut sayuran buah.",
  ],
  [
    "ag-010", "p1", "Budidaya Sepanjang Tahun",
    "Untuk memasok sayuran ke pasar sepanjang tahun di Jepang, petani memadukan budidaya lahan terbuka dan rumah kaca dengan teknik...",
    ["Percepatan panen (sokusei) dan perlambatan panen (yokusei)", "Pembekuan tanah secara permanen", "Penghilangan sinar matahari total", "Penanaman tanpa air dan tanpa pupuk"],
    "A", "Teknik percepatan (memajukan masa panen) dan perlambatan (mengundur masa panen) memungkinkan pasokan sayur tersedia sepanjang tahun.",
  ],
  [
    "ag-011", "p1", "Budidaya Lahan Terbuka vs Fasilitas",
    "Budidaya sayuran yang dilakukan langsung di ladang tanpa atap pelindung disebut budidaya...",
    ["Lahan terbuka (roji saibai)", "Hidroponik penuh", "Kultur jaringan laboratorium", "Kultur rockwool"],
    "A", "Budidaya di luar ruangan tanpa rumah kaca disebut budidaya lahan terbuka (roji saibai).",
  ],
  [
    "ag-012", "p1", "Pohon Buah Hijau Abadi",
    "Ciri utama pohon buah hijau abadi (joryoku kaju) seperti jeruk Unshiu (mikan) adalah...",
    ["Daunnya tetap hijau sepanjang tahun dan cocok di daerah beriklim hangat", "Seluruh daunnya gugur total setiap musim dingin", "Hanya dapat tumbuh di daerah bersalju tebal", "Merupakan tanaman semusim yang mati setelah satu kali panen"],
    "A", "Pohon buah hijau abadi (sitrus, jeruk Unshiu, loquat) mempertahankan daunnya sepanjang tahun dan menyukai iklim hangat.",
  ],
  [
    "ag-013", "p1", "Contoh Pohon Buah Hijau Abadi",
    "Manakah pasangan buah yang keduanya termasuk pohon buah hijau abadi di Jepang?",
    ["Jeruk Unshiu (mikan) dan loquat (biwa)", "Apel dan pir Jepang (nashi)", "Anggur dan persik (momo)", "Ceri dan apel"],
    "A", "Jeruk Unshiu (kelompok sitrus) dan loquat (biwa) adalah contoh utama pohon buah hijau abadi.",
  ],
  [
    "ag-014", "p1", "Pohon Buah Peluruh Daun",
    "Pohon buah yang menggugurkan daunnya saat musim dingin untuk masa dormansi dan cocok di iklim sejuk/dingin disebut...",
    ["Pohon buah peluruh daun (rakuyou kaju)", "Pohon buah hijau abadi", "Sayuran daun musim panas", "Tanaman padi darat"],
    "A", "Pohon buah peluruh daun menggugurkan daun saat suhu turun di musim gugur/dingin dan beradaptasi baik di daerah sejuk.",
  ],
  [
    "ag-015", "p1", "Contoh Pohon Buah Peluruh",
    "Kelompok buah berikut yang seluruhnya merupakan pohon buah peluruh daun adalah...",
    ["Apel, anggur, dan pir", "Jeruk Unshiu, lemon, dan loquat", "Nanas, pisang, dan pepaya", "Jeruk nipis, yuzu, dan biwa"],
    "A", "Apel, anggur, dan pir adalah contoh utama pohon buah peluruh daun di Jepang.",
  ],
  [
    "ag-016", "p1", "Tujuan Penjarangan Buah",
    "Pada budidaya pohon buah seperti apel dan jeruk, mengapa petani melakukan penjarangan buah muda (tekika)?",
    ["Agar nutrisi terfokus pada buah terpilih sehingga ukuran dan rasa manisnya optimal", "Agar pohon berhenti berbuah untuk selamanya", "Untuk memperbanyak jumlah hama di cabang", "Agar cabang pohon menjadi lebih pendek dari akarnya"],
    "A", "Penjarangan buah mencegah kelebihan beban buah sehingga buah yang dipertahankan tumbuh besar, seragam, dan berkualitas tinggi.",
  ],
  [
    "ag-017", "p1", "Tujuan Pemangkasan Cabang",
    "Pemangkasan cabang (sentei) pada pohon buah dilakukan secara rutin dengan tujuan utama...",
    ["Memperbaiki masuknya cahaya matahari dan sirkulasi udara ke seluruh tajuk pohon", "Membuat pohon tidak bisa melakukan fotosintesis", "Menghilangkan seluruh akar serabut di tanah", "Mengubah pohon peluruh menjadi pohon hijau abadi"],
    "A", "Pemangkasan membuka tajuk sehingga sinar matahari dan aliran udara merata, menekan penyakit, serta memudahkan panen.",
  ],
  [
    "ag-018", "p1", "Penyerbukan Pohon Buah",
    "Selain bantuan angin dan serangga seperti lebah, petani buah di Jepang sering melakukan penyerbukan buatan untuk...",
    ["Memastikan pembuahan merata dan menjaga kestabilan hasil panen", "Menggantikan fungsi pupuk nitrogen di tanah", "Mendinginkan suhu buah setelah dipanen", "Menghilangkan kebutuhan air pada akar"],
    "A", "Penyerbukan buatan menjamin persentase jadi buah tinggi terutama saat cuaca dingin atau aktivitas lebah menurun.",
  ],
  [
    "ag-019", "p1", "Padi Sawah vs Padi Gogo",
    "Sebagian besar produksi beras di Jepang berasal dari budidaya...",
    ["Padi sawah (suitou) yang digenangi air secara terkontrol", "Padi gurun tanpa irigasi", "Padi hidroponik di dalam ruangan gelap", "Padi laut yang disiram air garam"],
    "A", "Padi sawah (suitou) merupakan tulang punggung produksi beras Jepang karena stabilitas hasil dan kendali gulma melalui genangan air.",
  ],
  [
    "ag-020", "p1", "Tanaman Kacang-kacangan & Umbi",
    "Selain padi, sayuran, dan buah, budidaya tanaman ladang (hatasaku) di Jepang mencakup tanaman seperti...",
    ["Kedelai, gandum, kentang, dan ubi jalar", "Rumput laut dan terumbu karang", "Jamur laut dalam", "Kapas kutub"],
    "A", "Tanaman ladang utama di Jepang meliputi gandum, kedelai, kentang, ubi jalar, dan bit gula.",
  ],
  [
    "ag-021", "p1", "Faktor Iklim Pertanian Jepang",
    "Jepang memiliki empat musim yang jelas sehingga jadwal tanam dan pemilihan varietas tanaman harus disesuaikan dengan...",
    ["Perubahan suhu udara, panjang siang hari, dan curah hujan musiman", "Warna bangunan gudang pertanian saja", "Jumlah kendaraan di jalan tol terdekat", "Nama hari libur internasional"],
    "A", "Suhu, lama penyinaran, dan curah hujan empat musim sangat menentukan jenis tanaman dan metode budidaya di tiap wilayah Jepang.",
  ],
  [
    "ag-022", "p1", "Peran Peternakan & Pertanian Terpadu",
    "Salah satu keterkaitan positif antara pertanian tanaman dan peternakan di Jepang adalah...",
    ["Jerami/beras pakan digunakan untuk ternak, sementara kotoran ternak diolah menjadi pupuk kompos lahan", "Keduanya tidak boleh berada di provinsi yang sama", "Pupuk kompos ternak hanya boleh dibuang ke sungai", "Ternak hanya diberi makan plastik mulsa bekas"],
    "A", "Pertanian sirkular memanfaatkan pakan lokal (termasuk WCS) dan mengembalikan bahan organik ternak sebagai kompos penyubur tanah.",
  ],
  [
    "ag-023", "p1", "Kualitas Panen Sayuran",
    "Dalam standar distribusi hasil pertanian Jepang, penyortiran hasil panen biasanya memperhatikan...",
    ["Ukuran, bentuk, warna, tingkat kematangan, serta ada tidaknya cacat/luka", "Berat peti kayu kosongnya saja", "Kecepatan kendaraan pengangkut saja", "Umur pekerja yang memanen"],
    "A", "Penyortiran (senbetsu) mengelompokkan hasil panen menurut standar ukuran, warna, bentuk, dan kemulusan fisik.",
  ],
  [
    "ag-024", "p1", "Padi Ketan vs Padi Biasa",
    "Perbedaan utama antara beras biasa (uruchimai) dan beras ketan (mochigome) terletak pada...",
    ["Komposisi patinya yang membuat beras ketan sangat lengket saat dikukus", "Beras ketan tidak tumbuh dari tanaman padi", "Beras biasa hanya tumbuh di dalam rumah kaca", "Beras ketan tidak memiliki sekam"],
    "A", "Kandungan amilopektin yang sangat tinggi pada beras ketan membuatnya sangat lengket saat dimasak menjadi mochi.",
  ],
  [
    "ag-025", "p1", "Sayuran Buah Musim Panas",
    "Tomat, mentimun, dan terong pada budidaya lahan terbuka umumnya tumbuh optimal pada musim...",
    ["Musim semi hingga musim panas yang hangat", "Pertengahan musim dingin bersalju", "Suhu di bawah 0°C", "Kondisi gelap tanpa cahaya matahari"],
    "A", "Sayuran buah seperti tomat, terong, dan mentimun menyukai suhu hangat khas musim semi hingga panas.",
  ],

  // ==================== PAKET 2 (25 SOAL) ====================
  [
    "ag-026", "p2", "Organ Vegetatif",
    "Tiga bagian tanaman yang tergolong organ vegetatif (pertumbuhan badan tanaman) adalah...",
    ["Akar, batang, dan daun", "Bunga, buah, dan benih", "Putik, benang sari, dan kelopak", "Biji, kulit buah, dan serbuk sari"],
    "A", "Akar, batang, dan daun adalah organ vegetatif yang menopang pertumbuhan tubuh tanaman.",
  ],
  [
    "ag-027", "p2", "Organ Generatif",
    "Bunga, buah, dan benih dikelompokkan sebagai organ...",
    ["Generatif (reproduksi)", "Vegetatif", "Penyerap air tanah", "Pelindung akar"],
    "A", "Organ generatif berperan dalam perkembangbiakan tanaman untuk menghasilkan generasi baru.",
  ],
  [
    "ag-028", "p2", "Fungsi Akar",
    "Dua fungsi utama akar tanaman budidaya di dalam tanah adalah...",
    ["Menyerap air serta unsur hara dan menopang tegaknya tanaman", "Melakukan fotosintesis utama dan menghasilkan serbuk sari", "Mengeluarkan pestisida alami ke udara", "Menurunkan suhu udara di atas atap rumah kaca"],
    "A", "Akar menambatkan tanaman ke tanah sekaligus menyerap air dan nutrisi terlarut.",
  ],
  [
    "ag-029", "p2", "Fungsi Batang",
    "Fungsi utama batang pada tanaman budidaya adalah...",
    ["Menopang daun/buah dan menjadi saluran pengangkut air serta hasil fotosintesis", "Menyerap langsung batu kerikil di permukaan tanah", "Menghasilkan benih tanpa melalui bunga", "Menggantikan fungsi stomata daun sepenuhnya"],
    "A", "Batang menyalurkan air dan hara dari akar ke daun (xilem) serta menyalurkan karbohidrat hasil fotosintesis ke seluruh tubuh (floem).",
  ],
  [
    "ag-030", "p2", "Fungsi Daun",
    "Organ tanaman yang menjadi pusat berlangsungnya fotosintesis dan transpirasi adalah...",
    ["Daun", "Biji kering", "Kulit sekam", "Akar tunggang"],
    "A", "Daun mengandung klorofil untuk fotosintesis dan stomata untuk pertukaran gas serta transpirasi.",
  ],
  [
    "ag-031", "p2", "Fotosintesis",
    "Tiga komponen utama yang diperlukan tanaman untuk melakukan fotosintesis adalah...",
    ["Cahaya matahari, karbon dioksida (CO₂), dan air", "Oksigen, garam dapur, dan suhu beku", "Nitrogen murni, kegelapan, dan angin kencang", "Besi, pasir kering, dan minyak ringan"],
    "A", "Fotosintesis menggunakan energi cahaya untuk mengubah CO₂ dan air menjadi karbohidrat serta melepaskan oksigen.",
  ],
  [
    "ag-032", "p2", "Hasil Fotosintesis",
    "Zat utama yang dihasilkan oleh proses fotosintesis di daun adalah...",
    ["Karbohidrat (pati/gula) dan oksigen", "Karbon dioksida dan amonia", "Pestisida dan air asin", "Minyak tanah dan sulfur"],
    "A", "Fotosintesis menghasilkan karbohidrat sebagai sumber energi/pertumbuhan tanaman dan melepaskan gas oksigen.",
  ],
  [
    "ag-033", "p2", "Waktu Fotosintesis vs Respirasi",
    "Perbedaan waktu berlangsungnya fotosintesis dan respirasi pada tanaman adalah...",
    ["Fotosintesis berlangsung saat ada cahaya (siang), sedangkan respirasi berlangsung sepanjang hari (siang dan malam)", "Fotosintesis hanya terjadi di malam hari, respirasi hanya di siang hari", "Keduanya hanya terjadi saat tanaman sudah dipanen", "Respirasi hanya terjadi pada akar dan tidak pernah pada daun"],
    "A", "Tanaman terus bernapas (respirasi) 24 jam, sedangkan fotosintesis membutuhkan cahaya.",
  ],
  [
    "ag-034", "p2", "Dampak Suhu Malam Tinggi",
    "Mengapa suhu malam hari yang terlalu tinggi dapat merugikan pertumbuhan tanaman?",
    ["Karena laju respirasi meningkat sehingga cadangan karbohidrat banyak terpakai", "Karena fotosintesis menjadi terlalu cepat saat gelap", "Karena air di tanah berubah menjadi es", "Karena daun otomatis berubah warna menjadi biru tua"],
    "A", "Suhu malam tinggi memicu respirasi berlebih tanpa diimbangi fotosintesis, sehingga karbohidrat hasil siang hari terkuras.",
  ],
  [
    "ag-035", "p2", "Transpirasi",
    "Penguapan uap air dari permukaan daun melalui stomata disebut...",
    ["Transpirasi", "Fermentasi", "Pelumpuran", "Pemulsaan"],
    "A", "Transpirasi adalah keluarnya uap air melalui stomata daun.",
  ],
  [
    "ag-036", "p2", "Manfaat Transpirasi",
    "Selain membantu menarik air dan unsur hara dari akar ke bagian atas tanaman, transpirasi juga bermanfaat untuk...",
    ["Menjaga dan menurunkan suhu permukaan daun agar tidak kepanasan", "Menghilangkan seluruh oksigen di rumah kaca", "Mengubah tanah pasir menjadi tanah liat", "Menghentikan proses penyerbukan bunga"],
    "A", "Penguapan air saat transpirasi menyerap panas laten sehingga mendinginkan suhu daun.",
  ],
  [
    "ag-037", "p2", "Peran Stomata",
    "Lubang-lubang mikroskopis pada permukaan daun yang berfungsi keluar-masuknya CO₂, oksigen, dan uap air disebut...",
    ["Stomata", "Embrio", "Endosperma", "Andosol"],
    "A", "Stomata membuka dan menutup untuk mengatur pertukaran gas (CO₂/O₂) dan penguapan air (transpirasi).",
  ],
  [
    "ag-038", "p2", "Respon Stomata Saat Kekeringan",
    "Apa yang dilakukan stomata daun ketika tanaman mengalami kekurangan air berat di siang hari terik?",
    ["Menutup untuk mengurangi kehilangan air akibat transpirasi", "Membuka selebar mungkin agar air cepat habis", "Rontok bersama seluruh batangnya dalam 1 menit", "Berubah menjadi akar udara"],
    "A", "Saat stres air, stomata menutup untuk mencegah layu permanen, meski masuknya CO₂ ikut berkurang.",
  ],
  [
    "ag-039", "p2", "Konsentrasi CO₂ di Rumah Kaca",
    "Di dalam rumah kaca yang tertutup rapat di pagi hari cerah, konsentrasi CO₂ dapat turun drastis karena...",
    ["Cepat diserap tanaman untuk proses fotosintesis", "Berubah menjadi pupuk kalium di atap", "Diserap habis oleh plastik mulsa hitam", "Menguap menjadi hujan salju"],
    "A", "Saat cahaya mulai terang, fotosintesis aktif menyerap CO₂ di ruang tertutup sehingga perlu ventilasi atau penambahan CO₂.",
  ],
  [
    "ag-040", "p2", "Keseimbangan Vegetatif & Generatif",
    "Apabila tanaman sayuran buah diberi Nitrogen berlebihan secara terus-menerus, dampak fisiologis yang sering muncul adalah...",
    ["Pertumbuhan daun/batang terlalu rimbun (terlalu vegetatif) sehingga pembungaan dan pembuahan terganggu", "Buah langsung matang dalam dua hari", "Akar berubah menjadi bunga seluruhnya", "Tanaman tidak membutuhkan cahaya lagi"],
    "A", "Kelebihan Nitrogen memicu pertumbuhan vegetatif berlebih (tsuruboke) dan menurunkan kualitas serta jumlah buah.",
  ],
  [
    "ag-041", "p2", "Pertumbuhan Akar & Oksigen",
    "Mengapa tanah yang tergenang air terlalu lama (kecuali padi sawah) dapat menyebabkan akar tanaman sayuran membusuk?",
    ["Karena akar kekurangan oksigen untuk respirasi", "Karena akar kelebihan cahaya matahari", "Karena suhu air selalu di atas 80°C", "Karena stomata daun berhenti menyerap pupuk"],
    "A", "Akar tanaman ladang memerlukan oksigen di pori tanah untuk bernapas; genangan mengusir udara sehingga akar mati/busuk.",
  ],
  [
    "ag-042", "p2", "Klorofil Daun",
    "Zat hijau daun yang berfungsi menangkap energi cahaya matahari dalam proses fotosintesis adalah...",
    ["Klorofil", "Feromon", "Rockwool", "Silase"],
    "A", "Klorofil adalah pigmen hijau pada kloroplas daun yang menyerap energi cahaya untuk fotosintesis.",
  ],
  [
    "ag-043", "p2", "Gejala Kekurangan Nitrogen",
    "Tanda visual paling umum pada daun tanaman yang kekurangan unsur Nitrogen (N) adalah...",
    ["Daun tua menguning secara merata dan pertumbuhan tanaman kerdil", "Daun berubah menjadi keras seperti logam", "Buah tumbuh dua kali lebih besar dari normal", "Bunga mekar di bawah permukaan tanah"],
    "A", "Nitrogen adalah komponen klorofil; kekurangannya menyebabkan klorosis (menguning) terutama mulai dari daun bagian bawah.",
  ],
  [
    "ag-044", "p2", "Peran Unsur Fosfor (P)",
    "Unsur hara Fosfor (P) sangat berperan penting bagi fisiologi tanaman terutama untuk...",
    ["Pembentukan bunga, pembuahan, perkembangan akar, dan transfer energi", "Menghitamkan warna plastik mulsa", "Menggantikan kebutuhan air penyiraman", "Menghalangi cahaya matahari di rumah kaca"],
    "A", "Fosfor mendukung pertumbuhan akar awal, pembungaan, pembentukan buah/biji, dan metabolisme energi.",
  ],
  [
    "ag-045", "p2", "Peran Unsur Kalium (K)",
    "Unsur Kalium (K) dikenal sebagai 'pupuk akar dan mutu' karena berfungsi...",
    ["Memperkuat batang/akar, meningkatkan daya tahan terhadap penyakit/dingin, serta memperbaiki mutu buah", "Membuat daun gugur lebih cepat di musim semi", "Menurunkan pH tanah menjadi 2,0", "Membasmi seluruh serangga di kebun"],
    "A", "Kalium mengatur keseimbangan air sel, transportasi karbohidrat, kekuatan jaringan, dan ketahanan tanaman terhadap stres.",
  ],
  [
    "ag-046", "p2", "Translokasi Hasil Fotosintesis",
    "Pada malam hari yang bersuhu sejuk (tidak terlalu panas), hasil fotosintesis dari daun akan...",
    ["Dialirkan (ditranslokasikan) ke buah, akar, dan organ penyimpanan dengan efisien", "Hilang menguap ke luar atmosfer", "Berubah menjadi gas karbon dioksida murni", "Berhenti bergerak selamanya"],
    "A", "Suhu malam yang sedikit lebih rendah dari siang hari membantu translokasi karbohidrat ke buah/umbi sambil menekan respirasi.",
  ],
  [
    "ag-047", "p2", "Suhu Optimal Tanaman",
    "Setiap jenis tanaman memiliki kisaran suhu optimal pertumbuhan. Jika suhu jauh melampaui batas atas optimal, maka...",
    ["Aktivitas fotosintesis menurun dan tanaman mengalami stres panas", "Hasil panen otomatis meningkat tiga kali lipat", "Kebutuhan air tanaman menjadi nol", "Benih tidak memerlukan oksigen lagi"],
    "A", "Suhu terlalu tinggi merusak enzim fotosintesis, memicu penutupan stomata, dan meningkatkan kehilangan energi lewat respirasi.",
  ],
  [
    "ag-048", "p2", "Cahaya dan Pertumbuhan",
    "Tanaman yang tumbuh kekurangan cahaya matahari di tempat terlalu teduh biasanya menunjukkan gejala etiolasi, yaitu...",
    ["Batang memanjang kurus/lemah dan warna daun pucat", "Batang sangat tebal dan daun berwarna hitam pekat", "Buah matang jauh lebih manis dari biasanya", "Akar tumbuh keluar ke atas atap"],
    "A", "Kekurangan cahaya membuat tanaman memanjang lemah (tochou/etiolasi) dan rentan rebah serta terserang penyakit.",
  ],
  [
    "ag-049", "p2", "Kadar Air dalam Tanaman",
    "Sebagian besar bobot segar jaringan tanaman sayuran (sekitar 80–90%) terdiri dari...",
    ["Air", "Besi dan kalsium padat", "Minyak nabati", "Pasir halus"],
    "A", "Air menyusun sebagian besar bobot segar tanaman dan menjadi medium seluruh reaksi fisiologis serta pelarut hara.",
  ],
  [
    "ag-050", "p2", "Pengaturan Kelembapan Udara",
    "Kelembapan udara yang terlalu tinggi terus-menerus di dalam rumah kaca berisiko...",
    ["Menghambat transpirasi dan memicu pertumbuhan penyakit jamur pada daun", "Membuat tanaman tidak pernah terkena penyakit", "Mengeringkan tanah sawah dalam 5 menit", "Meningkatkan kecepatan putaran traktor"],
    "A", "Kelembapan berlebih menghambat penguapan air dari daun dan menciptakan kondisi ideal bagi spora jamur patogen.",
  ],

  // ==================== PAKET 3 (25 SOAL) ====================
  [
    "ag-051", "p3", "Syarat Perkecambahan",
    "Tiga syarat mutlak yang harus dipenuhi agar benih tanaman dapat berkecambah adalah...",
    ["Air, suhu udara yang sesuai, dan oksigen", "Air, karbon dioksida (CO₂), dan pupuk NPK", "Cahaya terik, angin kencang, dan herbisida", "Suhu 0°C, nitrogen cair, dan tanah lempung"],
    "A", "Perkecambahan membutuhkan air (imbibisi), suhu sesuai, dan oksigen untuk respirasi embrio (bukan CO₂).",
  ],
  [
    "ag-052", "p3", "Bukan Syarat Perkecambahan",
    "Di antara pilihan berikut, manakah yang BUKAN merupakan 3 syarat utama perkecambahan benih?",
    ["Karbon dioksida (CO₂)", "Air", "Suhu yang sesuai", "Oksigen"],
    "A", "Benih belum berfotosintesis saat mulai berkecambah sehingga tidak membutuhkan CO₂, melainkan membutuhkan oksigen.",
  ],
  [
    "ag-053", "p3", "Benih Fotoblastik Positif",
    "Benih yang perkecambahannya didorong oleh keberadaan cahaya disebut benih fotoblastik positif. Contohnya adalah...",
    ["Wortel dan selada (letus)", "Semangka dan bawang merah", "Kentang dan ubi jalar", "Apel dan anggur"],
    "A", "Wortel dan selada (letus) termasuk benih fotoblastik positif sehingga tanah penutup benihnya harus tipis saja.",
  ],
  [
    "ag-054", "p3", "Teknik Semai Benih Fotoblastik Positif",
    "Saat menyemai benih selada atau wortel yang bersifat fotoblastik positif, penutupan tanah di atas benih sebaiknya...",
    ["Sangat tipis agar cahaya tetap dapat mencapai benih", "Sedalam 15 cm agar benar-benar gelap", "Ditutup pelat besi hitam tanpa celah", "Tidak diberi air sama sekali selama 1 bulan"],
    "A", "Penutupan tanah tipis (fukudo tipis) memastikan cahaya masuk merangsang perkecambahan benih fotoblastik positif.",
  ],
  [
    "ag-055", "p3", "Benih Fotoblastik Negatif",
    "Berbeda dari fotoblastik positif, benih yang perkecambahannya justru terhambat bila terkena cahaya disebut...",
    ["Benih fotoblastik negatif", "Benih hidroponik", "Benih peluruh daun", "Benih WCS"],
    "A", "Benih fotoblastik negatif berkecambah lebih baik dalam kondisi gelap (ditutup tanah cukup agar terlindung dari cahaya).",
  ],
  [
    "ag-056", "p3", "Benih F1 & Heterosis",
    "Keunggulan utama benih hibrida F1 yang banyak dipakai petani profesional adalah memanfaatkan efek heterosis, yaitu...",
    ["Pertumbuhan kuat, seragam, tahan stres, dan berdaya hasil tinggi", "Benihnya dapat ditanam ulang turun-temurun dengan sifat 100% sama", "Tidak memerlukan tanah, air, maupun cahaya", "Otomatis kebal terhadap semua bahan kimia"],
    "A", "Heterosis (vigor hibrida) pada generasi pertama (F1) membuat tanaman tumbuh seragam, kuat, dan produktif.",
  ],
  [
    "ag-057", "p3", "Keterbatasan Benih F1",
    "Mengapa petani umumnya membeli benih F1 baru setiap musim tanam dan tidak mengambil biji dari hasil panen F1?",
    ["Karena sifat keturunan berikutnya (F2) akan terpecah dan tidak seragam lagi", "Karena tanaman F1 tidak pernah bisa menghasilkan biji", "Karena biji F2 beracun bagi tanah", "Karena biji F2 berubah menjadi rumput liar"],
    "A", "Pada generasi F2, hukum pewarisan sifat menyebabkan segregasi sehingga keseragaman dan keunggulan F1 menurun.",
  ],
  [
    "ag-058", "p3", "Diferensiasi Pucuk Bunga Teratur",
    "Contoh tanaman sayuran yang diferensiasi pucuk bunganya berlangsung teratur mengikuti jumlah daun/fase tumbuh tanpa terlalu tergantung panjang hari adalah...",
    ["Tomat", "Bayam", "Lobak", "Sawi putih"],
    "A", "Tomat mengalami diferensiasi pucuk bunga secara teratur setelah mencapai jumlah daun tertentu.",
  ],
  [
    "ag-059", "p3", "Diferensiasi Bunga Dipengaruhi Lingkungan",
    "Contoh tanaman yang diferensiasi pucuk bunganya sangat dipengaruhi faktor lingkungan seperti suhu rendah atau panjang penyinaran adalah...",
    ["Lobak dan bayam", "Tomat dan paprika saja", "Padi plastik", "Rockwool"],
    "A", "Lobak (vernalisasi suhu dingin) dan bayam (hari panjang/gelap pendek) diferensiasi bunganya dipicu oleh kondisi lingkungan.",
  ],
  [
    "ag-060", "p3", "Tanaman Hari Panjang",
    "Bayam termasuk tanaman hari panjang (periode gelap pendek). Artinya, bayam akan cepat berbunga (bolting) apabila...",
    ["Durasi siang hari panjang dan malam hari pendek (akhir musim semi hingga musim panas)", "Suhu selalu di bawah titik beku", "Ditanam di ruang gelap total 24 jam", "Disiram air dingin setiap 10 menit"],
    "A", "Pada hari panjang, bayam cepat membentuk tangkai bunga (tou-dachi) sehingga mutu daunnya menurun jika varietasnya tidak sesuai.",
  ],
  [
    "ag-061", "p3", "Famili Terong-terongan",
    "Manakah kelompok tanaman yang seluruhnya termasuk famili Terong-terongan (Solanaceae)?",
    ["Tomat, terong, dan kentang", "Mentimun, semangka, dan melon", "Lobak, kubis, dan brokoli", "Kacang tanah, kedelai, dan buncis"],
    "A", "Tomat, terong, kentang, dan paprika semuanya anggota famili Terong-terongan.",
  ],
  [
    "ag-062", "p3", "Famili Labu-labuan",
    "Mentimun, melon, semangka, dan labu kuning termasuk dalam famili tanaman...",
    ["Labu-labuan (Cucurbitaceae)", "Kubis-kubisan (Brassicaceae)", "Terong-terongan (Solanaceae)", "Polong-polongan (Fabaceae)"],
    "A", "Keempat tanaman merambat tersebut tergolong famili Labu-labuan (Urika).",
  ],
  [
    "ag-063", "p3", "Famili Kubis-kubisan",
    "Lobak (daikon), kubis, sawi putih, dan brokoli termasuk dalam famili...",
    ["Kubis-kubisan (Brassicaceae)", "Kenikir (Asteraceae)", "Polong-polongan (Fabaceae)", "Labu-labuan (Cucurbitaceae)"],
    "A", "Lobak, kubis, sawi, dan brokoli berasal dari famili Kubis-kubisan (Aburanaka).",
  ],
  [
    "ag-064", "p3", "Famili Kenikir",
    "Tanaman sayuran akar 'gobo' (burdock) dan selada (letus) termasuk ke dalam famili...",
    ["Kenikir (Asteraceae / Kikuka)", "Terong-terongan (Solanaceae)", "Labu-labuan (Cucurbitaceae)", "Polong-polongan (Fabaceae)"],
    "A", "Gobo dan selada termasuk famili Kenikir (Asteraceae).",
  ],
  [
    "ag-065", "p3", "Famili Polong-polongan",
    "Kacang tanah, kedelai, dan kacang polong termasuk famili Polong-polongan (Fabaceae) yang memiliki keistimewaan pada akarnya berupa...",
    ["Bintil akar berisi bakteri pengikat nitrogen udara", "Duri besi pemecah batu", "Daun yang tumbuh di bawah tanah", "Kemampuan menghasilkan minyak solar"],
    "A", "Bakteri Rhizobium pada bintil akar polong-polongan mampu mengikat nitrogen dari udara untuk menyuburkan tanah.",
  ],
  [
    "ag-066", "p3", "Tanaman Umbi Konnyaku",
    "Konnyaku yang banyak dibudidayakan di Jepang (terutama Prefektur Gunma) dimanfaatkan bagian...",
    ["Umbinya (famili talas-talasan / umbi-umbian)", "Kelopak bunganya saja", "Kulit kayunya", "Daun keringnya"],
    "A", "Konnyaku dibudidayakan untuk diambil umbinya sebagai bahan pangan tradisional Jepang.",
  ],
  [
    "ag-067", "p3", "Perbanyakan Vegetatif",
    "Selain melalui benih (generatif), beberapa tanaman seperti kentang dan ubi jalar diperbanyak secara vegetatif menggunakan...",
    ["Umbi bibit atau setek batang/tunas", "Serbuk sari kering yang ditabur di air", "Kulit sekam padi bakar", "Kain nonwoven rumah kaca"],
    "A", "Kentang ditanam memakai umbi bibit (taneimo) dan ubi jalar memakai setek pucuk agar sifat tanaman induknya terjaga sama persis.",
  ],
  [
    "ag-068", "p3", "Teknik Sambung Pucuk (Tsugiki)",
    "Pada budidaya tomat, terong, atau semangka di Jepang, petani sering menggunakan bibit sambung pucuk (grafting/tsugiki) untuk...",
    ["Meningkatkan ketahanan terhadap penyakit tular tanah dan gangguan tanam berulang", "Mengubah warna buah menjadi biru neon", "Menghilangkan kebutuhan penyiraman total", "Membuat batang tidak memiliki daun"],
    "A", "Batang bawah (daigi) yang kuat dan tahan penyakit disambung dengan batang atas varietas unggul untuk mencegah penyakit tular tanah.",
  ],
  [
    "ag-069", "p3", "Pentingnya Mengenal Famili Tanaman",
    "Mengapa pengetahuan tentang famili tanaman sangat penting dalam penyusunan rencana tanam di ladang?",
    ["Untuk merancang rotasi tanaman beda famili agar mencegah gangguan tanam berulang (rensaku shougai)", "Untuk menentukan jenis bahan bakar traktor", "Untuk menghitung kadar air gabah padi", "Untuk memilih warna topi kerja"],
    "A", "Tanaman satu famili cenderung terserang patogen tanah yang sama dan menyerap hara serupa, sehingga rotasi harus lintas famili.",
  ],
  [
    "ag-070", "p3", "Contoh Rotasi yang Salah",
    "Manakah pola penanaman berurutan di petak yang sama yang BERISIKO memicu gangguan tanam berulang karena masih satu famili?",
    ["Menanam tomat lalu langsung menanam terong dan kentang", "Menanam lobak lalu berganti menanam kacang tanah", "Menanam mentimun lalu berganti menanam bayam", "Menanam gobo lalu berganti menanam kedelai"],
    "A", "Tomat, terong, dan kentang sama-sama famili Terong-terongan sehingga rentan memicu gangguan tanam berulang.",
  ],
  [
    "ag-071", "p3", "Contoh Rotasi yang Baik",
    "Setelah memanen mentimun (famili Labu-labuan), tanaman manakah yang AMAN ditanam berikutnya pada petak yang sama untuk rotasi?",
    ["Lobak atau kedelai (beda famili)", "Melon (masih satu famili)", "Semangka (masih satu famili)", "Labu kuning (masih satu famili)"],
    "A", "Memilih tanaman dari famili berbeda (seperti Kubis-kubisan atau Polong-polongan) memutus siklus patogen khusus Labu-labuan.",
  ],
  [
    "ag-072", "p3", "Penyimpanan Benih",
    "Agar daya kecambah benih tetap terjaga saat disimpan, benih sebaiknya disimpan di tempat yang...",
    ["Kering, sejuk, dan terlindung dari cahaya matahari langsung", "Basah, hangat, dan terbuka di tepi sawah", "Di dalam tangki bahan bakar traktor", "Di atas pemanas rumah kaca bersuhu 45°C"],
    "A", "Kelembapan rendah dan suhu sejuk menjaga dormansi benih dan mempertahankan viabilitasnya.",
  ],
  [
    "ag-073", "p3", "Vernalisasi Suhu Dingin",
    "Pada beberapa tanaman seperti lobak dan kubis, paparan suhu rendah dalam waktu tertentu dapat memicu...",
    ["Diferensiasi pucuk bunga dan keluarnya tangkai bunga (vernalisasi)", "Pembekuan pupuk NPK menjadi batu", "Hilangnya seluruh akar utama", "Perubahan famili tanaman"],
    "A", "Vernalisasi adalah rangsangan suhu dingin yang mendorong tanaman memasuki fase pembungaan.",
  ],
  [
    "ag-074", "p3", "Pemangkasan Tunas Samping Tomat",
    "Pada budidaya tomat, pembuangan tunas ketiak daun (wakime-tori) dilakukan dengan tujuan...",
    ["Mencegah batang terlalu rimbun dan memfokuskan nutrisi ke batang utama serta buah", "Mematikan batang utama tanaman tomat", "Memperbanyak pertumbuhan gulma di bedengan", "Menghentikan proses fotosintesis di daun"],
    "A", "Membuang tunas ketiak menjaga bentuk tanaman tetap rapi, sirkulasi udara baik, dan ukuran buah lebih besar.",
  ],
  [
    "ag-075", "p3", "Pengolahan Tanah & Bibit Sehat",
    "Ciri bibit sayuran yang sehat dan siap pindah tanam (teishoku) ke lahan adalah...",
    ["Batang kokoh tidak terlalu kurus memanjang, daun hijau segar, bebas hama, dan perakaran putih kuat", "Batang sangat panjang lemas dan daun menguning", "Akar berwarna hitam busuk dan berbau", "Belum memiliki daun sejati maupun akar"],
    "A", "Bibit sehat berbatang kokoh, berdaun hijau normal, bebas gejala penyakit, dan akarnya berkembang baik.",
  ],
];

export const AGRI_BANK_1: AgriQuestion[] = mapRawAgriQuestions(RAW_BANK_1);
