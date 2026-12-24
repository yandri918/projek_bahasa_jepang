import { IRODORI_A2_LESSONS, type IrodoriLesson } from "@/data/irodoriA2Data";
import type { JftSectionId } from "@/data/jftBasicData";
import type { diagnosticResults } from "./jftDiagnostic";

// Suggested follow-up activities, not official item-to-lesson equivalences.
const links: Record<string, [string, string]> = {
  "jft-plus-moji_goi-2": ["a2-2-l01", "Ceritakan kapan kamu pindah dengan 引っ越し（ひっこし）dan 〜たばかりです."],
  "jft-plus-moji_goi-5": ["a2-1-l11", "Sebutkan barang bawaanmu dengan 荷物（にもつ）dan 持っていきます."],
  "jft-plus-moji_goi-6": ["a2-1-l06", "Beri petunjuk belok di lampu lalu lintas dengan 信号（しんごう）."],
  "jft-plus-moji_goi-11": ["a2-1-l06", "Tunjukkan titik temu di 出口（でぐち）dan bedakan dengan 入口."],
  "jft-plus-moji_goi-12": ["a2-1-l11", "Sebutkan 牛肉（ぎゅうにく）dalam daftar bahan yang akan dibawa."],
  "jft-plus-moji_goi-17": ["a2-2-l05", "Tanyakan cara menuju 空港（くうこう）saat merencanakan perjalanan."],
  "jft-plus-moji_goi-19": ["a2-1-l06", "Jelaskan rute dengan 橋を渡る. Bedakan 橋 dari 箸 dan 端."],
  "jft-plus-moji_goi-22": ["a2-1-l09", "Latih pertanyaan tentang bacaan 紙 dan bedakan dari 髪 serta 神."],
  "jft-plus-moji_goi-27": ["a2-1-l05", "Deskripsikan fasilitas kota dengan membedakan 図書館, 美術館 dan 体育館."],
  "jft-plus-moji_goi-30": ["a2-1-l07", "Buat janji dengan 予定（よてい）dan bedakan dari 予約."],
  "jft-plus-kaiwa-3": ["a2-1-l09", "Latih permintaan sopan dengan 貸していただけませんか."],
  "jft-plus-kaiwa-5": ["a2-1-l14", "Gunakan bentuk て＋もいいですか untuk meminta izin."],
  "jft-plus-kaiwa-16": ["a2-1-l11", "Tanggapi ajakan dengan 一緒に行きましょう."],
  "jft-plus-kaiwa-36": ["a2-1-l11", "Pasangkan tawaran 〜ましょうか dengan jawaban お願いします."],
  "jft-plus-kaiwa-45": ["a2-2-l05", "Perkenalkan diri saat check-in dengan 予約した〜です."],
  "jft-plus-kaiwa-48": ["a2-1-l09", "Gunakan bentuk て untuk meminta diajak lagi dengan 誘ってください."],
  "jft-plus-kaiwa-61": ["a2-2-l10", "Bedakan kewajiban 〜なければなりません dan izin 〜なくてもいい."],
  "jft-plus-kaiwa-64": ["a2-1-l16", "Berikan saran istirahat dengan 早く寝たほうがいいです."],
  "jft-plus-kaiwa-101": ["a2-2-l18", "Sampaikan tujuan belajar dengan kata kerja bentuk kamus sebelum ために."],
  "jft-plus-kaiwa-115": ["a2-2-l10", "Tanyakan tenggat pengumpulan dengan いつまでに〜ばいいですか."],
  "jft-daily-ch-2": ["a2-2-l03", "Dengarkan perubahan pesanan setelah やっぱり dan catat pilihan terakhir."],
  "jft-daily-ch-13": ["a2-1-l04", "Kenali perkiraan hujan lalu tentukan rencana pengganti yang disepakati."],
  "jft-daily-ch-5": ["a2-1-l07", "Catat jam tiba dan jam dijemput secara terpisah. Dengarkan kata 半."],
  "jft-daily-ch-10": ["a2-1-l13", "Bandingkan waktu selesai dua pekerjaan dan cari kapan keduanya siap."],
  "jft-daily-ch-6": ["a2-1-l13", "Urutkan instruksi kerja dengan mendengarkan まず dan それが終わったら."],
  "jft-daily-ch-12": ["a2-2-l13", "Urutkan langkah di loket dari mengambil nomor hingga dipanggil."],
  "jft-daily-ch-9": ["a2-1-l06", "Bedakan 次 dan 次の次 saat menyimak petunjuk halte."],
  "jft-daily-ch-15": ["a2-1-l11", "Bedakan tempat mengambil makanan dan tempat makan dari kata kerjanya."],
  "jft-daily-ch-14": ["a2-2-l11", "Catat harga beserta jumlah barang saat mendengar promosi toko."],
  "jft-daily-ch-16": ["a2-1-l13", "Hitung peserta yang hadir langsung saat mendengar だけ dalam instruksi kerja."],
  "jft-daily-dk-1": ["a2-2-l13", "Cari pengecualian jadwal fasilitas saat hari libur nasional."],
  "jft-daily-dk-8": ["a2-2-l06", "Bedakan kegiatan yang diinginkan, yang tidak bisa dilakukan, dan yang benar-benar dilakukan."],
  "jft-daily-dk-2": ["a2-1-l11", "Pisahkan 持ち物 dari perlengkapan yang disediakan panitia."],
  "jft-daily-dk-10": ["a2-2-l07", "Baca syarat 雨が降ったら lalu tentukan lokasi dan perlengkapan yang sesuai."],
  "jft-daily-dk-3": ["a2-1-l13", "Temukan benda yang dirujuk それ dalam pesan kerja sebelum menentukan tugas."],
  "jft-daily-dk-12": ["a2-1-l10", "Cari tugas kelas yang harus dikirim dan batas waktunya dalam surel."],
  "jft-daily-dk-4": ["a2-2-l13", "Periksa pengecualian biaya masuk berdasarkan usia dan hari kunjungan."],
  "jft-daily-dk-9": ["a2-2-l05", "Pilih keberangkatan pertama setelah waktu tiba di halte."],
  "jft-daily-dk-5": ["a2-1-l07", "Bedakan batas waktu menelepon dengan waktu pengantaran dari kata までに."],
  "jft-daily-dk-11": ["a2-2-l11", "Periksa batas belanja 以上 dan syarat menunjukkan kartu anggota."],
};

type Picked = {
  lesson: IrodoriLesson;
  activities: { section: JftSectionId; task: string; questionId: string }[];
  priority: boolean;
  completed: boolean;
};

export function recommendIrodori(results: ReturnType<typeof diagnosticResults>, done: string[]) {
  const grouped = new Map<string, Picked>();
  for (const section of results) {
    for (const item of section.mistakes) {
      const link = links[item.id];
      if (!link) continue;
      const [id, task] = link;
      const lesson = IRODORI_A2_LESSONS.find(l => l.id === id);
      if (!lesson) continue;
      const entry: Picked = grouped.get(id) ?? {
        lesson, activities: [], priority: false, completed: done.includes(id),
      };
      entry.priority ||= section.priority;
      entry.activities.push({ section: section.id, task, questionId: item.id });
      grouped.set(id, entry);
    }
  }
  return [...grouped.values()].sort((a,b) =>
    Number(b.priority) - Number(a.priority) ||
    b.activities.length - a.activities.length ||
    Number(a.completed) - Number(b.completed)
  );
}
