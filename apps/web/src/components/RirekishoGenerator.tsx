"use client";

import React, { useState } from "react";
import {
  FileText,
  Plus,
  Printer,
  Sparkles,
  Trash2,
  Upload,
  Wand2,
} from "lucide-react";
import type { SenseiStructuredResponse } from "@/types/learning";
import {
  IsaForm11Preview,
  type HistoryRow,
  type PastInternRow,
} from "@/components/IsaForm11Preview";

export type VisaTemplateType = "magang" | "tg" | "gijinkoku";
export type TgSubMode = "mensetsu" | "imigrasi";

interface FamilyRow {
  relation: string;
  name: string;
  age: string;
  job: string;
}

const TEMPLATE_META: Record<
  VisaTemplateType,
  {
    badge: string;
    title: string;
    jpTitle: string;
    desc: string;
  }
> = {
  magang: {
    badge: "Magang (Ginou Jisshuu)",
    title: "Template Magang / 技能実習生",
    jpTitle: "技能実習生 履歴書",
    desc: "Format LPK/Kumiai Jepang lengkap dengan data fisik, kebiasaan, susunan keluarga (家族構成), dan tujuan pasca-magang.",
  },
  tg: {
    badge: "TG / SSW (Tokutei Ginou)",
    title: "Template TG / 特定技能",
    jpTitle: "特定技能 履歴書（厚労省様式例 ／ 参考様式第1-1号）",
    desc: "Tersedia 2 standar resmi pemerintah Jepang: Mode Wawancara Perusahaan (厚生労働省履歴書様式例) & Mode Resmi Imigrasi Jepang (出入国在留管理庁 参考様式第1-1号 JP–ID).",
  },
  gijinkoku: {
    badge: "Gijinkoku (Engineer/Specialist)",
    title: "Template Gijinkoku / 技人国",
    jpTitle: "履歴書・職務経歴書（技術・人文知識・国際業務）",
    desc: "Format korporat JIS tanpa data fisik/keluarga: menekankan kesesuaian jurusan universitas (専攻), keahlian teknis, dan rekam jejak kerja.",
  },
};

