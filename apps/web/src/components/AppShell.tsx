"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { LearningProvider } from "./LearningProvider";
import { useSubscription } from "./SubscriptionProvider";
import { RoutePaywallGuard } from "./RoutePaywallGuard";
import { FocusWorkspaceModal } from "./FocusWorkspaceModal";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Show, SignInButton, SignUpButton, UserButton, useAuth } from "@clerk/nextjs";
import {
  Award,
  BarChart3,
  BookMarked,
  BookOpen,
  Briefcase,
  Building2,
  CalendarCheck,
  Camera,
  Compass,
  FileCheck2,
  FileSpreadsheet,
  GraduationCap,
  HeartHandshake,
  Layers,
  Menu,
  MessageCircle,
  Moon,
  Newspaper,
  PenTool,
  Plane,
  Search,
  ShieldCheck,
  Sun,
  UserCircle2,
  X,
  Youtube,
} from "lucide-react";

const NAV_GROUPS = [
  {
    title: "Belajar Utama",
    items: [
      { href: "/", label: "Beranda Belajar", icon: CalendarCheck },
      { href: "/belajar", label: "Belajar N5–N1", icon: BookOpen },
      { href: "/pemula", label: "Paket Pemula", icon: GraduationCap },
      { href: "/lanjutan", label: "Paket Lanjutan", icon: Award },
    ],
  },
  {
    title: "Latihan & Alat",
    items: [
      { href: "/kotoba", label: "Kartu Kosakata", icon: Layers },
      { href: "/bunpou", label: "Tata Bahasa", icon: BookMarked },
      { href: "/kanji", label: "Latihan Menulis Kanji", icon: PenTool },
      { href: "/scan-kanji", label: "Pindai Kanji", icon: Camera },
      { href: "/simulasi", label: "Simulasi JLPT", icon: FileCheck2 },
      { href: "/sensei", label: "AI Sensei", icon: MessageCircle },
    ],
  },
  {
    title: "Karier & Jepang",
    items: [
      { href: "/im-japan", label: "IM Japan", icon: Plane },
      { href: "/lpk", label: "Kelas LPK", icon: Building2 },
      { href: "/jft-basic", label: "JFT-Basic", icon: Compass },
      { href: "/ssw", label: "Modul SSW", icon: HeartHandshake },
      { href: "/karier", label: "Karier", icon: Briefcase },
      { href: "/kk-jepang", label: "Dokumen Jepang", icon: FileSpreadsheet },
      { href: "/berita", label: "Berita Jepang", icon: Newspaper },
      { href: "/sumber-belajar", label: "Sumber Belajar", icon: Youtube },
    ],
  },
  {
    title: "Akun",
    items: [
      { href: "/progres", label: "Progres", icon: BarChart3 },
      { href: "/akun", label: "Profil", icon: UserCircle2 },
    ],
  },
];

const MENU_ALIASES: Record<string, string> = {
  "/kotoba": "flashcard kotoba fsrs kartu hafalan",
  "/bunpou": "bank bunpou grammar",
  "/kanji": "kanji canvas kakijun onyomi kunyomi",
  "/simulasi": "tryout choukai dokkai menyimak membaca",
  "/progres": "mistake notebook catatan kesalahan",
  "/": "hari ini dashboard",
};

const NAV_ITEMS = NAV_GROUPS.flatMap((g) => g.items);

const MOBILE_PRIMARY_TABS = [
  { href: "/", label: "Beranda", icon: CalendarCheck },
  { href: "/belajar", label: "Belajar", icon: BookOpen },
  { href: "/jft-basic", label: "JFT", icon: Compass },
  { href: "/ssw", label: "SSW", icon: HeartHandshake },
];

const FOCUS_LOADING = () => (
  <div className="py-16 text-center text-xs font-semibold text-[#192741]/60">
    Membuka ruang belajar fokus...
  </div>
);

const FOCUS_WORKSPACES: Record<
  string,
  { title: string; badge: string; Component: React.ComponentType }
