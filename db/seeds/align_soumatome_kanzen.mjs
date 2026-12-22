#!/usr/bin/env node
/**
 * AI Sensei — Nihongo Sou Matome & Shin Kanzen Master Alignment Pipeline
 *
 * 1. Rebalances the 2,384 Kanji across JLPT N5–N1 using Kyōiku Grade (1–6, 8)
 *    + Newspaper Frequency + textbook N5/N4 core kanji so each level matches
 *    Nihongo Sou Matome & Shin Kanzen Master progression:
 *      - N5: ~120 Kanji (Sou Matome N5 target: 110–120)
 *      - N4: ~240 Kanji (Sou Matome / Kanzen Master N4 target: 200–250)
 *      - N3: ~480 Kanji (Sou Matome / Kanzen Master N3 target: 450–500)
 *      - N2: ~740 Kanji (Sou Matome N2 = 739 kanji, Kanzen Master N2 = 700+)
 *      - N1: ~804 Kanji (Advanced Joyo + Jinmeiyou; Total = 2,384 unique Kanji)
 *
 * 2. Expands Kotoba (Goi) per level by merging:
 *    - stephenmk/yomitan-jlpt-vocab (original_data/n5..n1.csv)
 *    - Curated Sou Matome & Shin Kanzen Master high-impact Goi packs:
 *      * N5: Daily-life & essential Katakana/signage vocabulary
 *      * N4: Workplace, daily suru-verbs & core adverbs
 *      * N3: Compound verbs (複合動詞) & Onomatopoeia (擬音語・擬態語)
 *      * N2: Business/News compound verbs & Idioms (慣用句)
 *      * N1: Yojijukugo (四字熟語) & formal written verbs/expressions
 *
 * Usage:
 *   node db/seeds/align_soumatome_kanzen.mjs
 */

import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.resolve("apps/web/public/data");

// Essential Sou Matome N5 / textbook everyday kanji often placed in N4 by KANJIDIC2
const SOU_MATOME_N5_CORE = new Set(
  Array.from(
    "一二三四五六七八九十百千万上下左右中大小長高安新古多少早明好白赤青黒" +
      "日月火水木金土年時分半今先来週毎午前後朝昼夜春夏秋冬" +
      "人男女父母兄姉弟妹子友私名体目口耳手足力心気元気" +
      "山川田林森木花草竹空天気雨雪風海魚肉茶飯酒水" +
      "国京都市町村駅道店社学校先生室図書館病院薬銀行郵便局公園" +
      "車電車飛行機自転車門窓家屋部屋" +
      "見聞話読書いて食飲買売行来出入立座歩走起寝休働作使持待送貸借洗着乗降" +
      "言思知教習始終問答試験漢語文英語音楽歌画写真料理味色" +
      "何誰方物事所間外内前後北南東西"
  )
);

