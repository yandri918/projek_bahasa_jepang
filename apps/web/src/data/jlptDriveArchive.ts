export type ArchiveLevelKey = "n45" | "n3" | "n2" | "n1";

export interface ArchivePdfItem {
  id: string;
  title: string;
  levelLabel: string;
  levelKey: ArchiveLevelKey | "all";
  category: "lembar_jawaban" | "script_choukai" | "soal_bintang";
  sizeLabel: string;
  driveId: string;
}

export interface ArchiveSessionFolder {
  id: string;
  levelKey: ArchiveLevelKey;
  levelLabel: string;
  year: number;
  month: number;
  label: string;
  note?: string;
  driveId: string;
}

export const ROOT_DRIVE_ARCHIVE_URL =
  "https://drive.google.com/drive/folders/1eAYzIH8G0JseWY_PZZjfkdxViQKQPRdE";

export function driveFolderUrl(driveId: string): string {
  return `https://drive.google.com/drive/folders/${driveId}`;
}

export function driveFilePreviewUrl(driveId: string): string {
  return `https://drive.google.com/file/d/${driveId}/view`;
}

export function driveFileDownloadUrl(driveId: string): string {
  return `https://drive.google.com/uc?export=download&id=${driveId}`;
}

/** PDF langsung unduh: Lembar Jawaban Resmi, Kompilasi Script Choukai, & Soal Bintang ★ */
export const ARCHIVE_DIRECT_PDFS: ArchivePdfItem[] = [
  {
    id: "lj-n3",
    title: "Lembar Jawaban Resmi JLPT N3",
    levelLabel: "N3",
    levelKey: "n3",
    category: "lembar_jawaban",
    sizeLabel: "6.9 MB",
    driveId: "1uZKOh5qpJmVR-m13gyQPf4rXCpuBPWsI",
  },
  {
    id: "lj-n2",
    title: "Lembar Jawaban Resmi JLPT N2",
    levelLabel: "N2",
    levelKey: "n2",
    category: "lembar_jawaban",
    sizeLabel: "5.0 MB",
    driveId: "10gQcU9F5RzU6kgn01LV7g5y-tYsmzwWn",
  },
  {
    id: "lj-n1",
    title: "Lembar Jawaban Resmi JLPT N1",
    levelLabel: "N1",
    levelKey: "n1",
    category: "lembar_jawaban",
    sizeLabel: "4.9 MB",
    driveId: "1ZoS8L1xYLdZsep40pG5ByNhNDfTPttEo",
  },
  {
    id: "star-n3",
    title: "Kompilasi Soal Susun Bintang ★ N3 (Semua Tahun)",
    levelLabel: "N3",
    levelKey: "n3",
    category: "soal_bintang",
    sizeLabel: "1.4 MB",
    driveId: "1-5UwzOAGkH61D4KijjBO8vIeu6Aamp6_",
  },
  {
    id: "star-n2",
    title: "Kompilasi Soal Susun Bintang ★ N2 (Semua Tahun)",
    levelLabel: "N2",
    levelKey: "n2",
    category: "soal_bintang",
    sizeLabel: "4.0 MB",
    driveId: "1SnJCTsB_qDt-4yeu0_kydc-BDyYH4i60",
  },
  {
    id: "star-n1",
    title: "Kompilasi Soal Susun Bintang ★ N1 (Semua Tahun)",
    levelLabel: "N1",
    levelKey: "n1",
    category: "soal_bintang",
    sizeLabel: "3.5 MB",
    driveId: "1a-eTuE49QO4dKfijul8OixFnVDNw03pI",
  },
  {
    id: "script-n2",
    title: "Kompilasi Script Menyimak N2 (2010–2022)",
    levelLabel: "N2",
    levelKey: "n2",
    category: "script_choukai",
    sizeLabel: "3.7 MB",
    driveId: "1RRI4rJfEtkRN1YrME05hdc-ckBKtPtMd",
  },
  {
    id: "script-n1",
    title: "Kompilasi Script Menyimak N1 (2010–2022)",
    levelLabel: "N1",
    levelKey: "n1",
    category: "script_choukai",
    sizeLabel: "63.0 MB",
    driveId: "18EgWw7Lu_RGucxjn7tfakRqAOUkmPwa3",
  },
];

