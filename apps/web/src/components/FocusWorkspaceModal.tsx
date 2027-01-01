"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { Maximize2, Sparkles, X } from "lucide-react";
import { SamuraiSenseiCompanion } from "./SamuraiSenseiCompanion";

interface FocusWorkspaceModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  badge?: string;
  fullHref: string;
  children: React.ReactNode;
}

const SAKURA_PETALS = [
  { left: "10%", delay: "0ms", duration: "2600ms", size: 14 },
  { left: "26%", delay: "120ms", duration: "3000ms", size: 11 },
  { left: "44%", delay: "60ms", duration: "2800ms", size: 13 },
  { left: "63%", delay: "180ms", duration: "3200ms", size: 12 },
  { left: "78%", delay: "90ms", duration: "2700ms", size: 15 },
  { left: "90%", delay: "150ms", duration: "2900ms", size: 11 },
];

export function FocusWorkspaceModal({
  open,
  onClose,
  title,
  badge = "Mode Fokus · AI Sensei",
  fullHref,
  children,
}: FocusWorkspaceModalProps) {
  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4 lg:p-6"
    >
      <style>{`
        @keyframes senseiBackdropIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes senseiShojiOpen {
          0% { opacity: 0; transform: translateY(22px) scale(0.94); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes senseiShojiLeft {
          0% { transform: translateX(0); opacity: 0.96; }
          75% { opacity: 0.88; }
          100% { transform: translateX(-105%); opacity: 0; }
        }
        @keyframes senseiShojiRight {
          0% { transform: translateX(0); opacity: 0.96; }
          75% { opacity: 0.88; }
          100% { transform: translateX(105%); opacity: 0; }
        }
        @keyframes senseiSakuraFall {
          0% { opacity: 0; transform: translate(0, -16px) rotate(0deg) scale(0.8); }
          20% { opacity: 0.9; }
          100% { opacity: 0; transform: translate(32px, 140px) rotate(140deg) scale(1.05); }
        }
        @keyframes senseiPetalDrift {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-3px) rotate(12deg); }
        }
        .sensei-backdrop-in {
          animation: senseiBackdropIn 220ms ease-out forwards;
        }
        .sensei-shoji-open {
          animation: senseiShojiOpen 340ms cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .sensei-shoji-door-left {
          animation: senseiShojiLeft 520ms cubic-bezier(0.22, 1, 0.36, 1) 80ms forwards;
        }
        .sensei-shoji-door-right {
          animation: senseiShojiRight 520ms cubic-bezier(0.22, 1, 0.36, 1) 80ms forwards;
        }
        .sensei-petal-drift {
          animation: senseiPetalDrift 4s ease-in-out infinite;
        }
      `}</style>

      {/* Blurred Backdrop */}
      <div
        onClick={onClose}
        className="sensei-backdrop-in fixed inset-0 bg-[#192741]/55 backdrop-blur-md"
      />

      {/* Wide-Screen Shoji Focus Panel */}
      <div className="sensei-shoji-open relative z-10 flex h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-t-3xl border border-[#E6DFD8] bg-[#FAF8F3] shadow-2xl sm:h-[88dvh] sm:rounded-3xl">
        {/* Signature Shoji Sliding Doors Reveal */}
        <div
          aria-hidden="true"
          className="sensei-shoji-door-left pointer-events-none absolute inset-y-0 left-0 z-30 w-1/2 border-r-2 border-[#08665B]/25 bg-[#FAF9F5]/95"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(8,102,91,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(8,102,91,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div
          aria-hidden="true"
          className="sensei-shoji-door-right pointer-events-none absolute inset-y-0 right-0 z-30 w-1/2 border-l-2 border-[#08665B]/25 bg-[#FAF9F5]/95"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(8,102,91,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(8,102,91,0.06) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Signature Sakura Petals Burst on Open */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 z-20 h-44 overflow-hidden">
          {SAKURA_PETALS.map((p, idx) => (
            <svg
              key={idx}
              viewBox="0 0 24 24"
              width={p.size}
              height={p.size}
              className="absolute top-0 fill-[#E898A8]/75"
              style={{
                left: p.left,
                animation: `senseiSakuraFall ${p.duration} ease-out ${p.delay} forwards`,
              }}
            >
              <path d="M12 2c2.2 3.1 4.8 4.4 6.8 5.2-1.1 2.7-1 5.4.4 7.7-2.8.6-5.2 2.1-7.2 5.1-2-3-4.4-4.5-7.2-5.1 1.4-2.3 1.5-5 .4-7.7C7.2 6.4 9.8 5.1 12 2z" />
            </svg>
          ))}
        </div>

        {/* Signature Top Accent Bar */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#08665B] via-[#CC785C] to-[#08665B]" />

        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#192741]/10 bg-white/90 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            {/* Signature Sakura Crest */}
            <div className="sensei-petal-drift flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#08665B]/10 text-[#08665B]">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#CC785C]/85" aria-hidden="true">
                <path d="M12 2c1.4 3.2 3.8 4.4 6.5 4.4-1.2 2.4-1.1 5 .8 7.2-2.9.6-5.2 2.2-6.3 5.2-1.1-3-3.4-4.6-6.3-5.2 1.9-2.2 2-4.8.8-7.2C8.2 6.4 10.6 5.2 12 2z" />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1 text-[10.5px] font-bold tracking-wider text-[#08665B] uppercase">
                <Sparkles className="h-3 w-3" /> {badge}
              </div>
              <h2 className="truncate text-sm font-extrabold text-[#141413] sm:text-base">
                {title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={fullHref}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#192741]/15 bg-[#FAF9F5] px-3 py-1.5 text-xs font-bold text-[#192741] transition hover:border-[#08665B] hover:text-[#08665B]"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Buka Penuh</span>
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup mode fokus"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#192741]/15 bg-white text-[#192741] transition hover:bg-red-50 hover:text-red-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Workspace Content */}
        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-4 sm:px-6 sm:py-6">
          {children}
        </div>
      </div>

      {/* Free-floating Samurai Sensei outside the pop-up pointing at the active feature */}
      <SamuraiSenseiCompanion mode="pointing" pointingLabel={title} />
    </div>
  );
}
