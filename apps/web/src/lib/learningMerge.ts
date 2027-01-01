export type Change = { id:string; key:string; before:string|null; after:string|null };
export const IM_KEY = "ai_sensei_im_japan_completed_chapters_v1";
export const XP_KEY = "ai_sensei_xp_v2";
export const isBest = (key:string) => /_(tryout|cbt)_best_v1$/.test(key) || key.startsWith("news_");

export function syncable(key:string) {
  return /^(ai_sensei_(?!lpk_|kanji_scan_|theme)|ssw-tg2-|im-japan-checklist-|jft-(practice|diagnostic|cbt-session)-|news_)[a-zA-Z0-9_.:-]{1,140}$/.test(key);
}

// Existing server rows use structured payloads. The browser reads the original storage formats.
export function unpack(key:string, payload:unknown): string|null {
  if (!payload || typeof payload !== "object") return null;
  const data = payload as Record<string,unknown>;
  if ("raw" in data) return typeof data.raw === "string" ? data.raw : null;
  if (key === IM_KEY) return JSON.stringify(data.completedChapters ?? []);
  if (isBest(key)) return String(data.bestScore ?? data.best ?? 0);
  return JSON.stringify(data);
}
export function pack(key:string, raw:string|null) {
  if (raw === null) return {raw:null};
  if (key === IM_KEY) return {completedChapters:JSON.parse(raw)};
  if (key.startsWith("news_")) return {best:Number(raw)};
  if (isBest(key)) return {bestScore:Number(raw)};
  if (key.includes("fukushuu_best")) return JSON.parse(raw);
  return {raw};
}

function changedSet(server:unknown[], before:unknown[], after:unknown[]) {
  const removed = new Set(before.filter(v=>!after.includes(v)));
  return Array.from(new Set([...server.filter(v=>!removed.has(v)), ...after.filter(v=>!before.includes(v))]));
}
const list = (value:unknown):unknown[] => Array.isArray(value) ? value : [];
const object = (value:unknown):Record<string,unknown> =>
  value && typeof value === "object" && !Array.isArray(value) ? value as Record<string,unknown> : {};
const parse = (raw:string|null):unknown => raw === null ? null : JSON.parse(raw);

export function mergeLearning(current:string|null, change:Change): string|null {
  const {key,before,after} = change;
  if (key === XP_KEY) {
    const delta = Number(after)-Number(before);
    if (!Number.isSafeInteger(delta) || delta < 0 || delta > 10000) throw Error("Invalid XP");
    return String(Number(current)+delta);
  }
  if (after === null && key !== "ai_sensei_fsrs_vocab_v1") return current === before ? null : current;
  if (isBest(key)) return String(Math.max(Number(current),Number(after)));
  const base = parse(before), next = parse(after), saved = parse(current);
  if (key === "ai_sensei_study_path_v1") {
    const original = object(base), incoming = object(next), remote = object(saved);
    const result = { ...remote };
    for (const [field,value] of Object.entries(incoming)) {
      if (field !== "states" && (value !== original[field] || !(field in remote))) result[field] = value;
    }
    const states = {...object(remote.states)};
    for (const [id,status] of Object.entries(object(incoming.states))) {
      if (status !== object(original.states)[id] || !(id in states)) states[id] = status;
    }
    return JSON.stringify({...result,states});
  }
  if(key===IM_KEY) return JSON.stringify(Array.from(new Set([...list(saved),...list(next)])));
  if (key.startsWith("ssw-tg2-lessons-")) {
    const a=object(base), b=object(next), s=object(saved);
    return JSON.stringify({
      chapter:b.chapter===a.chapter ? s.chapter ?? b.chapter : b.chapter,
      done:changedSet(list(s.done),list(a.done),list(b.done)),
    });
  }
  if (key.includes("fukushuu_best") || key === "ai_sensei_fsrs_vocab_v1" ||
      key.startsWith("ai_sensei_nc_answers_") || key === "ai_sensei_nc_rewards_v1" ||
      key === "ai_sensei_choukai_gratis_v1") {
    const result={...object(saved)}, a=object(base), b=object(next);
    for (const id of new Set([...Object.keys(a), ...Object.keys(b)])) {
      if (["constructor","__proto__","prototype"].includes(id)) continue;
      if (JSON.stringify(a[id])===JSON.stringify(b[id])) continue;
      if (!(id in b)) {
        if (JSON.stringify(result[id])===JSON.stringify(a[id])) delete result[id];
      } else if (key.includes("fukushuu_best")) {
        result[id]=Math.max(Number(result[id] ?? 0),Number(b[id]));
      } else if (String(object(b[id]).last_review_at ?? "") >= String(object(result[id]).last_review_at ?? "")) {
        result[id]=b[id];
      }
    }
    return JSON.stringify(result);
  }
  if (key.startsWith("jft-practice-")) {
    const old=list(base), entries=list(next);
    let overlap=Math.min(old.length,entries.length);
    while (overlap && JSON.stringify(old.slice(-overlap)) !== JSON.stringify(entries.slice(0,overlap))) overlap--;
    return JSON.stringify([...list(saved),...entries.slice(overlap)].slice(-500));
  }
  if (key.includes("mistake_notebook")) {
    const byId=(value:unknown)=>new Map(list(value).map(object).map(entry=>[entry.id,entry] as const));
    const original=byId(base), incoming=byId(next), items=byId(saved);
    for(const [id,prior] of original) {
      const remote=items.get(id);
      if(!incoming.has(id) && remote?.lastWrongAt===prior.lastWrongAt &&
        remote?.wrongCount===prior.wrongCount) items.delete(id);
    }
    for(const [id,entry] of incoming) {
      const prior=original.get(id), remote=items.get(id);
      // Only add mistakes made since this device's last snapshot.
      const delta=Number(entry.wrongCount)-Number(prior?.wrongCount??0);
      if(prior && delta===0 && entry.lastWrongAt===prior.lastWrongAt) continue;
      const latest=remote && String(remote.lastWrongAt)>String(entry.lastWrongAt) ? remote : entry;
      items.set(id,{...latest,wrongCount:Number(remote?.wrongCount??0)+Math.max(0,delta)});
    }
    return JSON.stringify([...items.values()].sort((a,b)=>String(b.lastWrongAt).localeCompare(String(a.lastWrongAt))).slice(0,120));
  }
  if (key.endsWith("kanji_history") || key.endsWith("simulasi_history_v1")) {
    const fresh=list(next).filter(v=>!list(base).some(old=>JSON.stringify(old)===JSON.stringify(v)));
    return JSON.stringify([...fresh,...list(saved)].slice(0,key.endsWith("kanji_history")?50:15));
  }
  if (Array.isArray(next) && next.every(v=>typeof v==="string" || typeof v==="number")) {
    return JSON.stringify(changedSet(list(saved),list(base),next));
  }
  return after;
}
