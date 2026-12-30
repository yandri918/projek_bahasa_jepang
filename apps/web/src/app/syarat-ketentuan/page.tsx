import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Syarat & Ketentuan serta Kebijakan Pengembalian Dana · AI Sensei",
  description:
    "Syarat penggunaan layanan, aktivasi langganan digital Midtrans, dan kebijakan pengembalian dana platform belajar bahasa Jepang AI Sensei.",
  path: "/syarat-ketentuan",
});

export default function SyaratKetentuanPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] px-4 py-10 text-[#141413] sm:px-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs sm:p-10">
        <Link href="/harga" className="text-xs font-bold text-[#08665B] hover:underline">
          ← Kembali ke Halaman Harga
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-[#141413]">
          Syarat &amp; Ketentuan Layanan AI Sensei
        </h1>
        <p className="mt-1 text-xs text-[#192741]/60">Terakhir diperbarui: Desember 2026</p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#192741]/85">
          <section>
            <h2 className="font-bold text-[#141413]">1. Layanan Digital</h2>
            <p className="mt-1">
              AI Sensei adalah platform pembelajaran bahasa Jepang berbasis web (JLPT N5–N1,
              JFT-Basic A2, SSW / Tokutei Ginou, IM Japan, dan modul kelas LPK). Seluruh materi,
              simulasi ujian berbasis komputer, dan alat belajar disediakan secara digital langsung melalui akun
              pengguna.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-[#141413]">2. Pembayaran &amp; Aktivasi Otomatis</h2>
            <p className="mt-1">
              Pembayaran paket berbayar diproses secara aman melalui gerbang pembayaran resmi{" "}
              <strong>Midtrans</strong> (QRIS, Virtual Account, e-Wallet). Setelah pembayaran
              berstatus lunas (<em>settlement</em>), masa aktif langganan ditambahkan otomatis ke
              akun sesuai durasi paket yang dipilih (30, 90, atau 120 hari).
            </p>
          </section>

          <section>
            <h2 className="font-bold text-[#141413]">3. Kebijakan Pengembalian Dana (Refund)</h2>
            <p className="mt-1">
              Karena produk bersifat akses digital instan, pembayaran yang sudah berhasil dan
              mengaktifkan akses paket umumnya tidak dapat dikembalikan. Namun, apabila terjadi{" "}
              <strong>pembayaran ganda (double charge)</strong> atau gangguan teknis yang membuat
              paket tidak aktif dalam 1×24 jam, pengguna berhak mengajukan pengembalian dana penuh
              atau perbaikan akses dengan menyertakan nomor pesanan (<code>Order ID</code>).
            </p>
          </section>

          <section>
            <h2 className="font-bold text-[#141413]">4. Penggunaan Akun</h2>
            <p className="mt-1">
              Akun individu hanya diperuntukkan bagi 1 pengguna. Khusus instansi pendidikan atau
              LPK dengan banyak siswa, silakan menggunakan <strong>Paket LPK / Sekolah</strong>.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-[#141413]">5. Sifat Simulasi Ujian</h2>
            <p className="mt-1">
              Skor simulasi ujian berbasis komputer JFT-Basic, Tryout JLPT, dan latihan SSW di AI Sensei merupakan alat
              ukur latihan mandiri dan bukan sertifikat kelulusan resmi dari Japan Foundation, JEES,
              maupun otoritas ujian Jepang.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
