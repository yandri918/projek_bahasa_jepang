import { it,expect } from "vitest";
import { readFileSync,writeFileSync } from "node:fs";
import { JFT_PRACTICE_QUESTIONS } from "@/data/jftBasicData";
import { JLPT_N1_TRYOUT_CONFIG } from "@/data/jlptN1TryoutData";
import { JLPT_N2_TRYOUT_QUESTIONS } from "@/data/jlptN2TryoutData";
import { JLPT_N3_TRYOUT_CONFIG } from "@/data/jlptN3TryoutData";
import { JLPT_N4_TRYOUT_QUESTIONS } from "@/data/jlptN4TryoutData";
import { JLPT_N5_TRYOUT_CONFIG } from "@/data/jlptN5TryoutData";
import { CHOUKAI_QUESTIONS } from "@/data/choukaiData";
import { IM_FUKUSHUU_QUIZ } from "@/data/imJapanCurriculum";
import { PLACEMENT_QUESTIONS } from "@/data/placementTest";
import { PEMULA_FUKUSHUU_EXAMS } from "@/data/pemulaFukushuuData";
import { PEMULA_FUKUSHUU_BOOK2_EXAMS } from "@/data/pemulaFukushuu2Data";
import { LPK_QUIZ_PACKS } from "@/data/lpkCurriculumData";
import { BELAJAR_UNITS } from "@/data/belajarCurriculum";
import { AGRI_CBT_QUESTIONS } from "@/data/sswAgricultureData";
import { RESTAURANT_CBT_QUESTIONS } from "@/data/sswRestaurantData";
import { HOTEL_CBT_QUESTIONS } from "@/data/sswHotelData";
import { FOOD_CBT_QUESTIONS } from "@/data/sswFoodData";
import { LIVESTOCK_CBT_QUESTIONS } from "@/data/sswLivestockData";
import { KAIGO_CHAPTER_1_QUESTIONS } from "@/data/sswKaigoData";
import { KAIGO_CHAPTER_2_QUESTIONS,KAIGO_CHAPTER_3_QUESTIONS,KAIGO_CHAPTER_4_QUESTIONS,KAIGO_JAPANESE_EXAM_QUESTIONS } from "@/data/sswKaigoExtraBank";
import { appliedKaigo } from "@/data/sswKaigoApplied";
import { retrieveCurriculumContext } from "@/lib/ragRetriever";
import { JLPT_N2_DURATION_SECONDS } from "@/lib/jlptN2Scoring";
import { JLPT_N4_DURATION_SECONDS } from "@/lib/jlptN4Scoring";
import { JFT_CBT_DURATION_SECONDS } from "@/lib/jftCbtScoring";
import { examSpecs } from "@/lib/jftExamSession";
import { JFT_IRODORI_TRIAL_EXAM } from "@/data/jftIrodoriTrialExam";
import { KAIGO_NIHONGO_QUIZ } from "@/data/sswKaigoNihongoData";
import { mathQuestions,japaneseQuestions } from "@/data/imJapanPractice";

