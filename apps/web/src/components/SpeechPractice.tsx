"use client";
import { useEffect, useRef, useState } from "react";
import { speechFeedback } from "@/lib/speechPractice";

type Recognizer={
  lang:string; start():void; abort():void;
  onresult:(e:{results:ArrayLike<ArrayLike<{transcript:string}>>})=>void;
  onerror:(e:{error:string})=>void;
  onend:()=>void;
};
type Engine=new()=>Recognizer;

export function SpeechPractice({text,stop}:{text:string;stop:()=>void}){
  const ref=useRef<Recognizer|null>(null);
  const [active,setActive]=useState(false);
  const [message,setMessage]=useState("");
  useEffect(()=>()=>{const r=ref.current;ref.current=null;r?.abort();},[]);
  function listen(){
    if(ref.current){ref.current.abort();return;}
    const browser=window as Window & {SpeechRecognition?:Engine;webkitSpeechRecognition?:Engine};
    const Engine=browser.SpeechRecognition ?? browser.webkitSpeechRecognition;
    if(!Engine){setMessage("Pengenalan suara tidak tersedia. Putar contoh lalu tirukan per frasa.");return;}
    stop();
    try {
      const r=new Engine();
      ref.current=r;
      r.lang="ja-JP";
      r.onresult=e=>{
        if(ref.current!==r)return;
        const heard=e.results[0][0].transcript;
        setMessage("Terdengar 「"+heard+"」. "+speechFeedback(text,heard));
      };
      r.onerror=e=>{
        if(ref.current===r)setMessage(e.error==="not-allowed"?"Akses mikrofon ditolak. Periksa izin situs.":e.error==="aborted"?"Latihan dihentikan.":"Suara belum dikenali. Periksa mikrofon dan koneksi.");
      };
      r.onend=()=>{if(ref.current===r){ref.current=null;setActive(false);}};
      setMessage("");setActive(true);r.start();
    } catch {ref.current=null;setActive(false);setMessage("Mikrofon belum bisa dipakai.");}
  }
  return <div className="mt-2">
    <button type="button" className="rounded-lg border border-teal-700 px-3 py-2 font-bold text-teal-800" onClick={listen}>
      {active?"Berhenti mendengarkan":"Tirukan dengan mikrofon"}
    </button>
    <p role="status" className="mt-1 text-sm">{active?"Mendengarkan…":message}</p>
  </div>;
}
