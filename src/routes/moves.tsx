import { createFileRoute } from "@tanstack/react-router";
import { moves } from "@/data/moves";

export const Route = createFileRoute("/moves")({ component: Moves });

function Moves() {
  return (
    <div className="space-y-6">
      <div className="max-w-2xl space-y-2">
        <p className="text-sm font-semibold tracking-widest text-lapis uppercase">Calculator</p>
        <h1 className="font-display text-4xl text-ink">Ten moves that cover the exam</h1>
        <p className="text-lg leading-relaxed text-muted">
          These are the habits to practice in the calculator beside each problem. Type them yourself.
          On test day you will not be able to paste.
        </p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        {moves.map((move, index) => (
          <article key={move.id} className="rounded-card border border-line bg-sheet p-5">
            <p className="font-display text-sm text-gold">{String(index + 1).padStart(2, "0")}</p>
            <h2 className="mt-1 font-display text-2xl text-ink">{move.title}</h2>
            <p className="mt-2 text-sm font-semibold text-lapis">Use it when</p>
            <p className="text-base leading-relaxed text-ink">{move.when}</p>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-base leading-relaxed text-ink">
              {move.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
            <p className="mt-3 text-sm leading-relaxed text-muted">Watch: {move.watch}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
