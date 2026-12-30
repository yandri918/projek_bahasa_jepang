import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-10">
      <div className="mb-6 max-w-md text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#08665B] text-xl font-bold text-white shadow-sm">
          先
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight text-[#141413]">
          Masuk ke AI Sensei
        </h1>
        <p className="mt-1.5 text-xs leading-relaxed text-[#192741]/70">
          Daftar atau masuk terlebih dahulu untuk mengakses kurikulum JLPT N5–N1, Simulasi Ujian
          JFT-Basic, Kyoukasho IM Japan, Latihan Menulis Kanji, dan AI Sensei.
        </p>
      </div>
      <Suspense>
        <SignIn />
      </Suspense>
    </div>
  );
}
