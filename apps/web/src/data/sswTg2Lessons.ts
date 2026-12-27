import cases from "./sswTg2Cases.json";
import readings from "./sswTg2Readings.json";

const dictionary: Record<string,string> = readings;
const contextual: Record<string,Record<string,string>> = {
  探:{探す:"さが"}, 方:{光の方:"ほう",明け方:"がた"}, 明:{明け:"あ"},
  外:{外れ:"はず"}, 下:{下が:"さ",下げ:"さ"}, 空:{空き:"あ"}, 混:{混じ:"ま"},
  分:{分げ:"ぶん"}, 重:{重み:"おも"}, 花:{切り花:"ばな"}, 数:{数え:"かぞ",数か:"すう"},
  一:{一つ:"ひと"}, 遅:{遅い:"おそ"}, 群:{群れ:"む"},
};

export function tgReading(text:string, kanji:string) {
  const variants = contextual[kanji];
  if (variants) {
    for (const phrase of Object.keys(variants)) {
      if (text.includes(phrase)) return variants[phrase];
    }
  }
  return dictionary[kanji];
}
import { manualUrl, type TgSector } from "./sswTg2";

type Lesson = [term:string, concept:string, example:string];
const chapters:Record<TgSector,Lesson[]>={
  agriculture:[
    ["排水（はいすい）· Drainase","Pisahkan masalah fisik dan kimia tanah. Genangan mengarahkan pemeriksaan ke aliran air dan lapisan padat. pH mengukur keasaman, sedangkan EC membantu memperkirakan kadar garam terlarut.","Dua petak menerima hujan yang sama, tetapi hanya satu masih tergenang sore hari. Catat waktu surut tiap petak dan periksa saluran keluar sebelum mengubah pemupukan."],
    ["発芽率（はつがりつ）· Daya kecambah","Uji sebagian benih sebelum menanam dalam jumlah besar. Gunakan jumlah benih yang diuji sebagai pembagi. Pada tahap pembibitan, bandingkan cahaya dan kelembapan di beberapa titik baki.","Dari 80 benih, 68 berkecambah. Daya kecambah sampel adalah 68 ÷ 80 × 100% = 85%. Jika hanya tepi baki yang kering, periksa jangkauan penyiraman."],
    ["輪作（りんさく）· Rotasi tanaman","Susun riwayat tanaman menurut famili dan petak. Pergantian jenis sayur belum tentu mengganti famili. Untuk merencanakan pupuk, bedakan berat satu karung dari berat unsur yang terkandung di dalamnya.","Tomat dan terong sama-sama famili terung-terungan. Jika targetnya rotasi beda famili, pertimbangkan tanaman lain. Untuk latihan hitung, 20 kg pupuk dengan 10% nitrogen mengandung 2 kg nitrogen."],
    ["中干し（なかぼし）· Pengeringan tengah musim","Bedakan persiapan lahan dari pengelolaan air setelah tanam. Perataan membantu menyeragamkan kedalaman air. Untuk menilai waktu pengeringan tengah musim, bandingkan perkembangan anakan dengan target setempat.","Tim menghitung 18, 20, dan 22 batang pada tiga rumpun. Rata-ratanya 20 batang per rumpun. Bandingkan hasil itu dengan target varietas dan periksa titik lain sebelum mengambil keputusan."],
    ["乾燥（かんそう）· Pengeringan","Amati kematangan malai untuk merencanakan panen. Setelah panen, catat waktu tunggu dan hasil pengukuran kadar air. Pisahkan catatan pengeringan dari hasil pengupasan sekam.","Dua lot selesai dikeringkan bersamaan. Jangan memakai satu hasil pengukuran untuk keduanya. Cocokkan nomor lot pada sampel, karung, dan catatan sawah."],
    ["誘引（ゆういん）· Pengarahan batang","Pilih tindakan sesuai bagian tanaman yang ingin dilindungi. Pembumbunan menutup umbi yang terbuka, penjarangan memberi ruang tumbuh, dan pengikatan mengarahkan batang ke penyangga.","Sulur mentimun menjalar di tanah meski jarak antarakar cukup. Periksa jaring dan posisi pengikat. Menjarangkan tanaman tidak mengarahkan sulur ke atas."],
    ["換気（かんき）· Ventilasi","Bandingkan suhu, kelembapan, dan waktu pengamatan. Periksa posisi sensor sebelum menafsirkan angka. Ventilasi membantu membuang panas, sedangkan tirai termal membantu menahan panas malam hari.","Termometer yang terkena matahari langsung menunjukkan 35 °C, sedangkan alat acuan terlindung menunjukkan 30 °C. Selisih 5 °C perlu ditelusuri melalui pemeriksaan posisi alat."],
    ["点滴灌水（てんてきかんすい）· Irigasi tetes","Ukur debit tiap keluaran selama durasi yang sama. Bedakan aliran air, kepekatan larutan, dan jadwal penyiraman. Ketiganya memerlukan pemeriksaan berbeda.","Dalam satu menit, tiga penetes menghasilkan 40, 39, dan 12 mL. Periksa penetes ketiga lebih dahulu. Memperpanjang semua jadwal juga menambah air di titik lain."],
    ["摘果（てきか）· Penjarangan buah","Hitung buah per cabang dan perhatikan beban serta cahaya di bagian dalam tajuk. Penjarangan mengurangi jumlah buah, pemangkasan mengatur cabang, dan penyangga membantu menahan beban.","Cabang melengkung tetapi jumlah buah sudah sesuai target kebun. Periksa kebutuhan penyangga sebelum memutuskan mengurangi jumlah buah lagi."],
    ["選果（せんか）· Sortasi buah","Cocokkan alat dengan kriteria pembeli. Diameter diperiksa dengan pengukur ukuran, padatan terlarut dengan refraktometer, dan berat bersih dengan timbangan setelah mengurangi tara.","Kotak penuh berbobot 8,4 kg dan kotak kosong 0,4 kg. Berat bersih 8 kg. Jika pembeli juga mensyaratkan diameter tertentu, lakukan pemeriksaan ukuran terpisah."],
    ["切り花（きりばな）· Bunga potong","Baca spesifikasi panjang batang, warna, tingkat bukaan kuncup, dan isi per ikat secara terpisah. Gunakan contoh standar agar hasil antartim konsisten.","Pesanan 12 ikat berisi masing-masing 10 tangkai memerlukan 120 tangkai yang sesuai kelas. Walau totalnya 120, ikat berisi 9 dan 11 tangkai harus disusun ulang."],
    ["作業前点検（さぎょうまえてんけん）· Pemeriksaan sebelum kerja","Sebelum membagi pekerjaan, tinjau kondisi alat dan jalur orang serta kendaraan. Minta pekerja mengulangi prosedur yang dijelaskan. Catat masalah yang belum selesai untuk sif berikutnya.","Pelindung mesin belum terpasang. Jangan mulai mengoperasikannya. Sampaikan identitas alat, lokasi, kondisi pelindung, dan status penghentian kepada penanggung jawab."],
  ],
  livestock:[
    ["乳量（にゅうりょう）· Produksi susu","Pisahkan total susu kelompok dari rata-rata per sapi yang diperah. Gunakan periode yang sama dan cocokkan nomor individu sebelum menilai perubahan produksi.","Kemarin 12 sapi menghasilkan 240 L, hari ini 10 sapi menghasilkan 210 L. Rata-rata naik dari 20 menjadi 21 L per ekor meskipun total turun."],
    ["牛床（ぎゅうしょう）· Tempat istirahat sapi","Saat memeriksa kandang, bedakan tempat berbaring, area makan, jalur berjalan, dan bak minum. Catat lokasi setiap temuan agar tim dapat memeriksa hasil perbaikan.","Alas di dua petak dekat bak minum selalu basah. Ganti alas yang basah sesuai prosedur, catat nomor petak dan laporkan kemungkinan kebocoran untuk diperiksa."],
    ["増体量（ぞうたいりょう）· Pertambahan bobot","Kurangi bobot awal dari bobot akhir, lalu bagi dengan jumlah hari yang berlalu. Pastikan timbangan kosong menunjukkan nol dan identitas ternak sama.","Bobot naik dari 280 menjadi 304 kg dalam 30 hari. Pertambahan rata-rata adalah 24 ÷ 30 = 0,8 kg per hari."],
    ["乾物（かんぶつ）· Bahan kering","Dua lot dengan bobot segar sama dapat memiliki jumlah bahan kering berbeda. Kalikan bobot segar dengan persentase bahan kering. Untuk rencana stok, samakan satuan stok dan pemakaian.","Seratus kilogram hijauan dengan kadar air 70% mengandung 30 kg bahan kering. Lot kedua dengan kadar air 60% mengandung 40 kg bahan kering pada bobot segar yang sama."],
    ["離乳（りにゅう）· Penyapihan","Hubungkan catatan anak dengan induk, tanggal kelahiran, waktu penyapihan, dan nomor kandang. Bedakan jumlah lahir dan jumlah yang berhasil disapih.","Induk A melahirkan 12 anak dan 10 disapih. Induk B melahirkan 10 anak dan 9 disapih. Bandingkan persentase 83,3% dan 90% hanya jika tidak ada pemindahan anak antarinduk."],
    ["肥育（ひいく）· Penggemukan","Bandingkan luas efektif per ekor dan kondisi alat pakan serta minum. Saat merekap ternak, masukkan perpindahan masuk dan keluar sebelum menyimpulkan ada selisih.","Kandang mulai dengan 40 ekor, menerima 6 dan mengirim 9. Saldo catatan adalah 37 ekor. Jika hitungan fisik berbeda, periksa ulang per petak dan cocokkan bukti perpindahan."],
    ["産卵率（さんらんりつ）· Tingkat produksi telur","Untuk produksi harian, bagi jumlah telur dengan jumlah ayam petelur yang dipelihara hari itu. Hitung persentase retak terhadap jumlah telur yang diperiksa.","Dari 200 ayam diperoleh 160 telur dan 8 di antaranya retak. Tingkat produksi 80%, sedangkan tingkat retak 8 ÷ 160 × 100% = 5%."],
    ["飼料要求率（しりょうようきゅうりつ）· Rasio konversi pakan","Gunakan pakan yang dikonsumsi dan pertambahan bobot kelompok pada periode yang sama. Ambil sampel bobot dari beberapa zona agar pengukuran tidak hanya mewakili ayam dekat pintu.","Jika kelompok mengonsumsi 180 kg pakan dan total bobotnya bertambah 120 kg, rasio konversi pakan adalah 1,5 kg pakan per kg pertambahan bobot."],
    ["観察（かんさつ）· Pengamatan","Laporkan fakta yang dapat diamati. Sertakan identitas hewan, waktu, lokasi, dan perbedaan dari kebiasaan sebelumnya. Hindari menebak diagnosis.","Contoh laporan yang bisa diperiksa kembali adalah “Pukul 08.00, sapi 12 berjalan dengan langkah kanan lebih pendek dari kiri di lorong B.” Teruskan temuan ke penanggung jawab."],
    ["衛生管理（えいせいかんり）· Pengelolaan kebersihan","Pisahkan jalur orang dan perlengkapan menurut zona kandang. Gunakan buku masuk, penanda alat, dan jadwal pemeriksaan fasilitas sesuai prosedur peternakan.","Sikat bertanda kandang A ditemukan di kandang B. Pisahkan dari alat siap pakai, laporkan lokasi temuan dan ikuti prosedur setempat sebelum alat digunakan kembali."],
    ["退避経路（たいひけいろ）· Jalur menghindar","Periksa ruang gerak pekerja, kondisi pengunci pagar, dan penerangan sebelum memindahkan ternak. Sepakati siapa pemberi isyarat dan bagaimana memberi tanda berhenti.","Jika tumpukan karung menutup jalur menghindar, tunda pemindahan sampai jalur aman. Minta tim menunjukkan jalur yang akan digunakan sebelum melanjutkan."],
    ["引き継ぎ（ひきつぎ）· Serah terima","Pisahkan jadwal rencana dari catatan jam kerja aktual. Pada serah terima, tetapkan tugas, penanggung jawab, batas waktu, dan cara melaporkan hasil.","Dua petugas dijadwalkan istirahat bersamaan, padahal pos penerimaan harus dijaga. Bahas penyesuaian giliran bersama tim dan catat siapa yang menjaga pos pada setiap interval."],
  ],
};
const math:Lesson[]=[
  ["在庫（ざいこ）· Persediaan","Stok akhir = stok awal + penerimaan − pemakaian. Untuk menghitung perubahan bersih, kurangi pemakaian dari penerimaan. Jangan tambahkan penerimaan hari pertama lagi di hari kedua.","Awal 120 kg, masuk 30 kg, dipakai 20 kg per hari. Sisa hari pertama 130 kg. Tanpa kiriman baru, akhir hari kedua tersisa 110 kg."],
  ["合格率（ごうかくりつ）· Persentase lolos","Pisahkan kelompok yang lolos, ditahan, dan tidak memenuhi standar. Bagi jumlah lolos dengan total yang diperiksa, lalu kalikan 100%.","Dari 500 unit, 20 tidak sesuai dan 30 masih ditahan. Saat ini 450 lolos atau 90%. Bila seluruh unit yang ditahan kemudian lolos, hasilnya menjadi 480 unit."],
  ["人時（にんじ）· Jam-orang","Total jam-orang = jumlah pekerja × jam per orang jika durasinya sama. Bedakan hasil tim per jam dari hasil setiap pekerja per jam.","Empat pekerja menyelesaikan 120 tugas dalam tiga jam. Tim menghasilkan 40 tugas per jam. Dengan laju sama, tiap pekerja menghasilkan 10 tugas per jam."],
  ["積載量（せきさいりょう）· Kapasitas angkut","Bagi jumlah kotak dengan kapasitas kendaraan. Hasil bulat ke bawah menunjukkan perjalanan penuh. Jika ada sisa, tambahkan satu perjalanan untuk memperoleh jumlah minimum.","Untuk 53 kotak dan kapasitas 12, empat perjalanan penuh membawa 48 kotak. Lima kotak terakhir memerlukan perjalanan kelima dengan tujuh tempat kosong."],
];

export function tgLessons(sector:TgSector){
  const work=cases[sector].map(({title,rows,manual,page},i)=>({
    title,content:chapters[sector][i],packs:[i],rows,
    source:{url:manualUrl(manual),page},
  }));
  return [...work,...math.map((content,i)=>({
    title:["Mutasi stok","Pemeriksaan mutu","Produktivitas tim","Pengiriman"][i],content,
    packs:[12+2*i,13+2*i],rows:[] as string[][],source:null,
  }))];
}