const CURATED_GOI_PACKS = {
  5: [
    // Daily life, signage & essential katakana (Sou Matome N5 style)
    { w: "コンビニ", r: "こんびに", ro: "konbini", pos: ["n"], en: ["convenience store"], id: ["minimarket 24 jam", "konbini"], exJa: "家の近くにコンビニがあります。", exRd: "いえのちかくにこんびにがあります。", exId: "Di dekat rumah ada konbini." },
    { w: "スーパー", r: "すーぱー", ro: "suupaa", pos: ["n"], en: ["supermarket"], id: ["supermarket"], exJa: "スーパーで野菜を買います。", exRd: "すーぱーでやさいをかいます。", exId: "Saya membeli sayur di supermarket." },
    { w: "アルバイト", r: "あるばいと", ro: "arubaito", pos: ["n", "vs"], en: ["part-time job"], id: ["kerja paruh waktu"], exJa: "週末にカフェでアルバイトをしています。", exRd: "しゅうまつにかふぇであるばいとをしています。", exId: "Saya kerja paruh waktu di kafe pada akhir pekan." },
    { w: "スマホ", r: "すまほ", ro: "sumaho", pos: ["n"], en: ["smartphone"], id: ["ponsel pintar", "smartphone"], exJa: "スマホで地図を見ます。", exRd: "すまほでちずをみます。", exId: "Saya melihat peta di smartphone." },
    { w: "パソコン", r: "ぱそこん", ro: "pasokon", pos: ["n"], en: ["personal computer", "laptop"], id: ["komputer pribadi", "laptop"], exJa: "毎日パソコンで仕事します。", exRd: "まいにちぱそこんでしごとします。", exId: "Setiap hari saya bekerja dengan komputer." },
    { w: "メール", r: "めーる", ro: "meeru", pos: ["n", "vs"], en: ["email"], id: ["surel", "email"], exJa: "先生にメールを送りました。", exRd: "せんせいにめーるをおくりました。", exId: "Saya sudah mengirim email kepada guru." },
    { w: "アプリ", r: "あぷり", ro: "apuri", pos: ["n"], en: ["mobile app"], id: ["aplikasi"], exJa: "日本語のアプリで勉強します。", exRd: "にほんごのあぷりでべんきょうします。", exId: "Saya belajar menggunakan aplikasi bahasa Jepang." },
    { w: "エアコン", r: "えあこん", ro: "eakon", pos: ["n"], en: ["air conditioner"], id: ["AC", "pendingin ruangan"], exJa: "暑いのでエアコンをつけました。", exRd: "あついのでえあこんをつけました。", exId: "Karena panas, saya menyalakan AC." },
    { w: "レシート", r: "れしーと", ro: "reshiito", pos: ["n"], en: ["receipt"], id: ["struk belanja"], exJa: "レシートをください。", exRd: "れしーとをください。", exId: "Tolong berikan struknya." },
    { w: "クレジットカード", r: "くれじっとかーど", ro: "kurejitto kaado", pos: ["n"], en: ["credit card"], id: ["kartu kredit"], exJa: "クレジットカードで払えますか。", exRd: "くれじっとかーどではらえますか。", exId: "Apakah bisa bayar dengan kartu kredit?" },
    { w: "パスポート", r: "ぱすぽーと", ro: "pasupooto", pos: ["n"], en: ["passport"], id: ["paspor"], exJa: "パスポートを忘れないでください。", exRd: "ぱすぽーとをわすれないでください。", exId: "Jangan sampai lupa paspor." },
    { w: "スーツケース", r: "すーつけーす", ro: "suutsukeesu", pos: ["n"], en: ["suitcase"], id: ["koper"], exJa: "重いスーツケースを運びます。", exRd: "おもいすーつけーすをはこびます。", exId: "Saya mengangkat koper yang berat." },
    { w: "ゴミ箱", r: "ごみばこ", ro: "gomibako", pos: ["n"], en: ["trash can", "garbage bin"], id: ["tempat sampah"], exJa: "ゴミはゴミ箱に捨ててください。", exRd: "ごみはごみばこにすててください。", exId: "Tolong buang sampah ke tempat sampah." },
    { w: "横断歩道", r: "おうだんほどう", ro: "oudanhodou", pos: ["n"], en: ["crosswalk", "pedestrian crossing"], id: ["zebra cross", "penyeberangan pejalan kaki"], exJa: "横断歩道を渡ります。", exRd: "おうだんほどうをわたります。", exId: "Saya menyeberang di zebra cross." },
    { w: "改札口", r: "かいさつぐち", ro: "kaisatsuguchi", pos: ["n"], en: ["ticket gate"], id: ["gerbang tiket stasiun"], exJa: "改札口の前で会いましょう。", exRd: "かいさつぐちのまえであいましょう。", exId: "Mari bertemu di depan gerbang tiket." },
    { w: "定期券", r: "ていきけん", ro: "teikiken", pos: ["n"], en: ["commuter pass"], id: ["kartu langganan kereta/bus"], exJa: "駅で定期券を買いました。", exRd: "えきでていきけんをかいました。", exId: "Saya membeli kartu langganan di stasiun." },
    { w: "割引", r: "わりびき", ro: "waribiki", pos: ["n"], en: ["discount"], id: ["diskon", "potongan harga"], exJa: "学生割引がありますか。", exRd: "がくせいわりびきがありますか。", exId: "Apakah ada diskon pelajar?" },
    { w: "税込", r: "ぜいこみ", ro: "zeikomi", pos: ["n"], en: ["tax included"], id: ["termasuk pajak"], exJa: "この値段は税込です。", exRd: "このねだんはぜいこみです。", exId: "Harga ini sudah termasuk pajak." },
    { w: "領収書", r: "りょうしゅうしょ", ro: "ryoushuusho", pos: ["n"], en: ["official receipt"], id: ["kuitansi resmi"], exJa: "領収書をお願いします。", exRd: "りょうしゅうしょをおねがいします。", exId: "Tolong buatkan kuitansi." },
    { w: "賞味期限", r: "しょうみきげん", ro: "shoumikigen", pos: ["n"], en: ["best-before date"], id: ["tanggal kedaluwarsa (rasa terbaik)"], exJa: "パンの賞味期限を確認します。", exRd: "ぱんのしょうみきげんをかくにんします。", exId: "Saya memeriksa tanggal kedaluwarsa roti." },
    { w: "営業時間", r: "えいぎょうじかん", ro: "eigyoujikan", pos: ["n"], en: ["business hours"], id: ["jam operasional", "jam buka"], exJa: "この店の営業時間は9時から21時です。", exRd: "このみせのえいぎょうじかんはくじからにじゅういちじです。", exId: "Jam buka toko ini dari pukul 9 sampai 21." },
    { w: "定休日", r: "ていきゅうび", ro: "teikyuubi", pos: ["n"], en: ["regular holiday", "closing day"], id: ["hari libur tetap toko"], exJa: "水曜日は定休日です。", exRd: "すいようびはていきゅうびです。", exId: "Hari Rabu adalah hari tutup tetap." },
    { w: "キャンセル", r: "きゃんせる", ro: "kyanseru", pos: ["n", "vs"], en: ["cancellation"], id: ["pembatalan", "cancel"], exJa: "ホテルの予約をキャンセルしました。", exRd: "ほてるのよやくをきゃんせるしました。", exId: "Saya membatalkan reservasi hotel." },
    { w: "充電", r: "じゅうでん", ro: "juuden", pos: ["n", "vs"], en: ["charging (battery)"], id: ["mengisi daya", "cas baterai"], exJa: "スマホを充電します。", exRd: "すまほをじゅうでんします。", exId: "Saya mengisi daya smartphone." },
    { w: "非常口", r: "ひじょうぐち", ro: "hijouguchi", pos: ["n"], en: ["emergency exit"], id: ["pintu keluar darurat"], exJa: "非常口の場所を確認してください。", exRd: "ひじょうぐちのばしょをかくにんしてください。", exId: "Tolong pastikan lokasi pintu darurat." },
    { w: "禁煙", r: "きんえん", ro: "kin'en", pos: ["n"], en: ["no smoking"], id: ["dilarang merokok"], exJa: "ここは禁煙席です。", exRd: "ここはきんえんせきです。", exId: "Ini adalah kursi bebas rokok." },
    { w: "無料", r: "むりょう", ro: "muryou", pos: ["n"], en: ["free of charge"], id: ["gratis"], exJa: "Wi-Fiは無料です。", exRd: "わいふぁいはむりょうです。", exId: "Wi-Fi-nya gratis." },
    { w: "有料", r: "ゆうりょう", ro: "yuuryou", pos: ["n"], en: ["paid", "fee-charging"], id: ["berbayar"], exJa: "レジ袋は有料です。", exRd: "れじぶくろはゆうりょうです。", exId: "Kantong plastik kasir berbayar." },
    { w: "駐輪場", r: "ちゅうりんじょう", ro: "chuurinjou", pos: ["n"], en: ["bicycle parking lot"], id: ["tempat parkir sepeda"], exJa: "駅の前に駐輪場があります。", exRd: "えきのまえにちゅうりんじょうがあります。", exId: "Di depan stasiun ada tempat parkir sepeda." },
    { w: "お弁当", r: "おべんとう", ro: "obentou", pos: ["n"], en: ["boxed lunch", "bento"], id: ["bekal makan siang", "bento"], exJa: "毎朝お弁当を作ります。", exRd: "まいあさおべんとうをつくります。", exId: "Setiap pagi saya membuat bekal." },
  ],
  4: [
    // Sou Matome / Kanzen Master N4 practical daily & workplace vocabulary + core adverbs
    { w: "問い合わせる", r: "といあわせる", ro: "toiawaseru", pos: ["v1"], en: ["to inquire", "to contact"], id: ["menanyakan", "menghubungi untuk informasi"], exJa: "電話で詳しく問い合わせました。", exRd: "でんわでくわしくといあわせました。", exId: "Saya menanyakan detailnya lewat telepon." },
    { w: "確認する", r: "かくにんする", ro: "kakunin suru", pos: ["vs"], en: ["to confirm", "to verify"], id: ["memastikan", "mengonfirmasi"], exJa: "出発前に時間を確認してください。", exRd: "しゅっぱつまえにじかんをかくにんしてください。", exId: "Tolong pastikan waktunya sebelum berangkat." },
    { w: "連絡する", r: "れんらくする", ro: "renraku suru", pos: ["vs"], en: ["to contact", "to get in touch"], id: ["menghubungi"], exJa: "着いたらすぐ連絡します。", exRd: "ついたらすぐれんらくします。", exId: "Begitu sampai saya akan segera menghubungi." },
    { w: "相談する", r: "そうだんする", ro: "soudan suru", pos: ["vs"], en: ["to consult", "to discuss"], id: ["berkonsultasi", "berdiskusi"], exJa: "進路について先生に相談しました。", exRd: "しんろについてせんせいにそうだんしました。", exId: "Saya berkonsultasi dengan guru soal rencana studi/karier." },
    { w: "遅刻する", r: "ちこくする", ro: "chikoku suru", pos: ["vs"], en: ["to be late", "to arrive late"], id: ["terlambat"], exJa: "電車が遅れて遅刻しました。", exRd: "でんしゃがおくれてちこくしました。", exId: "Karena kereta telat, saya terlambat." },
    { w: "欠席する", r: "けっせきする", ro: "kesseki suru", pos: ["vs"], en: ["to be absent"], id: ["absen", "tidak hadir"], exJa: "熱があるので授業を欠席します。", exRd: "ねつがあるのでじゅぎょうをけっせきします。", exId: "Karena demam, saya tidak hadir di kelas." },
    { w: "参加する", r: "さんかする", ro: "sanka suru", pos: ["vs"], en: ["to participate", "to join"], id: ["berpartisipasi", "ikut serta"], exJa: "地域のイベントに参加しました。", exRd: "ちいきのいべんとにさんかしました。", exId: "Saya ikut serta dalam acara lingkungan." },
    { w: "協力する", r: "きょうりょくする", ro: "kyouryoku suru", pos: ["vs"], en: ["to cooperate"], id: ["bekerja sama"], exJa: "みんなで協力して片付けましょう。", exRd: "みんなできょうりょくしてかたづけましょう。", exId: "Mari bekerja sama membereskannya." },
    { w: "応援する", r: "おうえんする", ro: "ouen suru", pos: ["vs"], en: ["to cheer", "to support"], id: ["mendukung", "menyemangati"], exJa: "友達の試合を応援します。", exRd: "ともだちのしあいをおうえんします。", exId: "Saya menyemangati pertandingan teman." },
    { w: "感動する", r: "かんどうする", ro: "kandou suru", pos: ["vs"], en: ["to be deeply moved"], id: ["terharu", "terkesan mendalam"], exJa: "その映画を見て感動しました。", exRd: "そのえいがをみてかんどうしました。", exId: "Saya terharu menonton film itu." },
    { w: "ほっとする", r: "ほっとする", ro: "hotto suru", pos: ["vs", "adv"], en: ["to feel relieved"], id: ["merasa lega"], exJa: "試験に合格してほっとしました。", exRd: "しけんにごうかくしてほっとしました。", exId: "Saya merasa lega setelah lulus ujian." },
    { w: "がっかりする", r: "がっかりする", ro: "gakkari suru", pos: ["vs", "adv"], en: ["to be disappointed"], id: ["kecewa"], exJa: "雨が降って旅行が中止になり、がっかりした。", exRd: "あめがふってりょこうがちゅうしになり、がっかりした。", exId: "Saya kecewa karena hujan membuat perjalanan batal." },
    { w: "わくわくする", r: "わくわくする", ro: "wakuwaku suru", pos: ["vs", "adv"], en: ["to be excited"], id: ["bersemangat", "tidak sabar"], exJa: "日本へ行くのをわくわくしています。", exRd: "にほんへいくのをわくわくしています。", exId: "Saya sangat bersemangat untuk pergi ke Jepang." },
    { w: "どきどきする", r: "どきどきする", ro: "dokidoki suru", pos: ["vs", "adv"], en: ["heart pounding", "nervous"], id: ["berdebar-debar", "deg-degan"], exJa: "面接の前はいつもどきどきします。", exRd: "めんせつのまえはいつもどきどきします。", exId: "Sebelum wawancara saya selalu deg-degan." },
    { w: "いらいらする", r: "いらいらする", ro: "iraira suru", pos: ["vs", "adv"], en: ["to get irritated", "frustrated"], id: ["kesal", "jengkel"], exJa: "渋滞でいらいらしています。", exRd: "じゅうたいでいらいらしています。", exId: "Saya kesal karena macet." },
    { w: "うっかり", r: "うっかり", ro: "ukkari", pos: ["adv"], en: ["carelessly", "accidentally"], id: ["lupa tanpa sengaja", "lengah"], exJa: "うっかり約束を忘れてしまった。", exRd: "うっかりやくそくをわすれてしまった。", exId: "Tanpa sengaja saya melupakan janji." },
    { w: "すっきり", r: "すっきり", ro: "sukkiri", pos: ["adv"], en: ["refreshed", "tidy", "clear"], id: ["segar", "rapi", "plong"], exJa: "シャワーを浴びてすっきりしました。", exRd: "しゃわーをあびてすっきりしました。", exId: "Setelah mandi saya merasa segar." },
    { w: "ぴったり", r: "ぴったり", ro: "pittari", pos: ["adv"], en: ["exact", "snug fit", "precisely"], id: ["pas sekali", "tepat"], exJa: "この靴はサイズがぴったりです。", exRd: "このくつはさいずがぴったりです。", exId: "Ukuran sepatu ini pas sekali." },
    { w: "ぎっしり", r: "ぎっしり", ro: "gisshiri", pos: ["adv"], en: ["tightly packed", "chock-full"], id: ["penuh sesak", "padat berisi"], exJa: "今週は予定がぎっしり詰まっている。", exRd: "こんしゅうはよていがぎっしりつまっている。", exId: "Minggu ini jadwal penuh sesak." },
    { w: "そっくり", r: "そっくり", ro: "sokkuri", pos: ["adv", "adj-na"], en: ["spitting image", "identical"], id: ["mirip sekali", "persis"], exJa: "彼はお父さんにそっくりです。", exRd: "かれはおとうさんにそっくりです。", exId: "Dia mirip sekali dengan ayahnya." },
    { w: "引っ越す", r: "ひっこす", ro: "hikkosu", pos: ["v5s"], en: ["to move house"], id: ["pindah rumah"], exJa: "来月東京へ引っ越します。", exRd: "らいげつとうきょうへひっこします。", exId: "Bulan depan saya pindah ke Tokyo." },
    { w: "提出する", r: "ていしゅつする", ro: "teishutsu suru", pos: ["vs"], en: ["to submit", "to hand in"], id: ["mengumpulkan", "menyerahkan dokumen"], exJa: "金曜日までにレポートを提出してください。", exRd: "きんようびまでにれぽーとをていしゅつしてください。", exId: "Tolong kumpulkan laporan paling lambat hari Jumat." },
    { w: "予約変更", r: "よやくへんこう", ro: "yoyaku henkou", pos: ["n"], en: ["reservation change"], id: ["perubahan reservasi"], exJa: "予約変更は前日まで可能です。", exRd: "よやくへんこうはぜんじつまでかのうです。", exId: "Perubahan reservasi bisa dilakukan hingga sehari sebelumnya." },
    { w: "再配達", r: "さいはいたつ", ro: "saihaitatsu", pos: ["n", "vs"], en: ["redelivery"], id: ["pengiriman ulang paket"], exJa: "荷物の再配達を申し込みました。", exRd: "にもつのさいはいたつをもうしこみました。", exId: "Saya mengajukan pengiriman ulang paket." },
    { w: "分別", r: "ぶんべつ", ro: "bunbetsu", pos: ["n", "vs"], en: ["sorting (garbage)", "separation"], id: ["pemilahan sampah"], exJa: "日本ではゴミの分別が大切です。", exRd: "にほんではごみのぶんべつがたいせつです。", exId: "Di Jepang, pemilahan sampah sangat penting." },
  ],
  3: [
    // Sou Matome N3 & Shin Kanzen Master N3 signature Compound Verbs & Onomatopoeia
    { w: "飛び出す", r: "とびだす", ro: "tobidasu", pos: ["v5s"], en: ["to jump out", "to rush out"], id: ["meloncat keluar", "berlari keluar tiba-tiba"], exJa: "子供が道に飛び出して危なかった。", exRd: "こどもがみちにとびだしてあぶなかった。", exId: "Anak itu tiba-tiba berlari ke jalan, sangat berbahaya." },
    { w: "飛び込む", r: "とびこむ", ro: "tobikomu", pos: ["v5m"], en: ["to dive in", "to jump into"], id: ["melompat masuk", "terjun ke dalam"], exJa: "プールに勢いよく飛び込んだ。", exRd: "ぷーるにいきおいよくとびこんだ。", exId: "Dia terjun ke kolam renang dengan penuh semangat." },
    { w: "引き受ける", r: "ひきうける", ro: "hikiukeru", pos: ["v1"], en: ["to take on", "to undertake"], id: ["menerima tanggung jawab", "menyanggupi"], exJa: "難しい仕事を進んで引き受けた。", exRd: "むずかしいしごとをすすんでひきうけた。", exId: "Dia dengan sukarela menyanggupi pekerjaan sulit itu." },
    { w: "思いつく", r: "おもいつく", ro: "omoitsuku", pos: ["v5k"], en: ["to come up with an idea"], id: ["terpikir", "menemukan ide"], exJa: "いいアイデアを思いついた！", exRd: "いいあいであをおもいついた！", exId: "Saya menemukan ide bagus!" },
    { w: "取り替える", r: "とりかえる", ro: "torikaeru", pos: ["v1"], en: ["to replace", "to exchange"], id: ["mengganti", "menukar"], exJa: "古い電池を新しいものに取り替えた。", exRd: "ふるいでんちをあたらしいものにとりかえた。", exId: "Saya mengganti baterai lama dengan yang baru." },
    { w: "取り消す", r: "とりけす", ro: "torikesu", pos: ["v5s"], en: ["to cancel", "to revoke"], id: ["membatalkan", "mencabut"], exJa: "先ほどの発言を取り消します。", exRd: "さきほどのはつげんをとりけします。", exId: "Saya mencabut pernyataan saya tadi." },
    { w: "取り戻す", r: "とりもどす", ro: "torimodosu", pos: ["v5s"], en: ["to regain", "to recover"], id: ["mendapatkan kembali", "memulihkan"], exJa: "休養して元気を取り戻した。", exRd: "きゅうようしてげんきをとりもどした。", exId: "Setelah beristirahat, saya memulihkan kebugaran." },
    { w: "組み立てる", r: "くみたてる", ro: "kumitateru", pos: ["v1"], en: ["to assemble", "to put together"], id: ["merakit", "menyusun"], exJa: "説明書を見ながら棚を組み立てた。", exRd: "せつめいしょをみながらたなをくみたてた。", exId: "Saya merakit rak sambil melihat buku petunjuk." },
    { w: "やり直す", r: "やりなおす", ro: "yarinaosu", pos: ["v5s"], en: ["to redo", "to start over"], id: ["mengulang dari awal", "memperbaiki ulang"], exJa: "計算を間違えたので最初からやり直した。", exRd: "けいさんをまちがえたのでさいしょからやりなおした。", exId: "Karena salah hitung, saya mengulang dari awal." },
    { w: "書き直す", r: "かきなおす", ro: "kakinaosu", pos: ["v5s"], en: ["to rewrite"], id: ["menulis ulang"], exJa: "レポートをきれいに書き直した。", exRd: "れぽーとをきれいにきなおした。", exId: "Saya menulis ulang laporan dengan rapi." },
    { w: "使い切る", r: "つかいきる", ro: "tsukaikiru", pos: ["v5r"], en: ["to use up completely"], id: ["memakai sampai habis"], exJa: "給料を月末までに使い切ってしまった。", exRd: "きゅうりょうをげつまつまでにつかいきってしまった。", exId: "Saya menghabiskan gaji sebelum akhir bulan." },
    { w: "食べかける", r: "たべかける", ro: "tabekakeru", pos: ["v1"], en: ["to start eating (half-eaten)"], id: ["baru mulai makan (setengah dimakan)"], exJa: "食べかけのパンが机の上にある。", exRd: "たべかけのぱんがつくえのうえにある。", exId: "Ada roti yang baru dimakan sebagian di atas meja." },
    { w: "降り出す", r: "ふりだす", ro: "furidasu", pos: ["v5s"], en: ["to start raining/snowing"], id: ["mulai turun hujan/salju"], exJa: "家を出た途端に雨が降り出した。", exRd: "いえをでたとたんにあめがふりだした。", exId: "Begitu keluar rumah, hujan mulai turun." },
    { w: "ぐっすり", r: "ぐっすり", ro: "gussuri", pos: ["adv"], en: ["soundly (sleeping)"], id: ["nyenyak sekali (tidur)"], exJa: "昨夜は疲れてぐっすり眠れた。", exRd: "さくやはつかれてぐっすりねむれた。", exId: "Tadi malam karena lelah saya tidur nyenyak sekali." },
    { w: "ばったり", r: "ばったり", ro: "battari", pos: ["adv"], en: ["by chance", "unexpectedly"], id: ["kebetulan bertemu", "tiba-tiba"], exJa: "駅で高校の同級生にばったり会った。", exRd: "えきでこうこうのどうきゅうせいにばったりあった。", exId: "Saya kebetulan bertemu teman SMA di stasiun." },
    { w: "うろうろ", r: "うろうろ", ro: "urouro", pos: ["adv", "vs"], en: ["wandering aimlessly", "loitering"], id: ["mondar-mandir", "berkeliaran bingung"], exJa: "道に迷って駅前をうろうろした。", exRd: "みちにまよってえきまえをうろうろした。", exId: "Saya tersesat dan mondar-mandir di depan stasiun." },
    { w: "ぶらぶら", r: "ぶらぶら", ro: "burabura", pos: ["adv", "vs"], en: ["strolling leisurely", "dangling"], id: ["jalan-jalan santai", "menganggur"], exJa: "休日は商店街をぶらぶら歩くのが好きだ。", exRd: "きゅうじつはしょうてんがいをぶらぶらあるくのがすきだ。", exId: "Di hari libur saya suka jalan-jalan santai di distrik pertokoan." },
    { w: "ぺらぺら", r: "ぺらぺら", ro: "perapera", pos: ["adv", "adj-na"], en: ["fluent (in a language)"], id: ["fasih sekali", "lancar berbicara"], exJa: "彼女は日本語がぺらぺらだ。", exRd: "かのじょはにほんごがぺらぺらだ。", exId: "Dia sangat fasih berbahasa Jepang." },
    { w: "ぺこぺこ", r: "ぺこぺこ", ro: "pekopeko", pos: ["adv", "adj-na"], en: ["starving", "very hungry"], id: ["lapar sekali", "keroncongan"], exJa: "朝から何も食べていなくてお腹がぺこぺこだ。", exRd: "あさからなにもたべていなくておなかがぺこぺこだ。", exId: "Dari pagi belum makan apa-apa, perut saya lapar sekali." },
    { w: "びしょびしょ", r: "びしょびしょ", ro: "bishobisho", pos: ["adv", "adj-na"], en: ["soaking wet"], id: ["basah kuyup"], exJa: "傘がなくて服がびしょびしょになった。", exRd: "かさがなくてふくがびしょびしょになった。", exId: "Karena tidak bawa payung, baju saya basah kuyup." },
    { w: "ぼろぼろ", r: "ぼろぼろ", ro: "boroboro", pos: ["adv", "adj-na"], en: ["worn out", "tattered", "exhausted"], id: ["lusuh", "rusak parah", "kelelahan"], exJa: "毎日使っているので辞書がぼろぼろだ。", exRd: "まいにちつかっているのでじしょがぼろぼろだ。", exId: "Karena dipakai setiap hari, kamusnya sudah lusuh." },
    { w: "ばらばら", r: "ばらばら", ro: "barabara", pos: ["adv", "adj-na"], en: ["scattered", "disconnected"], id: ["terpencar", "berantakan", "tidak seragam"], exJa: "みんなの意見がばらばらでまとまらない。", exRd: "みんなのいけんがばらばらでまとまらない。", exId: "Pendapat semua orang berbeda-beda sehingga sulit disatukan." },
    { w: "ふわふわ", r: "ふわふわ", ro: "fuwafuwa", pos: ["adv", "adj-na"], en: ["fluffy", "soft"], id: ["empuk", "lembut mengembang"], exJa: "このパンケーキはふわふわでおいしい。", exRd: "このぱんけーきはふわふわでおいしい。", exId: "Pancake ini empuk sekali dan enak." },
    { w: "もちもち", r: "もちもち", ro: "mochimochi", pos: ["adv", "adj-na"], en: ["chewy", "springy (texture)"], id: ["kenyal (tekstur makanan)"], exJa: "このうどんはもちもちした食感だ。", exRd: "このうどんはもちもちしたしょっかんだ。", exId: "Udon ini teksturnya kenyal." },
    { w: "さくさく", r: "さくさく", ro: "sakusaku", pos: ["adv"], en: ["crispy", "smoothly/quickly"], id: ["renyah", "lancar cepat"], exJa: "揚げたての天ぷらはさくさくしている。", exRd: "あげたてのてんぷらはさくさくしている。", exId: "Tempura yang baru digoreng sangat renyah." },
    { w: "きらきら", r: "きらきら", ro: "kirakira", pos: ["adv"], en: ["sparkling", "glittering"], id: ["berkilauan", "gemerlap"], exJa: "太陽の光で海がきらきら光っている。", exRd: "たいようのひかりでうみがきらきらひかっている。", exId: "Laut berkilauan terkena cahaya matahari." },
  ],
  2: [
    // Sou Matome N2 & Shin Kanzen Master N2 signature Compound Verbs & Idioms (慣用句)
    { w: "追い越す", r: "おいこす", ro: "oikosu", pos: ["v5s"], en: ["to overtake", "to pass"], id: ["menyalip", "melampaui"], exJa: "前の車を安全に追い越した。", exRd: "まえのくるまをあんぜんにおいこした。", exId: "Saya menyalip mobil di depan dengan aman." },
    { w: "乗り過ごす", r: "のりすごす", ro: "norisugosu", pos: ["v5s"], en: ["to ride past one's stop"], id: ["kelewatan stasiun/halte"], exJa: "うっかり寝てしまい、降りる駅を乗り過ごした。", exRd: "うっかりねてしまい、おりるえきをのりすごした。", exId: "Karena ketiduran, saya kelewatan stasiun tujuan." },
    { w: "乗り遅れる", r: "のりおくれる", ro: "noriokureru", pos: ["v1"], en: ["to miss a train/bus"], id: ["ketinggalan kereta/bus"], exJa: "急いだが新幹線に乗り遅れてしまった。", exRd: "いそいだがしんかんせんにのりおくれてしまった。", exId: "Sudah terburu-buru, tapi tetap ketinggalan Shinkansen." },
    { w: "打ち合わせる", r: "うちあわせる", ro: "uchiawaseru", pos: ["v1"], en: ["to arrange in advance", "to have a meeting"], id: ["membahas rencana", "koordinasi rapat"], exJa: "本番前にスタッフと細かく打ち合わせた。", exRd: "ほんばんまえにすたっふとこまかくうちあわせた。", exId: "Sebelum acara, kami berkoordinasi detail dengan staf." },
    { w: "打ち明ける", r: "うちあける", ro: "uchiakeru", pos: ["v1"], en: ["to confide", "to reveal a secret"], id: ["mencurahkan isi hati", "mengungkapkan rahasia"], exJa: "親友にだけ本当の悩みを打ち明けた。", exRd: "しんゆうにだけほんとうのなやみをうちあけた。", exId: "Saya hanya mencurahkan masalah sebenarnya kepada sahabat." },
    { w: "差し支える", r: "さしつかえる", ro: "sashitsukaeru", pos: ["v1"], en: ["to interfere with", "to cause inconvenience"], id: ["mengganggu", "berhalangan", "keberatan"], exJa: "差し支えなければお名前を教えていただけますか。", exRd: "さしつかえなければおなまえをおしえていただけますか。", exId: "Jika tidak keberatan, bolehkah saya tahu nama Anda?" },
    { w: "見落とす", r: "みおとす", ro: "miotosu", pos: ["v5s"], en: ["to overlook", "to miss seeing"], id: ["terlewat melihat", "luput dari perhatian"], exJa: "重要な注意書きを見落としてしまった。", exRd: "じゅうようなちゅういがきをみおとしてしまった。", exId: "Saya terlewat membaca catatan penting." },
    { w: "見直す", r: "みなおす", ro: "minaosu", pos: ["v5s"], en: ["to review", "to reconsider", "to see in a better light"], id: ["meninjau ulang", "memandang lebih baik"], exJa: "計画を最初から見直す必要がある。", exRd: "けいかくをさいしょからみなおすひつようがある。", exId: "Perlu meninjau ulang rencana dari awal." },
    { w: "振り込む", r: "ふりこむ", ro: "furikomu", pos: ["v5m"], en: ["to transfer money (bank)"], id: ["mentransfer uang (bank)"], exJa: "明日までに学費を口座に振り込みます。", exRd: "あしたまでにがくひをこうざにふりこみます。", exId: "Saya akan mentransfer biaya kuliah ke rekening paling lambat besok." },
    { w: "割り込む", r: "わりこむ", ro: "warikomu", pos: ["v5m"], en: ["to cut in line", "to interrupt"], id: ["menyerobot antrean", "menyela"], exJa: "列に割り込むのはマナー違反です。", exRd: "れつにわりこむのはまなーいはんです。", exId: "Menyerobot antrean melanggar sopan santun." },
    { w: "気が利く", r: "きがきく", ro: "ki ga kiku", pos: ["exp"], en: ["thoughtful", "attentive", "tactful"], id: ["peka", "tanggap", "perhatian"], exJa: "彼女はいつも気が利いて助かる。", exRd: "かのじょはいつもきがきいてたすかる。", exId: "Dia selalu peka dan tanggap sehingga sangat membantu." },
    { w: "気が合う", r: "きがあう", ro: "ki ga au", pos: ["exp"], en: ["to get along well", "compatible"], id: ["cocok", "sehati", "akrab"], exJa: "彼とは趣味が同じでとても気が合う。", exRd: "かれとはしゅみがおなじでとてもきがあう。", exId: "Saya sangat cocok dengannya karena hobi kami sama." },
    { w: "気が進まない", r: "きがすすまない", ro: "ki ga susumanai", pos: ["exp"], en: ["reluctant", "not in the mood"], id: ["enggan", "malas melakukannya"], exJa: "雨の日の外出はどうしても気が進まない。", exRd: "あめのひのがいしゅつはどうしてもきがすすまない。", exId: "Keluar rumah di hari hujan rasanya selalu enggan." },
    { w: "気を取り直す", r: "きをとりなおす", ro: "ki o torinaosu", pos: ["exp"], en: ["to pull oneself together"], id: ["bangkit semangat lagi", "menenangkan diri kembali"], exJa: "失敗したが気を取り直して再挑戦した。", exRd: "しっぱいしたがきをとりなおしてさいちょうせんした。", exId: "Meski gagal, dia bangkit lagi dan mencoba ulang." },
    { w: "手を抜く", r: "てをぬく", ro: "te o nuku", pos: ["exp"], en: ["to cut corners", "to slack off"], id: ["bekerja asal-asalan", "mengurangi usaha"], exJa: "どんな小さな仕事でも手を抜いてはいけない。", exRd: "どんなちいさなしごとでもてをぬいてはいけない。", exId: "Sekecil apa pun pekerjaannya, tidak boleh dikerjakan asal-asalan." },
    { w: "手を焼く", r: "てをやく", ro: "te o yaku", pos: ["exp"], en: ["to have a hard time handling"], id: ["kewalahan menghadapi"], exJa: "複雑なシステムトラブルに手を焼いている。", exRd: "ふくざつなしすてむとらぶるにてをやいている。", exId: "Kami kewalahan menghadapi gangguan sistem yang rumit." },
    { w: "顔が広い", r: "かおがひろい", ro: "kao ga hiroi", pos: ["exp"], en: ["well-connected", "widely known"], id: ["punya banyak kenalan", "pergaulannya luas"], exJa: "部長は業界でとても顔が広い。", exRd: "ぶちょうはぎょうかいでとてもかおがひろい。", exId: "Kepala bagian punya jaringan kenalan yang sangat luas di industri ini." },
    { w: "耳が痛い", r: "みみがいたい", ro: "mimi ga itai", pos: ["exp"], en: ["painful to hear (truth)"], id: ["tertohok mendengar kritik yang benar"], exJa: "運動不足の話を聞くと耳が痛い。", exRd: "うんどうぶそくのはなしをきくとみみがいたい。", exId: "Mendengar soal kurang olahraga membuat saya merasa tertohok." },
    { w: "耳を傾ける", r: "みみをかたむける", ro: "mimi o katamukeru", pos: ["exp"], en: ["to listen carefully", "to pay attention"], id: ["menyimak dengan saksama"], exJa: "顧客の声に真摯に耳を傾ける。", exRd: "こきゃくのこえにしんしにみみをかたむける。", exId: "Menyimak suara pelanggan dengan tulus." },
    { w: "口が堅い", r: "くちがかたい", ro: "kuchi ga katai", pos: ["exp"], en: ["tight-lipped", "can keep a secret"], id: ["pandai menjaga rahasia"], exJa: "彼は口が堅いから相談しても安心だ。", exRd: "かれはくちがかたいからそうだんしてもあんしんだ。", exId: "Dia pandai menjaga rahasia, jadi aman untuk curhat." },
    { w: "口を挟む", r: "くちをはさむ", ro: "kuchi o hasamu", pos: ["exp"], en: ["to butt in", "to interrupt"], id: ["ikut campur bicara", "menyela pembicaraan"], exJa: "人の話に横から口を挟まないでください。", exRd: "ひとのはなしによこからくちをはさまないでください。", exId: "Tolong jangan menyela pembicaraan orang lain." },
    { w: "腹が立つ", r: "はらがたつ", ro: "hara ga tatsu", pos: ["exp"], en: ["to get angry"], id: ["marah", "naik pitam"], exJa: "約束を何度も破られて腹が立った。", exRd: "やくそくをなんどもやぶられてはらがたった。", exId: "Saya marah karena janji dilanggar berkali-kali." },
    { w: "足を引っ張る", r: "あしをひっぱる", ro: "ashi o hipparu", pos: ["exp"], en: ["to hold someone back", "to sabotage"], id: ["menghambat", "menjadi beban tim"], exJa: "チームの足を引っ張らないように頑張る。", exRd: "ちーむのあしをひっぱらないようにがんばる。", exId: "Saya berusaha agar tidak menghambat tim." },
    { w: "目を通す", r: "めをとおす", ro: "me o toosu", pos: ["exp"], en: ["to glance through", "to look over"], id: ["membaca sekilas", "memeriksa dokumen"], exJa: "会議の前に資料に目を通しておいてください。", exRd: "かいぎのまえにしりょうにめをとおしておいてください。", exId: "Tolong baca sekilas materinya sebelum rapat." },
    { w: "頭が上がらない", r: "あたまがあがらない", ro: "atama ga agaranai", pos: ["exp"], en: ["unable to stand up to", "deeply indebted"], id: ["tidak berkutik", "sangat segan/berutang budi"], exJa: "いつも助けてくれる先輩には頭が上がらない。", exRd: "いつもたすけてくれるせんぱいにはあたまがあがらない。", exId: "Saya sangat segan pada senior yang selalu membantu saya." },
  ],
  1: [
    // Sou Matome N1 & Shin Kanzen Master N1 signature Yojijukugo (四字熟語) & Formal Verbs
    { w: "一石二鳥", r: "いっせきにちょう", ro: "isseki nichou", pos: ["n"], en: ["killing two birds with one stone"], id: ["sekali mendayung dua tiga pulau terlampaui"], exJa: "自転車通勤は運動にも節約にもなり一石二鳥だ。", exRd: "じてんしゃつうきんはうんどうにもせつやくにもなりいっせきにちょうだ。", exId: "Bersepeda ke kantor menyehatkan sekaligus hemat, sekali dayung dua pulau terlampaui." },
    { w: "以心伝心", r: "いしんでんしん", ro: "ishin denshin", pos: ["n"], en: ["telepathy", "tacit understanding"], id: ["saling memahami tanpa kata-kata"], exJa: "長年の相棒なので以心伝心で通じ合う。", exRd: "ながねんのあいぼうなのでいしんでんしんでつうじあう。", exId: "Karena sudah lama jadi rekan, kami saling paham tanpa kata." },
    { w: "一期一会", r: "いちごいちえ", ro: "ichigo ichie", pos: ["n"], en: ["once-in-a-lifetime encounter"], id: ["pertemuan sekali seumur hidup (harus dihargai)"], exJa: "一期一会の精神でお客様を迎える。", exRd: "いちごいちえのせいしんでおきゃくさまをむかえる。", exId: "Menyambut tamu dengan semangat menghargai setiap pertemuan." },
    { w: "臨機応変", r: "りんきおうへん", ro: "rinki ouhen", pos: ["n", "adj-na"], en: ["adapting to circumstances", "flexible"], id: ["fleksibel sesuai situasi", "adaptif"], exJa: "現場では臨機応変な対応が求められる。", exRd: "げんばではりんきおうへんなたいおうがもとめられる。", exId: "Di lapangan dituntut penanganan yang fleksibel sesuai situasi." },
    { w: "試行錯誤", r: "しこうさくご", ro: "shikou sakugo", pos: ["n", "vs"], en: ["trial and error"], id: ["uji coba berulang (trial and error)"], exJa: "試行錯誤の末、ようやく新技術が完成した。", exRd: "しこうさくごのすえ、ようやくしんぎじゅつがかんせいした。", exId: "Setelah trial and error, akhirnya teknologi baru berhasil diselesaikan." },
    { w: "賛否両論", r: "さんぴりょうろん", ro: "sanpi ryouron", pos: ["n"], en: ["pros and cons", "arguments for and against"], id: ["pro dan kontra"], exJa: "その法案には賛否両論が寄せられている。", exRd: "そのほうあんにはさんぴりょうろんがよせられている。", exId: "Rancangan undang-undang itu menuai pro dan kontra." },
    { w: "半信半疑", r: "はんしんはんぎ", ro: "hanshin hangi", pos: ["n", "adj-na"], en: ["half in doubt", "skeptical"], id: ["setengah percaya setengah ragu"], exJa: "半信半疑で試したら本当に効果があった。", exRd: "はんしんはんぎでためしたらほんとうにこうかがあった。", exId: "Saya coba dengan setengah ragu, ternyata benar-benar manjur." },
    { w: "単刀直入", r: "たんとうちょくにゅう", ro: "tantou chokunyuu", pos: ["n", "adj-na"], en: ["straight to the point", "blunt"], id: ["langsung ke pokok persoalan", "to the point"], exJa: "単刀直入に結論から申し上げます。", exRd: "たんとうちょくにゅうにけつろんからもうしあげます。", exId: "Saya akan langsung menyampaikan kesimpulannya." },
    { w: "温故知新", r: "おんこちしん", ro: "onko chishin", pos: ["n"], en: ["learning from the past to understand the new"], id: ["belajar dari masa lalu untuk menciptakan hal baru"], exJa: "温故知新の姿勢で伝統工芸を現代に活かす。", exRd: "おんこちしんのしせいででんとうこうげいをげんだいにいかす。", exId: "Memanfaatkan kerajinan tradisional di era modern dengan belajar dari sejarah." },
    { w: "優柔不断", r: "ゆうじゅうふだん", ro: "yuujuu fudan", pos: ["n", "adj-na"], en: ["indecisive", "irresolute"], id: ["plin-plan", "ragu-ragu mengambil keputusan"], exJa: "優柔不断な態度では信頼を失う。", exRd: "ゆうじゅうふだんなたいどではしんらいをうしなう。", exId: "Sikap plin-plan akan menghilangkan kepercayaan." },
    { w: "公私混同", r: "こうしこんどう", ro: "koushi kondou", pos: ["n", "vs"], en: ["mixing public and private matters"], id: ["mencampuradukkan urusan dinas dan pribadi"], exJa: "職場で公私混同してはいけない。", exRd: "しょくばでこうしこんどうしてはいけない。", exId: "Di tempat kerja tidak boleh mencampuradukkan urusan dinas dan pribadi." },
    { w: "危機一髪", r: "ききいっぱつ", ro: "kiki ippatsu", pos: ["n"], en: ["in the nick of time", "close call"], id: ["nyaris celaka", "selamat di detik terakhir"], exJa: "危機一髪のところで事故を免れた。", exRd: "ききいっぱつのところでじこをまぬがれた。", exId: "Nyaris celaka, beruntung selamat dari kecelakaan di detik terakhir." },
    { w: "踏まえる", r: "ふまえる", ro: "fumaeru", pos: ["v1"], en: ["to be based on", "to take into account"], id: ["berdasarkan pada", "mempertimbangkan"], exJa: "調査結果を踏まえて方針を決定する。", exRd: "ちょうさけっかをふまえてほうしんをけっていする。", exId: "Menentukan kebijakan berdasarkan hasil survei." },
    { w: "培う", r: "つちかう", ro: "tsuchikau", pos: ["v5u"], en: ["to cultivate", "to foster"], id: ["memupuk", "membangun (pengalaman/keahlian)"], exJa: "長年の経験で培った技術を次世代に伝える。", exRd: "ながねんのけいけんでつちかったぎじゅつをじせだいにつたえる。", exId: "Mewariskan keahlian yang dipupuk dari pengalaman bertahun-tahun." },
    { w: "携わる", r: "たずさわる", ro: "tazusawaru", pos: ["v5r"], en: ["to be engaged in", "to be involved in"], id: ["berkecimpung", "terlibat dalam pekerjaan"], exJa: "国際協力の仕事に携わりたい。", exRd: "こくさいきょうりょくのしごとにたずさわりたい。", exId: "Saya ingin berkecimpung di bidang kerja sama internasional." },
    { w: "覆す", r: "くつがえす", ro: "kutsugaesu", pos: ["v5s"], en: ["to overturn", "to reverse"], id: ["membalikkan", "mematahkan (teori/putusan)"], exJa: "新発見が従来の定説を覆した。", exRd: "しんはっけんがじゅうらいのていせつをくつがえした。", exId: "Penemuan baru mematahkan teori mapan sebelumnya." },
    { w: "費やす", r: "ついやす", ro: "tsuiyasu", pos: ["v5s"], en: ["to spend (time/money)", "to devote"], id: ["menghabiskan", "mencurahkan (waktu/biaya)"], exJa: "研究に膨大な時間と費用を費やした。", exRd: "けんきゅうにぼうだいなじかんとひようをついやした。", exId: "Mencurahkan waktu dan biaya yang sangat besar untuk riset." },
    { w: "賄う", r: "まかなう", ro: "makanau", pos: ["v5u"], en: ["to cover costs", "to finance"], id: ["menutupi biaya", "memenuhi kebutuhan"], exJa: "奨学金とアルバイトで生活費を賄っている。", exRd: "しょうがくきんとあるばいとでせいかつひをまかなっている。", exId: "Membiayai kebutuhan hidup dari beasiswa dan kerja paruh waktu." },
    { w: "滞る", r: "とどこおる", ro: "todokooru", pos: ["v5r"], en: ["to stagnate", "to be delayed"], id: ["tersendat", "macet", "tertunda"], exJa: "手続きが滞り、計画が遅れている。", exRd: "てつづきがとどこおり、けいかくがおくれている。", exId: "Prosedur tersendat sehingga rencana tertunda." },
    { w: "凌ぐ", r: "しのぐ", ro: "shinogu", pos: ["v5g"], en: ["to endure", "to surpass"], id: ["bertahan melewati", "melampaui"], exJa: "厳しい寒さを凌ぐために防寒着を用意した。", exRd: "きびしいさむさをしのぐためにぼうかんぎをよういした。", exId: "Menyiapkan pakaian hangat untuk bertahan menghadapi dingin ekstrem." },
    { w: "払拭する", r: "ふっしょくする", ro: "fusshoku suru", pos: ["vs"], en: ["to wipe out", "to dispel"], id: ["menghapuskan", "menghilangkan (keraguan/citra buruk)"], exJa: "過去の悪いイメージを払拭する。", exRd: "かこのわるいいめーじをふっしょくする。", exId: "Menghapus citra buruk di masa lalu." },
    { w: "網羅する", r: "もうらする", ro: "moura suru", pos: ["vs"], en: ["to cover exhaustively", "to encompass"], id: ["mencakup secara menyeluruh"], exJa: "この参考書はN1の重要語彙を網羅している。", exRd: "このさんこうしょはえぬわんのじゅうようごいをもうらしている。", exId: "Buku referensi ini mencakup seluruh kosakata penting N1." },
    { w: "刷新する", r: "さっしんする", ro: "sasshin suru", pos: ["vs"], en: ["to overhaul", "to reform completely"], id: ["merombak total", "memperbarui menyeluruh"], exJa: "組織の体制を全面的に刷新した。", exRd: "そしきのたいせいをぜんめんてきにさっしんした。", exId: "Merombak total struktur organisasi." },
    { w: "模索する", r: "もさくする", ro: "mosaku suru", pos: ["vs"], en: ["to grope for", "to search for a solution"], id: ["mencari jalan keluar", "menjajaki solusi"], exJa: "持続可能な解決策を模索している。", exRd: "じぞくかのうなかいけつさくをもさくしている。", exId: "Sedang menjajaki solusi yang berkelanjutan." },
    { w: "懸念する", r: "けねんする", ro: "kenen suru", pos: ["vs"], en: ["to be concerned about", "to fear"], id: ["mengkhawatirkan"], exJa: "専門家は環境への影響を懸念している。", exRd: "せんもんかはかんきょうへのえいきょうをけねんしている。", exId: "Para ahli mengkhawatirkan dampaknya terhadap lingkungan." },
  ],
};