/** Folder Paket Soal per Sesi & Level (diurutkan terbaru ke lama) */
export const ARCHIVE_SESSION_FOLDERS: ArchiveSessionFolder[] = [
  // ===================== N4 & N5 =====================
  { id: "n45-2023-07", levelKey: "n45", levelLabel: "N4–N5", year: 2023, month: 7, label: "Juli 2023", note: "Soal & Kunci N4", driveId: "1EleL7Fiq5kqN93Xe_yBx-A6fQOc42CCN" },
  { id: "n45-2022-12", levelKey: "n45", levelLabel: "N4–N5", year: 2022, month: 12, label: "Desember 2022", note: "Kunci Detail N4/N5 + Audio MP3", driveId: "1jl2TnvNx5LODyDU0QzQuWVdQ1Yb2tgar" },
  { id: "n45-2021-12", levelKey: "n45", levelLabel: "N4–N5", year: 2021, month: 12, label: "Desember 2021", note: "Folder N4 & N5", driveId: "14f8wZ_O6kBs4ICh50YFwX__PCYmICaHJ" },
  { id: "n45-2021-07", levelKey: "n45", levelLabel: "N4–N5", year: 2021, month: 7, label: "Juli 2021", note: "PDF N4 + Audio MP3", driveId: "1P5Jv5qW_VmZrE4Hmnc1-IjdAEwGAYMWu" },
  { id: "n45-2018", levelKey: "n45", levelLabel: "N4–N5", year: 2018, month: 12, label: "Tahun 2018", note: "PDF N4 & N5 + Audio M4A", driveId: "1yVmYJ7MO8qbayMJ-V0orjJzMEsVqKDP5" },
  { id: "n45-2017-07", levelKey: "n45", levelLabel: "N4–N5", year: 2017, month: 7, label: "Juli 2017", driveId: "1OKIQcneyw9_CUBxFJ-9uomJ4K2jnKerN" },
  { id: "n45-2014-07", levelKey: "n45", levelLabel: "N4–N5", year: 2014, month: 7, label: "Juli 2014", driveId: "1LVxrE2VPUEoGKN15vv2mxfhpYXQNhaWA" },
  { id: "n45-2013-12", levelKey: "n45", levelLabel: "N4–N5", year: 2013, month: 12, label: "Desember 2013", driveId: "14iKTcy1PAKAVO_tK-6h84PesOvZuFxF1" },
  { id: "n45-2013-07", levelKey: "n45", levelLabel: "N4–N5", year: 2013, month: 7, label: "Juli 2013", driveId: "1BjVr9KE10mB7TJoNVn5JCldL4uHx8Xi2" },
  { id: "n45-2012-12", levelKey: "n45", levelLabel: "N4–N5", year: 2012, month: 12, label: "Desember 2012", driveId: "182pwauvwtoxYRdJkBzkvAUL6hra37G7B" },
  { id: "n45-2010-11", levelKey: "n45", levelLabel: "N4–N5", year: 2011, month: 12, label: "2010–2011", driveId: "1S-wbidnhvP0nwFapNzWjtguqienvJcpT" },

  // ===================== N3 =====================
  { id: "n3-2023-07", levelKey: "n3", levelLabel: "N3", year: 2023, month: 7, label: "Juli 2023", note: "Soal, Jawaban & Script", driveId: "1pE6sQO1a_UWEg0o01pXtRB6sG7BdJ1Ux" },
  { id: "n3-2022-12", levelKey: "n3", levelLabel: "N3", year: 2022, month: 12, label: "Desember 2022", driveId: "1TSA1aeTWxHjuPFQILqbdYjAkgJUOCNl7" },
  { id: "n3-2022-07", levelKey: "n3", levelLabel: "N3", year: 2022, month: 7, label: "Juli 2022", driveId: "1_mDiL8C0UEWuH83uVrymtO0W5dpewiqW" },
  { id: "n3-2021-12", levelKey: "n3", levelLabel: "N3", year: 2021, month: 12, label: "Desember 2021", driveId: "1lB0QZ2XowYQIoHDMUltoPPqtgUAtV2_A" },
  { id: "n3-2021-07", levelKey: "n3", levelLabel: "N3", year: 2021, month: 7, label: "Juli 2021", driveId: "1DRUDXuGa3KuM42_z2aawOtsCWy43SeCZ" },
  { id: "n3-2020-12", levelKey: "n3", levelLabel: "N3", year: 2020, month: 12, label: "Desember 2020", driveId: "19AtnvHgMuBCMFx66hb3oIZa6PaaASKuF" },
  { id: "n3-2019-12", levelKey: "n3", levelLabel: "N3", year: 2019, month: 12, label: "Desember 2019", driveId: "172E1FxYngAXcVBCw9B-XJC_a6PlanSCi" },
  { id: "n3-2019-07", levelKey: "n3", levelLabel: "N3", year: 2019, month: 7, label: "Juli 2019", driveId: "1r6RLlqQ91pIjJLGor6uR41IcxbaxRYHC" },
  { id: "n3-2018-12", levelKey: "n3", levelLabel: "N3", year: 2018, month: 12, label: "Desember 2018", driveId: "1ggyQ4jWfW9IEv2hbxcat1p88IhA3ru1R" },
  { id: "n3-2017-12", levelKey: "n3", levelLabel: "N3", year: 2017, month: 12, label: "Desember 2017", driveId: "1X9LsyYufMdZy4JDjYWjaQGhw5D0poKwo" },
  { id: "n3-2017-07", levelKey: "n3", levelLabel: "N3", year: 2017, month: 7, label: "Juli 2017", driveId: "1coJc5O4qxsnDLNQVoozqifF7zlEZcVYE" },
  { id: "n3-2016-12", levelKey: "n3", levelLabel: "N3", year: 2016, month: 12, label: "Desember 2016", driveId: "1GRmq2Reru-CAkq-cnVL_LYPfO6c3uAG7" },
  { id: "n3-2016-07", levelKey: "n3", levelLabel: "N3", year: 2016, month: 7, label: "Juli 2016", driveId: "1VtGQ2ivPaP_CgDoGcV0_EnmFaXjihc3s" },
  { id: "n3-2015-12", levelKey: "n3", levelLabel: "N3", year: 2015, month: 12, label: "Desember 2015", driveId: "18PA9qzoFvuwwlOyz7cGRVhcWwDMQCBwS" },
  { id: "n3-2015-07", levelKey: "n3", levelLabel: "N3", year: 2015, month: 7, label: "Juli 2015", driveId: "1J09-VJESH4wiOjA0mx2Fq3oQ7IL4LsFD" },
  { id: "n3-2014-12", levelKey: "n3", levelLabel: "N3", year: 2014, month: 12, label: "Desember 2014", driveId: "1PHjdw6M0QAjQ5jO0zf4Xsl6L-j6LxMxY" },
  { id: "n3-2014-07", levelKey: "n3", levelLabel: "N3", year: 2014, month: 7, label: "Juli 2014", driveId: "1wLOotuexe6ATnO9dyjiarpNXHFjiNUMF" },
  { id: "n3-2013-12", levelKey: "n3", levelLabel: "N3", year: 2013, month: 12, label: "Desember 2013", driveId: "1aiXa6ZuAlzG2D-6SWdQKwTfS5_3QID5M" },
  { id: "n3-2013-07", levelKey: "n3", levelLabel: "N3", year: 2013, month: 7, label: "Juli 2013", driveId: "1xPEfVAPCQFH9Kbac7cgXf9X0KHI8I8K_" },
  { id: "n3-2012-12", levelKey: "n3", levelLabel: "N3", year: 2012, month: 12, label: "Desember 2012", driveId: "1teFb_NZuaqIUkfES8RlsP83Rmf7HUSFz" },
  { id: "n3-2012-07", levelKey: "n3", levelLabel: "N3", year: 2012, month: 7, label: "Juli 2012", driveId: "1tIoj4UUG_rKJa4u-xvR1q17vzgzW88DE" },
  { id: "n3-2011-12", levelKey: "n3", levelLabel: "N3", year: 2011, month: 12, label: "Desember 2011", driveId: "1dzctpDo7OZq-uwHouQM0n9kmFiMmySV3" },
  { id: "n3-2011-07", levelKey: "n3", levelLabel: "N3", year: 2011, month: 7, label: "Juli 2011", driveId: "1FtbUPxrzDg6XapEfQGNrb6Gm9_1qwdo6" },
  { id: "n3-2010-07", levelKey: "n3", levelLabel: "N3", year: 2010, month: 7, label: "Juli 2010", driveId: "1bWhVw1CuTL2rEs4D05czP882PAUGvSdP" },

  // ===================== N2 =====================
  { id: "n2-2023-07", levelKey: "n2", levelLabel: "N2", year: 2023, month: 7, label: "Juli 2023", note: "Soal, Jawaban & Script", driveId: "185_cxuuEMYM_J3c_EeZSgF5GAZNt9YNy" },
  { id: "n2-2022-12", levelKey: "n2", levelLabel: "N2", year: 2022, month: 12, label: "Desember 2022", driveId: "1PRulapfiUlMuThvc-pr_5YS9y1qt3i18" },
  { id: "n2-2022-07", levelKey: "n2", levelLabel: "N2", year: 2022, month: 7, label: "Juli 2022", driveId: "133q8sJzPvr21JBG1ZnoNL14a4YbshRKq" },
  { id: "n2-2021-12", levelKey: "n2", levelLabel: "N2", year: 2021, month: 12, label: "Desember 2021", driveId: "1f1K-RVaRlaXW3W_4yF5B7dyTrfyPeFEj" },
  { id: "n2-2021-07", levelKey: "n2", levelLabel: "N2", year: 2021, month: 7, label: "Juli 2021", driveId: "1Gjf8xBnJjzzVG4_-bsH8mxyCIyESP1Zp" },
  { id: "n2-2020-12", levelKey: "n2", levelLabel: "N2", year: 2020, month: 12, label: "Desember 2020", driveId: "18eUiEsUMSvNFrVAu7s9vfkki144wVqXc" },
  { id: "n2-2019-12", levelKey: "n2", levelLabel: "N2", year: 2019, month: 12, label: "Desember 2019", driveId: "1nA2rtSQYccfDctosmEoYLcOgDtt5MqPy" },
  { id: "n2-2019-07", levelKey: "n2", levelLabel: "N2", year: 2019, month: 7, label: "Juli 2019", driveId: "1NNuY9ayHspDHJt500I6NBdeYdq73Omzj" },
  { id: "n2-2018-12", levelKey: "n2", levelLabel: "N2", year: 2018, month: 12, label: "Desember 2018", driveId: "1SFHx2ywoyAleJinpK5CZeRZsqAYmcoHE" },
  { id: "n2-2018-07", levelKey: "n2", levelLabel: "N2", year: 2018, month: 7, label: "Juli 2018", driveId: "1pL60h3ESqIC2q6Cir_Rxg4C3ZUYUo-mV" },
  { id: "n2-2017-12", levelKey: "n2", levelLabel: "N2", year: 2017, month: 12, label: "Desember 2017", driveId: "17fxwoylmUpkqwqi3ZRERSLxhAguTP25J" },
  { id: "n2-2017-07", levelKey: "n2", levelLabel: "N2", year: 2017, month: 7, label: "Juli 2017", driveId: "1Auzw3cMpLyF42iRDuRjjY3Be7Ey1pMvM" },
  { id: "n2-2016-12", levelKey: "n2", levelLabel: "N2", year: 2016, month: 12, label: "Desember 2016", driveId: "1uuHC3QzMhpDPi26a4IRUbTAP26xwL5Q0" },
  { id: "n2-2015-12", levelKey: "n2", levelLabel: "N2", year: 2015, month: 12, label: "Desember 2015", driveId: "1oW3lelNDbZdPAQNuORv_t-i7tOyXJbiv" },
  { id: "n2-2015-07", levelKey: "n2", levelLabel: "N2", year: 2015, month: 7, label: "Juli 2015", driveId: "1K6ZJkB8sQp7sO3fHMG67_Luj9tPxq67D" },
  { id: "n2-2014-07", levelKey: "n2", levelLabel: "N2", year: 2014, month: 7, label: "Juli 2014", driveId: "1Ygq94snpQuI5drRSSM-z4tyi1ur4WHSH" },
  { id: "n2-2013-07", levelKey: "n2", levelLabel: "N2", year: 2013, month: 7, label: "Juli 2013", driveId: "1FVUVDgGMAemWm8Bx4MyO66PurW2lA4vc" },
  { id: "n2-2011-12", levelKey: "n2", levelLabel: "N2", year: 2011, month: 12, label: "Desember 2011", driveId: "1R4FciDwdagh7I3obvsKO6bN5-c0cVyFK" },
  { id: "n2-2011-07", levelKey: "n2", levelLabel: "N2", year: 2011, month: 7, label: "Juli 2011", driveId: "1rnHSlHnMUazpdCnD6lvuc-Hk89xu2c_E" },
  { id: "n2-2010-07", levelKey: "n2", levelLabel: "N2", year: 2010, month: 7, label: "Juli 2010", driveId: "1oq3BatbEImeB3BO8zO2zTi7u4lmRo8Wa" },

  // ===================== N1 =====================
  { id: "n1-2023-07", levelKey: "n1", levelLabel: "N1", year: 2023, month: 7, label: "Juli 2023", note: "Soal, Jawaban & Script", driveId: "1KnfRwUEw5XpW3pFiyDjy3cY2rzaS7uBy" },
  { id: "n1-2022-12", levelKey: "n1", levelLabel: "N1", year: 2022, month: 12, label: "Desember 2022", driveId: "1RPz3C-xkiqdfjw3_avnwtf2qz60prbtH" },
  { id: "n1-2022-07", levelKey: "n1", levelLabel: "N1", year: 2022, month: 7, label: "Juli 2022", driveId: "1BKpETjZVrPQdDPIt2vH6YCuDeyxq2GDC" },
  { id: "n1-2021-12", levelKey: "n1", levelLabel: "N1", year: 2021, month: 12, label: "Desember 2021", driveId: "1CzjCr3_xQQjC0DK7gQSIJxjCivBTinDk" },
  { id: "n1-2021-07", levelKey: "n1", levelLabel: "N1", year: 2021, month: 7, label: "Juli 2021", driveId: "1Y-pTiJDvT3AJws-_bevo5S3tgki0rM4K" },
  { id: "n1-2020-12", levelKey: "n1", levelLabel: "N1", year: 2020, month: 12, label: "Desember 2020", driveId: "1LFKPkREntxwtQmkjYfb_wfBef5B9uOhl" },
  { id: "n1-2019-12", levelKey: "n1", levelLabel: "N1", year: 2019, month: 12, label: "Desember 2019", driveId: "1nz5mcnnXVZ-AroQy-bMJTi2cfn2rmvyi" },
  { id: "n1-2018-12", levelKey: "n1", levelLabel: "N1", year: 2018, month: 12, label: "Desember 2018", driveId: "1X49IZAYzusBg0YRIsBRCJ9DPBlH0pxjh" },
  { id: "n1-2018-07", levelKey: "n1", levelLabel: "N1", year: 2018, month: 7, label: "Juli 2018", driveId: "1y27kj5-TqcE_11TkD34wKAY4uj1B1GAo" },
  { id: "n1-2016-12", levelKey: "n1", levelLabel: "N1", year: 2016, month: 12, label: "Desember 2016", driveId: "1Y23qzPGypQrAI6mM6kfgV7B7VSjqd5Z-" },
  { id: "n1-2016-07", levelKey: "n1", levelLabel: "N1", year: 2016, month: 7, label: "Juli 2016", driveId: "1gTxG9k4lBBHMk_K_lTFOljCWBHyj_AvK" },
  { id: "n1-2015-07", levelKey: "n1", levelLabel: "N1", year: 2015, month: 7, label: "Juli 2015", driveId: "1CbsYserCLCCQ5g3WxKu2dcd3aqw06OaF" },
  { id: "n1-2013-12", levelKey: "n1", levelLabel: "N1", year: 2013, month: 12, label: "Desember 2013", driveId: "1CAS6LIbHursDUhgTZDYn6MwQOcqZTZPH" },
  { id: "n1-2013-07", levelKey: "n1", levelLabel: "N1", year: 2013, month: 7, label: "Juli 2013", driveId: "1a9FTsGKmHgnbai8iJcy3s6GxvgrjyCTQ" },
  { id: "n1-2012-07", levelKey: "n1", levelLabel: "N1", year: 2012, month: 7, label: "Juli 2012", driveId: "1A2Hg7hvGCO6Qxj8gUrtJZ0jFm7mUjzWd" },
];
