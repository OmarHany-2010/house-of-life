import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { moves } from "@/data/moves";

export const Route = createFileRoute("/moves")({ component: Moves });

function Moves() {
  return (
    <div className="space-y-7">
      <Reveal>
        <section className="hero-surface rounded-[1.4rem] p-6 shadow-panel sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-[#dfc184]">Desmos field guide</p>
          <h1 className="mt-3 max-w-2xl font-display text-3xl leading-tight text-white sm:text-4xl">Ten moves that cover the exam</h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            These are the habits to practise in the calculator beside each problem. Type them yourself. On test day you will not be able to paste.
          </p>
        </section>
      </Reveal>

      <section className="grid gap-4 lg:grid-cols-2">
        {moves.map((move, index) => (
          <Reveal key={move.id} delay={(index % 4) * 55} className="h-full">
            <article className="card-lift h-full rounded-2xl border border-line bg-sheet/90 p-5 shadow-card sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="eyebrow">Calculator move {String(index + 1).padStart(2, "0")}</p>
                  <h2 className="mt-2 font-display text-xl text-ink sm:text-2xl">{move.title}</h2>
                </div>
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-papyrus text-gold">
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </span>
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-widest text-lapis">Use it when</p>
              <p className="mt-1 text-base leading-relaxed text-ink">{move.when}</p>
              <ol className="mt-4 list-decimal space-y-2 border-l-2 border-gold/30 pl-5 text-sm leading-relaxed text-ink marker:font-bold marker:text-gold">
                {move.steps.map((step) => <li key={step}>{step}</li>)}
              </ol>
              <p className="mt-4 rounded-xl bg-papyrus/75 p-3 text-sm leading-relaxed text-muted"><strong className="text-ink">Watch for:</strong> {move.watch}</p>
            </article>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
