import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Clock3, RotateCcw, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { formatElapsed } from "@/components/question-timing";
import { domainById, questionsIn, type Difficulty } from "@/data/questions";
import { useDesk } from "@/lib/desk";

export const Route = createFileRoute("/practice/$domain")({ component: Hall });

const filters: { id: "all" | Difficulty; label: string }[] = [
  { id: "all", label: "All questions" },
  { id: "easy", label: "Foundation" },
  { id: "medium", label: "Developing" },
  { id: "hard", label: "Challenge" },
  { id: "extreme", label: "Extreme" },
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

  useEffect(() => setFilter("all"), [domainId]);

  if (!domain) {
    return (
      <div className="egyptian-panel mx-auto max-w-2xl space-y-3 p-6">
        <h1 className="font-display text-3xl">This practice hall is not available</h1>
        <Link to="/" className="inline-flex min-h-11 items-center font-semibold text-lapis">All practice halls</Link>
      </div>
    );
  }

  const allQuestions = questionsIn(domain.id);
  const questionIds = allQuestions.map((question) => question.id);
  const set = allQuestions.filter((question) => filter === "all" || question.difficulty === filter);
  const visibleFilters = domain.id === "extreme"
    ? filters.filter((item) => item.id === "all")
    : filters.filter((item) => item.id !== "extreme");
  const completedCount = questionIds.filter((id) => completedQuestions.includes(id)).length;
  const attemptedCount = questionIds.filter((id) => Boolean(attempts[id])).length;
  const totalTime = quizTimes[domain.id] ?? 0;
  const progress = allQuestions.length ? (completedCount / allQuestions.length) * 100 : 0;
  const hasProgress = attemptedCount > 0 || completedCount > 0 || totalTime > 0
    || questionIds.some((id) => (questionTimes[id] ?? 0) > 0);

  function restartHall() {
    if (!domain) return;
    if (!window.confirm(`Restart ${domain.title}? This clears the saved answers and question times for this hall only.`)) return;
    resetQuiz(domain.id, questionIds);
  }

  return (
    <div className="space-y-8 sm:space-y-10">
      <Reveal>
        <section className="practice-hero p-6 sm:p-9 lg:p-10">
          <Link to="/" className="inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-white/65 transition-colors hover:text-[#efd39e]">
            <ArrowLeft className="size-4" aria-hidden="true" /> Return to the entrance
          </Link>
          <div className="relative z-10 mt-6 grid gap-7 lg:grid-cols-[1fr_330px] lg:items-end">
            <div className="max-w-3xl space-y-4">
              <p className="home-kicker">Mastering SAT · practice set {String(allQuestions.length).padStart(2, "0")}</p>
              <h1 className="font-display text-3xl font-semibold leading-tight tracking-[-.035em] text-[#fff8e9] sm:text-4xl lg:text-5xl">{domain.title}</h1>
              <p className="max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">{domain.blurb}</p>
              <div className="inline-flex items-start gap-2 border-l-2 border-[#bd914d] pl-3 text-sm leading-relaxed text-[#e4c792]">
                <Sparkles className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>{domain.focus}</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-white/15 bg-white/[.06] p-4">
                <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-white/50">Completed</p>
                <p className="mt-2 font-display text-3xl tabular-nums text-[#f2d49f]">{completedCount}<span className="text-lg text-white/40"> / {allQuestions.length}</span></p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[.06] p-4">
                <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-white/50">Time invested</p>
                <p className="mt-2 font-display text-3xl tabular-nums text-[#f2d49f]">{formatElapsed(totalTime)}</p>
              </div>
              <div className="col-span-2 rounded-xl border border-white/15 bg-white/[.06] p-4">
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-white/60">
                  <span>Hall mastery</span><span>{Math.round(progress)}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#438b83] via-[#b88b43] to-[#ead39e] transition-[width] duration-500" style={{ width: `${progress}%` }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal delay={60}>
        <section className="flex flex-wrap items-center justify-between gap-4 border-b border-[#a88a57]/30 pb-4">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <span><strong className="text-ink">{attemptedCount}</strong> attempted</span>
            <span><strong className="text-ink">{completedCount}</strong> completed</span>
            <span><strong className="text-ink">{set.length}</strong> in this view</span>
          </div>
          <button
            type="button"
            onClick={restartHall}
            disabled={!hasProgress}
            className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#b98d52]/45 bg-[#fff9ed]/70 px-4 text-sm font-bold text-[#785b2e] transition-colors hover:border-[#a5443b] hover:text-[#9f2525] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <RotateCcw className="size-4" aria-hidden="true" /> Restart this hall
          </button>
        </section>
      </Reveal>

      <Reveal delay={100}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="eyebrow">The question archive</p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-ink">Choose a challenge</h2>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter questions by difficulty">
            {visibleFilters.map((item) => {
              const on = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={on}
                  className={on
                    ? "inline-flex min-h-10 items-center rounded-full bg-[#163a4f] px-4 text-xs font-extrabold uppercase tracking-wider text-[#f3d9a9] shadow-sm"
                    : "inline-flex min-h-10 items-center rounded-full border border-[#a88a57]/30 bg-[#fff9ed]/60 px-4 text-xs font-bold uppercase tracking-wider text-[#52615f] transition-colors hover:border-[#b88b43] hover:text-ink"}
                  onClick={() => setFilter(item.id)}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {set.map((question, index) => {
          const attempt = attempts[question.id];
          const completed = completedQuestions.includes(question.id);
          const elapsed = questionTimes[question.id] ?? 0;
          const mark = completed ? "Completed" : attempt ? "Second chance" : "Not started";
          const originalNumber = allQuestions.findIndex((item) => item.id === question.id) + 1;
          return (
            <Reveal key={question.id} delay={(index % 6) * 45} className="h-full">
              <Link
                to="/q/$id"
                params={{ id: question.id }}
                className="question-row group flex h-full min-h-52 flex-col rounded-2xl border border-[#b89a67]/25 bg-[#fff9ed]/85 p-5 shadow-card transition-all hover:-translate-y-1 hover:border-[#b88b43]/55 hover:shadow-panel"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-display text-3xl tabular-nums text-[#b88b43]/75">{String(originalNumber).padStart(2, "0")}</span>
                  <span className={completed
                    ? "rounded-full bg-success-bg px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-success-ink"
                    : attempt
                      ? "rounded-full bg-danger-bg px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-danger-ink"
                      : "rounded-full bg-[#ede3ce] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#70664f]"}
                  >
                    {mark}
                  </span>
                </div>
                <p className="mt-4 text-[10px] font-extrabold uppercase tracking-[.18em] text-[#98743e]">{question.skill} · {question.difficulty}</p>
                <p className="mt-2 flex-1 whitespace-pre-line text-base font-semibold leading-relaxed text-[#172f3d]">{question.stem}</p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#d8c8a8]/70 pt-3">
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                    {elapsed > 0 ? <><Clock3 className="size-3.5" aria-hidden="true" /> {formatElapsed(elapsed)} spent</> : "Open question"}
                  </span>
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#1f526d]">
                    Study <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </section>
      {set.length === 0 ? <p className="rounded-2xl border border-line bg-sheet p-6 text-sm text-muted">No questions match this difficulty.</p> : null}
    </div>
  );
}
