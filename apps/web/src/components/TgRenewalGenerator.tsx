"use client";

import React, { useState } from "react";
import { CheckSquare, Printer, Square, Wand2 } from "lucide-react";
import { fmtJaDate } from "@/types/isaForms";

type RenewalMode = "tg1-renew" | "tg1-to-tg2" | "tg2-renew";
type SubDoc = "app-form" | "form-1-4" | "tg2-exp";

const TODAY = new Date().toISOString().slice(0, 10);

const SSW2_FIELDS = [
  "農業（Pertanian）",
  "工業製品製造業（Manufaktur）",
  "建設（Konstruksi）",
  "造船・舶用工業（Galangan Kapal）",
  "自動車整備（Perawatan Otomotif）",
  "航空（Penerbangan）",
  "宿泊（Perhotelan）",
  "漁業（Perikanan）",
  "飲食料品製造業（Pengolahan Makanan）",
  "外食業（Restoran）",
  "ビルクリーニング（Building Cleaning）",
];

const CHECKLIST_ITEMS: { id: string; label: string; tg2Only?: boolean }[] = [
  { id: "app", label: "在留期間更新 / 変更許可申請書（別記第30号の2様式）+ Foto 4×3 cm" },
  { id: "card", label: "Paspor (旅券) & Zairyu Card (在留カード) asli" },
  { id: "tax", label: "住民税の課税証明書 & 納税証明書 (Bukti Bayar Pajak Daerah — tidak menunggak)" },
  { id: "gensen", label: "給与所得の源泉徴収票 (Gensen Choushuuhyou tahun terakhir)" },
  { id: "ins", label: "Bukti pembayaran Nenkin (年金) & Asuransi Kesehatan (健康保険) 1 tahun terakhir" },
  { id: "f14", label: "参考様式第1-4号 (Penjelasan Kesetaraan Gaji dengan Pekerja Jepang)" },
  { id: "f16", label: "参考様式第1-6号 (雇用条件書 & Lampiran Rincian Gaji terbaru)" },
  { id: "tg2-exam", label: "Sertifikat Lulus Ujian Keterampilan TG-2 (特定技能2号評価試験 合格証明書)", tg2Only: true },
  { id: "tg2-exp", label: "特定技能2号 実務経験証明書 (Bukti pengalaman supervisor/leader ≥ 2–3 tahun)", tg2Only: true },
];

