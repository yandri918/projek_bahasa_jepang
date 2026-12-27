"use client";

import { useState } from "react";
import { displayNumber, formulas, solveFormula, type FormulaId } from "@/data/sswCalculations";

export function SswCalculator({ options }: { options: FormulaId[] }) {
  const [selected, setSelected] = useState(options[0]);
  const id = options.includes(selected) ? selected : options[0];
  return (
    <section className="min-w-0 space-y-4 rounded-2xl border border-[#08665B]/20 bg-[#FAF9F5] p-4 text-sm text-[#192741] sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="flex items-center gap-2 font-bold">
          Kalkulator latihan
        </h3>
        {options.length > 1 ? (
          <select aria-label="Pilih rumus" className="w-full max-w-full rounded-xl border bg-white p-2.5 font-semibold sm:w-auto"
            value={id} onChange={e => setSelected(e.target.value as FormulaId)}>
            {options.map(key => <option key={key} value={key}>{formulas[key].title}</option>)}
          </select>
        ) : <strong className="text-[#08665B]">{formulas[id].title}</strong>}
      </div>
      <Calculation key={id} id={id} />
    </section>
  );
}

function Calculation({ id }: { id: FormulaId }) {
  const formula = formulas[id];
  const defaults = () => formula.fields.map(f => String(f.initial).replace(".", ","));
  const [values, setValues] = useState(defaults);
  const result = solveFormula(id, values);

  return <>
    <p className="text-sm leading-relaxed">{formula.rule}</p>
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {formula.fields.map((f,i) => (
        <label key={f.label} className="flex min-w-0 flex-col justify-between gap-1.5 text-xs font-semibold">
          {f.label}
          <input inputMode={f.integer ? "numeric" : "decimal"} value={values[i]}
            className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-base tabular-nums focus:outline-[#08665B]"
            onChange={e => setValues(values.map((v,j) => j===i ? e.target.value : v))} />
        </label>
      ))}
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <p>Ubah angka untuk mencoba. Tulis ribuan tanpa pemisah, misalnya 1000.</p>
      <button type="button" onClick={() => setValues(defaults())}
        className="flex items-center gap-1.5 py-1.5 font-bold text-[#08665B]">
        ↺ Kembali ke contoh
      </button>
    </div>
    <div aria-live="polite" aria-atomic="true">
      {typeof result === "string" ? <p className="rounded-xl bg-amber-50 p-3 text-amber-950">{result}</p> :
        <ol className="divide-y divide-emerald-900/10 rounded-xl bg-emerald-50 px-4 text-[#08665B]">
          {result.map(([label, expression, value, unit],i) => (
            <li key={label} className="flex flex-wrap items-center justify-between gap-2 py-3 [overflow-wrap:anywhere]">
              <div className="min-w-0">
                <p className="font-semibold">{i+1}. {label}</p>
                <p className="text-xs tabular-nums text-stone-700">{expression}</p>
              </div>
              <strong className="text-lg tabular-nums">{displayNumber(value)} {unit}</strong>
            </li>
          ))}
        </ol>}
    </div>
  </>;
}
