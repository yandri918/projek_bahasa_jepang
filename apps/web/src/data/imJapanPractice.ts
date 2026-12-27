// Original exercises. Each row contains the prompt, answer, three distractors and rationale.
// The quiz shuffles the options when a session starts.
export type PracticeItem = {
  topic: string;
  prompt: string;
  answer: string;
  choices: string[];
  explanation: string;
};

function group(topic: string, rows: [string, string, string, string, string, string][]): PracticeItem[] {
  return rows.map(([prompt, answer, b, c, d, explanation]) =>
    ({ topic, prompt, answer, choices: [answer, b, c, d], explanation }));
}

export const mathQuestions = [
  ...group("Operasi hitung", [
    ["375 + 248 − 196 = …","427","417","437","447","375 + 248 = 623. Kurangi 196 untuk mendapat 427."],
    ["72 ÷ 8 × 3 = …","27","3","24","18","Pembagian dan perkalian setara. Hitung dari kiri, 72 ÷ 8 = 9, lalu 9 × 3 = 27."],
    ["84 − 6 × 9 = …","30","702","36","24","Dahulukan perkalian. Hasilnya 84 − 54 = 30."],
    ["(120 − 48) ÷ 6 + 7 = …","19","12","17","21","Hitung dalam kurung dahulu. 72 ÷ 6 + 7 = 12 + 7."],
    ["−18 + 7 × 4 = …","10","−44","−10","46","Kalikan 7 × 4 = 28, lalu jumlahkan dengan −18."],
    ["1.008 ÷ 24 = …","42","40","48","52","24 × 40 = 960. Sisa 48 setara 2 × 24."],
    ["25 × 36 = …","900","750","850","960","36 = 4 × 9. Kalikan 25 dengan 4 untuk mendapatkan 100, lalu kalikan 9."],
    ["144 ÷ (3 + 9) × 2 = …","24","6","12","30","3 + 9 = 12. Hasil 144 ÷ 12 = 12 dikalikan 2."],
    ["8² − 3² = …","55","25","40","73","8² = 64 dan 3² = 9. Selisih keduanya 55."],
    ["√225 + √81 = …","24","18","21","26","15 × 15 = 225 dan 9 × 9 = 81. Jumlah akarnya 24."],
  ]),
  ...group("Pecahan dan desimal", [
    ["¾ + ⅛ = …","7/8","4/12","5/8","1","Ubah ¾ menjadi 6/8, lalu tambahkan 1/8."],
    ["5/6 − 1/4 = …","7/12","4/2","1/2","3/8","Samakan penyebut menjadi 12. Hitung 10/12 − 3/12."],
    ["2/3 × 9/10 = …","3/5","2/5","5/6","9/13","Kalikan pembilang dan penyebut, lalu sederhanakan 18/30 menjadi 3/5."],
    ["3/5 ÷ 9/10 = …","2/3","3/2","27/50","1/3","Balik pecahan pembagi. 3/5 × 10/9 = 30/45 = 2/3."],
    ["2½ + 1¾ = …","4¼","3¼","4½","3¾","½ + ¾ = 1¼. Tambahkan 2 dan 1 sehingga hasilnya 4¼."],
    ["0,75 × 1,2 = …","0,9","0,09","9","0,8","75 × 12 = 900. Kembalikan tiga tempat desimal menjadi 0,900."],
    ["4,8 ÷ 0,06 = …","80","8","0,8","800","Kalikan kedua bilangan dengan 100 sehingga menjadi 480 ÷ 6."],
    ["Bentuk pecahan paling sederhana dari 0,375 adalah …","3/8","3/5","5/8","7/20","0,375 = 375/1.000. Bagi pembilang dan penyebut dengan 125."],
    ["Bilangan mana yang paling besar?","0,82","4/5","0,79","3/4","Ubah ke desimal. 4/5 = 0,80 dan 3/4 = 0,75. Nilai tertinggi 0,82."],
    ["Sebuah tangki berisi ⅔ dari kapasitas 180 liter. Berapa liter ruang yang masih kosong?","60","120","90","30","Bagian kosong 1 − ⅔ = ⅓. Sepertiga dari 180 liter adalah 60 liter."],
  ]),
  ...group("Persentase dan perbandingan", [
    ["15% dari 360 adalah …","54","36","45","60","10% dari 360 adalah 36. Tambahkan 5% lagi, yaitu 18."],
    ["Dari 50 soal, 35 dijawab benar. Berapa persentasenya?","70%","65%","75%","80%","35 ÷ 50 × 100% = 70%."],
    ["Harga sepatu Rp240.000 mendapat diskon 20%. Berapa harga akhirnya?","Rp192.000","Rp220.000","Rp200.000","Rp188.000","Potongan 20% × Rp240.000 = Rp48.000. Kurangkan dari harga awal."],
    ["Produksi naik dari 80 menjadi 100 unit. Berapa persen kenaikannya?","25%","20%","15%","30%","Kenaikan 20 unit dibagi jumlah awal 80 unit, lalu dikali 100%."],
    ["12 komponen cacat merupakan 4% dari satu kiriman. Berapa total komponen dalam kiriman?","300","48","240","480","Jumlah total = 12 ÷ 0,04 = 300."],
    ["Perbandingan baut kecil dan besar 3 : 5. Jika totalnya 96, berapa baut besar?","60","36","48","64","Ada 8 bagian. Satu bagian 96 ÷ 8 = 12, jadi 5 bagian berisi 60 baut."],
    ["4 buku berharga Rp18.000. Berapa harga 7 buku dengan harga satuan sama?","Rp31.500","Rp30.000","Rp32.500","Rp36.000","Harga satuan Rp18.000 ÷ 4 = Rp4.500. Kalikan 7."],
    ["6 pekerja menyelesaikan tugas dalam 8 hari. Dengan produktivitas sama, berapa hari untuk 12 pekerja?","4","16","6","3","Beban kerja 6 × 8 = 48 hari-orang. Bagi dengan 12 pekerja."],
    ["Pada gambar berskala 1 : 200, panjang meja 1,5 cm. Berapa panjang sebenarnya dalam meter?","3 m","30 m","0,3 m","300 m","1,5 × 200 = 300 cm. Setiap 100 cm setara 1 m."],
    ["Cat dan pengencer dicampur 4 : 1. Untuk 800 ml cat, berapa ml pengencer diperlukan?","200 ml","160 ml","400 ml","100 ml","Empat bagian cat setara 800 ml, jadi satu bagian pengencer 800 ÷ 4 = 200 ml."],
  ]),
  ...group("Ukuran dan geometri", [
    ["2,35 m sama dengan berapa mm?","2.350 mm","235 mm","23.500 mm","23,5 mm","1 m = 1.000 mm. Kalikan 2,35 dengan 1.000."],
    ["1,8 kg + 450 gram = …","2,25 kg","1,845 kg","2,45 kg","6,3 kg","450 gram = 0,45 kg. Jumlahkan 1,8 + 0,45."],
    ["Kabel 12 m dipotong menjadi bagian sepanjang 75 cm tanpa sisa. Ada berapa bagian?","16","12","15","18","12 m = 1.200 cm. Banyak bagian = 1.200 ÷ 75."],
    ["Pelat persegi panjang berukuran 24 cm × 15 cm. Berapa luasnya?","360 cm²","78 cm²","180 cm²","390 cm²","Luas persegi panjang = panjang × lebar = 24 × 15."],
    ["Sebuah lapangan panjangnya 80 m dan lebarnya 45 m. Berapa kelilingnya?","250 m","125 m","205 m","3.600 m","Keliling = 2 × (80 + 45) = 250 m."],
    ["Segitiga memiliki alas 18 cm dan tinggi 12 cm. Berapa luasnya?","108 cm²","216 cm²","60 cm²","90 cm²","Luas = ½ × alas × tinggi = ½ × 18 × 12."],
    ["Diameter roda 70 cm. Gunakan π = 22/7. Berapa kelilingnya?","220 cm","110 cm","440 cm","154 cm","Keliling lingkaran = π × diameter = 22/7 × 70."],
    ["Kotak berukuran 40 cm × 25 cm × 20 cm. Berapa volumenya dalam liter?","20 liter","2 liter","200 liter","10 liter","Volumenya 20.000 cm³. Bagi 1.000 untuk mengubah cm³ menjadi liter."],
    ["Dua sisi siku-siku suatu segitiga panjangnya 6 cm dan 8 cm. Berapa panjang sisi miringnya?","10 cm","14 cm","12 cm","7 cm","Gunakan teorema Pythagoras. √(6² + 8²) = √100 = 10."],
    ["Lantai 4 m × 3 m ditutup ubin persegi sisi 50 cm tanpa celah. Berapa ubin yang diperlukan?","48","24","12","36","Sepanjang lantai perlu 4 ÷ 0,5 = 8 ubin dan selebar lantai 3 ÷ 0,5 = 6. Kalikan 8 × 6."],
  ]),
  ...group("Logika dan soal cerita", [
    ["Jika 3x + 7 = 34, berapa x?","9","7","11","13","Kurangi 7 dari kedua sisi. 3x = 27 sehingga x = 9."],
    ["Jika 2(x − 4) = 18, berapa x?","13","5","11","14","Bagi kedua sisi dengan 2, lalu tambahkan 4 pada x − 4 = 9."],
    ["Pola bertambah dengan selisih tetap. Lengkapi 7, 13, 19, 25, …","31","30","32","33","Selisih setiap suku 6, jadi suku berikutnya 25 + 6."],
    ["Pola dikali bilangan yang sama setiap langkah. Lengkapi 3, 9, 27, 81, …","243","162","108","324","Setiap suku dikalikan 3. Hitung 81 × 3."],
    ["Rata-rata empat nilai adalah 75. Tiga nilai pertama 70, 80 dan 65. Berapa nilai keempat?","85","75","80","90","Total nilai 4 × 75 = 300. Tiga nilai berjumlah 215, sehingga sisanya 85."],
    ["Kerja dimulai pukul 08.15 dan selesai 16.45. Istirahat 45 menit. Berapa lama waktu kerja bersih?","7 jam 45 menit","8 jam 15 menit","7 jam 30 menit","8 jam 30 menit","Selisih jam masuk dan pulang 8 jam 30 menit. Kurangi 45 menit."],
    ["Lari 3 km ditempuh dalam 15 menit dengan tempo tetap. Berapa waktu untuk satu putaran 400 m?","2 menit","1 menit 30 detik","2 menit 30 detik","3 menit","15 menit ÷ 3 = 5 menit per km. Satu putaran 0,4 km memerlukan 0,4 × 5 menit."],
    ["Mesin membuat 45 benda dalam 15 menit. Dengan laju tetap, berapa benda dalam 2 jam?","360","180","270","450","Laju mesin 3 benda per menit. Dalam 120 menit hasilnya 3 × 120."],
    ["Bus melaju 60 km/jam selama 1 jam 45 menit. Berapa jaraknya?","105 km","87 km","90 km","120 km","45 menit = 0,75 jam. Jarak = 60 × 1,75 = 105 km."],
    ["Sebanyak 257 suku cadang akan dikemas. Satu kotak memuat paling banyak 12 buah. Berapa kotak paling sedikit?","22","21","20","23","21 kotak hanya memuat 252 buah. Lima sisanya perlu satu kotak lagi."],
  ]),
];

