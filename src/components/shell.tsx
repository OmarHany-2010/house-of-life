import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { BookOpen, Landmark, LockKeyhole } from "lucide-react";
import { DeskBridge } from "@/components/desk-bridge";
import { Stopwatch } from "@/components/stopwatch";
import { Watermark } from "@/components/watermark";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-dvh">
      <DeskBridge />
      <Watermark />
      <div className="relative z-10 flex min-h-dvh flex-col">
        <div className="site-ornament shrink-0" aria-hidden="true" />
        <header className="site-header sticky top-0 z-40">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-7 lg:px-10">
            <Link to="/" className="group flex shrink-0 items-center gap-3" aria-label="House of Life home">
              <span className="brand-mark transition-transform duration-300 group-hover:rotate-6">
                <Landmark className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="brand-name block text-sm font-bold sm:text-base">House of Life</span>
                <span className="brand-subtitle block mt-1">Per Ankh · SAT Mathematics</span>
              </span>
            </Link>

            <nav aria-label="Main navigation" className="site-nav flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/10 bg-white/[.035] p-1 text-sm font-semibold">
              <Link
                to="/"
                activeOptions={{ exact: true }}
                className="inline-flex min-h-10 shrink-0 items-center rounded-full px-4"
              >
                The halls
              </Link>
              <Link
                to="/moves"
                className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4"
              >
                <BookOpen className="size-4" aria-hidden="true" />
                <span>Desmos guide</span>
              </Link>
              <Link
                to="/host"
                className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-4"
              >
                <LockKeyhole className="size-4" aria-hidden="true" />
                <span>Host</span>
              </Link>
            </nav>

            <div className="w-full xl:w-auto">
              <Stopwatch />
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-7 sm:py-9 lg:px-10 lg:py-11">
          {children}
        </main>

        <footer className="site-footer mt-12 px-4 py-8">
          <div className="mx-auto flex max-w-[1440px] flex-col items-center gap-3 text-center">
            <div className="flex items-center gap-3" aria-hidden="true">
              <span className="h-px w-12 bg-[#bd914d]/60" />
              <Landmark className="size-4 text-[#d4b477]" />
              <span className="h-px w-12 bg-[#bd914d]/60" />
            </div>
            <p className="font-display text-[11px] font-semibold uppercase tracking-[.24em] text-[#e0c18a]">Knowledge is eternal</p>
            <p className="text-xs tracking-wide text-white/55">House of Life · made by Omar Mohamed.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