const staticBanks:Record<string,readonly unknown[]> = {
  Irodori:JFT_IRODORI_TRIAL_EXAM,KaigoBahasa:KAIGO_NIHONGO_QUIZ,
  IMMatematika:mathQuestions,IMBahasa:japaneseQuestions,
  JFT:JFT_PRACTICE_QUESTIONS,N1:JLPT_N1_TRYOUT_CONFIG.questions,N2:JLPT_N2_TRYOUT_QUESTIONS,
  N3:JLPT_N3_TRYOUT_CONFIG.questions,N4:JLPT_N4_TRYOUT_QUESTIONS,N5:JLPT_N5_TRYOUT_CONFIG.questions,
  Menyimak:CHOUKAI_QUESTIONS,IM:IM_FUKUSHUU_QUIZ,Penempatan:PLACEMENT_QUESTIONS,
  Pengulangan:[...PEMULA_FUKUSHUU_EXAMS,...PEMULA_FUKUSHUU_BOOK2_EXAMS].flatMap(e=>e.questions),
  LPK:LPK_QUIZ_PACKS.flatMap(e=>e.questions),Unit:BELAJAR_UNITS.flatMap(e=>e.exercises),
  Pertanian:AGRI_CBT_QUESTIONS,Restoran:RESTAURANT_CBT_QUESTIONS,Hotel:HOTEL_CBT_QUESTIONS,
  Pangan:FOOD_CBT_QUESTIONS,Ternak:LIVESTOCK_CBT_QUESTIONS,
  Kaigo:[...KAIGO_CHAPTER_1_QUESTIONS,...KAIGO_CHAPTER_2_QUESTIONS,...KAIGO_CHAPTER_3_QUESTIONS,
    ...KAIGO_JAPANESE_EXAM_QUESTIONS,...appliedKaigo.flatMap(p=>p.items)]
};
type Row = Record<string,any>;
const norm=(s:unknown)=>String(s??"").normalize("NFKC").trim().replace(/\s+/g," ");
it("audits local learning data and answer integrity",()=>{
  const banks={...staticBanks};
  let grammarExamples=0;
  const counts:Record<string,number>={},issues:Record<string,string[]>={};
  const check=(condition:unknown,code:string,id:string)=>{if(!condition)(issues[code]??=[]).push(id)};
  const seen=new Map<string,string>();
  function unique(code:string,key:string,id:string){
    const k=code+":"+key,first=seen.get(k);
    if(first)check(false,code,id+" = "+first);else seen.set(k,id);
  }
  for(const kind of ["kanji","vocab","bunpou","bank-soal"]){
    for(const level of [1,2,3,4,5]){
      const name=kind+"-n"+level;
      const rows:Row[]=JSON.parse(readFileSync("public/data/"+name+".json","utf8"));
      const lite:Row[]=kind==="kanji"?JSON.parse(readFileSync("public/data/"+name+"-lite.json","utf8")):[];
      if(kind==="kanji")expect(lite.length).toBe(rows.length);
      const byCharacter=new Map(lite.map(r=>[r.character,r]));
      if(kind==="bank-soal")banks[name]=rows;
      counts[name]=rows.length;
      expect(rows.length).toBeGreaterThan(0);
      for(const r of rows){
        const id=name+":"+r.id;
        unique("id",kind+":"+r.id,id);
        check((r.jlpt_level??r.jlptLevel)===level,"level",id);
        if(kind==="bank-soal")continue;
        if(kind==="bunpou"){
          unique("pattern",norm(r.pattern),id);
          check([r.pattern,r.formation,r.meaning_id,r.explanation_id].every(norm),"grammarFields",id);
          check(!r.explanation_id?.includes("Gunakan AI Sensei di bawah"),"template",id);
          check(r.examples?.length,"noGrammarExamples",id);
          grammarExamples+=r.examples?.length??0;
          r.examples?.forEach((e:Row,i:number)=>check(norm(e.ja)&&norm(e.id),"examplePair",id+":"+i));
          continue;
        }
        check(r.meanings_id?.some(norm),"meaning",id);
        check(r.meanings_id?.join()!==r.meanings_en?.join(),"sameAsEnglish",id);
        if(kind==="kanji"){
          unique("kanji",r.character,id);
          const other=byCharacter.get(r.character);
          check(["onyomi","kunyomi"].every(f=>JSON.stringify(other?.[f])===JSON.stringify(r[f])),"liteMismatch",id);
          check(r.onyomi?.length||r.kunyomi?.length,"noReading",id);
          check([...(r.onyomi??[]),...(r.kunyomi??[])].every(x=>norm(x)&&!/[a-zA-Z]/.test(x)),"readingFormat",id);
        }else{
          unique("wordReading",norm(r.word)+"|"+norm(r.reading),id);
          check(norm(r.word)&&norm(r.reading),"vocabFields",id);
          check(norm(r.example_ja)&&norm(r.example_id),"noVocabPair",id);
          if(/\b(the|she|he|they|you|his|her|was|were|their)\b/i.test(r.example_id))check(false,"possibleEnglish",id);
        }
      }
    }
  }
  for(const [name,rows] of Object.entries(banks)){
    expect(rows.length).toBeGreaterThan(0);
    counts[name]=rows.length;
    (rows as Row[]).forEach((r,i)=>{
      const id=name+":"+(r.id??i);
      const options:Row[] = r.options??r.choices??[];
      const labels=options.map(o=>norm(typeof o==="string"?o:o.textJa??o.text??o.label));
      const index=r.correctIndex??r.answerIndex??(r.correctKey!=null?options.findIndex(o=>o.key===r.correctKey):options.indexOf(r.correctAnswer??r.answer));
      check(labels.length>=2&&labels.every(Boolean),"options",id);
      check(Number.isInteger(index)&&index>=0&&index<options.length&&(r.correctAnswer==null||options[index]===r.correctAnswer),"key",id);
      check(new Set(labels).size===labels.length,"repeatedChoice",id);
      check(norm(r.explanationId??r.explanation),"noExplanation",id);
      const stem=norm(r.promptJa||r.questionJa||r.promptId||r.questionId||r.prompt);
      check(stem,"noPrompt",id);
      if(stem)unique("repeatQuestion",JSON.stringify([name,stem,r.contextJa,r.audioScriptJa,r.scriptLines,labels.sort()]),id);
    });
  }
  const probes=["食べる","毎朝","学校","水","日本語","〜ている","〜たい","〜は"];
  const hits=probes.map(query=>{
    const titles=retrieveCurriculumContext(query,5,3).cards.map(c=>c.title);
    const rank=titles.findIndex(t=>t===query||t.startsWith(query+" ("))+1;
    check(rank>0,"notInTop3",query);
    return {query,titles,rank};
  });
  const unrelated=retrieveCurriculumContext("zzzxxyy987654321",5).cards.map(c=>c.title);
  check(!unrelated.length,"unmatchedQuery","zzzxxyy987654321");
  const minutes=[JLPT_N1_TRYOUT_CONFIG.durationMinutes,JLPT_N2_DURATION_SECONDS/60,
    JLPT_N3_TRYOUT_CONFIG.durationMinutes,JLPT_N4_DURATION_SECONDS/60,JLPT_N5_TRYOUT_CONFIG.durationMinutes];
  [165,155,140,115,90].forEach((n,i)=>check(minutes[i]===n,"duration","N"+(i+1)));
  const jft={minutes:JFT_CBT_DURATION_SECONDS/60,sections:examSpecs(true).map(s=>s.questionCount),
    pending:JFT_PRACTICE_QUESTIONS.filter(q=>q.competency.review==="pending").length};
  const totals=Object.fromEntries(Object.entries(issues).map(([k,v])=>[k,v.length]));
  const report={counts,grammarExamples,questions:Object.values(banks).reduce((n,a)=>n+a.length,0),minutes,jft,totals,hits,unrelated,issues};
  if(process.env.AUDIT_OUT)writeFileSync(process.env.AUDIT_OUT,JSON.stringify(report,null,2)+"\n");
  console.log({totals,jft,questions:report.questions});
  for(const key of ["id","level","options","key","noReading","vocabFields","noPrompt","liteMismatch","examplePair","grammarFields","noGrammarExamples"])expect.soft(issues[key]??[],key).toEqual([]);
  // Guard against regression while known editorial findings are still open.
  const limits={meaning:51,noExplanation:301,repeatedChoice:1,duration:1,template:500,noVocabPair:2669};
  for(const [code,limit] of Object.entries(limits))expect(totals[code]??0,code).toBeLessThanOrEqual(process.env.ACADEMIC_STRICT==="1"?0:limit);
  expect(jft.minutes).toBe(60);
  expect(jft.sections).toHaveLength(4);
  expect(jft.sections.reduce((sum,n)=>sum+n,0)).toBe(50);
});
