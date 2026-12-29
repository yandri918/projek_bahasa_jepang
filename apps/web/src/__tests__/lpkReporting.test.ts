import { expect, it } from "vitest";
import { allRecords, csvCell, reportCsv } from "@/lib/lpkClient";
import { LPK_QUIZ_PACKS } from "@/data/lpkCurriculumData";
import { scoreQuiz } from "@/lib/lpkServer";
import type { Pool } from "pg";

it.each([301,400])("exports all %i rows once, including equal timestamps",async count=>{
  const data=Array.from({length:count},(_,i)=>({clerkUserId:String(Math.floor(i/10)),studentName:"Siswa "+Math.floor(i/10),itemId:String(i%10),score:0,updatedAt:"2026-12-27"}));
  const result=await allRecords(async url=>{
    const start=Number(new URL("https://example.test"+url).searchParams.get("before"));
    return Response.json({configured:true,isSenseiOrAdmin:true,records:data.slice(start,start+200),next:start+200<count?String(start+200):null});
  },"org");
  expect(result.rows).toEqual(data);
  expect(reportCsv(result.rows).split("\n").slice(1)).toEqual(data.map(r=>
    `"${r.studentName}","","","${r.itemId}","0","","2026-12-27"`));
  expect(csvCell('a,"b"')).toBe('"a,""b"""');
});

it("does not accept partial reports on network failure",async()=>{
  await expect(allRecords(async url=>url.includes("before=") ?
    Response.json({error:"offline"},{status:503}) :
    Response.json({configured:true,isSenseiOrAdmin:true,records:[],next:"42"}),"org")).rejects.toThrow();
});

it.each([true,false])("rejects duplicate rows or lost class access (teacher=%s)",async teacher=>{
  await expect(allRecords(async url=>{
    const first=!url.includes("before=");
    return Response.json({configured:true,isSenseiOrAdmin:first||teacher,next:first?"42":null,
      records:[{clerkUserId:"A",itemId:"quiz",updatedAt:"2026-12-27"}]});
  },"org")).rejects.toThrow(teacher?"Data laporan berulang":"Akses laporan kelas berubah");
});

it("scores the server version and rejects missing answers",async()=>{
  const quiz=LPK_QUIZ_PACKS[0];
  const session={userId:"student",orgId:"class",name:"A",email:"",isSenseiOrAdmin:false,canManageCertificate:false};
  const answers=Object.fromEntries(quiz.questions.map(q=>[q.id,(q.correctIndex+1)%q.options.length]));
  const grade=(input:unknown)=>scoreQuiz({} as Pool,session,quiz.id,quiz.kind,{answers:input,score:100,version:"standard-v1"});
  expect((await grade(answers))?.score).toBe(0);
  expect(await grade({})).toBeNull();
});
