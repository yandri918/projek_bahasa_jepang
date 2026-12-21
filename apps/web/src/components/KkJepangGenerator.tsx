"use client";

import React, { useState } from "react";
import {
  BookOpen,
  FileSpreadsheet,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  Wand2,
} from "lucide-react";
import {
  KK_EDUCATION_OPTIONS,
  KK_GENDER_OPTIONS,
  KK_MARITAL_OPTIONS,
  KK_NATIONALITY_OPTIONS,
  KK_OCCUPATION_OPTIONS,
  KK_RELIGION_OPTIONS,
  KK_RELATION_OPTIONS,
} from "@/data/kkVocabData";
import {
  KkJepangPrintSheet,
  type KkHeaderData,
  type KkMember,
} from "@/components/KkJepangPrintSheet";

function createEmptyMember(overrides: Partial<KkMember> = {}): KkMember {
  return {
    fullName: "",
    nik: "",
    genderJa: "男性",
    birthPlace: "",
    birthDate: "",
    religionJa: "イスラム教",
    educationJa: "高校卒業",
    occupationJa: "会社員",
    maritalJa: "未婚",
    relationJa: "子",
    nationalityJa: "インドネシア",
    passportNo: "",
    kitasNo: "",
    fatherName: "",
    motherName: "",
    ...overrides,
  };
}

const EMPTY_HEADER: KkHeaderData = {
  blankoNo: "",
  kkNumber: "",
  headName: "",
  address: "",
  rtRw: "",
  desaKelurahan: "",
  kecamatan: "",
  kabupatenKota: "",
  kodePos: "",
  provinsi: "",
  issuedDate: "",
  headSignName: "",
  officerName: "",
  officerNip: "",
};

