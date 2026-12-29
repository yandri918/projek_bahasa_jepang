import type { SswSectorId } from "./sswKaigoData";
import { cases } from "./sswCases";

type Word = { ja: string; reading: string; meaningId: string; sentence?: string; translation?: string };
async function glossary(sector:SswSectorId): Promise<readonly Word[]> {
  switch (sector) {
    case "agriculture": return (await import("./sswAgricultureData")).AGRI_VOCAB_LIST;
    case "livestock": return (await import("./sswLivestockData")).LIVESTOCK_VOCAB_LIST;
    case "restaurant": return (await import("./sswRestaurantData")).RESTAURANT_VOCAB_LIST;
    case "food": return (await import("./sswFoodData")).FOOD_VOCAB_LIST;
    case "hotel": return (await import("./sswHotel")).hotelRows.map(
      ([ja,reading,meaningId,sentence,translation]) => ({ja,reading,meaningId,sentence,translation})
    );
    case "kaigo": {
      const [chapter, nihongo] = await Promise.all([import("./sswKaigoData"), import("./sswKaigoNihongoData")]);
      return [
        ...chapter.KAIGO_CHAPTER_1_VOCAB.map(w => ({...w, ja:w.kanji})),
        ...nihongo.KAIGO_NIHONGO_UNITS.flatMap(u => u.words.map(w => ({...w, meaningId:w.id}))),
      ];
    }
  }
}

export const references = {
  agriculture: "https://asat-nca.jp/id/images/outline_of_the_asat_ca2_id.pdf",
  livestock: "https://asat-nca.jp/id/images/ASAT_LF_id.pdf",
  food: "https://otaff.or.jp/tokutei/insyoku-1/materials/",
  restaurant: "https://www.jfnet.or.jp/wp/wp-content/uploads/2025/09/230808jf_customer_service_text_ja_v1.1.pdf",
  kaigo: "https://www.jaccw.or.jp/projects/kokusai",
  hotel: "https://caipt.or.jp/tokuteiginou/",
};

export type PracticeItem = {
  mode: string; prompt: string; hint: string; choices: string[]; answer: string; explanation: string;
};

