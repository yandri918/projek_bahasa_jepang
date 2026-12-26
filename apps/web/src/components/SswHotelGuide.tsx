import lessons from "@/data/sswHotelGuide.json";
import { Download } from "lucide-react";

export function SswHotelGuide() {
  return <section className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 text-[#192741]">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <p className="text-xs font-bold text-[#08665B]">SSW 1 · 宿泊業</p>
        <h2 className="mt-1 text-xl font-bold">Panduan perhotelan</h2>
        <p className="mt-1 text-sm">Buka setiap bab untuk mempelajari tugas, ungkapan Jepang, dan contoh kasus.</p>
      </div>
      <a className="inline-flex items-center gap-2 rounded-xl bg-[#08665B] px-4 py-3 text-sm font-bold text-white"
        download href="/panduan-ssw-hotel.pdf"><Download size={16}/>Unduh panduan PDF · 5 halaman</a>
    </div>
    <div className="flex flex-wrap gap-x-5 gap-y-2 rounded-xl bg-stone-50 p-3 text-sm">
      <strong>Buku resmi Zenryoren</strong>
      <a className="text-[#08665B] underline" target="_blank" rel="noreferrer" href="https://www.zenryoren.jp/wp/wp-content/uploads/2025/09/インドネシア語テキスト翻訳.pdf">PDF Indonesia ↗</a>
      <a className="text-[#08665B] underline" target="_blank" rel="noreferrer" href="https://www.zenryoren.jp/wp/wp-content/uploads/2024/06/240531_TG_manual_Fix2.pdf">PDF Jepang ↗</a>
    </div>
    <div className="divide-y divide-stone-200">
      {lessons.map((lesson,i)=><details key={lesson.ja} className="py-3">
        <summary className="cursor-pointer font-bold">{i+1}. {lesson.title} <span className="text-sm font-medium text-[#08665B]">{lesson.ja}</span></summary>
        <div className="mt-3 space-y-3 text-sm leading-relaxed">
          <p>{lesson.terms}</p>
          <ol className="list-decimal space-y-2 pl-5">{lesson.steps.map(step=><li key={step}>{step}</li>)}</ol>
          <div className="rounded-xl bg-emerald-50 p-4"><p lang="ja" className="text-base font-semibold">{lesson.phrase}</p>{lesson.meaning}</div>
          <p><strong>Coba jawab. </strong>{lesson.ask}</p>
          <details><summary className="cursor-pointer font-bold text-[#08665B]">Lihat pembahasan</summary><p className="mt-2">{lesson.answer}</p></details>
        </div>
      </details>)}
    </div>
  </section>;
}