export function KkJepangGenerator() {
  const [header, setHeader] = useState<KkHeaderData>(EMPTY_HEADER);
  const [members, setMembers] = useState<KkMember[]>([
    createEmptyMember({
      genderJa: "男性",
      maritalJa: "既婚",
      relationJa: "家長",
    }),
    createEmptyMember({
      genderJa: "女性",
      maritalJa: "既婚",
      relationJa: "妻",
      occupationJa: "家事",
    }),
  ]);
  const [showVocab, setShowVocab] = useState(false);

  const updateHeader = (field: keyof KkHeaderData, value: string) => {
    setHeader((prev) => ({ ...prev, [field]: value }));
  };

  const updateMember = (idx: number, field: keyof KkMember, value: string) => {
    setMembers((prev) =>
      prev.map((m, i) => (i === idx ? { ...m, [field]: value } : m))
    );
  };

  const handleAddMember = () => {
    if (members.length >= 10) return;
    setMembers((prev) => [...prev, createEmptyMember()]);
  };

  const handleRemoveMember = (idx: number) => {
    setMembers((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleLoadSample = () => {
    setHeader({
      blankoNo: "3273012405190001",
      kkNumber: "3273011405000012",
      headName: "AGUS SANTOSO",
      address: "JL. MERDEKA NO. 10",
      rtRw: "002/005",
      desaKelurahan: "CIHAPIT",
      kecamatan: "BANDUNG WETAN",
      kabupatenKota: "KOTA BANDUNG",
      kodePos: "40114",
      provinsi: "JAWA BARAT",
      issuedDate: "2024-06-15",
      headSignName: "AGUS SANTOSO",
      officerName: "DRS. HENDRA WIJAYA, M.SI",
      officerNip: "196805121993031004",
    });
    setMembers([
      createEmptyMember({
        fullName: "AGUS SANTOSO",
        nik: "3273011203740001",
        genderJa: "男性",
        birthPlace: "BANDUNG",
        birthDate: "1974-03-12",
        religionJa: "イスラム教",
        educationJa: "高校卒業",
        occupationJa: "自営業",
        maritalJa: "既婚",
        relationJa: "家長",
        nationalityJa: "インドネシア",
        fatherName: "SUPARMAN",
        motherName: "SUMARNI",
      }),
      createEmptyMember({
        fullName: "SITI AMINAH",
        nik: "3273015508770002",
        genderJa: "女性",
        birthPlace: "GARUT",
        birthDate: "1977-08-15",
        religionJa: "イスラム教",
        educationJa: "高校卒業",
        occupationJa: "家事",
        maritalJa: "既婚",
        relationJa: "妻",
        nationalityJa: "インドネシア",
        fatherName: "AHMAD",
        motherName: "ROHMAH",
      }),
      createEmptyMember({
        fullName: "BUDI SANTOSO",
        nik: "3273011405000003",
        genderJa: "男性",
        birthPlace: "BANDUNG",
        birthDate: "2000-05-14",
        religionJa: "イスラム教",
        educationJa: "高校卒業",
        occupationJa: "会社員",
        maritalJa: "未婚",
        relationJa: "子",
        nationalityJa: "インドネシア",
        passportNo: "C1234567",
        fatherName: "AGUS SANTOSO",
        motherName: "SITI AMINAH",
      }),
    ]);
  };

  const handleReset = () => {
    setHeader(EMPTY_HEADER);
    setMembers([
      createEmptyMember({ genderJa: "男性", maritalJa: "既婚", relationJa: "家長" }),
      createEmptyMember({
        genderJa: "女性",
        maritalJa: "既婚",
        relationJa: "妻",
        occupationJa: "家事",
      }),
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar */}
      <div className="rounded-3xl border border-[#192741]/12 bg-white p-5 shadow-sm print:hidden">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#08665B]">
              <FileSpreadsheet className="h-4 w-4" /> Generator Kartu Keluarga → 戸籍謄本
            </div>
            <p className="mt-1 text-xs text-[#192741]/70">
              Cukup isi data Indonesia &amp; pilih dropdown — sistem otomatis menerjemahkan ke
              Bahasa Jepang (format <strong>Print 戸籍謄本</strong> 10 baris, tanggal{" "}
              <code>年・月・日</code>, dan siap simpan PDF A4 Landscape).
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleLoadSample}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E77960]/40 bg-[#E77960]/10 px-3.5 py-2 text-xs font-bold text-[#b8462c] hover:bg-[#E77960]/20"
            >
              <Wand2 className="h-3.5 w-3.5" /> Isi Contoh Cepat
            </button>
            <button
              type="button"
              onClick={() => setShowVocab((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3.5 py-2 text-xs font-bold text-[#192741] hover:border-[#08665B]"
            >
              <BookOpen className="h-3.5 w-3.5 text-[#08665B]" />
              {showVocab ? "Tutup Kamus Kosakata" : "Lihat Kamus Kosakata KK"}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-white px-3 py-2 text-xs font-semibold text-[#192741]/75 hover:text-[#c9563c]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        {showVocab && (
          <div className="mt-4 grid gap-3 rounded-2xl border border-[#08665B]/20 bg-[#FAF8F3] p-4 text-[11px] sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="font-bold text-[#08665B]">Jenis Kelamin &amp; Agama</div>
              <ul className="mt-1 space-y-0.5 text-[#192741]/80">
                {[...KK_GENDER_OPTIONS, ...KK_RELIGION_OPTIONS].map((o) => (
                  <li key={o.id}>
                    {o.id} → <strong>{o.ja}</strong>
                  </li>
                ))}
              </ul>
              <div className="mt-2 font-bold text-[#08665B]">Status Perkawinan</div>
              <ul className="mt-1 space-y-0.5 text-[#192741]/80">
                {KK_MARITAL_OPTIONS.map((o) => (
                  <li key={o.id}>
                    {o.id} → <strong>{o.ja}</strong>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-bold text-[#08665B]">Pendidikan (学歴)</div>
              <ul className="mt-1 space-y-0.5 text-[#192741]/80">
                {KK_EDUCATION_OPTIONS.map((o) => (
                  <li key={o.id}>
                    {o.id} → <strong>{o.ja}</strong>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-bold text-[#08665B]">Hubungan Keluarga (家族関係)</div>
              <ul className="mt-1 space-y-0.5 text-[#192741]/80">
                {KK_RELATION_OPTIONS.map((o) => (
                  <li key={o.id}>
                    {o.id} → <strong>{o.ja}</strong>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="font-bold text-[#08665B]">Pekerjaan (職業)</div>
              <ul className="mt-1 max-h-56 space-y-0.5 overflow-y-auto pr-1 text-[#192741]/80">
                {KK_OCCUPATION_OPTIONS.map((o) => (
                  <li key={o.id}>
                    {o.id} → <strong>{o.ja}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 1: INPUT FORM (Hidden when printing) */}
      <div className="space-y-5 rounded-3xl border border-[#192741]/12 bg-white p-6 shadow-sm print:hidden">
        <h2 className="text-base font-bold text-[#192741]">
          1. Data Header Kartu Keluarga (KARTU KELUARGA)
        </h2>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs font-semibold text-[#192741]">
            No. Kartu Keluarga (番号)
            <input
              type="text"
              value={header.kkNumber}
              onChange={(e) => updateHeader("kkNumber", e.target.value)}
              placeholder="327301xxxxxxxxxx"
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            No. Seri Blanko (K. pojok kanan atas)
            <input
              type="text"
              value={header.blankoNo}
              onChange={(e) => updateHeader("blankoNo", e.target.value)}
              placeholder="327301xxxxxxxxxx"
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            Nama Kepala Keluarga (家長名)
            <input
              type="text"
              value={header.headName}
              onChange={(e) => updateHeader("headName", e.target.value)}
              placeholder="AGUS SANTOSO"
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            Alamat (住所)
            <input
              type="text"
              value={header.address}
              onChange={(e) => updateHeader("address", e.target.value)}
              placeholder="JL. MERDEKA NO. 10"
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            RT/RW (隣組・民組番号)
            <input
              type="text"
              value={header.rtRw}
              onChange={(e) => updateHeader("rtRw", e.target.value)}
              placeholder="002/005"
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            Desa / Kelurahan (村)
            <input
              type="text"
              value={header.desaKelurahan}
              onChange={(e) => updateHeader("desaKelurahan", e.target.value)}
              placeholder="CIHAPIT"
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            Kecamatan (郡)
            <input
              type="text"
              value={header.kecamatan}
              onChange={(e) => updateHeader("kecamatan", e.target.value)}
              placeholder="BANDUNG WETAN"
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            Kabupaten / Kota (市)
            <input
              type="text"
              value={header.kabupatenKota}
              onChange={(e) => updateHeader("kabupatenKota", e.target.value)}
              placeholder="KOTA BANDUNG"
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            Kode Pos (郵便番号)
            <input
              type="text"
              value={header.kodePos}
              onChange={(e) => updateHeader("kodePos", e.target.value)}
              placeholder="40114"
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            Provinsi (州)
            <input
              type="text"
              value={header.provinsi}
              onChange={(e) => updateHeader("provinsi", e.target.value)}
              placeholder="JAWA BARAT"
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            Dikeluarkan Tanggal (発行日)
            <input
              type="date"
              value={header.issuedDate}
              onChange={(e) => updateHeader("issuedDate", e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741]">
            Nama TTD Kepala Keluarga (家長)
            <input
              type="text"
              value={header.headSignName}
              onChange={(e) => updateHeader("headSignName", e.target.value)}
              placeholder="Otomatis ikuti Nama KK jika kosong"
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741] sm:col-span-2">
            Nama Kepala Dinas Dukcapil (民事登録事務官)
            <input
              type="text"
              value={header.officerName}
              onChange={(e) => updateHeader("officerName", e.target.value)}
              placeholder="DRS. HENDRA WIJAYA, M.SI"
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
          <label className="text-xs font-semibold text-[#192741] sm:col-span-2">
            NIP Kepala Dinas Dukcapil (公務員番号)
            <input
              type="text"
              value={header.officerNip}
              onChange={(e) => updateHeader("officerNip", e.target.value)}
              placeholder="196805121993031004"
              className="mt-1 w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] px-3 py-2 text-xs"
            />
          </label>
        </div>

        {/* SECTION 2: FAMILY MEMBERS (Up to 10 rows) */}
        <div className="border-t border-[#192741]/10 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-[#192741]">
                2. Daftar Anggota Keluarga ({members.length}/10 Orang)
              </h2>
              <p className="text-xs text-[#192741]/65">
                Semua pilihan dropdown otomatis diterjemahkan ke bahasa Jepang sesuai kamus KK.
              </p>
            </div>
            <button
              type="button"
              disabled={members.length >= 10}
              onClick={handleAddMember}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#065249] disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" /> Tambah Anggota
            </button>
          </div>

          <div className="mt-4 space-y-4">
            {members.map((m, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[#192741]/12 bg-[#FAF8F3] p-4"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#08665B] px-2.5 py-0.5 text-[11px] font-bold text-white">
                    Anggota #{idx + 1} {m.fullName ? `· ${m.fullName}` : ""}
                  </span>
                  {members.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveMember(idx)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#c9563c] hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Hapus
                    </button>
                  )}
                </div>

                {/* Columns (1)-(8) */}
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  <label className="text-[11px] font-semibold">
                    (1) Nama Lengkap (姓名)
                    <input
                      type="text"
                      value={m.fullName}
                      onChange={(e) => updateMember(idx, "fullName", e.target.value)}
                      placeholder="NAMA SESUAI KK"
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-[11px] font-semibold">
                    (2) NIK (人口登録番号)
                    <input
                      type="text"
                      value={m.nik}
                      onChange={(e) => updateMember(idx, "nik", e.target.value)}
                      placeholder="16 digit NIK"
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-[11px] font-semibold">
                    (3) Jenis Kelamin (性別)
                    <select
                      value={m.genderJa}
                      onChange={(e) => updateMember(idx, "genderJa", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    >
                      {KK_GENDER_OPTIONS.map((o) => (
                        <option key={o.ja} value={o.ja}>
                          {o.id} → {o.ja}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-[11px] font-semibold">
                    (4) Tempat Lahir (出身地)
                    <input
                      type="text"
                      value={m.birthPlace}
                      onChange={(e) => updateMember(idx, "birthPlace", e.target.value)}
                      placeholder="BANDUNG"
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-[11px] font-semibold">
                    (5) Tanggal Lahir (生年月日)
                    <input
                      type="date"
                      value={m.birthDate}
                      onChange={(e) => updateMember(idx, "birthDate", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-[11px] font-semibold">
                    (6) Agama (宗教)
                    <select
                      value={m.religionJa}
                      onChange={(e) => updateMember(idx, "religionJa", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    >
                      {KK_RELIGION_OPTIONS.map((o) => (
                        <option key={o.ja} value={o.ja}>
                          {o.id} → {o.ja}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-[11px] font-semibold">
                    (7) Pendidikan (学歴)
                    <select
                      value={m.educationJa}
                      onChange={(e) => updateMember(idx, "educationJa", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    >
                      {KK_EDUCATION_OPTIONS.map((o) => (
                        <option key={o.ja} value={o.ja}>
                          {o.id} → {o.ja}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-[11px] font-semibold">
                    (8) Jenis Pekerjaan (職業)
                    <select
                      value={m.occupationJa}
                      onChange={(e) => updateMember(idx, "occupationJa", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    >
                      {KK_OCCUPATION_OPTIONS.map((o) => (
                        <option key={o.ja} value={o.ja}>
                          {o.id} → {o.ja}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Columns (9)-(15) */}
                <div className="mt-2.5 grid gap-2.5 border-t border-[#192741]/10 pt-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  <label className="text-[11px] font-semibold">
                    (9) Status Pernikahan (現状)
                    <select
                      value={m.maritalJa}
                      onChange={(e) => updateMember(idx, "maritalJa", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    >
                      {KK_MARITAL_OPTIONS.map((o) => (
                        <option key={o.ja} value={o.ja}>
                          {o.id} → {o.ja}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-[11px] font-semibold">
                    (10) Hubungan Keluarga (家族関係)
                    <select
                      value={m.relationJa}
                      onChange={(e) => updateMember(idx, "relationJa", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    >
                      {KK_RELATION_OPTIONS.map((o) => (
                        <option key={o.ja} value={o.ja}>
                          {o.id} → {o.ja}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-[11px] font-semibold">
                    (11) Kewarganegaraan (国籍)
                    <select
                      value={m.nationalityJa}
                      onChange={(e) => updateMember(idx, "nationalityJa", e.target.value)}
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    >
                      {KK_NATIONALITY_OPTIONS.map((o) => (
                        <option key={o.ja} value={o.ja}>
                          {o.id} → {o.ja}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-[11px] font-semibold">
                    (12) No. Paspor (パスポート番号)
                    <input
                      type="text"
                      value={m.passportNo}
                      onChange={(e) => updateMember(idx, "passportNo", e.target.value)}
                      placeholder="Kosongkan jika -"
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-[11px] font-semibold">
                    (13) No. KITAS/KITAP (在留資格認定書番号)
                    <input
                      type="text"
                      value={m.kitasNo}
                      onChange={(e) => updateMember(idx, "kitasNo", e.target.value)}
                      placeholder="Kosongkan jika -"
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-[11px] font-semibold">
                    (14) Nama Ayah (父)
                    <input
                      type="text"
                      value={m.fatherName}
                      onChange={(e) => updateMember(idx, "fatherName", e.target.value)}
                      placeholder="Nama ayah"
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                  <label className="text-[11px] font-semibold sm:col-span-2">
                    (15) Nama Ibu (母)
                    <input
                      type="text"
                      value={m.motherName}
                      onChange={(e) => updateMember(idx, "motherName", e.target.value)}
                      placeholder="Nama ibu"
                      className="mt-1 w-full rounded-lg border border-[#192741]/15 bg-white px-2.5 py-1.5 text-xs"
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SECTION 3: LIVE PRINTABLE JAPANESE KK (戸籍謄本) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 print:hidden">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-[#08665B]">
              Pratinjau Sheet &quot;Print&quot; · 戸籍謄本 (Siap Cetak A4 Landscape)
            </div>
            <p className="text-[11px] text-[#192741]/65">
              Klik tombol di kanan lalu pilih &quot;Save as PDF&quot; (Orientasi: Landscape) untuk
              menyimpan sebagai PDF.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#08665B] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#065249]"
          >
            <Printer className="h-4 w-4" /> Cetak / Simpan PDF (A4 Landscape)
          </button>
        </div>

        <KkJepangPrintSheet header={header} members={members} />
      </div>
    </div>
  );
}
