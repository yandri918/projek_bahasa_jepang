import Link from "next/link";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Kebijakan Privasi · AI Sensei",
  description:
    "Penjelasan mengenai pengumpulan, penyimpanan, dan perlindungan data pengguna serta transaksi pembayaran di platform AI Sensei.",
  path: "/kebijakan-privasi",
});

export default function KebijakanPrivasiPage() {
  return (
    <div className="min-h-screen bg-[#FAF9F5] px-4 py-10 text-[#141413] sm:px-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-[#E6DFD8] bg-white p-6 shadow-xs sm:p-10">
        <Link href="/harga" className="text-xs font-bold text-[#08665B] hover:underline">
          ← Kembali ke Halaman Harga
        </Link>
        <h1 className="mt-4 text-2xl font-bold text-[#141413]">Kebijakan Privasi AI Sensei</h1>
        <p className="mt-1 text-xs text-[#192741]/60">Terakhir diperbarui: Desember 2026</p>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#192741]/85">
          <section>
            <h2 className="font-bold text-[#141413]">1. Data yang Kami Kumpulkan</h2>
            <p className="mt-1">
              Kami mengumpulkan informasi akun dasar melalui layanan autentikasi{" "}
              <strong>Clerk</strong> (nama, alamat email, ID pengguna), progres belajar (skor
              tryout, bab yang diselesaikan, catatan belajar), serta riwayat status pesanan
              langganan.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-[#141413]">2. Keamanan Data Pembayaran</h2>
            <p className="mt-1">
              Seluruh proses pembayaran ditangani langsung oleh <strong>Midtrans</strong> yang
              tersertifikasi PCI-DSS. AI Sensei <strong>tidak pernah menyimpan</strong> nomor kartu
              kredit, PIN, maupun kredensial perbankan pengguna. Kami hanya menyimpan nomor pesanan
              (<code>order_id</code>), nominal, metode pembayaran, dan status lunas untuk
              mengaktifkan paket.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-[#141413]">3. Penggunaan Data</h2>
            <p className="mt-1">
              Data digunakan semata-mata untuk menyinkronkan progres belajar lintas perangkat,
              mengaktifkan langganan, menyediakan rapor/sertifikat LPK (jika tergabung dalam
              organisasi LPK), dan menjaga keamanan layanan. Kami tidak menjual data pribadi
              pengguna kepada pihak ketiga.
            </p>
          </section>

          <section>
            <h2 className="font-bold text-[#141413]">4. Penghapusan &amp; Kendali Pengguna</h2>
            <p className="mt-1">
              Pengguna dapat mengekspor cadangan progres belajar atau menghapus akun kapan saja
              melalui menu Akun.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
