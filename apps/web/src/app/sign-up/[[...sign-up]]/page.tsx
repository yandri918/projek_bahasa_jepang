import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="mb-6 max-w-md text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#08665B] text-xl font-bold text-white shadow-sm">
          先
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#141413]">
          Daftar Akun AI Sensei
        </h1>
        <p className="mt-1.5 text-xs leading-relaxed text-[#192741]/70">
          Buat akun gratis untuk membuka seluruh materi belajar bahasa Jepang (JLPT N5–N1,
          JFT-Basic A2, IM Japan, &amp; Simulasi Ujian).
        </p>
      </div>
      <Suspense>
        <SignUp />
      </Suspense>
    </div>
  );
}
