import type { JftQuestion } from "./jftBasicData";

export const PLUS_CHOUKAI: JftQuestion[] = [
  {
    "id": "jft-plus-choukai-1",
    "section": "choukai",
    "situation": "Kurir",
    "audioScriptJa": "お届け物です。玄関の前に置きましょうか。いいえ、裏口にお願いします。犬がいるので。",
    "promptId": "Usulan awal kurir?",
    "options": [
      "garasi",
      "teras samping",
      "depan pintu utama"
    ],
    "correctAnswer": "depan pintu utama",
    "explanationId": "Usulan awal kurir — depan pintu utama. Kata kuncinya 「玄関の前」.",
    "distractorNote": "Perhatikan konteksnya: 玄関の前に置きましょうか。",
    "stimulusId": "choukai-scene-1"
  },
  {
    "id": "jft-plus-choukai-4",
    "section": "choukai",
    "situation": "Urusan bank",
    "audioScriptJa": "口座を作りたいんですが。では、在留カードを見せてください。印鑑はいりません。",
    "promptId": "Tujuan pengunjung?",
    "options": [
      "menarik tunai",
      "membuka rekening",
      "menukar uang"
    ],
    "correctAnswer": "membuka rekening",
    "explanationId": "Tujuan pengunjung — membuka rekening. Kata kuncinya 「口座」.",
    "distractorNote": "Perhatikan konteksnya: 口座を作りたいんですが。",
    "stimulusId": "choukai-scene-2"
  },
  {
    "id": "jft-plus-choukai-7",
    "section": "choukai",
    "situation": "Telepon sekolah",
    "audioScriptJa": "給食がないので、明日はお弁当を持たせてください。飲み物は学校で用意します。",
    "promptId": "Layanan yang ditiadakan?",
    "options": [
      "makan siang sekolah",
      "bus sekolah",
      "kelas olahraga"
    ],
    "correctAnswer": "makan siang sekolah",
    "explanationId": "Layanan yang ditiadakan — makan siang sekolah. Kata kuncinya 「給食」.",
    "distractorNote": "Perhatikan konteksnya: 給食がないので、明日はお弁当を持たせてください。",
    "stimulusId": "choukai-scene-3"
  },
  {
    "id": "jft-plus-choukai-10",
    "section": "choukai",
    "situation": "Kedai kopi",
    "audioScriptJa": "アイスコーヒーをお願いします。店内ですか。いいえ、持ち帰りで。ストローもください。",
    "promptId": "Minuman pesanan?",
    "options": [
      "kopi dingin",
      "teh dingin",
      "kopi panas"
    ],
    "correctAnswer": "kopi dingin",
    "explanationId": "Minuman pesanan — kopi dingin. Kata kuncinya 「アイスコーヒー」.",
    "distractorNote": "Perhatikan konteksnya: アイスコーヒーをお願いします。",
    "stimulusId": "choukai-scene-4"
  },
  {
    "id": "jft-plus-choukai-13",
    "section": "choukai",
    "situation": "Layanan sepeda",
    "audioScriptJa": "タイヤを交換しますね。三十分ほどかかります。料金は千五百円です。",
    "promptId": "Bagian yang diganti?",
    "options": [
      "ban",
      "rem",
      "rantai"
    ],
    "correctAnswer": "ban",
    "explanationId": "Bagian yang diganti — ban. Kata kuncinya 「タイヤ」.",
    "distractorNote": "Perhatikan konteksnya: タイヤを交換しますね。",
    "stimulusId": "choukai-scene-5"
  },
  {
    "id": "jft-plus-choukai-16",
    "section": "choukai",
    "situation": "Pengumuman mal",
    "audioScriptJa": "迷子のお知らせです。黄色い帽子をかぶった男の子が、一階の案内所でお待ちです。",
    "promptId": "Isi pengumuman?",
    "options": [
      "barang hilang",
      "anak tersesat",
      "acara anak"
    ],
    "correctAnswer": "anak tersesat",
    "explanationId": "Isi pengumuman — anak tersesat. Kata kuncinya 「迷子」.",
    "distractorNote": "Perhatikan konteksnya: 迷子のお知らせです。",
    "stimulusId": "choukai-scene-6"
  },
  {
    "id": "jft-plus-choukai-19",
    "section": "choukai",
    "situation": "Giliran kerja",
    "audioScriptJa": "金曜日の夜、代わってくれる？実家に帰るんだ。いいよ。じゃあ、日曜日は私の代わりにお願いね。",
    "promptId": "Malam yang diminta pembicara pertama?",
    "options": [
      "Jumat",
      "Minggu",
      "Sabtu"
    ],
    "correctAnswer": "Jumat",
    "explanationId": "Malam yang diminta pembicara pertama — Jumat. Kata kuncinya 「金曜日」.",
    "distractorNote": "Perhatikan konteksnya: 金曜日の夜、代わってくれる？",
    "stimulusId": "choukai-scene-7"
  },
  {
    "id": "jft-plus-choukai-22",
    "section": "choukai",
    "situation": "Pengumuman kereta",
    "audioScriptJa": "大雪のため、電車は二十分遅れています。バスも止まっています。",
    "promptId": "Penyebab gangguan?",
    "options": [
      "salju lebat",
      "angin",
      "hujan"
    ],
    "correctAnswer": "salju lebat",
    "explanationId": "Penyebab gangguan — salju lebat. Kata kuncinya 「大雪」.",
    "distractorNote": "Perhatikan konteksnya: 大雪のため、電車は二十分遅れています。",
    "stimulusId": "choukai-scene-8"
  },
  {
    "id": "jft-plus-choukai-25",
    "section": "choukai",
    "situation": "Di salon",
    "audioScriptJa": "前髪はどうしますか。眉毛が見えるくらいにしてください。後ろはそのままで。",
    "promptId": "Bagian yang dibahas pertama?",
    "options": [
      "poni",
      "belakang",
      "samping"
    ],
    "correctAnswer": "poni",
    "explanationId": "Bagian yang dibahas pertama — poni. Kata kuncinya 「前髪」.",
    "distractorNote": "Perhatikan konteksnya: 前髪はどうしますか。",
    "stimulusId": "choukai-scene-9"
  },
  {
    "id": "jft-plus-choukai-28",
    "section": "choukai",
    "situation": "Suvenir",
    "audioScriptJa": "母にはお茶を買ったよ。父にはお酒。妹は甘いものが好きだからクッキーにした。",
    "promptId": "Oleh-oleh ibu?",
    "options": [
      "teh",
      "kue kering",
      "minuman beralkohol"
    ],
    "correctAnswer": "teh",
    "explanationId": "Oleh-oleh ibu — teh. Kata kuncinya 「お茶」.",
    "distractorNote": "Perhatikan konteksnya: 母にはお茶を買ったよ。",
    "stimulusId": "choukai-scene-10"
  },
  {
    "id": "jft-plus-choukai-31",
    "section": "choukai",
    "situation": "Latihan musik",
    "audioScriptJa": "ギターの練習はどこですか。今日は地下のスタジオです。六時半から始めます。",
    "promptId": "Alat musik?",
    "options": [
      "biola",
      "gitar",
      "piano"
    ],
    "correctAnswer": "gitar",
    "explanationId": "Alat musik — gitar. Kata kuncinya 「ギター」.",
    "distractorNote": "Perhatikan konteksnya: ギターの練習はどこですか。",
    "stimulusId": "choukai-scene-11"
  },
  {
    "id": "jft-plus-choukai-34",
    "section": "choukai",
    "situation": "Petunjuk jalan",
    "audioScriptJa": "あの橋を渡って、左に曲がってください。銀行の向かいが交番です。",
    "promptId": "Yang harus diseberangi?",
    "options": [
      "jalan raya",
      "jembatan",
      "perlintasan"
    ],
    "correctAnswer": "jembatan",
    "explanationId": "Yang harus diseberangi — jembatan. Kata kuncinya 「橋」.",
    "distractorNote": "Perhatikan konteksnya: あの橋を渡って、左に曲がってください。",
    "stimulusId": "choukai-scene-12"
  },
  {
    "id": "jft-plus-choukai-37",
    "section": "choukai",
    "situation": "Pesan penyelia",
    "audioScriptJa": "会議の前に、丸いテーブルを拭いてね。布は引き出しに入ってるよ。",
    "promptId": "Waktu membersihkan?",
    "options": [
      "saat rapat",
      "sesudah rapat",
      "sebelum rapat"
    ],
    "correctAnswer": "sebelum rapat",
    "explanationId": "Waktu membersihkan — sebelum rapat. Kata kuncinya 「会議の前」.",
    "distractorNote": "Perhatikan konteksnya: 会議の前に、丸いテーブルを拭いてね。",
    "stimulusId": "choukai-scene-13"
  },
  {
    "id": "jft-plus-choukai-40",
    "section": "choukai",
    "situation": "Pengumuman taman",
    "audioScriptJa": "今日は花火大会があります。午後四時から公園の駐車場は使えません。電車でお越しください。",
    "promptId": "Acara hari ini?",
    "options": [
      "lomba lari",
      "pesta kembang api",
      "pasar bunga"
    ],
    "correctAnswer": "pesta kembang api",
    "explanationId": "Acara hari ini — pesta kembang api. Kata kuncinya 「花火大会」.",
    "distractorNote": "Perhatikan konteksnya: 今日は花火大会があります。",
    "stimulusId": "choukai-scene-14"
  },
  {
    "id": "jft-plus-choukai-43",
    "section": "choukai",
    "situation": "Di loket bioskop",
    "audioScriptJa": "最後列の席はありますか。はい、真ん中が空いています。では、そこを二席お願いします。",
    "promptId": "Baris yang diminta?",
    "options": [
      "paling depan",
      "kedua",
      "paling belakang"
    ],
    "correctAnswer": "paling belakang",
    "explanationId": "Baris yang diminta — paling belakang. Kata kuncinya 「最後列」.",
    "distractorNote": "Perhatikan konteksnya: 最後列の席はありますか。",
    "stimulusId": "choukai-scene-15"
  },
  {
    "id": "jft-plus-choukai-46",
    "section": "choukai",
    "situation": "Menitipkan hewan",
    "audioScriptJa": "猫のご飯は朝だけでいいよ。水は毎晩替えてね。えさは冷蔵庫の上にあるよ。",
    "promptId": "Waktu memberi makan?",
    "options": [
      "hanya pagi",
      "pagi dan malam",
      "hanya malam"
    ],
    "correctAnswer": "hanya pagi",
    "explanationId": "Waktu memberi makan — hanya pagi. Kata kuncinya 「朝だけ」.",
    "distractorNote": "Perhatikan konteksnya: 猫のご飯は朝だけでいいよ。",
    "stimulusId": "choukai-scene-16"
  },
  {
    "id": "jft-plus-choukai-49",
    "section": "choukai",
    "situation": "Di klinik",
    "audioScriptJa": "昨日の夜からのどが痛いんです。熱はありますか。いいえ、でも、せきが出ます。",
    "promptId": "Awal keluhan?",
    "options": [
      "tadi malam",
      "tadi pagi",
      "dua malam lalu"
    ],
    "correctAnswer": "tadi malam",
    "explanationId": "Awal keluhan — tadi malam. Kata kuncinya 「昨日の夜」.",
    "distractorNote": "Perhatikan konteksnya: 昨日の夜からのどが痛いんです。",
    "stimulusId": "choukai-scene-17"
  },
  {
    "id": "jft-plus-choukai-52",
    "section": "choukai",
    "situation": "Di pasar",
    "audioScriptJa": "いちご、一パックください。今日は二パックで五百円ですよ。じゃあ、それで。",
    "promptId": "Buah yang dibeli?",
    "options": [
      "stroberi",
      "anggur",
      "apel"
    ],
    "correctAnswer": "stroberi",
    "explanationId": "Buah yang dibeli — stroberi. Kata kuncinya 「いちご」.",
    "distractorNote": "Perhatikan konteksnya: いちご、一パックください。",
    "stimulusId": "choukai-scene-18"
  },
  {
    "id": "jft-plus-choukai-55",
    "section": "choukai",
    "situation": "Menyewakan kamar",
    "audioScriptJa": "部屋は二階です。エアコンはありますが、洗濯機は自分で買ってください。",
    "promptId": "Lokasi kamar?",
    "options": [
      "lantai dua",
      "lantai tiga",
      "lantai satu"
    ],
    "correctAnswer": "lantai dua",
    "explanationId": "Lokasi kamar — lantai dua. Kata kuncinya 「二階」.",
    "distractorNote": "Perhatikan konteksnya: 部屋は二階です。",
    "stimulusId": "choukai-scene-19"
  },
  {
    "id": "jft-plus-choukai-58",
    "section": "choukai",
    "situation": "Perjalanan kantor",
    "audioScriptJa": "明日は新幹線で大阪に行きます。切符はもう会社が買いました。",
    "promptId": "Moda perjalanan?",
    "options": [
      "pesawat",
      "kereta cepat",
      "bus malam"
    ],
    "correctAnswer": "kereta cepat",
    "explanationId": "Moda perjalanan — kereta cepat. Kata kuncinya 「新幹線」.",
    "distractorNote": "Perhatikan konteksnya: 明日は新幹線で大阪に行きます。",
    "stimulusId": "choukai-scene-20"
  },
  {
    "id": "jft-plus-choukai-61",
    "section": "choukai",
    "situation": "Layanan taksi",
    "audioScriptJa": "病院までお願いします。急いでいるので、高速道路を使ってください。",
    "promptId": "Tujuan penumpang?",
    "options": [
      "rumah sakit",
      "bandara",
      "kantor"
    ],
    "correctAnswer": "rumah sakit",
    "explanationId": "Tujuan penumpang — rumah sakit. Kata kuncinya 「病院」.",
    "distractorNote": "Perhatikan konteksnya: 病院までお願いします。",
    "stimulusId": "choukai-scene-21"
  },
  {
    "id": "jft-plus-choukai-64",
    "section": "choukai",
    "situation": "Telepon tetangga",
    "audioScriptJa": "さっきベランダからタオルが落ちてきましたよ。管理人さんに渡しました。",
    "promptId": "Asal barang?",
    "options": [
      "tangga",
      "atap",
      "balkon"
    ],
    "correctAnswer": "balkon",
    "explanationId": "Asal barang — balkon. Kata kuncinya 「ベランダ」.",
    "distractorNote": "Perhatikan konteksnya: さっきベランダからタオルが落ちてきましたよ。",
    "stimulusId": "choukai-scene-22"
  },
  {
    "id": "jft-plus-choukai-67",
    "section": "choukai",
    "situation": "Membeli hadiah",
    "audioScriptJa": "弟の誕生日に腕時計を贈りたいです。予算は一万円までです。",
    "promptId": "Penerima hadiah?",
    "options": [
      "ayah",
      "kakak laki-laki",
      "adik laki-laki"
    ],
    "correctAnswer": "adik laki-laki",
    "explanationId": "Penerima hadiah — adik laki-laki. Kata kuncinya 「弟」.",
    "distractorNote": "Perhatikan konteksnya: 弟の誕生日に腕時計を贈りたいです。",
    "stimulusId": "choukai-scene-23"
  },
  {
    "id": "jft-plus-choukai-70",
    "section": "choukai",
    "situation": "Di tempat fotokopi",
    "audioScriptJa": "この紙を両面で、白黒でお願いします。十部あれば十分です。",
    "promptId": "Sisi cetak?",
    "options": [
      "dua sisi",
      "satu sisi",
      "hanya sisi belakang"
    ],
    "correctAnswer": "dua sisi",
    "explanationId": "Sisi cetak — dua sisi. Kata kuncinya 「両面」.",
    "distractorNote": "Perhatikan konteksnya: この紙を両面で、白黒でお願いします。",
    "stimulusId": "choukai-scene-24"
  },
  {
    "id": "jft-plus-choukai-73",
    "section": "choukai",
    "situation": "Wawancara",
    "audioScriptJa": "面接は来週の火曜日です。履歴書を持って、十分前に来てください。",
    "promptId": "Hari wawancara?",
    "options": [
      "Selasa depan",
      "Selasa lalu",
      "Kamis depan"
    ],
    "correctAnswer": "Selasa depan",
    "explanationId": "Hari wawancara — Selasa depan. Kata kuncinya 「来週の火曜日」.",
    "distractorNote": "Perhatikan konteksnya: 面接は来週の火曜日です。",
    "stimulusId": "choukai-scene-25"
  },
  {
    "id": "jft-plus-choukai-76",
    "section": "choukai",
    "situation": "Pemesanan hotel",
    "audioScriptJa": "一泊ですね。はい、禁煙の部屋で。朝食もお願いします。",
    "promptId": "Lama menginap?",
    "options": [
      "tiga malam",
      "semalam",
      "dua malam"
    ],
    "correctAnswer": "semalam",
    "explanationId": "Lama menginap — semalam. Kata kuncinya 「一泊」.",
    "distractorNote": "Perhatikan konteksnya: 一泊ですね。",
    "stimulusId": "choukai-scene-26"
  },
  {
    "id": "jft-plus-choukai-79",
    "section": "choukai",
    "situation": "Acara memasak",
    "audioScriptJa": "先に玉ねぎを切ります。薄く切ってくださいね。それからバターで炒めます。",
    "promptId": "Bahan pertama?",
    "options": [
      "wortel",
      "kentang",
      "bawang bombai"
    ],
    "correctAnswer": "bawang bombai",
    "explanationId": "Bahan pertama — bawang bombai. Kata kuncinya 「玉ねぎ」.",
    "distractorNote": "Perhatikan konteksnya: 先に玉ねぎを切ります。",
    "stimulusId": "choukai-scene-27"
  },
  {
    "id": "jft-plus-choukai-82",
    "section": "choukai",
    "situation": "Pengumuman pesawat",
    "audioScriptJa": "あと十五分で着陸します。テーブルを戻して、シートベルトを締めてください。",
    "promptId": "Waktu hingga mendarat?",
    "options": [
      "15 menit",
      "50 menit",
      "5 menit"
    ],
    "correctAnswer": "15 menit",
    "explanationId": "Waktu hingga mendarat — 15 menit. Kata kuncinya 「十五分」.",
    "distractorNote": "Perhatikan konteksnya: あと十五分で着陸します。",
    "stimulusId": "choukai-scene-28"
  },
  {
    "id": "jft-plus-choukai-85",
    "section": "choukai",
    "situation": "Tempat olahraga",
    "audioScriptJa": "卓球をしたいんですが。ラケットは無料です。ボールは受付で買ってください。",
    "promptId": "Olahraga pilihan?",
    "options": [
      "tenis lapangan",
      "bulu tangkis",
      "tenis meja"
    ],
    "correctAnswer": "tenis meja",
    "explanationId": "Olahraga pilihan — tenis meja. Kata kuncinya 「卓球」.",
    "distractorNote": "Perhatikan konteksnya: 卓球をしたいんですが。",
    "stimulusId": "choukai-scene-29"
  },
  {
    "id": "jft-plus-choukai-88",
    "section": "choukai",
    "situation": "Mencuci pakaian",
    "audioScriptJa": "白いシャツは別に洗ってね。お湯は使わないで。乾いたらハンガーにかけてね。",
    "promptId": "Pakaian yang dipisahkan?",
    "options": [
      "celana putih",
      "kemeja biru",
      "kemeja putih"
    ],
    "correctAnswer": "kemeja putih",
    "explanationId": "Pakaian yang dipisahkan — kemeja putih. Kata kuncinya 「白いシャツ」.",
    "distractorNote": "Perhatikan konteksnya: 白いシャツは別に洗ってね。",
    "stimulusId": "choukai-scene-30"
  },
  {
    "id": "jft-plus-choukai-91",
    "section": "choukai",
    "situation": "Pilihan wisata",
    "audioScriptJa": "お寺を見に行かない？今日は足が痛いから、近くの美術館にしようよ。",
    "promptId": "Usul pertama?",
    "options": [
      "kuil Buddha",
      "museum seni",
      "kebun binatang"
    ],
    "correctAnswer": "kuil Buddha",
    "explanationId": "Usul pertama — kuil Buddha. Kata kuncinya 「お寺」.",
    "distractorNote": "Perhatikan konteksnya: お寺を見に行かない？",
    "stimulusId": "choukai-scene-31"
  },
  {
    "id": "jft-plus-choukai-94",
    "section": "choukai",
    "situation": "Pengumuman pabrik",
    "audioScriptJa": "機械の点検が終わりました。午後一時から仕事を始めます。それまで休憩室で待ってください。",
    "promptId": "Kegiatan yang selesai?",
    "options": [
      "pelatihan",
      "pembersihan",
      "pemeriksaan mesin"
    ],
    "correctAnswer": "pemeriksaan mesin",
    "explanationId": "Kegiatan yang selesai — pemeriksaan mesin. Kata kuncinya 「機械の点検」.",
    "distractorNote": "Perhatikan konteksnya: 機械の点検が終わりました。",
    "stimulusId": "choukai-scene-32"
  },
  {
    "id": "jft-plus-choukai-97",
    "section": "choukai",
    "situation": "Di toko sepatu",
    "audioScriptJa": "この靴は小さいです。二十五センチのはありますか。はい、黒だけあります。",
    "promptId": "Masalah sepatu pertama?",
    "options": [
      "kebesaran",
      "terlalu berat",
      "kekecilan"
    ],
    "correctAnswer": "kekecilan",
    "explanationId": "Masalah sepatu pertama — kekecilan. Kata kuncinya 「小さい」.",
    "distractorNote": "Perhatikan konteksnya: この靴は小さいです。",
    "stimulusId": "choukai-scene-33"
  },
  {
    "id": "jft-plus-choukai-100",
    "section": "choukai",
    "situation": "Pesan panitia",
    "audioScriptJa": "運動会は雨で中止です。お弁当のお金は月曜日に返します。",
    "promptId": "Acara yang batal?",
    "options": [
      "piknik",
      "hari olahraga",
      "pentas musik"
    ],
    "correctAnswer": "hari olahraga",
    "explanationId": "Acara yang batal — hari olahraga. Kata kuncinya 「運動会」.",
    "distractorNote": "Perhatikan konteksnya: 運動会は雨で中止です。",
    "stimulusId": "choukai-scene-34"
  },
  {
    "id": "jft-plus-choukai-103",
    "section": "choukai",
    "situation": "Percakapan makan siang",
    "audioScriptJa": "そばはどう？ごめん、アレルギーがあるんだ。じゃ、うどんにしよう。",
    "promptId": "Usul makanan pertama?",
    "options": [
      "ramen",
      "udon",
      "soba"
    ],
    "correctAnswer": "soba",
    "explanationId": "Usul makanan pertama — soba. Kata kuncinya 「そば」.",
    "distractorNote": "Perhatikan konteksnya: そばはどう？",
    "stimulusId": "choukai-scene-35"
  },
  {
    "id": "jft-plus-choukai-106",
    "section": "choukai",
    "situation": "Kegiatan warga",
    "audioScriptJa": "今度の日曜の朝、川の掃除をします。長靴を履いてきてください。",
    "promptId": "Waktu kegiatan?",
    "options": [
      "Sabtu pagi",
      "Minggu sore",
      "Minggu pagi"
    ],
    "correctAnswer": "Minggu pagi",
    "explanationId": "Waktu kegiatan — Minggu pagi. Kata kuncinya 「日曜の朝」.",
    "distractorNote": "Perhatikan konteksnya: 今度の日曜の朝、川の掃除をします。",
    "stimulusId": "choukai-scene-36"
  },
  {
    "id": "jft-plus-choukai-109",
    "section": "choukai",
    "situation": "Di kantor pos",
    "audioScriptJa": "台湾まで航空便で送りたいです。中は何ですか。服です。",
    "promptId": "Tujuan paket?",
    "options": [
      "Korea",
      "Taiwan",
      "Thailand"
    ],
    "correctAnswer": "Taiwan",
    "explanationId": "Tujuan paket — Taiwan. Kata kuncinya 「台湾」.",
    "distractorNote": "Perhatikan konteksnya: 台湾まで航空便で送りたいです。",
    "stimulusId": "choukai-scene-37"
  },
  {
    "id": "jft-plus-choukai-112",
    "section": "choukai",
    "situation": "Siaran radio",
    "audioScriptJa": "明日の朝は霧が出ます。昼からは晴れて、最高気温は二十八度になるでしょう。",
    "promptId": "Cuaca pagi?",
    "options": [
      "hujan",
      "berkabut",
      "cerah"
    ],
    "correctAnswer": "berkabut",
    "explanationId": "Cuaca pagi — berkabut. Kata kuncinya 「霧」.",
    "distractorNote": "Perhatikan konteksnya: 明日の朝は霧が出ます。",
    "stimulusId": "choukai-scene-38"
  },
  {
    "id": "jft-plus-choukai-115",
    "section": "choukai",
    "situation": "Di toko elektronik",
    "audioScriptJa": "このカメラは軽いですね。ええ、旅行に便利ですよ。今ならケースも付きます。",
    "promptId": "Kelebihan yang disebut pembeli?",
    "options": [
      "murah",
      "ringan",
      "tahan air"
    ],
    "correctAnswer": "ringan",
    "explanationId": "Kelebihan yang disebut pembeli — ringan. Kata kuncinya 「軽い」.",
    "distractorNote": "Perhatikan konteksnya: このカメラは軽いですね。",
    "stimulusId": "choukai-scene-39"
  },
  {
    "id": "jft-plus-choukai-118",
    "section": "choukai",
    "situation": "Pelajaran olahraga",
    "audioScriptJa": "今日は走りません。まず二人組になって、ボールを一つずつ取ってください。",
    "promptId": "Kegiatan yang ditiadakan?",
    "options": [
      "berjalan",
      "melempar",
      "berlari"
    ],
    "correctAnswer": "berlari",
    "explanationId": "Kegiatan yang ditiadakan — berlari. Kata kuncinya 「走りません」.",
    "distractorNote": "Perhatikan konteksnya: 今日は走りません。",
    "stimulusId": "choukai-scene-40"
  },
  {
    "id": "jft-plus-choukai-121",
    "section": "choukai",
    "situation": "Di bengkel",
    "audioScriptJa": "車は明日の昼にできます。それまでこの白い車を使ってください。ガソリンは入れて返してくださいね。",
    "promptId": "Waktu selesai?",
    "options": [
      "besok pagi",
      "besok siang",
      "hari ini siang"
    ],
    "correctAnswer": "besok siang",
    "explanationId": "Waktu selesai — besok siang. Kata kuncinya 「明日の昼」.",
    "distractorNote": "Perhatikan konteksnya: 車は明日の昼にできます。",
    "stimulusId": "choukai-scene-41"
  },
  {
    "id": "jft-plus-choukai-124",
    "section": "choukai",
    "situation": "Pesan rumah",
    "audioScriptJa": "宅配便が来たら、冷凍庫に入れてね。中はアイスクリームだから。",
    "promptId": "Yang ditunggu?",
    "options": [
      "tukang servis",
      "kiriman paket",
      "tamu"
    ],
    "correctAnswer": "kiriman paket",
    "explanationId": "Yang ditunggu — kiriman paket. Kata kuncinya 「宅配便」.",
    "distractorNote": "Perhatikan konteksnya: 宅配便が来たら、冷凍庫に入れてね。",
    "stimulusId": "choukai-scene-42"
  },
  {
    "id": "jft-plus-choukai-127",
    "section": "choukai",
    "situation": "Di museum",
    "audioScriptJa": "写真は撮ってもいいですが、フラッシュは使わないでください。ビデオは禁止です。",
    "promptId": "Kegiatan yang diperbolehkan?",
    "options": [
      "merekam video",
      "menyentuh koleksi",
      "memotret"
    ],
    "correctAnswer": "memotret",
    "explanationId": "Kegiatan yang diperbolehkan — memotret. Kata kuncinya 「写真」.",
    "distractorNote": "Perhatikan konteksnya: 写真は撮ってもいいですが、フラッシュは使わないでください。",
    "stimulusId": "choukai-scene-43"
  },
  {
    "id": "jft-plus-choukai-130",
    "section": "choukai",
    "situation": "Saran kesehatan sehari-hari",
    "audioScriptJa": "最近、肩がこるんです。毎日パソコンを使いますか。はい、八時間ぐらい。",
    "promptId": "Keluhan pembicara?",
    "options": [
      "sakit gigi",
      "mual",
      "bahu pegal"
    ],
    "correctAnswer": "bahu pegal",
    "explanationId": "Keluhan pembicara — bahu pegal. Kata kuncinya 「肩がこる」.",
    "distractorNote": "Perhatikan konteksnya: 最近、肩がこるんです。",
    "stimulusId": "choukai-scene-44"
  },
  {
    "id": "jft-plus-choukai-133",
    "section": "choukai",
    "situation": "Menjemput anak",
    "audioScriptJa": "今日は残業だから、保育園に迎えに行ってくれる？うん、おばあちゃんも一緒に行くよ。",
    "promptId": "Alasan meminta bantuan?",
    "options": [
      "rapat sekolah",
      "sakit",
      "lembur"
    ],
    "correctAnswer": "lembur",
    "explanationId": "Alasan meminta bantuan — lembur. Kata kuncinya 「残業」.",
    "distractorNote": "Perhatikan konteksnya: 今日は残業だから、保育園に迎えに行ってくれる？",
    "stimulusId": "choukai-scene-45"
  },
  {
    "id": "jft-plus-choukai-136",
    "section": "choukai",
    "situation": "Membeli bunga",
    "audioScriptJa": "卒業式に渡す花をお願いします。何色がいいですか。ピンクで。カードも付けてください。",
    "promptId": "Acara pemberian bunga?",
    "options": [
      "ulang tahun",
      "wisuda",
      "pernikahan"
    ],
    "correctAnswer": "wisuda",
    "explanationId": "Acara pemberian bunga — wisuda. Kata kuncinya 「卒業式」.",
    "distractorNote": "Perhatikan konteksnya: 卒業式に渡す花をお願いします。",
    "stimulusId": "choukai-scene-46"
  },
  {
    "id": "jft-plus-choukai-139",
    "section": "choukai",
    "situation": "Pindah kantor",
    "audioScriptJa": "来月から事務所は駅の北側になります。電話番号は変わりますが、メールアドレスは同じです。",
    "promptId": "Lokasi kantor baru?",
    "options": [
      "selatan stasiun",
      "utara stasiun",
      "barat stasiun"
    ],
    "correctAnswer": "utara stasiun",
    "explanationId": "Lokasi kantor baru — utara stasiun. Kata kuncinya 「駅の北側」.",
    "distractorNote": "Perhatikan konteksnya: 来月から事務所は駅の北側になります。",
    "stimulusId": "choukai-scene-47"
  },
  {
    "id": "jft-plus-choukai-142",
    "section": "choukai",
    "situation": "Kegiatan akhir tahun",
    "audioScriptJa": "大掃除は金曜の午後です。私が窓を拭きますから、皆さんは床をお願いします。",
    "promptId": "Waktu bersih-bersih?",
    "options": [
      "Jumat sore",
      "Jumat pagi",
      "Sabtu siang"
    ],
    "correctAnswer": "Jumat sore",
    "explanationId": "Waktu bersih-bersih — Jumat sore. Kata kuncinya 「金曜の午後」.",
    "distractorNote": "Perhatikan konteksnya: 大掃除は金曜の午後です。",
    "stimulusId": "choukai-scene-48"
  },
  {
    "id": "jft-plus-choukai-145",
    "section": "choukai",
    "situation": "Layanan antar",
    "audioScriptJa": "ピザを頼んだんですが、住所を間違えました。正しくは桜町の三番地です。",
    "promptId": "Barang pesanan?",
    "options": [
      "sushi",
      "roti",
      "piza"
    ],
    "correctAnswer": "piza",
    "explanationId": "Barang pesanan — piza. Kata kuncinya 「ピザ」.",
    "distractorNote": "Perhatikan konteksnya: ピザを頼んだんですが、住所を間違えました。",
    "stimulusId": "choukai-scene-49"
  },
  {
    "id": "jft-plus-choukai-148",
    "section": "choukai",
    "situation": "Jadwal belajar",
    "audioScriptJa": "漢字が苦手なんだ。毎朝五つずつ、ノートに書いてみたら？",
    "promptId": "Kesulitan belajar?",
    "options": [
      "kanji",
      "percakapan",
      "tata bahasa"
    ],
    "correctAnswer": "kanji",
    "explanationId": "Kesulitan belajar — kanji. Kata kuncinya 「漢字」.",
    "distractorNote": "Perhatikan konteksnya: 漢字が苦手なんだ。",
    "stimulusId": "choukai-scene-50"
  },
  {
    "id": "jft-plus-choukai-151",
    "section": "choukai",
    "situation": "Kebun sekolah",
    "audioScriptJa": "トマトが赤くなりました。大きいものだけ取って、かごに入れましょう。",
    "promptId": "Tanaman yang matang?",
    "options": [
      "stroberi",
      "tomat",
      "cabai"
    ],
    "correctAnswer": "tomat",
    "explanationId": "Tanaman yang matang — tomat. Kata kuncinya 「トマト」.",
    "distractorNote": "Perhatikan konteksnya: トマトが赤くなりました。",
    "stimulusId": "choukai-scene-51"
  },
  {
    "id": "jft-plus-choukai-154",
    "section": "choukai",
    "situation": "Pengumuman lift",
    "audioScriptJa": "右側のエレベーターは修理中です。左側をご利用ください。",
    "promptId": "Posisi lift yang tidak tersedia?",
    "options": [
      "tengah",
      "kanan",
      "kiri"
    ],
    "correctAnswer": "kanan",
    "explanationId": "Posisi lift yang tidak tersedia — kanan. Kata kuncinya 「右側」.",
    "distractorNote": "Perhatikan konteksnya: 右側のエレベーターは修理中です。",
    "stimulusId": "choukai-scene-52"
  },
  {
    "id": "jft-plus-choukai-157",
    "section": "choukai",
    "situation": "Menyewa sepeda",
    "audioScriptJa": "身分証明書を見せてください。料金は一時間二百円です。夕方五時までに返してください。",
    "promptId": "Dokumen yang diminta?",
    "options": [
      "kartu anggota",
      "bukti identitas",
      "struk"
    ],
    "correctAnswer": "bukti identitas",
    "explanationId": "Dokumen yang diminta — bukti identitas. Kata kuncinya 「身分証明書」.",
    "distractorNote": "Perhatikan konteksnya: 身分証明書を見せてください。",
    "stimulusId": "choukai-scene-53"
  },
  {
    "id": "jft-plus-choukai-160",
    "section": "choukai",
    "situation": "Kegiatan klub",
    "audioScriptJa": "ダンスの練習に来ませんか。初心者も大丈夫です。動きやすい服で来てください。",
    "promptId": "Jenis latihan?",
    "options": [
      "menari",
      "menyanyi",
      "berenang"
    ],
    "correctAnswer": "menari",
    "explanationId": "Jenis latihan — menari. Kata kuncinya 「ダンス」.",
    "distractorNote": "Perhatikan konteksnya: ダンスの練習に来ませんか。",
    "stimulusId": "choukai-scene-54"
  },
  {
    "id": "jft-plus-choukai-163",
    "section": "choukai",
    "situation": "Titipan kantor",
    "audioScriptJa": "部長が戻ったら、青木さんから電話があったと伝えてください。電話をかけ直す必要はありません。",
    "promptId": "Penerima pesan?",
    "options": [
      "resepsionis",
      "Aoki",
      "kepala bagian"
    ],
    "correctAnswer": "kepala bagian",
    "explanationId": "Penerima pesan — kepala bagian. Kata kuncinya 「部長」.",
    "distractorNote": "Perhatikan konteksnya: 部長が戻ったら、青木さんから電話があったと伝えてください。",
    "stimulusId": "choukai-scene-55"
  },
  {
    "id": "jft-plus-choukai-166",
    "section": "choukai",
    "situation": "Rencana liburan",
    "audioScriptJa": "去年は北海道へ行きました。今年は沖縄で泳ぎたいです。",
    "promptId": "Tujuan tahun lalu?",
    "options": [
      "Kyoto",
      "Hokkaido",
      "Okinawa"
    ],
    "correctAnswer": "Hokkaido",
    "explanationId": "Tujuan tahun lalu — Hokkaido. Kata kuncinya 「北海道」.",
    "distractorNote": "Perhatikan konteksnya: 去年は北海道へ行きました。",
    "stimulusId": "choukai-scene-56"
  },
  {
    "id": "jft-plus-choukai-169",
    "section": "choukai",
    "situation": "Toko roti",
    "audioScriptJa": "食パンは売り切れました。次は十一時に焼けます。予約もできますよ。",
    "promptId": "Produk yang habis?",
    "options": [
      "roti tawar",
      "roti isi",
      "roti kari"
    ],
    "correctAnswer": "roti tawar",
    "explanationId": "Produk yang habis — roti tawar. Kata kuncinya 「食パン」.",
    "distractorNote": "Perhatikan konteksnya: 食パンは売り切れました。",
    "stimulusId": "choukai-scene-57"
  },
  {
    "id": "jft-plus-choukai-172",
    "section": "choukai",
    "situation": "Pesan teman",
    "audioScriptJa": "ごめん、電車を間違えた。待ち合わせに十分遅れそう。先に店に入ってね。",
    "promptId": "Penyebab keterlambatan?",
    "options": [
      "lupa waktu",
      "ketinggalan bus",
      "salah naik kereta"
    ],
    "correctAnswer": "salah naik kereta",
    "explanationId": "Penyebab keterlambatan — salah naik kereta. Kata kuncinya 「電車を間違えた」.",
    "distractorNote": "Perhatikan konteksnya: ごめん、電車を間違えた。",
    "stimulusId": "choukai-scene-58"
  },
  {
    "id": "jft-plus-choukai-175",
    "section": "choukai",
    "situation": "Bertanya di hotel",
    "audioScriptJa": "大浴場はどこですか。最上階です。タオルは部屋からお持ちください。",
    "promptId": "Fasilitas yang dicari?",
    "options": [
      "gim",
      "pemandian umum",
      "restoran"
    ],
    "correctAnswer": "pemandian umum",
    "explanationId": "Fasilitas yang dicari — pemandian umum. Kata kuncinya 「大浴場」.",
    "distractorNote": "Perhatikan konteksnya: 大浴場はどこですか。",
    "stimulusId": "choukai-scene-59"
  },
  {
    "id": "jft-plus-choukai-178",
    "section": "choukai",
    "situation": "Pengumuman terminal",
    "audioScriptJa": "空港行きのバスは七番乗り場から出ます。大きな荷物は運転手にお渡しください。",
    "promptId": "Tujuan bus?",
    "options": [
      "stasiun",
      "pelabuhan",
      "bandara"
    ],
    "correctAnswer": "bandara",
    "explanationId": "Tujuan bus — bandara. Kata kuncinya 「空港行き」.",
    "distractorNote": "Perhatikan konteksnya: 空港行きのバスは七番乗り場から出ます。",
    "stimulusId": "choukai-scene-60"
  },
  {
    "id": "jft-plus-choukai-181",
    "section": "choukai",
    "situation": "Pemesanan kue",
    "audioScriptJa": "ケーキにミナと書いてください。ろうそくは六本で、土曜日の朝に取りに来ます。",
    "promptId": "Nama pada kue?",
    "options": [
      "Mika",
      "Minae",
      "Mina"
    ],
    "correctAnswer": "Mina",
    "explanationId": "Nama pada kue — Mina. Kata kuncinya 「ミナ」.",
    "distractorNote": "Perhatikan konteksnya: ケーキにミナと書いてください。",
    "stimulusId": "choukai-scene-61"
  },
  {
    "id": "jft-plus-choukai-184",
    "section": "choukai",
    "situation": "Laporan pekerjaan",
    "audioScriptJa": "箱詰めは終わりました。でも、テープが足りません。倉庫から取ってきます。",
    "promptId": "Pekerjaan yang selesai?",
    "options": [
      "menghitung",
      "memasukkan barang ke kotak",
      "mengirim"
    ],
    "correctAnswer": "memasukkan barang ke kotak",
    "explanationId": "Pekerjaan yang selesai — memasukkan barang ke kotak. Kata kuncinya 「箱詰め」.",
    "distractorNote": "Perhatikan konteksnya: 箱詰めは終わりました。",
    "stimulusId": "choukai-scene-62"
  },
  {
    "id": "jft-plus-choukai-187",
    "section": "choukai",
    "situation": "Pindah jadwal kursus",
    "audioScriptJa": "月曜のクラスから木曜のクラスに移りたいです。仕事の時間が変わったんです。",
    "promptId": "Hari kelas lama?",
    "options": [
      "Senin",
      "Selasa",
      "Kamis"
    ],
    "correctAnswer": "Senin",
    "explanationId": "Hari kelas lama — Senin. Kata kuncinya 「月曜」.",
    "distractorNote": "Perhatikan konteksnya: 月曜のクラスから木曜のクラスに移りたいです。",
    "stimulusId": "choukai-scene-63"
  },
  {
    "id": "jft-plus-choukai-190",
    "section": "choukai",
    "situation": "Pengumuman kapal",
    "audioScriptJa": "強い風のため、午前中の船は出ません。午後の予定は正午にお知らせします。",
    "promptId": "Penyebab pembatalan?",
    "options": [
      "salju",
      "angin kencang",
      "kabut"
    ],
    "correctAnswer": "angin kencang",
    "explanationId": "Penyebab pembatalan — angin kencang. Kata kuncinya 「強い風」.",
    "distractorNote": "Perhatikan konteksnya: 強い風のため、午前中の船は出ません。",
    "stimulusId": "choukai-scene-64"
  },
  {
    "id": "jft-plus-choukai-193",
    "section": "choukai",
    "situation": "Percakapan keluarga",
    "audioScriptJa": "兄は今、福岡で看護師をしています。来月こちらに遊びに来ます。",
    "promptId": "Siapa yang akan berkunjung?",
    "options": [
      "ayah",
      "kakak laki-laki",
      "adik laki-laki"
    ],
    "correctAnswer": "kakak laki-laki",
    "explanationId": "Siapa yang akan berkunjung — kakak laki-laki. Kata kuncinya 「兄」.",
    "distractorNote": "Perhatikan konteksnya: 兄は今、福岡で看護師をしています。",
    "stimulusId": "choukai-scene-65"
  },
  {
    "id": "jft-plus-choukai-196",
    "section": "choukai",
    "situation": "Instruksi ujian",
    "audioScriptJa": "鉛筆を使ってください。名前は紙の右上です。終わったら手を上げてください。",
    "promptId": "Alat tulis?",
    "options": [
      "pena",
      "pensil",
      "spidol"
    ],
    "correctAnswer": "pensil",
    "explanationId": "Alat tulis — pensil. Kata kuncinya 「鉛筆」.",
    "distractorNote": "Perhatikan konteksnya: 鉛筆を使ってください。",
    "stimulusId": "choukai-scene-66"
  },
  {
    "id": "jft-plus-choukai-199",
    "section": "choukai",
    "situation": "Menjenguk teman",
    "audioScriptJa": "駅前の花屋で会おう。自転車で行くね。雨が降ったらバスで行くよ。",
    "promptId": "Tempat bertemu?",
    "options": [
      "pintu stasiun",
      "toko bunga depan stasiun",
      "halte"
    ],
    "correctAnswer": "toko bunga depan stasiun",
    "explanationId": "Tempat bertemu — toko bunga depan stasiun. Kata kuncinya 「駅前の花屋」.",
    "distractorNote": "Perhatikan konteksnya: 駅前の花屋で会おう。",
    "stimulusId": "choukai-scene-67"
  },
  {
    "id": "jft-plus-choukai-202",
    "section": "choukai",
    "situation": "Menonton pertandingan",
    "audioScriptJa": "試合は引き分けだったよ。最後に弟が点を入れたんだ。父は仕事で来られなかったよ。",
    "promptId": "Hasil pertandingan?",
    "options": [
      "seri",
      "menang",
      "kalah"
    ],
    "correctAnswer": "seri",
    "explanationId": "Hasil pertandingan — seri. Kata kuncinya 「引き分け」.",
    "distractorNote": "Perhatikan konteksnya: 試合は引き分けだったよ。",
    "stimulusId": "choukai-scene-68"
  },
  {
    "id": "jft-plus-choukai-205",
    "section": "choukai",
    "situation": "Mendaftar kelas",
    "audioScriptJa": "陶芸の教室は月に二回です。初めての方はエプロンだけ持ってきてください。",
    "promptId": "Bidang kursus?",
    "options": [
      "memasak",
      "kaligrafi",
      "keramik"
    ],
    "correctAnswer": "keramik",
    "explanationId": "Bidang kursus — keramik. Kata kuncinya 「陶芸」.",
    "distractorNote": "Perhatikan konteksnya: 陶芸の教室は月に二回です。",
    "stimulusId": "choukai-scene-69"
  },
  {
    "id": "jft-plus-choukai-208",
    "section": "choukai",
    "situation": "Pesan dari pemilik rumah",
    "audioScriptJa": "水道の工事はあさってです。午前九時から十一時まで水が出ません。",
    "promptId": "Jenis pekerjaan?",
    "options": [
      "listrik",
      "gas",
      "saluran air"
    ],
    "correctAnswer": "saluran air",
    "explanationId": "Jenis pekerjaan — saluran air. Kata kuncinya 「水道」.",
    "distractorNote": "Perhatikan konteksnya: 水道の工事はあさってです。",
    "stimulusId": "choukai-scene-70"
  },
  {
    "id": "jft-plus-choukai-211",
    "section": "choukai",
    "situation": "Pengembalian barang",
    "audioScriptJa": "サイズが合わないので、返品したいです。レシートはありますか。はい、でも箱は捨てました。",
    "promptId": "Alasan retur?",
    "options": [
      "rusak",
      "ukuran tidak cocok",
      "salah warna"
    ],
    "correctAnswer": "ukuran tidak cocok",
    "explanationId": "Alasan retur — ukuran tidak cocok. Kata kuncinya 「サイズが合わない」.",
    "distractorNote": "Perhatikan konteksnya: サイズが合わないので、返品したいです。",
    "stimulusId": "choukai-scene-71"
  },
  {
    "id": "jft-plus-choukai-2",
    "section": "choukai",
    "situation": "Kurir",
    "audioScriptJa": "お届け物です。玄関の前に置きましょうか。いいえ、裏口にお願いします。犬がいるので。",
    "promptId": "Lokasi pilihan penerima?",
    "options": [
      "ruang tamu",
      "pintu belakang",
      "taman"
    ],
    "correctAnswer": "pintu belakang",
    "explanationId": "Lokasi pilihan penerima — pintu belakang. Kata kuncinya 「裏口」.",
    "distractorNote": "Perhatikan konteksnya: いいえ、裏口にお願いします。",
    "stimulusId": "choukai-scene-1"
  },
  {
    "id": "jft-plus-choukai-5",
    "section": "choukai",
    "situation": "Urusan bank",
    "audioScriptJa": "口座を作りたいんですが。では、在留カードを見せてください。印鑑はいりません。",
    "promptId": "Dokumen yang diminta?",
    "options": [
      "kartu pelajar",
      "paspor",
      "kartu izin tinggal"
    ],
    "correctAnswer": "kartu izin tinggal",
    "explanationId": "Dokumen yang diminta — kartu izin tinggal. Kata kuncinya 「在留カード」.",
    "distractorNote": "Perhatikan konteksnya: では、在留カードを見せてください。",
    "stimulusId": "choukai-scene-2"
  },
  {
    "id": "jft-plus-choukai-8",
    "section": "choukai",
    "situation": "Telepon sekolah",
    "audioScriptJa": "給食がないので、明日はお弁当を持たせてください。飲み物は学校で用意します。",
    "promptId": "Yang perlu dibawa anak?",
    "options": [
      "uang jajan",
      "bekal makan",
      "payung"
    ],
    "correctAnswer": "bekal makan",
    "explanationId": "Yang perlu dibawa anak — bekal makan. Kata kuncinya 「お弁当」.",
    "distractorNote": "Perhatikan konteksnya: 給食がないので、明日はお弁当を持たせてください。",
    "stimulusId": "choukai-scene-3"
  },
  {
    "id": "jft-plus-choukai-11",
    "section": "choukai",
    "situation": "Kedai kopi",
    "audioScriptJa": "アイスコーヒーをお願いします。店内ですか。いいえ、持ち帰りで。ストローもください。",
    "promptId": "Cara menikmati pesanan?",
    "options": [
      "di dalam kedai",
      "di teras kedai",
      "dibawa pergi"
    ],
    "correctAnswer": "dibawa pergi",
    "explanationId": "Cara menikmati pesanan — dibawa pergi. Kata kuncinya 「持ち帰り」.",
    "distractorNote": "Perhatikan konteksnya: いいえ、持ち帰りで。",
    "stimulusId": "choukai-scene-4"
  },
  {
    "id": "jft-plus-choukai-14",
    "section": "choukai",
    "situation": "Layanan sepeda",
    "audioScriptJa": "タイヤを交換しますね。三十分ほどかかります。料金は千五百円です。",
    "promptId": "Lama pengerjaan?",
    "options": [
      "30 menit",
      "50 menit",
      "15 menit"
    ],
    "correctAnswer": "30 menit",
    "explanationId": "Lama pengerjaan — 30 menit. Kata kuncinya 「三十分」.",
    "distractorNote": "Perhatikan konteksnya: 三十分ほどかかります。",
    "stimulusId": "choukai-scene-5"
  },
  {
    "id": "jft-plus-choukai-17",
    "section": "choukai",
    "situation": "Pengumuman mal",
    "audioScriptJa": "迷子のお知らせです。黄色い帽子をかぶった男の子が、一階の案内所でお待ちです。",
    "promptId": "Ciri anak?",
    "options": [
      "topi merah",
      "sepatu kuning",
      "topi kuning"
    ],
    "correctAnswer": "topi kuning",
    "explanationId": "Ciri anak — topi kuning. Kata kuncinya 「黄色い帽子」.",
    "distractorNote": "Perhatikan konteksnya: 黄色い帽子をかぶった男の子が、一階の案内所でお待ちです。",
    "stimulusId": "choukai-scene-6"
  },
  {
    "id": "jft-plus-choukai-20",
    "section": "choukai",
    "situation": "Giliran kerja",
    "audioScriptJa": "金曜日の夜、代わってくれる？実家に帰るんだ。いいよ。じゃあ、日曜日は私の代わりにお願いね。",
    "promptId": "Alasan mengganti jadwal?",
    "options": [
      "sakit",
      "pulang ke rumah orang tua",
      "lembur"
    ],
    "correctAnswer": "pulang ke rumah orang tua",
    "explanationId": "Alasan mengganti jadwal — pulang ke rumah orang tua. Kata kuncinya 「実家に帰る」.",
    "distractorNote": "Perhatikan konteksnya: 実家に帰るんだ。",
    "stimulusId": "choukai-scene-7"
  },
  {
    "id": "jft-plus-choukai-23",
    "section": "choukai",
    "situation": "Pengumuman kereta",
    "audioScriptJa": "大雪のため、電車は二十分遅れています。バスも止まっています。",
    "promptId": "Keterlambatan kereta?",
    "options": [
      "2 menit",
      "20 menit",
      "12 menit"
    ],
    "correctAnswer": "20 menit",
    "explanationId": "Keterlambatan kereta — 20 menit. Kata kuncinya 「二十分」.",
    "distractorNote": "Perhatikan konteksnya: 大雪のため、電車は二十分遅れています。",
    "stimulusId": "choukai-scene-8"
  },
  {
    "id": "jft-plus-choukai-26",
    "section": "choukai",
    "situation": "Di salon",
    "audioScriptJa": "前髪はどうしますか。眉毛が見えるくらいにしてください。後ろはそのままで。",
    "promptId": "Hasil yang diinginkan?",
    "options": [
      "alis terlihat",
      "alis tertutup",
      "mata tertutup"
    ],
    "correctAnswer": "alis terlihat",
    "explanationId": "Hasil yang diinginkan — alis terlihat. Kata kuncinya 「眉毛が見える」.",
    "distractorNote": "Perhatikan konteksnya: 眉毛が見えるくらいにしてください。",
    "stimulusId": "choukai-scene-9"
  },
  {
    "id": "jft-plus-choukai-29",
    "section": "choukai",
    "situation": "Suvenir",
    "audioScriptJa": "母にはお茶を買ったよ。父にはお酒。妹は甘いものが好きだからクッキーにした。",
    "promptId": "Oleh-oleh ayah?",
    "options": [
      "kue kering",
      "minuman beralkohol",
      "teh"
    ],
    "correctAnswer": "minuman beralkohol",
    "explanationId": "Oleh-oleh ayah — minuman beralkohol. Kata kuncinya 「お酒」.",
    "distractorNote": "Perhatikan konteksnya: 父にはお酒。",
    "stimulusId": "choukai-scene-10"
  },
  {
    "id": "jft-plus-choukai-32",
    "section": "choukai",
    "situation": "Latihan musik",
    "audioScriptJa": "ギターの練習はどこですか。今日は地下のスタジオです。六時半から始めます。",
    "promptId": "Tempat latihan?",
    "options": [
      "studio bawah tanah",
      "aula atas",
      "halaman"
    ],
    "correctAnswer": "studio bawah tanah",
    "explanationId": "Tempat latihan — studio bawah tanah. Kata kuncinya 「地下のスタジオ」.",
    "distractorNote": "Perhatikan konteksnya: 今日は地下のスタジオです。",
    "stimulusId": "choukai-scene-11"
  },
  {
    "id": "jft-plus-choukai-35",
    "section": "choukai",
    "situation": "Petunjuk jalan",
    "audioScriptJa": "あの橋を渡って、左に曲がってください。銀行の向かいが交番です。",
    "promptId": "Arah belokan?",
    "options": [
      "kiri",
      "kanan",
      "putar balik"
    ],
    "correctAnswer": "kiri",
    "explanationId": "Arah belokan — kiri. Kata kuncinya 「左」.",
    "distractorNote": "Perhatikan konteksnya: あの橋を渡って、左に曲がってください。",
    "stimulusId": "choukai-scene-12"
  },
  {
    "id": "jft-plus-choukai-38",
    "section": "choukai",
    "situation": "Pesan penyelia",
    "audioScriptJa": "会議の前に、丸いテーブルを拭いてね。布は引き出しに入ってるよ。",
    "promptId": "Benda yang dibersihkan?",
    "options": [
      "meja panjang",
      "kursi",
      "meja bundar"
    ],
    "correctAnswer": "meja bundar",
    "explanationId": "Benda yang dibersihkan — meja bundar. Kata kuncinya 「丸いテーブル」.",
    "distractorNote": "Perhatikan konteksnya: 会議の前に、丸いテーブルを拭いてね。",
    "stimulusId": "choukai-scene-13"
  },
  {
    "id": "jft-plus-choukai-41",
    "section": "choukai",
    "situation": "Pengumuman taman",
    "audioScriptJa": "今日は花火大会があります。午後四時から公園の駐車場は使えません。電車でお越しください。",
    "promptId": "Awal penutupan parkir?",
    "options": [
      "04.00",
      "14.00",
      "16.00"
    ],
    "correctAnswer": "16.00",
    "explanationId": "Awal penutupan parkir — 16.00. Kata kuncinya 「午後四時」.",
    "distractorNote": "Perhatikan konteksnya: 午後四時から公園の駐車場は使えません。",
    "stimulusId": "choukai-scene-14"
  },
  {
    "id": "jft-plus-choukai-44",
    "section": "choukai",
    "situation": "Di loket bioskop",
    "audioScriptJa": "最後列の席はありますか。はい、真ん中が空いています。では、そこを二席お願いします。",
    "promptId": "Posisi yang tersedia?",
    "options": [
      "ujung kiri",
      "tengah",
      "ujung kanan"
    ],
    "correctAnswer": "tengah",
    "explanationId": "Posisi yang tersedia — tengah. Kata kuncinya 「真ん中」.",
    "distractorNote": "Perhatikan konteksnya: はい、真ん中が空いています。",
    "stimulusId": "choukai-scene-15"
  },
  {
    "id": "jft-plus-choukai-47",
    "section": "choukai",
    "situation": "Menitipkan hewan",
    "audioScriptJa": "猫のご飯は朝だけでいいよ。水は毎晩替えてね。えさは冷蔵庫の上にあるよ。",
    "promptId": "Waktu mengganti air?",
    "options": [
      "setiap malam",
      "setiap siang",
      "dua hari sekali"
    ],
    "correctAnswer": "setiap malam",
    "explanationId": "Waktu mengganti air — setiap malam. Kata kuncinya 「毎晩」.",
    "distractorNote": "Perhatikan konteksnya: 水は毎晩替えてね。",
    "stimulusId": "choukai-scene-16"
  },
  {
    "id": "jft-plus-choukai-50",
    "section": "choukai",
    "situation": "Di klinik",
    "audioScriptJa": "昨日の夜からのどが痛いんです。熱はありますか。いいえ、でも、せきが出ます。",
    "promptId": "Keluhan pertama?",
    "options": [
      "sakit kepala",
      "sakit perut",
      "sakit tenggorokan"
    ],
    "correctAnswer": "sakit tenggorokan",
    "explanationId": "Keluhan pertama — sakit tenggorokan. Kata kuncinya 「のどが痛い」.",
    "distractorNote": "Perhatikan konteksnya: 昨日の夜からのどが痛いんです。",
    "stimulusId": "choukai-scene-17"
  },
  {
    "id": "jft-plus-choukai-53",
    "section": "choukai",
    "situation": "Di pasar",
    "audioScriptJa": "いちご、一パックください。今日は二パックで五百円ですよ。じゃあ、それで。",
    "promptId": "Jumlah akhir kemasan?",
    "options": [
      "dua",
      "satu",
      "lima"
    ],
    "correctAnswer": "dua",
    "explanationId": "Jumlah akhir kemasan — dua. Kata kuncinya 「二パック」.",
    "distractorNote": "Perhatikan konteksnya: 今日は二パックで五百円ですよ。",
    "stimulusId": "choukai-scene-18"
  },
  {
    "id": "jft-plus-choukai-56",
    "section": "choukai",
    "situation": "Menyewakan kamar",
    "audioScriptJa": "部屋は二階です。エアコンはありますが、洗濯機は自分で買ってください。",
    "promptId": "Fasilitas yang tersedia?",
    "options": [
      "mesin cuci",
      "televisi",
      "AC"
    ],
    "correctAnswer": "AC",
    "explanationId": "Fasilitas yang tersedia — AC. Kata kuncinya 「エアコン」.",
    "distractorNote": "Perhatikan konteksnya: エアコンはありますが、洗濯機は自分で買ってください。",
    "stimulusId": "choukai-scene-19"
  },
  {
    "id": "jft-plus-choukai-59",
    "section": "choukai",
    "situation": "Perjalanan kantor",
    "audioScriptJa": "明日は新幹線で大阪に行きます。切符はもう会社が買いました。",
    "promptId": "Kota tujuan?",
    "options": [
      "Tokyo",
      "Kobe",
      "Osaka"
    ],
    "correctAnswer": "Osaka",
    "explanationId": "Kota tujuan — Osaka. Kata kuncinya 「大阪」.",
    "distractorNote": "Perhatikan konteksnya: 明日は新幹線で大阪に行きます。",
    "stimulusId": "choukai-scene-20"
  },
  {
    "id": "jft-plus-choukai-62",
    "section": "choukai",
    "situation": "Layanan taksi",
    "audioScriptJa": "病院までお願いします。急いでいるので、高速道路を使ってください。",
    "promptId": "Keadaan penumpang?",
    "options": [
      "terburu-buru",
      "tersesat",
      "ingin berhemat"
    ],
    "correctAnswer": "terburu-buru",
    "explanationId": "Keadaan penumpang — terburu-buru. Kata kuncinya 「急いでいる」.",
    "distractorNote": "Perhatikan konteksnya: 急いでいるので、高速道路を使ってください。",
    "stimulusId": "choukai-scene-21"
  },
  {
    "id": "jft-plus-choukai-65",
    "section": "choukai",
    "situation": "Telepon tetangga",
    "audioScriptJa": "さっきベランダからタオルが落ちてきましたよ。管理人さんに渡しました。",
    "promptId": "Barang yang jatuh?",
    "options": [
      "selimut",
      "handuk",
      "baju"
    ],
    "correctAnswer": "handuk",
    "explanationId": "Barang yang jatuh — handuk. Kata kuncinya 「タオル」.",
    "distractorNote": "Perhatikan konteksnya: さっきベランダからタオルが落ちてきましたよ。",
    "stimulusId": "choukai-scene-22"
  },
  {
    "id": "jft-plus-choukai-68",
    "section": "choukai",
    "situation": "Membeli hadiah",
    "audioScriptJa": "弟の誕生日に腕時計を贈りたいです。予算は一万円までです。",
    "promptId": "Hadiah yang dicari?",
    "options": [
      "dompet",
      "jam tangan",
      "jam dinding"
    ],
    "correctAnswer": "jam tangan",
    "explanationId": "Hadiah yang dicari — jam tangan. Kata kuncinya 「腕時計」.",
    "distractorNote": "Perhatikan konteksnya: 弟の誕生日に腕時計を贈りたいです。",
    "stimulusId": "choukai-scene-23"
  },
  {
    "id": "jft-plus-choukai-71",
    "section": "choukai",
    "situation": "Di tempat fotokopi",
    "audioScriptJa": "この紙を両面で、白黒でお願いします。十部あれば十分です。",
    "promptId": "Mode warna?",
    "options": [
      "hitam putih",
      "merah saja",
      "warna penuh"
    ],
    "correctAnswer": "hitam putih",
    "explanationId": "Mode warna — hitam putih. Kata kuncinya 「白黒」.",
    "distractorNote": "Perhatikan konteksnya: この紙を両面で、白黒でお願いします。",
    "stimulusId": "choukai-scene-24"
  },
  {
    "id": "jft-plus-choukai-74",
    "section": "choukai",
    "situation": "Wawancara",
    "audioScriptJa": "面接は来週の火曜日です。履歴書を持って、十分前に来てください。",
    "promptId": "Dokumen yang dibawa?",
    "options": [
      "ijazah",
      "paspor",
      "CV"
    ],
    "correctAnswer": "CV",
    "explanationId": "Dokumen yang dibawa — CV. Kata kuncinya 「履歴書」.",
    "distractorNote": "Perhatikan konteksnya: 履歴書を持って、十分前に来てください。",
    "stimulusId": "choukai-scene-25"
  },
  {
    "id": "jft-plus-choukai-77",
    "section": "choukai",
    "situation": "Pemesanan hotel",
    "audioScriptJa": "一泊ですね。はい、禁煙の部屋で。朝食もお願いします。",
    "promptId": "Pilihan kamar?",
    "options": [
      "tanpa jendela",
      "boleh merokok",
      "bebas rokok"
    ],
    "correctAnswer": "bebas rokok",
    "explanationId": "Pilihan kamar — bebas rokok. Kata kuncinya 「禁煙」.",
    "distractorNote": "Perhatikan konteksnya: はい、禁煙の部屋で。",
    "stimulusId": "choukai-scene-26"
  },
  {
    "id": "jft-plus-choukai-80",
    "section": "choukai",
    "situation": "Acara memasak",
    "audioScriptJa": "先に玉ねぎを切ります。薄く切ってくださいね。それからバターで炒めます。",
    "promptId": "Bentuk irisan?",
    "options": [
      "tipis",
      "dadu besar",
      "tebal"
    ],
    "correctAnswer": "tipis",
    "explanationId": "Bentuk irisan — tipis. Kata kuncinya 「薄く」.",
    "distractorNote": "Perhatikan konteksnya: 薄く切ってくださいね。",
    "stimulusId": "choukai-scene-27"
  },
  {
    "id": "jft-plus-choukai-83",
    "section": "choukai",
    "situation": "Pengumuman pesawat",
    "audioScriptJa": "あと十五分で着陸します。テーブルを戻して、シートベルトを締めてください。",
    "promptId": "Yang harus dikembalikan ke posisi semula?",
    "options": [
      "meja",
      "tas",
      "sepatu"
    ],
    "correctAnswer": "meja",
    "explanationId": "Yang harus dikembalikan ke posisi semula — meja. Kata kuncinya 「テーブル」.",
    "distractorNote": "Perhatikan konteksnya: テーブルを戻して、シートベルトを締めてください。",
    "stimulusId": "choukai-scene-28"
  },
  {
    "id": "jft-plus-choukai-86",
    "section": "choukai",
    "situation": "Tempat olahraga",
    "audioScriptJa": "卓球をしたいんですが。ラケットは無料です。ボールは受付で買ってください。",
    "promptId": "Biaya raket?",
    "options": [
      "gratis",
      "100 yen",
      "500 yen"
    ],
    "correctAnswer": "gratis",
    "explanationId": "Biaya raket — gratis. Kata kuncinya 「無料」.",
    "distractorNote": "Perhatikan konteksnya: ラケットは無料です。",
    "stimulusId": "choukai-scene-29"
  },
  {
    "id": "jft-plus-choukai-89",
    "section": "choukai",
    "situation": "Mencuci pakaian",
    "audioScriptJa": "白いシャツは別に洗ってね。お湯は使わないで。乾いたらハンガーにかけてね。",
    "promptId": "Yang dilarang untuk mencuci?",
    "options": [
      "air dingin",
      "deterjen",
      "air panas"
    ],
    "correctAnswer": "air panas",
    "explanationId": "Yang dilarang untuk mencuci — air panas. Kata kuncinya 「お湯」.",
    "distractorNote": "Perhatikan konteksnya: お湯は使わないで。",
    "stimulusId": "choukai-scene-30"
  },
  {
    "id": "jft-plus-choukai-92",
    "section": "choukai",
    "situation": "Pilihan wisata",
    "audioScriptJa": "お寺を見に行かない？今日は足が痛いから、近くの美術館にしようよ。",
    "promptId": "Alasan mengubah rencana?",
    "options": [
      "kaki sakit",
      "terlambat",
      "hujan"
    ],
    "correctAnswer": "kaki sakit",
    "explanationId": "Alasan mengubah rencana — kaki sakit. Kata kuncinya 「足が痛い」.",
    "distractorNote": "Perhatikan konteksnya: 今日は足が痛いから、近くの美術館にしようよ。",
    "stimulusId": "choukai-scene-31"
  },
  {
    "id": "jft-plus-choukai-95",
    "section": "choukai",
    "situation": "Pengumuman pabrik",
    "audioScriptJa": "機械の点検が終わりました。午後一時から仕事を始めます。それまで休憩室で待ってください。",
    "promptId": "Mulai bekerja?",
    "options": [
      "13.00",
      "15.00",
      "01.00"
    ],
    "correctAnswer": "13.00",
    "explanationId": "Mulai bekerja — 13.00. Kata kuncinya 「午後一時」.",
    "distractorNote": "Perhatikan konteksnya: 午後一時から仕事を始めます。",
    "stimulusId": "choukai-scene-32"
  },
  {
    "id": "jft-plus-choukai-98",
    "section": "choukai",
    "situation": "Di toko sepatu",
    "audioScriptJa": "この靴は小さいです。二十五センチのはありますか。はい、黒だけあります。",
    "promptId": "Ukuran yang dicari?",
    "options": [
      "26 cm",
      "25 cm",
      "24 cm"
    ],
    "correctAnswer": "25 cm",
    "explanationId": "Ukuran yang dicari — 25 cm. Kata kuncinya 「二十五センチ」.",
    "distractorNote": "Perhatikan konteksnya: 二十五センチのはありますか。",
    "stimulusId": "choukai-scene-33"
  },
  {
    "id": "jft-plus-choukai-101",
    "section": "choukai",
    "situation": "Pesan panitia",
    "audioScriptJa": "運動会は雨で中止です。お弁当のお金は月曜日に返します。",
    "promptId": "Alasan pembatalan?",
    "options": [
      "panas",
      "hujan",
      "angin"
    ],
    "correctAnswer": "hujan",
    "explanationId": "Alasan pembatalan — hujan. Kata kuncinya 「雨」.",
    "distractorNote": "Perhatikan konteksnya: 運動会は雨で中止です。",
    "stimulusId": "choukai-scene-34"
  },
  {
    "id": "jft-plus-choukai-104",
    "section": "choukai",
    "situation": "Percakapan makan siang",
    "audioScriptJa": "そばはどう？ごめん、アレルギーがあるんだ。じゃ、うどんにしよう。",
    "promptId": "Alasan penolakan?",
    "options": [
      "harga",
      "waktu",
      "alergi"
    ],
    "correctAnswer": "alergi",
    "explanationId": "Alasan penolakan — alergi. Kata kuncinya 「アレルギー」.",
    "distractorNote": "Perhatikan konteksnya: ごめん、アレルギーがあるんだ。",
    "stimulusId": "choukai-scene-35"
  },
  {
    "id": "jft-plus-choukai-107",
    "section": "choukai",
    "situation": "Kegiatan warga",
    "audioScriptJa": "今度の日曜の朝、川の掃除をします。長靴を履いてきてください。",
    "promptId": "Kegiatan utama?",
    "options": [
      "memancing",
      "membersihkan sungai",
      "menanam pohon"
    ],
    "correctAnswer": "membersihkan sungai",
    "explanationId": "Kegiatan utama — membersihkan sungai. Kata kuncinya 「川の掃除」.",
    "distractorNote": "Perhatikan konteksnya: 今度の日曜の朝、川の掃除をします。",
    "stimulusId": "choukai-scene-36"
  },
  {
    "id": "jft-plus-choukai-110",
    "section": "choukai",
    "situation": "Di kantor pos",
    "audioScriptJa": "台湾まで航空便で送りたいです。中は何ですか。服です。",
    "promptId": "Cara pengiriman?",
    "options": [
      "laut",
      "darat",
      "udara"
    ],
    "correctAnswer": "udara",
    "explanationId": "Cara pengiriman — udara. Kata kuncinya 「航空便」.",
    "distractorNote": "Perhatikan konteksnya: 台湾まで航空便で送りたいです。",
    "stimulusId": "choukai-scene-37"
  },
  {
    "id": "jft-plus-choukai-113",
    "section": "choukai",
    "situation": "Siaran radio",
    "audioScriptJa": "明日の朝は霧が出ます。昼からは晴れて、最高気温は二十八度になるでしょう。",
    "promptId": "Cuaca mulai siang?",
    "options": [
      "cerah",
      "berkabut",
      "bersalju"
    ],
    "correctAnswer": "cerah",
    "explanationId": "Cuaca mulai siang — cerah. Kata kuncinya 「晴れ」.",
    "distractorNote": "Perhatikan konteksnya: 昼からは晴れて、最高気温は二十八度になるでしょう。",
    "stimulusId": "choukai-scene-38"
  },
  {
    "id": "jft-plus-choukai-116",
    "section": "choukai",
    "situation": "Di toko elektronik",
    "audioScriptJa": "このカメラは軽いですね。ええ、旅行に便利ですよ。今ならケースも付きます。",
    "promptId": "Penggunaan yang disarankan?",
    "options": [
      "bepergian",
      "rapat",
      "menyelam"
    ],
    "correctAnswer": "bepergian",
    "explanationId": "Penggunaan yang disarankan — bepergian. Kata kuncinya 「旅行」.",
    "distractorNote": "Perhatikan konteksnya: ええ、旅行に便利ですよ。",
    "stimulusId": "choukai-scene-39"
  },
  {
    "id": "jft-plus-choukai-119",
    "section": "choukai",
    "situation": "Pelajaran olahraga",
    "audioScriptJa": "今日は走りません。まず二人組になって、ボールを一つずつ取ってください。",
    "promptId": "Jumlah anggota kelompok?",
    "options": [
      "tiga",
      "dua",
      "empat"
    ],
    "correctAnswer": "dua",
    "explanationId": "Jumlah anggota kelompok — dua. Kata kuncinya 「二人組」.",
    "distractorNote": "Perhatikan konteksnya: まず二人組になって、ボールを一つずつ取ってください。",
    "stimulusId": "choukai-scene-40"
  },
  {
    "id": "jft-plus-choukai-122",
    "section": "choukai",
    "situation": "Di bengkel",
    "audioScriptJa": "車は明日の昼にできます。それまでこの白い車を使ってください。ガソリンは入れて返してくださいね。",
    "promptId": "Kendaraan pengganti?",
    "options": [
      "mobil putih",
      "mobil hitam",
      "motor putih"
    ],
    "correctAnswer": "mobil putih",
    "explanationId": "Kendaraan pengganti — mobil putih. Kata kuncinya 「この白い車」.",
    "distractorNote": "Perhatikan konteksnya: それまでこの白い車を使ってください。",
    "stimulusId": "choukai-scene-41"
  },
  {
    "id": "jft-plus-choukai-125",
    "section": "choukai",
    "situation": "Pesan rumah",
    "audioScriptJa": "宅配便が来たら、冷凍庫に入れてね。中はアイスクリームだから。",
    "promptId": "Tempat penyimpanan?",
    "options": [
      "rak",
      "meja",
      "freezer"
    ],
    "correctAnswer": "freezer",
    "explanationId": "Tempat penyimpanan — freezer. Kata kuncinya 「冷凍庫」.",
    "distractorNote": "Perhatikan konteksnya: 宅配便が来たら、冷凍庫に入れてね。",
    "stimulusId": "choukai-scene-42"
  },
  {
    "id": "jft-plus-choukai-128",
    "section": "choukai",
    "situation": "Di museum",
    "audioScriptJa": "写真は撮ってもいいですが、フラッシュは使わないでください。ビデオは禁止です。",
    "promptId": "Fitur kamera yang dilarang?",
    "options": [
      "zoom",
      "lampu kilat",
      "timer"
    ],
    "correctAnswer": "lampu kilat",
    "explanationId": "Fitur kamera yang dilarang — lampu kilat. Kata kuncinya 「フラッシュ」.",
    "distractorNote": "Perhatikan konteksnya: 写真は撮ってもいいですが、フラッシュは使わないでください。",
    "stimulusId": "choukai-scene-43"
  },
  {
    "id": "jft-plus-choukai-131",
    "section": "choukai",
    "situation": "Saran kesehatan sehari-hari",
    "audioScriptJa": "最近、肩がこるんです。毎日パソコンを使いますか。はい、八時間ぐらい。",
    "promptId": "Alat yang dibahas?",
    "options": [
      "ponsel",
      "mesin jahit",
      "komputer"
    ],
    "correctAnswer": "komputer",
    "explanationId": "Alat yang dibahas — komputer. Kata kuncinya 「パソコン」.",
    "distractorNote": "Perhatikan konteksnya: 毎日パソコンを使いますか。",
    "stimulusId": "choukai-scene-44"
  },
  {
    "id": "jft-plus-choukai-134",
    "section": "choukai",
    "situation": "Menjemput anak",
    "audioScriptJa": "今日は残業だから、保育園に迎えに行ってくれる？うん、おばあちゃんも一緒に行くよ。",
    "promptId": "Lokasi penjemputan?",
    "options": [
      "stasiun",
      "sekolah dasar",
      "tempat penitipan anak"
    ],
    "correctAnswer": "tempat penitipan anak",
    "explanationId": "Lokasi penjemputan — tempat penitipan anak. Kata kuncinya 「保育園」.",
    "distractorNote": "Perhatikan konteksnya: 今日は残業だから、保育園に迎えに行ってくれる？",
    "stimulusId": "choukai-scene-45"
  },
  {
    "id": "jft-plus-choukai-137",
    "section": "choukai",
    "situation": "Membeli bunga",
    "audioScriptJa": "卒業式に渡す花をお願いします。何色がいいですか。ピンクで。カードも付けてください。",
    "promptId": "Warna pilihan?",
    "options": [
      "merah",
      "merah muda",
      "ungu"
    ],
    "correctAnswer": "merah muda",
    "explanationId": "Warna pilihan — merah muda. Kata kuncinya 「ピンク」.",
    "distractorNote": "Perhatikan konteksnya: ピンクで。",
    "stimulusId": "choukai-scene-46"
  },
  {
    "id": "jft-plus-choukai-140",
    "section": "choukai",
    "situation": "Pindah kantor",
    "audioScriptJa": "来月から事務所は駅の北側になります。電話番号は変わりますが、メールアドレスは同じです。",
    "promptId": "Kontak yang berubah?",
    "options": [
      "nomor telepon",
      "alamat surel",
      "nama akun"
    ],
    "correctAnswer": "nomor telepon",
    "explanationId": "Kontak yang berubah — nomor telepon. Kata kuncinya 「電話番号」.",
    "distractorNote": "Perhatikan konteksnya: 電話番号は変わりますが、メールアドレスは同じです。",
    "stimulusId": "choukai-scene-47"
  },
  {
    "id": "jft-plus-choukai-143",
    "section": "choukai",
    "situation": "Kegiatan akhir tahun",
    "audioScriptJa": "大掃除は金曜の午後です。私が窓を拭きますから、皆さんは床をお願いします。",
    "promptId": "Tugas pembicara?",
    "options": [
      "jendela",
      "meja",
      "lantai"
    ],
    "correctAnswer": "jendela",
    "explanationId": "Tugas pembicara — jendela. Kata kuncinya 「窓」.",
    "distractorNote": "Perhatikan konteksnya: 私が窓を拭きますから、皆さんは床をお願いします。",
    "stimulusId": "choukai-scene-48"
  },
  {
    "id": "jft-plus-choukai-146",
    "section": "choukai",
    "situation": "Layanan antar",
    "audioScriptJa": "ピザを頼んだんですが、住所を間違えました。正しくは桜町の三番地です。",
    "promptId": "Data yang salah?",
    "options": [
      "nomor telepon",
      "nama",
      "alamat"
    ],
    "correctAnswer": "alamat",
    "explanationId": "Data yang salah — alamat. Kata kuncinya 「住所」.",
    "distractorNote": "Perhatikan konteksnya: ピザを頼んだんですが、住所を間違えました。",
    "stimulusId": "choukai-scene-49"
  },
  {
    "id": "jft-plus-choukai-149",
    "section": "choukai",
    "situation": "Jadwal belajar",
    "audioScriptJa": "漢字が苦手なんだ。毎朝五つずつ、ノートに書いてみたら？",
    "promptId": "Jumlah yang disarankan tiap pagi?",
    "options": [
      "lima",
      "dua",
      "sepuluh"
    ],
    "correctAnswer": "lima",
    "explanationId": "Jumlah yang disarankan tiap pagi — lima. Kata kuncinya 「五つ」.",
    "distractorNote": "Perhatikan konteksnya: 毎朝五つずつ、ノートに書いてみたら？",
    "stimulusId": "choukai-scene-50"
  },
  {
    "id": "jft-plus-choukai-152",
    "section": "choukai",
    "situation": "Kebun sekolah",
    "audioScriptJa": "トマトが赤くなりました。大きいものだけ取って、かごに入れましょう。",
    "promptId": "Yang harus dipetik?",
    "options": [
      "semuanya",
      "hanya yang kecil",
      "hanya yang besar"
    ],
    "correctAnswer": "hanya yang besar",
    "explanationId": "Yang harus dipetik — hanya yang besar. Kata kuncinya 「大きいもの」.",
    "distractorNote": "Perhatikan konteksnya: 大きいものだけ取って、かごに入れましょう。",
    "stimulusId": "choukai-scene-51"
  },
  {
    "id": "jft-plus-choukai-155",
    "section": "choukai",
    "situation": "Pengumuman lift",
    "audioScriptJa": "右側のエレベーターは修理中です。左側をご利用ください。",
    "promptId": "Penyebab gangguan?",
    "options": [
      "kotor",
      "sedang diperbaiki",
      "penuh"
    ],
    "correctAnswer": "sedang diperbaiki",
    "explanationId": "Penyebab gangguan — sedang diperbaiki. Kata kuncinya 「修理中」.",
    "distractorNote": "Perhatikan konteksnya: 右側のエレベーターは修理中です。",
    "stimulusId": "choukai-scene-52"
  },
  {
    "id": "jft-plus-choukai-158",
    "section": "choukai",
    "situation": "Menyewa sepeda",
    "audioScriptJa": "身分証明書を見せてください。料金は一時間二百円です。夕方五時までに返してください。",
    "promptId": "Tarif sejam?",
    "options": [
      "200 yen",
      "2.000 yen",
      "500 yen"
    ],
    "correctAnswer": "200 yen",
    "explanationId": "Tarif sejam — 200 yen. Kata kuncinya 「二百円」.",
    "distractorNote": "Perhatikan konteksnya: 料金は一時間二百円です。",
    "stimulusId": "choukai-scene-53"
  },
  {
    "id": "jft-plus-choukai-161",
    "section": "choukai",
    "situation": "Kegiatan klub",
    "audioScriptJa": "ダンスの練習に来ませんか。初心者も大丈夫です。動きやすい服で来てください。",
    "promptId": "Siapa yang juga boleh ikut?",
    "options": [
      "hanya juara",
      "hanya pelatih",
      "pemula"
    ],
    "correctAnswer": "pemula",
    "explanationId": "Siapa yang juga boleh ikut — pemula. Kata kuncinya 「初心者」.",
    "distractorNote": "Perhatikan konteksnya: 初心者も大丈夫です。",
    "stimulusId": "choukai-scene-54"
  },
  {
    "id": "jft-plus-choukai-164",
    "section": "choukai",
    "situation": "Titipan kantor",
    "audioScriptJa": "部長が戻ったら、青木さんから電話があったと伝えてください。電話をかけ直す必要はありません。",
    "promptId": "Nama penelepon?",
    "options": [
      "Aoki",
      "Arai",
      "Abe"
    ],
    "correctAnswer": "Aoki",
    "explanationId": "Nama penelepon — Aoki. Kata kuncinya 「青木さん」.",
    "distractorNote": "Perhatikan konteksnya: 部長が戻ったら、青木さんから電話があったと伝えてください。",
    "stimulusId": "choukai-scene-55"
  },
  {
    "id": "jft-plus-choukai-167",
    "section": "choukai",
    "situation": "Rencana liburan",
    "audioScriptJa": "去年は北海道へ行きました。今年は沖縄で泳ぎたいです。",
    "promptId": "Tujuan tahun ini?",
    "options": [
      "Osaka",
      "Okinawa",
      "Hokkaido"
    ],
    "correctAnswer": "Okinawa",
    "explanationId": "Tujuan tahun ini — Okinawa. Kata kuncinya 「沖縄」.",
    "distractorNote": "Perhatikan konteksnya: 今年は沖縄で泳ぎたいです。",
    "stimulusId": "choukai-scene-56"
  },
  {
    "id": "jft-plus-choukai-170",
    "section": "choukai",
    "situation": "Toko roti",
    "audioScriptJa": "食パンは売り切れました。次は十一時に焼けます。予約もできますよ。",
    "promptId": "Jam roti berikutnya siap?",
    "options": [
      "11.00",
      "12.00",
      "10.00"
    ],
    "correctAnswer": "11.00",
    "explanationId": "Jam roti berikutnya siap — 11.00. Kata kuncinya 「十一時」.",
    "distractorNote": "Perhatikan konteksnya: 次は十一時に焼けます。",
    "stimulusId": "choukai-scene-57"
  },
  {
    "id": "jft-plus-choukai-173",
    "section": "choukai",
    "situation": "Pesan teman",
    "audioScriptJa": "ごめん、電車を間違えた。待ち合わせに十分遅れそう。先に店に入ってね。",
    "promptId": "Perkiraan terlambat?",
    "options": [
      "10 menit",
      "20 menit",
      "1 jam"
    ],
    "correctAnswer": "10 menit",
    "explanationId": "Perkiraan terlambat — 10 menit. Kata kuncinya 「十分」.",
    "distractorNote": "Perhatikan konteksnya: 待ち合わせに十分遅れそう。",
    "stimulusId": "choukai-scene-58"
  },
  {
    "id": "jft-plus-choukai-176",
    "section": "choukai",
    "situation": "Bertanya di hotel",
    "audioScriptJa": "大浴場はどこですか。最上階です。タオルは部屋からお持ちください。",
    "promptId": "Lokasi fasilitas?",
    "options": [
      "lantai teratas",
      "basemen",
      "lobi"
    ],
    "correctAnswer": "lantai teratas",
    "explanationId": "Lokasi fasilitas — lantai teratas. Kata kuncinya 「最上階」.",
    "distractorNote": "Perhatikan konteksnya: 最上階です。",
    "stimulusId": "choukai-scene-59"
  },
  {
    "id": "jft-plus-choukai-179",
    "section": "choukai",
    "situation": "Pengumuman terminal",
    "audioScriptJa": "空港行きのバスは七番乗り場から出ます。大きな荷物は運転手にお渡しください。",
    "promptId": "Nomor peron bus?",
    "options": [
      "17",
      "1",
      "7"
    ],
    "correctAnswer": "7",
    "explanationId": "Nomor peron bus — 7. Kata kuncinya 「七番乗り場」.",
    "distractorNote": "Perhatikan konteksnya: 空港行きのバスは七番乗り場から出ます。",
    "stimulusId": "choukai-scene-60"
  },
  {
    "id": "jft-plus-choukai-182",
    "section": "choukai",
    "situation": "Pemesanan kue",
    "audioScriptJa": "ケーキにミナと書いてください。ろうそくは六本で、土曜日の朝に取りに来ます。",
    "promptId": "Jumlah lilin?",
    "options": [
      "enam",
      "delapan",
      "empat"
    ],
    "correctAnswer": "enam",
    "explanationId": "Jumlah lilin — enam. Kata kuncinya 「六本」.",
    "distractorNote": "Perhatikan konteksnya: ろうそくは六本で、土曜日の朝に取りに来ます。",
    "stimulusId": "choukai-scene-61"
  },
  {
    "id": "jft-plus-choukai-185",
    "section": "choukai",
    "situation": "Laporan pekerjaan",
    "audioScriptJa": "箱詰めは終わりました。でも、テープが足りません。倉庫から取ってきます。",
    "promptId": "Bahan yang kurang?",
    "options": [
      "kardus",
      "selotip",
      "kertas"
    ],
    "correctAnswer": "selotip",
    "explanationId": "Bahan yang kurang — selotip. Kata kuncinya 「テープ」.",
    "distractorNote": "Perhatikan konteksnya: でも、テープが足りません。",
    "stimulusId": "choukai-scene-62"
  },
  {
    "id": "jft-plus-choukai-188",
    "section": "choukai",
    "situation": "Pindah jadwal kursus",
    "audioScriptJa": "月曜のクラスから木曜のクラスに移りたいです。仕事の時間が変わったんです。",
    "promptId": "Hari kelas yang diinginkan?",
    "options": [
      "Senin",
      "Kamis",
      "Jumat"
    ],
    "correctAnswer": "Kamis",
    "explanationId": "Hari kelas yang diinginkan — Kamis. Kata kuncinya 「木曜」.",
    "distractorNote": "Perhatikan konteksnya: 月曜のクラスから木曜のクラスに移りたいです。",
    "stimulusId": "choukai-scene-63"
  },
  {
    "id": "jft-plus-choukai-191",
    "section": "choukai",
    "situation": "Pengumuman kapal",
    "audioScriptJa": "強い風のため、午前中の船は出ません。午後の予定は正午にお知らせします。",
    "promptId": "Keberangkatan yang dibatalkan?",
    "options": [
      "semua jadwal",
      "pagi",
      "sore"
    ],
    "correctAnswer": "pagi",
    "explanationId": "Keberangkatan yang dibatalkan — pagi. Kata kuncinya 「午前中」.",
    "distractorNote": "Perhatikan konteksnya: 強い風のため、午前中の船は出ません。",
    "stimulusId": "choukai-scene-64"
  },
  {
    "id": "jft-plus-choukai-194",
    "section": "choukai",
    "situation": "Percakapan keluarga",
    "audioScriptJa": "兄は今、福岡で看護師をしています。来月こちらに遊びに来ます。",
    "promptId": "Kota tempat bekerja?",
    "options": [
      "Fukuoka",
      "Fukui",
      "Fukushima"
    ],
    "correctAnswer": "Fukuoka",
    "explanationId": "Kota tempat bekerja — Fukuoka. Kata kuncinya 「福岡」.",
    "distractorNote": "Perhatikan konteksnya: 兄は今、福岡で看護師をしています。",
    "stimulusId": "choukai-scene-65"
  },
  {
    "id": "jft-plus-choukai-197",
    "section": "choukai",
    "situation": "Instruksi ujian",
    "audioScriptJa": "鉛筆を使ってください。名前は紙の右上です。終わったら手を上げてください。",
    "promptId": "Letak nama?",
    "options": [
      "kiri atas",
      "kanan atas",
      "kanan bawah"
    ],
    "correctAnswer": "kanan atas",
    "explanationId": "Letak nama — kanan atas. Kata kuncinya 「右上」.",
    "distractorNote": "Perhatikan konteksnya: 名前は紙の右上です。",
    "stimulusId": "choukai-scene-66"
  },
  {
    "id": "jft-plus-choukai-200",
    "section": "choukai",
    "situation": "Menjenguk teman",
    "audioScriptJa": "駅前の花屋で会おう。自転車で行くね。雨が降ったらバスで行くよ。",
    "promptId": "Transportasi utama?",
    "options": [
      "bus",
      "sepeda",
      "kereta"
    ],
    "correctAnswer": "sepeda",
    "explanationId": "Transportasi utama — sepeda. Kata kuncinya 「自転車」.",
    "distractorNote": "Perhatikan konteksnya: 自転車で行くね。",
    "stimulusId": "choukai-scene-67"
  },
  {
    "id": "jft-plus-choukai-203",
    "section": "choukai",
    "situation": "Menonton pertandingan",
    "audioScriptJa": "試合は引き分けだったよ。最後に弟が点を入れたんだ。父は仕事で来られなかったよ。",
    "promptId": "Pencetak angka terakhir?",
    "options": [
      "adik laki-laki",
      "ayah",
      "kakak laki-laki"
    ],
    "correctAnswer": "adik laki-laki",
    "explanationId": "Pencetak angka terakhir — adik laki-laki. Kata kuncinya 「弟」.",
    "distractorNote": "Perhatikan konteksnya: 最後に弟が点を入れたんだ。",
    "stimulusId": "choukai-scene-68"
  },
  {
    "id": "jft-plus-choukai-206",
    "section": "choukai",
    "situation": "Mendaftar kelas",
    "audioScriptJa": "陶芸の教室は月に二回です。初めての方はエプロンだけ持ってきてください。",
    "promptId": "Frekuensi?",
    "options": [
      "dua kali seminggu",
      "setiap bulan sekali",
      "dua kali sebulan"
    ],
    "correctAnswer": "dua kali sebulan",
    "explanationId": "Frekuensi — dua kali sebulan. Kata kuncinya 「月に二回」.",
    "distractorNote": "Perhatikan konteksnya: 陶芸の教室は月に二回です。",
    "stimulusId": "choukai-scene-69"
  },
  {
    "id": "jft-plus-choukai-209",
    "section": "choukai",
    "situation": "Pesan dari pemilik rumah",
    "audioScriptJa": "水道の工事はあさってです。午前九時から十一時まで水が出ません。",
    "promptId": "Hari pekerjaan?",
    "options": [
      "hari ini",
      "lusa",
      "besok"
    ],
    "correctAnswer": "lusa",
    "explanationId": "Hari pekerjaan — lusa. Kata kuncinya 「あさって」.",
    "distractorNote": "Perhatikan konteksnya: 水道の工事はあさってです。",
    "stimulusId": "choukai-scene-70"
  },
  {
    "id": "jft-plus-choukai-212",
    "section": "choukai",
    "situation": "Pengembalian barang",
    "audioScriptJa": "サイズが合わないので、返品したいです。レシートはありますか。はい、でも箱は捨てました。",
    "promptId": "Bukti yang dimiliki?",
    "options": [
      "nota kirim",
      "kartu garansi",
      "struk"
    ],
    "correctAnswer": "struk",
    "explanationId": "Bukti yang dimiliki — struk. Kata kuncinya 「レシート」.",
    "distractorNote": "Perhatikan konteksnya: レシートはありますか。",
    "stimulusId": "choukai-scene-71"
  },
  {
    "id": "jft-plus-choukai-3",
    "section": "choukai",
    "situation": "Kurir",
    "audioScriptJa": "お届け物です。玄関の前に置きましょうか。いいえ、裏口にお願いします。犬がいるので。",
    "promptId": "Alasan permintaan?",
    "options": [
      "ada anjing",
      "pintu rusak",
      "hujan"
    ],
    "correctAnswer": "ada anjing",
    "explanationId": "Alasan permintaan — ada anjing. Kata kuncinya 「犬がいる」.",
    "distractorNote": "Perhatikan konteksnya: 犬がいるので。",
    "stimulusId": "choukai-scene-1"
  },
  {
    "id": "jft-plus-choukai-6",
    "section": "choukai",
    "situation": "Urusan bank",
    "audioScriptJa": "口座を作りたいんですが。では、在留カードを見せてください。印鑑はいりません。",
    "promptId": "Ketentuan stempel?",
    "options": [
      "perlu dua buah",
      "tidak diperlukan",
      "wajib dibawa besok"
    ],
    "correctAnswer": "tidak diperlukan",
    "explanationId": "Ketentuan stempel — tidak diperlukan. Kata kuncinya 「いりません」.",
    "distractorNote": "Perhatikan konteksnya: 印鑑はいりません。",
    "stimulusId": "choukai-scene-2"
  },
  {
    "id": "jft-plus-choukai-9",
    "section": "choukai",
    "situation": "Telepon sekolah",
    "audioScriptJa": "給食がないので、明日はお弁当を持たせてください。飲み物は学校で用意します。",
    "promptId": "Penyedia minuman?",
    "options": [
      "murid",
      "orang tua",
      "sekolah"
    ],
    "correctAnswer": "sekolah",
    "explanationId": "Penyedia minuman — sekolah. Kata kuncinya 「学校で用意します」.",
    "distractorNote": "Perhatikan konteksnya: 飲み物は学校で用意します。",
    "stimulusId": "choukai-scene-3"
  },
  {
    "id": "jft-plus-choukai-12",
    "section": "choukai",
    "situation": "Kedai kopi",
    "audioScriptJa": "アイスコーヒーをお願いします。店内ですか。いいえ、持ち帰りで。ストローもください。",
    "promptId": "Barang tambahan?",
    "options": [
      "sedotan",
      "tutup gelas",
      "sendok"
    ],
    "correctAnswer": "sedotan",
    "explanationId": "Barang tambahan — sedotan. Kata kuncinya 「ストロー」.",
    "distractorNote": "Perhatikan konteksnya: ストローもください。",
    "stimulusId": "choukai-scene-4"
  },
  {
    "id": "jft-plus-choukai-15",
    "section": "choukai",
    "situation": "Layanan sepeda",
    "audioScriptJa": "タイヤを交換しますね。三十分ほどかかります。料金は千五百円です。",
    "promptId": "Biaya perbaikan?",
    "options": [
      "5.100 yen",
      "1.500 yen",
      "1.050 yen"
    ],
    "correctAnswer": "1.500 yen",
    "explanationId": "Biaya perbaikan — 1.500 yen. Kata kuncinya 「千五百円」.",
    "distractorNote": "Perhatikan konteksnya: 料金は千五百円です。",
    "stimulusId": "choukai-scene-5"
  },
  {
    "id": "jft-plus-choukai-18",
    "section": "choukai",
    "situation": "Pengumuman mal",
    "audioScriptJa": "迷子のお知らせです。黄色い帽子をかぶった男の子が、一階の案内所でお待ちです。",
    "promptId": "Lokasi anak?",
    "options": [
      "kasir lantai dua",
      "meja informasi lantai satu",
      "pintu barat"
    ],
    "correctAnswer": "meja informasi lantai satu",
    "explanationId": "Lokasi anak — meja informasi lantai satu. Kata kuncinya 「一階の案内所」.",
    "distractorNote": "Perhatikan konteksnya: 黄色い帽子をかぶった男の子が、一階の案内所でお待ちです。",
    "stimulusId": "choukai-scene-6"
  },
  {
    "id": "jft-plus-choukai-21",
    "section": "choukai",
    "situation": "Giliran kerja",
    "audioScriptJa": "金曜日の夜、代わってくれる？実家に帰るんだ。いいよ。じゃあ、日曜日は私の代わりにお願いね。",
    "promptId": "Hari pengganti yang diminta rekannya?",
    "options": [
      "Jumat",
      "Minggu",
      "Rabu"
    ],
    "correctAnswer": "Minggu",
    "explanationId": "Hari pengganti yang diminta rekannya — Minggu. Kata kuncinya 「日曜日」.",
    "distractorNote": "Perhatikan konteksnya: じゃあ、日曜日は私の代わりにお願いね。",
    "stimulusId": "choukai-scene-7"
  },
  {
    "id": "jft-plus-choukai-24",
    "section": "choukai",
    "situation": "Pengumuman kereta",
    "audioScriptJa": "大雪のため、電車は二十分遅れています。バスも止まっています。",
    "promptId": "Transportasi yang berhenti beroperasi?",
    "options": [
      "kereta cepat",
      "taksi",
      "bus"
    ],
    "correctAnswer": "bus",
    "explanationId": "Transportasi yang berhenti beroperasi — bus. Kata kuncinya 「バス」.",
    "distractorNote": "Perhatikan konteksnya: バスも止まっています。",
    "stimulusId": "choukai-scene-8"
  },
  {
    "id": "jft-plus-choukai-27",
    "section": "choukai",
    "situation": "Di salon",
    "audioScriptJa": "前髪はどうしますか。眉毛が見えるくらいにしてください。後ろはそのままで。",
    "promptId": "Permintaan untuk rambut belakang?",
    "options": [
      "potong pendek",
      "ikat",
      "biarkan seperti semula"
    ],
    "correctAnswer": "biarkan seperti semula",
    "explanationId": "Permintaan untuk rambut belakang — biarkan seperti semula. Kata kuncinya 「そのまま」.",
    "distractorNote": "Perhatikan konteksnya: 後ろはそのままで。",
    "stimulusId": "choukai-scene-9"
  },
  {
    "id": "jft-plus-choukai-30",
    "section": "choukai",
    "situation": "Suvenir",
    "audioScriptJa": "母にはお茶を買ったよ。父にはお酒。妹は甘いものが好きだからクッキーにした。",
    "promptId": "Oleh-oleh adik?",
    "options": [
      "teh",
      "kue kering",
      "kopi"
    ],
    "correctAnswer": "kue kering",
    "explanationId": "Oleh-oleh adik — kue kering. Kata kuncinya 「クッキー」.",
    "distractorNote": "Perhatikan konteksnya: 妹は甘いものが好きだからクッキーにした。",
    "stimulusId": "choukai-scene-10"
  },
  {
    "id": "jft-plus-choukai-33",
    "section": "choukai",
    "situation": "Latihan musik",
    "audioScriptJa": "ギターの練習はどこですか。今日は地下のスタジオです。六時半から始めます。",
    "promptId": "Waktu mulai?",
    "options": [
      "pukul 7.30",
      "pukul 6.00",
      "pukul 6.30"
    ],
    "correctAnswer": "pukul 6.30",
    "explanationId": "Waktu mulai — pukul 6.30. Kata kuncinya 「六時半」.",
    "distractorNote": "Perhatikan konteksnya: 六時半から始めます。",
    "stimulusId": "choukai-scene-11"
  },
  {
    "id": "jft-plus-choukai-36",
    "section": "choukai",
    "situation": "Petunjuk jalan",
    "audioScriptJa": "あの橋を渡って、左に曲がってください。銀行の向かいが交番です。",
    "promptId": "Letak pos polisi?",
    "options": [
      "seberang bank",
      "sebelah bank",
      "belakang bank"
    ],
    "correctAnswer": "seberang bank",
    "explanationId": "Letak pos polisi — seberang bank. Kata kuncinya 「銀行の向かい」.",
    "distractorNote": "Perhatikan konteksnya: 銀行の向かいが交番です。",
    "stimulusId": "choukai-scene-12"
  },
  {
    "id": "jft-plus-choukai-39",
    "section": "choukai",
    "situation": "Pesan penyelia",
    "audioScriptJa": "会議の前に、丸いテーブルを拭いてね。布は引き出しに入ってるよ。",
    "promptId": "Lokasi kain?",
    "options": [
      "laci",
      "atas meja",
      "rak"
    ],
    "correctAnswer": "laci",
    "explanationId": "Lokasi kain — laci. Kata kuncinya 「引き出し」.",
    "distractorNote": "Perhatikan konteksnya: 布は引き出しに入ってるよ。",
    "stimulusId": "choukai-scene-13"
  },
  {
    "id": "jft-plus-choukai-42",
    "section": "choukai",
    "situation": "Pengumuman taman",
    "audioScriptJa": "今日は花火大会があります。午後四時から公園の駐車場は使えません。電車でお越しください。",
    "promptId": "Transportasi yang dianjurkan?",
    "options": [
      "mobil pribadi",
      "bus",
      "kereta"
    ],
    "correctAnswer": "kereta",
    "explanationId": "Transportasi yang dianjurkan — kereta. Kata kuncinya 「電車」.",
    "distractorNote": "Perhatikan konteksnya: 電車でお越しください。",
    "stimulusId": "choukai-scene-14"
  },
  {
    "id": "jft-plus-choukai-45",
    "section": "choukai",
    "situation": "Di loket bioskop",
    "audioScriptJa": "最後列の席はありますか。はい、真ん中が空いています。では、そこを二席お願いします。",
    "promptId": "Jumlah kursi yang dipesan?",
    "options": [
      "tiga",
      "dua",
      "satu"
    ],
    "correctAnswer": "dua",
    "explanationId": "Jumlah kursi yang dipesan — dua. Kata kuncinya 「二席」.",
    "distractorNote": "Perhatikan konteksnya: では、そこを二席お願いします。",
    "stimulusId": "choukai-scene-15"
  },
  {
    "id": "jft-plus-choukai-48",
    "section": "choukai",
    "situation": "Menitipkan hewan",
    "audioScriptJa": "猫のご飯は朝だけでいいよ。水は毎晩替えてね。えさは冷蔵庫の上にあるよ。",
    "promptId": "Tempat makanan?",
    "options": [
      "di dalam kulkas",
      "di samping kulkas",
      "di atas kulkas"
    ],
    "correctAnswer": "di atas kulkas",
    "explanationId": "Tempat makanan — di atas kulkas. Kata kuncinya 「冷蔵庫の上」.",
    "distractorNote": "Perhatikan konteksnya: えさは冷蔵庫の上にあるよ。",
    "stimulusId": "choukai-scene-16"
  },
  {
    "id": "jft-plus-choukai-51",
    "section": "choukai",
    "situation": "Di klinik",
    "audioScriptJa": "昨日の夜からのどが痛いんです。熱はありますか。いいえ、でも、せきが出ます。",
    "promptId": "Gejala tambahan?",
    "options": [
      "pusing",
      "demam",
      "batuk"
    ],
    "correctAnswer": "batuk",
    "explanationId": "Gejala tambahan — batuk. Kata kuncinya 「せき」.",
    "distractorNote": "Perhatikan konteksnya: いいえ、でも、せきが出ます。",
    "stimulusId": "choukai-scene-17"
  },
  {
    "id": "jft-plus-choukai-54",
    "section": "choukai",
    "situation": "Di pasar",
    "audioScriptJa": "いちご、一パックください。今日は二パックで五百円ですよ。じゃあ、それで。",
    "promptId": "Harga total promosi?",
    "options": [
      "500 yen",
      "1.000 yen",
      "250 yen"
    ],
    "correctAnswer": "500 yen",
    "explanationId": "Harga total promosi — 500 yen. Kata kuncinya 「五百円」.",
    "distractorNote": "Perhatikan konteksnya: 今日は二パックで五百円ですよ。",
    "stimulusId": "choukai-scene-18"
  },
  {
    "id": "jft-plus-choukai-57",
    "section": "choukai",
    "situation": "Menyewakan kamar",
    "audioScriptJa": "部屋は二階です。エアコンはありますが、洗濯機は自分で買ってください。",
    "promptId": "Barang yang dibeli sendiri?",
    "options": [
      "AC",
      "mesin cuci",
      "meja"
    ],
    "correctAnswer": "mesin cuci",
    "explanationId": "Barang yang dibeli sendiri — mesin cuci. Kata kuncinya 「洗濯機」.",
    "distractorNote": "Perhatikan konteksnya: エアコンはありますが、洗濯機は自分で買ってください。",
    "stimulusId": "choukai-scene-19"
  },
  {
    "id": "jft-plus-choukai-60",
    "section": "choukai",
    "situation": "Perjalanan kantor",
    "audioScriptJa": "明日は新幹線で大阪に行きます。切符はもう会社が買いました。",
    "promptId": "Pembeli tiket?",
    "options": [
      "perusahaan",
      "keluarga",
      "pembicara"
    ],
    "correctAnswer": "perusahaan",
    "explanationId": "Pembeli tiket — perusahaan. Kata kuncinya 「会社が買いました」.",
    "distractorNote": "Perhatikan konteksnya: 切符はもう会社が買いました。",
    "stimulusId": "choukai-scene-20"
  },
  {
    "id": "jft-plus-choukai-63",
    "section": "choukai",
    "situation": "Layanan taksi",
    "audioScriptJa": "病院までお願いします。急いでいるので、高速道路を使ってください。",
    "promptId": "Rute yang diminta?",
    "options": [
      "jalan tepi laut",
      "jalan tol",
      "jalan biasa"
    ],
    "correctAnswer": "jalan tol",
    "explanationId": "Rute yang diminta — jalan tol. Kata kuncinya 「高速道路」.",
    "distractorNote": "Perhatikan konteksnya: 急いでいるので、高速道路を使ってください。",
    "stimulusId": "choukai-scene-21"
  },
  {
    "id": "jft-plus-choukai-66",
    "section": "choukai",
    "situation": "Telepon tetangga",
    "audioScriptJa": "さっきベランダからタオルが落ちてきましたよ。管理人さんに渡しました。",
    "promptId": "Penerima titipan?",
    "options": [
      "pengelola gedung",
      "tetangga sebelah",
      "petugas pos"
    ],
    "correctAnswer": "pengelola gedung",
    "explanationId": "Penerima titipan — pengelola gedung. Kata kuncinya 「管理人さん」.",
    "distractorNote": "Perhatikan konteksnya: 管理人さんに渡しました。",
    "stimulusId": "choukai-scene-22"
  },
  {
    "id": "jft-plus-choukai-69",
    "section": "choukai",
    "situation": "Membeli hadiah",
    "audioScriptJa": "弟の誕生日に腕時計を贈りたいです。予算は一万円までです。",
    "promptId": "Batas anggaran?",
    "options": [
      "1.000 yen",
      "10.000 yen",
      "100.000 yen"
    ],
    "correctAnswer": "10.000 yen",
    "explanationId": "Batas anggaran — 10.000 yen. Kata kuncinya 「一万円まで」.",
    "distractorNote": "Perhatikan konteksnya: 予算は一万円までです。",
    "stimulusId": "choukai-scene-23"
  },
  {
    "id": "jft-plus-choukai-72",
    "section": "choukai",
    "situation": "Di tempat fotokopi",
    "audioScriptJa": "この紙を両面で、白黒でお願いします。十部あれば十分です。",
    "promptId": "Jumlah salinan?",
    "options": [
      "10",
      "20",
      "100"
    ],
    "correctAnswer": "10",
    "explanationId": "Jumlah salinan — 10. Kata kuncinya 「十部」.",
    "distractorNote": "Perhatikan konteksnya: 十部あれば十分です。",
    "stimulusId": "choukai-scene-24"
  },
  {
    "id": "jft-plus-choukai-75",
    "section": "choukai",
    "situation": "Wawancara",
    "audioScriptJa": "面接は来週の火曜日です。履歴書を持って、十分前に来てください。",
    "promptId": "Waktu kedatangan?",
    "options": [
      "tepat waktu",
      "10 menit setelahnya",
      "10 menit lebih awal"
    ],
    "correctAnswer": "10 menit lebih awal",
    "explanationId": "Waktu kedatangan — 10 menit lebih awal. Kata kuncinya 「十分前」.",
    "distractorNote": "Perhatikan konteksnya: 履歴書を持って、十分前に来てください。",
    "stimulusId": "choukai-scene-25"
  },
  {
    "id": "jft-plus-choukai-78",
    "section": "choukai",
    "situation": "Pemesanan hotel",
    "audioScriptJa": "一泊ですね。はい、禁煙の部屋で。朝食もお願いします。",
    "promptId": "Tambahan pesanan?",
    "options": [
      "makan malam",
      "sarapan",
      "makan siang"
    ],
    "correctAnswer": "sarapan",
    "explanationId": "Tambahan pesanan — sarapan. Kata kuncinya 「朝食」.",
    "distractorNote": "Perhatikan konteksnya: 朝食もお願いします。",
    "stimulusId": "choukai-scene-26"
  },
  {
    "id": "jft-plus-choukai-81",
    "section": "choukai",
    "situation": "Acara memasak",
    "audioScriptJa": "先に玉ねぎを切ります。薄く切ってくださいね。それからバターで炒めます。",
    "promptId": "Bahan untuk menumis?",
    "options": [
      "mentega",
      "air",
      "kecap"
    ],
    "correctAnswer": "mentega",
    "explanationId": "Bahan untuk menumis — mentega. Kata kuncinya 「バター」.",
    "distractorNote": "Perhatikan konteksnya: それからバターで炒めます。",
    "stimulusId": "choukai-scene-27"
  },
  {
    "id": "jft-plus-choukai-84",
    "section": "choukai",
    "situation": "Pengumuman pesawat",
    "audioScriptJa": "あと十五分で着陸します。テーブルを戻して、シートベルトを締めてください。",
    "promptId": "Yang harus dikencangkan?",
    "options": [
      "tali sepatu",
      "tali tas",
      "sabuk pengaman"
    ],
    "correctAnswer": "sabuk pengaman",
    "explanationId": "Yang harus dikencangkan — sabuk pengaman. Kata kuncinya 「シートベルト」.",
    "distractorNote": "Perhatikan konteksnya: テーブルを戻して、シートベルトを締めてください。",
    "stimulusId": "choukai-scene-28"
  },
  {
    "id": "jft-plus-choukai-87",
    "section": "choukai",
    "situation": "Tempat olahraga",
    "audioScriptJa": "卓球をしたいんですが。ラケットは無料です。ボールは受付で買ってください。",
    "promptId": "Tempat membeli bola?",
    "options": [
      "resepsionis",
      "toko luar",
      "mesin penjual"
    ],
    "correctAnswer": "resepsionis",
    "explanationId": "Tempat membeli bola — resepsionis. Kata kuncinya 「受付」.",
    "distractorNote": "Perhatikan konteksnya: ボールは受付で買ってください。",
    "stimulusId": "choukai-scene-29"
  },
  {
    "id": "jft-plus-choukai-90",
    "section": "choukai",
    "situation": "Mencuci pakaian",
    "audioScriptJa": "白いシャツは別に洗ってね。お湯は使わないで。乾いたらハンガーにかけてね。",
    "promptId": "Tempat pakaian setelah kering?",
    "options": [
      "laci",
      "gantungan",
      "keranjang"
    ],
    "correctAnswer": "gantungan",
    "explanationId": "Tempat pakaian setelah kering — gantungan. Kata kuncinya 「ハンガー」.",
    "distractorNote": "Perhatikan konteksnya: 乾いたらハンガーにかけてね。",
    "stimulusId": "choukai-scene-30"
  },
  {
    "id": "jft-plus-choukai-93",
    "section": "choukai",
    "situation": "Pilihan wisata",
    "audioScriptJa": "お寺を見に行かない？今日は足が痛いから、近くの美術館にしようよ。",
    "promptId": "Usul pengganti?",
    "options": [
      "museum seni",
      "taman",
      "kuil Buddha"
    ],
    "correctAnswer": "museum seni",
    "explanationId": "Usul pengganti — museum seni. Kata kuncinya 「美術館」.",
    "distractorNote": "Perhatikan konteksnya: 今日は足が痛いから、近くの美術館にしようよ。",
    "stimulusId": "choukai-scene-31"
  },
  {
    "id": "jft-plus-choukai-96",
    "section": "choukai",
    "situation": "Pengumuman pabrik",
    "audioScriptJa": "機械の点検が終わりました。午後一時から仕事を始めます。それまで休憩室で待ってください。",
    "promptId": "Tempat menunggu?",
    "options": [
      "kantin",
      "ruang istirahat",
      "gudang"
    ],
    "correctAnswer": "ruang istirahat",
    "explanationId": "Tempat menunggu — ruang istirahat. Kata kuncinya 「休憩室」.",
    "distractorNote": "Perhatikan konteksnya: それまで休憩室で待ってください。",
    "stimulusId": "choukai-scene-32"
  },
  {
    "id": "jft-plus-choukai-99",
    "section": "choukai",
    "situation": "Di toko sepatu",
    "audioScriptJa": "この靴は小さいです。二十五センチのはありますか。はい、黒だけあります。",
    "promptId": "Warna tersedia?",
    "options": [
      "biru",
      "hitam",
      "putih"
    ],
    "correctAnswer": "hitam",
    "explanationId": "Warna tersedia — hitam. Kata kuncinya 「黒」.",
    "distractorNote": "Perhatikan konteksnya: はい、黒だけあります。",
    "stimulusId": "choukai-scene-33"
  },
  {
    "id": "jft-plus-choukai-102",
    "section": "choukai",
    "situation": "Pesan panitia",
    "audioScriptJa": "運動会は雨で中止です。お弁当のお金は月曜日に返します。",
    "promptId": "Hari pengembalian uang?",
    "options": [
      "Senin",
      "Selasa",
      "Jumat"
    ],
    "correctAnswer": "Senin",
    "explanationId": "Hari pengembalian uang — Senin. Kata kuncinya 「月曜日」.",
    "distractorNote": "Perhatikan konteksnya: お弁当のお金は月曜日に返します。",
    "stimulusId": "choukai-scene-34"
  },
  {
    "id": "jft-plus-choukai-105",
    "section": "choukai",
    "situation": "Percakapan makan siang",
    "audioScriptJa": "そばはどう？ごめん、アレルギーがあるんだ。じゃ、うどんにしよう。",
    "promptId": "Usul pengganti?",
    "options": [
      "soba",
      "ramen",
      "udon"
    ],
    "correctAnswer": "udon",
    "explanationId": "Usul pengganti — udon. Kata kuncinya 「うどん」.",
    "distractorNote": "Perhatikan konteksnya: じゃ、うどんにしよう。",
    "stimulusId": "choukai-scene-35"
  },
  {
    "id": "jft-plus-choukai-108",
    "section": "choukai",
    "situation": "Kegiatan warga",
    "audioScriptJa": "今度の日曜の朝、川の掃除をします。長靴を履いてきてください。",
    "promptId": "Alas kaki yang diminta?",
    "options": [
      "sepatu bot",
      "sandal",
      "sepatu dalam ruangan"
    ],
    "correctAnswer": "sepatu bot",
    "explanationId": "Alas kaki yang diminta — sepatu bot. Kata kuncinya 「長靴」.",
    "distractorNote": "Perhatikan konteksnya: 長靴を履いてきてください。",
    "stimulusId": "choukai-scene-36"
  },
  {
    "id": "jft-plus-choukai-111",
    "section": "choukai",
    "situation": "Di kantor pos",
    "audioScriptJa": "台湾まで航空便で送りたいです。中は何ですか。服です。",
    "promptId": "Isi paket?",
    "options": [
      "buku",
      "pakaian",
      "makanan"
    ],
    "correctAnswer": "pakaian",
    "explanationId": "Isi paket — pakaian. Kata kuncinya 「服」.",
    "distractorNote": "Perhatikan konteksnya: 服です。",
    "stimulusId": "choukai-scene-37"
  },
  {
    "id": "jft-plus-choukai-114",
    "section": "choukai",
    "situation": "Siaran radio",
    "audioScriptJa": "明日の朝は霧が出ます。昼からは晴れて、最高気温は二十八度になるでしょう。",
    "promptId": "Suhu maksimum?",
    "options": [
      "38 derajat",
      "28 derajat",
      "18 derajat"
    ],
    "correctAnswer": "28 derajat",
    "explanationId": "Suhu maksimum — 28 derajat. Kata kuncinya 「二十八度」.",
    "distractorNote": "Perhatikan konteksnya: 昼からは晴れて、最高気温は二十八度になるでしょう。",
    "stimulusId": "choukai-scene-38"
  },
  {
    "id": "jft-plus-choukai-117",
    "section": "choukai",
    "situation": "Di toko elektronik",
    "audioScriptJa": "このカメラは軽いですね。ええ、旅行に便利ですよ。今ならケースも付きます。",
    "promptId": "Bonus pembelian?",
    "options": [
      "kartu memori",
      "baterai",
      "sarung kamera"
    ],
    "correctAnswer": "sarung kamera",
    "explanationId": "Bonus pembelian — sarung kamera. Kata kuncinya 「ケース」.",
    "distractorNote": "Perhatikan konteksnya: 今ならケースも付きます。",
    "stimulusId": "choukai-scene-39"
  },
  {
    "id": "jft-plus-choukai-120",
    "section": "choukai",
    "situation": "Pelajaran olahraga",
    "audioScriptJa": "今日は走りません。まず二人組になって、ボールを一つずつ取ってください。",
    "promptId": "Alat yang diambil?",
    "options": [
      "raket",
      "tali",
      "bola"
    ],
    "correctAnswer": "bola",
    "explanationId": "Alat yang diambil — bola. Kata kuncinya 「ボール」.",
    "distractorNote": "Perhatikan konteksnya: まず二人組になって、ボールを一つずつ取ってください。",
    "stimulusId": "choukai-scene-40"
  },
  {
    "id": "jft-plus-choukai-123",
    "section": "choukai",
    "situation": "Di bengkel",
    "audioScriptJa": "車は明日の昼にできます。それまでこの白い車を使ってください。ガソリンは入れて返してくださいね。",
    "promptId": "Yang perlu diisi sebelum kembali?",
    "options": [
      "oli",
      "bensin",
      "air"
    ],
    "correctAnswer": "bensin",
    "explanationId": "Yang perlu diisi sebelum kembali — bensin. Kata kuncinya 「ガソリン」.",
    "distractorNote": "Perhatikan konteksnya: ガソリンは入れて返してくださいね。",
    "stimulusId": "choukai-scene-41"
  },
  {
    "id": "jft-plus-choukai-126",
    "section": "choukai",
    "situation": "Pesan rumah",
    "audioScriptJa": "宅配便が来たら、冷凍庫に入れてね。中はアイスクリームだから。",
    "promptId": "Isi kiriman?",
    "options": [
      "buah",
      "kue kering",
      "es krim"
    ],
    "correctAnswer": "es krim",
    "explanationId": "Isi kiriman — es krim. Kata kuncinya 「アイスクリーム」.",
    "distractorNote": "Perhatikan konteksnya: 中はアイスクリームだから。",
    "stimulusId": "choukai-scene-42"
  },
  {
    "id": "jft-plus-choukai-129",
    "section": "choukai",
    "situation": "Di museum",
    "audioScriptJa": "写真は撮ってもいいですが、フラッシュは使わないでください。ビデオは禁止です。",
    "promptId": "Jenis rekaman yang dilarang?",
    "options": [
      "sketsa",
      "video",
      "foto tanpa lampu"
    ],
    "correctAnswer": "video",
    "explanationId": "Jenis rekaman yang dilarang — video. Kata kuncinya 「ビデオ」.",
    "distractorNote": "Perhatikan konteksnya: ビデオは禁止です。",
    "stimulusId": "choukai-scene-43"
  },
  {
    "id": "jft-plus-choukai-132",
    "section": "choukai",
    "situation": "Saran kesehatan sehari-hari",
    "audioScriptJa": "最近、肩がこるんです。毎日パソコンを使いますか。はい、八時間ぐらい。",
    "promptId": "Durasi penggunaan per hari?",
    "options": [
      "18 jam",
      "6 jam",
      "8 jam"
    ],
    "correctAnswer": "8 jam",
    "explanationId": "Durasi penggunaan per hari — 8 jam. Kata kuncinya 「八時間」.",
    "distractorNote": "Perhatikan konteksnya: はい、八時間ぐらい。",
    "stimulusId": "choukai-scene-44"
  },
  {
    "id": "jft-plus-choukai-135",
    "section": "choukai",
    "situation": "Menjemput anak",
    "audioScriptJa": "今日は残業だから、保育園に迎えに行ってくれる？うん、おばあちゃんも一緒に行くよ。",
    "promptId": "Yang ikut menjemput?",
    "options": [
      "paman",
      "kakek",
      "nenek"
    ],
    "correctAnswer": "nenek",
    "explanationId": "Yang ikut menjemput — nenek. Kata kuncinya 「おばあちゃん」.",
    "distractorNote": "Perhatikan konteksnya: うん、おばあちゃんも一緒に行くよ。",
    "stimulusId": "choukai-scene-45"
  },
  {
    "id": "jft-plus-choukai-138",
    "section": "choukai",
    "situation": "Membeli bunga",
    "audioScriptJa": "卒業式に渡す花をお願いします。何色がいいですか。ピンクで。カードも付けてください。",
    "promptId": "Tambahan yang diminta?",
    "options": [
      "kartu",
      "pita",
      "vas"
    ],
    "correctAnswer": "kartu",
    "explanationId": "Tambahan yang diminta — kartu. Kata kuncinya 「カード」.",
    "distractorNote": "Perhatikan konteksnya: カードも付けてください。",
    "stimulusId": "choukai-scene-46"
  },
  {
    "id": "jft-plus-choukai-141",
    "section": "choukai",
    "situation": "Pindah kantor",
    "audioScriptJa": "来月から事務所は駅の北側になります。電話番号は変わりますが、メールアドレスは同じです。",
    "promptId": "Kontak yang tetap?",
    "options": [
      "nomor telepon",
      "alamat surel",
      "alamat kantor"
    ],
    "correctAnswer": "alamat surel",
    "explanationId": "Kontak yang tetap — alamat surel. Kata kuncinya 「メールアドレス」.",
    "distractorNote": "Perhatikan konteksnya: 電話番号は変わりますが、メールアドレスは同じです。",
    "stimulusId": "choukai-scene-47"
  },
  {
    "id": "jft-plus-choukai-144",
    "section": "choukai",
    "situation": "Kegiatan akhir tahun",
    "audioScriptJa": "大掃除は金曜の午後です。私が窓を拭きますから、皆さんは床をお願いします。",
    "promptId": "Tugas pendengar?",
    "options": [
      "jendela",
      "pintu",
      "lantai"
    ],
    "correctAnswer": "lantai",
    "explanationId": "Tugas pendengar — lantai. Kata kuncinya 「床」.",
    "distractorNote": "Perhatikan konteksnya: 私が窓を拭きますから、皆さんは床をお願いします。",
    "stimulusId": "choukai-scene-48"
  },
  {
    "id": "jft-plus-choukai-147",
    "section": "choukai",
    "situation": "Layanan antar",
    "audioScriptJa": "ピザを頼んだんですが、住所を間違えました。正しくは桜町の三番地です。",
    "promptId": "Nomor blok yang benar?",
    "options": [
      "2",
      "3",
      "13"
    ],
    "correctAnswer": "3",
    "explanationId": "Nomor blok yang benar — 3. Kata kuncinya 「三番地」.",
    "distractorNote": "Perhatikan konteksnya: 正しくは桜町の三番地です。",
    "stimulusId": "choukai-scene-49"
  },
  {
    "id": "jft-plus-choukai-150",
    "section": "choukai",
    "situation": "Jadwal belajar",
    "audioScriptJa": "漢字が苦手なんだ。毎朝五つずつ、ノートに書いてみたら？",
    "promptId": "Media yang disarankan?",
    "options": [
      "papan tulis",
      "buku catatan",
      "ponsel"
    ],
    "correctAnswer": "buku catatan",
    "explanationId": "Media yang disarankan — buku catatan. Kata kuncinya 「ノート」.",
    "distractorNote": "Perhatikan konteksnya: 毎朝五つずつ、ノートに書いてみたら？",
    "stimulusId": "choukai-scene-50"
  },
  {
    "id": "jft-plus-choukai-153",
    "section": "choukai",
    "situation": "Kebun sekolah",
    "audioScriptJa": "トマトが赤くなりました。大きいものだけ取って、かごに入れましょう。",
    "promptId": "Wadah panen?",
    "options": [
      "kotak",
      "kantong",
      "keranjang"
    ],
    "correctAnswer": "keranjang",
    "explanationId": "Wadah panen — keranjang. Kata kuncinya 「かご」.",
    "distractorNote": "Perhatikan konteksnya: 大きいものだけ取って、かごに入れましょう。",
    "stimulusId": "choukai-scene-51"
  },
  {
    "id": "jft-plus-choukai-156",
    "section": "choukai",
    "situation": "Pengumuman lift",
    "audioScriptJa": "右側のエレベーターは修理中です。左側をご利用ください。",
    "promptId": "Arah lift pengganti?",
    "options": [
      "kiri",
      "belakang",
      "kanan"
    ],
    "correctAnswer": "kiri",
    "explanationId": "Arah lift pengganti — kiri. Kata kuncinya 「左側」.",
    "distractorNote": "Perhatikan konteksnya: 左側をご利用ください。",
    "stimulusId": "choukai-scene-52"
  },
  {
    "id": "jft-plus-choukai-159",
    "section": "choukai",
    "situation": "Menyewa sepeda",
    "audioScriptJa": "身分証明書を見せてください。料金は一時間二百円です。夕方五時までに返してください。",
    "promptId": "Batas pengembalian?",
    "options": [
      "15.00",
      "05.00",
      "17.00"
    ],
    "correctAnswer": "17.00",
    "explanationId": "Batas pengembalian — 17.00. Kata kuncinya 「夕方五時」.",
    "distractorNote": "Perhatikan konteksnya: 夕方五時までに返してください。",
    "stimulusId": "choukai-scene-53"
  },
  {
    "id": "jft-plus-choukai-162",
    "section": "choukai",
    "situation": "Kegiatan klub",
    "audioScriptJa": "ダンスの練習に来ませんか。初心者も大丈夫です。動きやすい服で来てください。",
    "promptId": "Pakaian yang diminta?",
    "options": [
      "nyaman untuk bergerak",
      "pakaian resmi",
      "seragam kantor"
    ],
    "correctAnswer": "nyaman untuk bergerak",
    "explanationId": "Pakaian yang diminta — nyaman untuk bergerak. Kata kuncinya 「動きやすい服」.",
    "distractorNote": "Perhatikan konteksnya: 動きやすい服で来てください。",
    "stimulusId": "choukai-scene-54"
  },
  {
    "id": "jft-plus-choukai-165",
    "section": "choukai",
    "situation": "Titipan kantor",
    "audioScriptJa": "部長が戻ったら、青木さんから電話があったと伝えてください。電話をかけ直す必要はありません。",
    "promptId": "Tindakan yang tidak perlu?",
    "options": [
      "mendengarkan pesan",
      "menelepon balik",
      "menyampaikan pesan"
    ],
    "correctAnswer": "menelepon balik",
    "explanationId": "Tindakan yang tidak perlu — menelepon balik. Kata kuncinya 「電話をかけ直す」.",
    "distractorNote": "Perhatikan konteksnya: 電話をかけ直す必要はありません。",
    "stimulusId": "choukai-scene-55"
  },
  {
    "id": "jft-plus-choukai-168",
    "section": "choukai",
    "situation": "Rencana liburan",
    "audioScriptJa": "去年は北海道へ行きました。今年は沖縄で泳ぎたいです。",
    "promptId": "Kegiatan yang diinginkan?",
    "options": [
      "berenang",
      "bermain ski",
      "mendaki"
    ],
    "correctAnswer": "berenang",
    "explanationId": "Kegiatan yang diinginkan — berenang. Kata kuncinya 「泳ぎたい」.",
    "distractorNote": "Perhatikan konteksnya: 今年は沖縄で泳ぎたいです。",
    "stimulusId": "choukai-scene-56"
  },
  {
    "id": "jft-plus-choukai-171",
    "section": "choukai",
    "situation": "Toko roti",
    "audioScriptJa": "食パンは売り切れました。次は十一時に焼けます。予約もできますよ。",
    "promptId": "Layanan yang tersedia?",
    "options": [
      "pengembalian uang",
      "pengantaran gratis",
      "pemesanan di muka"
    ],
    "correctAnswer": "pemesanan di muka",
    "explanationId": "Layanan yang tersedia — pemesanan di muka. Kata kuncinya 「予約」.",
    "distractorNote": "Perhatikan konteksnya: 予約もできますよ。",
    "stimulusId": "choukai-scene-57"
  },
  {
    "id": "jft-plus-choukai-174",
    "section": "choukai",
    "situation": "Pesan teman",
    "audioScriptJa": "ごめん、電車を間違えた。待ち合わせに十分遅れそう。先に店に入ってね。",
    "promptId": "Permintaan kepada teman?",
    "options": [
      "pulang",
      "masuk ke toko dulu",
      "menunggu di peron"
    ],
    "correctAnswer": "masuk ke toko dulu",
    "explanationId": "Permintaan kepada teman — masuk ke toko dulu. Kata kuncinya 「店に入って」.",
    "distractorNote": "Perhatikan konteksnya: 先に店に入ってね。",
    "stimulusId": "choukai-scene-58"
  },
  {
    "id": "jft-plus-choukai-177",
    "section": "choukai",
    "situation": "Bertanya di hotel",
    "audioScriptJa": "大浴場はどこですか。最上階です。タオルは部屋からお持ちください。",
    "promptId": "Barang yang perlu dibawa?",
    "options": [
      "sabun",
      "sandal",
      "handuk"
    ],
    "correctAnswer": "handuk",
    "explanationId": "Barang yang perlu dibawa — handuk. Kata kuncinya 「タオル」.",
    "distractorNote": "Perhatikan konteksnya: タオルは部屋からお持ちください。",
    "stimulusId": "choukai-scene-59"
  },
  {
    "id": "jft-plus-choukai-180",
    "section": "choukai",
    "situation": "Pengumuman terminal",
    "audioScriptJa": "空港行きのバスは七番乗り場から出ます。大きな荷物は運転手にお渡しください。",
    "promptId": "Penerima bagasi besar?",
    "options": [
      "penumpang",
      "sopir",
      "penjual tiket"
    ],
    "correctAnswer": "sopir",
    "explanationId": "Penerima bagasi besar — sopir. Kata kuncinya 「運転手」.",
    "distractorNote": "Perhatikan konteksnya: 大きな荷物は運転手にお渡しください。",
    "stimulusId": "choukai-scene-60"
  },
  {
    "id": "jft-plus-choukai-183",
    "section": "choukai",
    "situation": "Pemesanan kue",
    "audioScriptJa": "ケーキにミナと書いてください。ろうそくは六本で、土曜日の朝に取りに来ます。",
    "promptId": "Waktu pengambilan?",
    "options": [
      "Sabtu sore",
      "Sabtu pagi",
      "Minggu pagi"
    ],
    "correctAnswer": "Sabtu pagi",
    "explanationId": "Waktu pengambilan — Sabtu pagi. Kata kuncinya 「土曜日の朝」.",
    "distractorNote": "Perhatikan konteksnya: ろうそくは六本で、土曜日の朝に取りに来ます。",
    "stimulusId": "choukai-scene-61"
  },
  {
    "id": "jft-plus-choukai-186",
    "section": "choukai",
    "situation": "Laporan pekerjaan",
    "audioScriptJa": "箱詰めは終わりました。でも、テープが足りません。倉庫から取ってきます。",
    "promptId": "Tempat mengambil bahan?",
    "options": [
      "kantin",
      "kantor pos",
      "gudang"
    ],
    "correctAnswer": "gudang",
    "explanationId": "Tempat mengambil bahan — gudang. Kata kuncinya 「倉庫」.",
    "distractorNote": "Perhatikan konteksnya: 倉庫から取ってきます。",
    "stimulusId": "choukai-scene-62"
  },
  {
    "id": "jft-plus-choukai-189",
    "section": "choukai",
    "situation": "Pindah jadwal kursus",
    "audioScriptJa": "月曜のクラスから木曜のクラスに移りたいです。仕事の時間が変わったんです。",
    "promptId": "Alasan pindah?",
    "options": [
      "kelas penuh",
      "jam kerja berubah",
      "pindah kota"
    ],
    "correctAnswer": "jam kerja berubah",
    "explanationId": "Alasan pindah — jam kerja berubah. Kata kuncinya 「仕事の時間が変わった」.",
    "distractorNote": "Perhatikan konteksnya: 仕事の時間が変わったんです。",
    "stimulusId": "choukai-scene-63"
  },
  {
    "id": "jft-plus-choukai-192",
    "section": "choukai",
    "situation": "Pengumuman kapal",
    "audioScriptJa": "強い風のため、午前中の船は出ません。午後の予定は正午にお知らせします。",
    "promptId": "Waktu informasi berikutnya?",
    "options": [
      "12.00",
      "09.00",
      "15.00"
    ],
    "correctAnswer": "12.00",
    "explanationId": "Waktu informasi berikutnya — 12.00. Kata kuncinya 「正午」.",
    "distractorNote": "Perhatikan konteksnya: 午後の予定は正午にお知らせします。",
    "stimulusId": "choukai-scene-64"
  },
  {
    "id": "jft-plus-choukai-195",
    "section": "choukai",
    "situation": "Percakapan keluarga",
    "audioScriptJa": "兄は今、福岡で看護師をしています。来月こちらに遊びに来ます。",
    "promptId": "Pekerjaan kerabat?",
    "options": [
      "koki",
      "perawat",
      "guru"
    ],
    "correctAnswer": "perawat",
    "explanationId": "Pekerjaan kerabat — perawat. Kata kuncinya 「看護師」.",
    "distractorNote": "Perhatikan konteksnya: 兄は今、福岡で看護師をしています。",
    "stimulusId": "choukai-scene-65"
  },
  {
    "id": "jft-plus-choukai-198",
    "section": "choukai",
    "situation": "Instruksi ujian",
    "audioScriptJa": "鉛筆を使ってください。名前は紙の右上です。終わったら手を上げてください。",
    "promptId": "Tindakan saat selesai?",
    "options": [
      "balik kertas",
      "keluar kelas",
      "angkat tangan"
    ],
    "correctAnswer": "angkat tangan",
    "explanationId": "Tindakan saat selesai — angkat tangan. Kata kuncinya 「手を上げて」.",
    "distractorNote": "Perhatikan konteksnya: 終わったら手を上げてください。",
    "stimulusId": "choukai-scene-66"
  },
  {
    "id": "jft-plus-choukai-201",
    "section": "choukai",
    "situation": "Menjenguk teman",
    "audioScriptJa": "駅前の花屋で会おう。自転車で行くね。雨が降ったらバスで行くよ。",
    "promptId": "Kapan akan naik bus?",
    "options": [
      "jika macet",
      "jika hujan",
      "jika panas"
    ],
    "correctAnswer": "jika hujan",
    "explanationId": "Kapan akan naik bus — jika hujan. Kata kuncinya 「雨が降ったら」.",
    "distractorNote": "Perhatikan konteksnya: 雨が降ったらバスで行くよ。",
    "stimulusId": "choukai-scene-67"
  },
  {
    "id": "jft-plus-choukai-204",
    "section": "choukai",
    "situation": "Menonton pertandingan",
    "audioScriptJa": "試合は引き分けだったよ。最後に弟が点を入れたんだ。父は仕事で来られなかったよ。",
    "promptId": "Yang berhalangan hadir?",
    "options": [
      "ayah",
      "adik laki-laki",
      "ibu"
    ],
    "correctAnswer": "ayah",
    "explanationId": "Yang berhalangan hadir — ayah. Kata kuncinya 「父」.",
    "distractorNote": "Perhatikan konteksnya: 父は仕事で来られなかったよ。",
    "stimulusId": "choukai-scene-68"
  },
  {
    "id": "jft-plus-choukai-207",
    "section": "choukai",
    "situation": "Mendaftar kelas",
    "audioScriptJa": "陶芸の教室は月に二回です。初めての方はエプロンだけ持ってきてください。",
    "promptId": "Perlengkapan pemula?",
    "options": [
      "kuas",
      "tanah liat",
      "celemek"
    ],
    "correctAnswer": "celemek",
    "explanationId": "Perlengkapan pemula — celemek. Kata kuncinya 「エプロン」.",
    "distractorNote": "Perhatikan konteksnya: 初めての方はエプロンだけ持ってきてください。",
    "stimulusId": "choukai-scene-69"
  },
  {
    "id": "jft-plus-choukai-210",
    "section": "choukai",
    "situation": "Pesan dari pemilik rumah",
    "audioScriptJa": "水道の工事はあさってです。午前九時から十一時まで水が出ません。",
    "promptId": "Waktu gangguan?",
    "options": [
      "09.00–11.00",
      "11.00–13.00",
      "09.00–10.00"
    ],
    "correctAnswer": "09.00–11.00",
    "explanationId": "Waktu gangguan — 09.00–11.00. Kata kuncinya 「午前九時から十一時まで」.",
    "distractorNote": "Perhatikan konteksnya: 午前九時から十一時まで水が出ません。",
    "stimulusId": "choukai-scene-70"
  },
  {
    "id": "jft-plus-choukai-213",
    "section": "choukai",
    "situation": "Pengembalian barang",
    "audioScriptJa": "サイズが合わないので、返品したいです。レシートはありますか。はい、でも箱は捨てました。",
    "promptId": "Yang telah dibuang?",
    "options": [
      "kotak",
      "produk",
      "struk"
    ],
    "correctAnswer": "kotak",
    "explanationId": "Yang telah dibuang — kotak. Kata kuncinya 「箱」.",
    "distractorNote": "Perhatikan konteksnya: はい、でも箱は捨てました。",
    "stimulusId": "choukai-scene-71"
  },
];