> = {
  "/pemula": {
    title: "Paket Pemula · Minna no Nihongo I",
    badge: "Mode Fokus · Pemula",
    Component: dynamic(() => import("@/app/pemula/page"), { ssr: false, loading: FOCUS_LOADING }),
  },
  "/lanjutan": {
    title: "Paket Lanjutan · Minna no Nihongo II",
    badge: "Mode Fokus · Lanjutan",
    Component: dynamic(() => import("@/app/lanjutan/page"), { ssr: false, loading: FOCUS_LOADING }),
  },
  "/kotoba": {
    title: "Kamus & Kartu Kosakata (8.999 Kata)",
    badge: "Mode Fokus · Kotoba & FSRS",
    Component: dynamic(() => import("@/app/kotoba/page"), { ssr: false, loading: FOCUS_LOADING }),
  },
  "/bunpou": {
    title: "Tata Bahasa JLPT N5–N1",
    badge: "Mode Fokus · Bank Bunpou",
    Component: dynamic(() => import("@/app/bunpou/page"), { ssr: false, loading: FOCUS_LOADING }),
  },
  "/kanji": {
    title: "Latihan Menulis Kanji (Canvas)",
    badge: "Mode Fokus · Kakijun & Kanvas",
    Component: dynamic(() => import("@/app/kanji/page"), { ssr: false, loading: FOCUS_LOADING }),
  },
  "/scan-kanji": {
    title: "Pindai Kanji dari Foto",
    badge: "Mode Fokus · OCR & AI Sensei",
    Component: dynamic(() => import("@/app/scan-kanji/page"), { ssr: false, loading: FOCUS_LOADING }),
  },
  "/simulasi": {
    title: "Simulasi Ujian JLPT N5–N1",
    badge: "Mode Fokus · Tryout Resmi",
    Component: dynamic(() => import("@/app/simulasi/page"), { ssr: false, loading: FOCUS_LOADING }),
  },
  "/sensei": {
    title: "Tanya AI Sensei (Tutor 1-on-1)",
    badge: "Mode Fokus · AI Sensei",
    Component: dynamic(() => import("@/app/sensei/page"), { ssr: false, loading: FOCUS_LOADING }),
  },
};

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { isSignedIn } = useAuth();
  const { entitlement } = useSubscription();
  const isAdmin = entitlement.isAdmin;
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerQuery, setDrawerQuery] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [focusHref, setFocusHref] = useState<string | null>(null);

  const closeDrawer = () => {
    setDrawerOpen(false);
    setDrawerQuery("");
  };

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("ai_sensei_theme");
      if (saved === "dark") {
        setDarkMode(true);
        document.documentElement.classList.add("dark");
      }
    } catch {
      // ignore
    }

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // ignore SW registration failure in unsupported environments
      });
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      try {
        window.localStorage.setItem("ai_sensei_theme", next ? "dark" : "light");
      } catch {
        // ignore
      }
      return next;
    });
  };

  const isAuthPage =
    pathname?.startsWith("/sign-in") || pathname?.startsWith("/sign-up");
  const isPublicMarketingView =
    pathname === "/harga" ||
    pathname === "/kebijakan-privasi" ||
    pathname === "/syarat-ketentuan" ||
    (pathname === "/" && !isSignedIn);

  if (isAuthPage || isPublicMarketingView) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] text-[#141413]">
        {children}
      </div>
    );
  }

  const activeItem =
    NAV_ITEMS.find((i) => i.href === pathname) ??
    (pathname === "/admin" ? { label: "Admin CMS" } : { label: "AI Sensei" });

  const isDrawerRouteActive =
    !MOBILE_PRIMARY_TABS.some((t) => t.href === pathname) && pathname !== "/";

  const activeFocus = focusHref ? FOCUS_WORKSPACES[focusHref] : null;
  const ActiveFocusComponent = activeFocus?.Component;

  return (
    <LearningProvider>
      <div className="min-h-screen bg-[#FAF8F3] text-[#192741]">
      {/* Mobile Sticky Top Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-2 border-b border-[#192741]/10 bg-white/95 px-3 py-2 backdrop-blur md:hidden print:hidden">
        <Link href="/" className="flex min-w-0 items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#08665B] text-base font-bold text-white">
            先
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-bold leading-tight text-[#192741]">AI Sensei</div>
            <div className="truncate text-[10px] font-medium text-[#08665B]">{activeItem.label}</div>
          </div>
        </Link>
        <div className="flex shrink-0 items-center gap-1.5">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button
                type="button"
                className="min-h-[36px] rounded-xl bg-[#08665B] px-3 py-1.5 text-xs font-bold text-white"
              >
                Masuk
              </button>
            </SignInButton>
          </Show>
          <Show when="signed-in">
            <UserButton />
          </Show>
          <button
            type="button"
            onClick={toggleDarkMode}
            aria-label="Ubah tema siang atau malam"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#192741]/12 bg-[#FAF8F3] text-[#192741]"
          >
            {darkMode ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-[#08665B]" />
            )}
          </button>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Buka semua menu"
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-xl border border-[#192741]/12 bg-[#FAF8F3] px-3 py-1.5 text-xs font-bold text-[#192741]"
          >
            <Menu className="h-4 w-4 text-[#08665B]" /> Menu
          </button>
        </div>
      </header>

      {/* Mobile Full-Menu Slide-Over Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 md:hidden print:hidden">
          <div
            className="absolute inset-0 bg-[#192741]/45 backdrop-blur-[1px]"
            onClick={closeDrawer}
          />
          <div className="absolute inset-y-0 right-0 flex w-80 max-w-[88vw] flex-col bg-white p-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#192741]/10 pb-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#08665B] text-base font-bold text-white">
                  先
                </div>
                <div>
                  <div className="text-sm font-bold text-[#192741]">Semua Fitur</div>
                  <div className="text-[10px] text-[#192741]/60">JLPT N5–N1 · JFT · SSW · LPK</div>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Tutup menu"
                className="flex h-9 w-9 items-center justify-center rounded-xl text-[#192741]/70 hover:bg-[#FAF8F3]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Quick Search inside Mobile Drawer */}
            <div className="relative mt-3">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#192741]/45" />
              <input
                type="search"
                value={drawerQuery}
                onChange={(e) => setDrawerQuery(e.target.value)}
                placeholder="Cari menu (Kanji, LPK, Berita...)"
                className="w-full rounded-xl border border-[#192741]/15 bg-[#FAF8F3] py-2 pr-3 pl-9 text-xs text-[#192741] outline-none focus:border-[#08665B]"
              />
            </div>

            <nav className="mt-3 flex flex-1 flex-col gap-4 overflow-y-auto pr-1 pb-6">
              {(() => {
                const q = drawerQuery.trim().toLowerCase();
                const filteredGroups = NAV_GROUPS.map((group) => ({
                  ...group,
                  items: q
                    ? group.items.filter((i) => [i.label, i.href.slice(1), MENU_ALIASES[i.href] ?? ""].some((term) => term.toLowerCase().includes(q)))
                    : group.items,
                })).filter((g) => g.items.length > 0);
                const showAdmin = isAdmin && (!q || "panel owner pelanggan admin".includes(q));

                if (filteredGroups.length === 0 && !showAdmin) {
                  return (
                    <div className="rounded-2xl border border-[#192741]/10 bg-[#FAF8F3] px-4 py-6 text-center text-xs text-[#192741]/65">
                      Menu tidak ditemukan untuk &ldquo;{drawerQuery.trim()}&rdquo;.
                    </div>
                  );
                }

                return (
                  <>
                    {filteredGroups.map((group) => (
                      <div key={group.title} className="space-y-1">
                        <div className="px-3 text-[10px] font-bold uppercase tracking-wider text-[#192741]/45">
                          {group.title}
                        </div>
                        {group.items.map((item) => {
                          const Icon = item.icon;
                          const active = pathname === item.href || focusHref === item.href;
                          const isFocusMenu = Boolean(FOCUS_WORKSPACES[item.href]);
                          if (isFocusMenu) {
                            return (
                              <button
                                key={item.href}
                                type="button"
                                onClick={() => {
                                  closeDrawer();
                                  setFocusHref(item.href);
                                }}
                                className={`flex min-h-[42px] w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition active:scale-[0.97] ${
                                  active
                                    ? "bg-[#08665B] text-white"
                                    : "text-[#192741]/80 hover:bg-[#FAF8F3]"
                                }`}
                              >
                                <span className="flex items-center gap-3">
                                  <Icon className="h-4 w-4 shrink-0" />
                                  {item.label}
                                </span>
                                <span className="rounded-full bg-[#08665B]/12 px-2 py-0.5 text-[9.5px] font-bold text-[#08665B]">
                                  Fokus
                                </span>
                              </button>
                            );
                          }
                          return (
                            <Link
                              key={item.href}
                              href={item.href}
                              onClick={closeDrawer}
                              className={`flex min-h-[42px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                                active
                                  ? "bg-[#08665B] text-white"
                                  : "text-[#192741]/80 hover:bg-[#FAF8F3]"
                              }`}
                            >
                              <Icon className="h-4 w-4 shrink-0" />
                              {item.label}
                            </Link>
                          );
                        })}
                      </div>
                    ))}

                    {showAdmin && (
                      <div className="mt-2 border-t border-[#192741]/10 pt-2">
                        <Link
                          href="/admin"
                          onClick={closeDrawer}
                          className={`flex min-h-[42px] items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition ${
                            pathname === "/admin"
                              ? "bg-[#08665B] text-white"
                              : "bg-[#FAF8F3] text-[#192741]/80"
                          }`}
                        >
                          <ShieldCheck className="h-4 w-4 shrink-0" /> Panel Owner · Pelanggan
                        </Link>
                      </div>
                    )}
                  </>
                );
              })()}
            </nav>
          </div>
        </div>
      )}

      {/* Desktop Left Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 flex-col overflow-y-auto border-r border-[#192741]/10 bg-white/90 px-4 py-6 backdrop-blur md:flex print:hidden">
        <div className="mb-4 px-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#08665B] text-lg font-bold text-white">
              先
            </div>
            <div>
              <div className="text-base font-bold tracking-tight text-[#192741]">AI Sensei</div>
              <div className="text-[11px] font-medium text-[#192741]/60">JLPT N5–N1 · Individu</div>
            </div>
          </div>

          {/* Clerk Auth Controls */}
          <div className="mt-3 rounded-xl border border-[#192741]/10 bg-[#FAF8F3] p-2">
            <Show when="signed-out">
              <div className="grid grid-cols-2 gap-1.5">
                <SignInButton mode="modal">
                  <button
                    type="button"
                    className="rounded-lg bg-[#08665B] px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-[#065249]"
                  >
                    Masuk
                  </button>
                </SignInButton>
                <SignUpButton mode="modal">
                  <button
                    type="button"
                    className="rounded-lg border border-[#08665B]/30 bg-white px-2.5 py-1.5 text-xs font-bold text-[#08665B] transition hover:bg-[#08665B]/5"
                  >
                    Daftar
                  </button>
                </SignUpButton>
              </div>
            </Show>
            <Show when="signed-in">
              <div className="flex items-center justify-between gap-2 px-1">
                <UserButton showName />
              </div>
            </Show>
          </div>
        </div>

        <nav className="flex flex-1 flex-col gap-4">
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className="space-y-0.5">
              <div className="px-3 pb-1 text-[10px] font-bold uppercase tracking-wider text-[#192741]/45">
                {group.title}
              </div>
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = pathname === item.href || focusHref === item.href;
                const isFocusMenu = Boolean(FOCUS_WORKSPACES[item.href]);
                if (isFocusMenu) {
                  return (
                    <button
                      key={item.href}
                      type="button"
                      onClick={() => setFocusHref(item.href)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2 text-left text-sm font-semibold transition active:scale-[0.97] ${
                        active
                          ? "bg-[#08665B] text-white shadow-xs"
                          : "text-[#192741]/75 hover:bg-[#FAF8F3] hover:text-[#192741]"
                      }`}
                    >
                      <span className="flex items-center gap-3 truncate">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </span>
                    </button>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-xl px-3.5 py-2 text-sm font-semibold transition ${
                      active
                        ? "bg-[#08665B] text-white shadow-xs"
                        : "text-[#192741]/75 hover:bg-[#FAF8F3] hover:text-[#192741]"
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="mt-4 space-y-2">
          <Show when="signed-out">
            <SignInButton mode="modal">
              <button
                type="button"
                className="rounded-xl bg-[#08665B] px-3 py-1.5 text-xs font-bold text-white"
              >
                Masuk
              </button>
            </SignInButton>
          </Show>
          <Show when="signed-in">
            <UserButton />
          </Show>
          <button
            type="button"
            onClick={toggleDarkMode}
            className="flex w-full items-center justify-between rounded-xl border border-[#192741]/12 bg-[#FAF8F3] px-3 py-2 text-xs font-semibold text-[#192741]/85 transition hover:border-[#08665B]/40"
          >
            <span className="inline-flex items-center gap-2">
              {darkMode ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-[#08665B]" />
              )}
              {darkMode ? "Mode Siang" : "Mode Malam"}
            </span>
            <span className="text-[10px] opacity-65">{darkMode ? "Dark" : "Light"}</span>
          </button>
          {isAdmin && (
            <Link
              href="/admin"
              className={`flex items-center gap-2.5 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                pathname === "/admin"
                  ? "border-[#08665B] bg-[#08665B] text-white"
                  : "border-[#192741]/12 bg-[#FAF8F3] text-[#192741]/80 hover:border-[#08665B]/40"
              }`}
            >
              <ShieldCheck className="h-4 w-4" /> Panel Owner · Pelanggan
            </Link>
          )}
          <div className="rounded-xl bg-[#FAF8F3] p-3 text-xs text-[#192741]/75">
            <div className="font-semibold text-[#192741]">AI Sensei</div>
            <p className="mt-1 leading-relaxed">
              Latih tulisan kanji dan tanyakan materi N5–N1.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-10 md:pl-60 print:pb-0 print:pl-0">
        <div className="mx-auto max-w-5xl px-3 py-3.5 sm:px-6 sm:py-6 lg:px-8 print:max-w-none print:p-0">
          <RoutePaywallGuard>{children}</RoutePaywallGuard>
        </div>
      </main>

      {/* Mobile Clean 5-Tab Bottom Navigation */}
      <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 gap-0.5 border-t border-[#192741]/10 bg-white/95 px-1.5 pt-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden print:hidden">
        {MOBILE_PRIMARY_TABS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10.5px] font-semibold transition ${
                active
                  ? "bg-[#08665B]/10 text-[#08665B]"
                  : "text-[#192741]/60 active:bg-[#FAF8F3]"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-xl py-1 text-[10.5px] font-semibold transition ${
            isDrawerRouteActive
              ? "bg-[#08665B]/10 text-[#08665B]"
              : "text-[#192741]/60 active:bg-[#FAF8F3]"
          }`}
        >
          <Menu className="h-5 w-5" />
          <span>Lainnya</span>
        </button>
      </nav>

      <FocusWorkspaceModal
        open={Boolean(activeFocus)}
        onClose={() => setFocusHref(null)}
        title={activeFocus?.title ?? ""}
        badge={activeFocus?.badge}
        fullHref={focusHref ?? "/"}
      >
        {ActiveFocusComponent ? <ActiveFocusComponent /> : null}
      </FocusWorkspaceModal>
    </div>
    </LearningProvider>
  );
}