function parseCSV(text) {
  const rows = [];
  let row = [];
  let cur = "";
  let inQ = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"' && text[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (c === '"') {
        inQ = false;
      } else {
        cur += c;
      }
    } else {
      if (c === '"') {
        inQ = true;
      } else if (c === ",") {
        row.push(cur);
        cur = "";
      } else if (c === "\n" || c === "\r") {
        if (c === "\r" && text[i + 1] === "\n") i++;
        if (row.length || cur) {
          row.push(cur);
          rows.push(row);
        }
        row = [];
        cur = "";
      } else {
        cur += c;
      }
    }
  }
  if (row.length || cur) {
    row.push(cur);
    rows.push(row);
  }
  return rows;
}

const KANA_DIGRAPHS = {
  きゃ: "kya", きゅ: "kyu", きょ: "kyo",
  しゃ: "sha", しゅ: "shu", しょ: "sho",
  ちゃ: "cha", ちゅ: "chu", ちょ: "cho",
  にゃ: "nya", にゅ: "nyu", にょ: "nyo",
  ひゃ: "hya", ひゅ: "hyu", ひょ: "hyo",
  みゃ: "mya", みゅ: "myu", みょ: "myo",
  りゃ: "rya", りゅ: "ryu", りょ: "ryo",
  ぎゃ: "gya", ぎゅ: "gyu", ぎょ: "gyo",
  じゃ: "ja", じゅ: "ju", じょ: "jo",
  びゃ: "bya", びゅ: "byu", びょ: "byo",
  ぴゃ: "pya", ぴゅ: "pyu", ぴょ: "pyo",
};
const KANA_SINGLES = {
  あ: "a", い: "i", う: "u", え: "e", お: "o",
  か: "ka", き: "ki", く: "ku", け: "ke", こ: "ko",
  さ: "sa", し: "shi", す: "su", せ: "se", そ: "so",
  た: "ta", ち: "chi", つ: "tsu", て: "te", と: "to",
  な: "na", に: "ni", ぬ: "nu", ね: "ne", の: "no",
  は: "ha", ひ: "hi", ふ: "fu", へ: "he", ほ: "ho",
  ま: "ma", み: "mi", む: "mu", め: "me", も: "mo",
  や: "ya", ゆ: "yu", よ: "yo",
  ら: "ra", り: "ri", る: "ru", れ: "re", ろ: "ro",
  わ: "wa", を: "wo", ん: "n",
  が: "ga", ぎ: "gi", ぐ: "gu", げ: "ge", ご: "go",
  ざ: "za", じ: "ji", ず: "zu", ぜ: "ze", ぞ: "zo",
  だ: "da", ぢ: "ji", づ: "zu", で: "de", ど: "do",
  ば: "ba", び: "bi", ぶ: "bu", べ: "be", ぼ: "bo",
  ぱ: "pa", ぴ: "pi", ぷ: "pu", ぺ: "pe", ぽ: "po",
  ぁ: "a", ぃ: "i", ぅ: "u", ぇ: "e", ぉ: "o",
  ゃ: "ya", ゅ: "yu", ょ: "yo", ー: "-",
};
function kanaToRomaji(input) {
  if (!input) return "";
  const hira = input.replace(/[\u30a1-\u30f6]/g, (ch) =>
    String.fromCharCode(ch.charCodeAt(0) - 0x60)
  );
  let out = "";
  for (let i = 0; i < hira.length; i++) {
    const ch = hira[i];
    if (ch === "っ") {
      const nextRom = KANA_DIGRAPHS[hira.slice(i + 1, i + 3)] || KANA_SINGLES[hira[i + 1]] || "";
      if (nextRom) out += nextRom[0];
      continue;
    }
    const pair = hira.slice(i, i + 2);
    if (KANA_DIGRAPHS[pair]) {
      out += KANA_DIGRAPHS[pair];
      i++;
    } else if (KANA_SINGLES[ch]) {
      out += KANA_SINGLES[ch];
    }
  }
  return out.trim();
}

