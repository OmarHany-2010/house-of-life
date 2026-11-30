import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, Flame, RotateCcw, Trophy, X } from "lucide-react";
import { DesmosPane } from "@/components/desmos-pane";
import { Reveal } from "@/components/reveal";
import { extremeQuestions, type ExtremeCategory, type ExtremeQuestion } from "@/data/extreme";

export const Route = createFileRoute("/extreme")({ component: ExtremeChallenge });

type AnswerRecord = { choice: string; correct: boolean };
type FilterCategory = "All 200" | ExtremeCategory;
const STORAGE_KEY = "mastering-sat-extreme-progress-v1";

const filters: FilterCategory[] = [
  "All 200",
  "Algebra",
  "Advanced Math",
  "Problem Solving & Data Analysis",
  "Geometry & Trigonometry",
];

function readSavedAnswers(): Record<string, AnswerRecord> {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, AnswerRecord>;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function ExtremeChallenge() {
  const [filter, setFilter] = useState<FilterCategory>("All 200");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerRecord>>(readSavedAnswers);
  const [draftChoice, setDraftChoice] = useState<string | null>(null);
  const [showSolution, setShowSolution] = useState(false);
  const [showDesmos, setShowDesmos] = useState(false);

  const filteredQuestions = useMemo(
    () => filter === "All 200"
      ? extremeQuestions
      : extremeQuestions.filter((question) => question.category === filter),
    [filter],
  );
  const active: ExtremeQuestion = filteredQuestions[currentIndex] ?? filteredQuestions[0];
  const record = active ? answers[active.id] : undefined;
  const answeredCount = extremeQuestions.filter((question) => answers[question.id]).length;
  const correctCount = extremeQuestions.filter((question) => answers[question.id]?.correct).length;
  const filterCompleted = filteredQuestions.filter((question) => answers[question.id]).length;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {
      // Practice remains usable if local storage is unavailable.
    }
  }, [answers]);

  useEffect(() => {
    setDraftChoice(record?.choice ?? null);
    setShowSolution(Boolean(record));
    setShowDesmos(false);
  }, [active?.id, record?.choice, record?.correct]);

  function changeFilter(next: FilterCategory) {
    setFilter(next);
    setCurrentIndex(0);
  }

  function submitAnswer() {
    if (!active || !draftChoice || record) return;
    const nextRecord = { choice: draftChoice, correct: draftChoice === active.answer };
    setAnswers((previous) => ({ ...previous, [active.id]: nextRecord }));
    setShowSolution(true);
  }

  function retryQuestion() {
    if (!active) return;
    setAnswers((previous) => {
      const next = { ...previous };
      delete next[active.id];
      return next;
    });
    setDraftChoice(null);
    setShowSolution(false);
    setShowDesmos(false);
  }

  function resetAllProgress() {
    if (!window.confirm("Reset all saved answers in the Extreme Challenge set? This does not affect your regular practice halls.")) return;
    setAnswers({});
    setDraftChoice(null);
    setShowSolution(false);
    setShowDesmos(false);
  }

  function goToQuestion(nextIndex: number) {
    setCurrentIndex(Math.max(0, Math.min(filteredQuestions.length - 1, nextIndex)));
  }

  if (!active) {
    return (
      <section className="egyptian-panel p-6">
        <h1 className="font-display text-2xl text-ink">Extreme Challenge</h1>
        <p className="mt-2 text-sm text-muted">The question set could not be loaded.</p>
        <Link to="/" className="mt-4 inline-flex min-h-10 items-center gap-2 font-semibold text-lapis">Return home</Link>
      </section>
    );
  }

  const currentNumber = currentIndex + 1;
  const correctOption = active.choices.find((choice) => choice.id === active.answer);

  return (
    <div className="space-y-7 sm:space-y-9">
      <Reveal>
        <section className="extreme-hero rounded-[1.4rem] p-6 sm:p-9">
          <Link to="/" className="inline-flex min-h-9 items-center gap-2 text-sm font-semibold text-white/65 transition-colors hover:text-[#efd39e]">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to home
          </Link>
          <div className="mt-6 flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-3xl">
              <p className="home-kicker">The highest difficulty collection</p>
              <h1 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-.035em] text-[#fff8e9] sm:text-4xl lg:text-5xl">
                Extreme Challenge
                <span className="block text-[#dfbd82]">200 questions. No easy shortcuts.</span>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
                Original, extra-difficult SAT Math practice across all four domains. Every question includes a detailed solution and a separate Desmos walkthrough.
              </p>
            </div>
            <div className="extreme-score-grid grid min-w-[220px] grid-cols-2 gap-2">
              <div className="rounded-xl border border-white/15 bg-white/[.06] p-4">
                <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-white/50">Answered</p>
                <p className="mt-2 font-display text-3xl tabular-nums text-[#f2d49f]">{answeredCount}<span className="text-lg text-white/40"> / 200</span></p>
              </div>
              <div className="rounded-xl border border-white/15 bg-white/[.06] p-4">
                <p className="text-[10px] font-extrabold uppercase tracking-[.18em] text-white/50">Correct</p>
                <p className="mt-2 font-display text-3xl tabular-nums text-[#f2d49f]">{correctCount}</p>
              </div>
            </div>
          </div>
          <div className="mt-7 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-gradient-to-r from-[#438b83] via-[#bd914d] to-[#ead39e] transition-[width] duration-500" style={{ width: `${answeredCount}%` }} />
          </div>
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-white/50">
            <span>{answeredCount} of 200 completed</span>
            <span>{correctCount} correct · {answeredCount - correctCount} incorrect</span>
          </div>
        </section>
      </Reveal>

      <Reveal delay={60}>
        <section className="space-y-3">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="eyebrow">Choose your domain</p>
              <h2 className="mt-1 font-display text-2xl text-ink">Challenge archive</h2>
            </div>
            <button
              type="button"
              onClick={resetAllProgress}
              disabled={answeredCount === 0}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line bg-[#fff9ed]/70 px-4 text-sm font-bold text-muted transition-colors hover:border-[#a5443b] hover:text-[#9f2525] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <RotateCcw className="size-4" aria-hidden="true" /> Reset challenge
            </button>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter extreme questions by domain">
            {filters.map((item) => {
              const selected = filter === item;
              const count = item === "All 200"
                ? 200
                : extremeQuestions.filter((question) => question.category === item).length;
              return (
                <button
                  key={item}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => changeFilter(item)}
                  className={selected
                    ? "inline-flex min-h-10 items-center rounded-full bg-[#163a4f] px-4 text-xs font-extrabold uppercase tracking-wider text-[#f3d9a9] shadow-sm"
                    : "inline-flex min-h-10 items-center rounded-full border border-[#a88a57]/30 bg-[#fff9ed]/60 px-4 text-xs font-bold uppercase tracking-wider text-[#52615f] transition-colors hover:border-[#b88b43] hover:text-ink"}
                >
                  {item} <span className="ml-2 opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
            <span>{filterCompleted} of {filteredQuestions.length} in this section answered</span>
            <span className="font-semibold text-ink">Question {currentNumber} of {filteredQuestions.length}</span>
          </div>
        </section>
      </Reveal>

      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.08fr)_minmax(360px,.92fr)]">
        <div className="min-w-0 space-y-4">
          <Reveal>
            <article className="extreme-question-card rounded-2xl p-5 shadow-panel sm:p-7">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#c8b58f] pb-5">
                <div>
                  <p className="eyebrow">Extreme question {active.id.toUpperCase()}</p>
                  <h2 className="mt-2 font-display text-xl font-semibold text-ink sm:text-2xl">{active.skill}</h2>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-muted">{active.category}</p>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#bd914d]/35 bg-[#f1e4ca] px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-[#785b2e]">
                  <Flame className="size-4" aria-hidden="true" /> Extreme
                </span>
              </div>

              <p className="mt-6 text-lg font-semibold leading-relaxed text-ink sm:text-xl">{active.stem}</p>

              <div className="mt-5 space-y-3" role="radiogroup" aria-label="Answer choices">
                {active.choices.map((choice) => {
                  const selected = draftChoice === choice.id;
                  const isRight = Boolean(record) && choice.id === active.answer;
                  const isWrongPick = Boolean(record) && choice.id === record.choice && !record.correct;
                  const style = isRight
                    ? "border-success-border bg-success-bg text-success-ink"
                    : isWrongPick
                      ? "border-danger-border bg-danger-bg text-danger-ink"
                      : selected
                        ? "border-gold bg-[#f7edda] text-ink ring-2 ring-gold/15"
                        : "border-line bg-white/65 text-ink hover:border-lapis/45 hover:bg-white";
                  return (
                    <button
                      key={choice.id}
                      type="button"
                      role="radio"
                      aria-checked={selected}
                      disabled={Boolean(record)}
                      onClick={() => setDraftChoice(choice.id)}
                      className={`flex min-h-14 w-full items-center gap-3 rounded-xl border px-4 py-4 text-left text-base transition-all ${style} disabled:cursor-default`}
                    >
                      <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-current/25 bg-white/45 font-display text-sm">{choice.id}</span>
                      <span className="min-w-0 flex-1">{choice.text}</span>
                      {isRight ? <><span className="text-xs font-bold">Correct</span><Check className="size-4 shrink-0" aria-hidden="true" /></> : null}
                      {isWrongPick ? <><span className="text-xs font-bold">Your answer</span><X className="size-4 shrink-0" aria-hidden="true" /></> : null}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap gap-2 border-t border-[#c8b58f] pt-5">
                {!record ? (
                  <button
                    type="button"
                    disabled={!draftChoice}
                    onClick={submitAnswer}
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-5 text-sm font-bold text-papyrus shadow-sm transition-all hover:-translate-y-0.5 hover:bg-lapis disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Check answer
                  </button>
                ) : (
                  <button type="button" onClick={retryQuestion} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-white/60 px-4 text-sm font-bold text-ink hover:border-gold">
                    <RotateCcw className="size-4" aria-hidden="true" /> Retry question
                  </button>
                )}
                {record ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={showSolution}
                      onClick={() => setShowSolution((value) => !value)}
                      className="inline-flex min-h-12 items-center rounded-full border border-line bg-white/60 px-4 text-sm font-bold text-ink hover:border-lapis"
                    >
                      {showSolution ? "Hide worked solution" : "Reveal step-by-step"}
                    </button>
                    <button
                      type="button"
                      aria-expanded={showDesmos}
                      onClick={() => setShowDesmos((value) => !value)}
                      className="inline-flex min-h-12 items-center rounded-full border border-[#bd914d]/45 bg-[#f1e4ca] px-4 text-sm font-bold text-[#785b2e] hover:border-[#967039]"
                    >
                      {showDesmos ? "Hide Desmos solution" : "Reveal Desmos solution"}
                    </button>
                  </>
                ) : null}
              </div>

              {record ? (
                <div className={record.correct
                  ? "mt-5 rounded-xl border border-success-border bg-success-bg px-4 py-3"
                  : "mt-5 rounded-xl border border-danger-border bg-danger-bg px-4 py-3"}
                >
                  <p className={record.correct ? "font-bold text-success-ink" : "font-bold text-danger-ink"}>
                    {record.correct ? "Correct — excellent work." : "Not quite. Study the reasoning, then retry this question."}
                  </p>
                  {!record.correct && correctOption ? (
                    <p className="mt-1 text-sm text-danger-ink">Correct answer: {correctOption.id}. {correctOption.text}</p>
                  ) : null}
                </div>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-muted">Take your time. These are designed to require several connected reasoning steps.</p>
              )}

              {record && showSolution ? (
                <section className="mt-5 rounded-xl border border-[#bd914d]/30 bg-[#f7edda]/70 p-4 sm:p-5">
                  <p className="eyebrow">Detailed worked solution</p>
                  <ol className="mt-3 space-y-3">
                    {active.solution.map((step, index) => (
                      <li key={index} className="flex gap-3 text-sm leading-relaxed text-ink">
                        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-[#bd914d]/45 bg-white/65 font-display text-xs font-bold text-[#8d6b35]">{index + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null}

              {record && showDesmos ? (
                <section className="mt-5 space-y-4 rounded-xl border border-[#173f59]/25 bg-[#eaf0ec] p-4 sm:p-5">
                  <div>
                    <p className="eyebrow">Desmos reveal</p>
                    <h3 className="mt-1 font-display text-xl text-ink">Build the solution in the calculator</h3>
                  </div>
                  <ol className="space-y-2">
                    {active.desmosSteps.map((step, index) => (
                      <li key={index} className="flex gap-3 text-sm leading-relaxed text-ink">
                        <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#173f59] text-xs font-bold text-white">{index + 1}</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="border-t border-[#173f59]/15 pt-3">
                    <p className="text-xs font-extrabold uppercase tracking-wider text-[#52615f]">Expressions to enter</p>
                    <ol className="mt-2 space-y-2">
                      {active.desmosExpressions.map((expression, index) => (
                        <li key={index} className="flex items-center justify-between gap-2 rounded-lg bg-white/75 px-3 py-2">
                          <code className="break-all text-sm text-ink">{expression}</code>
                          <button
                            type="button"
                            onClick={() => void navigator.clipboard?.writeText(expression)}
                            className="shrink-0 rounded-md border border-line px-2 py-1 text-xs font-bold text-lapis hover:bg-papyrus"
                          >
                            Copy
                          </button>
                        </li>
                      ))}
                    </ol>
                  </div>
                </section>
              ) : null}
            </article>
          </Reveal>

          <Reveal delay={70}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => goToQuestion(currentIndex - 1)}
                disabled={currentIndex === 0}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-[#fff9ed]/75 px-4 text-sm font-bold text-ink hover:border-gold disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ArrowLeft className="size-4" aria-hidden="true" /> Previous
              </button>
              <span className="text-xs font-semibold text-muted">Saved on this device</span>
              <button
                type="button"
                onClick={() => goToQuestion(currentIndex + 1)}
                disabled={currentIndex === filteredQuestions.length - 1}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-bold text-white hover:bg-lapis disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next question <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>

        <Reveal delay={120} className="min-w-0 xl:sticky xl:top-28">
          {record && showDesmos ? (
            <DesmosPane
              questionId={active.id}
              solutionExpressions={active.desmosExpressions}
              solutionSteps={active.desmosSteps}
            />
          ) : (
            <section className="extreme-guide-panel rounded-2xl p-5 shadow-card">
              <span className="inline-flex size-11 items-center justify-center rounded-xl border border-[#bd914d]/35 bg-[#f1e4ca] text-[#8d6b35]">
                <Trophy className="size-5" aria-hidden="true" />
              </span>
              <p className="eyebrow mt-4">A tougher standard</p>
              <h2 className="mt-2 font-display text-xl text-ink">Think first. Graph second.</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Try the question without help. After you submit, reveal the full reasoning and then open the Desmos walkthrough. Use the calculator to verify the structure, not just to guess an answer.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <div className="rounded-xl border border-line bg-white/65 p-3">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-muted">Current set</p>
                  <p className="mt-1 font-display text-2xl text-ink">{filteredQuestions.length}</p>
                </div>
                <div className="rounded-xl border border-line bg-white/65 p-3">
                  <p className="text-[10px] font-extrabold uppercase tracking-wider text-muted">Correct so far</p>
                  <p className="mt-1 font-display text-2xl text-ink">{correctCount}</p>
                </div>
              </div>
            </section>
          )}
        </Reveal>
      </div>

      <Reveal delay={150}>
        <section className="rounded-2xl border border-[#bd914d]/30 bg-[#fff9ed]/75 p-5 sm:p-7">
          <p className="eyebrow">More practice from the source</p>
          <h2 className="mt-2 font-display text-2xl text-ink">Explore Aniko’s original challenge sets</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
            These links open Aniko’s own materials. The questions on this page are original practice inspired by the same SAT Math domains, not copied from those sets.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            <li><a className="font-semibold text-lapis underline underline-offset-4" href="https://www.aniko.ai/free-resources/sat/math/challenges/200-super-hard-sat-math-questions" target="_blank" rel="noreferrer">200 Super-Hard SAT Math Questions</a></li>
            <li><a className="font-semibold text-lapis underline underline-offset-4" href="https://www.aniko.ai/free-resources/sat/math/challenges/50-super-hard-sat-problem-solving-data-analysis-questions" target="_blank" rel="noreferrer">50 Problem Solving & Data Analysis Questions</a></li>
            <li><a className="font-semibold text-lapis underline underline-offset-4" href="https://www.aniko.ai/free-resources/sat/math/challenges/25-super-hard-sat-advanced-math-questions" target="_blank" rel="noreferrer">25 Advanced Math Questions</a></li>
            <li><a className="font-semibold text-lapis underline underline-offset-4" href="https://www.aniko.ai/free-resources/sat/math/challenges/25-super-hard-sat-geometry-trigonometry-questions" target="_blank" rel="noreferrer">25 Geometry & Trigonometry Questions</a></li>
          </ul>
        </section>
      </Reveal>
    </div>
  );
}
