import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ChartColumn, Compass, Sigma, Spline } from "lucide-react";
import { domains, questions, questionsIn } from "@/data/questions";
import { useDesk } from "@/lib/desk";

export const Route = createFileRoute("/")({ component: Home });

const icons = {
  algebra: Sigma,
  advanced: Spline,
  "problem-solving": ChartColumn,
  geometry: Compass,
} as const;

function Home() {
  const attempts = useDesk((state) => state.attempts);
  const clearProgress = useDesk((state) => state.clearProgress);
  const solved = questions.filter((question) => attempts[question.id]?.correct).length;
  const tried = questions.filter((question) => attempts[question.id]).length;

  return (
    <div className="space-y-8">
      <section className="grid items-end gap-6 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-3">
          <p className="text-sm font-semibold tracking-widest text-lapis uppercase">Per Ankh · practice hall</p>
          <h1 className="font-display text-4xl leading-tight text-ink sm:text-5xl">
            {questions.length} original problems. Four halls. The calculator stays open.
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted">
            Build confidence with original SAT-style questions in algebra, advanced math, problem solving, and geometry, from warm-up practice to hard challenges.
            After you answer, the page shows the keystrokes to check the result in Desmos.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/practice/$domain"
              params={{ domain: "algebra" }}
              className="inline-flex h-12 items-center gap-2 rounded-md bg-ink px-4 text-base font-semibold text-papyrus"
            >
              Enter the algebra hall
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link
              to="/moves"
              className="inline-flex h-12 items-center rounded-md border border-line bg-sheet px-4 text-base font-semibold text-ink"
            >
              Learn the calculator moves
            </Link>
          </div>
        </div>
        <aside className="rounded-card border border-line bg-sheet p-5 lg:col-span-2">
          <p className="font-display text-sm tracking-widest text-gold uppercase">Your slate</p>
          <p className="mt-3 font-display text-4xl text-ink">
            {solved}
            <span className="text-2xl text-muted"> / {questions.length}</span>
          </p>
          <p className="mt-1 text-sm text-muted">
            answered correctly · {tried} attempted · saved on this device
          </p>
          <button
            type="button"
            className="mt-4 inline-flex h-11 items-center text-sm font-semibold text-lapis"
            onClick={clearProgress}
          >
            Clear this slate
          </button>
        </aside>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        {domains.map((domain) => {
          const Icon = icons[domain.id];
          const set = questionsIn(domain.id);
          const done = set.filter((question) => attempts[question.id]?.correct).length;
          return (
            <Link
              key={domain.id}
              to="/practice/$domain"
              params={{ domain: domain.id }}
              className="group rounded-card border border-line bg-sheet p-5 transition-colors hover:border-gold"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex size-11 items-center justify-center rounded-md bg-papyrus text-lapis">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-display text-sm text-gold">
                  {done}/{set.length}
                </span>
              </div>
              <h2 className="mt-4 font-display text-2xl text-ink">{domain.title}</h2>
              <p className="mt-2 text-base leading-relaxed text-muted">{domain.blurb}</p>
              <p className="mt-3 text-sm font-semibold text-lapis">{domain.focus}</p>
            </Link>
          );
        })}
      </section>
    </div>
  );
}
