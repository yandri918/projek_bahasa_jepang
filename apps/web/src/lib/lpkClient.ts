import type { LpkStudentRecord } from "./lpkGrading";

export function classClient(user:string,org:string|null) {
  return async (url:string,init:RequestInit={})=>{
    const headers=new Headers(init.headers);
    headers.set("x-lpk-user",user);
    headers.set("x-lpk-org",org??"solo");
    const res=await fetch(url,{...init,headers});
    if(init.method==="POST" && res.ok) {
      const data=await res.clone().json();
      if(!data.ok || !(data.saved || data.graded || data.version)) throw Error("Simpan belum dikonfirmasi.");
    }
    return res;
  };
}

export async function allRecords(send:ReturnType<typeof classClient>,scope:"me"|"org") {
  const rows:LpkStudentRecord[]=[];
  let cursor:string|null=null;
  const seen=new Set<string>();
  const identities=new Set<string>();
  let teacher=false;
  do {
    const response=await send("/api/lpk/records?scope="+scope+(cursor?"&before="+encodeURIComponent(cursor):""),{cache:"no-store"});
    const page=await response.json();
    if(!response.ok || !page.configured || !Array.isArray(page.records)) throw Error("Laporan belum lengkap");
    if(scope==="org" && page.isSenseiOrAdmin!==true) throw Error("Akses laporan kelas berubah");
    for(const row of page.records) {
      const identity=JSON.stringify([row.clerkUserId,row.itemId]);
      if(identities.has(identity)) throw Error("Data laporan berulang");
      identities.add(identity);
      rows.push(row);
    }
    teacher=page.isSenseiOrAdmin===true;
    cursor=page.next;
    if(cursor && seen.has(cursor)) throw Error("Halaman berulang");
    if(cursor) seen.add(cursor);
  } while(cursor);
  return {teacher,rows:rows.sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt))};
}

export function csvCell(value:unknown) {
  const s=String(value??"");
  const safe=/^\s*[=+@-]/.test(s) ? "'"+s : s;
  return '"'+safe.replace(/"/g,'""')+'"';
}

export function reportCsv(records:LpkStudentRecord[]) {
  const headers=["Nama Siswa","Email","Tipe","ID Tugas/Ujian","Nilai","Feedback Sensei","Update"];
  const rows=records.map(r=>[r.studentName,r.studentEmail,r.itemType,r.itemId,r.score,r.feedbackSensei,r.updatedAt]);
  return [headers,...rows].map(line=>line.map(csvCell).join(",")).join("\n");
}
