import { useEffect, useState } from "react";
import { getLearnerIdentity } from "@/lib/learner";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ChevronLeft, ChevronRight, Volume2, VolumeX, X } from "lucide-react";
import { DesmosPane } from "@/components/desmos-pane";
import { QuestionTiming } from "@/components/question-timing";
import { Reveal } from "@/components/reveal";
import { domainById, questionById, questionsIn } from "@/data/questions";
import { getDesmosSolution } from "@/data/desmos-solutions";
import { useDesk } from "@/lib/desk";
import { playAnswerSound } from "@/lib/answer-sounds";

export const Route = createFileRoute("/q/$id")({ component: Problem });

function numericAnswerMatches(input: string, answer: string): boolean {
  const parse = (value: string): number | null => {
    const normalized = value.trim().replace(/[−–]/g, "-").replace(/,/g, "");
    const fraction = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec(normalized);
    if (fraction) {
      const denominator = Number(fraction[2]);
      return denominator === 0 ? null : Number(fraction[1]) / denominator;
    }
    const number = Number(normalized);
    return normalized && Number.isFinite(number) ? number : null;
  };
  const actual = parse(input);
  const expected = parse(answer);
  return actual !== null && expected !== null
    && Math.abs(actual - expected) <= 1e-8 * Math.max(1, Math.abs(expected));
}

