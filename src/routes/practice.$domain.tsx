import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { domainById, questionsIn, type Difficulty } from "@/data/questions";
import { useDesk } from "@/lib/desk";

export const Route = createFileRoute("/practice/$domain")({ component: Hall });

const filters: { id: "all" | Difficulty; label: string }[] = [
  { id: "all", label: "All" },
  { id: "easy", label: "Easy" },
  { id: "medium", label: "Medium" },
  { id: "hard", label: "Hard" },
];

function Hall() {
  const { domain: domainId } = Route.useParams();
  const domain = domainById(domainId);
  const attempts = useDesk((state) => state.attempts);
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");

  if (!domain) {
    return (
      <div className="space-y-3">
        <h1 className="font-display text-3xl">That hall is not on the map</h1>
        <Link to="/" className="inline-flex h-11 items-center font-semibold text-lapis">
          Return to the hall
        </Link>
      </div>
    );
  }

  const set = questionsIn(domain.id).filter((question) => filter === "all" || question.difficulty === filter);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm font-semibold tracking-widest text-lapis uppercase">Hall</p>
        <h1 className="font-display text-4xl text-ink">{domain.title}</h1>
        <p className="max-w-2xl text-lg text-muted">{domain.blurb}</p>
      </div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by difficulty">
        {filters.map((item) => {
          const on = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={on}
              className={
                on
                  ? "inline-flex h-11 items-center rounded-md bg-ink px-3 text-sm font-semibold text-papyrus"
                  : "inline-flex h-11 items-center rounded-md border border-line bg-sheet px-3 text-sm font-semibold text-ink"
              }
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <ol className="divide-y divide-line overflow-hidden rounded-card border border-line bg-sheet">
        {set.map((question, index) => {
          const attempt = attempts[question.id];
          const mark = attempt ? (attempt.correct ? "Correct" : "Try again") : "New";
          return (
            <li key={question.id}>
              <Link
                to="/q/$id"
                params={{ id: question.id }}
                className="flex min-h-16 items-center justify-between gap-3 px-4 py-3 hover:bg-papyrus"
              >
                <span className="min-w-0">
                  <span className="block text-sm font-semibold tracking-wide text-gold uppercase">
                    {question.skill} · {question.difficulty}
                  </span>
                  <span className="mt-1 block truncate text-base text-ink">
                    {index + 1}. {question.stem}
                  </span>
                </span>
                <span className={attempt?.correct ? "shrink-0 text-sm font-semibold text-lapis" : "shrink-0 text-sm font-semibold text-muted"}>
                  {mark}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
