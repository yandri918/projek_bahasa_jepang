"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  BookMarked,
  BookOpen,
  Briefcase,
  CalendarCheck,
  Compass,
  FileCheck2,
  FileSpreadsheet,
  Layers,
  MessageCircle,
  PenTool,
  ShieldCheck,
  Sprout,
  UserCircle2,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Hari Ini", icon: CalendarCheck },
  { href: "/belajar", label: "Belajar", icon: BookOpen },
  { href: "/kotoba", label: "Kotoba", icon: Layers },
  { href: "/bunpou", label: "Bunpou", icon: BookMarked },
  { href: "/kanji", label: "Kanji", icon: PenTool },
  { href: "/jft-basic", label: "JFT-Basic", icon: Compass },
  { href: "/asat-pertanian", label: "ASAT Tani/Ternak", icon: Sprout },
  { href: "/karier", label: "Karier", icon: Briefcase },
  { href: "/kk-jepang", label: "Dokumen JP", icon: FileSpreadsheet },
  { href: "/simulasi", label: "Simulasi", icon: FileCheck2 },
  { href: "/sensei", label: "Sensei", icon: MessageCircle },
  { href: "/progres", label: "Progres", icon: BarChart3 },
  { href: "/akun", label: "Profil", icon: UserCircle2 },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#192741]">
      {/* Desktop Left Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col border-r border-[#192741]/10 bg-white/90 px-4 py-6 backdrop-blur md:flex print:hidden">
        <div className="mb-8 px-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#08665B] text-lg font-bold text-white">
              先
            </div>
            <div>
              <div className="text-base font-bold tracking-tight text-[#192741]">AI Sensei</div>
              <div className="text-[11px] font-medium text-[#192741]/60">JLPT N5–N1 · Individu</div>
            </div>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-1.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  active
                    ? "bg-[#08665B] text-white shadow-xs"
                    : "text-[#192741]/75 hover:bg-[#FAF8F3] hover:text-[#192741]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2">
          <Link
            href="/admin"
            className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              pathname === "/admin"
                ? "border-[#08665B] bg-[#08665B] text-white"
                : "border-[#192741]/12 bg-[#FAF8F3] text-[#192741]/80 hover:border-[#08665B]/40"
            }`}
          >
            <ShieldCheck className="h-4 w-4" /> Admin CMS (No-Code)
          </Link>
          <div className="rounded-xl bg-[#FAF8F3] p-3 text-xs text-[#192741]/75">
            <div className="font-semibold text-[#192741]">Mode Pilot v1.1</div>
            <p className="mt-1 leading-relaxed">
              Latihan Kanji Canvas berjalan lokal (0 biaya AI) &amp; siap terhubung ke Supabase.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="pb-24 md:pb-10 md:pl-60 print:pb-0 print:pl-0">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6 lg:px-8 print:max-w-none print:p-0">
          {children}
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-[#192741]/10 bg-white/95 px-2 py-2 backdrop-blur md:hidden print:hidden">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                active ? "text-[#08665B]" : "text-[#192741]/60"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
