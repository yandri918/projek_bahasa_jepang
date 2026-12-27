type Field = {
  label: string;
  initial: number;
  integer?: boolean;
  allowZero?: boolean;
  percent?: boolean;
};

type Step = [label: string, expression: string, result: number, unit: string];
type Formula = {
  title: string;
  rule: string;
  fields: Field[];
  calculate: (values: number[], formatted: string[]) => Step[] | string;
};

const field = (label: string, initial: number, allowZero = false): Field => ({ label, initial, allowZero });
const count = (label: string, initial: number, allowZero = false): Field => ({ label, initial, integer: true, allowZero });
const percent = (label: string, initial: number, allowZero = true): Field => ({ label, initial, percent: true, allowZero });
const format = new Intl.NumberFormat("id-ID", { maximumFractionDigits: 6 });
export function displayNumber(value: number) {
  if (value !== 0 && Math.abs(value) < 0.000001) return value.toExponential(3).replace(".", ",");
  return format.format(value);
}

function npk(single: boolean): Formula {
  return {
    title: single ? "NPK satu karung" : "NPK beberapa karung",
    rule: "Berat tiap komponen = berat total pupuk × persentase pada label ÷ 100. Gunakan dasar kadar yang sama dengan label pupuk.",
    fields: [
      ...single ? [] : [count("Jumlah karung", 4)],
      field("Berat per karung (kg)", single ? 20 : 25),
      percent("N (%)", single ? 10 : 11), percent("P₂O₅ (%)", single ? 8 : 6), percent("K₂O (%)", 8),
    ],
    calculate(values) {
      const [bags, weight, ...rates] = single ? [1, ...values] : values;
      if (rates.reduce((a,b) => a+b, 0) > 100 + 1e-10) return "Jumlah ketiga kadar tidak boleh melebihi 100%.";
      const total = bags * weight;
      return [
        ["Total pupuk", displayNumber(bags)+" × "+displayNumber(weight), total, "kg"],
        ...rates.map((rate, i): Step => [
          ["Nitrogen (N)", "Fosfat (P₂O₅)", "Kalium (K₂O)"][i],
          displayNumber(total)+" × "+displayNumber(rate)+" ÷ 100", total*rate/100, "kg",
        ]),
      ];
    },
  };
}

function ratio(title: string, base: Field, part: Field): Formula {
  return {
    title, fields: [base,part], rule: part.label+" ÷ "+base.label.toLowerCase()+" × 100%",
    calculate: ([a,b],[x,y]) => b > a ? part.label+" tidak boleh melebihi "+base.label.toLowerCase()+"."
      : [[title, y+" ÷ "+x+" × 100", b/a*100, "%"]],
  };
}

function scale(title:string, fields: Field[], unit:string): Formula {
  return {
    title, fields, rule: "Faktor pengali = jumlah baru ÷ jumlah acuan. Kalikan kebutuhan acuan dengan faktor tersebut.",
    calculate: ([base,amount,target],[a,b,c]) => [
      ["Faktor pengali",c+" ÷ "+a,target/base,"×"],
      [title,b+" × ("+c+" ÷ "+a+")",amount*target/base,unit],
    ],
  };
}

