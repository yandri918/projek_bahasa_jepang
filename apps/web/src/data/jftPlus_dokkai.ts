import type { JftQuestion } from "./jftBasicData";

export const PLUS_DOKKAI: JftQuestion[] = [
  {
    "id": "jft-plus-dokkai-1",
    "section": "dokkai",
    "situation": "Pengumuman sekolah",
    "contextJa": "遠足のお知らせ　集合：校門前　出発：午前八時　雨天中止",
    "promptId": "Lokasi berkumpul?",
    "options": [
      "stasiun",
      "ruang kelas",
      "depan gerbang sekolah"
    ],
    "correctAnswer": "depan gerbang sekolah",
    "explanationId": "Lokasi berkumpul — depan gerbang sekolah. Kata kuncinya 「校門前」.",
    "distractorNote": "Perhatikan konteksnya: 遠足のお知らせ　集合：校門前　出発：午前八時　雨天中止",
    "stimulusId": "dokkai-scene-1"
  },
  {
    "id": "jft-plus-dokkai-4",
    "section": "dokkai",
    "situation": "Kartu anggota",
    "contextJa": "このカードは本人のみ使えます。有効期間は一年間です。更新は窓口でお願いします。",
    "promptId": "Pemakai yang diizinkan?",
    "options": [
      "semua teman",
      "hanya pemilik",
      "keluarga pemilik"
    ],
    "correctAnswer": "hanya pemilik",
    "explanationId": "Pemakai yang diizinkan — hanya pemilik. Kata kuncinya 「本人のみ」.",
    "distractorNote": "Perhatikan konteksnya: このカードは本人のみ使えます。",
    "stimulusId": "dokkai-scene-2"
  },
  {
    "id": "jft-plus-dokkai-7",
    "section": "dokkai",
    "situation": "Pesan di kulkas",
    "contextJa": "カレーは鍋の中です。食べる前に温めてね。サラダは明日のお弁当用だから食べないでね。",
    "promptId": "Lokasi kari?",
    "options": [
      "dalam panci",
      "kulkas",
      "atas piring"
    ],
    "correctAnswer": "dalam panci",
    "explanationId": "Lokasi kari — dalam panci. Kata kuncinya 「鍋の中」.",
    "distractorNote": "Perhatikan konteksnya: カレーは鍋の中です。",
    "stimulusId": "dokkai-scene-3"
  },
  {
    "id": "jft-plus-dokkai-10",
    "section": "dokkai",
    "situation": "Petunjuk loker",
    "contextJa": "利用料金は一回三百円です。百円玉を入れてください。夜十時までに荷物を出してください。",
    "promptId": "Tarif pemakaian?",
    "options": [
      "300 yen sekali pakai",
      "100 yen sehari",
      "300 yen per jam"
    ],
    "correctAnswer": "300 yen sekali pakai",
    "explanationId": "Tarif pemakaian — 300 yen sekali pakai. Kata kuncinya 「一回三百円」.",
    "distractorNote": "Perhatikan konteksnya: 利用料金は一回三百円です。",
    "stimulusId": "dokkai-scene-4"
  },
  {
    "id": "jft-plus-dokkai-13",
    "section": "dokkai",
    "situation": "Pengumuman kantor",
    "contextJa": "節電のため、昼休みは照明を消します。受付の電気は消さないでください。",
    "promptId": "Tujuan aturan?",
    "options": [
      "menghemat listrik",
      "menghemat air",
      "mengurangi suara"
    ],
    "correctAnswer": "menghemat listrik",
    "explanationId": "Tujuan aturan — menghemat listrik. Kata kuncinya 「節電」.",
    "distractorNote": "Perhatikan konteksnya: 節電のため、昼休みは照明を消します。",
    "stimulusId": "dokkai-scene-5"
  },
  {
    "id": "jft-plus-dokkai-16",
    "section": "dokkai",
    "situation": "Iklan pekerjaan",
    "contextJa": "パン屋の販売スタッフ募集。勤務：土日、朝七時から。時給千二百円。",
    "promptId": "Posisi yang dicari?",
    "options": [
      "pembuat roti",
      "pramuniaga",
      "sopir"
    ],
    "correctAnswer": "pramuniaga",
    "explanationId": "Posisi yang dicari — pramuniaga. Kata kuncinya 「販売スタッフ」.",
    "distractorNote": "Perhatikan konteksnya: パン屋の販売スタッフ募集。",
    "stimulusId": "dokkai-scene-6"
  },
  {
    "id": "jft-plus-dokkai-19",
    "section": "dokkai",
    "situation": "Jadwal sampah",
    "contextJa": "資源ごみの日　水曜日：新聞、雑誌　金曜日：缶とびん　朝八時までに出してください。",
    "promptId": "Hari membuang majalah?",
    "options": [
      "Rabu",
      "Jumat",
      "Senin"
    ],
    "correctAnswer": "Rabu",
    "explanationId": "Hari membuang majalah — Rabu. Kata kuncinya 「水曜日」.",
    "distractorNote": "Perhatikan konteksnya: 資源ごみの日　水曜日：新聞、雑誌　金曜日：缶とびん　朝八時までに出してください。",
    "stimulusId": "dokkai-scene-7"
  },
  {
    "id": "jft-plus-dokkai-22",
    "section": "dokkai",
    "situation": "Pengumuman kolam",
    "contextJa": "小学生以下は大人と一緒に入ってください。水泳帽が必要です。帽子の貸し出しはありません。",
    "promptId": "Siapa yang wajib didampingi?",
    "options": [
      "anak SD dan lebih kecil",
      "semua pengunjung",
      "hanya siswa SMP"
    ],
    "correctAnswer": "anak SD dan lebih kecil",
    "explanationId": "Siapa yang wajib didampingi — anak SD dan lebih kecil. Kata kuncinya 「小学生以下」.",
    "distractorNote": "Perhatikan konteksnya: 小学生以下は大人と一緒に入ってください。",
    "stimulusId": "dokkai-scene-8"
  },
  {
    "id": "jft-plus-dokkai-25",
    "section": "dokkai",
    "situation": "Surel undangan",
    "contextJa": "来月、結婚します。式は神戸で行います。出席できるかどうか、今月末までに教えてください。",
    "promptId": "Acara?",
    "options": [
      "pernikahan",
      "wisuda",
      "pensiun"
    ],
    "correctAnswer": "pernikahan",
    "explanationId": "Acara — pernikahan. Kata kuncinya 「結婚」.",
    "distractorNote": "Perhatikan konteksnya: 来月、結婚します。",
    "stimulusId": "dokkai-scene-9"
  },
  {
    "id": "jft-plus-dokkai-28",
    "section": "dokkai",
    "situation": "Kantin",
    "contextJa": "本日の定食：焼き魚、ご飯、みそ汁。ご飯のおかわりは一回無料です。食器は返却口へ。",
    "promptId": "Lauk utama?",
    "options": [
      "ikan panggang",
      "ikan mentah",
      "ayam goreng"
    ],
    "correctAnswer": "ikan panggang",
    "explanationId": "Lauk utama — ikan panggang. Kata kuncinya 「焼き魚」.",
    "distractorNote": "Perhatikan konteksnya: 本日の定食：焼き魚、ご飯、みそ汁。",
    "stimulusId": "dokkai-scene-10"
  },
  {
    "id": "jft-plus-dokkai-31",
    "section": "dokkai",
    "situation": "Catatan kerja",
    "contextJa": "佐藤さんへ　届いた野菜は冷蔵庫に入れました。空の箱は明日の朝返してください。林",
    "promptId": "Barang yang datang?",
    "options": [
      "buah",
      "sayuran",
      "daging"
    ],
    "correctAnswer": "sayuran",
    "explanationId": "Barang yang datang — sayuran. Kata kuncinya 「野菜」.",
    "distractorNote": "Perhatikan konteksnya: 佐藤さんへ　届いた野菜は冷蔵庫に入れました。",
    "stimulusId": "dokkai-scene-11"
  },
  {
    "id": "jft-plus-dokkai-34",
    "section": "dokkai",
    "situation": "Pameran",
    "contextJa": "世界の写真展　会場：市民ホール　入場は無料。月曜休館。",
    "promptId": "Jenis pameran?",
    "options": [
      "bunga",
      "foto",
      "lukisan"
    ],
    "correctAnswer": "foto",
    "explanationId": "Jenis pameran — foto. Kata kuncinya 「写真展」.",
    "distractorNote": "Perhatikan konteksnya: 世界の写真展　会場：市民ホール　入場は無料。",
    "stimulusId": "dokkai-scene-12"
  },
  {
    "id": "jft-plus-dokkai-37",
    "section": "dokkai",
    "situation": "Jadwal pengiriman",
    "contextJa": "注文から三日以内に発送します。五千円以上のご注文は送料無料です。海外には送れません。",
    "promptId": "Batas pengiriman dari penjual?",
    "options": [
      "hari keempat",
      "setelah tiga minggu",
      "dalam tiga hari"
    ],
    "correctAnswer": "dalam tiga hari",
    "explanationId": "Batas pengiriman dari penjual — dalam tiga hari. Kata kuncinya 「三日以内」.",
    "distractorNote": "Perhatikan konteksnya: 注文から三日以内に発送します。",
    "stimulusId": "dokkai-scene-13"
  },
  {
    "id": "jft-plus-dokkai-40",
    "section": "dokkai",
    "situation": "Papan stasiun",
    "contextJa": "忘れ物センターは改札の外にあります。受付は午前十時からです。受け取りには身分証明書が必要です。",
    "promptId": "Letak pusat barang hilang?",
    "options": [
      "peron",
      "luar gerbang tiket",
      "dalam gerbang tiket"
    ],
    "correctAnswer": "luar gerbang tiket",
    "explanationId": "Letak pusat barang hilang — luar gerbang tiket. Kata kuncinya 「改札の外」.",
    "distractorNote": "Perhatikan konteksnya: 忘れ物センターは改札の外にあります。",
    "stimulusId": "dokkai-scene-14"
  },
  {
    "id": "jft-plus-dokkai-43",
    "section": "dokkai",
    "situation": "Pesan teman kos",
    "contextJa": "今夜は会社の飲み会で遅くなります。夕飯はいりません。鍵を持っているので、先に寝てください。",
    "promptId": "Sebab pulang terlambat?",
    "options": [
      "kerja lembur",
      "kursus",
      "acara minum bersama kantor"
    ],
    "correctAnswer": "acara minum bersama kantor",
    "explanationId": "Sebab pulang terlambat — acara minum bersama kantor. Kata kuncinya 「会社の飲み会」.",
    "distractorNote": "Perhatikan konteksnya: 今夜は会社の飲み会で遅くなります。",
    "stimulusId": "dokkai-scene-15"
  },
  {
    "id": "jft-plus-dokkai-46",
    "section": "dokkai",
    "situation": "Brosur bus",
    "contextJa": "こども運賃は大人の半額です。運賃は降りるときに払います。後ろのドアから乗ってください。",
    "promptId": "Tarif anak dibanding dewasa?",
    "options": [
      "setengah",
      "sama",
      "dua kali"
    ],
    "correctAnswer": "setengah",
    "explanationId": "Tarif anak dibanding dewasa — setengah. Kata kuncinya 「半額」.",
    "distractorNote": "Perhatikan konteksnya: こども運賃は大人の半額です。",
    "stimulusId": "dokkai-scene-16"
  },
  {
    "id": "jft-plus-dokkai-49",
    "section": "dokkai",
    "situation": "Kursus warga",
    "contextJa": "外国人のための日本語教室。毎週木曜の夜、公民館で開きます。申し込みはメールでお願いします。",
    "promptId": "Sasaran kelas?",
    "options": [
      "warga asing",
      "guru Jepang",
      "anak TK"
    ],
    "correctAnswer": "warga asing",
    "explanationId": "Sasaran kelas — warga asing. Kata kuncinya 「外国人」.",
    "distractorNote": "Perhatikan konteksnya: 外国人のための日本語教室。",
    "stimulusId": "dokkai-scene-17"
  },
  {
    "id": "jft-plus-dokkai-52",
    "section": "dokkai",
    "situation": "Surat keluarga",
    "contextJa": "先週娘が生まれました。名前は花です。母も赤ちゃんも元気です。",
    "promptId": "Jenis kelamin bayi?",
    "options": [
      "perempuan",
      "laki-laki",
      "tidak disebutkan"
    ],
    "correctAnswer": "perempuan",
    "explanationId": "Jenis kelamin bayi — perempuan. Kata kuncinya 「娘」.",
    "distractorNote": "Perhatikan konteksnya: 先週娘が生まれました。",
    "stimulusId": "dokkai-scene-18"
  },
  {
    "id": "jft-plus-dokkai-55",
    "section": "dokkai",
    "situation": "Perawatan gedung",
    "contextJa": "外壁の工事は七月一日から二週間です。工事中、ベランダに洗濯物を干さないでください。",
    "promptId": "Bagian yang diperbaiki?",
    "options": [
      "dinding luar",
      "lantai",
      "atap"
    ],
    "correctAnswer": "dinding luar",
    "explanationId": "Bagian yang diperbaiki — dinding luar. Kata kuncinya 「外壁」.",
    "distractorNote": "Perhatikan konteksnya: 外壁の工事は七月一日から二週間です。",
    "stimulusId": "dokkai-scene-19"
  },
  {
    "id": "jft-plus-dokkai-58",
    "section": "dokkai",
    "situation": "Pesan perpustakaan",
    "contextJa": "予約した本が届きました。今週の土曜日までに二階のカウンターへ来てください。図書カードを忘れずに。",
    "promptId": "Batas pengambilan?",
    "options": [
      "Minggu ini",
      "Sabtu ini",
      "Sabtu depan"
    ],
    "correctAnswer": "Sabtu ini",
    "explanationId": "Batas pengambilan — Sabtu ini. Kata kuncinya 「今週の土曜日」.",
    "distractorNote": "Perhatikan konteksnya: 今週の土曜日までに二階のカウンターへ来てください。",
    "stimulusId": "dokkai-scene-20"
  },
  {
    "id": "jft-plus-dokkai-61",
    "section": "dokkai",
    "situation": "Catatan perjalanan",
    "contextJa": "朝、レンタカーで湖へ行きました。途中で道に迷って、予定より一時間遅く着きました。",
    "promptId": "Kendaraan?",
    "options": [
      "mobil sewaan",
      "bus",
      "taksi"
    ],
    "correctAnswer": "mobil sewaan",
    "explanationId": "Kendaraan — mobil sewaan. Kata kuncinya 「レンタカー」.",
    "distractorNote": "Perhatikan konteksnya: 朝、レンタカーで湖へ行きました。",
    "stimulusId": "dokkai-scene-21"
  },
  {
    "id": "jft-plus-dokkai-64",
    "section": "dokkai",
    "situation": "Pengumuman laundry",
    "contextJa": "この洗濯機は毛布専用です。洗剤は自動で入ります。洗濯に四十分かかります。",
    "promptId": "Barang yang boleh dicuci?",
    "options": [
      "sepatu",
      "kemeja",
      "selimut"
    ],
    "correctAnswer": "selimut",
    "explanationId": "Barang yang boleh dicuci — selimut. Kata kuncinya 「毛布専用」.",
    "distractorNote": "Perhatikan konteksnya: この洗濯機は毛布専用です。",
    "stimulusId": "dokkai-scene-22"
  },
  {
    "id": "jft-plus-dokkai-67",
    "section": "dokkai",
    "situation": "Brosur wisata",
    "contextJa": "紅葉を楽しむバスツアー。料金には昼食が含まれます。温泉に入る方は別に六百円必要です。",
    "promptId": "Tujuan wisata?",
    "options": [
      "bermain salju",
      "melihat sakura",
      "menikmati daun musim gugur"
    ],
    "correctAnswer": "menikmati daun musim gugur",
    "explanationId": "Tujuan wisata — menikmati daun musim gugur. Kata kuncinya 「紅葉」.",
    "distractorNote": "Perhatikan konteksnya: 紅葉を楽しむバスツアー。",
    "stimulusId": "dokkai-scene-23"
  },
  {
    "id": "jft-plus-dokkai-70",
    "section": "dokkai",
    "situation": "Pesan grup",
    "contextJa": "明日の試合は相手の学校で行います。電車で行く人は駅の時計の下に集まってください。自転車で行く人は直接会場へ。",
    "promptId": "Lokasi pertandingan?",
    "options": [
      "sekolah lawan",
      "sekolah sendiri",
      "stadion kota"
    ],
    "correctAnswer": "sekolah lawan",
    "explanationId": "Lokasi pertandingan — sekolah lawan. Kata kuncinya 「相手の学校」.",
    "distractorNote": "Perhatikan konteksnya: 明日の試合は相手の学校で行います。",
    "stimulusId": "dokkai-scene-24"
  },
  {
    "id": "jft-plus-dokkai-73",
    "section": "dokkai",
    "situation": "Iklan rumah",
    "contextJa": "駅から徒歩五分。家賃は月六万円、駐車場代は別です。ペット可。",
    "promptId": "Jarak dari stasiun?",
    "options": [
      "5 menit berjalan",
      "15 menit berjalan",
      "5 menit bersepeda"
    ],
    "correctAnswer": "5 menit berjalan",
    "explanationId": "Jarak dari stasiun — 5 menit berjalan. Kata kuncinya 「徒歩五分」.",
    "distractorNote": "Perhatikan konteksnya: 駅から徒歩五分。",
    "stimulusId": "dokkai-scene-25"
  },
  {
    "id": "jft-plus-dokkai-76",
    "section": "dokkai",
    "situation": "Aturan ruang belajar",
    "contextJa": "私語禁止。飲み物はふたのあるものだけ持ち込めます。電話は廊下でお願いします。",
    "promptId": "Kegiatan yang dilarang?",
    "options": [
      "menulis",
      "mengobrol",
      "membaca"
    ],
    "correctAnswer": "mengobrol",
    "explanationId": "Kegiatan yang dilarang — mengobrol. Kata kuncinya 「私語禁止」.",
    "distractorNote": "Perhatikan konteksnya: 私語禁止。",
    "stimulusId": "dokkai-scene-26"
  },
  {
    "id": "jft-plus-dokkai-79",
    "section": "dokkai",
    "situation": "Undangan relawan",
    "contextJa": "海岸でごみを拾いませんか。参加費は無料です。軍手はこちらで用意します。飲み物は各自で持ってきてください。",
    "promptId": "Lokasi kegiatan?",
    "options": [
      "gunung",
      "sungai",
      "pantai"
    ],
    "correctAnswer": "pantai",
    "explanationId": "Lokasi kegiatan — pantai. Kata kuncinya 「海岸」.",
    "distractorNote": "Perhatikan konteksnya: 海岸でごみを拾いませんか。",
    "stimulusId": "dokkai-scene-27"
  },
  {
    "id": "jft-plus-dokkai-82",
    "section": "dokkai",
    "situation": "Formulir acara",
    "contextJa": "参加申込書に名前と電話番号を書いてください。住所は書かなくてもいいです。提出先は事務室です。",
    "promptId": "Data wajib?",
    "options": [
      "nama dan telepon",
      "nama dan alamat",
      "telepon dan alamat"
    ],
    "correctAnswer": "nama dan telepon",
    "explanationId": "Data wajib — nama dan telepon. Kata kuncinya 「名前と電話番号」.",
    "distractorNote": "Perhatikan konteksnya: 参加申込書に名前と電話番号を書いてください。",
    "stimulusId": "dokkai-scene-28"
  },
  {
    "id": "jft-plus-dokkai-85",
    "section": "dokkai",
    "situation": "Jadwal loket",
    "contextJa": "平日：九時〜午後六時。土曜：午前中のみ。日曜・祝日：休み。",
    "promptId": "Waktu tutup hari kerja?",
    "options": [
      "06.00",
      "16.00",
      "18.00"
    ],
    "correctAnswer": "18.00",
    "explanationId": "Waktu tutup hari kerja — 18.00. Kata kuncinya 「午後六時」.",
    "distractorNote": "Perhatikan konteksnya: 平日：九時〜午後六時。",
    "stimulusId": "dokkai-scene-29"
  },
  {
    "id": "jft-plus-dokkai-88",
    "section": "dokkai",
    "situation": "Kartu diskon",
    "contextJa": "この券は店内でのお食事に使えます。一人一枚までです。ほかの割引券と一緒には使えません。",
    "promptId": "Jenis pesanan yang memenuhi syarat?",
    "options": [
      "pesan antar",
      "bawa pulang",
      "makan di tempat"
    ],
    "correctAnswer": "makan di tempat",
    "explanationId": "Jenis pesanan yang memenuhi syarat — makan di tempat. Kata kuncinya 「店内でのお食事」.",
    "distractorNote": "Perhatikan konteksnya: この券は店内でのお食事に使えます。",
    "stimulusId": "dokkai-scene-30"
  },
  {
    "id": "jft-plus-dokkai-91",
    "section": "dokkai",
    "situation": "Ulasan penginapan",
    "contextJa": "部屋は狭かったですが、窓から海が見えました。一番よかったのは朝ご飯です。",
    "promptId": "Ukuran kamar?",
    "options": [
      "sempit",
      "luas",
      "sangat besar"
    ],
    "correctAnswer": "sempit",
    "explanationId": "Ukuran kamar — sempit. Kata kuncinya 「狭かった」.",
    "distractorNote": "Perhatikan konteksnya: 部屋は狭かったですが、窓から海が見えました。",
    "stimulusId": "dokkai-scene-31"
  },
  {
    "id": "jft-plus-dokkai-94",
    "section": "dokkai",
    "situation": "Pesan guru",
    "contextJa": "明日はテストの代わりに発表をします。三人で一組です。発表時間は一組五分です。",
    "promptId": "Yang digantikan presentasi?",
    "options": [
      "olahraga",
      "istirahat",
      "tes"
    ],
    "correctAnswer": "tes",
    "explanationId": "Yang digantikan presentasi — tes. Kata kuncinya 「テストの代わりに」.",
    "distractorNote": "Perhatikan konteksnya: 明日はテストの代わりに発表をします。",
    "stimulusId": "dokkai-scene-32"
  },
  {
    "id": "jft-plus-dokkai-97",
    "section": "dokkai",
    "situation": "Papan jalur pendakian",
    "contextJa": "山頂まで二キロ。この先にトイレはありません。日没前にお戻りください。",
    "promptId": "Jarak ke puncak?",
    "options": [
      "12 km",
      "200 m",
      "2 km"
    ],
    "correctAnswer": "2 km",
    "explanationId": "Jarak ke puncak — 2 km. Kata kuncinya 「二キロ」.",
    "distractorNote": "Perhatikan konteksnya: 山頂まで二キロ。",
    "stimulusId": "dokkai-scene-33"
  },
  {
    "id": "jft-plus-dokkai-100",
    "section": "dokkai",
    "situation": "Iklan toko",
    "contextJa": "閉店セール　店内の商品はすべて三割引きです。セール品は返品できません。",
    "promptId": "Alasan obral?",
    "options": [
      "tahun baru",
      "toko akan tutup",
      "pembukaan toko"
    ],
    "correctAnswer": "toko akan tutup",
    "explanationId": "Alasan obral — toko akan tutup. Kata kuncinya 「閉店セール」.",
    "distractorNote": "Perhatikan konteksnya: 閉店セール　店内の商品はすべて三割引きです。",
    "stimulusId": "dokkai-scene-34"
  },
  {
    "id": "jft-plus-dokkai-103",
    "section": "dokkai",
    "situation": "Pengumuman teater",
    "contextJa": "開場は午後一時半、開演は午後二時です。上演中は携帯電話の電源を切ってください。",
    "promptId": "Waktu pintu dibuka?",
    "options": [
      "14.30",
      "14.00",
      "13.30"
    ],
    "correctAnswer": "13.30",
    "explanationId": "Waktu pintu dibuka — 13.30. Kata kuncinya 「午後一時半」.",
    "distractorNote": "Perhatikan konteksnya: 開場は午後一時半、開演は午後二時です。",
    "stimulusId": "dokkai-scene-35"
  },
  {
    "id": "jft-plus-dokkai-106",
    "section": "dokkai",
    "situation": "Surat pembaca",
    "contextJa": "私は毎朝犬と散歩します。先月、公園で近所の人と友達になりました。今は一緒にラジオ体操もしています。",
    "promptId": "Kebiasaan tiap pagi?",
    "options": [
      "bersepeda",
      "berkebun",
      "berjalan dengan anjing"
    ],
    "correctAnswer": "berjalan dengan anjing",
    "explanationId": "Kebiasaan tiap pagi — berjalan dengan anjing. Kata kuncinya 「犬と散歩」.",
    "distractorNote": "Perhatikan konteksnya: 私は毎朝犬と散歩します。",
    "stimulusId": "dokkai-scene-36"
  },
  {
    "id": "jft-plus-dokkai-109",
    "section": "dokkai",
    "situation": "Peraturan asrama",
    "contextJa": "お風呂は午後十一時までです。台所は使った後、掃除してください。友人の宿泊は禁止です。",
    "promptId": "Batas penggunaan kamar mandi?",
    "options": [
      "21.00",
      "23.00",
      "11.00"
    ],
    "correctAnswer": "23.00",
    "explanationId": "Batas penggunaan kamar mandi — 23.00. Kata kuncinya 「午後十一時まで」.",
    "distractorNote": "Perhatikan konteksnya: お風呂は午後十一時までです。",
    "stimulusId": "dokkai-scene-37"
  },
  {
    "id": "jft-plus-dokkai-112",
    "section": "dokkai",
    "situation": "Pemberitahuan pembayaran",
    "contextJa": "今月の電気料金は四千八百円です。この用紙を持ってコンビニでお支払いください。",
    "promptId": "Jenis tagihan?",
    "options": [
      "air",
      "listrik",
      "gas"
    ],
    "correctAnswer": "listrik",
    "explanationId": "Jenis tagihan — listrik. Kata kuncinya 「電気料金」.",
    "distractorNote": "Perhatikan konteksnya: 今月の電気料金は四千八百円です。",
    "stimulusId": "dokkai-scene-38"
  },
  {
    "id": "jft-plus-dokkai-115",
    "section": "dokkai",
    "situation": "Informasi restoran",
    "contextJa": "毎週火曜定休。お昼のラストオーダーは午後二時半です。夜は予約が必要です。",
    "promptId": "Hari tutup rutin?",
    "options": [
      "Kamis",
      "Selasa",
      "Rabu"
    ],
    "correctAnswer": "Selasa",
    "explanationId": "Hari tutup rutin — Selasa. Kata kuncinya 「火曜定休」.",
    "distractorNote": "Perhatikan konteksnya: 毎週火曜定休。",
    "stimulusId": "dokkai-scene-39"
  },
  {
    "id": "jft-plus-dokkai-118",
    "section": "dokkai",
    "situation": "Pesan pelatih",
    "contextJa": "今週の練習は体育館が使えないので、運動場で行います。いつもより三十分早く始めます。",
    "promptId": "Alasan perubahan?",
    "options": [
      "pelatih sakit",
      "hujan",
      "gedung olahraga tidak bisa dipakai"
    ],
    "correctAnswer": "gedung olahraga tidak bisa dipakai",
    "explanationId": "Alasan perubahan — gedung olahraga tidak bisa dipakai. Kata kuncinya 「体育館が使えない」.",
    "distractorNote": "Perhatikan konteksnya: 今週の練習は体育館が使えないので、運動場で行います。",
    "stimulusId": "dokkai-scene-40"
  },
  {
    "id": "jft-plus-dokkai-121",
    "section": "dokkai",
    "situation": "Deskripsi produk",
    "contextJa": "この袋は布でできています。手で洗うことができます。乾燥機は使わないでください。",
    "promptId": "Bahan tas?",
    "options": [
      "kertas",
      "kain",
      "kulit"
    ],
    "correctAnswer": "kain",
    "explanationId": "Bahan tas — kain. Kata kuncinya 「布」.",
    "distractorNote": "Perhatikan konteksnya: この袋は布でできています。",
    "stimulusId": "dokkai-scene-41"
  },
  {
    "id": "jft-plus-dokkai-124",
    "section": "dokkai",
    "situation": "Pengumuman pasar",
    "contextJa": "朝市は毎月第二日曜日、神社の前で開きます。野菜がなくなり次第終了します。",
    "promptId": "Jadwal pasar?",
    "options": [
      "Minggu pertama tiap bulan",
      "Minggu kedua tiap bulan",
      "setiap Minggu"
    ],
    "correctAnswer": "Minggu kedua tiap bulan",
    "explanationId": "Jadwal pasar — Minggu kedua tiap bulan. Kata kuncinya 「毎月第二日曜日」.",
    "distractorNote": "Perhatikan konteksnya: 朝市は毎月第二日曜日、神社の前で開きます。",
    "stimulusId": "dokkai-scene-42"
  },
  {
    "id": "jft-plus-dokkai-127",
    "section": "dokkai",
    "situation": "Catatan rapat",
    "contextJa": "新しい制服は紺色に決まりました。サイズは金曜日までに店長に伝えてください。",
    "promptId": "Warna seragam?",
    "options": [
      "hitam",
      "abu-abu",
      "biru tua"
    ],
    "correctAnswer": "biru tua",
    "explanationId": "Warna seragam — biru tua. Kata kuncinya 「紺色」.",
    "distractorNote": "Perhatikan konteksnya: 新しい制服は紺色に決まりました。",
    "stimulusId": "dokkai-scene-43"
  },
  {
    "id": "jft-plus-dokkai-130",
    "section": "dokkai",
    "situation": "Jadwal kelas",
    "contextJa": "初級クラスは午前中、中級クラスは午後です。どちらも月曜日と水曜日に授業があります。",
    "promptId": "Jam kelas pemula?",
    "options": [
      "siang",
      "malam",
      "pagi"
    ],
    "correctAnswer": "pagi",
    "explanationId": "Jam kelas pemula — pagi. Kata kuncinya 「午前中」.",
    "distractorNote": "Perhatikan konteksnya: 初級クラスは午前中、中級クラスは午後です。",
    "stimulusId": "dokkai-scene-44"
  },
  {
    "id": "jft-plus-dokkai-133",
    "section": "dokkai",
    "situation": "Pemberitahuan toko",
    "contextJa": "改装のため、今月二十日まで休みます。二十一日から営業します。休みの間もネット注文はできます。",
    "promptId": "Alasan libur?",
    "options": [
      "libur nasional",
      "pindah kota",
      "renovasi"
    ],
    "correctAnswer": "renovasi",
    "explanationId": "Alasan libur — renovasi. Kata kuncinya 「改装」.",
    "distractorNote": "Perhatikan konteksnya: 改装のため、今月二十日まで休みます。",
    "stimulusId": "dokkai-scene-45"
  },
  {
    "id": "jft-plus-dokkai-136",
    "section": "dokkai",
    "situation": "Undangan pesta",
    "contextJa": "リーさんの送別会をします。会費は一人三千円です。参加しない人も返事をください。",
    "promptId": "Jenis acara?",
    "options": [
      "pernikahan",
      "perpisahan",
      "penyambutan"
    ],
    "correctAnswer": "perpisahan",
    "explanationId": "Jenis acara — perpisahan. Kata kuncinya 「送別会」.",
    "distractorNote": "Perhatikan konteksnya: リーさんの送別会をします。",
    "stimulusId": "dokkai-scene-46"
  },
  {
    "id": "jft-plus-dokkai-139",
    "section": "dokkai",
    "situation": "Papan parkir",
    "contextJa": "最初の一時間は無料。その後は三十分ごとに百円。店で買い物をした人は駐車券をレジに出してください。",
    "promptId": "Durasi bebas biaya awal?",
    "options": [
      "setengah jam",
      "satu jam",
      "dua jam"
    ],
    "correctAnswer": "satu jam",
    "explanationId": "Durasi bebas biaya awal — satu jam. Kata kuncinya 「一時間は無料」.",
    "distractorNote": "Perhatikan konteksnya: 最初の一時間は無料。",
    "stimulusId": "dokkai-scene-47"
  },
  {
    "id": "jft-plus-dokkai-142",
    "section": "dokkai",
    "situation": "Tiket konser",
    "contextJa": "このチケットは一名様に限り有効です。全席自由です。飲食は会場の外でお願いします。",
    "promptId": "Jumlah orang per tiket?",
    "options": [
      "satu",
      "dua",
      "tiga"
    ],
    "correctAnswer": "satu",
    "explanationId": "Jumlah orang per tiket — satu. Kata kuncinya 「一名様」.",
    "distractorNote": "Perhatikan konteksnya: このチケットは一名様に限り有効です。",
    "stimulusId": "dokkai-scene-48"
  },
  {
    "id": "jft-plus-dokkai-145",
    "section": "dokkai",
    "situation": "Perjalanan sekolah",
    "contextJa": "京都へは夜行バスで行きました。朝六時に着いたので、まず駅で朝食を取りました。",
    "promptId": "Transportasi ke Kyoto?",
    "options": [
      "kereta cepat",
      "pesawat",
      "bus malam"
    ],
    "correctAnswer": "bus malam",
    "explanationId": "Transportasi ke kyoto — bus malam. Kata kuncinya 「夜行バス」.",
    "distractorNote": "Perhatikan konteksnya: 京都へは夜行バスで行きました。",
    "stimulusId": "dokkai-scene-49"
  },
  {
    "id": "jft-plus-dokkai-148",
    "section": "dokkai",
    "situation": "Papan penyewaan",
    "contextJa": "貸し傘は入口にあります。使った後は翌日までに、この店か駅前の支店に返してください。",
    "promptId": "Lokasi payung?",
    "options": [
      "pintu masuk",
      "pintu belakang",
      "kasir"
    ],
    "correctAnswer": "pintu masuk",
    "explanationId": "Lokasi payung — pintu masuk. Kata kuncinya 「入口」.",
    "distractorNote": "Perhatikan konteksnya: 貸し傘は入口にあります。",
    "stimulusId": "dokkai-scene-50"
  },
  {
    "id": "jft-plus-dokkai-151",
    "section": "dokkai",
    "situation": "Selebaran toko",
    "contextJa": "学生証を見せると、飲み物が五十円引きになります。土日は対象外です。",
    "promptId": "Syarat mendapat diskon?",
    "options": [
      "kartu bank",
      "kartu pelajar",
      "kartu keluarga"
    ],
    "correctAnswer": "kartu pelajar",
    "explanationId": "Syarat mendapat diskon — kartu pelajar. Kata kuncinya 「学生証」.",
    "distractorNote": "Perhatikan konteksnya: 学生証を見せると、飲み物が五十円引きになります。",
    "stimulusId": "dokkai-scene-51"
  },
  {
    "id": "jft-plus-dokkai-154",
    "section": "dokkai",
    "situation": "Pesan perpindahan",
    "contextJa": "転勤で来月から仙台に住みます。新しい住所は引っ越してからお知らせします。",
    "promptId": "Alasan pindah?",
    "options": [
      "menikah",
      "mutasi kerja",
      "kuliah"
    ],
    "correctAnswer": "mutasi kerja",
    "explanationId": "Alasan pindah — mutasi kerja. Kata kuncinya 「転勤」.",
    "distractorNote": "Perhatikan konteksnya: 転勤で来月から仙台に住みます。",
    "stimulusId": "dokkai-scene-52"
  },
  {
    "id": "jft-plus-dokkai-157",
    "section": "dokkai",
    "situation": "Pengumuman festival",
    "contextJa": "太鼓の体験は小学生から参加できます。申し込みは当日会場で受け付けます。",
    "promptId": "Kegiatan yang bisa dicoba?",
    "options": [
      "tari",
      "drum Jepang",
      "kaligrafi"
    ],
    "correctAnswer": "drum Jepang",
    "explanationId": "Kegiatan yang bisa dicoba — drum Jepang. Kata kuncinya 「太鼓」.",
    "distractorNote": "Perhatikan konteksnya: 太鼓の体験は小学生から参加できます。",
    "stimulusId": "dokkai-scene-53"
  },
  {
    "id": "jft-plus-dokkai-160",
    "section": "dokkai",
    "situation": "Daftar tugas",
    "contextJa": "開店前：山本さんは床の掃除、キムさんは商品のチェック。二人で店の前に旗を立ててください。",
    "promptId": "Tugas Yamamoto?",
    "options": [
      "membersihkan lantai",
      "memeriksa barang",
      "menghitung uang"
    ],
    "correctAnswer": "membersihkan lantai",
    "explanationId": "Tugas yamamoto — membersihkan lantai. Kata kuncinya 「床の掃除」.",
    "distractorNote": "Perhatikan konteksnya: 開店前：山本さんは床の掃除、キムさんは商品のチェック。",
    "stimulusId": "dokkai-scene-54"
  },
  {
    "id": "jft-plus-dokkai-163",
    "section": "dokkai",
    "situation": "Informasi lokakarya",
    "contextJa": "親子でパンを作りませんか。定員は十組です。持ち帰り用の袋をご持参ください。",
    "promptId": "Pasangan peserta?",
    "options": [
      "dua teman kantor",
      "dua guru",
      "orang tua dan anak"
    ],
    "correctAnswer": "orang tua dan anak",
    "explanationId": "Pasangan peserta — orang tua dan anak. Kata kuncinya 「親子」.",
    "distractorNote": "Perhatikan konteksnya: 親子でパンを作りませんか。",
    "stimulusId": "dokkai-scene-55"
  },
  {
    "id": "jft-plus-dokkai-166",
    "section": "dokkai",
    "situation": "Papan pengumuman halte",
    "contextJa": "道路工事のため、今週はこのバス停に止まりません。病院前のバス停をご利用ください。来週の月曜日から元に戻ります。",
    "promptId": "Penyebab perubahan?",
    "options": [
      "hujan",
      "perbaikan jalan",
      "perayaan"
    ],
    "correctAnswer": "perbaikan jalan",
    "explanationId": "Penyebab perubahan — perbaikan jalan. Kata kuncinya 「道路工事」.",
    "distractorNote": "Perhatikan konteksnya: 道路工事のため、今週はこのバス停に止まりません。",
    "stimulusId": "dokkai-scene-56"
  },
  {
    "id": "jft-plus-dokkai-169",
    "section": "dokkai",
    "situation": "Pesan pelanggan",
    "contextJa": "昨日注文した机が届きました。脚が一本足りません。足りない分だけ送っていただけますか。",
    "promptId": "Barang yang diterima?",
    "options": [
      "meja",
      "kursi",
      "rak"
    ],
    "correctAnswer": "meja",
    "explanationId": "Barang yang diterima — meja. Kata kuncinya 「机」.",
    "distractorNote": "Perhatikan konteksnya: 昨日注文した机が届きました。",
    "stimulusId": "dokkai-scene-57"
  },
  {
    "id": "jft-plus-dokkai-172",
    "section": "dokkai",
    "situation": "Catatan harian",
    "contextJa": "昨日は初めて一人で寿司を作りました。形はきれいにできませんでしたが、家族はおいしいと言ってくれました。",
    "promptId": "Pengalaman membuat sushi sendiri?",
    "options": [
      "kebiasaan harian",
      "kedua kali",
      "pertama kali"
    ],
    "correctAnswer": "pertama kali",
    "explanationId": "Pengalaman membuat sushi sendiri — pertama kali. Kata kuncinya 「初めて」.",
    "distractorNote": "Perhatikan konteksnya: 昨日は初めて一人で寿司を作りました。",
    "stimulusId": "dokkai-scene-58"
  },
  {
    "id": "jft-plus-dokkai-175",
    "section": "dokkai",
    "situation": "Jadwal film",
    "contextJa": "映画は日本語で上映します。英語の字幕があります。上映時間は九十分です。",
    "promptId": "Bahasa suara film?",
    "options": [
      "Korea",
      "Jepang",
      "Inggris"
    ],
    "correctAnswer": "Jepang",
    "explanationId": "Bahasa suara film — Jepang. Kata kuncinya 「日本語」.",
    "distractorNote": "Perhatikan konteksnya: 映画は日本語で上映します。",
    "stimulusId": "dokkai-scene-59"
  },
  {
    "id": "jft-plus-dokkai-178",
    "section": "dokkai",
    "situation": "Peraturan apartemen",
    "contextJa": "共用の廊下に物を置かないでください。ベビーカーも室内に入れてください。お問い合わせは管理会社へ。",
    "promptId": "Lokasi larangan menyimpan barang?",
    "options": [
      "gudang",
      "kamar pribadi",
      "koridor bersama"
    ],
    "correctAnswer": "koridor bersama",
    "explanationId": "Lokasi larangan menyimpan barang — koridor bersama. Kata kuncinya 「共用の廊下」.",
    "distractorNote": "Perhatikan konteksnya: 共用の廊下に物を置かないでください。",
    "stimulusId": "dokkai-scene-60"
  },
  {
    "id": "jft-plus-dokkai-181",
    "section": "dokkai",
    "situation": "Pengumuman kelas seni",
    "contextJa": "次回は外で絵を描きます。色鉛筆を持ってきてください。雨の場合は教室で写真を見ながら描きます。",
    "promptId": "Lokasi saat cuaca baik?",
    "options": [
      "museum",
      "kelas",
      "luar ruangan"
    ],
    "correctAnswer": "luar ruangan",
    "explanationId": "Lokasi saat cuaca baik — luar ruangan. Kata kuncinya 「外で」.",
    "distractorNote": "Perhatikan konteksnya: 次回は外で絵を描きます。",
    "stimulusId": "dokkai-scene-61"
  },
  {
    "id": "jft-plus-dokkai-184",
    "section": "dokkai",
    "situation": "Iklan salon",
    "contextJa": "初めてのお客様はカットが千円になります。この画面を受付のときに見せてください。",
    "promptId": "Sasaran promosi?",
    "options": [
      "semua anggota",
      "pelanggan baru",
      "pelanggan tetap"
    ],
    "correctAnswer": "pelanggan baru",
    "explanationId": "Sasaran promosi — pelanggan baru. Kata kuncinya 「初めてのお客様」.",
    "distractorNote": "Perhatikan konteksnya: 初めてのお客様はカットが千円になります。",
    "stimulusId": "dokkai-scene-62"
  },
  {
    "id": "jft-plus-dokkai-187",
    "section": "dokkai",
    "situation": "Layanan penginapan",
    "contextJa": "チェックアウトは午前十時です。その後もフロントで荷物をお預かりします。貴重品はお預かりできません。",
    "promptId": "Jam keluar?",
    "options": [
      "10.00",
      "11.00",
      "22.00"
    ],
    "correctAnswer": "10.00",
    "explanationId": "Jam keluar — 10.00. Kata kuncinya 「午前十時」.",
    "distractorNote": "Perhatikan konteksnya: チェックアウトは午前十時です。",
    "stimulusId": "dokkai-scene-63"
  },
  {
    "id": "jft-plus-dokkai-190",
    "section": "dokkai",
    "situation": "Pesan toko buku",
    "contextJa": "ご注文の辞書は入荷しました。お取り置きは一週間です。ご来店の際は注文番号をお知らせください。",
    "promptId": "Status kamus?",
    "options": [
      "dibatalkan",
      "sudah tiba",
      "habis"
    ],
    "correctAnswer": "sudah tiba",
    "explanationId": "Status kamus — sudah tiba. Kata kuncinya 「入荷しました」.",
    "distractorNote": "Perhatikan konteksnya: ご注文の辞書は入荷しました。",
    "stimulusId": "dokkai-scene-64"
  },
  {
    "id": "jft-plus-dokkai-193",
    "section": "dokkai",
    "situation": "Jadwal keberangkatan",
    "contextJa": "急行は九時十分発、九時五十分着です。普通列車は九時発、十時着です。九時四十五分から受付が始まります。九時五十五分までに受付を済ませてください。",
    "promptId": "Kereta mana yang tiba sebelum batas akhir pendaftaran?",
    "options": [
      "keduanya",
      "hanya kereta ekspres",
      "hanya kereta biasa"
    ],
    "correctAnswer": "hanya kereta ekspres",
    "explanationId": "急行 tiba pukul 09.50, lima menit sebelum batas pukul 09.55.",
    "distractorNote": "普通列車 tiba pukul 10.00 meskipun berangkat lebih awal.",
    "stimulusId": "dokkai-scene-65"
  },
  {
    "id": "jft-plus-dokkai-2",
    "section": "dokkai",
    "situation": "Pengumuman sekolah",
    "contextJa": "遠足のお知らせ　集合：校門前　出発：午前八時　雨天中止",
    "promptId": "Waktu berangkat?",
    "options": [
      "20.00",
      "08.00",
      "08.30"
    ],
    "correctAnswer": "08.00",
    "explanationId": "Waktu berangkat — 08.00. Kata kuncinya 「午前八時」.",
    "distractorNote": "Perhatikan konteksnya: 遠足のお知らせ　集合：校門前　出発：午前八時　雨天中止",
    "stimulusId": "dokkai-scene-1"
  },
  {
    "id": "jft-plus-dokkai-5",
    "section": "dokkai",
    "situation": "Kartu anggota",
    "contextJa": "このカードは本人のみ使えます。有効期間は一年間です。更新は窓口でお願いします。",
    "promptId": "Masa berlaku?",
    "options": [
      "dua tahun",
      "sebulan",
      "setahun"
    ],
    "correctAnswer": "setahun",
    "explanationId": "Masa berlaku — setahun. Kata kuncinya 「一年間」.",
    "distractorNote": "Perhatikan konteksnya: 有効期間は一年間です。",
    "stimulusId": "dokkai-scene-2"
  },
  {
    "id": "jft-plus-dokkai-8",
    "section": "dokkai",
    "situation": "Pesan di kulkas",
    "contextJa": "カレーは鍋の中です。食べる前に温めてね。サラダは明日のお弁当用だから食べないでね。",
    "promptId": "Tindakan sebelum makan?",
    "options": [
      "cuci",
      "panaskan",
      "dinginkan"
    ],
    "correctAnswer": "panaskan",
    "explanationId": "Tindakan sebelum makan — panaskan. Kata kuncinya 「温めて」.",
    "distractorNote": "Perhatikan konteksnya: 食べる前に温めてね。",
    "stimulusId": "dokkai-scene-3"
  },
  {
    "id": "jft-plus-dokkai-11",
    "section": "dokkai",
    "situation": "Petunjuk loker",
    "contextJa": "利用料金は一回三百円です。百円玉を入れてください。夜十時までに荷物を出してください。",
    "promptId": "Pecahan uang?",
    "options": [
      "koin 500 yen",
      "lembar 1.000 yen",
      "koin 100 yen"
    ],
    "correctAnswer": "koin 100 yen",
    "explanationId": "Pecahan uang — koin 100 yen. Kata kuncinya 「百円玉」.",
    "distractorNote": "Perhatikan konteksnya: 百円玉を入れてください。",
    "stimulusId": "dokkai-scene-4"
  },
  {
    "id": "jft-plus-dokkai-14",
    "section": "dokkai",
    "situation": "Pengumuman kantor",
    "contextJa": "節電のため、昼休みは照明を消します。受付の電気は消さないでください。",
    "promptId": "Yang dimatikan?",
    "options": [
      "lampu",
      "AC",
      "komputer"
    ],
    "correctAnswer": "lampu",
    "explanationId": "Yang dimatikan — lampu. Kata kuncinya 「照明」.",
    "distractorNote": "Perhatikan konteksnya: 節電のため、昼休みは照明を消します。",
    "stimulusId": "dokkai-scene-5"
  },
  {
    "id": "jft-plus-dokkai-17",
    "section": "dokkai",
    "situation": "Iklan pekerjaan",
    "contextJa": "パン屋の販売スタッフ募集。勤務：土日、朝七時から。時給千二百円。",
    "promptId": "Hari kerja?",
    "options": [
      "Jumat saja",
      "Senin sampai Jumat",
      "Sabtu dan Minggu"
    ],
    "correctAnswer": "Sabtu dan Minggu",
    "explanationId": "Hari kerja — Sabtu dan Minggu. Kata kuncinya 「土日」.",
    "distractorNote": "Perhatikan konteksnya: 勤務：土日、朝七時から。",
    "stimulusId": "dokkai-scene-6"
  },
  {
    "id": "jft-plus-dokkai-20",
    "section": "dokkai",
    "situation": "Jadwal sampah",
    "contextJa": "資源ごみの日　水曜日：新聞、雑誌　金曜日：缶とびん　朝八時までに出してください。",
    "promptId": "Sampah hari Jumat?",
    "options": [
      "karton dan koran",
      "kaleng dan botol",
      "koran dan majalah"
    ],
    "correctAnswer": "kaleng dan botol",
    "explanationId": "Sampah hari jumat — kaleng dan botol. Kata kuncinya 「缶とびん」.",
    "distractorNote": "Perhatikan konteksnya: 資源ごみの日　水曜日：新聞、雑誌　金曜日：缶とびん　朝八時までに出してください。",
    "stimulusId": "dokkai-scene-7"
  },
  {
    "id": "jft-plus-dokkai-23",
    "section": "dokkai",
    "situation": "Pengumuman kolam",
    "contextJa": "小学生以下は大人と一緒に入ってください。水泳帽が必要です。帽子の貸し出しはありません。",
    "promptId": "Perlengkapan wajib?",
    "options": [
      "sarung tangan",
      "topi renang",
      "kacamata"
    ],
    "correctAnswer": "topi renang",
    "explanationId": "Perlengkapan wajib — topi renang. Kata kuncinya 「水泳帽」.",
    "distractorNote": "Perhatikan konteksnya: 水泳帽が必要です。",
    "stimulusId": "dokkai-scene-8"
  },
  {
    "id": "jft-plus-dokkai-26",
    "section": "dokkai",
    "situation": "Surel undangan",
    "contextJa": "来月、結婚します。式は神戸で行います。出席できるかどうか、今月末までに教えてください。",
    "promptId": "Kota acara?",
    "options": [
      "Kobe",
      "Kyoto",
      "Tokyo"
    ],
    "correctAnswer": "Kobe",
    "explanationId": "Kota acara — Kobe. Kata kuncinya 「神戸」.",
    "distractorNote": "Perhatikan konteksnya: 式は神戸で行います。",
    "stimulusId": "dokkai-scene-9"
  },
  {
    "id": "jft-plus-dokkai-29",
    "section": "dokkai",
    "situation": "Kantin",
    "contextJa": "本日の定食：焼き魚、ご飯、みそ汁。ご飯のおかわりは一回無料です。食器は返却口へ。",
    "promptId": "Ketentuan tambah nasi?",
    "options": [
      "selalu berbayar",
      "gratis sekali",
      "gratis tanpa batas"
    ],
    "correctAnswer": "gratis sekali",
    "explanationId": "Ketentuan tambah nasi — gratis sekali. Kata kuncinya 「一回無料」.",
    "distractorNote": "Perhatikan konteksnya: ご飯のおかわりは一回無料です。",
    "stimulusId": "dokkai-scene-10"
  },
  {
    "id": "jft-plus-dokkai-32",
    "section": "dokkai",
    "situation": "Catatan kerja",
    "contextJa": "佐藤さんへ　届いた野菜は冷蔵庫に入れました。空の箱は明日の朝返してください。林",
    "promptId": "Tempat penyimpanan?",
    "options": [
      "kulkas",
      "gudang",
      "teras"
    ],
    "correctAnswer": "kulkas",
    "explanationId": "Tempat penyimpanan — kulkas. Kata kuncinya 「冷蔵庫」.",
    "distractorNote": "Perhatikan konteksnya: 佐藤さんへ　届いた野菜は冷蔵庫に入れました。",
    "stimulusId": "dokkai-scene-11"
  },
  {
    "id": "jft-plus-dokkai-35",
    "section": "dokkai",
    "situation": "Pameran",
    "contextJa": "世界の写真展　会場：市民ホール　入場は無料。月曜休館。",
    "promptId": "Lokasi acara?",
    "options": [
      "aula warga",
      "sekolah",
      "stasiun"
    ],
    "correctAnswer": "aula warga",
    "explanationId": "Lokasi acara — aula warga. Kata kuncinya 「市民ホール」.",
    "distractorNote": "Perhatikan konteksnya: 世界の写真展　会場：市民ホール　入場は無料。",
    "stimulusId": "dokkai-scene-12"
  },
  {
    "id": "jft-plus-dokkai-38",
    "section": "dokkai",
    "situation": "Jadwal pengiriman",
    "contextJa": "注文から三日以内に発送します。五千円以上のご注文は送料無料です。海外には送れません。",
    "promptId": "Minimal belanja bebas ongkir?",
    "options": [
      "500 yen",
      "50.000 yen",
      "5.000 yen"
    ],
    "correctAnswer": "5.000 yen",
    "explanationId": "Minimal belanja bebas ongkir — 5.000 yen. Kata kuncinya 「五千円以上」.",
    "distractorNote": "Perhatikan konteksnya: 五千円以上のご注文は送料無料です。",
    "stimulusId": "dokkai-scene-13"
  },
  {
    "id": "jft-plus-dokkai-41",
    "section": "dokkai",
    "situation": "Papan stasiun",
    "contextJa": "忘れ物センターは改札の外にあります。受付は午前十時からです。受け取りには身分証明書が必要です。",
    "promptId": "Jam buka?",
    "options": [
      "22.00",
      "09.00",
      "10.00"
    ],
    "correctAnswer": "10.00",
    "explanationId": "Jam buka — 10.00. Kata kuncinya 「午前十時から」.",
    "distractorNote": "Perhatikan konteksnya: 受付は午前十時からです。",
    "stimulusId": "dokkai-scene-14"
  },
  {
    "id": "jft-plus-dokkai-44",
    "section": "dokkai",
    "situation": "Pesan teman kos",
    "contextJa": "今夜は会社の飲み会で遅くなります。夕飯はいりません。鍵を持っているので、先に寝てください。",
    "promptId": "Yang tidak perlu disiapkan?",
    "options": [
      "kunci",
      "makan malam",
      "sarapan"
    ],
    "correctAnswer": "makan malam",
    "explanationId": "Yang tidak perlu disiapkan — makan malam. Kata kuncinya 「夕飯」.",
    "distractorNote": "Perhatikan konteksnya: 夕飯はいりません。",
    "stimulusId": "dokkai-scene-15"
  },
  {
    "id": "jft-plus-dokkai-47",
    "section": "dokkai",
    "situation": "Brosur bus",
    "contextJa": "こども運賃は大人の半額です。運賃は降りるときに払います。後ろのドアから乗ってください。",
    "promptId": "Waktu membayar?",
    "options": [
      "saat turun",
      "saat naik",
      "sebelum naik"
    ],
    "correctAnswer": "saat turun",
    "explanationId": "Waktu membayar — saat turun. Kata kuncinya 「降りるとき」.",
    "distractorNote": "Perhatikan konteksnya: 運賃は降りるときに払います。",
    "stimulusId": "dokkai-scene-16"
  },
  {
    "id": "jft-plus-dokkai-50",
    "section": "dokkai",
    "situation": "Kursus warga",
    "contextJa": "外国人のための日本語教室。毎週木曜の夜、公民館で開きます。申し込みはメールでお願いします。",
    "promptId": "Jadwal kelas?",
    "options": [
      "Selasa malam",
      "Kamis pagi",
      "Kamis malam"
    ],
    "correctAnswer": "Kamis malam",
    "explanationId": "Jadwal kelas — Kamis malam. Kata kuncinya 「木曜の夜」.",
    "distractorNote": "Perhatikan konteksnya: 毎週木曜の夜、公民館で開きます。",
    "stimulusId": "dokkai-scene-17"
  },
  {
    "id": "jft-plus-dokkai-53",
    "section": "dokkai",
    "situation": "Surat keluarga",
    "contextJa": "先週娘が生まれました。名前は花です。母も赤ちゃんも元気です。",
    "promptId": "Nama bayi?",
    "options": [
      "Hana",
      "Haru",
      "Yuki"
    ],
    "correctAnswer": "Hana",
    "explanationId": "Nama bayi — Hana. Kata kuncinya 「花」.",
    "distractorNote": "Perhatikan konteksnya: 名前は花です。",
    "stimulusId": "dokkai-scene-18"
  },
  {
    "id": "jft-plus-dokkai-56",
    "section": "dokkai",
    "situation": "Perawatan gedung",
    "contextJa": "外壁の工事は七月一日から二週間です。工事中、ベランダに洗濯物を干さないでください。",
    "promptId": "Lama pengerjaan?",
    "options": [
      "seminggu",
      "dua bulan",
      "dua minggu"
    ],
    "correctAnswer": "dua minggu",
    "explanationId": "Lama pengerjaan — dua minggu. Kata kuncinya 「二週間」.",
    "distractorNote": "Perhatikan konteksnya: 外壁の工事は七月一日から二週間です。",
    "stimulusId": "dokkai-scene-19"
  },
  {
    "id": "jft-plus-dokkai-59",
    "section": "dokkai",
    "situation": "Pesan perpustakaan",
    "contextJa": "予約した本が届きました。今週の土曜日までに二階のカウンターへ来てください。図書カードを忘れずに。",
    "promptId": "Lokasi pengambilan?",
    "options": [
      "loket lantai satu",
      "rak majalah",
      "loket lantai dua"
    ],
    "correctAnswer": "loket lantai dua",
    "explanationId": "Lokasi pengambilan — loket lantai dua. Kata kuncinya 「二階のカウンター」.",
    "distractorNote": "Perhatikan konteksnya: 今週の土曜日までに二階のカウンターへ来てください。",
    "stimulusId": "dokkai-scene-20"
  },
  {
    "id": "jft-plus-dokkai-62",
    "section": "dokkai",
    "situation": "Catatan perjalanan",
    "contextJa": "朝、レンタカーで湖へ行きました。途中で道に迷って、予定より一時間遅く着きました。",
    "promptId": "Penyebab keterlambatan?",
    "options": [
      "tersesat",
      "macet",
      "mobil mogok"
    ],
    "correctAnswer": "tersesat",
    "explanationId": "Penyebab keterlambatan — tersesat. Kata kuncinya 「道に迷って」.",
    "distractorNote": "Perhatikan konteksnya: 途中で道に迷って、予定より一時間遅く着きました。",
    "stimulusId": "dokkai-scene-21"
  },
  {
    "id": "jft-plus-dokkai-65",
    "section": "dokkai",
    "situation": "Pengumuman laundry",
    "contextJa": "この洗濯機は毛布専用です。洗剤は自動で入ります。洗濯に四十分かかります。",
    "promptId": "Yang dimasukkan otomatis?",
    "options": [
      "selimut",
      "deterjen",
      "uang koin"
    ],
    "correctAnswer": "deterjen",
    "explanationId": "Yang dimasukkan otomatis — deterjen. Kata kuncinya 「洗剤」.",
    "distractorNote": "Perhatikan konteksnya: 洗剤は自動で入ります。",
    "stimulusId": "dokkai-scene-22"
  },
  {
    "id": "jft-plus-dokkai-68",
    "section": "dokkai",
    "situation": "Brosur wisata",
    "contextJa": "紅葉を楽しむバスツアー。料金には昼食が含まれます。温泉に入る方は別に六百円必要です。",
    "promptId": "Yang termasuk harga?",
    "options": [
      "makan malam",
      "makan siang",
      "mandi air panas"
    ],
    "correctAnswer": "makan siang",
    "explanationId": "Yang termasuk harga — makan siang. Kata kuncinya 「昼食」.",
    "distractorNote": "Perhatikan konteksnya: 料金には昼食が含まれます。",
    "stimulusId": "dokkai-scene-23"
  },
  {
    "id": "jft-plus-dokkai-71",
    "section": "dokkai",
    "situation": "Pesan grup",
    "contextJa": "明日の試合は相手の学校で行います。電車で行く人は駅の時計の下に集まってください。自転車で行く人は直接会場へ。",
    "promptId": "Titik kumpul pengguna kereta?",
    "options": [
      "bawah jam stasiun",
      "halte",
      "peron"
    ],
    "correctAnswer": "bawah jam stasiun",
    "explanationId": "Titik kumpul pengguna kereta — bawah jam stasiun. Kata kuncinya 「駅の時計の下」.",
    "distractorNote": "Perhatikan konteksnya: 電車で行く人は駅の時計の下に集まってください。",
    "stimulusId": "dokkai-scene-24"
  },
  {
    "id": "jft-plus-dokkai-74",
    "section": "dokkai",
    "situation": "Iklan rumah",
    "contextJa": "駅から徒歩五分。家賃は月六万円、駐車場代は別です。ペット可。",
    "promptId": "Sewa bulanan?",
    "options": [
      "6.000 yen",
      "600.000 yen",
      "60.000 yen"
    ],
    "correctAnswer": "60.000 yen",
    "explanationId": "Sewa bulanan — 60.000 yen. Kata kuncinya 「六万円」.",
    "distractorNote": "Perhatikan konteksnya: 家賃は月六万円、駐車場代は別です。",
    "stimulusId": "dokkai-scene-25"
  },
  {
    "id": "jft-plus-dokkai-77",
    "section": "dokkai",
    "situation": "Aturan ruang belajar",
    "contextJa": "私語禁止。飲み物はふたのあるものだけ持ち込めます。電話は廊下でお願いします。",
    "promptId": "Syarat membawa minuman?",
    "options": [
      "minuman panas saja",
      "gelas terbuka",
      "wadah bertutup"
    ],
    "correctAnswer": "wadah bertutup",
    "explanationId": "Syarat membawa minuman — wadah bertutup. Kata kuncinya 「ふたのあるもの」.",
    "distractorNote": "Perhatikan konteksnya: 飲み物はふたのあるものだけ持ち込めます。",
    "stimulusId": "dokkai-scene-26"
  },
  {
    "id": "jft-plus-dokkai-80",
    "section": "dokkai",
    "situation": "Undangan relawan",
    "contextJa": "海岸でごみを拾いませんか。参加費は無料です。軍手はこちらで用意します。飲み物は各自で持ってきてください。",
    "promptId": "Yang disediakan panitia?",
    "options": [
      "sarung tangan kerja",
      "makanan",
      "minuman"
    ],
    "correctAnswer": "sarung tangan kerja",
    "explanationId": "Yang disediakan panitia — sarung tangan kerja. Kata kuncinya 「軍手」.",
    "distractorNote": "Perhatikan konteksnya: 軍手はこちらで用意します。",
    "stimulusId": "dokkai-scene-27"
  },
  {
    "id": "jft-plus-dokkai-83",
    "section": "dokkai",
    "situation": "Formulir acara",
    "contextJa": "参加申込書に名前と電話番号を書いてください。住所は書かなくてもいいです。提出先は事務室です。",
    "promptId": "Data opsional?",
    "options": [
      "alamat",
      "nama",
      "nomor telepon"
    ],
    "correctAnswer": "alamat",
    "explanationId": "Data opsional — alamat. Kata kuncinya 「住所」.",
    "distractorNote": "Perhatikan konteksnya: 住所は書かなくてもいいです。",
    "stimulusId": "dokkai-scene-28"
  },
  {
    "id": "jft-plus-dokkai-86",
    "section": "dokkai",
    "situation": "Jadwal loket",
    "contextJa": "平日：九時〜午後六時。土曜：午前中のみ。日曜・祝日：休み。",
    "promptId": "Jam layanan Sabtu?",
    "options": [
      "hanya pagi",
      "hanya sore",
      "seharian"
    ],
    "correctAnswer": "hanya pagi",
    "explanationId": "Jam layanan sabtu — hanya pagi. Kata kuncinya 「午前中のみ」.",
    "distractorNote": "Perhatikan konteksnya: 土曜：午前中のみ。",
    "stimulusId": "dokkai-scene-29"
  },
  {
    "id": "jft-plus-dokkai-89",
    "section": "dokkai",
    "situation": "Kartu diskon",
    "contextJa": "この券は店内でのお食事に使えます。一人一枚までです。ほかの割引券と一緒には使えません。",
    "promptId": "Batas kupon?",
    "options": [
      "satu per keluarga",
      "tanpa batas",
      "satu per orang"
    ],
    "correctAnswer": "satu per orang",
    "explanationId": "Batas kupon — satu per orang. Kata kuncinya 「一人一枚」.",
    "distractorNote": "Perhatikan konteksnya: 一人一枚までです。",
    "stimulusId": "dokkai-scene-30"
  },
  {
    "id": "jft-plus-dokkai-92",
    "section": "dokkai",
    "situation": "Ulasan penginapan",
    "contextJa": "部屋は狭かったですが、窓から海が見えました。一番よかったのは朝ご飯です。",
    "promptId": "Pemandangan dari jendela?",
    "options": [
      "laut",
      "sawah",
      "gunung"
    ],
    "correctAnswer": "laut",
    "explanationId": "Pemandangan dari jendela — laut. Kata kuncinya 「窓から海が見えました」.",
    "distractorNote": "Perhatikan konteksnya: 部屋は狭かったですが、窓から海が見えました。",
    "stimulusId": "dokkai-scene-31"
  },
  {
    "id": "jft-plus-dokkai-95",
    "section": "dokkai",
    "situation": "Pesan guru",
    "contextJa": "明日はテストの代わりに発表をします。三人で一組です。発表時間は一組五分です。",
    "promptId": "Anggota per kelompok?",
    "options": [
      "tiga",
      "dua",
      "lima"
    ],
    "correctAnswer": "tiga",
    "explanationId": "Anggota per kelompok — tiga. Kata kuncinya 「三人」.",
    "distractorNote": "Perhatikan konteksnya: 三人で一組です。",
    "stimulusId": "dokkai-scene-32"
  },
  {
    "id": "jft-plus-dokkai-98",
    "section": "dokkai",
    "situation": "Papan jalur pendakian",
    "contextJa": "山頂まで二キロ。この先にトイレはありません。日没前にお戻りください。",
    "promptId": "Fasilitas yang tidak tersedia lagi?",
    "options": [
      "air minum",
      "toilet",
      "bangku"
    ],
    "correctAnswer": "toilet",
    "explanationId": "Fasilitas yang tidak tersedia lagi — toilet. Kata kuncinya 「トイレはありません」.",
    "distractorNote": "Perhatikan konteksnya: この先にトイレはありません。",
    "stimulusId": "dokkai-scene-33"
  },
  {
    "id": "jft-plus-dokkai-101",
    "section": "dokkai",
    "situation": "Iklan toko",
    "contextJa": "閉店セール　店内の商品はすべて三割引きです。セール品は返品できません。",
    "promptId": "Besar potongan?",
    "options": [
      "3 persen",
      "30 persen",
      "70 persen"
    ],
    "correctAnswer": "30 persen",
    "explanationId": "Besar potongan — 30 persen. Kata kuncinya 「三割引き」.",
    "distractorNote": "Perhatikan konteksnya: 閉店セール　店内の商品はすべて三割引きです。",
    "stimulusId": "dokkai-scene-34"
  },
  {
    "id": "jft-plus-dokkai-104",
    "section": "dokkai",
    "situation": "Pengumuman teater",
    "contextJa": "開場は午後一時半、開演は午後二時です。上演中は携帯電話の電源を切ってください。",
    "promptId": "Waktu pertunjukan dimulai?",
    "options": [
      "13.30",
      "02.00",
      "14.00"
    ],
    "correctAnswer": "14.00",
    "explanationId": "Waktu pertunjukan dimulai — 14.00. Kata kuncinya 「午後二時」.",
    "distractorNote": "Perhatikan konteksnya: 開場は午後一時半、開演は午後二時です。",
    "stimulusId": "dokkai-scene-35"
  },
  {
    "id": "jft-plus-dokkai-107",
    "section": "dokkai",
    "situation": "Surat pembaca",
    "contextJa": "私は毎朝犬と散歩します。先月、公園で近所の人と友達になりました。今は一緒にラジオ体操もしています。",
    "promptId": "Teman baru?",
    "options": [
      "guru",
      "tetangga",
      "rekan kantor"
    ],
    "correctAnswer": "tetangga",
    "explanationId": "Teman baru — tetangga. Kata kuncinya 「近所の人」.",
    "distractorNote": "Perhatikan konteksnya: 先月、公園で近所の人と友達になりました。",
    "stimulusId": "dokkai-scene-36"
  },
  {
    "id": "jft-plus-dokkai-110",
    "section": "dokkai",
    "situation": "Peraturan asrama",
    "contextJa": "お風呂は午後十一時までです。台所は使った後、掃除してください。友人の宿泊は禁止です。",
    "promptId": "Ruang yang wajib dibersihkan setelah dipakai?",
    "options": [
      "koridor",
      "kamar tidur",
      "dapur"
    ],
    "correctAnswer": "dapur",
    "explanationId": "Ruang yang wajib dibersihkan setelah dipakai — dapur. Kata kuncinya 「台所」.",
    "distractorNote": "Perhatikan konteksnya: 台所は使った後、掃除してください。",
    "stimulusId": "dokkai-scene-37"
  },
  {
    "id": "jft-plus-dokkai-113",
    "section": "dokkai",
    "situation": "Pemberitahuan pembayaran",
    "contextJa": "今月の電気料金は四千八百円です。この用紙を持ってコンビニでお支払いください。",
    "promptId": "Jumlah tagihan?",
    "options": [
      "4.800 yen",
      "4.080 yen",
      "8.400 yen"
    ],
    "correctAnswer": "4.800 yen",
    "explanationId": "Jumlah tagihan — 4.800 yen. Kata kuncinya 「四千八百円」.",
    "distractorNote": "Perhatikan konteksnya: 今月の電気料金は四千八百円です。",
    "stimulusId": "dokkai-scene-38"
  },
  {
    "id": "jft-plus-dokkai-116",
    "section": "dokkai",
    "situation": "Informasi restoran",
    "contextJa": "毎週火曜定休。お昼のラストオーダーは午後二時半です。夜は予約が必要です。",
    "promptId": "Pesanan terakhir saat makan siang?",
    "options": [
      "14.30",
      "15.30",
      "12.30"
    ],
    "correctAnswer": "14.30",
    "explanationId": "Pesanan terakhir saat makan siang — 14.30. Kata kuncinya 「午後二時半」.",
    "distractorNote": "Perhatikan konteksnya: お昼のラストオーダーは午後二時半です。",
    "stimulusId": "dokkai-scene-39"
  },
  {
    "id": "jft-plus-dokkai-119",
    "section": "dokkai",
    "situation": "Pesan pelatih",
    "contextJa": "今週の練習は体育館が使えないので、運動場で行います。いつもより三十分早く始めます。",
    "promptId": "Tempat baru?",
    "options": [
      "gedung olahraga",
      "lapangan",
      "kelas"
    ],
    "correctAnswer": "lapangan",
    "explanationId": "Tempat baru — lapangan. Kata kuncinya 「運動場」.",
    "distractorNote": "Perhatikan konteksnya: 今週の練習は体育館が使えないので、運動場で行います。",
    "stimulusId": "dokkai-scene-40"
  },
  {
    "id": "jft-plus-dokkai-122",
    "section": "dokkai",
    "situation": "Deskripsi produk",
    "contextJa": "この袋は布でできています。手で洗うことができます。乾燥機は使わないでください。",
    "promptId": "Cara mencuci yang diizinkan?",
    "options": [
      "dengan tangan",
      "dengan mesin saja",
      "tidak boleh dicuci"
    ],
    "correctAnswer": "dengan tangan",
    "explanationId": "Cara mencuci yang diizinkan — dengan tangan. Kata kuncinya 「手で洗う」.",
    "distractorNote": "Perhatikan konteksnya: 手で洗うことができます。",
    "stimulusId": "dokkai-scene-41"
  },
  {
    "id": "jft-plus-dokkai-125",
    "section": "dokkai",
    "situation": "Pengumuman pasar",
    "contextJa": "朝市は毎月第二日曜日、神社の前で開きます。野菜がなくなり次第終了します。",
    "promptId": "Lokasi pasar?",
    "options": [
      "dekat stasiun",
      "belakang sekolah",
      "depan kuil Shinto"
    ],
    "correctAnswer": "depan kuil Shinto",
    "explanationId": "Lokasi pasar — depan kuil Shinto. Kata kuncinya 「神社の前」.",
    "distractorNote": "Perhatikan konteksnya: 朝市は毎月第二日曜日、神社の前で開きます。",
    "stimulusId": "dokkai-scene-42"
  },
  {
    "id": "jft-plus-dokkai-128",
    "section": "dokkai",
    "situation": "Catatan rapat",
    "contextJa": "新しい制服は紺色に決まりました。サイズは金曜日までに店長に伝えてください。",
    "promptId": "Batas pelaporan ukuran?",
    "options": [
      "Kamis",
      "Jumat",
      "Senin"
    ],
    "correctAnswer": "Jumat",
    "explanationId": "Batas pelaporan ukuran — Jumat. Kata kuncinya 「金曜日まで」.",
    "distractorNote": "Perhatikan konteksnya: サイズは金曜日までに店長に伝えてください。",
    "stimulusId": "dokkai-scene-43"
  },
  {
    "id": "jft-plus-dokkai-131",
    "section": "dokkai",
    "situation": "Jadwal kelas",
    "contextJa": "初級クラスは午前中、中級クラスは午後です。どちらも月曜日と水曜日に授業があります。",
    "promptId": "Jam kelas menengah?",
    "options": [
      "pagi",
      "malam",
      "siang"
    ],
    "correctAnswer": "siang",
    "explanationId": "Jam kelas menengah — siang. Kata kuncinya 「午後」.",
    "distractorNote": "Perhatikan konteksnya: 初級クラスは午前中、中級クラスは午後です。",
    "stimulusId": "dokkai-scene-44"
  },
  {
    "id": "jft-plus-dokkai-134",
    "section": "dokkai",
    "situation": "Pemberitahuan toko",
    "contextJa": "改装のため、今月二十日まで休みます。二十一日から営業します。休みの間もネット注文はできます。",
    "promptId": "Tanggal buka kembali?",
    "options": [
      "22",
      "20",
      "21"
    ],
    "correctAnswer": "21",
    "explanationId": "Tanggal buka kembali — 21. Kata kuncinya 「二十一日」.",
    "distractorNote": "Perhatikan konteksnya: 二十一日から営業します。",
    "stimulusId": "dokkai-scene-45"
  },
  {
    "id": "jft-plus-dokkai-137",
    "section": "dokkai",
    "situation": "Undangan pesta",
    "contextJa": "リーさんの送別会をします。会費は一人三千円です。参加しない人も返事をください。",
    "promptId": "Iuran peserta?",
    "options": [
      "3.000 yen per kelompok",
      "3.000 yen per orang",
      "300 yen per orang"
    ],
    "correctAnswer": "3.000 yen per orang",
    "explanationId": "Iuran peserta — 3.000 yen per orang. Kata kuncinya 「一人三千円」.",
    "distractorNote": "Perhatikan konteksnya: 会費は一人三千円です。",
    "stimulusId": "dokkai-scene-46"
  },
  {
    "id": "jft-plus-dokkai-140",
    "section": "dokkai",
    "situation": "Papan parkir",
    "contextJa": "最初の一時間は無料。その後は三十分ごとに百円。店で買い物をした人は駐車券をレジに出してください。",
    "promptId": "Biaya tambahan per 30 menit?",
    "options": [
      "100 yen",
      "300 yen",
      "200 yen"
    ],
    "correctAnswer": "100 yen",
    "explanationId": "Biaya tambahan per 30 menit — 100 yen. Kata kuncinya 「三十分ごとに百円」.",
    "distractorNote": "Perhatikan konteksnya: その後は三十分ごとに百円。",
    "stimulusId": "dokkai-scene-47"
  },
  {
    "id": "jft-plus-dokkai-143",
    "section": "dokkai",
    "situation": "Tiket konser",
    "contextJa": "このチケットは一名様に限り有効です。全席自由です。飲食は会場の外でお願いします。",
    "promptId": "Sistem tempat duduk?",
    "options": [
      "bebas memilih",
      "berdiri saja",
      "bernomor"
    ],
    "correctAnswer": "bebas memilih",
    "explanationId": "Sistem tempat duduk — bebas memilih. Kata kuncinya 「全席自由」.",
    "distractorNote": "Perhatikan konteksnya: 全席自由です。",
    "stimulusId": "dokkai-scene-48"
  },
  {
    "id": "jft-plus-dokkai-146",
    "section": "dokkai",
    "situation": "Perjalanan sekolah",
    "contextJa": "京都へは夜行バスで行きました。朝六時に着いたので、まず駅で朝食を取りました。",
    "promptId": "Waktu tiba?",
    "options": [
      "09.00",
      "18.00",
      "06.00"
    ],
    "correctAnswer": "06.00",
    "explanationId": "Waktu tiba — 06.00. Kata kuncinya 「朝六時」.",
    "distractorNote": "Perhatikan konteksnya: 朝六時に着いたので、まず駅で朝食を取りました。",
    "stimulusId": "dokkai-scene-49"
  },
  {
    "id": "jft-plus-dokkai-149",
    "section": "dokkai",
    "situation": "Papan penyewaan",
    "contextJa": "貸し傘は入口にあります。使った後は翌日までに、この店か駅前の支店に返してください。",
    "promptId": "Batas pengembalian?",
    "options": [
      "paling lambat esok hari",
      "tiga hari lagi",
      "seminggu lagi"
    ],
    "correctAnswer": "paling lambat esok hari",
    "explanationId": "Batas pengembalian — paling lambat esok hari. Kata kuncinya 「翌日まで」.",
    "distractorNote": "Perhatikan konteksnya: 使った後は翌日までに、この店か駅前の支店に返してください。",
    "stimulusId": "dokkai-scene-50"
  },
  {
    "id": "jft-plus-dokkai-152",
    "section": "dokkai",
    "situation": "Selebaran toko",
    "contextJa": "学生証を見せると、飲み物が五十円引きになります。土日は対象外です。",
    "promptId": "Potongan harga?",
    "options": [
      "15 yen",
      "500 yen",
      "50 yen"
    ],
    "correctAnswer": "50 yen",
    "explanationId": "Potongan harga — 50 yen. Kata kuncinya 「五十円引き」.",
    "distractorNote": "Perhatikan konteksnya: 学生証を見せると、飲み物が五十円引きになります。",
    "stimulusId": "dokkai-scene-51"
  },
  {
    "id": "jft-plus-dokkai-155",
    "section": "dokkai",
    "situation": "Pesan perpindahan",
    "contextJa": "転勤で来月から仙台に住みます。新しい住所は引っ越してからお知らせします。",
    "promptId": "Kota tujuan?",
    "options": [
      "Sapporo",
      "Sendai",
      "Nagoya"
    ],
    "correctAnswer": "Sendai",
    "explanationId": "Kota tujuan — Sendai. Kata kuncinya 「仙台」.",
    "distractorNote": "Perhatikan konteksnya: 転勤で来月から仙台に住みます。",
    "stimulusId": "dokkai-scene-52"
  },
  {
    "id": "jft-plus-dokkai-158",
    "section": "dokkai",
    "situation": "Pengumuman festival",
    "contextJa": "太鼓の体験は小学生から参加できます。申し込みは当日会場で受け付けます。",
    "promptId": "Jenjang minimum?",
    "options": [
      "SD",
      "SMA",
      "SMP"
    ],
    "correctAnswer": "SD",
    "explanationId": "Jenjang minimum — SD. Kata kuncinya 「小学生から」.",
    "distractorNote": "Perhatikan konteksnya: 太鼓の体験は小学生から参加できます。",
    "stimulusId": "dokkai-scene-53"
  },
  {
    "id": "jft-plus-dokkai-161",
    "section": "dokkai",
    "situation": "Daftar tugas",
    "contextJa": "開店前：山本さんは床の掃除、キムさんは商品のチェック。二人で店の前に旗を立ててください。",
    "promptId": "Tugas Kim?",
    "options": [
      "mencuci kaca",
      "membersihkan lantai",
      "memeriksa barang"
    ],
    "correctAnswer": "memeriksa barang",
    "explanationId": "Tugas kim — memeriksa barang. Kata kuncinya 「商品のチェック」.",
    "distractorNote": "Perhatikan konteksnya: 開店前：山本さんは床の掃除、キムさんは商品のチェック。",
    "stimulusId": "dokkai-scene-54"
  },
  {
    "id": "jft-plus-dokkai-164",
    "section": "dokkai",
    "situation": "Informasi lokakarya",
    "contextJa": "親子でパンを作りませんか。定員は十組です。持ち帰り用の袋をご持参ください。",
    "promptId": "Kapasitas kelompok?",
    "options": [
      "10 pasangan",
      "10 orang",
      "20 pasangan"
    ],
    "correctAnswer": "10 pasangan",
    "explanationId": "Kapasitas kelompok — 10 pasangan. Kata kuncinya 「十組」.",
    "distractorNote": "Perhatikan konteksnya: 定員は十組です。",
    "stimulusId": "dokkai-scene-55"
  },
  {
    "id": "jft-plus-dokkai-167",
    "section": "dokkai",
    "situation": "Papan pengumuman halte",
    "contextJa": "道路工事のため、今週はこのバス停に止まりません。病院前のバス停をご利用ください。来週の月曜日から元に戻ります。",
    "promptId": "Halte pengganti?",
    "options": [
      "depan kantor kota",
      "depan rumah sakit",
      "depan sekolah"
    ],
    "correctAnswer": "depan rumah sakit",
    "explanationId": "Halte pengganti — depan rumah sakit. Kata kuncinya 「病院前」.",
    "distractorNote": "Perhatikan konteksnya: 病院前のバス停をご利用ください。",
    "stimulusId": "dokkai-scene-56"
  },
  {
    "id": "jft-plus-dokkai-170",
    "section": "dokkai",
    "situation": "Pesan pelanggan",
    "contextJa": "昨日注文した机が届きました。脚が一本足りません。足りない分だけ送っていただけますか。",
    "promptId": "Keluhan pelanggan?",
    "options": [
      "kurang satu kaki",
      "permukaan retak",
      "warna salah"
    ],
    "correctAnswer": "kurang satu kaki",
    "explanationId": "Keluhan pelanggan — kurang satu kaki. Kata kuncinya 「脚が一本足りません」.",
    "distractorNote": "Perhatikan konteksnya: 脚が一本足りません。",
    "stimulusId": "dokkai-scene-57"
  },
  {
    "id": "jft-plus-dokkai-173",
    "section": "dokkai",
    "situation": "Catatan harian",
    "contextJa": "昨日は初めて一人で寿司を作りました。形はきれいにできませんでしたが、家族はおいしいと言ってくれました。",
    "promptId": "Penilaian bentuk?",
    "options": [
      "kurang rapi",
      "sangat rapi",
      "sempurna"
    ],
    "correctAnswer": "kurang rapi",
    "explanationId": "Penilaian bentuk — kurang rapi. Kata kuncinya 「きれいにできませんでした」.",
    "distractorNote": "Perhatikan konteksnya: 形はきれいにできませんでしたが、家族はおいしいと言ってくれました。",
    "stimulusId": "dokkai-scene-58"
  },
  {
    "id": "jft-plus-dokkai-176",
    "section": "dokkai",
    "situation": "Jadwal film",
    "contextJa": "映画は日本語で上映します。英語の字幕があります。上映時間は九十分です。",
    "promptId": "Bahasa teks terjemahan?",
    "options": [
      "Inggris",
      "Indonesia",
      "Jepang"
    ],
    "correctAnswer": "Inggris",
    "explanationId": "Bahasa teks terjemahan — Inggris. Kata kuncinya 「英語の字幕」.",
    "distractorNote": "Perhatikan konteksnya: 英語の字幕があります。",
    "stimulusId": "dokkai-scene-59"
  },
  {
    "id": "jft-plus-dokkai-179",
    "section": "dokkai",
    "situation": "Peraturan apartemen",
    "contextJa": "共用の廊下に物を置かないでください。ベビーカーも室内に入れてください。お問い合わせは管理会社へ。",
    "promptId": "Barang yang juga wajib dibawa masuk?",
    "options": [
      "motor",
      "mobil",
      "kereta bayi"
    ],
    "correctAnswer": "kereta bayi",
    "explanationId": "Barang yang juga wajib dibawa masuk — kereta bayi. Kata kuncinya 「ベビーカー」.",
    "distractorNote": "Perhatikan konteksnya: ベビーカーも室内に入れてください。",
    "stimulusId": "dokkai-scene-60"
  },
  {
    "id": "jft-plus-dokkai-182",
    "section": "dokkai",
    "situation": "Pengumuman kelas seni",
    "contextJa": "次回は外で絵を描きます。色鉛筆を持ってきてください。雨の場合は教室で写真を見ながら描きます。",
    "promptId": "Alat yang dibawa?",
    "options": [
      "pensil warna",
      "spidol",
      "cat air"
    ],
    "correctAnswer": "pensil warna",
    "explanationId": "Alat yang dibawa — pensil warna. Kata kuncinya 「色鉛筆」.",
    "distractorNote": "Perhatikan konteksnya: 色鉛筆を持ってきてください。",
    "stimulusId": "dokkai-scene-61"
  },
  {
    "id": "jft-plus-dokkai-185",
    "section": "dokkai",
    "situation": "Iklan salon",
    "contextJa": "初めてのお客様はカットが千円になります。この画面を受付のときに見せてください。",
    "promptId": "Harga potong promosi?",
    "options": [
      "100 yen",
      "1.000 yen",
      "10.000 yen"
    ],
    "correctAnswer": "1.000 yen",
    "explanationId": "Harga potong promosi — 1.000 yen. Kata kuncinya 「千円」.",
    "distractorNote": "Perhatikan konteksnya: 初めてのお客様はカットが千円になります。",
    "stimulusId": "dokkai-scene-62"
  },
  {
    "id": "jft-plus-dokkai-188",
    "section": "dokkai",
    "situation": "Layanan penginapan",
    "contextJa": "チェックアウトは午前十時です。その後もフロントで荷物をお預かりします。貴重品はお預かりできません。",
    "promptId": "Tempat penitipan?",
    "options": [
      "kamar",
      "resepsionis",
      "kantin"
    ],
    "correctAnswer": "resepsionis",
    "explanationId": "Tempat penitipan — resepsionis. Kata kuncinya 「フロント」.",
    "distractorNote": "Perhatikan konteksnya: その後もフロントで荷物をお預かりします。",
    "stimulusId": "dokkai-scene-63"
  },
  {
    "id": "jft-plus-dokkai-191",
    "section": "dokkai",
    "situation": "Pesan toko buku",
    "contextJa": "ご注文の辞書は入荷しました。お取り置きは一週間です。ご来店の際は注文番号をお知らせください。",
    "promptId": "Lama penyimpanan?",
    "options": [
      "sebulan",
      "seminggu",
      "sehari"
    ],
    "correctAnswer": "seminggu",
    "explanationId": "Lama penyimpanan — seminggu. Kata kuncinya 「一週間」.",
    "distractorNote": "Perhatikan konteksnya: お取り置きは一週間です。",
    "stimulusId": "dokkai-scene-64"
  },
  {
    "id": "jft-plus-dokkai-3",
    "section": "dokkai",
    "situation": "Pengumuman sekolah",
    "contextJa": "遠足のお知らせ　集合：校門前　出発：午前八時　雨天中止",
    "promptId": "Jika hujan?",
    "options": [
      "dibatalkan",
      "pindah ke aula",
      "tetap berangkat"
    ],
    "correctAnswer": "dibatalkan",
    "explanationId": "Jika hujan — dibatalkan. Kata kuncinya 「雨天中止」.",
    "distractorNote": "Perhatikan konteksnya: 遠足のお知らせ　集合：校門前　出発：午前八時　雨天中止",
    "stimulusId": "dokkai-scene-1"
  },
  {
    "id": "jft-plus-dokkai-6",
    "section": "dokkai",
    "situation": "Kartu anggota",
    "contextJa": "このカードは本人のみ使えます。有効期間は一年間です。更新は窓口でお願いします。",
    "promptId": "Tempat perpanjangan?",
    "options": [
      "situs web",
      "loket",
      "ATM"
    ],
    "correctAnswer": "loket",
    "explanationId": "Tempat perpanjangan — loket. Kata kuncinya 「窓口」.",
    "distractorNote": "Perhatikan konteksnya: 更新は窓口でお願いします。",
    "stimulusId": "dokkai-scene-2"
  },
  {
    "id": "jft-plus-dokkai-9",
    "section": "dokkai",
    "situation": "Pesan di kulkas",
    "contextJa": "カレーは鍋の中です。食べる前に温めてね。サラダは明日のお弁当用だから食べないでね。",
    "promptId": "Yang disimpan untuk bekal?",
    "options": [
      "sup",
      "kari",
      "salad"
    ],
    "correctAnswer": "salad",
    "explanationId": "Yang disimpan untuk bekal — salad. Kata kuncinya 「サラダ」.",
    "distractorNote": "Perhatikan konteksnya: サラダは明日のお弁当用だから食べないでね。",
    "stimulusId": "dokkai-scene-3"
  },
  {
    "id": "jft-plus-dokkai-12",
    "section": "dokkai",
    "situation": "Petunjuk loker",
    "contextJa": "利用料金は一回三百円です。百円玉を入れてください。夜十時までに荷物を出してください。",
    "promptId": "Batas mengambil barang?",
    "options": [
      "22.00",
      "20.00",
      "10.00"
    ],
    "correctAnswer": "22.00",
    "explanationId": "Batas mengambil barang — 22.00. Kata kuncinya 「夜十時」.",
    "distractorNote": "Perhatikan konteksnya: 夜十時までに荷物を出してください。",
    "stimulusId": "dokkai-scene-4"
  },
  {
    "id": "jft-plus-dokkai-15",
    "section": "dokkai",
    "situation": "Pengumuman kantor",
    "contextJa": "節電のため、昼休みは照明を消します。受付の電気は消さないでください。",
    "promptId": "Lokasi pengecualian?",
    "options": [
      "gudang",
      "resepsionis",
      "kantin"
    ],
    "correctAnswer": "resepsionis",
    "explanationId": "Lokasi pengecualian — resepsionis. Kata kuncinya 「受付」.",
    "distractorNote": "Perhatikan konteksnya: 受付の電気は消さないでください。",
    "stimulusId": "dokkai-scene-5"
  },
  {
    "id": "jft-plus-dokkai-18",
    "section": "dokkai",
    "situation": "Iklan pekerjaan",
    "contextJa": "パン屋の販売スタッフ募集。勤務：土日、朝七時から。時給千二百円。",
    "promptId": "Upah per jam?",
    "options": [
      "1.020 yen",
      "1.200 yen",
      "2.100 yen"
    ],
    "correctAnswer": "1.200 yen",
    "explanationId": "Upah per jam — 1.200 yen. Kata kuncinya 「千二百円」.",
    "distractorNote": "Perhatikan konteksnya: 時給千二百円。",
    "stimulusId": "dokkai-scene-6"
  },
  {
    "id": "jft-plus-dokkai-21",
    "section": "dokkai",
    "situation": "Jadwal sampah",
    "contextJa": "資源ごみの日　水曜日：新聞、雑誌　金曜日：缶とびん　朝八時までに出してください。",
    "promptId": "Tenggat membuang sampah?",
    "options": [
      "pukul delapan malam",
      "pukul delapan pagi",
      "pukul sembilan pagi"
    ],
    "correctAnswer": "pukul delapan pagi",
    "explanationId": "Tenggat membuang sampah — pukul delapan pagi. Kata kuncinya 「朝八時まで」.",
    "distractorNote": "Perhatikan konteksnya: 資源ごみの日　水曜日：新聞、雑誌　金曜日：缶とびん　朝八時までに出してください。",
    "stimulusId": "dokkai-scene-7"
  },
  {
    "id": "jft-plus-dokkai-24",
    "section": "dokkai",
    "situation": "Pengumuman kolam",
    "contextJa": "小学生以下は大人と一緒に入ってください。水泳帽が必要です。帽子の貸し出しはありません。",
    "promptId": "Layanan peminjaman topi?",
    "options": [
      "gratis",
      "berbayar",
      "tidak tersedia"
    ],
    "correctAnswer": "tidak tersedia",
    "explanationId": "Layanan peminjaman topi — tidak tersedia. Kata kuncinya 「ありません」.",
    "distractorNote": "Perhatikan konteksnya: 帽子の貸し出しはありません。",
    "stimulusId": "dokkai-scene-8"
  },
  {
    "id": "jft-plus-dokkai-27",
    "section": "dokkai",
    "situation": "Surel undangan",
    "contextJa": "来月、結婚します。式は神戸で行います。出席できるかどうか、今月末までに教えてください。",
    "promptId": "Batas konfirmasi?",
    "options": [
      "akhir bulan depan",
      "hari acara",
      "akhir bulan ini"
    ],
    "correctAnswer": "akhir bulan ini",
    "explanationId": "Batas konfirmasi — akhir bulan ini. Kata kuncinya 「今月末」.",
    "distractorNote": "Perhatikan konteksnya: 出席できるかどうか、今月末までに教えてください。",
    "stimulusId": "dokkai-scene-9"
  },
  {
    "id": "jft-plus-dokkai-30",
    "section": "dokkai",
    "situation": "Kantin",
    "contextJa": "本日の定食：焼き魚、ご飯、みそ汁。ご飯のおかわりは一回無料です。食器は返却口へ。",
    "promptId": "Tujuan peralatan bekas?",
    "options": [
      "kasir",
      "loket pengembalian",
      "meja makan"
    ],
    "correctAnswer": "loket pengembalian",
    "explanationId": "Tujuan peralatan bekas — loket pengembalian. Kata kuncinya 「返却口」.",
    "distractorNote": "Perhatikan konteksnya: 食器は返却口へ。",
    "stimulusId": "dokkai-scene-10"
  },
  {
    "id": "jft-plus-dokkai-33",
    "section": "dokkai",
    "situation": "Catatan kerja",
    "contextJa": "佐藤さんへ　届いた野菜は冷蔵庫に入れました。空の箱は明日の朝返してください。林",
    "promptId": "Waktu mengembalikan kotak?",
    "options": [
      "malam ini",
      "tadi pagi",
      "besok pagi"
    ],
    "correctAnswer": "besok pagi",
    "explanationId": "Waktu mengembalikan kotak — besok pagi. Kata kuncinya 「明日の朝」.",
    "distractorNote": "Perhatikan konteksnya: 空の箱は明日の朝返してください。",
    "stimulusId": "dokkai-scene-11"
  },
  {
    "id": "jft-plus-dokkai-36",
    "section": "dokkai",
    "situation": "Pameran",
    "contextJa": "世界の写真展　会場：市民ホール　入場は無料。月曜休館。",
    "promptId": "Biaya masuk?",
    "options": [
      "gratis",
      "500 yen",
      "1.000 yen"
    ],
    "correctAnswer": "gratis",
    "explanationId": "Biaya masuk — gratis. Kata kuncinya 「無料」.",
    "distractorNote": "Perhatikan konteksnya: 世界の写真展　会場：市民ホール　入場は無料。",
    "stimulusId": "dokkai-scene-12"
  },
  {
    "id": "jft-plus-dokkai-39",
    "section": "dokkai",
    "situation": "Jadwal pengiriman",
    "contextJa": "注文から三日以内に発送します。五千円以上のご注文は送料無料です。海外には送れません。",
    "promptId": "Wilayah yang tidak dilayani?",
    "options": [
      "luar negeri",
      "luar kota",
      "pulau lain di Jepang"
    ],
    "correctAnswer": "luar negeri",
    "explanationId": "Wilayah yang tidak dilayani — luar negeri. Kata kuncinya 「海外」.",
    "distractorNote": "Perhatikan konteksnya: 海外には送れません。",
    "stimulusId": "dokkai-scene-13"
  },
  {
    "id": "jft-plus-dokkai-42",
    "section": "dokkai",
    "situation": "Papan stasiun",
    "contextJa": "忘れ物センターは改札の外にあります。受付は午前十時からです。受け取りには身分証明書が必要です。",
    "promptId": "Syarat mengambil barang?",
    "options": [
      "kartu anggota",
      "tiket baru",
      "bukti identitas"
    ],
    "correctAnswer": "bukti identitas",
    "explanationId": "Syarat mengambil barang — bukti identitas. Kata kuncinya 「身分証明書」.",
    "distractorNote": "Perhatikan konteksnya: 受け取りには身分証明書が必要です。",
    "stimulusId": "dokkai-scene-14"
  },
  {
    "id": "jft-plus-dokkai-45",
    "section": "dokkai",
    "situation": "Pesan teman kos",
    "contextJa": "今夜は会社の飲み会で遅くなります。夕飯はいりません。鍵を持っているので、先に寝てください。",
    "promptId": "Permintaan kepada teman?",
    "options": [
      "menjemput",
      "tidur dulu",
      "menunggu di pintu"
    ],
    "correctAnswer": "tidur dulu",
    "explanationId": "Permintaan kepada teman — tidur dulu. Kata kuncinya 「寝て」.",
    "distractorNote": "Perhatikan konteksnya: 鍵を持っているので、先に寝てください。",
    "stimulusId": "dokkai-scene-15"
  },
  {
    "id": "jft-plus-dokkai-48",
    "section": "dokkai",
    "situation": "Brosur bus",
    "contextJa": "こども運賃は大人の半額です。運賃は降りるときに払います。後ろのドアから乗ってください。",
    "promptId": "Pintu naik?",
    "options": [
      "depan",
      "tengah",
      "belakang"
    ],
    "correctAnswer": "belakang",
    "explanationId": "Pintu naik — belakang. Kata kuncinya 「後ろのドア」.",
    "distractorNote": "Perhatikan konteksnya: 後ろのドアから乗ってください。",
    "stimulusId": "dokkai-scene-16"
  },
  {
    "id": "jft-plus-dokkai-51",
    "section": "dokkai",
    "situation": "Kursus warga",
    "contextJa": "外国人のための日本語教室。毎週木曜の夜、公民館で開きます。申し込みはメールでお願いします。",
    "promptId": "Cara mendaftar?",
    "options": [
      "faks",
      "telepon",
      "surel"
    ],
    "correctAnswer": "surel",
    "explanationId": "Cara mendaftar — surel. Kata kuncinya 「メール」.",
    "distractorNote": "Perhatikan konteksnya: 申し込みはメールでお願いします。",
    "stimulusId": "dokkai-scene-17"
  },
  {
    "id": "jft-plus-dokkai-54",
    "section": "dokkai",
    "situation": "Surat keluarga",
    "contextJa": "先週娘が生まれました。名前は花です。母も赤ちゃんも元気です。",
    "promptId": "Kondisi setelah kelahiran?",
    "options": [
      "ibu dan bayi sehat",
      "bayi sakit",
      "hanya ibu sehat"
    ],
    "correctAnswer": "ibu dan bayi sehat",
    "explanationId": "Kondisi setelah kelahiran — ibu dan bayi sehat. Kata kuncinya 「母も赤ちゃんも元気」.",
    "distractorNote": "Perhatikan konteksnya: 母も赤ちゃんも元気です。",
    "stimulusId": "dokkai-scene-18"
  },
  {
    "id": "jft-plus-dokkai-57",
    "section": "dokkai",
    "situation": "Perawatan gedung",
    "contextJa": "外壁の工事は七月一日から二週間です。工事中、ベランダに洗濯物を干さないでください。",
    "promptId": "Larangan di balkon?",
    "options": [
      "menyiram tanaman",
      "menjemur pakaian",
      "membuka pintu"
    ],
    "correctAnswer": "menjemur pakaian",
    "explanationId": "Larangan di balkon — menjemur pakaian. Kata kuncinya 「洗濯物を干さないで」.",
    "distractorNote": "Perhatikan konteksnya: 工事中、ベランダに洗濯物を干さないでください。",
    "stimulusId": "dokkai-scene-19"
  },
  {
    "id": "jft-plus-dokkai-60",
    "section": "dokkai",
    "situation": "Pesan perpustakaan",
    "contextJa": "予約した本が届きました。今週の土曜日までに二階のカウンターへ来てください。図書カードを忘れずに。",
    "promptId": "Yang wajib dibawa?",
    "options": [
      "kartu perpustakaan",
      "foto",
      "buku lama"
    ],
    "correctAnswer": "kartu perpustakaan",
    "explanationId": "Yang wajib dibawa — kartu perpustakaan. Kata kuncinya 「図書カード」.",
    "distractorNote": "Perhatikan konteksnya: 図書カードを忘れずに。",
    "stimulusId": "dokkai-scene-20"
  },
  {
    "id": "jft-plus-dokkai-63",
    "section": "dokkai",
    "situation": "Catatan perjalanan",
    "contextJa": "朝、レンタカーで湖へ行きました。途中で道に迷って、予定より一時間遅く着きました。",
    "promptId": "Selisih waktu dari rencana?",
    "options": [
      "setengah jam",
      "satu jam",
      "dua jam"
    ],
    "correctAnswer": "satu jam",
    "explanationId": "Selisih waktu dari rencana — satu jam. Kata kuncinya 「一時間」.",
    "distractorNote": "Perhatikan konteksnya: 途中で道に迷って、予定より一時間遅く着きました。",
    "stimulusId": "dokkai-scene-21"
  },
  {
    "id": "jft-plus-dokkai-66",
    "section": "dokkai",
    "situation": "Pengumuman laundry",
    "contextJa": "この洗濯機は毛布専用です。洗剤は自動で入ります。洗濯に四十分かかります。",
    "promptId": "Lama pencucian?",
    "options": [
      "40 menit",
      "14 menit",
      "4 menit"
    ],
    "correctAnswer": "40 menit",
    "explanationId": "Lama pencucian — 40 menit. Kata kuncinya 「四十分」.",
    "distractorNote": "Perhatikan konteksnya: 洗濯に四十分かかります。",
    "stimulusId": "dokkai-scene-22"
  },
  {
    "id": "jft-plus-dokkai-69",
    "section": "dokkai",
    "situation": "Brosur wisata",
    "contextJa": "紅葉を楽しむバスツアー。料金には昼食が含まれます。温泉に入る方は別に六百円必要です。",
    "promptId": "Kegiatan berbiaya tambahan?",
    "options": [
      "makan siang",
      "mandi air panas",
      "melihat daun"
    ],
    "correctAnswer": "mandi air panas",
    "explanationId": "Kegiatan berbiaya tambahan — mandi air panas. Kata kuncinya 「温泉」.",
    "distractorNote": "Perhatikan konteksnya: 温泉に入る方は別に六百円必要です。",
    "stimulusId": "dokkai-scene-23"
  },
  {
    "id": "jft-plus-dokkai-72",
    "section": "dokkai",
    "situation": "Pesan grup",
    "contextJa": "明日の試合は相手の学校で行います。電車で行く人は駅の時計の下に集まってください。自転車で行く人は直接会場へ。",
    "promptId": "Siapa yang langsung ke lokasi?",
    "options": [
      "pengguna sepeda",
      "pengguna kereta",
      "semua pemain"
    ],
    "correctAnswer": "pengguna sepeda",
    "explanationId": "Siapa yang langsung ke lokasi — pengguna sepeda. Kata kuncinya 「自転車」.",
    "distractorNote": "Perhatikan konteksnya: 自転車で行く人は直接会場へ。",
    "stimulusId": "dokkai-scene-24"
  },
  {
    "id": "jft-plus-dokkai-75",
    "section": "dokkai",
    "situation": "Iklan rumah",
    "contextJa": "駅から徒歩五分。家賃は月六万円、駐車場代は別です。ペット可。",
    "promptId": "Aturan hewan peliharaan?",
    "options": [
      "dilarang",
      "hanya ikan",
      "diizinkan"
    ],
    "correctAnswer": "diizinkan",
    "explanationId": "Aturan hewan peliharaan — diizinkan. Kata kuncinya 「ペット可」.",
    "distractorNote": "Perhatikan konteksnya: ペット可。",
    "stimulusId": "dokkai-scene-25"
  },
  {
    "id": "jft-plus-dokkai-78",
    "section": "dokkai",
    "situation": "Aturan ruang belajar",
    "contextJa": "私語禁止。飲み物はふたのあるものだけ持ち込めます。電話は廊下でお願いします。",
    "promptId": "Tempat menelepon?",
    "options": [
      "meja belajar",
      "koridor",
      "dalam kelas"
    ],
    "correctAnswer": "koridor",
    "explanationId": "Tempat menelepon — koridor. Kata kuncinya 「廊下」.",
    "distractorNote": "Perhatikan konteksnya: 電話は廊下でお願いします。",
    "stimulusId": "dokkai-scene-26"
  },
  {
    "id": "jft-plus-dokkai-81",
    "section": "dokkai",
    "situation": "Undangan relawan",
    "contextJa": "海岸でごみを拾いませんか。参加費は無料です。軍手はこちらで用意します。飲み物は各自で持ってきてください。",
    "promptId": "Yang disiapkan peserta?",
    "options": [
      "minuman",
      "sarung tangan",
      "sapu"
    ],
    "correctAnswer": "minuman",
    "explanationId": "Yang disiapkan peserta — minuman. Kata kuncinya 「飲み物」.",
    "distractorNote": "Perhatikan konteksnya: 飲み物は各自で持ってきてください。",
    "stimulusId": "dokkai-scene-27"
  },
  {
    "id": "jft-plus-dokkai-84",
    "section": "dokkai",
    "situation": "Formulir acara",
    "contextJa": "参加申込書に名前と電話番号を書いてください。住所は書かなくてもいいです。提出先は事務室です。",
    "promptId": "Tempat pengumpulan?",
    "options": [
      "perpustakaan",
      "kantin",
      "kantor administrasi"
    ],
    "correctAnswer": "kantor administrasi",
    "explanationId": "Tempat pengumpulan — kantor administrasi. Kata kuncinya 「事務室」.",
    "distractorNote": "Perhatikan konteksnya: 提出先は事務室です。",
    "stimulusId": "dokkai-scene-28"
  },
  {
    "id": "jft-plus-dokkai-87",
    "section": "dokkai",
    "situation": "Jadwal loket",
    "contextJa": "平日：九時〜午後六時。土曜：午前中のみ。日曜・祝日：休み。",
    "promptId": "Layanan hari libur nasional?",
    "options": [
      "tutup",
      "buka sore",
      "buka pagi"
    ],
    "correctAnswer": "tutup",
    "explanationId": "Layanan hari libur nasional — tutup. Kata kuncinya 「休み」.",
    "distractorNote": "Perhatikan konteksnya: 日曜・祝日：休み。",
    "stimulusId": "dokkai-scene-29"
  },
  {
    "id": "jft-plus-dokkai-90",
    "section": "dokkai",
    "situation": "Kartu diskon",
    "contextJa": "この券は店内でのお食事に使えます。一人一枚までです。ほかの割引券と一緒には使えません。",
    "promptId": "Yang tidak boleh digabung?",
    "options": [
      "uang tunai",
      "kupon diskon lain",
      "kartu debit"
    ],
    "correctAnswer": "kupon diskon lain",
    "explanationId": "Yang tidak boleh digabung — kupon diskon lain. Kata kuncinya 「ほかの割引券」.",
    "distractorNote": "Perhatikan konteksnya: ほかの割引券と一緒には使えません。",
    "stimulusId": "dokkai-scene-30"
  },
  {
    "id": "jft-plus-dokkai-93",
    "section": "dokkai",
    "situation": "Ulasan penginapan",
    "contextJa": "部屋は狭かったですが、窓から海が見えました。一番よかったのは朝ご飯です。",
    "promptId": "Hal terbaik menurut tamu?",
    "options": [
      "sarapan",
      "ukuran kamar",
      "pemandangan"
    ],
    "correctAnswer": "sarapan",
    "explanationId": "Hal terbaik menurut tamu — sarapan. Kata kuncinya 「朝ご飯」.",
    "distractorNote": "Perhatikan konteksnya: 一番よかったのは朝ご飯です。",
    "stimulusId": "dokkai-scene-31"
  },
  {
    "id": "jft-plus-dokkai-96",
    "section": "dokkai",
    "situation": "Pesan guru",
    "contextJa": "明日はテストの代わりに発表をします。三人で一組です。発表時間は一組五分です。",
    "promptId": "Durasi tiap kelompok?",
    "options": [
      "15 menit",
      "5 menit",
      "3 menit"
    ],
    "correctAnswer": "5 menit",
    "explanationId": "Durasi tiap kelompok — 5 menit. Kata kuncinya 「五分」.",
    "distractorNote": "Perhatikan konteksnya: 発表時間は一組五分です。",
    "stimulusId": "dokkai-scene-32"
  },
  {
    "id": "jft-plus-dokkai-99",
    "section": "dokkai",
    "situation": "Papan jalur pendakian",
    "contextJa": "山頂まで二キロ。この先にトイレはありません。日没前にお戻りください。",
    "promptId": "Waktu kembali?",
    "options": [
      "sebelum matahari terbit",
      "sebelum matahari terbenam",
      "setelah gelap"
    ],
    "correctAnswer": "sebelum matahari terbenam",
    "explanationId": "Waktu kembali — sebelum matahari terbenam. Kata kuncinya 「日没前」.",
    "distractorNote": "Perhatikan konteksnya: 日没前にお戻りください。",
    "stimulusId": "dokkai-scene-33"
  },
  {
    "id": "jft-plus-dokkai-102",
    "section": "dokkai",
    "situation": "Iklan toko",
    "contextJa": "閉店セール　店内の商品はすべて三割引きです。セール品は返品できません。",
    "promptId": "Aturan pengembalian?",
    "options": [
      "tidak bisa dikembalikan",
      "bisa dalam seminggu",
      "bisa dengan struk"
    ],
    "correctAnswer": "tidak bisa dikembalikan",
    "explanationId": "Aturan pengembalian — tidak bisa dikembalikan. Kata kuncinya 「返品できません」.",
    "distractorNote": "Perhatikan konteksnya: セール品は返品できません。",
    "stimulusId": "dokkai-scene-34"
  },
  {
    "id": "jft-plus-dokkai-105",
    "section": "dokkai",
    "situation": "Pengumuman teater",
    "contextJa": "開場は午後一時半、開演は午後二時です。上演中は携帯電話の電源を切ってください。",
    "promptId": "Instruksi untuk ponsel?",
    "options": [
      "aktifkan getar",
      "simpan di loker",
      "matikan daya"
    ],
    "correctAnswer": "matikan daya",
    "explanationId": "Instruksi untuk ponsel — matikan daya. Kata kuncinya 「電源を切って」.",
    "distractorNote": "Perhatikan konteksnya: 上演中は携帯電話の電源を切ってください。",
    "stimulusId": "dokkai-scene-35"
  },
  {
    "id": "jft-plus-dokkai-108",
    "section": "dokkai",
    "situation": "Surat pembaca",
    "contextJa": "私は毎朝犬と散歩します。先月、公園で近所の人と友達になりました。今は一緒にラジオ体操もしています。",
    "promptId": "Kegiatan baru bersama?",
    "options": [
      "senam radio",
      "bernyanyi",
      "berenang"
    ],
    "correctAnswer": "senam radio",
    "explanationId": "Kegiatan baru bersama — senam radio. Kata kuncinya 「ラジオ体操」.",
    "distractorNote": "Perhatikan konteksnya: 今は一緒にラジオ体操もしています。",
    "stimulusId": "dokkai-scene-36"
  },
  {
    "id": "jft-plus-dokkai-111",
    "section": "dokkai",
    "situation": "Peraturan asrama",
    "contextJa": "お風呂は午後十一時までです。台所は使った後、掃除してください。友人の宿泊は禁止です。",
    "promptId": "Larangan?",
    "options": [
      "memasak",
      "teman menginap",
      "mandi malam"
    ],
    "correctAnswer": "teman menginap",
    "explanationId": "Larangan — teman menginap. Kata kuncinya 「友人の宿泊」.",
    "distractorNote": "Perhatikan konteksnya: 友人の宿泊は禁止です。",
    "stimulusId": "dokkai-scene-37"
  },
  {
    "id": "jft-plus-dokkai-114",
    "section": "dokkai",
    "situation": "Pemberitahuan pembayaran",
    "contextJa": "今月の電気料金は四千八百円です。この用紙を持ってコンビニでお支払いください。",
    "promptId": "Lokasi membayar?",
    "options": [
      "kantor pos",
      "minimarket",
      "bank"
    ],
    "correctAnswer": "minimarket",
    "explanationId": "Lokasi membayar — minimarket. Kata kuncinya 「コンビニ」.",
    "distractorNote": "Perhatikan konteksnya: この用紙を持ってコンビニでお支払いください。",
    "stimulusId": "dokkai-scene-38"
  },
  {
    "id": "jft-plus-dokkai-117",
    "section": "dokkai",
    "situation": "Informasi restoran",
    "contextJa": "毎週火曜定休。お昼のラストオーダーは午後二時半です。夜は予約が必要です。",
    "promptId": "Syarat makan malam?",
    "options": [
      "membawa bekal",
      "datang tanpa pemesanan",
      "reservasi"
    ],
    "correctAnswer": "reservasi",
    "explanationId": "Syarat makan malam — reservasi. Kata kuncinya 「予約が必要」.",
    "distractorNote": "Perhatikan konteksnya: 夜は予約が必要です。",
    "stimulusId": "dokkai-scene-39"
  },
  {
    "id": "jft-plus-dokkai-120",
    "section": "dokkai",
    "situation": "Pesan pelatih",
    "contextJa": "今週の練習は体育館が使えないので、運動場で行います。いつもより三十分早く始めます。",
    "promptId": "Perubahan waktu?",
    "options": [
      "tetap",
      "30 menit lebih lambat",
      "30 menit lebih awal"
    ],
    "correctAnswer": "30 menit lebih awal",
    "explanationId": "Perubahan waktu — 30 menit lebih awal. Kata kuncinya 「三十分早く」.",
    "distractorNote": "Perhatikan konteksnya: いつもより三十分早く始めます。",
    "stimulusId": "dokkai-scene-40"
  },
  {
    "id": "jft-plus-dokkai-123",
    "section": "dokkai",
    "situation": "Deskripsi produk",
    "contextJa": "この袋は布でできています。手で洗うことができます。乾燥機は使わないでください。",
    "promptId": "Peralatan yang dilarang?",
    "options": [
      "setrika",
      "mesin pengering",
      "kipas"
    ],
    "correctAnswer": "mesin pengering",
    "explanationId": "Peralatan yang dilarang — mesin pengering. Kata kuncinya 「乾燥機」.",
    "distractorNote": "Perhatikan konteksnya: 乾燥機は使わないでください。",
    "stimulusId": "dokkai-scene-41"
  },
  {
    "id": "jft-plus-dokkai-126",
    "section": "dokkai",
    "situation": "Pengumuman pasar",
    "contextJa": "朝市は毎月第二日曜日、神社の前で開きます。野菜がなくなり次第終了します。",
    "promptId": "Kapan pasar berakhir?",
    "options": [
      "saat hujan",
      "tengah malam",
      "saat sayuran habis"
    ],
    "correctAnswer": "saat sayuran habis",
    "explanationId": "Kapan pasar berakhir — saat sayuran habis. Kata kuncinya 「なくなり次第」.",
    "distractorNote": "Perhatikan konteksnya: 野菜がなくなり次第終了します。",
    "stimulusId": "dokkai-scene-42"
  },
  {
    "id": "jft-plus-dokkai-129",
    "section": "dokkai",
    "situation": "Catatan rapat",
    "contextJa": "新しい制服は紺色に決まりました。サイズは金曜日までに店長に伝えてください。",
    "promptId": "Penerima informasi ukuran?",
    "options": [
      "penjahit",
      "kepala toko",
      "pelanggan"
    ],
    "correctAnswer": "kepala toko",
    "explanationId": "Penerima informasi ukuran — kepala toko. Kata kuncinya 「店長」.",
    "distractorNote": "Perhatikan konteksnya: サイズは金曜日までに店長に伝えてください。",
    "stimulusId": "dokkai-scene-43"
  },
  {
    "id": "jft-plus-dokkai-132",
    "section": "dokkai",
    "situation": "Jadwal kelas",
    "contextJa": "初級クラスは午前中、中級クラスは午後です。どちらも月曜日と水曜日に授業があります。",
    "promptId": "Hari belajar kedua kelas?",
    "options": [
      "Selasa dan Kamis",
      "Senin dan Jumat",
      "Senin dan Rabu"
    ],
    "correctAnswer": "Senin dan Rabu",
    "explanationId": "Hari belajar kedua kelas — Senin dan Rabu. Kata kuncinya 「月曜日と水曜日」.",
    "distractorNote": "Perhatikan konteksnya: どちらも月曜日と水曜日に授業があります。",
    "stimulusId": "dokkai-scene-44"
  },
  {
    "id": "jft-plus-dokkai-135",
    "section": "dokkai",
    "situation": "Pemberitahuan toko",
    "contextJa": "改装のため、今月二十日まで休みます。二十一日から営業します。休みの間もネット注文はできます。",
    "promptId": "Layanan saat tutup?",
    "options": [
      "belanja di toko",
      "makan di tempat",
      "pesanan daring"
    ],
    "correctAnswer": "pesanan daring",
    "explanationId": "Layanan saat tutup — pesanan daring. Kata kuncinya 「ネット注文」.",
    "distractorNote": "Perhatikan konteksnya: 休みの間もネット注文はできます。",
    "stimulusId": "dokkai-scene-45"
  },
  {
    "id": "jft-plus-dokkai-138",
    "section": "dokkai",
    "situation": "Undangan pesta",
    "contextJa": "リーさんの送別会をします。会費は一人三千円です。参加しない人も返事をください。",
    "promptId": "Siapa yang juga wajib membalas?",
    "options": [
      "orang yang tidak hadir",
      "hanya tamu yang hadir",
      "hanya panitia"
    ],
    "correctAnswer": "orang yang tidak hadir",
    "explanationId": "Siapa yang juga wajib membalas — orang yang tidak hadir. Kata kuncinya 「参加しない人も」.",
    "distractorNote": "Perhatikan konteksnya: 参加しない人も返事をください。",
    "stimulusId": "dokkai-scene-46"
  },
  {
    "id": "jft-plus-dokkai-141",
    "section": "dokkai",
    "situation": "Papan parkir",
    "contextJa": "最初の一時間は無料。その後は三十分ごとに百円。店で買い物をした人は駐車券をレジに出してください。",
    "promptId": "Tempat menyerahkan tiket saat belanja?",
    "options": [
      "pintu keluar",
      "kasir",
      "kantor polisi"
    ],
    "correctAnswer": "kasir",
    "explanationId": "Tempat menyerahkan tiket saat belanja — kasir. Kata kuncinya 「レジ」.",
    "distractorNote": "Perhatikan konteksnya: 店で買い物をした人は駐車券をレジに出してください。",
    "stimulusId": "dokkai-scene-47"
  },
  {
    "id": "jft-plus-dokkai-144",
    "section": "dokkai",
    "situation": "Tiket konser",
    "contextJa": "このチケットは一名様に限り有効です。全席自由です。飲食は会場の外でお願いします。",
    "promptId": "Aktivitas yang dilakukan di luar?",
    "options": [
      "menonton konser",
      "memilih kursi",
      "makan dan minum"
    ],
    "correctAnswer": "makan dan minum",
    "explanationId": "Aktivitas yang dilakukan di luar — makan dan minum. Kata kuncinya 「飲食」.",
    "distractorNote": "Perhatikan konteksnya: 飲食は会場の外でお願いします。",
    "stimulusId": "dokkai-scene-48"
  },
  {
    "id": "jft-plus-dokkai-147",
    "section": "dokkai",
    "situation": "Perjalanan sekolah",
    "contextJa": "京都へは夜行バスで行きました。朝六時に着いたので、まず駅で朝食を取りました。",
    "promptId": "Kegiatan pertama di stasiun?",
    "options": [
      "membeli tiket",
      "sarapan",
      "tidur"
    ],
    "correctAnswer": "sarapan",
    "explanationId": "Kegiatan pertama di stasiun — sarapan. Kata kuncinya 「朝食を取りました」.",
    "distractorNote": "Perhatikan konteksnya: 朝六時に着いたので、まず駅で朝食を取りました。",
    "stimulusId": "dokkai-scene-49"
  },
  {
    "id": "jft-plus-dokkai-150",
    "section": "dokkai",
    "situation": "Papan penyewaan",
    "contextJa": "貸し傘は入口にあります。使った後は翌日までに、この店か駅前の支店に返してください。",
    "promptId": "Pilihan lokasi pengembalian lain?",
    "options": [
      "kantor stasiun",
      "cabang depan stasiun",
      "halte bus"
    ],
    "correctAnswer": "cabang depan stasiun",
    "explanationId": "Pilihan lokasi pengembalian lain — cabang depan stasiun. Kata kuncinya 「駅前の支店」.",
    "distractorNote": "Perhatikan konteksnya: 使った後は翌日までに、この店か駅前の支店に返してください。",
    "stimulusId": "dokkai-scene-50"
  },
  {
    "id": "jft-plus-dokkai-153",
    "section": "dokkai",
    "situation": "Selebaran toko",
    "contextJa": "学生証を見せると、飲み物が五十円引きになります。土日は対象外です。",
    "promptId": "Hari yang dikecualikan?",
    "options": [
      "hanya Jumat",
      "Senin dan Selasa",
      "Sabtu dan Minggu"
    ],
    "correctAnswer": "Sabtu dan Minggu",
    "explanationId": "Hari yang dikecualikan — Sabtu dan Minggu. Kata kuncinya 「土日は対象外」.",
    "distractorNote": "Perhatikan konteksnya: 土日は対象外です。",
    "stimulusId": "dokkai-scene-51"
  },
  {
    "id": "jft-plus-dokkai-156",
    "section": "dokkai",
    "situation": "Pesan perpindahan",
    "contextJa": "転勤で来月から仙台に住みます。新しい住所は引っ越してからお知らせします。",
    "promptId": "Waktu memberi tahu alamat?",
    "options": [
      "setelah pindah",
      "hari ini",
      "sebelum pindah"
    ],
    "correctAnswer": "setelah pindah",
    "explanationId": "Waktu memberi tahu alamat — setelah pindah. Kata kuncinya 「引っ越してから」.",
    "distractorNote": "Perhatikan konteksnya: 新しい住所は引っ越してからお知らせします。",
    "stimulusId": "dokkai-scene-52"
  },
  {
    "id": "jft-plus-dokkai-159",
    "section": "dokkai",
    "situation": "Pengumuman festival",
    "contextJa": "太鼓の体験は小学生から参加できます。申し込みは当日会場で受け付けます。",
    "promptId": "Waktu pendaftaran?",
    "options": [
      "sehari sebelumnya",
      "seminggu sebelumnya",
      "hari acara"
    ],
    "correctAnswer": "hari acara",
    "explanationId": "Waktu pendaftaran — hari acara. Kata kuncinya 「当日」.",
    "distractorNote": "Perhatikan konteksnya: 申し込みは当日会場で受け付けます。",
    "stimulusId": "dokkai-scene-53"
  },
  {
    "id": "jft-plus-dokkai-162",
    "section": "dokkai",
    "situation": "Daftar tugas",
    "contextJa": "開店前：山本さんは床の掃除、キムさんは商品のチェック。二人で店の前に旗を立ててください。",
    "promptId": "Tugas bersama?",
    "options": [
      "memasang bendera",
      "mengisi rak",
      "mencuci lantai"
    ],
    "correctAnswer": "memasang bendera",
    "explanationId": "Tugas bersama — memasang bendera. Kata kuncinya 「店の前に旗を立てて」.",
    "distractorNote": "Perhatikan konteksnya: 二人で店の前に旗を立ててください。",
    "stimulusId": "dokkai-scene-54"
  },
  {
    "id": "jft-plus-dokkai-165",
    "section": "dokkai",
    "situation": "Informasi lokakarya",
    "contextJa": "親子でパンを作りませんか。定員は十組です。持ち帰り用の袋をご持参ください。",
    "promptId": "Barang untuk membawa hasil?",
    "options": [
      "gelas",
      "kantong",
      "piring"
    ],
    "correctAnswer": "kantong",
    "explanationId": "Barang untuk membawa hasil — kantong. Kata kuncinya 「袋」.",
    "distractorNote": "Perhatikan konteksnya: 持ち帰り用の袋をご持参ください。",
    "stimulusId": "dokkai-scene-55"
  },
  {
    "id": "jft-plus-dokkai-168",
    "section": "dokkai",
    "situation": "Papan pengumuman halte",
    "contextJa": "道路工事のため、今週はこのバス停に止まりません。病院前のバス停をご利用ください。来週の月曜日から元に戻ります。",
    "promptId": "Layanan kembali normal?",
    "options": [
      "Senin depan",
      "Jumat ini",
      "Senin lalu"
    ],
    "correctAnswer": "Senin depan",
    "explanationId": "Layanan kembali normal — Senin depan. Kata kuncinya 「来週の月曜日」.",
    "distractorNote": "Perhatikan konteksnya: 来週の月曜日から元に戻ります。",
    "stimulusId": "dokkai-scene-56"
  },
  {
    "id": "jft-plus-dokkai-171",
    "section": "dokkai",
    "situation": "Pesan pelanggan",
    "contextJa": "昨日注文した机が届きました。脚が一本足りません。足りない分だけ送っていただけますか。",
    "promptId": "Permintaan pelanggan?",
    "options": [
      "ganti semua barang",
      "kembalikan uang",
      "kirim komponen yang kurang"
    ],
    "correctAnswer": "kirim komponen yang kurang",
    "explanationId": "Permintaan pelanggan — kirim komponen yang kurang. Kata kuncinya 「送って」.",
    "distractorNote": "Perhatikan konteksnya: 足りない分だけ送っていただけますか。",
    "stimulusId": "dokkai-scene-57"
  },
  {
    "id": "jft-plus-dokkai-174",
    "section": "dokkai",
    "situation": "Catatan harian",
    "contextJa": "昨日は初めて一人で寿司を作りました。形はきれいにできませんでしたが、家族はおいしいと言ってくれました。",
    "promptId": "Komentar keluarga?",
    "options": [
      "terlalu asin",
      "enak",
      "hambar"
    ],
    "correctAnswer": "enak",
    "explanationId": "Komentar keluarga — enak. Kata kuncinya 「おいしい」.",
    "distractorNote": "Perhatikan konteksnya: 形はきれいにできませんでしたが、家族はおいしいと言ってくれました。",
    "stimulusId": "dokkai-scene-58"
  },
  {
    "id": "jft-plus-dokkai-177",
    "section": "dokkai",
    "situation": "Jadwal film",
    "contextJa": "映画は日本語で上映します。英語の字幕があります。上映時間は九十分です。",
    "promptId": "Durasi film?",
    "options": [
      "19 menit",
      "9 menit",
      "90 menit"
    ],
    "correctAnswer": "90 menit",
    "explanationId": "Durasi film — 90 menit. Kata kuncinya 「九十分」.",
    "distractorNote": "Perhatikan konteksnya: 上映時間は九十分です。",
    "stimulusId": "dokkai-scene-59"
  },
  {
    "id": "jft-plus-dokkai-180",
    "section": "dokkai",
    "situation": "Peraturan apartemen",
    "contextJa": "共用の廊下に物を置かないでください。ベビーカーも室内に入れてください。お問い合わせは管理会社へ。",
    "promptId": "Tujuan pertanyaan?",
    "options": [
      "toko",
      "perusahaan pengelola",
      "kantor kota"
    ],
    "correctAnswer": "perusahaan pengelola",
    "explanationId": "Tujuan pertanyaan — perusahaan pengelola. Kata kuncinya 「管理会社」.",
    "distractorNote": "Perhatikan konteksnya: お問い合わせは管理会社へ。",
    "stimulusId": "dokkai-scene-60"
  },
  {
    "id": "jft-plus-dokkai-183",
    "section": "dokkai",
    "situation": "Pengumuman kelas seni",
    "contextJa": "次回は外で絵を描きます。色鉛筆を持ってきてください。雨の場合は教室で写真を見ながら描きます。",
    "promptId": "Acuan menggambar saat hujan?",
    "options": [
      "patung",
      "foto",
      "bunga asli"
    ],
    "correctAnswer": "foto",
    "explanationId": "Acuan menggambar saat hujan — foto. Kata kuncinya 「写真を見ながら」.",
    "distractorNote": "Perhatikan konteksnya: 雨の場合は教室で写真を見ながら描きます。",
    "stimulusId": "dokkai-scene-61"
  },
  {
    "id": "jft-plus-dokkai-186",
    "section": "dokkai",
    "situation": "Iklan salon",
    "contextJa": "初めてのお客様はカットが千円になります。この画面を受付のときに見せてください。",
    "promptId": "Waktu menunjukkan layar?",
    "options": [
      "setelah pulang",
      "saat mencuci rambut",
      "saat mendaftar"
    ],
    "correctAnswer": "saat mendaftar",
    "explanationId": "Waktu menunjukkan layar — saat mendaftar. Kata kuncinya 「受付のとき」.",
    "distractorNote": "Perhatikan konteksnya: この画面を受付のときに見せてください。",
    "stimulusId": "dokkai-scene-62"
  },
  {
    "id": "jft-plus-dokkai-189",
    "section": "dokkai",
    "situation": "Layanan penginapan",
    "contextJa": "チェックアウトは午前十時です。その後もフロントで荷物をお預かりします。貴重品はお預かりできません。",
    "promptId": "Barang yang ditolak?",
    "options": [
      "ransel",
      "barang berharga",
      "koper"
    ],
    "correctAnswer": "barang berharga",
    "explanationId": "Barang yang ditolak — barang berharga. Kata kuncinya 「貴重品」.",
    "distractorNote": "Perhatikan konteksnya: 貴重品はお預かりできません。",
    "stimulusId": "dokkai-scene-63"
  },
  {
    "id": "jft-plus-dokkai-192",
    "section": "dokkai",
    "situation": "Pesan toko buku",
    "contextJa": "ご注文の辞書は入荷しました。お取り置きは一週間です。ご来店の際は注文番号をお知らせください。",
    "promptId": "Informasi saat mengambil?",
    "options": [
      "nomor pesanan",
      "nomor rekening",
      "alamat rumah"
    ],
    "correctAnswer": "nomor pesanan",
    "explanationId": "Informasi saat mengambil — nomor pesanan. Kata kuncinya 「注文番号」.",
    "distractorNote": "Perhatikan konteksnya: ご来店の際は注文番号をお知らせください。",
    "stimulusId": "dokkai-scene-64"
  },
];
