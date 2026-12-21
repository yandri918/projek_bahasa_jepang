"use client";

import React from "react";
import {
  fmtIdDate,
  fmtJaDate,
  type Form110Data,
  type Form116Data,
  type Form117Data,
  type Form18Data,
  type Form57Data,
  type Form58Data,
  type IsaSharedProfile,
} from "@/types/isaForms";

const SHEET_CLS =
  "rounded-2xl border-2 border-[#192741] bg-white p-6 text-[10.5px] leading-snug text-[#192741] shadow-sm print:rounded-none print:border print:p-4 print:shadow-none";

/* ============================================================================
   参考様式第1-8号: 支払費用の同意書及び明細書
   ============================================================================ */
export function PrintForm18({ p, d }: { p: IsaSharedProfile; d: Form18Data }) {
  const rows = Array.from({ length: 5 }, (_, i) => d.rows[i] ?? null);
  const totalYen = d.rows.reduce((sum, r) => sum + (Number(r.yenAmount) || 0), 0);

  return (
    <div className={SHEET_CLS}>
      <div className="text-[10px]">
        <div>参考様式第１－８号</div>
        <div>Format Referensi 1-8</div>
      </div>
      <div className="mt-1 text-center">
        <div className="text-base font-bold tracking-[0.15em]">
          支払費用の同意書及び明細書
        </div>
        <div className="text-xs">Persetujuan Pembayaran Biaya dan Surat Rincian</div>
      </div>

      <div className="mt-3 space-y-1 rounded border border-[#192741]/40 bg-[#FAF8F3] p-2.5">
        <div className="font-bold">
          ○ 費用を支払った特定技能外国人 / Pekerja asing berketerampilan khusus
        </div>
        <div>
          氏名 (Nama): <strong>{p.workerName || "—"}</strong> ／ 性別 (Gender):{" "}
          {p.gender === "male" ? "☑ 男 (Laki-laki)" : "☑ 女 (Perempuan)"}
        </div>
        <div>
          生年月日 (Tanggal lahir): {fmtJaDate(p.birthDate)} ({fmtIdDate(p.birthDate)}) ／ 国籍:{" "}
          {p.nationalityJa} ({p.nationalityId})
        </div>
      </div>

      <div className="mt-3 font-bold">
        ○ 自国等の機関に支払った費用 / Biaya yang dibayarkan ke organisasi negara sendiri dll.
      </div>
      <table className="mt-1.5 w-full border-collapse border border-[#192741]">
        <thead>
          <tr className="bg-[#FAF8F3]">
            <th className="w-[26px] border border-[#192741] px-1 py-1">No</th>
            <th className="w-[28%] border border-[#192741] px-2 py-1 text-left">
              支払先機関の名称<div className="text-[9px] font-normal">Organisasi tujuan</div>
            </th>
            <th className="w-[22%] border border-[#192741] px-2 py-1 text-left">
              名目<div className="text-[9px] font-normal">Nama item</div>
            </th>
            <th className="w-[20%] border border-[#192741] px-2 py-1 text-left">
              支払年月日<div className="text-[9px] font-normal">Tanggal bayar</div>
            </th>
            <th className="border border-[#192741] px-2 py-1 text-right">
              支払金額<div className="text-[9px] font-normal">Nominal (Rp / Yen)</div>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="h-7">
              <td className="border border-[#192741] text-center">{i + 1}</td>
              <td className="border border-[#192741] px-2">{r?.orgName || ""}</td>
              <td className="border border-[#192741] px-2">{r?.itemName || ""}</td>
              <td className="border border-[#192741] px-2">
                {r?.payDate ? fmtJaDate(r.payDate) : ""}
              </td>
              <td className="border border-[#192741] px-2 text-right">
                {r && (r.localAmount || r.yenAmount) ? (
                  <>
                    <div>{r.localAmount}</div>
                    <div className="text-[9.5px] text-[#192741]/75">
                      （{Number(r.yenAmount || 0).toLocaleString()} 円 / yen）
                    </div>
                  </>
                ) : (
                  ""
                )}
              </td>
            </tr>
          ))}
          <tr className="bg-[#FAF8F3] font-bold">
            <td colSpan={4} className="border border-[#192741] px-2 py-1.5 text-right">
              計 / Total
            </td>
            <td className="border border-[#192741] px-2 py-1.5 text-right">
              {totalYen.toLocaleString()} 円 (yen)
            </td>
          </tr>
        </tbody>
      </table>

      <p className="mt-3 leading-relaxed">
        特定技能雇用契約の申込みの取次ぎ又は在留資格「特定技能」に係る活動の準備に関して、自国等の機関に対し、上記の費用の額及び内訳について十分に理解した上で支払いました。また、上記の費用以外の費用については、徴収されていません。
        <br />
        <span className="text-[9.5px] text-[#192741]/75">
          Saya telah memahami dengan baik nominal biaya dan rinciannya di atas serta telah
          membayarkannya kepada organisasi negara sendiri, dll. Selain itu, saya tidak dipungut
          biaya selain biaya di atas.
        </span>
      </p>

      <div className="mt-5 flex flex-col items-end gap-2">
        <div>{fmtJaDate(p.docDate)} 作成 (Tanggal pembuatan)</div>
        <div>
          特定技能外国人の署名 (Tanda tangan):{" "}
          <strong className="border-b border-[#192741] px-4 pb-0.5">
            {p.workerName || "____________________"}
          </strong>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   参考様式第1-10号: 技能移転に係る申告書
   ============================================================================ */