async function alignKanjiToSouMatomeKanzen() {
  console.log("=== [1/2] ALIGNING KANJI TIERS (SOU MATOME & SHIN KANZEN MASTER) ===");
  const kd = await (
    await fetch("https://raw.githubusercontent.com/davidluzgouveia/kanji-data/master/kanji-jouyou.json")
  ).json();

  const allKanji = [];
  const prevCounts = {};
  for (const lvl of [5, 4, 3, 2, 1]) {
    const arr = JSON.parse(fs.readFileSync(path.join(DATA_DIR, `kanji-n${lvl}.json`), "utf8"));
    prevCounts[lvl] = arr.length;
    for (const item of arr) {
      allKanji.push({ ...item, origLevel: lvl });
    }
  }

  // Assign each kanji its textbook-aligned level
  const buckets = { 5: [], 4: [], 3: [], 2: [], 1: [] };

  for (const k of allKanji) {
    const meta = kd[k.character] || {};
    const grade = meta.grade ?? 99;
    const freq = meta.freq ?? 9999;

    let target = k.origLevel;

    // 1. N5: keep existing N5 (84) + Grade 1 Kyōiku kanji -> ~115 kanji (Sou Matome N5 = 110–120)
    if (k.origLevel === 5 && (grade === 1 || !SOU_MATOME_N5_CORE.has(k.character) || freq <= 400)) {
      target = 5;
    } else if (grade === 1) {
      target = 5;
    }
    // 2. N4: Grade 2 Kyōiku kanji + remaining N4 kanji -> ~210–230 kanji (Sou Matome / Kanzen Master N4)
    else if (k.origLevel === 4 || k.origLevel === 5 || grade === 2) {
      target = 4;
    }
    // 3. N3: Grade 3 Kyōiku kanji + high-freq Grade 4 (<=800) -> ~450 kanji (Sou Matome / Kanzen Master N3)
    else if (k.origLevel === 3 || grade === 3 || (grade === 4 && freq <= 800)) {
      target = 3;
    }
    // 4. N2: Grade 4/5/6 Kyōiku kanji + high-freq Grade 8 (freq <= 1400) -> ~730 kanji (Sou Matome N2 = 739!)
    else if (
      k.origLevel === 2 ||
      grade === 4 ||
      grade === 5 ||
      grade === 6 ||
      (grade === 8 && freq <= 1400)
    ) {
      target = 2;
    } else {
      target = 1;
    }

    buckets[target].push({ ...k, jlpt_level: target, _freq: freq, _grade: grade });
  }

  let total = 0;
  for (const lvl of [5, 4, 3, 2, 1]) {
    // Sort within each level by grade then frequency for optimal textbook study order
    buckets[lvl].sort((a, b) => a._grade - b._grade || a._freq - b._freq);
    const cleaned = buckets[lvl].map((item, idx) => {
      const { origLevel, _freq, _grade, ...rest } = item;
      return {
        ...rest,
        id: lvl * 10000 + idx + 1,
        jlpt_level: lvl,
      };
    });
    fs.writeFileSync(path.join(DATA_DIR, `kanji-n${lvl}.json`), JSON.stringify(cleaned), "utf8");
    total += cleaned.length;
    console.log(`  Kanji N${lvl}: ${prevCounts[lvl]} -> ${cleaned.length}`);
  }
  console.log(`TOTAL KANJI (unchanged unique set, textbook-aligned): ${total}\n`);
}

