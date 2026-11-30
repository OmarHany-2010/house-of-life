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
        <div className="flex h-2" aria-hidden="true">
          {Array.from({ length: 28 }, (_, index) => (
            <span key={index} className={index % 2 === 0 ? "flex-1 bg-lapis" : "flex-1 bg-gold"} />
          ))}
        </div>
        <header className="border-b border-line bg-sheet/95">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/" className="flex items-center gap-2">
                <Landmark className="size-6 text-gold" aria-hidden="true" />
                <span className="font-display text-lg tracking-wide text-ink">House of Life</span>
              </Link>
              <nav className="flex items-center gap-1 text-sm font-semibold">
                <Link
                  to="/"
                  className="inline-flex h-11 items-center rounded-md px-3 text-ink"
                  activeOptions={{ exact: true }}
                  activeProps={{ className: "inline-flex h-11 items-center rounded-md bg-papyrus px-3 text-lapis" }}
                >
                  Hall
                </Link>
                <Link
                  to="/moves"
                  className="inline-flex h-11 items-center gap-1 rounded-md px-3 text-ink"
                  activeProps={{ className: "inline-flex h-11 items-center gap-1 rounded-md bg-papyrus px-3 text-lapis" }}
                >
                  <BookOpen className="size-4" aria-hidden="true" />
                  Calculator moves
                </Link>
                <Link
                  to="/host"
                  className="inline-flex h-11 items-center gap-1 rounded-md px-3 text-ink"
                  activeProps={{ className: "inline-flex h-11 items-center gap-1 rounded-md bg-papyrus px-3 text-lapis" }}
                >
                  <LockKeyhole className="size-4" aria-hidden="true" />
                  Host
                </Link>
              </nav>
            </div>
            <Stopwatch />
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">{children}</main>
        <footer className="border-t border-line px-4 py-4 text-center text-sm text-muted">
          made by Omar Mohamed.
        </footer>
      </div>
    </div>
  );
}