export const formulas = {
  npk: npk(false),
  bag: npk(true),
  target: {
    title: "Kebutuhan pupuk tunggal",
    fields: [field("Target P₂O₅ (kg)",15),percent("Kadar P₂O₅ (%)",30,false)],
    rule: "Berat pupuk = target komponen ÷ (kadar pada label ÷ 100). Contoh latihan menggunakan superfosfat.",
    calculate: ([kg,rate],[x,y]) => [
      ["Kadar desimal", y+" ÷ 100",rate/100,""],
      ["Berat pupuk",x+" ÷ ("+y+" ÷ 100)",kg*100/rate,"kg"],
    ],
  },
  dilution: {
    title: "Pengenceran larutan",
    fields: [field("Volume akhir (L)",25),field("Faktor pengenceran (×)",1000)],
    rule: "Volume pekatan = volume akhir dalam mL ÷ faktor pengenceran. Simulasi matematika ini memakai volume akhir larutan.",
    calculate: ([volume,factor],[x,y]) => factor <= 1 ? "Faktor pengenceran harus lebih besar dari 1." : [
      ["Volume akhir",x+" × 1.000",volume*1000,"mL"],
      ["Volume pekatan",displayNumber(volume*1000)+" ÷ "+y,volume*1000/factor,"mL"],
    ],
  },
  germination: ratio("Daya kecambah",count("Benih diuji",80),count("Benih berkecambah",68,true)),
  net: {
    title:"Berat bersih", fields:[field("Berat kotor (kg)",8.4),field("Berat kemasan (kg)",0.4,true)],
    rule:"Berat bersih = berat kotor − berat kemasan.",
    calculate: ([a,b],[x,y]) => b>a ? "Kemasan lebih berat dari total." : [["Berat bersih",x+" − "+y,a-b,"kg"]],
  },
  milk: {
    title:"Rata-rata produksi susu", fields:[field("Total susu (L)",210,true),count("Sapi diperah",10)],
    rule:"Bagi total susu dengan jumlah sapi yang diperah pada periode yang sama.",
    calculate: ([a,b],[x,y]) => [["Susu per sapi",x+" ÷ "+y,a/b,"L"]],
  },
  gain: {
    title:"Perubahan bobot harian",fields:[field("Bobot awal (kg)",280),field("Bobot akhir (kg)",304),count("Jumlah hari",30)],
    rule:"Perubahan per hari = (bobot akhir − bobot awal) ÷ jumlah hari. Nilai negatif berarti bobot turun.",
    calculate: ([a,b,c],[x,y,z]) => [
      ["Selisih bobot",y+" − "+x,b-a,"kg"],
      ["Perubahan harian","("+y+" − "+x+") ÷ "+z,(b-a)/c,"kg/hari"],
    ],
  },
  dry: {
    title:"Bahan kering",fields:[field("Bobot segar (kg)",100),percent("Kadar air (%)",70)],
    rule:"Kadar bahan kering = 100% − kadar air. Kalikan bobot segar dengan kadar bahan kering.",
    calculate: ([a,b],[x,y]) => [
      ["Kadar bahan kering","100 − "+y,100-b,"%"],
      ["Bobot kering",x+" × (100 − "+y+") ÷ 100",a*(100-b)/100,"kg"],
    ],
  },
  wean:ratio("Persentase penyapihan", count("Anak lahir",12),count("Anak disapih",10,true)),
  eggs:{
    title:"Produksi telur",fields:[count("Ayam petelur",200),count("Telur dihasilkan",160,true),count("Telur retak",8,true)],
    rule:"Bagi jumlah telur dengan jumlah ayam. Untuk tingkat retak, gunakan total telur sebagai pembagi.",
    calculate: ([a,b,c],[x,y,z]) => c>b ? "Telur retak melebihi total telur." : [
      ["Produksi",y+" ÷ "+x+" × 100",b/a*100,"%"],
      ...b ? [["Tingkat retak",z+" ÷ "+y+" × 100",c/b*100,"%"] as Step] : [],
    ],
  },
  feed:{
    title:"Konversi pakan", fields:[field("Pakan dikonsumsi (kg)",180),field("Kenaikan bobot (kg)",120)],
    rule:"FCR = pakan yang dikonsumsi ÷ kenaikan bobot pada periode yang sama.",
    calculate: ([a,b],[x,y]) => [["Rasio konversi pakan",x+" ÷ "+y,a/b,"kg/kg"]],
  },
  stock:{
    title:"Stok akhir",fields:[field("Stok awal (kg)",120,true),field("Masuk sekali (kg)",30,true),field("Pemakaian per hari (kg)",20,true),count("Jumlah hari",2)],
    rule:"Stok akhir = stok awal + penerimaan satu kali − total pemakaian. Selisih negatif menunjukkan kekurangan.",
    calculate: ([a,b,c,d],[w,x,y,z]) => [
      ["Total pemakaian",y+" × "+z,c*d,"kg"],
      ["Saldo stok",w+" + "+x+" − ("+y+" × "+z+")",a+b-c*d,"kg"],
    ],
  },
  quality:{
    title:"Pemeriksaan mutu", fields:[count("Unit diperiksa",500),count("Tidak sesuai",20,true),count("Ditahan",30,true)],
    rule:"Persentase lolos = jumlah yang lolos ÷ seluruh unit yang diperiksa × 100%.",
    calculate: ([a,b,c],[x,y,z]) => b+c>a ? "Jumlah ditahan dan tidak sesuai melebihi total pemeriksaan." : [
      ["Lolos",x+" − "+y+" − "+z,a-b-c,"unit"],
      ["Persentase lolos",displayNumber(a-b-c)+" ÷ "+x+" × 100",(a-b-c)/a*100,"%"],
    ],
  },
  labor:{
    title:"Produktivitas tim",fields:[count("Pekerja",4),field("Jam per orang",3),count("Tugas selesai",120,true)],
    rule:"Produktivitas per orang per jam = tugas selesai ÷ total jam-orang.",
    calculate: ([a,b,c],[x,y,z]) => [
      ["Total jam-orang",x+" × "+y,a*b,"jam-orang"],
      ["Hasil tim",z+" ÷ "+y,c/b,"tugas/jam"],
      ["Hasil per orang",z+" ÷ ("+x+" × "+y+")",c/(a*b),"tugas/jam"],
    ],
  },
  delivery:{
    title:"Kapasitas angkut",fields:[count("Jumlah kotak",53),count("Kapasitas per perjalanan",12)],
    rule:"Bagi jumlah kotak dengan kapasitas. Bulatkan ke atas bila masih ada kotak tersisa.",
    calculate: ([a,b],[x,y]) => [
      ["Perjalanan minimum",x+" ÷ "+y+" dibulatkan ke atas",Math.ceil(a/b),"kali"],
      ["Ruang kosong",displayNumber(Math.ceil(a/b))+" × "+y+" − "+x,Math.ceil(a/b)*b-a,"kotak"],
    ],
  },
  ingredients: scale("Kebutuhan bahan",[field("Produk acuan (g)",500),field("Bahan acuan (g)",300),field("Target produk (g)",5000)],"g"),
  output: scale("Hasil produksi",[field("Bahan acuan (g)",400),field("Produk acuan (g)",500),field("Bahan tersedia (g)",20000)],"g"),
  detergent: scale("Kebutuhan deterjen",[count("Baju acuan",10),field("Deterjen acuan (mL)",30),count("Baju dicuci",15)],"mL"),
  hotel:{
    title:"Hunian dan pendapatan kamar",fields:[count("Kamar siap jual",80),count("Kamar terjual",60,true),field("Omzet kamar (¥)",600000,true)],
    rule:"Hunian dan RevPAR memakai kamar siap jual. ADR memakai kamar terjual dan hanya dihitung jika ada penjualan.",
    calculate: ([a,b,c],[x,y,z]) => b>a ? "Kamar terjual melebihi kamar siap jual." : !b && c ? "Periksa omzet karena tidak ada kamar terjual." : [
      ["Hunian",y+" ÷ "+x+" × 100",b/a*100,"%"],
      ...b ? [["ADR",z+" ÷ "+y,c/b,"¥"] as Step] : [],
      ["RevPAR",z+" ÷ "+x,c/a,"¥"],
    ],
  },
} satisfies Record<string,Formula>;

export type FormulaId = keyof typeof formulas;

export function solveFormula(id:FormulaId, inputs:string[]): Step[] | string {
  const formula: Formula = formulas[id];
  const values:number[] = [];
  for (const [i, f] of formula.fields.entries()) {
    const raw = inputs[i]?.trim() ?? "";
    if (!raw) return "Lengkapi kolom "+f.label+".";
    if (!/^\d{1,9}([.,]\d{1,6})?$/.test(raw)) return "Gunakan angka tanpa pemisah ribuan, maksimal 9 digit dan 6 desimal.";
    const value = Number(raw.replace(",","."));
    if (!f.allowZero && value===0) return f.label+" harus lebih dari nol.";
    if (f.integer && !Number.isInteger(value)) return f.label+" harus berupa bilangan bulat.";
    if (f.percent && value>100) return f.label+" maksimal 100%.";
    values.push(value);
  }
  return formula.calculate(values,values.map(displayNumber));
}