async function expandKotobaSouMatomeKanzen() {
  console.log("=== [2/2] EXPANDING KOTOBA (YOMITAN + SOU MATOME / KANZEN MASTER GOI PACKS) ===");
  let totalPrev = 0;
  let totalNow = 0;

  for (const lvl of [5, 4, 3, 2, 1]) {
    const filePath = path.join(DATA_DIR, `vocab-n${lvl}.json`);
    const existing = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const prevCount = existing.length;

    const seenWords = new Set(existing.map((x) => x.word.trim()));
    const merged = [...existing];

    // 1. Merge curated Sou Matome / Shin Kanzen Master Goi packs (already in Bahasa Indonesia + examples!)
    for (const item of CURATED_GOI_PACKS[lvl] || []) {
      const w = item.w.trim();
      if (!w || seenWords.has(w)) continue;
      seenWords.add(w);
      merged.push({
        id: 0,
        external_id: `jlpt-n${lvl}-textbook-${merged.length + 1}-${w}`,
        jlpt_level: lvl,
        word: w,
        reading: item.r,
        romaji: item.ro,
        part_of_speech: item.pos,
        meanings_en: item.en,
        meanings_id: item.id,
        example_ja: item.exJa,
        example_reading: item.exRd,
        example_id: item.exId,
      });
    }

    // 2. Merge stephenmk/yomitan-jlpt-vocab (original_data/n{lvl}.csv)
    const yRes = await fetch(
      `https://raw.githubusercontent.com/stephenmk/yomitan-jlpt-vocab/main/original_data/n${lvl}.csv`
    );
    if (yRes.ok) {
      const rows = parseCSV(await yRes.text()).slice(1);
      for (const r of rows) {
        const kana = (r[1] || "").trim();
        const kanji = (r[2] || "").trim();
        const def = (r[3] || "").trim();
        const w = kanji || kana;
        if (!w || !def || seenWords.has(w)) continue;
        seenWords.add(w);
        const mEn = def
          .split(/[;,]/)
          .map((s) => s.trim())
          .filter(Boolean);
        if (mEn.length === 0) continue;
        merged.push({
          id: 0,
          external_id: `jlpt-n${lvl}-yomitan-${merged.length + 1}-${w}`,
          jlpt_level: lvl,
          word: w,
          reading: kana || w,
          romaji: kanaToRomaji(kana || w),
          part_of_speech: [],
          meanings_en: mEn,
          meanings_id: mEn, // will be translated to ID by translate_to_id.mjs
          example_ja: "",
          example_reading: "",
          example_id: "",
        });
      }
    }

    // Re-number IDs
    merged.forEach((item, idx) => {
      item.id = lvl * 100000 + idx + 1;
    });

    fs.writeFileSync(filePath, JSON.stringify(merged), "utf8");
    totalPrev += prevCount;
    totalNow += merged.length;
    console.log(
      `  Kotoba N${lvl}: ${prevCount} -> ${merged.length} (+${merged.length - prevCount})`
    );
  }

  console.log(`TOTAL KOTOBA: ${totalPrev} -> ${totalNow} (+${totalNow - totalPrev})\n`);
}

async function main() {
  await alignKanjiToSouMatomeKanzen();
  await expandKotobaSouMatomeKanzen();
}

main().catch((err) => {
  console.error("Alignment failed:", err);
  process.exit(1);
});
