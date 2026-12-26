import type { SswSectorId } from "./sswKaigoData";

// Original case, Indonesian translation, preferred action, three alternatives, rationale.
type Case = [string,string,string,string,string,string,string];
export const cases:Record<SswSectorId,Case[]> = {
 hotel:[
 ["予約した部屋と違うとお客様に言われました。まずどうしますか。","Tamu mengatakan tipe kamar berbeda dari pesanannya. Apa langkah pertama?","予約内容を一緒に確認する · Periksa reservasi bersama","追加料金を請求する · Tagih biaya tambahan","予約を取り消す · Batalkan reservasi","別の部屋を約束する · Janjikan kamar lain","Cocokkan tipe kamar dan bukti pemesanan sebelum menawarkan solusi yang tersedia."],
 ["チェックイン前に荷物を預かりました。取り違えを防ぐには？","Bagaimana mencegah koper tertukar sebelum check-in?","番号札と引換券を使う · Gunakan label dan tanda terima bernomor","色だけ覚える · Ingat warnanya","入口に並べる · Susun di pintu","大きさで分ける · Kelompokkan berdasarkan ukuran","Nomor yang sama pada koper dan tanda terima menghubungkan barang dengan penitipnya."],
 ["朝食付きの予約に朝食代が加算されています。会計前に何を確認しますか。","Ada biaya sarapan pada paket termasuk sarapan. Apa yang diperiksa sebelum pembayaran?","プランと利用人数 · Paket dan jumlah pengguna","部屋の眺望 · Pemandangan","鍵の色 · Warna kunci","清掃時間 · Waktu pembersihan","Bandingkan jumlah porsi yang termasuk dalam paket dengan penggunaan aktual untuk mendeteksi tagihan ganda."],
 ["宿泊後に部屋で腕時計を見つけました。どうしますか。","Arloji ditemukan di kamar setelah tamu keluar. Apa tindakan yang tepat?","場所と時刻を記録して担当者に渡す · Catat lokasi dan waktu lalu serahkan ke petugas","次の客に聞く · Tanya tamu berikutnya","そのままにする · Biarkan di kamar","写真を公開する · Unggah foto ke publik","Catatan penemuan membantu petugas menelusuri pemilik tanpa menyebarkan informasi tamu."],
 ["駅への送迎を希望するお客様に、出発前に何を確認しますか。","Apa yang dikonfirmasi untuk layanan antar ke stasiun?","出発時刻と人数 · Jam berangkat dan jumlah orang","寝具の色 · Warna seprai","朝食の感想 · Pendapat tentang sarapan","宿泊履歴だけ · Hanya riwayat menginap","Jadwal dan jumlah penumpang menentukan ketersediaan kursi kendaraan."],
 ],
 kaigo:[
 ["利用者が自分で上着を着たいと言いました。どう支援しますか。","Pengguna ingin memakai jaket sendiri. Bagaimana mendukungnya?","見守り、必要な所だけ手伝う · Dampingi dan bantu seperlunya","全部代わりにする · Kerjakan semuanya","希望を無視する · Abaikan keinginan","急がせる · Desak agar cepat","Beri kesempatan menggunakan kemampuan yang masih dimiliki. Tanyakan bagian yang memerlukan bantuan."],
 ["利用者の部屋に入る前にどうしますか。","Apa yang dilakukan sebelum masuk kamar pribadi dalam kunjungan rutin?","ノックして返事を待つ · Ketuk dan tunggu jawaban","黙って入る · Masuk diam-diam","ドアを開けたままにする · Biarkan terbuka","ほかの利用者を呼ぶ · Panggil penghuni lain","Kamar adalah ruang pribadi. Beri tahu kedatangan dan tunggu izin."],
 ["記録に書く客観的な情報はどれですか。","Kalimat mana yang berisi pengamatan objektif?","昼食を半分残した · Menyisakan setengah makan siang","わがままだ · Egois","たぶん退屈だ · Mungkin bosan","やる気がないと思う · Sepertinya malas","Jumlah makanan yang tersisa dapat diamati. Tiga pilihan lain menilai sifat atau menebak perasaan."],
 ["利用者がレクリエーションに参加したくないと言いました。どうしますか。","Pengguna tidak ingin mengikuti kegiatan rekreasi. Apa respons yang tepat?","希望を聞き別の過ごし方を相談する · Tanyakan keinginan dan bahas alternatif","参加を強制する · Paksa ikut","叱る · Marahi","全員に理由を発表する · Umumkan alasannya","Menghormati pilihan berarti memberi kesempatan menentukan kegiatan tanpa tekanan."],
 ["利用者の話が聞き取れませんでした。どうしますか。","Ucapan pengguna kurang terdengar. Bagaimana merespons?","もう一度お願いします · Mohon ulangi","聞いたふりをする · Pura-pura mendengar","話題を変える · Ganti topik","推測して記録する · Catat tebakan","Permintaan mengulang secara sopan mencegah salah memahami kebutuhan."],
 ],
 agriculture:[
 ["品種の違う苗を同じ日に植えます。混同を防ぐには？","Dua varietas ditanam hari yang sama. Bagaimana mencegah kekeliruan?","区画ごとに品種名を表示する · Labeli varietas per petak","日付だけ書く · Tulis tanggal saja","札を全部外す · Lepas semua label","苗を混ぜる · Campur bibit","Kedua varietas memiliki tanggal tanam sama sehingga identitas varietas perlu dicatat per petak."],
 ["収穫したトマトを大きさ別に分けます。何を使いますか。","Tomat disortir menurut ukuran diameter. Apa alat yang sesuai?","選別用のゲージ · Pengukur diameter","温度計 · Termometer","時計 · Jam","雨量計 · Pengukur hujan","Pengukur diameter memungkinkan hasil dibandingkan dengan ambang kelas ukuran."],
 ["畑ごとの収量を比べたいですが、面積が違います。何を比べますか。","Bagaimana membandingkan produktivitas lahan berbeda luas?","単位面積当たりの収量 · Hasil per satuan luas","箱の色 · Warna kotak","収穫の曜日 · Hari panen","総重量だけ · Berat total saja","Bagi berat hasil dengan luas masing-masing agar ukuran lahan tidak mengacaukan perbandingan."],
 ],
 livestock:[
 ["牛の個体別の記録を更新します。何を照合しますか。","Sebelum memperbarui catatan individu sapi, apa yang dicocokkan?","耳標の番号 · Nomor tanda telinga","毛色だけ · Warna bulu saja","牛舎の色 · Warna kandang","作業者の年齢 · Usia pekerja","Nomor identitas membedakan dua sapi yang memiliki penampilan serupa."],
 ["朝と夕方の乳量を別々に記録する目的は？","Mengapa mencatat hasil susu pagi dan sore secara terpisah?","時間帯ごとの変化を見る · Menilai perubahan per waktu","牛の品種を変える · Mengubah ras","牛舎を広げる · Memperluas kandang","年齢を決める · Menentukan umur","Catatan per waktu menunjukkan perubahan yang tidak terlihat dari total harian saja."],
 ["飼料の在庫が帳簿と合いません。まずどうしますか。","Stok pakan berbeda dari catatan. Langkah awal?","再計量し入出庫記録を確認する · Timbang ulang dan periksa mutasi","記録を消す · Hapus catatan","量を推測する · Tebak jumlah","差を無視する · Abaikan selisih","Periksa pengukuran dan transaksi sebelum membuat koreksi stok."],
 ],
 food:[
 ["同じ日に作った製品の製造単位を区別するには？","Apa pembeda batch produk yang dibuat pada hari yang sama?","ロット番号 · Nomor lot","曜日 · Hari","工場名だけ · Hanya nama pabrik","箱の大きさ · Ukuran kotak","Nomor lot membedakan kelompok produksi sehingga riwayatnya bisa ditelusuri."],
 ["袋込みで重さを量ります。中身だけの重さを出すには？","Bagaimana menentukan berat bersih produk yang ditimbang bersama kemasan?","袋の重さを引く · Kurangi berat kemasan","袋の重さを足す · Tambah berat kemasan","二倍にする · Kalikan dua","袋の数で割る · Bagi jumlah kantong","Berat bersih sama dengan berat kotor dikurangi tara."],
 ["ラベルの商品名が中身と違います。どうしますか。","Label tidak sesuai dengan isi produk. Apa tindakan pertama?","出荷を止めて担当者に報告する · Tahan pengiriman dan laporkan","そのまま出荷する · Tetap kirim","名前を消すだけ · Hapus nama saja","別の箱に隠す · Sembunyikan di kotak lain","Tahan produk yang tidak sesuai agar penanggung jawab bisa memeriksa cakupan kesalahan."],
 ],
 restaurant:[
 ["注文を聞いた後、聞き間違いを防ぐには？","Bagaimana menghindari salah dengar ketika menerima pesanan?","品名と数を復唱する · Ulangi menu dan jumlah","すぐ席を離れる · Segera pergi","人気商品に変える · Ganti dengan menu populer","数を推測する · Tebak jumlah","Mengulangi rincian memberi pelanggan kesempatan mengoreksi sebelum pesanan masuk dapur."],
 ["お客様が別々に支払いたいと言いました。何を確認しますか。","Pelanggan ingin membayar terpisah. Apa yang perlu dipastikan?","各自の注文と支払額 · Pesanan dan tagihan masing-masing","全員の住所 · Alamat semua orang","来店手段 · Moda transportasi","席の色 · Warna kursi","Cocokkan pesanan tiap orang dengan jumlah yang dibayar agar tidak ada item terlewat atau tertagih dua kali."],
 ["料理を下げてよいか分かりません。何と聞きますか。","Bagaimana meminta izin mengangkat piring tamu?","お下げしてもよろしいですか · Bolehkah saya angkat?","何名様ですか · Berapa orang?","ご予約はありますか · Ada reservasi?","お持ち帰りですか · Untuk dibawa pulang?","お下げする berarti mengangkat peralatan makan, sedangkan よろしいですか meminta izin."],
 ],
};
