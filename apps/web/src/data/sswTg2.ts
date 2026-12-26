import cases from "./sswTg2Cases.json";

export type TgSector = keyof typeof cases;
export type Pair = [string,string];
export type TgItem = {
  id:string; prompt:Pair; options:Pair[]; correct:number; explanation:string;
};
export type TgPack = { title:string; reference?:string; items:TgItem[] };

export const manualUrl = (code:string) => "https://asat-nca.jp/jp/images/ASAT_"+code+"2_jpn1.pdf";

const focus = [
  [0,2,"班長としてどの対応を選びますか。","Tindakan apa yang dipilih ketua tim?"],
  [2,4,"この作業の主な目的は何ですか。","Apa tujuan utama tindakan tersebut?"],
  [4,6,"この目的に最も関係の深い記録はどれですか。","Indikator mana yang paling relevan dengan tujuan ini?"],
  [6,0,"この記録が最も役立つのはどの場面ですか。","Situasi mana yang paling membutuhkan catatan ini?"],
  [4,2,"この目標のために何を指示しますか。","Instruksi apa yang mendukung sasaran ini?"],
] as const;

function buildItem(sector:TgSector, pack:number, index:number, prompt:Pair,
  answer:Pair, others:Pair[], explanation:string):TgItem {
  // Stable order for review. Do not rely on lexical order of distractors.
  let seed = (pack+1)*129701 + (index+1)*31793 + (sector==="agriculture"?1919:3711);
  const options = [answer,...others];
  for (let i=3;i>0;i--) {
    seed = (seed*48271)%2147483647;
    const j = Math.floor(seed*(i+1)/2147483647);
    [options[i],options[j]]=[options[j],options[i]];
  }
  return {id:sector+"-tg2-"+(pack+1)+"-"+(index+1),prompt,options,correct:options.indexOf(answer),explanation};
}

const topics = [
  ["Stok bahan","種子|benih","配合飼料|pakan campuran"],
  ["Persediaan bahan pendukung","培養土|media tanam","敷料|alas kandang"],
  ["Sortasi hasil","トマト|tomat","鶏卵|telur ayam"],
  ["Pemeriksaan mutu","収穫したリンゴ|apel panen","集荷した生乳|susu terkumpul"],
  ["Produktivitas tim","苗の移植|pindah tanam","牛床の清掃|pembersihan tempat istirahat sapi"],
  ["Pembagian tenaga","果実の袋掛け|pembungkusan buah","飼料袋の運搬|pengangkutan karung pakan"],
  ["Pengiriman hasil","野菜の出荷|pengiriman sayur","卵の出荷|pengiriman telur"],
  ["Distribusi sarana","育苗トレーの配送|distribusi baki bibit","乾草の配送|distribusi rumput kering"],
];

