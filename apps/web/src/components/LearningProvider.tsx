"use client";

import { useAuth } from "@clerk/nextjs";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { LearningStore, type SyncState } from "@/lib/learningStore";

const Context = createContext<LearningStore|null>(null);
const StatusContext = createContext<SyncState>("loading");
export function useLearningStatus() {
  const state=useContext(StatusContext);
  return {state,label:labels[state]};
}
export function useLearning() {
  const store=useContext(Context);
  if(!store) throw Error("LearningProvider missing");
  return store;
}
const labels:Record<SyncState,string>={
  loading:"Memuat progres…", saved:"Progres tersinkron", pending:"Menunggu sinkronisasi",
  offline:"Sinkronisasi tertunda", temporary:"Penyimpanan perangkat terbatas",
};

export function LearningProvider({children}:{children:ReactNode}) {
  const {isLoaded,userId,orgId}=useAuth();
  if(!isLoaded) return <p className="p-5" role="status">Memuat akun…</p>;
  return <Account key={JSON.stringify([userId,orgId])} user={userId??""} org={orgId??null}>{children}</Account>;
}

function Account({user,org,children}:{user:string;org:string|null;children:ReactNode}) {
  const [state,notify]=useState<SyncState>("loading");
  const [ready,setReady]=useState(!user);
  const [store]=useState(()=>new LearningStore(user,org,notify));
  useEffect(()=>{
    let active=true;
    void store.start().finally(()=>{if(active)setReady(true);});
    const flush=()=>{void store.flush();};
    const reconnect=()=>{void store.start();};
    const interval=setInterval(flush,30000);
    window.addEventListener("online",reconnect);
    window.addEventListener("pagehide",flush);
    return ()=>{
      active=false;
      store.stop();
      clearInterval(interval);
      window.removeEventListener("online",reconnect);
      window.removeEventListener("pagehide",flush);
    };
  },[store]);
  return <Context.Provider value={store}>
    {user && <div role="status" className="flex flex-wrap justify-end gap-3 text-xs text-stone-600 print:hidden">
      <span>{labels[state]}</span>
      {ready && <button className="font-semibold text-[#08665B]" type="button"
        onClick={()=>{ if(confirm("Muat ulang progres akun? Selesaikan latihan yang sedang berjalan terlebih dahulu.")) window.location.reload(); }}>
        Muat ulang progres
      </button>}
    </div>}
    <StatusContext.Provider value={state}>{ready && children}</StatusContext.Provider>
  </Context.Provider>;
}
