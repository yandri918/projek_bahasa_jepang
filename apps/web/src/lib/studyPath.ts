import { BELAJAR_UNITS } from "@/data/belajarCurriculum";
import { PEMULA_MODULE_GROUPS } from "@/data/pemulaGroups";

export const CHAPTER_KEY = "ai_sensei_pemula_completed_v1";
export function chapterProgress(chapters: number[], completed: Set<number>) {
  const left = chapters.filter(n => !completed.has(n));
  return { count: chapters.length-left.length, next: left[0] ?? chapters[0], done: !left.length };
}

export const PATH_KEY = "ai_sensei_study_path_v1";
export const UNIT_KEY = "ai_sensei_belajar_completed_units_v1";
export const goals = ["N5","N4","JFT-A2","N3","N2","N1"] as const;
export type Goal = typeof goals[number];
export type Preferences = {
  start: number; goal: Goal; minutes: number; days: number;
  weeks: number; date: string;
};
export type Path = Preferences & { states: Record<string, number> };
export const defaults: Preferences = {
  start: 0, goal: "N5", minutes: 45, days: 5, weeks: 0, date: "",
};
export const target = (goal: Goal) => goal === "JFT-A2" ? 4 : Number(goal[1]);
export function readPath(raw: string | null): Path | null {
  try {
    const p = JSON.parse(raw ?? "null");
    if (p && goals.includes(p.goal) && Number.isInteger(p.start) &&
        p.start >= 0 && p.start <= 5 && (!p.start || p.start >= target(p.goal)) &&
        Number.isInteger(p.days) && p.days >= 1 && p.days <= 7 &&
        Number.isInteger(p.minutes) && p.minutes > 0 && p.minutes <= 240 &&
        Number.isInteger(p.weeks) && p.weeks >= 0 && p.weeks <= 2000 &&
        /^\d{4}-\d{2}-\d{2}$/.test(p.date) && Number.isFinite(Date.parse(p.date)) &&
        p.states && typeof p.states === "object") return p;
  } catch { /* Ignore damaged snapshots. */ }
  return null;
}
export function schedule(p: Preferences) {
  const tasks: {id:string; title:string; href:string; level:string; hours:number; unit?:string; chapters?:number[]}[] = [];
  const hours = [0,700,500,350,200,150];
  const jft = p.goal === "JFT-A2";
  for (let n = p.start || 5; n >= target(p.goal); n--) {
    const units = BELAJAR_UNITS.filter(u => u.jlptLevel === n);
    const level = "N" + n;
    const budget = jft ? (n === 5 ? 120 : 100) : hours[n];
    const kana = !p.start && n === 5 ? 10 : 0;
    const foundation = kana ? 50 : 0;
    if (kana) {
      tasks.push({id:"kana",title:"Baca dan tulis hiragana serta katakana",level,href:"/pemula",hours:kana});
      PEMULA_MODULE_GROUPS.forEach((group,i)=>{
        const chapters = Array.from({length:5},(_,j)=>5*i+j+1);
        tasks.push({
          id:"chapters-"+chapters[0], title:group.description, chapters, level,
          href:"/pemula?bab="+chapters[0], hours:foundation/PEMULA_MODULE_GROUPS.length,
        });
      });
    }
    for (const u of units) tasks.push({
      id:"unit-" + u.id, unit:u.id, title:u.titleId, level,
      href:"/belajar?level=" + n + "&unit=" + encodeURIComponent(u.id),
      hours:(budget * 0.8 - kana - foundation) / units.length,
    });
    tasks.push({id:"review-"+level,level,title:"Ulangi kosakata dan catat kata yang masih sulit",href:"/kotoba?level="+n,hours:budget * 0.1});
    if (jft && n === 4) {
      tasks.push({id:"jft-dialog",level:"JFT-A2",title:"Latih percakapan sehari-hari dan pemahaman lisan",href:"/jft-basic",hours:5},
        {id:"jft-test",level:"JFT-A2",title:"Kerjakan simulasi JFT-Basic dan tinjau kesalahan",href:"/jft-basic",hours:5});
    } else tasks.push({id:"test-"+level,level,title:"Simulasi " + level + " dan pembahasan jawaban salah",href:"/simulasi?tab=n"+n+"_tryout",hours:budget * 0.1});
  }
  const total = Math.round(tasks.reduce((sum,t) => sum+t.hours,0));
  const recommended = Math.ceil(total*60/(p.minutes*p.days));
  const weeks = p.weeks || recommended;
  let elapsed = 0;
  const cards = tasks.map(t => {
    const from = Math.floor(elapsed * weeks / total + 1e-8) + 1;
    elapsed += t.hours;
    const until = Math.ceil(elapsed * weeks / total - 1e-8);
    return {...t,from,until};
  });
  return {cards,total,weeks,recommended,required:Math.ceil(total*60/(weeks*p.days))};
}