function Problem() {
  const { id } = Route.useParams();
  const question = questionById(id);
  const attempt = useDesk((state) => state.attempts[id]);
  const record = useDesk((state) => state.record);
  const clearAttempt = useDesk((state) => state.clearAttempt);
  const activeQuestion = useDesk((state) => state.activeQuestion);
  const startQuestion = useDesk((state) => state.startQuestion);
  const pauseQuestion = useDesk((state) => state.pauseQuestion);
  const stopQuestion = useDesk((state) => state.stopQuestion);
  const markQuestionCompleted = useDesk((state) => state.markQuestionCompleted);
  const questionCompleted = useDesk((state) => state.completedQuestions.includes(id));
  const hydrated = useDesk((state) => state.hydrated);
  const [picked, setPicked] = useState<string | null>(attempt?.choice ?? null);
  const [revealDesmos, setRevealDesmos] = useState(false);
  const [trackingMessage, setTrackingMessage] = useState("");
  const [soundEnabled, setSoundEnabled] = useState(() => {
    try {
      return typeof window === "undefined" || window.localStorage.getItem("sat-answer-sounds") !== "off";
    } catch {
      return true;
    }
  });
  const tries = attempt ? (attempt.tries ?? 1) : 0;
  const retryAvailable = Boolean(attempt && !attempt.correct && tries < 2);
  const locked = Boolean(attempt) && !retryAvailable;
  const hasSelectedAnswer = Boolean(picked?.trim() || attempt?.choice);
  const showFinalAnswer = Boolean(attempt?.correct || revealDesmos);

  useEffect(() => {
    if (!question || !hydrated) return;
    if (!questionCompleted) startQuestion(question.id, question.domain);
    return () => stopQuestion(question.id);
  }, [id, question?.domain, questionCompleted, hydrated, startQuestion, stopQuestion]);

  useEffect(() => {
    setPicked(retryAvailable ? null : attempt?.choice ?? null);
    setRevealDesmos(false);
    setTrackingMessage("");
  }, [id, attempt?.choice, retryAvailable]);

  if (!question) {
    return (
      <div className="egyptian-panel mx-auto max-w-2xl space-y-3 p-6">
        <h1 className="font-display text-3xl">This problem is not in the hall</h1>
        <Link to="/" className="inline-flex min-h-11 items-center font-semibold text-lapis">Return home</Link>
      </div>
    );
  }

  const domain = domainById(question.domain);
  const siblings = questionsIn(question.domain);
  const questionIds = siblings.map((item) => item.id);
  const index = siblings.findIndex((item) => item.id === question.id);
  const prev = index > 0 ? siblings[index - 1] : undefined;
  const next = index < siblings.length - 1 ? siblings[index + 1] : undefined;
  const correctChoice = question.choices.find((choice) => choice.id === question.answer);
  const correctAnswerText = question.responseType === "numeric"
    ? question.answerText ?? question.answer
    : correctChoice ? `${correctChoice.id}. ${correctChoice.text}` : question.answer;
  const desmosExpressions = question.desmosExpressions?.length
    ? question.desmosExpressions
    : getDesmosSolution(question.id);

  async function submit() {
    if (!picked?.trim() || !question || locked) return;
    const submitted = picked.trim();
    const learner = getLearnerIdentity();
    if (!learner) {
      setTrackingMessage("Please return to the main page and join practice with your name before answering.");
      return;
    }

    const clockWasRunning = activeQuestion?.id === question.id && activeQuestion.startedAt !== null;
    const isCorrect = question.responseType === "numeric"
      ? numericAnswerMatches(submitted, question.answer)
      : submitted === question.answer;
    if (soundEnabled) playAnswerSound(isCorrect);
    const attemptNumber = tries + 1;
    stopQuestion(question.id);
    record(question.id, submitted, isCorrect);

    if (isCorrect || attemptNumber >= 2) {
      markQuestionCompleted(question.id);
    } else if (clockWasRunning) {
      startQuestion(question.id, question.domain);
    }

    setTrackingMessage("Saving your answer to the host dashboard…");
    try {
      const response = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: learner.sessionId,
          name: learner.name,
          questionId: question.id,
          choice: submitted,
          correct: isCorrect,
          attemptNumber,
        }),
      });
      const raw = await response.text();
      let result: { error?: string } = {};
      try {
        result = JSON.parse(raw) as { error?: string };
      } catch {
        // Keep a useful fallback if the server returned HTML or plain text.
      }
      if (!response.ok) {
        throw new Error(result.error || `Tracking request failed (HTTP ${response.status}).`);
      }
      setTrackingMessage("Your answer was saved for the host.");
    } catch (error) {
      const detail = error instanceof Error ? error.message : "Unknown server error.";
      setTrackingMessage(`Your answer is saved on this device, but could not be sent to the host: ${detail}`);
    }
  }

  function reopenQuestion() {
    if (!question) return;
    clearAttempt(question.id);
    setRevealDesmos(false);
    startQuestion(question.id, question.domain);
  }

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1.05fr)_minmax(390px,.95fr)]">
      <div className="min-w-0 space-y-4">
        <Reveal>
          <QuestionTiming
            questionId={question.id}
            domainId={question.domain}
            questionNumber={index + 1}
            questionCount={siblings.length}
            questionIds={questionIds}
          />
        </Reveal>

        <Reveal delay={70}>
          <article className="question-card space-y-5 p-5 sm:p-7 lg:p-8">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#c8b58f] pb-5">
              <div>
                <Link to="/practice/$domain" params={{ domain: question.domain }} className="text-sm font-semibold text-lapis transition-colors hover:text-turquoise">
                  {domain?.title} · Back to hall
                </Link>
                <p className="mt-2 eyebrow">Question {index + 1} · {siblings.length}</p>
              </div>
              <span className="rounded-full border border-gold/30 bg-papyrus px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-gold">
                {question.difficulty} · {question.skill}
              </span>
            </div>

            <div className="space-y-3">
                <h1 className="whitespace-pre-line text-xl font-semibold leading-relaxed text-ink sm:text-2xl">{question.stem}</h1>
              {question.lines ? (
                <div className="space-y-1 rounded-xl border border-line bg-papyrus/80 px-4 py-4 font-display text-lg leading-relaxed text-ink">
                  {question.lines.map((line) => <p key={line}>{line}</p>)}
                </div>
              ) : null}
            </div>

            {question.responseType === "numeric" ? (
              <label className="block space-y-2 text-sm font-bold text-ink">
                Numeric answer
                <input
                  type="text"
                  inputMode="decimal"
                  autoComplete="off"
                  aria-label="Enter a numeric answer"
                  value={picked ?? ""}
                  onChange={(event) => setPicked(event.target.value)}
                  disabled={locked}
                  placeholder="Enter a number or fraction"
                  className="min-h-14 w-full rounded-xl border border-line bg-white/75 px-4 text-lg font-medium text-ink outline-none transition focus:border-lapis focus:ring-2 focus:ring-lapis/15 disabled:opacity-60"
                />
              </label>
            ) : (
              <div className="space-y-3" role="radiogroup" aria-label="Answer choices">
                {question.choices.map((choice) => {
                const selected = picked === choice.id;
                const correctChoice = showFinalAnswer && choice.id === question.answer;
                const wrongPick = Boolean(attempt && !attempt.correct && choice.id === attempt.choice);
                return (
                  <button
                    key={choice.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    disabled={locked}
                    onClick={() => setPicked(choice.id)}
                    className={`group flex min-h-14 w-full items-center gap-3 rounded-xl border px-4 py-4 text-left text-base transition-all duration-200 disabled:cursor-default ${
                      correctChoice
                        ? "border-success-border bg-success-bg text-success-ink shadow-sm"
                        : wrongPick
                          ? "border-danger-border bg-danger-bg text-danger-ink shadow-sm"
                          : selected
                            ? "border-gold bg-[#f7edda] text-ink shadow-sm ring-2 ring-gold/15"
                            : "border-line bg-white/55 text-ink hover:border-lapis/45 hover:bg-white"
                    }`}
                  >
                    <span className={`inline-flex size-9 shrink-0 items-center justify-center rounded-lg border font-display text-sm ${
                      selected || correctChoice ? "border-current/30 bg-white/55" : "border-line bg-papyrus"
                    }`}>{choice.id}</span>
                    <span className="min-w-0 flex-1">{choice.text}</span>
                    {correctChoice ? <><span className="ml-auto text-xs font-bold">Correct</span><Check className="size-4 shrink-0" aria-hidden="true" /></> : null}
                    {wrongPick ? <><span className="ml-auto text-xs font-bold">Your answer</span><X className="size-4 shrink-0" aria-hidden="true" /></> : null}
                  </button>
                );
                })}
              </div>
            )}

            <div className="flex flex-wrap gap-2 border-t border-[#c8b58f] pt-5">
              {!locked ? (
                <button
                  type="button"
                  disabled={!picked}
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-5 text-sm font-bold text-papyrus shadow-sm transition-all hover:-translate-y-0.5 hover:bg-lapis disabled:cursor-not-allowed disabled:opacity-40"
                  onClick={submit}
                >
                  {retryAvailable ? "Check second answer" : "Check answer"}
                </button>
              ) : (
                <button
                  type="button"
                  className="inline-flex min-h-12 items-center rounded-full border border-line bg-white/60 px-5 text-sm font-bold text-ink transition-colors hover:border-gold hover:text-lapis"
                  onClick={reopenQuestion}
                >
                  Try again
                </button>
              )}
              <button
                type="button"
                aria-pressed={soundEnabled}
                aria-label={soundEnabled ? "Mute answer sounds" : "Turn on answer sounds"}
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-white/60 px-4 text-sm font-bold text-ink transition-colors hover:border-lapis hover:text-lapis"
                onClick={() => setSoundEnabled((current) => {
                  const next = !current;
                  try {
                    window.localStorage.setItem("sat-answer-sounds", next ? "on" : "off");
                  } catch {
                    // Sound preference remains available for this page if storage is disabled.
                  }
                  return next;
                })}
              >
                {soundEnabled ? <Volume2 className="size-4" aria-hidden="true" /> : <VolumeX className="size-4" aria-hidden="true" />}
                Sound {soundEnabled ? "on" : "off"}
              </button>
              <button
                type="button"
                aria-expanded={revealDesmos}
                disabled={!hasSelectedAnswer || revealDesmos}
                className="inline-flex min-h-12 items-center rounded-full border border-line bg-white/60 px-4 text-sm font-bold text-ink transition-colors enabled:hover:border-lapis enabled:hover:text-lapis disabled:cursor-not-allowed disabled:opacity-50"
                onClick={() => setRevealDesmos(true)}
              >
                {!hasSelectedAnswer
                  ? "Choose an answer to unlock"
                  : revealDesmos
                    ? "Desmos solution revealed"
                    : "Reveal Desmos solution"}
              </button>
              {prev ? (
                <Link to="/q/$id" params={{ id: prev.id }} className="inline-flex min-h-12 items-center gap-1 rounded-full border border-line bg-white/60 px-4 text-sm font-bold text-ink transition-colors hover:border-gold hover:text-lapis">
                  <ChevronLeft className="size-4" aria-hidden="true" /> Previous
                </Link>
              ) : null}
              {next ? (
                <Link to="/q/$id" params={{ id: next.id }} className="inline-flex min-h-12 items-center gap-1 rounded-full border border-line bg-white/60 px-4 text-sm font-bold text-ink transition-colors hover:border-gold hover:text-lapis">
                  Next <ChevronRight className="size-4" aria-hidden="true" />
                </Link>
              ) : null}
            </div>

            {trackingMessage ? <p className="text-xs leading-relaxed text-muted" role="status">{trackingMessage}</p> : null}

            {attempt || revealDesmos ? (
              <div className="space-y-4 border-t border-line pt-4">
                {attempt ? <div className={attempt.correct
                  ? "rounded-xl border border-success-border bg-success-bg px-4 py-3"
                  : "rounded-xl border border-danger-border bg-danger-bg px-4 py-3"}
                >
                  <p className={attempt.correct ? "font-bold text-success-ink" : "font-bold text-danger-ink"}>
                    {attempt.correct
                      ? "Correct — well done."
                      : retryAvailable
                        ? "Not quite. You have one more chance. The correct answer stays hidden until you reveal the solution."
                        : "Not quite. Reveal the solution when you are ready to review it."}
                  </p>
                </div> : <p className="rounded-xl border border-gold/30 bg-papyrus px-4 py-3 text-sm font-semibold text-lapis">Full solution revealed.</p>}
                {revealDesmos ? (
                  <>
                    <div className="space-y-2 rounded-xl border border-line bg-white/70 px-4 py-4">
                      <p className="text-sm font-extrabold text-ink">Correct answer: <span className="font-semibold">{correctAnswerText}</span></p>
                      <p className="whitespace-pre-line text-sm leading-relaxed text-muted">{question.why}</p>
                    </div>
                    <div className="space-y-3 rounded-xl border border-line bg-papyrus/80 p-4">
                      <p className="eyebrow text-lapis">Desmos walkthrough</p>
                      <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink">
                        {question.desmos.map((step) => <li key={step}>{step}</li>)}
                      </ol>
                      <div className="border-t border-line pt-3">
                        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-muted">Expressions used in the walkthrough</p>
                        {desmosExpressions.length ? (
                          <ol className="list-decimal space-y-2 pl-5">
                            {desmosExpressions.map((expression, expressionIndex) => (
                              <li key={expressionIndex}><code className="break-all rounded-md bg-white/80 px-2 py-1 text-sm text-ink">{expression}</code></li>
                            ))}
                          </ol>
                        ) : (
                          <p className="text-sm text-muted">This is a reasoning question; a graphing expression is not needed.</p>
                        )}
                      </div>
                    </div>
                  </>
                ) : null}
              </div>
            ) : (
              <p className="text-sm leading-relaxed text-muted">
                {picked
                  ? "Answer selected. Check it, or reveal the worked explanation and Desmos steps when you are ready."
                  : "Choose an answer to unlock the Desmos reveal button. The correct answer and worked solution stay hidden until you reveal them."}
              </p>
            )}
          </article>
        </Reveal>
      </div>

      <Reveal delay={120} className="min-w-0 xl:sticky xl:top-28">
        <DesmosPane
          questionId={question.id}
          solutionExpressions={revealDesmos ? desmosExpressions : undefined}
          solutionSteps={revealDesmos ? question.desmos : undefined}
          solutionAnswer={revealDesmos ? correctAnswerText : undefined}
        />
      </Reveal>
    </div>
  );
}
