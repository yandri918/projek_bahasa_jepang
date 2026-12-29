import { mergeLearning, pack, syncable, unpack, XP_KEY, type Change } from "./learningMerge";

export type LearningStorage = Pick<Storage, "getItem"|"setItem"|"removeItem">;
export type SyncState = "loading"|"saved"|"pending"|"offline"|"temporary";
export class LearningStore implements LearningStorage {
  private readonly prefix:string;
  private readonly pending:string;
  private memory = new Map<string,string|null>();
  // Preserve the snapshot the UI last saw, even when a background save
  // returns extra completed chapters from another device.
  private observed = new Map<string,string|null>();
  private writing?:Promise<boolean>;
  private timer?:ReturnType<typeof setTimeout>;
  private active=false;
  private failedStorage=false;
  private connected=false;
  private revision=0;
  private confirmedRevision=new Map<string,number>();
  private awards = new Set<number>();

  constructor(readonly user:string, readonly org:string|null, private notify:(state:SyncState)=>void) {
    this.prefix="sensei.v2:"+user+":";
    this.pending=this.prefix+"outbox:";
  }

  private report(state:SyncState) {
    queueMicrotask(()=>{
      if(this.active) this.notify(this.failedStorage?"temporary":state);
    });
  }
  private read(name:string) {
    if(this.memory.has(name)) return this.memory.get(name) ?? null;
    try { return localStorage.getItem(name); } catch { this.failedStorage=true; return null; }
  }
  private write(name:string, value:string|null) {
    try {
      if(value===null) localStorage.removeItem(name);
      else localStorage.setItem(name,value);
      this.memory.delete(name);
    } catch {
      this.memory.set(name,value);
      this.failedStorage=true;
      this.report("temporary");
    }
  }
  private scoped(key:string) {
    return this.prefix+(key.startsWith("ai_sensei_lpk_") ? "org:"+(this.org??"solo")+":" : "data:")+key;
  }
  private rememberSaved(key:string,time:unknown) {
    if(typeof time==="string" && Number.isFinite(Date.parse(time))) {
      this.write(this.prefix+"confirmed:"+key,time);
    }
  }
  moduleStatus(keys:string[]) {
    const pending=new Set(this.queue().map(change=>change.key));
    return keys.filter(key=>pending.has(key) || this.read(this.scoped(key))!==null)
      .map(key=>({key,pending:pending.has(key),savedAt:this.read(this.prefix+"confirmed:"+key)}));
  }
  getItem(key:string) {
    const value=this.read(this.scoped(key));
    this.observed.set(key,value);
    return value;
  }
  setItem(key:string,value:string) { this.change(key,value); }
  removeItem(key:string) { this.change(key,null); }

  private change(key:string,after:string|null) {
    const current=this.read(this.scoped(key));
    const before=this.observed.has(key) ? this.observed.get(key)! : current;
    if(before===after) return;
    this.observed.set(key,after);
    if(syncable(key) && this.user) {
      const id=crypto.randomUUID();
      const change:Change={key,id,before,after};
      if(current!==before) after=mergeLearning(current,change);
      this.write(this.pending+id,JSON.stringify({...change,order:performance.timeOrigin+performance.now()}));
      this.report("pending");
      clearTimeout(this.timer);
      this.timer=setTimeout(()=>void this.flush(),400);
    }
    this.write(this.scoped(key),after);
  }

  addXp(delta:number) {
    // React can evaluate the same state updater twice in development.
    if(!Number.isSafeInteger(delta) || delta<=0 || this.awards.has(delta)) return;
    this.awards.add(delta);
    queueMicrotask(()=>this.awards.delete(delta));
    this.setItem(XP_KEY,String(Number(this.getItem(XP_KEY))+delta));
  }

  private queue() {
    const names=new Set(this.memory.keys());
    try {
      for(let i=0;i<localStorage.length;i++){
        const key=localStorage.key(i);
        if(key?.startsWith(this.pending)) names.add(key);
      }
    } catch { this.failedStorage=true; }
    const entries:(Change & {order:number})[]=[];
    for(const name of names) {
      if(!name.startsWith(this.pending)) continue;
      const raw=this.read(name);
      if(raw) entries.push(JSON.parse(raw));
    }
    return entries.sort((a,b)=>a.order-b.order);
  }

  async start() {
    this.active=true;
    if(!this.user) return;
    try {
      await this.flush();
      if(!this.active) return;
      const readRevision=this.revision;
      const response=await fetch("/api/user/progress",{cache:"no-store",signal:AbortSignal.timeout(6000)});
      const data=await response.json();
      if(!this.active || !response.ok || !data.synced || data.owner!==this.user) throw Error();
      const dirty=new Set(this.queue().map(c=>c.key));
      for(const [key,payload] of Object.entries(data.items)) {
        // A POST can finish and leave the queue while this GET is in flight.
        if(syncable(key) && !dirty.has(key) && (this.confirmedRevision.get(key)??0)<=readRevision) {
          this.write(this.scoped(key),unpack(key,payload));
          this.rememberSaved(key,data.updated?.[key]);
        }
      }
      this.connected=true;
      this.report(dirty.size?"pending":"saved");
    } catch { this.report("offline"); }
  }
  stop() { this.active=false; clearTimeout(this.timer); }

  flush():Promise<boolean> {
    if(!this.active || !this.user) return Promise.resolve(false);
    if(!this.writing) this.writing=this.send().finally(()=>{this.writing=undefined;});
    return this.writing;
  }

  private async send() {
    try {
      while(this.active) {
        const batch:Change[]=[];
        let size=0;
        for(const op of this.queue()) {
          const bytes=(op.before?.length??0)+(op.after?.length??0);
          if(batch.length && (batch.length>=20 || size+bytes>500000)) break;
          batch.push(op);
          size+=bytes;
        }
        if(!batch.length) {
          if(this.connected) this.report("saved");
          return true;
        }
        this.report("pending");
        const res=await fetch("/api/user/learning",{
          method:"POST", headers:{"Content-Type":"application/json","x-progress-owner":this.user},
          body:JSON.stringify(batch),signal:AbortSignal.timeout(10000),
        });
        const result=await res.json();
        if(!res.ok || !result.saved || !result.items) throw Error();
        const acknowledged=new Set(batch.map(op=>op.id));
        const newer=new Set(this.queue().filter(op=>!acknowledged.has(op.id)).map(op=>op.key));
        for(const [key,value] of Object.entries(result.items)) {
          this.rememberSaved(key,result.updated?.[key]);
          if(!newer.has(key) && (typeof value==="string" || value===null)) this.write(this.scoped(key),value);
        }
        for(const op of batch) {
          this.confirmedRevision.set(op.key,++this.revision);
          this.write(this.pending+op.id,null);
        }
        this.connected=true;
      }
    } catch { this.report("offline"); }
    return false;
  }

  // Legacy panels use structured score payloads. Their local writes already queue the change.
  async loadCloudProgress<T>(key:string):Promise<T|null> {
    const raw=this.getItem(key);
    return raw===null ? null : pack(key,raw) as T;
  }
  async saveCloudProgress<T>(key:string,payload:T) {
    const raw=unpack(key,payload);
    if(raw!==null) this.setItem(key,raw);
    return this.flush();
  }
}
