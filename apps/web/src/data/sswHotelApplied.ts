import type { HotelQuestion, HotelPackId } from "./sswHotelData";
import { hotelScenarios } from "./sswHotelScenarios";

const prompts = [
  ["situation","action","この場面に合う対応はどれですか。","Tindakan mana yang sesuai dengan situasi ini?"],
  ["phrase","situation","この言葉を使う場面はどれですか。","Kapan ungkapan ini paling tepat digunakan?"],
  ["action","goal","この対応の主な目的は何ですか。","Apa tujuan utama tindakan ini?"],
  ["risk","phrase","この問題を防ぐために使える言葉はどれですか。","Ucapan mana yang membantu mencegah masalah ini?"],
  ["goal","risk","この目標を達成できない場合のリスクはどれですか。","Risiko mana yang terkait langsung jika tujuan ini tidak tercapai?"],
] as const;

export const appliedPacks = hotelScenarios.map(({title,group},i)=>({
  id: ("hp"+(7+i)) as HotelPackId, code: "Paket "+(7+i), label:title, group,
  desc:"5 skenario × 5 soal tentang tindakan, situasi, tujuan, ungkapan dan risiko",
}));

const keys = ["A","B","C","D"] as const;
// Stable order keeps previously selected answers valid on re-render.
export const appliedQuestions: HotelQuestion[] = hotelScenarios.flatMap(({cases,title},pack)=>
  prompts.flatMap(([cue,target,jp,id],focus)=>cases.map((_,slot)=>{
    const row = (slot+2*focus)%cases.length;
    const item = cases[row];
    const number = pack*25+focus*5+slot;
    const correct = ([2,0,3,1,1,3,0,2,3,2,1,0][number%12]+pack)%4;
    const other = cases.filter(c=>c!==item);
    other.splice((number+focus)%4,1);
    if ((number+row)%2) other.reverse();
    other.splice(correct,0,item);
    const [jaCue,idCue] = item[cue];
    const explanationId = [
      item.action[1]+". Langkah ini sesuai dengan situasi “"+item.situation[1]+"” karena membantu mencegah masalah berikut: "+item.risk[1]+".",
      item.situation[1]+". Perhatikan maksud ucapan “"+item.phrase[1]+"” dan kaitannya dengan tujuan berikut: "+item.goal[1]+".",
      item.goal[1]+". Dalam situasi “"+item.situation[1]+"”, langkah yang mendukung tujuan tersebut adalah “"+item.action[1]+"”.",
      item.phrase[1]+" Ucapan ini mendukung tindakan “"+item.action[1]+"” untuk mengurangi risiko “"+item.risk[1]+"”.",
      item.risk[1]+". Untuk mengurangi risiko ini, pilih tindakan “"+item.action[1]+"” dengan tujuan “"+item.goal[1]+"”.",
    ][focus];
    return {
      id:"hotel-case-"+(number+1),
      packId:appliedPacks[pack].id,
      subTopic:title,
      questionJa:"「"+jaCue+"」 "+jp,
      questionId:"“"+idCue+"” "+id,
      options:other.map((c,i)=>({key:keys[i], textJa:c[target][0], textId:c[target][1]})),
      correctKey:keys[correct],
      explanationId,
      sourcePage:item.page,
    };
  }))
);
