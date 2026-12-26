// Each observation is linked to an action and its rationale, in Japanese and Indonesian.
type Topic = {title:string;rows:string[][]};
const tasks = [
  [0,2,"どの対応が適切ですか。","Tindakan mana yang sesuai?"],
  [2,4,"作業の目的は何ですか。","Apa tujuan tindakan ini?"],
  [4,0,"この目的に最も関係する状況はどれですか。","Situasi mana yang paling berkaitan dengan tujuan ini?"],
  [4,2,"この目標を達成するには何をしますか。","Apa yang perlu dilakukan untuk mencapai sasaran ini?"],
  [2,0,"この作業が必要な場面はどれですか。","Situasi mana yang membutuhkan tindakan ini?"],
] as const;
const keys=["A","B","C","D"] as const;

export type AdditionalPackId<P extends string> = `${P}-case-${number}`;

// Deterministic permutation keeps answer keys stable between sessions.
function permute<T>(input:T[], seed:number) {
  const values=[...input];
  for(let i=values.length-1;i>0;i--){
    seed=seed*48271%2147483647;
    const j=Math.floor(seed*(i+1)/2147483647);
    [values[i],values[j]]=[values[j],values[i]];
  }
  return values;
}

export function tg1Bank<P extends string>(prefix:P,offset:number,topics:Topic[]) {
  const packs=topics.map(({title},i)=>({
    id:`${prefix}-case-${i+1}` as AdditionalPackId<P>,
    code:"Paket "+(offset+i+1),group:"Praktik TG1",label:title,
    desc:"5 situasi × 5 pertanyaan tentang kondisi, tindakan, dan tujuan kerja.",
  }));
  const questions=topics.flatMap(({title,rows},p)=>{
    const packId=packs[p].id;
    const seed=prefix.charCodeAt(0)*719+p*15331;
    const positions=permute(Array.from({length:25},(_,i)=>(i+p)%4),seed);
    return tasks.flatMap(([source,target,ja,idn],focus)=>rows.map((_,i)=>{
      const index=focus*5+i;
      const row=rows[(i+focus*2)%5];
      const alternatives=permute(rows.filter(r=>r!==row),seed+index*32719).slice(0,3);
      const correct=positions[index];
      alternatives.splice(correct,0,row);
      const options=alternatives.map((r,j)=>({
        key:keys[j],textJa:r[target],textId:r[target+1],
        text:r[target]+" · "+r[target+1],
      }));
      const context=[
        "Tujuannya adalah "+row[5].toLowerCase()+".",
        "Langkah ini digunakan dalam situasi “"+row[1]+"”.",
        "Tindakan terkait adalah “"+row[3]+"”.",
        "Contoh penerapannya ketika menghadapi situasi “"+row[1]+"”.",
        "Tindakan ini bertujuan untuk "+row[5].toLowerCase()+".",
      ][focus];
      return {
        id:packId+"-q"+(index+1),packId,subTopic:title,
        questionJa:"「"+row[source]+"」 "+ja,
        questionId:"“"+row[source+1]+"” "+idn,
        correctKey:keys[correct],options,
        explanationId:row[target]+" — "+row[target+1]+". "+context,
      };
    }));
  });
  return {packs,questions};
}
