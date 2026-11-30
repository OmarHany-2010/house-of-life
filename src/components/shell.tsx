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
        <div className="site-ornament h-1.5 shrink-0" aria-hidden="true" />
        <header className="sticky top-0 z-40 border-b border-line/80 bg-sheet/90 shadow-sm backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-2">
              <Link to="/" className="group flex shrink-0 items-center gap-3" aria-label="House of Life home">
                <span className="relative inline-flex size-11 items-center justify-center rounded-full border border-gold/40 bg-papyrus text-gold shadow-sm transition-transform duration-200 group-hover:rotate-3">
                  <Landmark className="size-5" aria-hidden="true" />
                  <span className="absolute -bottom-1 left-1/2 h-1 w-5 -translate-x-1/2 rounded-full bg-turquoise" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block font-display text-base font-semibold tracking-wide text-ink sm:text-lg">House of Life</span>
                  <span className="hidden text-[10px] font-semibold uppercase tracking-[.2em] text-muted sm:block">Per Ankh · SAT Math</span>
                </span>
              </Link>
              <nav aria-label="Main navigation" className="flex max-w-full items-center gap-1 overflow-x-auto text-sm font-semibold">
                <Link
                  to="/"
                  activeOptions={{ exact: true }}
                  className="inline-flex min-h-10 shrink-0 items-center rounded-full px-3 text-ink transition-colors hover:bg-papyrus"
                  activeProps={{ className: "inline-flex min-h-10 shrink-0 items-center rounded-full bg-papyrus px-3 text-lapis ring-1 ring-line" }}
                >
                  Hall
                </Link>
                <Link
                  to="/moves"
                  className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-3 text-ink transition-colors hover:bg-papyrus"
                  activeProps={{ className: "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-papyrus px-3 text-lapis ring-1 ring-line" }}
                >
                  <BookOpen className="size-4" aria-hidden="true" />
                  <span>Calculator moves</span>
                </Link>
                <Link
                  to="/host"
                  className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full px-3 text-ink transition-colors hover:bg-papyrus"
                  activeProps={{ className: "inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full bg-papyrus px-3 text-lapis ring-1 ring-line" }}
                >
                  <LockKeyhole className="size-4" aria-hidden="true" />
                  <span>Host</span>
                </Link>
              </nav>
            </div>
            <div className="w-full xl:w-auto">
              <Stopwatch />
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:py-10">{children}</main>
        <footer className="mt-8 border-t border-line/80 bg-sheet/55 px-4 py-6 text-center">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-2">
            <div className="h-px w-20 bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden="true" />
            <p className="font-display text-xs tracking-[.18em] text-gold">Knowledge lives on</p>
            <p className="text-sm text-muted">made by Omar Mohamed.</p>
          </div>
        </footer>
      </div>
    </div>
  );
}
