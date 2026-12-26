import type { KaigoQuestion } from "./sswKaigoData";
import cases from "./sswKaigoCases.json";
import notes from "./sswKaigoNotes.json";

export type AppliedId = `kaigo-${number}`;
type Pair = [string,string];
const keys = ["A","B","C","D"] as const;

const skills = [
  [0,2,"この場面で適切な対応はどれですか。","Tindakan mana yang tepat dalam situasi ini?"],
  [2,4,"この対応の主な目的は何ですか。","Apa tujuan utama tindakan ini?"],
  [6,0,"この言葉はどの場面に合いますか。","Situasi mana yang sesuai dengan ucapan ini?"],
  [0,6,"この場面で使う言葉はどれですか。","Apa yang sebaiknya diucapkan dalam situasi ini?"],
  [4,2,"この目的に合う支援はどれですか。","Tindakan apa yang mendukung tujuan ini?"],
] as const;
const reading = [
  [0,"記録の対象者は誰ですか。","Siapa yang dibahas dalam catatan?","Nama sebelum さん menunjukkan orang yang dibahas."],
  [2,"記録の時刻は何時ですか。","Pukul berapa kejadian dicatat?","Waktu di awal baris menggunakan format 24 jam."],
  [4,"どこで活動しましたか。","Di mana kegiatan dilakukan?","Kata sebelum で menunjukkan tempat kegiatan."],
  [6,"すでに終えたことはどれですか。","Kegiatan apa yang sudah dilakukan?","Bentuk lampau た atau だ menandai kegiatan yang sudah dilakukan."],
  [8,"この後の予定はどれですか。","Apa rencana selanjutnya?","Kata 予定 menunjukkan rencana, bukan kegiatan yang sudah selesai."],
] as const;

function build(id:AppliedId,title:string, rows:string[][], record:boolean):KaigoQuestion[] {
  return Array.from({length:25},(_,i)=>{
    const focus=Math.floor(i/5);
    const pos=(i+focus*2)%5;
    const row=rows[pos];
    const [from,to,jp,idn]=skills[focus];
    const [field,askJa,askId,clue]=reading[focus];
    const target=record?field:to;
    const get=(r:string[]):Pair=>[r[target],r[target+1]];
    const [answerJa,answerId]=get(row);
    const [name,latin,time,,place,location,done,activity,next,plan]=row;
    const ja=record?`${time}　${name}さんは${place}で${done}。${next}。\n${askJa}`:`「${row[from]}」${jp}`;
    const ind=record?`${time} · ${latin} ${activity} di ${location} dan ${plan}. ${askId}`:`“${row[from+1]}” ${idn}`;
    const explanation=record?clue:[
      "Tujuannya adalah "+row[5].toLowerCase()+".",
      "Konteksnya adalah “"+row[1]+"”. Perhatikan kebutuhan pengguna ketika memilih tujuan.",
      "Ucapan ini mendukung tindakan “"+row[3]+"”.",
      "Ungkapan ini sesuai dengan tujuan “"+row[5]+"”.",
      "Contohnya ketika pengguna berada dalam situasi “"+row[1]+"”.",
    ][focus];
    const distractors=rows.filter(r=>r!==row);
    distractors.splice((pos+focus)%4,1);
    const available=[row,...distractors];
    // Reproducible shuffle so saved choices keep their meaning.
    let seed=Number(id.slice(6))*11027+(i+1)*83717;
    for(let k=3;k>0;k--){
      seed=seed*48271%2147483647;
      const j=Math.floor(seed*(k+1)/2147483647);
      [available[k],available[j]]=[available[j],available[k]];
    }
    return {
      id:id+"-"+(i+1),part:record||focus===2||focus===3?"japanese":"skill",
      subChapterCode:title,questionJa:ja,questionId:ind,
      options:available.map((r,j)=>({key:keys[j],textJa:get(r)[0],textId:get(r)[1]})),
      correctKey:keys[available.indexOf(row)],
      explanationId:answerJa+" — "+answerId+". "+explanation,
    };
  });
}

export const appliedKaigo=[...cases,...notes.map(group=>({...group,jp:"介護記録の読解"}))].map((group,i)=>{
  const id:AppliedId=`kaigo-${i+6}`;
  const record=i>=cases.length;
  const rows=group.rows.map(r=>record?[...r.slice(0,3),r[2].replace(":","."),...r.slice(3)]:r);
  return {
    id,titleId:"Paket "+(i+6)+" · "+group.title,
    titleJa:group.jp,
    descriptionId:record?"5 catatan kerja × 5 pertanyaan pemahaman.":"5 situasi × 5 pertanyaan tindakan, tujuan dan komunikasi.",
    items:build(id,group.title,rows,record),
  };
});