export function shuffled<T>(items: readonly T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function languageItems(glossary: readonly Word[]) {
  const seen = new Set<string>();
  const words = glossary.filter(w => {
    if (!w.ja.trim() || !w.meaningId.trim() || seen.has(w.ja) || seen.has(w.meaningId.toLowerCase())) return false;
    seen.add(w.ja);
    seen.add(w.meaningId.toLowerCase());
    return true;
  });
  const items: PracticeItem[] = [];
  words.forEach((w,i) => {
    const add = (mode:string, prompt:string, hint:string, key:"ja"|"reading"|"meaningId") => {
      const answer = w[key];
      const choices = [answer];
      for (let j=1; j<words.length && choices.length<4; j++) {
        const other = words[(i+j)%words.length][key];
        if (other && !choices.includes(other)) choices.push(other);
      }
      if (choices.length === 4) items.push({mode,prompt,hint,answer,choices,
        explanation: [w.ja + "（" + w.reading + "）", w.meaningId, w.sentence?.replace("（　）",w.ja), w.translation].filter(Boolean).join(" · ")});
    };
    if (w.sentence) add("Situasi hotel", w.sentence,"Lengkapi kalimat dengan istilah yang sesuai.","ja");
    add("Arti", w.ja,"Pilih arti dalam bahasa Indonesia.","meaningId");
    add("Istilah", w.meaningId,"Pilih istilah bahasa Jepang.","ja");
    if (/\p{Script=Han}/u.test(w.ja) && w.reading && w.ja !== w.reading) add("Bacaan", w.ja,"Bagaimana cara membacanya?","reading");
  });
  return items;
}

// Original arithmetic exercises, not official exam questions. A and B are positive counts.
type Pattern = [string,string,string,"+"|"-"|"×"|"÷"];
const patterns: Record<SswSectorId, Pattern[]> = {
  agriculture: [
    ["A列にそれぞれB株植えます。全部で何株ですか。","Ada A baris berisi masing-masing B tanaman. Berapa totalnya?","tanaman","×"],
    ["リンゴA個をB箱に均等に分けます。1箱に何個入りますか。","Bagi A apel merata ke B kotak. Berapa per kotak?","apel","÷"],
    ["苗A本のうちB本を植えました。残りは何本ですか。","Dari A bibit, B sudah ditanam. Berapa sisa bibit?","bibit","-"],
    ["午前にAkg、午後にBkg収穫しました。合計は何kgですか。","Panen pagi A kg dan sore B kg. Berapa totalnya?","kg","+"],
    ["長さAm、幅Bmの長方形の畑の面積は何㎡ですか。","Lahan persegi panjang berukuran A m kali B m. Berapa luasnya?","m²","×"],
  ],
  livestock: [
    ["A棟の牛舎にそれぞれB頭います。合計何頭ですか。","Ada A kandang yang masing-masing berisi B sapi. Berapa totalnya?","sapi","×"],
    ["卵A個をB枚のトレーに均等に入れます。1枚に何個ですか。","Bagi A telur ke B baki sama rata. Berapa per baki?","telur","÷"],
    ["豚A頭のうちB頭を出荷しました。残りは何頭ですか。","Dari A babi, B sudah dikirim. Berapa yang tersisa?","babi","-"],
    ["朝にAL、夕方にBL搾乳しました。合計何Lですか。","Susu hasil pemerahan pagi A liter dan sore B liter. Berapa totalnya?","L","+"],
    ["牧草がA束あり、1束Bkgです。合計何kgですか。","Ada A ikat rumput, masing-masing B kg. Berapa berat seluruhnya?","kg","×"],
  ],
  food: [
    ["A箱にそれぞれB袋入れます。合計何袋ですか。","Kemas B bungkus per kotak untuk A kotak. Berapa bungkus totalnya?","bungkus","×"],
    ["生地AgをB等分します。1個何gですか。","Adonan A gram dibagi B sama rata. Berapa berat satu bagian?","g","÷"],
    ["製品A個のうちB個が不良です。良品は何個ですか。","Dari A produk, B cacat. Berapa produk yang lolos?","produk","-"],
    ["小麦粉AkgとBkgを混ぜます。合計何kgですか。","Campurkan tepung A kg dan B kg. Berapa totalnya?","kg","+"],
    ["毎分B本ずつA分間充填します。合計何本ですか。","Mesin mengisi B botol per menit selama A menit. Berapa botol diisi?","botol","×"],
    ["ラベルA枚を1箱B枚ずつ使います。何箱分ですか。","Tersedia A label. Satu kotak butuh B label. Cukup untuk berapa kotak?","kotak","÷"],
  ],
  restaurant: [
    ["A卓にそれぞれB人座ります。合計何人ですか。","Ada A meja dengan B orang per meja. Berapa tamunya?","orang","×"],
    ["会計A円をB人で均等に払います。1人何円ですか。","Tagihan A yen dibagi rata untuk B orang. Berapa per orang?","yen","÷"],
    ["全A席のうちB席が使用中です。空席は何席ですか。","Ada A kursi, B terisi. Berapa kursi kosong?","kursi","-"],
    ["店内A食、持ち帰りB食です。合計何食ですか。","Ada A porsi makan di tempat dan B dibawa pulang. Berapa totalnya?","porsi","+"],
    ["1人にB枚ずつ、A人分の小皿は何枚ですか。","Setiap tamu perlu B piring kecil. Berapa piring untuk A tamu?","piring","×"],
    ["パンA個を1皿B個ずつ盛ります。何皿ですか。","Susun A roti, B buah per piring. Berapa piring diperlukan?","piring","÷"],
  ],
  kaigo: [
    ["A人にタオルをB枚ずつ配ります。全部で何枚ですか。","Bagikan B handuk untuk setiap orang dari A penghuni. Berapa totalnya?","handuk","×"],
    ["カードA枚をB人で均等に分けます。1人何枚ですか。","Bagikan A kartu permainan merata ke B orang. Berapa per orang?","kartu","÷"],
    ["参加予定者A人のうちB人が欠席しました。何人参加しましたか。","Dari A peserta kegiatan, B absen. Berapa yang hadir?","orang","-"],
    ["午前A分、午後B分散歩しました。合計何分ですか。","Jalan pagi A menit dan sore B menit. Berapa totalnya?","menit","+"],
    ["A室に椅子をB脚ずつ用意します。全部で何脚ですか。","Siapkan B kursi per kamar untuk A kamar. Berapa totalnya?","kursi","×"],
    ["折り紙A枚をB組に均等に配ります。1組何枚ですか。","Bagikan A lembar origami ke B kelompok merata. Berapa per kelompok?","lembar","÷"],
    ["エプロンA枚のうちB枚を洗濯中です。洗濯中でないのは何枚ですか。","Dari A celemek, B sedang dicuci. Berapa yang tidak sedang dicuci?","celemek","-"],
    ["面会者は昨日A人、今日B人でした。延べ何人ですか。","Kemarin ada A kunjungan dan hari ini B. Berapa totalnya?","kunjungan","+"],
  ],
  hotel: [
    ["A室にB枚ずつバスタオルを置きます。何枚必要ですか。","Siapkan B handuk mandi di setiap kamar untuk A kamar. Berapa totalnya?","handuk","×"],
    ["宿泊客A人をB台のバスに均等に分けます。1台何人ですか。","Bagi A tamu merata ke B bus. Berapa tamu per bus?","orang","÷"],
    ["全A室のうちB室が予約済みです。未予約は何室ですか。","Ada A kamar dan B sudah dipesan. Berapa yang belum dipesan?","kamar","-"],
    ["大人A人と子供B人が朝食を利用します。合計何人ですか。","Sarapan untuk A dewasa dan B anak. Berapa totalnya?","orang","+"],
    ["A階分の清掃に各階B分かかります。順番に行うと合計何分ですか。","Bersihkan A lantai bergiliran, B menit per lantai. Berapa totalnya?","menit","×"],
    ["シーツA枚を台車B台に均等に載せます。1台何枚ですか。","Bagikan A seprai merata ke B troli. Berapa per troli?","seprai","÷"],
  ],
};

function calculation([jp,id,unit,op]:Pattern, variant:number): PracticeItem {
  const b = 2 + variant % 8;
  const x = 3 + Math.floor(variant / 8);
  const a = op === "÷" ? x*b*(unit==="yen"?1000:1) : op === "-" ? x+b : x;
  const result = op === "×" ? a*b : op === "÷" ? a/b : op === "+" ? a+b : a-b;
  const format = (s:string) => s.replace(/\b[AB]\b/g, v => String(v==="A"?a:b));
  const step = unit==="yen" ? 1000 : 1;
  const start = Math.max(step,result-((variant+x)%4)*step);
  const choices = [0,1,2,3].map(n => (start+n*step)+" "+unit);
  const rule = {"+":"Jumlahkan kedua kelompok.","-":"Kurangi total dengan bagian yang sudah dialokasikan atau dikeluarkan.","×":"Kalikan kedua besaran.","÷":"Bagi total dengan jumlah kelompok atau isi per kelompok."};
  return {mode:"Hitungan", prompt:jp.replace(/[AB]/g,v=>String(v==="A"?a:b)),hint:format(id),
    answer:result+" "+unit, choices, explanation:rule[op]+" "+a+" "+op+" "+b+" = "+result+" "+unit};
}

const variants = { agriculture:16, livestock:56, food:56, restaurant:56, kaigo:16, hotel:56 };
export async function practiceFor(sector:SswSectorId) {
  const items: PracticeItem[] = cases[sector].map(([prompt,hint,answer,b,c,d,explanation])=>({
    mode:"Studi kasus",prompt,hint,answer,choices:[answer,b,c,d],explanation
  }));
  items.push(...languageItems(await glossary(sector)));
  const pool = patterns[sector];
  for(let n=0; n<pool.length*variants[sector]; n++){
    items.push(calculation(pool[n%pool.length],Math.floor(n/pool.length)));
  }
  return items;
}