function report(sector:TgSector, type:number, row:number) {
  const t=topics[type];
  const [jp,id]=t[sector==="agriculture"?1:2].split("|");
  const n=type*5+row+(sector==="livestock"?3:0);
  const a=12+n*2, b=3+n%5, c=2+n%4;
  const label = [jp+"・"+(row+1)+"班",id+" · tim "+(row+1)];
  const kg:Pair=["kg","kg"], pct:Pair=["%","%"], tasks:Pair=["件","tugas"], boxes:Pair=["箱","kotak"];
  const unit:Pair=type===2?["個","butir"]:["L","liter"];
  const tasksForRow:{q:Pair;value:number;unit:Pair;formula:string}[]=[];
  const ask=(ja:string,ind:string,value:number,u:Pair,formula:string)=>{
    tasksForRow.push({q:[ja,ind],value,unit:u,formula});
  };
  let data:Pair;
  if(type<2){
    const opening=a*10, received=b*10, used=c*10, reserve=opening+received+20;
    data=[`開始時${opening}kg、入庫${received}kg、使用${used}kg、目標在庫${reserve}kg。毎日同量を使用。`,
      `Stok awal ${opening} kg, masuk ${received} kg, pemakaian ${used} kg per hari, target stok ${reserve} kg. Penerimaan hanya pada hari pertama.`];
    ask("使用前の総量は？","Berapa stok setelah penerimaan sebelum dipakai?",opening+received,kg,`${opening} + ${received}`);
    ask("初日の終了在庫は？","Berapa stok akhir hari pertama?",opening+received-used,kg,`${opening} + ${received} − ${used}`);
    ask("初日の在庫の純増減は？","Berapa perubahan bersih stok hari pertama?",received-used,kg,`${received} − ${used}`);
    ask("二日目終了時の残量は？","Berapa sisa akhir hari kedua?",opening+received-2*used,kg,`${opening} + ${received} − 2 × ${used}`);
    ask("初日終了時に目標まで何kg不足しますか。","Berapa kekurangan dari target pada akhir hari pertama?",reserve-opening-received+used,kg,`${reserve} − (${opening} + ${received} − ${used})`);
  } else if(type<4){
    const total=a*100, rejected=a*b, hold=a*c, ok=total-rejected-hold;
    data=[`総量${total}${unit[0]}、規格外${rejected}${unit[0]}、別に保留${hold}${unit[0]}、残りは合格。`,
      `Total ${total} ${unit[1]}, tidak sesuai standar ${rejected} ${unit[1]}, ditahan terpisah ${hold} ${unit[1]}. Sisanya lolos.`];
    ask("合格した量は？","Berapa yang lolos?",ok,unit,`${total} − ${rejected} − ${hold}`);
    ask("規格外の割合は？","Berapa persentase tidak sesuai standar?",b,pct,`${rejected} ÷ ${total} × 100`);
    ask("保留分の割合は？","Berapa persentase yang ditahan?",c,pct,`${hold} ÷ ${total} × 100`);
    ask("現時点の合格率は？","Berapa persentase lolos saat ini?",100-b-c,pct,`100 − ${b} − ${c}`);
    ask("保留分が全て合格すると合格量は？","Berapa yang lolos jika semua yang ditahan kemudian lolos?",total-rejected,unit,`${total} − ${rejected}`);
  } else if(type<6){
    const total=a*b*c;
    data=[`${b}人が各${c}時間で計${total}件。全員の作業速度は同じで一定。`,
      `${b} pekerja masing-masing bekerja ${c} jam dan menyelesaikan total ${total} tugas. Laju setiap pekerja sama dan konstan.`];
    ask("延べ作業時間は？","Berapa total jam-orang?",b*c,["人時","jam-orang"],`${b} × ${c}`);
    ask("一人の一時間の件数は？","Berapa tugas per orang per jam?",a,tasks,`${total} ÷ ${b} ÷ ${c}`);
    ask("全員で一時間に何件ですか。","Berapa tugas tim per jam?",a*b,tasks,`${total} ÷ ${c}`);
    ask("一人が全時間で終えた件数は？","Berapa total tugas setiap orang?",a*c,tasks,`${total} ÷ ${b}`);
    ask("同じ時間で一人増やすと合計何件ですか。","Berapa total jika ditambah satu pekerja dengan laju dan durasi sama?",a*(b+1)*c,tasks,`${total} + ${total} ÷ ${b}`);
  } else {
    const total=a*b+c,capacity=b*4, full=Math.floor(total/capacity), left=total%capacity;
    data=[`全${total}箱、車両は一回最大${capacity}箱。毎回できるだけ多く運ぶ。`,
      `Ada ${total} kotak. Kendaraan memuat maksimal ${capacity} kotak per perjalanan. Isi semaksimal mungkin setiap kali.`];
    ask("満載できる回数は？","Berapa perjalanan bermuatan penuh?",full,["回","perjalanan"],`Bulatkan ke bawah ${total} ÷ ${capacity}`);
    ask("満載分を除いた残りは？","Berapa sisa setelah semua muatan penuh?",left,boxes,`${total} − ${full} × ${capacity}`);
    ask("最少の運搬回数は？","Berapa perjalanan minimum termasuk sisa?",Math.ceil(total/capacity),["回","perjalanan"],`Bulatkan ke atas ${total} ÷ ${capacity}`);
    ask("二回運んだ後の残りは？","Berapa sisa setelah dua perjalanan?",total-2*capacity,boxes,`${total} − 2 × ${capacity}`);
    ask("最後の便の空きは何箱分ですか。","Berapa kapasitas kosong pada perjalanan terakhir?",(capacity-left)%capacity,boxes,`${Math.ceil(total/capacity)} × ${capacity} − ${total}`);
  }
  return {label,data,tasksForRow};
}

export function tgPacks(sector:TgSector):TgPack[]{
  const packs:TgPack[]=cases[sector].map(({title,manual,page,rows},p)=>({
    title,reference:manualUrl(manual),items:focus.flatMap(([from,to,jp,id],k)=>rows.map((_,j)=>{
      const r=(j+2*k)%5, row=rows[r];
      const pair=(x:string[]):Pair=>[x[to],x[to+1]];
      const others=rows.filter(x=>x!==row);
      others.splice((k+j)%4,1);
      const reason=[
        "Langkah ini dipilih untuk "+row[5].toLowerCase()+".",
        "Periksa hasilnya melalui "+row[7].toLowerCase()+".",
        "Indikator ini dipakai saat "+row[1].toLowerCase()+".",
        "Tindak lanjut yang sesuai adalah "+row[3].toLowerCase()+".",
        "Gunakan "+row[7].toLowerCase()+" untuk memeriksa hasilnya.",
      ][k];
      return buildItem(sector,p,k*5+j,["「"+row[from]+"」 "+jp,"“"+row[from+1]+"” "+id],
        pair(row),others.map(pair),row[to+1]+". "+reason+" Acuan topik: ASAT 2, bagian mulai hlm. "+page+".");
    }))
  }));
  topics.forEach(([title],t)=>{
    const reports=Array.from({length:5},(_,r)=>report(sector,t,r));
    packs.push({title:title+" · "+reports[0].label[1].split(" · ")[0],items:Array.from({length:25},(_,i)=>{
      const {label,data,tasksForRow}=reports[i%5];
      const {q,value,unit,formula}=tasksForRow[Math.floor(i/5)];
      const pair=(v:number):Pair=>[v+" "+unit[0],v+" "+unit[1]];
      const step=unit[0]==="kg"?10:1;
      const base=value-((t+i+Math.floor(i/5))%4)*step;
      const first=unit[0]==="kg" && i>=10 && i<15 ? base : Math.max(0,base);
      const options=[0,1,2,3].map(n=>first+n*step).filter(v=>v!==value);
      return buildItem(sector,t+12,i,[label[0]+"。"+data[0]+q[0],label[1]+". "+data[1]+" "+q[1]],
        pair(value),options.map(pair),formula+" = "+pair(value)[1]+".");
    })});
  });
  return packs;
}