export const japaneseQuestions = [
  ...group("Hiragana", [
    ["Bagaimana membaca きょう?","kyō","kiyō","kyū","kō","Huruf kecil ょ menyatu dengan き menjadi kyo. Huruf う memanjangkan bunyi o."],
    ["Pilih hiragana untuk kata gakkō (sekolah).","がっこう","がこう","かっこう","がっこ","Bunyi g ditulis が, konsonan rangkap memakai っ dan bunyi ō panjang ditulis こう."],
    ["Huruf mana yang berbunyi nu?","ぬ","め","ね","れ","ぬ dibaca nu. Huruf yang mirip, め, dibaca me."],
    ["Bagaimana membaca しごと?","shigoto","shikoto","jigoto","shigodo","し = shi, ご = go dan と = to. しごと berarti pekerjaan."],
    ["Pilih penulisan hiragana untuk densha (kereta listrik).","でんしゃ","てんしゃ","でんしや","でんちゃ","でん diikuti しゃ dengan ゃ kecil menghasilkan bunyi densha."],
    ["Pilih penulisan yang benar untuk byōin (rumah sakit).","びょういん","びよういん","ひょういん","びょいん","びょう memakai ょ kecil. びよういん dengan よ besar berarti salon kecantikan."],
  ]),
  ...group("Katakana", [
    ["Bagaimana menulis kata basu (bus) dalam katakana?","バス","パス","ハス","バシ","バ dibaca ba dan ス dibaca su. パ memakai lingkaran kecil dan berbunyi pa."],
    ["Apa arti ヘルメット?","Helm","Sepatu","Kacamata","Sarung tangan","ヘルメット dibaca herumetto. Huruf ッ kecil menggandakan bunyi t."],
    ["Katakana mana yang dibaca shi?","シ","ツ","ソ","ン","シ dibaca shi, sedangkan ツ dibaca tsu. Perhatikan arah guratan panjangnya."],
    ["Pilih katakana untuk kōhī (kopi).","コーヒー","コヒー","コーヒ","ゴーヒー","Tanda ー memanjangkan vokal sebelumnya. Kedua vokal panjang perlu ditulis."],
    ["Apa arti ドライバー dalam daftar perkakas bengkel?","Obeng","Palu","Gergaji","Tang","Dalam konteks perkakas, ドライバー berarti obeng. Dalam konteks kendaraan bisa berarti pengemudi."],
    ["Bagaimana menulis Indonesia dalam katakana?","インドネシア","インドネジア","インドナシア","イソドネシア","Urutan bunyinya イ・ン・ド・ネ・シ・ア. Gunakan ン untuk bunyi n."],
  ]),
  ...group("Kosakata dan salam", [
    ["Saat pertama kali bertemu instruktur pada pagi hari, salam mana yang sesuai?","おはようございます","おやすみなさい","いただきます","ただいま","おはようございます adalah salam pagi yang sopan. おやすみなさい diucapkan menjelang tidur."],
    ["Apa arti あぶない saat seseorang memperingatkan rekan kerja?","Awas, bahaya!","Sudah selesai.","Terima kasih.","Selamat datang.","危ない（あぶない）berarti berbahaya dan dapat dipakai sebagai seruan peringatan."],
    ["Pilih kata yang berarti pabrik.","こうじょう","こうえん","がっこう","かいぎしつ","工場（こうじょう）berarti pabrik. 公園（こうえん）berarti taman."],
    ["Anda belum mengerti penjelasan. Bagaimana meminta instruktur mengulanginya?","もういちど おねがいします。","おさきに しつれいします。","はじめまして。","わかりました。","もう一度（もういちど）berarti sekali lagi. おねがいします membuat permintaan lebih sopan."],
    ["Apa arti おもい dalam kalimat この にもつは おもいです。?","Berat","Ringan","Baru","Murah","重い（おもい）berarti berat. Lawan katanya 軽い（かるい）, ringan."],
    ["Ketika pulang lebih dahulu dari tempat kerja, apa yang Anda ucapkan kepada rekan yang masih bekerja?","おさきに しつれいします。","いってらっしゃい。","おかえりなさい。","ごちそうさまでした。","お先に失礼します（おさきにしつれいします）dipakai untuk berpamitan saat pulang lebih dahulu."],
  ]),
  ...group("Angka dan waktu", [
    ["いま、しちじはんです。 Jam berapa sekarang?","07.30","04.30","07.15","08.30","七時（しちじ）berarti pukul tujuh. 半（はん）menambahkan setengah jam."],
    ["Pilih cara membaca 300 yen.","さんびゃくえん","さんひゃくえん","さんぴゃくえん","さんぜんえん","三百（さんびゃく）memakai perubahan bunyi ひ menjadi び. 円（えん）berarti yen."],
    ["せんえんの ほんを にさつ かいます。 Berapa total harga jika setiap buku seharga 1.000 yen?","2.000 yen","1.000 yen","3.000 yen","1.200 yen","二冊（にさつ）berarti dua buku. Dua buku masing-masing 1.000 yen berharga 2.000 yen."],
    ["Bagaimana membaca tanggal 4 dalam bahasa Jepang?","よっか","よんにち","よっつ","いつか","四日（よっか）adalah tanggal empat. いつか adalah tanggal lima."],
    ["きょうは きんようびです。あしたは なんようびですか。","どようび","にちようび","もくようび","げつようび","Hari ini Jumat, 金曜日（きんようび）. Besok Sabtu, 土曜日（どようび）."],
    ["はちじから じゅういちじまで はたらきます。 Berapa lama bekerja?","3 jam","2 jam","4 jam","11 jam","から menandai awal dan まで menandai akhir. Dari pukul 8 hingga 11 lamanya 3 jam."],
  ]),
  ...group("Tata bahasa dasar", [
    ["Lengkapi kalimat dengan penanda topik. わたし（　）じっしゅうせいです。","は","を","に","で","Partikel は dibaca wa ketika menandai topik. Artinya saya peserta magang."],
    ["Pilih partikel objek. まいあさ みず（　）のみます。","を","に","へ","が","水（みず）adalah benda yang diminum. Partikel を menandai objek langsung dari 飲みます（のみます）."],
    ["Pilih partikel tempat berlangsungnya kegiatan. こうじょう（　）はたらきます。","で","を","へ","の","Partikel で menandai lokasi kegiatan. Kalimat ini berarti saya bekerja di pabrik."],
    ["Pilih bentuk yang berarti kemarin saya tidak bekerja. きのう、（　）。","はたらきませんでした","はたらきません","はたらきました","はたらきます","きのう berarti kemarin. Bentuk sopan negatif lampau dari 働きます（はたらきます）adalah はたらきませんでした."],
    ["Lengkapi kalimat kepemilikan. これは わたし（　）かばんです。","の","に","で","を","の menghubungkan pemilik dengan benda. わたしの かばん berarti tas saya."],
    ["つくえの うえに ほんが（　）。 Pilih kata untuk menyatakan keberadaan buku.","あります","います","いきます","きます","Benda mati seperti 本（ほん）memakai あります. Orang dan hewan memakai います."],
  ]),
];