export function PrintForm110({ p, d }: { p: IsaSharedProfile; d: Form110Data }) {
  return (
    <div className={SHEET_CLS}>
      <div className="text-[10px]">
        <div>参考様式第１－１０号</div>
        <div>Format Referensi 1-10</div>
      </div>
      <div className="mt-1 text-center">
        <div className="text-base font-bold tracking-[0.2em]">技能移転に係る申告書</div>
        <div className="text-xs">Surat Pernyataan Transfer Keterampilan</div>
      </div>

      <div className="mt-3 space-y-1 rounded border border-[#192741]/40 bg-[#FAF8F3] p-2.5">
        <div className="font-bold">○ 申告者 / Pembuat pernyataan</div>
        <div>氏名 (Nama): <strong>{p.workerName || "—"}</strong></div>
        <div>
          性別 (Jenis kelamin): {p.gender === "male" ? "☑ 男性 (Laki-laki)" : "☑ 女性 (Perempuan)"}
          {"  "}／ 生年月日: {fmtJaDate(p.birthDate)}
        </div>
        <div>
          国籍・地域 (Warga negara): {p.nationalityJa} ({p.nationalityId})
        </div>
      </div>

      <div className="mt-3 text-center font-bold">記 / Uraian</div>
      <div className="mt-2 space-y-3 leading-relaxed">
        <p>
          私は、日本国における技能実習制度の趣旨が、開発途上地域等への技能等の移転による国際協力の推進であることを理解しています。
          <br />
          <span className="text-[#192741]/75">
            Saya paham bahwa tujuan program pelatihan magang di Jepang adalah untuk mempromosikan
            kerja sama internasional melalui transfer keterampilan dan sebagainya ke wilayah
            berkembang, dll.
          </span>
        </p>
        <p>
          私は、私の本国である <strong className="underline">{p.nationalityJa}</strong>{" "}
          では修得等が困難である{" "}
          <strong className="underline">{d.skillJa || "（技能内容）"}</strong>{" "}
          に係る技能等について修得等をし、技能実習を修了しました。
          <br />
          <span className="text-[#192741]/75">
            Saya telah menguasai keterampilan terkait{" "}
            <strong>{d.skillId || "________"}</strong> yang sulit diperoleh di negara saya sendiri
            yaitu <strong>{p.nationalityId}</strong> dan telah menyelesaikan pelatihan magang.
          </span>
        </p>
        <p>
          そのため、今後、日本国において修得、習熟又は熟達した{" "}
          <strong className="underline">{d.skillJa || "（技能内容）"}</strong>{" "}
          に係る技能、技術又は知識の本国への移転に努めたいと考えています。
          <br />
          <span className="text-[#192741]/75">
            Oleh sebab itu, di masa mendatang, saya ingin berusaha mentransfer keterampilan,
            teknologi, dan pengetahuan terkait <strong>{d.skillId || "________"}</strong> yang
            telah saya pelajari di Jepang ke negara saya sendiri.
          </span>
        </p>
        <p className="font-semibold">
          上記の記載内容は、事実と相違ありません。
          <br />
          <span className="font-normal text-[#192741]/75">
            Demikian pernyataan yang tertulis di atas saya buat dengan sebenar-benarnya.
          </span>
        </p>
      </div>

      <div className="mt-6 flex flex-col items-end gap-2">
        <div>{fmtJaDate(p.docDate)}</div>
        <div>
          申告者の署名 (Tanda tangan):{" "}
          <strong className="border-b border-[#192741] px-4 pb-0.5">
            {p.workerName || "____________________"}
          </strong>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   参考様式第1-16号: 雇用の経緯に係る説明書
   ============================================================================ */
export function PrintForm116({ p, d }: { p: IsaSharedProfile; d: Form116Data }) {
  return (
    <div className={SHEET_CLS}>
      <div className="text-[10px]">
        <div>参考様式第１－１６号</div>
        <div>Formulir Referensi 1-16</div>
      </div>
      <div className="mt-1 text-center">
        <div className="text-base font-bold tracking-[0.15em]">雇用の経緯に係る説明書</div>
        <div className="text-xs">Formulir Penjelasan Detail Rekrutmen Kerja</div>
      </div>

      <p className="mt-3">
        特定技能外国人 <strong className="underline">{p.workerName || "________"}</strong>{" "}
        との間で特定技能雇用契約を締結するに当たっての雇用の経緯は以下のとおりです。
      </p>

      <div className="mt-3 font-bold">1. 職業紹介事業者（国内）/ Agen Tenaga Kerja (Jepang)</div>
      <table className="mt-1 w-full border-collapse border border-[#192741]">
        <tbody>
          <tr>
            <th className="w-[34%] border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
              あっせんの有無 (Ada/tidak mediasi)
            </th>
            <td className="border border-[#192741] px-2 py-1">
              {d.hasDomesticAgency ? "☑ 有 (Ada)  /  ☐ 無 (Tidak ada)" : "☐ 有 (Ada)  /  ☑ 無 (Tidak ada)"}
            </td>
          </tr>
          {d.hasDomesticAgency && (
            <>
              <tr>
                <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                  事業者名・許可番号
                </th>
                <td className="border border-[#192741] px-2 py-1">
                  {d.domesticAgencyName || "—"} ／ 許可番号: {d.domesticPermitNo || "—"}
                </td>
              </tr>
              <tr>
                <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                  住所・支払費用
                </th>
                <td className="border border-[#192741] px-2 py-1">
                  {d.domesticAddress || "—"} ／ 求職者: {d.domesticWorkerFee || "0円"} · 求人者:{" "}
                  {d.domesticEmployerFee || "—"}
                </td>
              </tr>
            </>
          )}
        </tbody>
      </table>

      <div className="mt-3 font-bold">2. 取次機関（国外）/ Agen Perantara (Luar Jepang)</div>
      <table className="mt-1 w-full border-collapse border border-[#192741]">
        <tbody>
          <tr>
            <th className="w-[34%] border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
              取次ぎの有無 (Ada/tidak perantara)
            </th>
            <td className="border border-[#192741] px-2 py-1">
              {d.hasOverseasAgency ? "☑ 有 (Ada)  /  ☐ 無 (Tidak ada)" : "☐ 有 (Ada)  /  ☑ 無 (Tidak ada)"}
            </td>
          </tr>
          {d.hasOverseasAgency && (
            <>
              <tr>
                <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                  名称・所在国
                </th>
                <td className="border border-[#192741] px-2 py-1">
                  {d.overseasAgencyName || "—"}（{d.overseasCountry || "Indonesia"}）
                </td>
              </tr>
              <tr>
                <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
                  所在地・支払費用
                </th>
                <td className="border border-[#192741] px-2 py-1">
                  {d.overseasAddress || "—"} ／ 求職者: {d.overseasWorkerFee || "—"}
                </td>
              </tr>
            </>
          )}
        </tbody>
      </table>

      <p className="mt-3 font-semibold">
        以上の内容について相違ありません。 (Hal di atas adalah fakta dan benar adanya.)
      </p>
      <div className="mt-4 space-y-1.5 text-right">
        <div>作成年月日 (Tanggal pengisian): {fmtJaDate(p.docDate)}</div>
        <div>
          特定技能所属機関: <strong>{p.companyNameJa} ({p.companyNameRomaji})</strong>
        </div>
        <div>
          作成責任者: <strong>{p.picNameJa} ({p.picTitleJa})</strong> ㊞
        </div>
        <div>
          申請人の署名 (Tanda tangan pemohon):{" "}
          <strong className="border-b border-[#192741] px-3 pb-0.5">{p.workerName || "____"}</strong>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   参考様式第1-17号: 1号特定技能外国人支援計画書
   ============================================================================ */
export function PrintForm117({ p, d }: { p: IsaSharedProfile; d: Form117Data }) {
  const supportItems = [
    ["1. 事前ガイダンス (Panduan Awal)", `実施予定: ${fmtJaDate(d.guidanceDate)} · 3時間 · インドネシア語 (テレビ電話/対面)`],
    ["2. 出入国する際の送迎 (Antar-jemput Bandara)", `到着空港: ${d.arrivalAirportJa} (${d.arrivalAirportId}) · 方法: ${d.pickupMethodJa} (${d.pickupMethodId})`],
    ["3. 住居確保・生活契約支援 (Hunian & Bank/HP/Utilitas)", `居室広さ: ${d.housingAreaOk ? "☑ 1人当たり7.5㎡以上" : "☑ 4.5㎡以上"}（同居人数 ${d.roommatesCount}人）· 口座・携帯・ライフライン補助あり`],
    ["4. 生活オリエンテーション (Orientasi Kehidupan)", `実施予定: ${fmtJaDate(d.orientationDate)} · 8時間 · インドネシア語（口頭＋書面翻訳）`],
    ["5. 日本語学習の機会の提供 (Kesempatan Belajar Bahasa Jepang)", "日本語教室案内・オンライン教材提供（適宜実施）"],
    ["6. 相談・苦情への対応 (Konsultasi & Keluhan)", `対応時間: ${d.consultationHours} · TEL: ${d.consultationPhone} · Email: ${d.consultationEmail} · インドネシア語`],
    ["7. 日本人との交流促進 (Interaksi dengan Warga Jepang)", "地域行事・ボランティア情報提供および参加補助（適宜実施）"],
    ["8. 非自発的離職時の転職支援 (Bantuan Pindah Kerja)", "ハローワーク案内・推薦状作成・有給休暇付与（非自発的離職時に実施）"],
    ["9. 定期的な面談・行政機関への通報 (Wawancara Berkala)", `3か月に1回以上（${d.periodicInterviewMonths}）· 労基署・入管への通報体制あり`],
  ];

  return (
    <div className={SHEET_CLS}>
      <div className="flex justify-between text-[10px]">
        <div>
          <div>参考様式第１－１７号</div>
          <div>Format Referensi 1-17</div>
        </div>
        <div>作成日: {fmtJaDate(p.docDate)}</div>
      </div>
      <div className="mt-1 text-center">
        <div className="text-base font-bold tracking-[0.15em]">
          １号特定技能外国人支援計画書
        </div>
        <div className="text-xs">Rencana Bantuan Pekerja Asing Berketerampilan Khusus 1</div>
      </div>

      {/* Sections I, II, III */}
      <table className="mt-2.5 w-full border-collapse border border-[#192741]">
        <tbody>
          <tr>
            <th className="w-[26%] border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
              I. 支援対象者 (Penerima Bantuan)
            </th>
            <td className="border border-[#192741] px-2 py-1">
              氏名: <strong>{p.workerName}</strong> ／ 性別: {p.gender === "male" ? "男" : "女"} ／
              生年月日: {fmtJaDate(p.birthDate)} ／ 国籍: {p.nationalityJa}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
              II. 特定技能所属機関 (Perusahaan)
            </th>
            <td className="border border-[#192741] px-2 py-1">
              <strong>{p.companyNameJa}</strong> ({p.companyNameRomaji}) ／ {p.companyAddressJa}{" "}
              (TEL: {p.companyPhone}) ／ 代表: {p.representativeJa}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
              III. 登録支援機関 (TSK Terdaftar)
            </th>
            <td className="border border-[#192741] px-2 py-1">
              登録番号: <strong>{p.tskRegNo || "—"}</strong> ／{" "}
              <strong>{p.tskNameJa || "（自社支援）"}</strong> ({p.tskNameRomaji}) ／{" "}
              {p.tskAddressJa} (TEL: {p.tskPhone}) ／ 担当者: {p.picNameJa} ({p.picTitleJa})
            </td>
          </tr>
        </tbody>
      </table>

      {/* Section IV: 9 Support Items */}
      <div className="mt-2.5 font-bold">IV. 支援内容（9項目の義務的支援 / 9 Poin Bantuan Wajib）</div>
      <table className="mt-1 w-full border-collapse border border-[#192741]">
        <thead>
          <tr className="bg-[#FAF8F3]">
            <th className="w-[36%] border border-[#192741] px-2 py-1 text-left">支援項目</th>
            <th className="border border-[#192741] px-2 py-1 text-left">
              実施予定・方法 (Rencana &amp; Metode Pelaksanaan)
            </th>
            <th className="w-[15%] border border-[#192741] px-2 py-1 text-center">担当者 (PIC)</th>
          </tr>
        </thead>
        <tbody>
          {supportItems.map(([title, desc], i) => (
            <tr key={i}>
              <td className="border border-[#192741] px-2 py-1 font-semibold">{title}</td>
              <td className="border border-[#192741] px-2 py-1">{desc}</td>
              <td className="border border-[#192741] px-2 py-1 text-center">
                {p.picNameJa || "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-3 space-y-1.5 border-t border-[#192741] pt-2.5">
        <p>
          上記のとおり支援を実施します。本書面について、<strong>インドネシア語</strong>
          による翻訳文の交付を受け、内容について説明を受け十分に理解しました。
          <br />
          <span className="text-[9.5px] text-[#192741]/75">
            Saya telah menerima dokumen ini dalam terjemahan bahasa Indonesia dan telah menerima
            penjelasan terkait isinya serta memahaminya dengan baik.
          </span>
        </p>
        <div className="flex justify-between pt-2">
          <div>
            特定技能所属機関: <strong>{p.companyNameJa}</strong> ／ 責任者:{" "}
            <strong>{p.picNameJa}</strong> ㊞
          </div>
          <div>
            1号特定技能外国人の署名:{" "}
            <strong className="border-b border-[#192741] px-3 pb-0.5">{p.workerName || "____"}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   参考様式第1-24号: 通算在留期間に係る誓約書
   ============================================================================ */
export function PrintForm124({ p }: { p: IsaSharedProfile }) {
  return (
    <div className={SHEET_CLS}>
      <div className="text-[10px]">
        <div>参考様式第１－２４号</div>
        <div>Formulir Referensi 1-24</div>
      </div>
      <div className="mt-3 text-center">
        <div className="text-lg font-bold tracking-[0.2em]">通算在留期間に係る誓約書</div>
        <div className="mt-1 text-sm font-medium">
          Surat Pernyataan Terkait Total Masa Tinggal
        </div>
      </div>

      <div className="my-6 space-y-4 leading-relaxed">
        <p>
          「特定技能1号」への在留資格変更許可又は「特定技能1号」に係る在留期間更新許可を受けるに当たって、下記の事項について誓約します。
          <br />
          <span className="text-[#192741]/75">
            Untuk mendapatkan izin perubahan status tinggal menjadi &quot;Keterampilan Khusus
            1&quot; atau izin pembaruan masa tinggal yang terkait dengan &quot;Keterampilan Khusus
            1&quot;, dengan ini saya menyatakan sebagai berikut.
          </span>
        </p>
        <div className="text-center font-bold">記 / Pernyataan</div>
        <p className="rounded border border-[#192741]/40 bg-[#FAF8F3] p-4 font-semibold">
          「特定技能1号」での通算在留期間が5年に達した時点で「特定技能1号」の活動を終了し、「特定技能2号」への移行をする場合等を除いて帰国します。
          <br />
          <span className="mt-1.5 block font-normal text-[#192741]/80">
            Apabila total masa tinggal dengan status &quot;Keterampilan Khusus 1&quot; saya telah
            mencapai 5 tahun, maka aktivitas &quot;Keterampilan Khusus 1&quot; saya berakhir dan
            saya akan kembali ke negara asal saya, kecuali jika saya mengubah status tinggal saya
            menjadi &quot;Keterampilan Khusus 2&quot;.
          </span>
        </p>
      </div>

      <div className="mt-8 flex flex-col items-end gap-3">
        <div>{fmtJaDate(p.docDate)}</div>
        <div>
          申請人署名 (Tanda tangan pemohon):{" "}
          <strong className="border-b border-[#192741] px-5 pb-0.5">
            {p.workerName || "____________________"}
          </strong>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   参考様式第5-7号: 報酬支払証明書
   ============================================================================ */
export function PrintForm57({ p, d }: { p: IsaSharedProfile; d: Form57Data }) {
  return (
    <div className={SHEET_CLS}>
      <div className="text-[10px]">
        <div>参考様式第５－７号</div>
        <div>Formulir Referensi 5-7</div>
      </div>
      <div className="mt-1 text-center">
        <div className="text-base font-bold tracking-[0.2em]">報酬支払証明書</div>
        <div className="text-xs">Surat Keterangan Pembayaran Gaji</div>
      </div>

      <p className="mt-3">
        <strong>{d.payMonth || "__"}月分</strong>（{d.periodStart || "____"} から{" "}
        {d.periodEnd || "____"} 分）の報酬について、以下のとおり支払いました。
        <br />
        <span className="text-[9.5px] text-[#192741]/75">
          Gaji bulan {d.payMonth || "__"} ({d.periodStart || "__"} hingga {d.periodEnd || "__"})
          telah dibayarkan sebagai berikut.
        </span>
      </p>

      <div className="mt-3 font-bold">1. 対象労働者 (Pekerja terkait)</div>
      <table className="mt-1 w-full border-collapse border border-[#192741]">
        <tbody>
          <tr>
            <th className="w-[26%] border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
              ① 氏名（ローマ字）
            </th>
            <td className="w-[34%] border border-[#192741] px-2 py-1 font-bold">
              {p.workerName || "—"}
            </td>
            <th className="w-[18%] border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
              ② 性別
            </th>
            <td className="border border-[#192741] px-2 py-1">
              {p.gender === "male" ? "☑ 男 / ☐ 女" : "☐ 男 / ☑ 女"}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
              ③ 生年月日
            </th>
            <td className="border border-[#192741] px-2 py-1">{fmtJaDate(p.birthDate)}</td>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
              ④ 国籍・地域
            </th>
            <td className="border border-[#192741] px-2 py-1">
              {p.nationalityJa} ({p.nationalityId})
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1 text-left">
              ⑤ 在留カード番号
            </th>
            <td colSpan={3} className="border border-[#192741] px-2 py-1 font-mono">
              {p.residenceCardNo || "—"}
            </td>
          </tr>
        </tbody>
      </table>

      <div className="mt-3 font-bold">2. 報酬 (Gaji)</div>
      <table className="mt-1 w-full border-collapse border border-[#192741]">
        <tbody>
          <tr>
            <th className="w-[35%] border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
              ① 報酬総額 (Jumlah total gaji kotor)
            </th>
            <td className="border border-[#192741] px-2 py-1.5 font-bold">
              {d.grossYen ? `${Number(d.grossYen).toLocaleString()} 円 (yen)` : "—"}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
              ② 現金支給額 (Jumlah bersih / tunai)
            </th>
            <td className="border border-[#192741] px-2 py-1.5 font-bold text-[#08665B]">
              {d.netCashYen ? `${Number(d.netCashYen).toLocaleString()} 円 (yen)` : "—"}
            </td>
          </tr>
          <tr>
            <th className="border border-[#192741] bg-[#FAF8F3] px-2 py-1.5 text-left">
              ③ 支給日 (Tanggal pembayaran)
            </th>
            <td className="border border-[#192741] px-2 py-1.5">{fmtJaDate(d.paidDate)}</td>
          </tr>
        </tbody>
      </table>

      <div className="mt-4 space-y-2">
        <div className="text-right">
          <div>上記の記載内容は、事実と相違ありません。</div>
          <div>特定技能所属機関: <strong>{p.companyNameJa}</strong> ／ 作成責任者: {p.picNameJa} ㊞</div>
        </div>
        <div className="border-t border-dashed border-[#192741]/50 pt-2">
          <p className="text-[10px]">
            報酬について、雇用条件書どおりの報酬額であることを確認し十分に理解した上で、上記の内容どおり支給を受けました。
            (Saya memastikan jumlah gaji sesuai syarat kerja dan telah menerimanya.)
          </p>
          <div className="mt-2 flex justify-between">
            <div>{fmtJaDate(p.docDate)}</div>
            <div>
              特定技能外国人の署名:{" "}
              <strong className="border-b border-[#192741] px-3 pb-0.5">
                {p.workerName || "________"}
              </strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   参考様式第5-8号: 生活オリエンテーションの確認書
   ============================================================================ */
export function PrintForm58({ p, d }: { p: IsaSharedProfile; d: Form58Data }) {
  const points = [
    ["1. 私の日本での生活一般に関する事項。", "Hal-hal terkait kehidupan saya di Jepang secara umum."],
    ["2. 法令の規定により履行しなければならない届出その他の手続に関する事項。", "Hal-hal terkait pelaporan dan prosedur ke pemerintah/pemda sesuai UU Imigrasi."],
    ["3. 相談又は苦情の申出に対応することとされている者の連絡先等。", "Kontak organisasi afiliasi/TSK dan lembaga pemerintah untuk konsultasi & pengaduan."],
    ["4. 十分に理解することができる言語により医療を受けることができる医療機関に関する事項。", "Hal-hal terkait lembaga kesehatan yang dapat memberikan perawatan dalam bahasa yang dipahami."],
    ["5. 防災及び防犯に関する事項並びに急病その他の緊急時における対応に必要な事項。", "Pencegahan bencana & kejahatan serta penanganan kondisi darurat/sakit mendadak."],
    ["6. 出入国又は労働に関する法令の規定の違反を知ったときの対応方法その他法的保護に必要な事項。", "Cara penanganan saat mengetahui pelanggaran hukum keimigrasian/ketenagakerjaan & perlindungan hukum."],
  ];

  return (
    <div className={SHEET_CLS}>
      <div className="text-[10px]">
        <div>参考様式第５－８号</div>
        <div>Formulir Referensi 5-8</div>
      </div>
      <div className="mt-1 text-center">
        <div className="text-base font-bold tracking-[0.15em]">
          生活オリエンテーションの確認書
        </div>
        <div className="text-xs">Surat Konfirmasi Orientasi Terkait Kehidupan</div>
      </div>

      <div className="mt-3 space-y-1.5">
        {points.map(([ja, id], i) => (
          <div key={i} className="border-b border-[#192741]/15 pb-1">
            <div className="font-medium">{ja}</div>
            <div className="text-[9.5px] text-[#192741]/70">{id}</div>
          </div>
        ))}
      </div>

      <div className="mt-4 space-y-1.5 rounded border border-[#192741]/50 bg-[#FAF8F3] p-3">
        <div>
          実施日時 (Waktu orientasi):{" "}
          <strong>
            {fmtJaDate(d.sessionDate)} {d.startTime} から {d.endTime} まで
          </strong>
        </div>
        <div>
          特定技能所属機関（又は登録支援機関）:{" "}
          <strong>
            {p.tskNameJa || p.companyNameJa} ({p.tskNameRomaji || p.companyNameRomaji})
          </strong>
        </div>
        <div>
          説明者の氏名 (Nama pemberi penjelasan):{" "}
          <strong>
            {p.picNameJa} ({p.picNameRomaji})
          </strong>{" "}
          ㊞
        </div>
      </div>

      <p className="mt-3">
        から説明を受け、内容を十分に理解しました。
        <br />
        <span className="text-[9.5px] text-[#192741]/75">
          Saya menyatakan bahwa saya telah mendapat penjelasan dari pihak tersebut dan sepenuhnya
          memahami penjelasannya.
        </span>
      </p>

      <div className="mt-5 flex justify-between">
        <div>
          特定技能外国人の署名:{" "}
          <strong className="border-b border-[#192741] px-3 pb-0.5">
            {p.workerName || "________________"}
          </strong>
        </div>
        <div>{fmtJaDate(p.docDate)}</div>
      </div>
    </div>
  );
}
