import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Clock3, RotateCcw } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { formatElapsed } from "@/components/question-timing";
import { domainById, questionsIn, type Difficulty } from "@/data/questions";
import { useDesk } from "@/lib/desk";

export const Route = createFileRoute("/practice/$domain")({ component: Hall });

const filters: { id: "all" | Difficulty; label: string }[] = [
  { id: "all", label: "All questions" },
  { id: "easy", label: "Easy" },
  { id: "medium", label: "Medium" },
  { id: "hard", label: "Hard" },
];

function Hall() {
  const { domain: domainId } = Route.useParams();
  const domain = domainById(domainId);
  const attempts = useDesk((state) => state.attempts);
  const questionTimes = useDesk((state) => state.questionTimes);
  const quizTimes = useDesk((state) => state.quizTimes);
  const completedQuestions = useDesk((state) => state.completedQuestions);
  const resetQuiz = useDesk((state) => state.resetQuiz);
  const [filter, setFilter] = useState<(typeof filters)[number]["id"]>("all");

  if (!domain) {
    return (
      <div className="egyptian-panel mx-auto max-w-2xl space-y-3 p-6">
        <h1 className="font-display text-3xl">That hall is not on the map</h1>
        <Link to="/" className="inline-flex min-h-11 items-center font-semibold text-lapis">Return to the hall</Link>
      </div>
    );
  }

  const allQuestions = questionsIn(domain.id);
  const questionIds = allQuestions.map((question) => question.id);
  const set = allQuestions.filter((question) => filter === "all" || question.difficulty === filter);
  const completedCount = questionIds.filter((id) => completedQuestions.includes(id)).length;
  const attemptedCount = questionIds.filter((id) => Boolean(attempts[id])).length;
  const totalTime = quizTimes[domain.id] ?? 0;
  const progress = allQuestions.length ? (completedCount / allQuestions.length) * 100 : 0;
  const hasProgress = attemptedCount > 0 || completedCount > 0 || totalTime > 0
    || questionIds.some((id) => (questionTimes[id] ?? 0) > 0);

  function restartHall() {
    if (!window.confirm(`Restart ${domain.title}? This clears the saved answers and question times for this hall only.`)) return;
    resetQuiz(domain.id, questionIds);
  }

  return (
    <div className="space-y-7">
      <Reveal>
        <section className="hero-surface rounded-[1.4rem] p-6 shadow-panel sm:p-8">
          <Link to="/" className="inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-white/75 transition-colors hover:text-white">
            <ArrowLeft className="size-4" aria-hidden="true" /> All halls
          </Link>
          <div className="mt-5 flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[.22em] text-[#d8bd86]">Per Ankh · practice hall</p>
              <h1 className="font-display text-3xl leading-tight text-white sm:text-4xl">{domain.title}</h1>
              <p className="max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">{domain.blurb}</p>
              <p className="text-sm font-semibold text-[#d4bd8d]">{domain.focus}</p>
            </div>
            <div className="grid min-w-52 grid-cols-2 gap-2">
              <div className="rounded-xl border border-white/15 bg-white/10 p-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/55">Completed</p>
                <p className="mt-1 font-display text-2xl tabular-nums text-white">{completedCount}<span className="text-base text-white/50"> / {allQuestions.length}</span></p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/10 p-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/55">Total time</p>
                <p className="mt-1 font-display text-2xl tabular-nums text-white">{formatElapsed(totalTime)}</p>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-white/65">
              <span>Hall progress</span><span>{Math.round(progress)}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/15">
              <div className="h-full rounded-full bg-gradient-to-r from-[#4e9a93] to-[#e1bf7b] transition-[width] duration-500" style={{ width: `${progress}%` }} />
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal delay={60}>
        <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-sheet/80 p-4 shadow-card">
          <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
            <span><strong className="text-ink">{attemptedCount}</strong> attempted</span>
            <span><strong className="text-ink">{completedCount}</strong> completed</span>
            <span><strong className="text-ink">{set.length}</strong> shown</span>
          </div>
          <button
            type="button"
            onClick={restartHall}
            disabled={!hasProgress}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-white/80 px-4 text-sm font-bold text-ink transition-colors hover:border-danger-border hover:text-danger-ink disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="size-4" aria-hidden="true" /> Restart this hall
          </button>
        </section>
      </Reveal>

      <Reveal delay={100}>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter questions by difficulty">
          {filters.map((item) => {
            const on = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={on}
                className={on
                  ? "inline-flex min-h-11 items-center rounded-full bg-ink px-4 text-sm font-bold text-papyrus shadow-sm"
                  : "inline-flex min-h-11 items-center rounded-full border border-line bg-sheet/80 px-4 text-sm font-semibold text-ink transition-colors hover:border-gold hover:text-lapis"}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </Reveal>

      <Reveal delay={140}>
        <ol className="overflow-hidden rounded-2xl border border-line bg-sheet shadow-panel">
          {set.map((question) => {
            const attempt = attempts[question.id];
            const completed = completedQuestions.includes(question.id);
            const elapsed = questionTimes[question.id] ?? 0;
            const mark = completed ? "Completed" : attempt ? "Retry available" : "Not started";
            const originalNumber = allQuestions.findIndex((item) => item.id === question.id) + 1;
            return (
              <li key={question.id} className="border-b border-line/80 last:border-b-0">
                <Link
                  to="/q/$id"
                  params={{ id: question.id }}
                  className="group flex min-h-20 items-center gap-3 px-3 py-4 transition-colors hover:bg-papyrus/80 sm:gap-4 sm:px-5"
                >
                  <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-papyrus font-display text-sm font-semibold text-gold transition-colors group-hover:border-gold/50 group-hover:bg-white">
                    {String(originalNumber).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-bold uppercase tracking-[.14em] text-gold">
                      <span>{question.skill}</span><span className="text-line">·</span><span>{question.difficulty}</span>
                    </span>
                    <span className="mt-1 block text-sm font-semibold leading-snug text-ink sm:text-base">{question.stem}</span>
                    {elapsed > 0 ? (
                      <span className="mt-2 inline-flex items-center gap-1 text-xs text-muted">
                        <Clock3 className="size-3" aria-hidden="true" /> Time spent: {formatElapsed(elapsed)}
                      </span>
                    ) : null}
                  </span>
                  <span className={completed
                    ? "shrink-0 rounded-full bg-success-bg px-3 py-1.5 text-xs font-bold text-success-ink"
                    : attempt
                      ? "shrink-0 rounded-full bg-danger-bg px-3 py-1.5 text-xs font-bold text-danger-ink"
                      : "shrink-0 rounded-full bg-papyrus px-3 py-1.5 text-xs font-bold text-muted"}
                  >
                    {mark}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </Reveal>
      {set.length === 0 ? <p className="rounded-2xl border border-line bg-sheet p-6 text-sm text-muted">No questions match this difficulty.</p> : null}
    </div>
  );
}