export function RirekishoGenerator() {
  const [template, setTemplate] = useState<VisaTemplateType>("tg");
  const [tgSubMode, setTgSubMode] = useState<TgSubMode>("imigrasi");

  // Common Personal Data
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [fullName, setFullName] = useState("");
  const [katakanaName, setKatakanaName] = useState("");
  const [kanjiName, setKanjiName] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("男性 (Laki-laki)");
  const [nationality, setNationality] = useState("インドネシア (Indonesia)");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  // Magang-specific fields
  const [heightCm, setHeightCm] = useState("168");
  const [weightKg, setWeightKg] = useState("60");
  const [bloodType, setBloodType] = useState("O");
  const [maritalStatus, setMaritalStatus] = useState("未婚 (Belum Menikah)");
  const [dominantHand, setDominantHand] = useState("右 (Kanan)");
  const [smokingDrink, setSmokingDrink] = useState("タバコ：無 / お酒：無");
  const [tattoo, setTattoo] = useState("無 (Tidak ada)");
  const [religion, setReligion] = useState("イスラム教");
  const [afterReturnGoal, setAfterReturnGoal] = useState("");
  const [familyRows, setFamilyRows] = useState<FamilyRow[]>([
    { relation: "父 (Ayah)", name: "", age: "", job: "" },
    { relation: "母 (Ibu)", name: "", age: "", job: "" },
  ]);

  // TG (Tokutei Ginou)-specific fields
  const [tgField, setTgField] = useState("宿泊（Perhotelan）");
  const [tgRoute, setTgRoute] = useState("試験合格ルート（Jalur Lulus Ujian SSW）");
  const [visaStatus, setVisaStatus] = useState("新規来日（Baru dari Indonesia）");
  const [langCert, setLangCert] = useState("JFT-Basic A2 合格");
  const [skillCert, setSkillCert] = useState("特定技能1号評価試験（宿泊）合格");
  const [availableDate, setAvailableDate] = useState("内定後、ビザ取得次第すぐ");
  const [fluentLanguages, setFluentLanguages] = useState("インドネシア語、日本語");
  const [otherLicenses, setOtherLicenses] = useState("");
  const [pastInternRows, setPastInternRows] = useState<PastInternRow[]>([]);

  // Gijinkoku-specific fields
  const [universityMajor, setUniversityMajor] = useState("");
  const [thesisOrFocus, setThesisOrFocus] = useState("");
  const [techSkills, setTechSkills] = useState("");
  const [languageSkills, setLanguageSkills] = useState("日本語：JLPT N2 / 英語：ビジネスレベル");
  const [desiredRole, setDesiredRole] = useState("ITエンジニア / 国際業務・通訳");
  const [personalRequest, setPersonalRequest] = useState("貴社の規定に従います。");

  // Shared Education & Work History
  const [eduRows, setEduRows] = useState<HistoryRow[]>([{ period: "", detail: "" }]);
  const [workRows, setWorkRows] = useState<HistoryRow[]>([]);

  // Motivation / PR
  const [strengths, setStrengths] = useState("時間を守り、チームワークを大切にする");
  const [motivationJa, setMotivationJa] = useState("");
  const [generatingAi, setGeneratingAi] = useState(false);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setPhotoDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleLoadSample = () => {
    setFullName("BUDI SANTOSO");
    setKatakanaName("ブディ・サントソ");
    setBirthDate("2000-05-14");
    setGender("男性 (Laki-laki)");
    setAddress("Jl. Merdeka No. 10, Bandung, Jawa Barat, Indonesia");
    setPhone("+62 812-3456-7890");
    setEmail("budi.santoso@example.com");

    if (template === "magang") {
      setEduRows([
        { period: "2015年7月〜2018年6月", detail: "SMK Negeri 1 Bandung（機械科）卒業" },
      ]);
      setWorkRows([
        { period: "2018年8月〜2023年12月", detail: "PT Nusantara Teknik（溶接・製造スタッフ）" },
      ]);
      setFamilyRows([
        { relation: "父 (Ayah)", name: "Agus Santoso", age: "52", job: "自営業 (Wiraswasta)" },
        { relation: "母 (Ibu)", name: "Siti Aminah", age: "49", job: "主婦 (Ibu Rumah Tangga)" },
      ]);
      setAfterReturnGoal("日本で学んだ製造技術と5Sの習慣を活かし、インドネシアで自分の工房を開きたいです。");
      setMotivationJa(
        "日本の高い製造技術と安全管理を現場で直接学びたいため、技能実習に応募いたしました。体力と規律を守る姿勢に自信があり、3年間一生懸命努力いたします。"
      );
    } else if (template === "tg") {
      setTgField("宿泊（Perhotelan）");
      setTgRoute("試験合格ルート（Jalur Lulus Ujian SSW）");
      setVisaStatus("新規来日（Baru dari Indonesia）");
      setLangCert("JFT-Basic A2 合格（2025年11月）");
      setSkillCert("宿泊業技能測定試験 合格（2026年1月）");
      setFluentLanguages("インドネシア語、日本語（日常会話・業務レベル）");
      setOtherLicenses("普通自動車運転免許（インドネシアSIM A）");
      setPersonalRequest("貴社の規定に従います。");
      setEduRows([
        { period: "2016年7月〜2019年6月", detail: "SMK Pariwisata Bandung（ホテル科）卒業" },
      ]);
      setWorkRows([
        { period: "2019年8月〜2025年10月", detail: "Hotel Harmoni Bandung（フロント・接客担当）" },
      ]);
      setMotivationJa(
        "ホテルでの接客経験を活かし、日本のおもてなし文化を現場で実践したく貴社を志望いたしました。JFT-Basic A2と宿泊分野試験に合格しており、即戦力として貢献できるよう努めます。"
      );
    } else {
      setUniversityMajor("バンドン工科大学 情報工学部（S1 Teknik Informatika）卒業");
      setThesisOrFocus("Webアプリケーション開発およびデータベース設計");
      setTechSkills("TypeScript, Next.js, Python, PostgreSQL, Git, AWS基礎");
      setLanguageSkills("日本語：JLPT N2 合格 / 英語：TOEIC 780 / インドネシア語：母国語");
      setDesiredRole("フルスタックWebエンジニア");
      setEduRows([
        { period: "2018年8月〜2022年7月", detail: "バンドン工科大学 情報工学部 卒業（学士）" },
      ]);
      setWorkRows([
        {
          period: "2022年9月〜現在",
          detail: "PT Digital Karya Indonesia（ソフトウェアエンジニア：Webシステム設計・API開発）",
        },
      ]);
      setMotivationJa(
        "大学で専攻した情報工学と3年間のWeb開発実務経験を活かし、日本のプロダクト開発現場で価値を生み出したく貴社を志望いたしました。日本語での円滑な報告・相談を心がけ、チームに貢献いたします。"
      );
    }
  };

  const handleGenerateAiMotivation = async () => {
    setGeneratingAi(true);
    try {
      const targetContext =
        template === "magang"
          ? `技能実習生 (Magang Jepang), rencana pulang: ${afterReturnGoal || "mengembangkan keahlian"}`
          : template === "tg"
            ? `特定技能 (SSW) bidang ${tgField}, sertifikat: ${langCert}, ${skillCert}`
            : `技術・人文知識・国際業務 (Gijinkoku) peran ${desiredRole}, jurusan: ${universityMajor}, skill: ${techSkills}`;

      const res = await fetch("/api/sensei", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Susun draf 志望動機 (Shibou Douki) & 自己PR formal bahasa Jepang untuk template ${targetContext}. Kekuatan: ${strengths}.`,
          contextType: "rirekisho",
          careerContext: {
            fieldId: TEMPLATE_META[template].badge,
            fieldJa: targetContext,
            name: fullName,
            strengths,
            hasExperience: workRows.some((r) => r.detail.trim().length > 0),
          },
        }),
      });
      const data = (await res.json()) as SenseiStructuredResponse;
      if (data.corrected_ja) {
        setMotivationJa(data.corrected_ja);
      }
    } finally {
      setGeneratingAi(false);
    }
  };

  const meta = TEMPLATE_META[template];

  return (
    <div className="space-y-6">
      {/* Template Switcher Bar */}
      <div className="rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-sm print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-[#08665B]">
              Pilih Template Resmi Sesuai Jalur Visa Jepang
            </div>
            <p className="mt-0.5 text-xs text-[#192741]/65">{meta.desc}</p>
          </div>
          <button
            type="button"
            onClick={handleLoadSample}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#E77960]/40 bg-[#E77960]/10 px-3.5 py-2 text-xs font-bold text-[#b8462c] hover:bg-[#E77960]/20"
          >
            <Wand2 className="h-3.5 w-3.5" /> Isi Contoh Cepat ({meta.badge})
          </button>
        </div>

        <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
          {(["magang", "tg", "gijinkoku"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTemplate(t)}
              className={`rounded-2xl border-2 p-3.5 text-left transition ${
                template === t
                  ? "border-[#08665B] bg-[#08665B] text-white shadow-xs"
                  : "border-[#192741]/12 bg-[#FAF8F3] text-[#192741] hover:border-[#08665B]/50"
              }`}
            >
              <div className="text-xs font-bold">{TEMPLATE_META[t].title}</div>
              <div
                className={`mt-0.5 text-[11px] ${
                  template === t ? "text-white/85" : "text-[#192741]/60"
                }`}
              >
                {TEMPLATE_META[t].jpTitle}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Split: Left Form / Right Printable Document */}
      <div className="grid gap-6 xl:grid-cols-[1fr_1.05fr]">
        {/* LEFT: INPUT FORM */}
        <div className="space-y-5 rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm print:hidden">
          <h2 className="flex items-center gap-2 text-base font-bold text-[#192741]">
            <FileText className="h-5 w-5 text-[#08665B]" /> Input Data — {meta.title}
          </h2>

          {/* Basic Personal Info */}
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="text-xs font-semibold text-[#192741]">
              Nama Lengkap (Romaji)
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="BUDI SANTOSO"
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
              />
            </label>
            <label className="text-xs font-semibold text-[#192741]">
              Nama Katakana (フリガナ)
              <input
                type="text"
                value={katakanaName}
                onChange={(e) => setKatakanaName(e.target.value)}
                placeholder="ブディ・サントソ"
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
              />
            </label>
            <label className="text-xs font-semibold text-[#192741]">
              Tanggal Lahir
              <input
                type="date"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
              />
            </label>
            <label className="text-xs font-semibold text-[#192741]">
              Jenis Kelamin
              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
              >
                <option value="男性 (Laki-laki)">男性 (Laki-laki)</option>
                <option value="女性 (Perempuan)">女性 (Perempuan)</option>
                {!(template === "tg" && tgSubMode === "imigrasi") && (
                  <option value="未記載（任意 / Opsional MHLW）">
                    未記載（Opsional / Standar MHLW）
                  </option>
                )}
              </select>
            </label>
            <label className="text-xs font-semibold text-[#192741]">
              Telepon / WhatsApp
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+62 812-xxxx-xxxx"
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
              />
            </label>
            <label className="text-xs font-semibold text-[#192741]">
              Email
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@email.com"
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
              />
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <label className="text-xs font-semibold text-[#192741]">
              Alamat Domisili (現住所)
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Bandung, Jawa Barat, Indonesia"
                className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-sm"
              />
            </label>
            <label className="text-xs font-semibold text-[#192741]">
              Foto 3×4 (Opsional)
              <div className="mt-1 flex items-center">
                <span className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#08665B]/40 bg-[#08665B]/8 px-3 py-2 text-xs font-bold text-[#08665B] hover:bg-[#08665B]/15">
                  <Upload className="h-3.5 w-3.5" /> Unggah Foto
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                </span>
              </div>
            </label>
          </div>

          {/* TEMPLATE-SPECIFIC FIELDS */}
          {template === "magang" && (
            <div className="space-y-3 rounded-2xl border border-[#08665B]/20 bg-[#FAF8F3] p-4">
              <div className="text-xs font-bold text-[#08665B]">
                Data Khusus Magang (技能実習生)
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <label className="text-[11px] font-semibold">
                  Tinggi (cm)
                  <input
                    type="text"
                    value={heightCm}
                    onChange={(e) => setHeightCm(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                </label>
                <label className="text-[11px] font-semibold">
                  Berat (kg)
                  <input
                    type="text"
                    value={weightKg}
                    onChange={(e) => setWeightKg(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                </label>
                <label className="text-[11px] font-semibold">
                  Gol. Darah
                  <input
                    type="text"
                    value={bloodType}
                    onChange={(e) => setBloodType(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                </label>
                <label className="text-[11px] font-semibold">
                  Tangan Dominan
                  <input
                    type="text"
                    value={dominantHand}
                    onChange={(e) => setDominantHand(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                </label>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <label className="text-[11px] font-semibold">
                  Status Pernikahan
                  <input
                    type="text"
                    value={maritalStatus}
                    onChange={(e) => setMaritalStatus(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                </label>
                <label className="text-[11px] font-semibold">
                  Agama (宗教)
                  <input
                    type="text"
                    value={religion}
                    onChange={(e) => setReligion(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                </label>
                <label className="text-[11px] font-semibold">
                  Rokok &amp; Alkohol
                  <input
                    type="text"
                    value={smokingDrink}
                    onChange={(e) => setSmokingDrink(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                </label>
                <label className="text-[11px] font-semibold">
                  Tato (入れ墨)
                  <input
                    type="text"
                    value={tattoo}
                    onChange={(e) => setTattoo(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                  />
                </label>
              </div>

              {/* Family Table */}
              <div className="pt-1">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-[#192741]">
                    Susunan Keluarga (家族構成)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setFamilyRows((prev) => [
                        ...prev,
                        { relation: "", name: "", age: "", job: "" },
                      ])
                    }
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[#08665B]"
                  >
                    <Plus className="h-3 w-3" /> Tambah Anggota
                  </button>
                </div>
                <div className="mt-2 space-y-1.5">
                  {familyRows.map((row, i) => (
                    <div key={i} className="grid grid-cols-2 gap-1.5 sm:grid-cols-[1fr_1fr_60px_1fr_28px]">
                      <input
                        placeholder="Hubungan"
                        value={row.relation}
                        onChange={(e) =>
                          setFamilyRows((prev) =>
                            prev.map((r, idx) =>
                              idx === i ? { ...r, relation: e.target.value } : r
                            )
                          )
                        }
                        className="rounded-lg border border-[#192741]/15 bg-white px-2 py-1 text-xs"
                      />
                      <input
                        placeholder="Nama"
                        value={row.name}
                        onChange={(e) =>
                          setFamilyRows((prev) =>
                            prev.map((r, idx) =>
                              idx === i ? { ...r, name: e.target.value } : r
                            )
                          )
                        }
                        className="rounded-lg border border-[#192741]/15 bg-white px-2 py-1 text-xs"
                      />
                      <input
                        placeholder="Usia"
                        value={row.age}
                        onChange={(e) =>
                          setFamilyRows((prev) =>
                            prev.map((r, idx) =>
                              idx === i ? { ...r, age: e.target.value } : r
                            )
                          )
                        }
                        className="rounded-lg border border-[#192741]/15 bg-white px-2 py-1 text-xs"
                      />
                      <input
                        placeholder="Pekerjaan"
                        value={row.job}
                        onChange={(e) =>
                          setFamilyRows((prev) =>
                            prev.map((r, idx) =>
                              idx === i ? { ...r, job: e.target.value } : r
                            )
                          )
                        }
                        className="rounded-lg border border-[#192741]/15 bg-white px-2 py-1 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setFamilyRows((prev) => prev.filter((_, idx) => idx !== i))
                        }
                        className="flex items-center justify-center text-[#c9563c]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <label className="block text-[11px] font-semibold">
                Rencana Setelah Pulang dari Magang (帰国後の目標)
                <input
                  type="text"
                  value={afterReturnGoal}
                  onChange={(e) => setAfterReturnGoal(e.target.value)}
                  placeholder="Mis. Membuka usaha / menjadi pengawas pabrik di Indonesia"
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                />
              </label>
            </div>
          )}

          {template === "tg" && (
            <div className="space-y-3 rounded-2xl border border-[#08665B]/20 bg-[#FAF8F3] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-bold text-[#08665B]">
                  Pilih Standar Resmi TG / Tokutei Ginou (特定技能)
                </div>
                <span className="rounded-full bg-[#08665B]/10 px-2.5 py-0.5 text-[10px] font-bold text-[#08665B]">
                  {tgSubMode === "imigrasi"
                    ? "ISA moj.go.jp · 参考様式第1-1号"
                    : "MHLW · 厚生労働省履歴書様式例"}
                </span>
              </div>

              {/* 2 Official TG Sub-modes */}
              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setTgSubMode("imigrasi")}
                  className={`rounded-xl border px-3 py-2.5 text-left transition ${
                    tgSubMode === "imigrasi"
                      ? "border-[#08665B] bg-[#08665B] text-white"
                      : "border-[#192741]/15 bg-white text-[#192741] hover:border-[#08665B]/50"
                  }`}
                >
                  <div className="text-[11px] font-bold">
                    1. Resmi Imigrasi Jepang (参考様式第1-1号)
                  </div>
                  <div
                    className={`mt-0.5 text-[10px] ${
                      tgSubMode === "imigrasi" ? "text-white/85" : "text-[#192741]/60"
                    }`}
                  >
                    Untuk pengajuan Visa/COE · Dwibahasa JP–ID · 9 Kolom Resmi ISA
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setTgSubMode("mensetsu")}
                  className={`rounded-xl border px-3 py-2.5 text-left transition ${
                    tgSubMode === "mensetsu"
                      ? "border-[#08665B] bg-[#08665B] text-white"
                      : "border-[#192741]/15 bg-white text-[#192741] hover:border-[#08665B]/50"
                  }`}
                >
                  <div className="text-[11px] font-bold">
                    2. Wawancara / Mensetsu (厚生労働省様式例)
                  </div>
                  <div
                    className={`mt-0.5 text-[10px] ${
                      tgSubMode === "mensetsu" ? "text-white/85" : "text-[#192741]/60"
                    }`}
                  >
                    Untuk melamar ke perusahaan · Foto 3×4 · 志望動機 &amp; 自己PR
                  </div>
                </button>
              </div>

              {tgSubMode === "imigrasi" ? (
                <div className="space-y-3 pt-1">
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    <label className="text-[11px] font-semibold">
                      ① Nama Kanji (Opsional, kosongkan jika tidak ada)
                      <input
                        type="text"
                        value={kanjiName}
                        onChange={(e) => setKanjiName(e.target.value)}
                        placeholder="Kosongkan untuk WNI tanpa nama Kanji"
                        className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </label>
                    <label className="text-[11px] font-semibold">
                      ⑤ Bahasa yang Dikuasai (十分に理解できる言語)
                      <input
                        type="text"
                        value={fluentLanguages}
                        onChange={(e) => setFluentLanguages(e.target.value)}
                        placeholder="インドネシア語、日本語"
                        className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </label>
                    <label className="text-[11px] font-semibold">
                      ⑧ Sertifikat Bahasa (JFT-Basic / JLPT)
                      <input
                        type="text"
                        value={langCert}
                        onChange={(e) => setLangCert(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </label>
                    <label className="text-[11px] font-semibold">
                      ⑧ Sertifikat Keterampilan SSW
                      <input
                        type="text"
                        value={skillCert}
                        onChange={(e) => setSkillCert(e.target.value)}
                        className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                      />
                    </label>
                  </div>
                  <label className="block text-[11px] font-semibold">
                    ⑧ Lisensi Tambahan (Opsional, mis. SIM / Sertifikat Profesi)
                    <input
                      type="text"
                      value={otherLicenses}
                      onChange={(e) => setOtherLicenses(e.target.value)}
                      placeholder="Mis. 普通自動車運転免許（インドネシアSIM A）"
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>

                  {/* ⑨ Past Technical Intern History in Japan */}
                  <div className="pt-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold text-[#192741]">
                        ⑨ Riwayat Eks-Magang di Jepang (kosongkan jika belum pernah)
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setPastInternRows((prev) => [
                            ...prev,
                            {
                              period: "",
                              status: "技能実習1号ロ〜2号ロ",
                              organization: "",
                              supervisingOrg: "",
                            },
                          ])
                        }
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#08665B]"
                      >
                        <Plus className="h-3 w-3" /> Tambah Riwayat Magang
                      </button>
                    </div>
                    {pastInternRows.length > 0 && (
                      <div className="mt-2 space-y-2">
                        {pastInternRows.map((row, i) => (
                          <div
                            key={i}
                            className="grid gap-1.5 rounded-xl border border-[#192741]/12 bg-white p-2 sm:grid-cols-2"
                          >
                            <input
                              placeholder="年・月 (mis. 2021年4月〜2024年3月)"
                              value={row.period}
                              onChange={(e) =>
                                setPastInternRows((prev) =>
                                  prev.map((r, idx) =>
                                    idx === i ? { ...r, period: e.target.value } : r
                                  )
                                )
                              }
                              className="rounded-lg border border-[#192741]/15 px-2 py-1 text-xs"
                            />
                            <input
                              placeholder="在留資格 (mis. 技能実習2号ロ)"
                              value={row.status}
                              onChange={(e) =>
                                setPastInternRows((prev) =>
                                  prev.map((r, idx) =>
                                    idx === i ? { ...r, status: e.target.value } : r
                                  )
                                )
                              }
                              className="rounded-lg border border-[#192741]/15 px-2 py-1 text-xs"
                            />
                            <input
                              placeholder="所属機関等 (Nama Perusahaan Penerima)"
                              value={row.organization}
                              onChange={(e) =>
                                setPastInternRows((prev) =>
                                  prev.map((r, idx) =>
                                    idx === i ? { ...r, organization: e.target.value } : r
                                  )
                                )
                              }
                              className="rounded-lg border border-[#192741]/15 px-2 py-1 text-xs"
                            />
                            <div className="flex gap-1.5">
                              <input
                                placeholder="監理団体 (Nama Kumiai / Pengawas)"
                                value={row.supervisingOrg}
                                onChange={(e) =>
                                  setPastInternRows((prev) =>
                                    prev.map((r, idx) =>
                                      idx === i ? { ...r, supervisingOrg: e.target.value } : r
                                    )
                                  )
                                }
                                className="w-full rounded-lg border border-[#192741]/15 px-2 py-1 text-xs"
                              />
                              <button
                                type="button"
                                onClick={() =>
                                  setPastInternRows((prev) =>
                                    prev.filter((_, idx) => idx !== i)
                                  )
                                }
                                className="flex items-center justify-center px-1.5 text-[#c9563c]"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="grid gap-2.5 pt-1 sm:grid-cols-2">
                  <label className="text-[11px] font-semibold">
                    Bidang SSW (特定産業分野)
                    <select
                      value={tgField}
                      onChange={(e) => setTgField(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    >
                      <option value="宿泊（Perhotelan）">宿泊（Perhotelan）</option>
                      <option value="介護（Kaigo / Perawatan Lansia）">
                        介護（Kaigo / Perawatan Lansia）
                      </option>
                      <option value="外食業（Restoran）">外食業（Restoran）</option>
                      <option value="飲食料品製造業（Pengolahan Makanan）">
                        飲食料品製造業（Pengolahan Makanan）
                      </option>
                      <option value="農業（Pertanian）">農業（Pertanian）</option>
                      <option value="製造業（Manufaktur）">製造業（Manufaktur）</option>
                      <option value="建設（Konstruksi）">建設（Konstruksi）</option>
                    </select>
                  </label>
                  <label className="text-[11px] font-semibold">
                    Jalur Masuk TG
                    <select
                      value={tgRoute}
                      onChange={(e) => setTgRoute(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    >
                      <option value="試験合格ルート（Jalur Lulus Ujian SSW）">
                        Jalur Lulus Ujian (JFT/JLPT + SSW)
                      </option>
                      <option value="技能実習2号良好修了（Eks-Magang 3 Tahun）">
                        Eks-Magang 3 Tahun (Ginou Jisshuu 2-gou)
                      </option>
                    </select>
                  </label>
                  <label className="text-[11px] font-semibold">
                    Status Visa / Lokasi Saat Ini
                    <input
                      type="text"
                      value={visaStatus}
                      onChange={(e) => setVisaStatus(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-[11px] font-semibold">
                    Kapan Bisa Mulai Kerja (入社可能日)
                    <input
                      type="text"
                      value={availableDate}
                      onChange={(e) => setAvailableDate(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-[11px] font-semibold">
                    Sertifikat Bahasa (JFT-Basic / JLPT)
                    <input
                      type="text"
                      value={langCert}
                      onChange={(e) => setLangCert(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-[11px] font-semibold">
                    Sertifikat Keterampilan SSW
                    <input
                      type="text"
                      value={skillCert}
                      onChange={(e) => setSkillCert(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-[11px] font-semibold sm:col-span-2">
                    Permintaan Khusus (本人希望記入欄 — Standar MHLW)
                    <input
                      type="text"
                      value={personalRequest}
                      onChange={(e) => setPersonalRequest(e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                </div>
              )}
            </div>
          )}

          {template === "gijinkoku" && (
            <div className="space-y-3 rounded-2xl border border-[#08665B]/20 bg-[#FAF8F3] p-4">
              <div className="text-xs font-bold text-[#08665B]">
                Data Khusus Gijinkoku (技術・人文知識・国際業務)
              </div>
              <p className="text-[11px] text-[#192741]/65">
                Imigrasi Jepang menilai kesesuaian jurusan kuliah (専攻) atau pengalaman profesional
                dengan posisi yang dilamar.
              </p>
              <label className="block text-[11px] font-semibold">
                Universitas &amp; Jurusan Utama (大学・学部・専攻)
                <input
                  type="text"
                  value={universityMajor}
                  onChange={(e) => setUniversityMajor(e.target.value)}
                  placeholder="Mis. Universitas Indonesia Fakultas Teknik (S1 Informatika)"
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="block text-[11px] font-semibold">
                Fokus Studi / Skripsi (研究テーマ・専門分野)
                <input
                  type="text"
                  value={thesisOrFocus}
                  onChange={(e) => setThesisOrFocus(e.target.value)}
                  placeholder="Mis. Pengembangan sistem web / Manajemen pariwisata"
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="block text-[11px] font-semibold">
                Posisi yang Dilamar (希望職種)
                <input
                  type="text"
                  value={desiredRole}
                  onChange={(e) => setDesiredRole(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="block text-[11px] font-semibold">
                Keahlian Teknis / Hard Skills (専門スキル)
                <input
                  type="text"
                  value={techSkills}
                  onChange={(e) => setTechSkills(e.target.value)}
                  placeholder="Mis. TypeScript, Python, AutoCAD, Akuntansi, Penerjemahan"
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="block text-[11px] font-semibold">
                Kemampuan Bahasa (語学力 — JLPT / TOEIC)
                <input
                  type="text"
                  value={languageSkills}
                  onChange={(e) => setLanguageSkills(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                />
              </label>
              <label className="block text-[11px] font-semibold">
                Permintaan Khusus (本人希望記入欄)
                <input
                  type="text"
                  value={personalRequest}
                  onChange={(e) => setPersonalRequest(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                />
              </label>
            </div>
          )}

          {/* Education Dynamic Rows */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#192741]">Riwayat Pendidikan (学歴)</span>
              <button
                type="button"
                onClick={() => setEduRows((prev) => [...prev, { period: "", detail: "" }])}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#08665B]"
              >
                <Plus className="h-3.5 w-3.5" /> Tambah Baris
              </button>
            </div>
            <div className="mt-2 space-y-1.5">
              {eduRows.map((r, i) => (
                <div key={i} className="grid grid-cols-1 gap-1.5 sm:grid-cols-[140px_1fr_28px]">
                  <input
                    placeholder="2018年〜2022年"
                    value={r.period}
                    onChange={(e) =>
                      setEduRows((prev) =>
                        prev.map((item, idx) =>
                          idx === i ? { ...item, period: e.target.value } : item
                        )
                      )
                    }
                    className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                  <input
                    placeholder="Nama sekolah / universitas & jurusan"
                    value={r.detail}
                    onChange={(e) =>
                      setEduRows((prev) =>
                        prev.map((item, idx) =>
                          idx === i ? { ...item, detail: e.target.value } : item
                        )
                      )
                    }
                    className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setEduRows((prev) => prev.filter((_, idx) => idx !== i))}
                    className="flex items-center justify-center text-[#c9563c]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Work Experience Dynamic Rows (KAR-01: blank if none) */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#192741]">
                Riwayat Kerja (職歴 — kosongkan jika belum ada)
              </span>
              <button
                type="button"
                onClick={() => setWorkRows((prev) => [...prev, { period: "", detail: "" }])}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#08665B]"
              >
                <Plus className="h-3.5 w-3.5" /> Tambah Pengalaman
              </button>
            </div>
            <div className="mt-2 space-y-1.5">
              {workRows.map((r, i) => (
                <div key={i} className="grid grid-cols-1 gap-1.5 sm:grid-cols-[140px_1fr_28px]">
                  <input
                    placeholder="2022年〜現在"
                    value={r.period}
                    onChange={(e) =>
                      setWorkRows((prev) =>
                        prev.map((item, idx) =>
                          idx === i ? { ...item, period: e.target.value } : item
                        )
                      )
                    }
                    className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                  <input
                    placeholder="Nama perusahaan, jabatan & tugas utama"
                    value={r.detail}
                    onChange={(e) =>
                      setWorkRows((prev) =>
                        prev.map((item, idx) =>
                          idx === i ? { ...item, detail: e.target.value } : item
                        )
                      )
                    }
                    className="rounded-lg border border-[#192741]/15 bg-[#FAF8F3] px-2.5 py-1.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setWorkRows((prev) => prev.filter((_, idx) => idx !== i))}
                    className="flex items-center justify-center text-[#c9563c]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* AI Motivation Generator (hidden on ISA Form 1-1 which has no motivation box) */}
          {!(template === "tg" && tgSubMode === "imigrasi") && (
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[#192741]">
                Kekuatan Utama (untuk AI Generator)
                <input
                  type="text"
                  value={strengths}
                  onChange={(e) => setStrengths(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
                />
              </label>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#192741]">
                  {template === "magang"
                    ? "Tujuan ke Jepang (日本へ行く目的)"
                    : "Alasan Melamar & Promosi Diri (志望動機・自己PR)"}
                </span>
                <button
                  type="button"
                  disabled={generatingAi}
                  onClick={handleGenerateAiMotivation}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#08665B] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#065249] disabled:opacity-50"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  {generatingAi ? "Menyusun..." : "Generate AI Sensei"}
                </button>
              </div>
              <textarea
                rows={4}
                value={motivationJa}
                onChange={(e) => setMotivationJa(e.target.value)}
                placeholder="Klik 'Generate AI Sensei' atau ketik sendiri dalam bahasa Jepang..."
                className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] p-3 text-xs"
              />
            </div>
          )}
        </div>

        {/* RIGHT: LIVE PRINTABLE JAPANESE RIREKISHO PREVIEW */}
        <div className="min-w-0 space-y-3">
          <div className="flex items-center justify-between print:hidden">
            <div className="text-xs font-bold uppercase tracking-wide text-[#08665B]">
              Hasil Generate ·{" "}
              {template === "tg"
                ? tgSubMode === "imigrasi"
                  ? "参考様式第1-1号（出入国在留管理庁 特定技能申請用）"
                  : "特定技能 履歴書（厚生労働省履歴書様式例 準拠）"
                : meta.jpTitle}
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2 text-xs font-bold text-white hover:bg-[#065249]"
            >
              <Printer className="h-3.5 w-3.5" /> Cetak / Simpan PDF
            </button>
          </div>

          {template === "tg" && tgSubMode === "imigrasi" ? (
            <IsaForm11Preview
              fullName={fullName}
              kanjiName={kanjiName}
              gender={gender}
              birthDate={birthDate}
              nationality={nationality}
              fluentLanguages={fluentLanguages}
              address={address}
              phone={phone}
              eduRows={eduRows}
              workRows={workRows}
              langCert={langCert}
              skillCert={skillCert}
              otherLicenses={otherLicenses}
              pastInternRows={pastInternRows}
            />
          ) : (
          <div className="rounded-2xl border-2 border-[#192741] bg-white p-6 text-xs text-[#192741] shadow-sm print:rounded-none print:border print:shadow-none">
            {/* Title Header */}
            <div className="flex items-end justify-between border-b-2 border-[#192741] pb-2">
              <div className="text-lg font-bold tracking-widest">{meta.jpTitle}</div>
              <div className="text-[11px]">
                {new Date().toLocaleDateString("ja-JP")} 現在
              </div>
            </div>

            {/* Personal Info + 3x4 Photo */}
            <div className="mt-3 grid grid-cols-[1fr_88px] gap-3 border-b border-[#192741]/40 pb-3">
              <div className="space-y-1">
                <div className="text-[10px] text-[#192741]/60">
                  フリガナ：{katakanaName || "（未入力）"}
                </div>
                <div className="text-base font-bold">
                  氏名：{fullName || "（氏名を入力してください）"}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-[11px]">
                  <span>生年月日：{birthDate || "—"}</span>
                  <span>性別：{gender}</span>
                  <span>国籍：{nationality}</span>
                </div>
                <div className="text-[11px]">現住所：{address || "—"}</div>
                <div className="text-[11px]">
                  連絡先：TEL {phone || "—"} ／ Email {email || "—"}
                </div>
              </div>
              <div className="flex h-28 w-22 items-center justify-center overflow-hidden border border-[#192741]/40 bg-[#FAF8F3] text-center text-[10px] text-[#192741]/50">
                {photoDataUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photoDataUrl}
                    alt="Foto 3x4"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <>
                    証明写真
                    <br />
                    3×4cm
                  </>
                )}
              </div>
            </div>

            {/* Magang Physical & Family Section */}
            {template === "magang" && (
              <>
                <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1 border-b border-[#192741]/40 pb-3 text-[11px]">
                  <div>身長 / 体重：{heightCm}cm / {weightKg}kg</div>
                  <div>血液型 / 利き手：{bloodType}型 / {dominantHand}</div>
                  <div>婚姻：{maritalStatus}</div>
                  <div>宗教：{religion}</div>
                  <div>習慣：{smokingDrink}</div>
                  <div>入れ墨：{tattoo}</div>
                </div>
                <div className="mt-3 border-b border-[#192741]/40 pb-3">
                  <div className="font-bold">家族構成（Susunan Keluarga）</div>
                  <table className="mt-1.5 w-full border-collapse text-[11px]">
                    <thead>
                      <tr className="bg-[#FAF8F3]">
                        <th className="border border-[#192741]/30 px-2 py-1 text-left">続柄</th>
                        <th className="border border-[#192741]/30 px-2 py-1 text-left">氏名</th>
                        <th className="border border-[#192741]/30 px-2 py-1 text-left">年齢</th>
                        <th className="border border-[#192741]/30 px-2 py-1 text-left">職業</th>
                      </tr>
                    </thead>
                    <tbody>
                      {familyRows.map((f, i) => (
                        <tr key={i}>
                          <td className="border border-[#192741]/30 px-2 py-1">{f.relation || "—"}</td>
                          <td className="border border-[#192741]/30 px-2 py-1">{f.name || "—"}</td>
                          <td className="border border-[#192741]/30 px-2 py-1">{f.age || "—"}</td>
                          <td className="border border-[#192741]/30 px-2 py-1">{f.job || "—"}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}

            {/* TG Visa & Exam Qualifications */}
            {template === "tg" && (
              <div className="mt-3 space-y-1 border-b border-[#192741]/40 pb-3 text-[11px]">
                <div className="font-bold">特定技能・在留資格・試験合格情報</div>
                <div>希望分野：{tgField} ／ 区分：{tgRoute}</div>
                <div>在留状況：{visaStatus} ／ 入社可能日：{availableDate}</div>
                <div>日本語資格：{langCert}</div>
                <div>技能試験：{skillCert}</div>
              </div>
            )}

            {/* Gijinkoku Major & Technical Skills */}
            {template === "gijinkoku" && (
              <div className="mt-3 space-y-1 border-b border-[#192741]/40 pb-3 text-[11px]">
                <div className="font-bold">専門専攻・技術スキル（在留資格要件関連）</div>
                <div>希望職種：{desiredRole}</div>
                <div>最終学歴・専攻：{universityMajor || "（未入力）"}</div>
                {thesisOrFocus && <div>専門研究・テーマ：{thesisOrFocus}</div>}
                <div>専門スキル：{techSkills || "（未入力）"}</div>
                <div>語学力：{languageSkills}</div>
              </div>
            )}

            {/* Education Table */}
            <div className="mt-3 border-b border-[#192741]/40 pb-3">
              <div className="font-bold">学歴（Riwayat Pendidikan）</div>
              <div className="mt-1 space-y-1 text-[11px]">
                {eduRows.some((r) => r.detail.trim()) ? (
                  eduRows
                    .filter((r) => r.detail.trim())
                    .map((r, i) => (
                      <div key={i} className="grid grid-cols-[125px_1fr] gap-2">
                        <span className="font-semibold">{r.period || "—"}</span>
                        <span>{r.detail}</span>
                      </div>
                    ))
                ) : (
                  <div className="text-[#192741]/55">（未入力）</div>
                )}
              </div>
            </div>

            {/* Work History Table */}
            <div className="mt-3 border-b border-[#192741]/40 pb-3">
              <div className="font-bold">職歴（Riwayat Kerja）</div>
              <div className="mt-1 space-y-1 text-[11px]">
                {workRows.some((r) => r.detail.trim()) ? (
                  workRows
                    .filter((r) => r.detail.trim())
                    .map((r, i) => (
                      <div key={i} className="grid grid-cols-[125px_1fr] gap-2">
                        <span className="font-semibold">{r.period || "—"}</span>
                        <span>{r.detail}</span>
                      </div>
                    ))
                ) : (
                  <div className="text-[#192741]/55">
                    なし（Belum ada pengalaman kerja / dikosongkan sesuai data Anda）
                  </div>
                )}
              </div>
            </div>

            {/* Motivation & After Return / Personal Request */}
            <div className="mt-3 space-y-2 text-[11px]">
              <div>
                <div className="font-bold">
                  {template === "magang"
                    ? "日本へ行く目的（Tujuan Magang ke Jepang）"
                    : "志望動機・自己PR（Alasan Melamar & Promosi Diri）"}
                </div>
                <p className="mt-1 whitespace-pre-line leading-relaxed">
                  {motivationJa.trim() ||
                    "（Klik 'Generate AI Sensei' atau 'Isi Contoh Cepat' untuk mengisi bagian ini.）"}
                </p>
              </div>

              {template === "magang" && afterReturnGoal.trim() && (
                <div className="border-t border-[#192741]/25 pt-2">
                  <div className="font-bold">帰国後の目標（Rencana Setelah Pulang）</div>
                  <p className="mt-0.5">{afterReturnGoal}</p>
                </div>
              )}

              {(template === "gijinkoku" || (template === "tg" && tgSubMode === "mensetsu")) && (
                <div className="border-t border-[#192741]/25 pt-2">
                  <div className="font-bold">本人希望記入欄（Permintaan Khusus）</div>
                  <p className="mt-0.5">{personalRequest}</p>
                </div>
              )}
            </div>
          </div>
          )}
        </div>
      </div>
    </div>
  );
}