export function TgRenewalGenerator() {
  const [mode, setMode] = useState<RenewalMode>("tg1-renew");
  const [subDoc, setSubDoc] = useState<SubDoc>("app-form");
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  // Shared Applicant & Company Data
  const [name, setName] = useState("");
  const [gender, setGender] = useState<"male" | "female">("male");
  const [birthDate, setBirthDate] = useState("");
  const [marital, setMarital] = useState<"single" | "married">("single");
  const [jpAddress, setJpAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [passportNo, setPassportNo] = useState("");
  const [passportExp, setPassportExp] = useState("");
  const [zairyuNo, setZairyuNo] = useState("");
  const [currentExp, setCurrentExp] = useState("");
  const [desiredPeriod, setDesiredPeriod] = useState("1年");
  const [cumulativeStay, setCumulativeStay] = useState("2年 0か月");
  const [hasCriminalRecord, setHasCriminalRecord] = useState(false);
  const [familyInJapan, setFamilyInJapan] = useState("なし（Tidak ada）");
  const [sswField, setSswField] = useState(SSW2_FIELDS[0]);

  // Company & Wage Comparison (Form 1-4)
  const [companyJa, setCompanyJa] = useState("");
  const [companyAddr, setCompanyAddr] = useState("");
  const [companyCorpNo, setCompanyCorpNo] = useState("");
  const [repJa, setRepJa] = useState("");
  const [workerSalary, setWorkerSalary] = useState("205000");
  const [jpPeerSalary, setJpPeerSalary] = useState("200000");
  const [jpPeerYears, setJpPeerYears] = useState("3年");
  const [wageReason, setWageReason] = useState(
    "同一業務に従事する同等の経験年数を有する日本人労働者と同等以上の報酬水準であるため。"
  );

  // TG-2 Supervisory Experience Certificate
  const [tg2ExamNo, setTg2ExamNo] = useState("");
  const [tg2ExamDate, setTg2ExamDate] = useState("");
  const [expStart, setExpStart] = useState("");
  const [expEnd, setExpEnd] = useState(TODAY);
  const [subordinatesCount, setSubordinatesCount] = useState("4");
  const [supervisoryRole, setSupervisoryRole] = useState(
    "班長・現場指導者（複数作業員への作業指示・安全管理・品質チェック）"
  );
  const [docDate, setDocDate] = useState(TODAY);

  const handleModeChange = (next: RenewalMode) => {
    setMode(next);
    setDesiredPeriod(next === "tg1-renew" ? "1年" : "3年");
    if (next === "tg1-renew" && subDoc === "tg2-exp") {
      setSubDoc("app-form");
    }
  };

  const handleLoadSample = () => {
    setName("BUDI SANTOSO");
    setGender("male");
    setBirthDate("1997-05-14");
    setMarital(mode === "tg1-renew" ? "single" : "married");
    setJpAddress("茨城県古河市上大野 1234-5 ハイツさくら 201号");
    setPhone("080-1234-5678");
    setPassportNo("C1234567");
    setPassportExp("2030-08-20");
    setZairyuNo("AB12345678CD");
    setCurrentExp("2027-03-31");
    setDesiredPeriod(mode === "tg1-renew" ? "1年" : "3年");
    setCumulativeStay("3年 0か月");
    setFamilyInJapan(
      mode === "tg1-renew"
        ? "なし（Tidak ada）"
        : "妻：PUTRI LESTARI（家族滞在申請予定）"
    );
    setCompanyJa("株式会社 さくら農園");
    setCompanyAddr("茨城県古河市〇〇 1234番地");
    setCompanyCorpNo("8050001012345");
    setRepJa("代表取締役 田中 太郎");
    setWorkerSalary(mode === "tg1-renew" ? "205000" : "245000");
    setJpPeerSalary(mode === "tg1-renew" ? "200000" : "240000");
    setJpPeerYears(mode === "tg1-renew" ? "3年" : "5年");
    setTg2ExamNo("AG2-2026-00482");
    setTg2ExamDate("2026-02-10");
    setExpStart("2023-04-01");
    setExpEnd(TODAY);
    setSubordinatesCount("5");
  };

  const isTg2Flow = mode === "tg1-to-tg2" || mode === "tg2-renew";
  const appTitleJa =
    mode === "tg1-to-tg2" ? "在留資格変更許可申請書" : "在留期間更新許可申請書";
  const appTitleId =
    mode === "tg1-to-tg2"
      ? "Permohonan Perubahan Status Tinggal (TG-1 → TG-2)"
      : mode === "tg2-renew"
        ? "Permohonan Perpanjangan Masa Tinggal (TG-2)"
        : "Permohonan Perpanjangan Masa Tinggal (TG-1)";
  const currentStatusJa = mode === "tg2-renew" ? "特定技能2号" : "特定技能1号";
  const targetStatusJa = mode === "tg1-renew" ? "特定技能1号" : "特定技能2号";

  const visibleChecklist = CHECKLIST_ITEMS.filter((item) => !item.tg2Only || isTg2Flow);

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-sm print:hidden">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-[#08665B]">
              Pengajuan Perpanjangan TG-1 &amp; Peralihan / Perpanjangan TG-2
            </div>
            <p className="mt-0.5 text-xs text-[#192741]/70">
              Pilih jenis pengajuan Imigrasi Jepang (出入国在留管理庁): perpanjangan{" "}
              <strong>特定技能1号</strong>, naik ke <strong>特定技能2号</strong> (bisa bawa
              keluarga &amp; tanpa batas 5 tahun), atau perpanjangan <strong>特定技能2号</strong>.
            </p>
          </div>
          <button
            type="button"
            onClick={handleLoadSample}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E77960]/40 bg-[#E77960]/10 px-3.5 py-2 text-xs font-bold text-[#b8462c] hover:bg-[#E77960]/20"
          >
            <Wand2 className="h-3.5 w-3.5" /> Isi Contoh Cepat
          </button>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
          {[
            {
              id: "tg1-renew" as const,
              title: "1. Perpanjangan TG-1",
              sub: "特定技能1号 在留期間更新（Maks. 5 thn）",
            },
            {
              id: "tg1-to-tg2" as const,
              title: "2. Peralihan TG-1 → TG-2",
              sub: "特定技能2号 在留資格変更（Bisa bawa keluarga）",
            },
            {
              id: "tg2-renew" as const,
              title: "3. Perpanjangan TG-2",
              sub: "特定技能2号 在留期間更新（1〜3 thn, tanpa batas）",
            },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => handleModeChange(m.id)}
              className={`rounded-2xl border-2 p-3 text-left transition ${
                mode === m.id
                  ? "border-[#08665B] bg-[#08665B] text-white"
                  : "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50"
              }`}
            >
              <div className="text-xs font-bold">{m.title}</div>
              <div
                className={`mt-0.5 text-[10.5px] ${
                  mode === m.id ? "text-white/85" : "text-[#192741]/60"
                }`}
              >
                {m.sub}
              </div>
            </button>
          ))}
        </div>

        {/* Sub-document selector */}
        <div className="mt-4 flex flex-wrap gap-2 border-t border-[#192741]/10 pt-4">
          <button
            type="button"
            onClick={() => setSubDoc("app-form")}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              subDoc === "app-form"
                ? "bg-[#192741] text-white"
                : "bg-[#FAF8F3] text-[#192741]/80 hover:bg-[#192741]/10"
            }`}
          >
            A. {appTitleJa} (別記第30号の2)
          </button>
          <button
            type="button"
            onClick={() => setSubDoc("form-1-4")}
            className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
              subDoc === "form-1-4"
                ? "bg-[#192741] text-white"
                : "bg-[#FAF8F3] text-[#192741]/80 hover:bg-[#192741]/10"
            }`}
          >
            B. 参考様式第1-4号 (Penjelasan Kesetaraan Gaji)
          </button>
          {isTg2Flow && (
            <button
              type="button"
              onClick={() => setSubDoc("tg2-exp")}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                subDoc === "tg2-exp"
                  ? "bg-[#192741] text-white"
                  : "bg-[#FAF8F3] text-[#192741]/80 hover:bg-[#192741]/10"
              }`}
            >
              C. 特定技能2号 実務経験証明書 (Bukti Supervisor TG-2)
            </button>
          )}
        </div>
      </div>

      {/* Main Split: Left Form + Checklist / Right Printable Official Form */}
      <div className="grid gap-6 xl:grid-cols-[0.95fr_1.1fr]">
        {/* LEFT: INPUT FORM & CHECKLIST */}
        <div className="space-y-5 print:hidden">
          <div className="space-y-3 rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-sm">
            <h2 className="text-sm font-bold text-[#192741]">
              Input Data Pemohon &amp; Perusahaan ({appTitleId})
            </h2>

            <div className="grid gap-2.5 sm:grid-cols-2">
              <label className="text-[11px] font-semibold">
                Nama Lengkap (Sesuai Paspor)
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="BUDI SANTOSO"
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Bidang SSW (特定産業分野)
                <select
                  value={sswField}
                  onChange={(e) => setSswField(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                >
                  {SSW2_FIELDS.map((f) => (
                    <option key={f} value={f}>
                      {f}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-[11px] font-semibold">
                Tanggal Lahir
                <input
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Jenis Kelamin &amp; Status Nikah
                <div className="mt-1 grid grid-cols-2 gap-1.5">
                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value as "male" | "female")}
                    className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2 py-1.5 text-xs"
                  >
                    <option value="male">男</option>
                    <option value="female">女</option>
                  </select>
                  <select
                    value={marital}
                    onChange={(e) => setMarital(e.target.value as "single" | "married")}
                    className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2 py-1.5 text-xs"
                  >
                    <option value="single">無 (Belum)</option>
                    <option value="married">有 (Menikah)</option>
                  </select>
                </div>
              </label>
              <label className="text-[11px] font-semibold">
                No. Zairyu Card (在留カード番号)
                <input
                  value={zairyuNo}
                  onChange={(e) => setZairyuNo(e.target.value)}
                  placeholder="AB12345678CD"
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Habis Berlaku Visa Saat Ini (満了日)
                <input
                  type="date"
                  value={currentExp}
                  onChange={(e) => setCurrentExp(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                No. Paspor (旅券番号)
                <input
                  value={passportNo}
                  onChange={(e) => setPassportNo(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Masa Berlaku Paspor
                <input
                  type="date"
                  value={passportExp}
                  onChange={(e) => setPassportExp(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold sm:col-span-2">
                Alamat di Jepang (住居地)
                <input
                  value={jpAddress}
                  onChange={(e) => setJpAddress(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                No. HP di Jepang
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="text-[11px] font-semibold">
                Masa Tinggal Dimohon (希望期間)
                <select
                  value={desiredPeriod}
                  onChange={(e) => setDesiredPeriod(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                >
                  <option value="1年">1年 (1 Tahun)</option>
                  {isTg2Flow && <option value="3年">3年 (3 Tahun — Khusus TG-2)</option>}
                  <option value="6月">6月 (6 Bulan)</option>
                  <option value="4月">4月 (4 Bulan)</option>
                </select>
              </label>
              {mode === "tg1-renew" && (
                <label className="text-[11px] font-semibold sm:col-span-2">
                  Total Masa Tinggal Kumulatif TG-1 (通算在留期間 — Maks. 5 Tahun)
                  <input
                    value={cumulativeStay}
                    onChange={(e) => setCumulativeStay(e.target.value)}
                    placeholder="mis. 2年 0か月"
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                </label>
              )}
              <label className="text-[11px] font-semibold sm:col-span-2">
                Keluarga di Jepang / Rencana Bawa Keluarga (在日親族)
                <input
                  value={familyInJapan}
                  onChange={(e) => setFamilyInJapan(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="flex items-center gap-2 text-[11px] font-semibold sm:col-span-2">
                <input
                  type="checkbox"
                  checked={hasCriminalRecord}
                  onChange={(e) => setHasCriminalRecord(e.target.checked)}
                />
                Pernah menerima sanksi pidana (犯罪歴あり — biarkan tidak dicentang jika 無)
              </label>
            </div>

            {/* Company & Wage Comparison */}
            <div className="border-t border-[#192741]/10 pt-3">
              <div className="text-xs font-bold text-[#08665B]">
                Data Perusahaan &amp; Kesetaraan Gaji (参考様式第1-4号)
              </div>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <input
                  placeholder="Nama Perusahaan (JP)"
                  value={companyJa}
                  onChange={(e) => setCompanyJa(e.target.value)}
                  className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
                <input
                  placeholder="No. Badan Hukum (法人番号 13 digit)"
                  value={companyCorpNo}
                  onChange={(e) => setCompanyCorpNo(e.target.value)}
                  className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
                <input
                  placeholder="Alamat Perusahaan"
                  value={companyAddr}
                  onChange={(e) => setCompanyAddr(e.target.value)}
                  className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs sm:col-span-2"
                />
                <input
                  placeholder="Direktur / Perwakilan (代表者)"
                  value={repJa}
                  onChange={(e) => setRepJa(e.target.value)}
                  className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
                <input
                  type="date"
                  value={docDate}
                  onChange={(e) => setDocDate(e.target.value)}
                  className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                />
                <label className="text-[11px] font-semibold">
                  Gaji Pekerja TG (Yen/Bln)
                  <input
                    type="number"
                    value={workerSalary}
                    onChange={(e) => setWorkerSalary(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                </label>
                <label className="text-[11px] font-semibold">
                  Gaji Pekerja Jepang Setara (Yen/Bln)
                  <input
                    type="number"
                    value={jpPeerSalary}
                    onChange={(e) => setJpPeerSalary(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                </label>
              </div>
            </div>

            {/* TG-2 Experience Inputs */}
            {isTg2Flow && (
              <div className="border-t border-[#192741]/10 pt-3">
                <div className="text-xs font-bold text-[#08665B]">
                  Data Khusus TG-2 (Ujian 2号 &amp; Pengalaman Supervisor)
                </div>
                <div className="mt-2 grid gap-2 sm:grid-cols-2">
                  <input
                    placeholder="No. Sertifikat Lulus Ujian TG-2"
                    value={tg2ExamNo}
                    onChange={(e) => setTg2ExamNo(e.target.value)}
                    className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                  <input
                    type="date"
                    value={tg2ExamDate}
                    onChange={(e) => setTg2ExamDate(e.target.value)}
                    className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                  <label className="text-[11px] font-semibold">
                    Mulai Pengalaman Supervisor
                    <input
                      type="date"
                      value={expStart}
                      onChange={(e) => setExpStart(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-[11px] font-semibold">
                    Jumlah Anggota yang Dibimbing
                    <input
                      value={subordinatesCount}
                      onChange={(e) => setSubordinatesCount(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <input
                    placeholder="Peran Pengawasan (班長・指導者)"
                    value={supervisoryRole}
                    onChange={(e) => setSupervisoryRole(e.target.value)}
                    className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs sm:col-span-2"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Interactive Official ISA Checklist */}
          <div className="rounded-3xl border border-[#08665B]/20 bg-[#FAF8F3] p-5">
            <div className="text-xs font-bold text-[#08665B]">
              Checklist Resmi Berkas Imigrasi ({targetStatusJa})
            </div>
            <div className="mt-2.5 space-y-2">
              {visibleChecklist.map((item) => {
                const isDone = !!checked[item.id];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setChecked((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                    }
                    className="flex w-full items-start gap-2 text-left text-xs text-[#192741]"
                  >
                    {isDone ? (
                      <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#08665B]" />
                    ) : (
                      <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#192741]/40" />
                    )}
                    <span className={isDone ? "line-through opacity-60" : ""}>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* RIGHT: LIVE OFFICIAL PRINT PREVIEW */}
        <div className="min-w-0 space-y-3 overflow-x-auto">
          <div className="flex items-center justify-between print:hidden">
            <div className="text-xs font-bold uppercase tracking-wide text-[#08665B]">
              Pratinjau Resmi · {targetStatusJa}
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
            >
              <Printer className="h-3.5 w-3.5" /> Cetak / Simpan PDF (A4)
            </button>
          </div>

          <style>{`@media print { @page { size: A4 portrait; margin: 10mm; } }`}</style>

          {/* SUB-DOC A: 別記第30号の2様式 */}
          {subDoc === "app-form" && (
            <div className="rounded-2xl border-2 border-[#192741] bg-white p-6 text-[10.5px] leading-snug text-[#192741] shadow-sm print:rounded-none print:border print:p-4 print:shadow-none">
              <div className="flex items-start justify-between border-b-2 border-[#192741] pb-2">
                <div>
                  <div className="text-[10px]">別記第３０号の２様式（出入国在留管理庁）</div>
                  <div className="mt-0.5 text-base font-bold tracking-[0.15em]">{appTitleJa}</div>
                  <div className="text-[10px] text-[#192741]/70">
                    {appTitleId} · 【{targetStatusJa}】
                  </div>
                </div>
                <div className="flex h-24 w-18 items-center justify-center border border-[#192741]/60 bg-[#FAF8F3] text-center text-[9px] text-[#192741]/60">
                  写真<br />4×3cm<br />(3か月以内)
                </div>
              </div>

              <div className="mt-3 font-bold">【申請人等作成用】Bagian Pemohon</div>
              <table className="mt-1 w-full border-collapse border border-[#192741]">
                <tbody>
                  <tr>
                    <th className="w-[26%] border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      1. 国籍・地域
                    </th>
                    <td className="w-[24%] border border-[#192741] px-2 py-1">インドネシア</td>
                    <th className="w-[22%] border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      2. 生年月日
                    </th>
                    <td className="border border-[#192741] px-2 py-1">{fmtJaDate(birthDate)}</td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      3. 氏名 (Paspor)
                    </th>
                    <td className="border border-[#192741] px-2 py-1 font-bold">{name || "—"}</td>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      4. 性別 / 5. 配偶者
                    </th>
                    <td className="border border-[#192741] px-2 py-1">
                      {gender === "male" ? "男" : "女"} ／ {marital === "married" ? "有" : "無"}
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      6. 住居地 (Alamat JP)
                    </th>
                    <td colSpan={3} className="border border-[#192741] px-2 py-1">
                      {jpAddress || "—"} ／ TEL: {phone || "—"}
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      7. 旅券番号・有効期限
                    </th>
                    <td className="border border-[#192741] px-2 py-1">
                      {passportNo || "—"} ({fmtJaDate(passportExp)})
                    </td>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      8. 在留カード番号
                    </th>
                    <td className="border border-[#192741] px-2 py-1 font-mono">
                      {zairyuNo || "—"}
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      9. 現に有する在留資格
                    </th>
                    <td className="border border-[#192741] px-2 py-1 font-semibold">
                      {currentStatusJa}（満了日: {fmtJaDate(currentExp)}）
                    </td>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      10. 希望する資格・期間
                    </th>
                    <td className="border border-[#192741] px-2 py-1 font-bold text-[#08665B]">
                      {targetStatusJa} ／ {desiredPeriod}
                    </td>
                  </tr>
                  {mode === "tg1-renew" && (
                    <tr>
                      <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                        特定技能1号通算在留期間
                      </th>
                      <td colSpan={3} className="border border-[#192741] px-2 py-1">
                        現在までの通算: <strong>{cumulativeStay}</strong>（上限5年以内）
                      </td>
                    </tr>
                  )}
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      11. 更新・変更の理由
                    </th>
                    <td colSpan={3} className="border border-[#192741] px-2 py-1">
                      {mode === "tg1-to-tg2"
                        ? `${sswField}における特定技能2号評価試験に合格し、熟練した技能と実務経験を有するため、特定技能2号への変更を希望します。`
                        : `${companyJa || "受入機関"}との特定技能雇用契約を更新し、引き続き${sswField}の業務に従事するため。`}
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      12. 犯罪歴 / 13. 在日親族
                    </th>
                    <td colSpan={3} className="border border-[#192741] px-2 py-1">
                      犯罪歴: {hasCriminalRecord ? "☑ 有" : "☑ 無"} ／ 在日親族: {familyInJapan}
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="mt-3 font-bold">【所属機関等作成用】Bagian Perusahaan Penerima</div>
              <table className="mt-1 w-full border-collapse border border-[#192741]">
                <tbody>
                  <tr>
                    <th className="w-[26%] border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      特定技能所属機関名
                    </th>
                    <td className="border border-[#192741] px-2 py-1 font-bold">
                      {companyJa || "—"}（法人番号: {companyCorpNo || "—"}）
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      所在地・代表者
                    </th>
                    <td className="border border-[#192741] px-2 py-1">
                      {companyAddr || "—"} ／ {repJa || "—"}
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                      特定産業分野・報酬月額
                    </th>
                    <td className="border border-[#192741] px-2 py-1">
                      {sswField} ／ 月額 <strong>{Number(workerSalary || 0).toLocaleString()} 円</strong>
                    </td>
                  </tr>
                </tbody>
              </table>

              <div className="mt-4 flex justify-between border-t border-[#192741] pt-3">
                <div>申請日: {fmtJaDate(docDate)}</div>
                <div>
                  申請人署名:{" "}
                  <strong className="border-b border-[#192741] px-3 pb-0.5">{name || "____"}</strong>
                </div>
              </div>
            </div>
          )}

          {/* SUB-DOC B: 参考様式第1-4号 */}
          {subDoc === "form-1-4" && (
            <div className="rounded-2xl border-2 border-[#192741] bg-white p-6 text-[10.5px] leading-snug text-[#192741] shadow-sm print:rounded-none print:border print:p-4 print:shadow-none">
              <div className="text-[10px]">参考様式第１－４号（特定技能1号・2号 共通）</div>
              <div className="mt-1 text-center">
                <div className="text-base font-bold tracking-[0.15em]">
                  特定技能外国人の報酬に関する説明書
                </div>
                <div className="text-xs">Penjelasan Kesetaraan Gaji Pekerja TG vs Pekerja Jepang</div>
              </div>

              <table className="mt-3 w-full border-collapse border border-[#192741]">
                <thead>
                  <tr className="bg-[#FAF8F3]">
                    <th className="w-[30%] border border-[#192741] px-2 py-1.5 text-left">比較項目</th>
                    <th className="w-[35%] border border-[#192741] px-2 py-1.5 text-left">
                      特定技能外国人 ({targetStatusJa})
                    </th>
                    <th className="w-[35%] border border-[#192741] px-2 py-1.5 text-left">
                      比較対象日本人労働者
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
                      氏名 / 対象者
                    </th>
                    <td className="border border-[#192741] px-2 py-1.5 font-bold">{name || "—"}</td>
                    <td className="border border-[#192741] px-2 py-1.5">
                      同一職種の日本人正社員（経験 {jpPeerYears}）
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
                      従事する業務分野
                    </th>
                    <td colSpan={2} className="border border-[#192741] px-2 py-1.5">
                      {sswField}
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
                      月額基本給（Gaji Bulanan）
                    </th>
                    <td className="border border-[#192741] px-2 py-1.5 font-bold text-[#08665B]">
                      {Number(workerSalary || 0).toLocaleString()} 円
                    </td>
                    <td className="border border-[#192741] px-2 py-1.5 font-bold">
                      {Number(jpPeerSalary || 0).toLocaleString()} 円
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
                      同等以上の説明
                    </th>
                    <td colSpan={2} className="border border-[#192741] px-2 py-1.5">
                      {wageReason}
                    </td>
                  </tr>
                </tbody>
              </table>

              <p className="mt-4">
                以上のとおり、日本人が従事する場合の報酬の額と同等以上であることを証明します。
              </p>
              <div className="mt-4 text-right">
                <div>{fmtJaDate(docDate)}</div>
                <div className="font-bold">{companyJa || "—"} ／ {repJa || "—"} ㊞</div>
              </div>
            </div>
          )}

          {/* SUB-DOC C: 特定技能2号 実務経験証明書 */}
          {subDoc === "tg2-exp" && (
            <div className="rounded-2xl border-2 border-[#192741] bg-white p-6 text-[10.5px] leading-snug text-[#192741] shadow-sm print:rounded-none print:border print:p-4 print:shadow-none">
              <div className="text-[10px]">特定技能2号申請用 分野別参考様式 準拠</div>
              <div className="mt-1 text-center">
                <div className="text-base font-bold tracking-[0.15em]">
                  ２号特定技能外国人に求められる実務経験に係る証明書
                </div>
                <div className="text-xs">
                  Sertifikat Pengalaman Kerja &amp; Pengawasan untuk Tokutei Ginou 2
                </div>
              </div>

              <table className="mt-3 w-full border-collapse border border-[#192741]">
                <tbody>
                  <tr>
                    <th className="w-[32%] border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
                      氏名・生年月日
                    </th>
                    <td className="border border-[#192741] px-2 py-1.5">
                      <strong>{name || "—"}</strong> ／ {fmtJaDate(birthDate)}（インドネシア）
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
                      特定産業分野
                    </th>
                    <td className="border border-[#192741] px-2 py-1.5 font-semibold">{sswField}</td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
                      特定技能2号評価試験
                    </th>
                    <td className="border border-[#192741] px-2 py-1.5">
                      合格証明書番号: <strong>{tg2ExamNo || "—"}</strong>（合格日:{" "}
                      {fmtJaDate(tg2ExamDate)}）
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
                      実務・指導経験期間
                    </th>
                    <td className="border border-[#192741] px-2 py-1.5 font-bold">
                      {fmtJaDate(expStart)} 〜 {fmtJaDate(expEnd)}
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
                      指導対象作業員数
                    </th>
                    <td className="border border-[#192741] px-2 py-1.5">
                      複数の作業員（計 <strong>{subordinatesCount || "—"}名</strong>）を指導・監督
                    </td>
                  </tr>
                  <tr>
                    <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
                      役職・実務内容
                    </th>
                    <td className="border border-[#192741] px-2 py-1.5">{supervisoryRole}</td>
                  </tr>
                </tbody>
              </table>

              <p className="mt-4">
                上記の者は、当社において複数の作業員を指導しながら熟練した技能を要する業務に従事した実務経験を有することを証明します。
              </p>
              <div className="mt-5 text-right">
                <div>証明日: {fmtJaDate(docDate)}</div>
                <div className="font-bold">
                  証明機関: {companyJa || "—"} ／ {companyAddr || "—"}
                </div>
                <div className="font-bold">代表者: {repJa || "—"} ㊞</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
