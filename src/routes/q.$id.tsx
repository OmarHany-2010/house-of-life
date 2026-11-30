import { useEffect, useState } from "react";
import { getLearnerIdentity } from "@/lib/learner";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ChevronLeft, ChevronRight, X } from "lucide-react";
import { DesmosPane } from "@/components/desmos-pane";
import { domainById, questionById, questionsIn } from "@/data/questions";
import { getDesmosSolution } from "@/data/desmos-solutions";
import { useDesk } from "@/lib/desk";

export const Route = createFileRoute("/q/$id")({ component: Problem });

function Problem() {
  const { id } = Route.useParams();
  const question = questionById(id);
  const attempt = useDesk((state) => state.attempts[id]);
  const record = useDesk((state) => state.record);
  const clearAttempt = useDesk((state) => state.clearAttempt);
  const [picked, setPicked] = useState<string | null>(attempt?.choice ?? null);
  const [revealDesmos, setRevealDesmos] = useState(false);
  const [trackingMessage, setTrackingMessage] = useState("");
  const tries = attempt ? (attempt.tries ?? 1) : 0;
  const retryAvailable = Boolean(attempt && !attempt.correct && tries < 2);
  const locked = Boolean(attempt) && !retryAvailable;
  const showFinalAnswer = Boolean(attempt && (attempt.correct || tries >= 2));

  useEffect(() => {
    setPicked(retryAvailable ? null : attempt?.choice ?? null);
    setRevealDesmos(false);
  }, [id, attempt?.choice, retryAvailable]);

  if (!question) {
    return (
      <div className="space-y-3">
        <h1 className="font-display text-3xl">This problem is not in the hall</h1>
        <Link to="/" className="font-semibold text-lapis">Return home</Link>
      </div>
    );
  }

  const domain = domainById(question.domain);
  const siblings = questionsIn(question.domain);
  const index = siblings.findIndex((item) => item.id === question.id);
  const prev = index > 0 ? siblings[index - 1] : undefined;
  const next = index < siblings.length - 1 ? siblings[index + 1] : undefined;

  async function submit() {
    if (!picked || !question || locked) return;
    const learner = getLearnerIdentity();
    if (!learner) {
      setTrackingMessage("Please return to the main page and join practice with your name before answering.");
      return;
    }
    const isCorrect = picked === question.answer;
    const attemptNumber = tries + 1;
    record(question.id, picked, isCorrect);
    setTrackingMessage("Saving your answer to the host dashboard…");
    try {
      const response = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: learner.sessionId, name: learner.name, questionId: question.id, choice: picked, correct: isCorrect, attemptNumber }),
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

  return (
    <div className="grid items-start gap-4 lg:grid-cols-2">
      <article className="space-y-4 rounded-card border border-line bg-sheet p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link to="/practice/$domain" params={{ domain: question.domain }} className="text-sm font-semibold text-lapis">
            {domain?.title} · {index + 1} of {siblings.length}
          </Link>
          <span className="text-sm font-semibold tracking-wide text-gold uppercase">
            {question.skill} · {question.difficulty}
          </span>
        </div>
        <h1 className="text-xl leading-relaxed font-semibold text-ink">{question.stem}</h1>
        {question.lines ? (
          <div className="space-y-1 rounded-md border border-line bg-papyrus px-4 py-3 font-display text-lg">
            {question.lines.map((line) => <p key={line}>{line}</p>)}
          </div>
        ) : null}
        <div className="space-y-2" role="radiogroup" aria-label="Answer choices">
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
                className={`flex min-h-12 w-full items-center gap-3 rounded-md border px-3 py-2 text-left text-base transition-colors ${
                  correctChoice
                    ? "border-success-border bg-success-bg text-success-ink"
                    : wrongPick
                      ? "border-danger-border bg-danger-bg text-danger-ink"
                      : selected
                        ? "border-gold bg-papyrus text-ink"
                        : "border-line bg-sheet text-ink"
                }`}
              >
                <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-line font-display text-sm">{choice.id}</span>
                <span className="flex-1">{choice.text}</span>
                {correctChoice ? <><span className="ml-auto text-xs font-semibold">Correct answer</span><Check className="size-4 shrink-0" aria-hidden="true" /></> : null}
                {wrongPick ? <><span className="ml-auto text-xs font-semibold">Previous answer</span><X className="size-4 shrink-0" aria-hidden="true" /></> : null}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap gap-2">
          {!locked ? (
            <button
              type="button"
              disabled={!picked}
              className="inline-flex h-11 items-center rounded-md bg-ink px-4 text-sm font-semibold text-papyrus disabled:opacity-40"
              onClick={submit}
            >
              {retryAvailable ? "Check second answer" : "Check answer"}
            </button>
          ) : (
            <button
              type="button"
              className="inline-flex h-11 items-center rounded-md border border-line px-4 text-sm font-semibold text-ink"
              onClick={() => clearAttempt(question.id)}
            >
              Try again
            </button>
          )}
          <button
            type="button"
            aria-expanded={revealDesmos}
            disabled={!attempt}
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-line px-4 py-2 text-sm font-semibold text-ink transition-colors enabled:hover:border-lapis enabled:hover:text-lapis disabled:cursor-not-allowed disabled:opacity-40"
            onClick={() => setRevealDesmos((current) => !current)}
          >
            {revealDesmos ? "Hide Desmos solution" : "Reveal Desmos solution"}
          </button>
          {prev ? (
            <Link to="/q/$id" params={{ id: prev.id }} className="inline-flex h-11 items-center gap-1 rounded-md border border-line px-3 text-sm font-semibold text-ink">
              <ChevronLeft className="size-4" aria-hidden="true" /> Previous
            </Link>
          ) : null}
          {next ? (
            <Link to="/q/$id" params={{ id: next.id }} className="inline-flex h-11 items-center gap-1 rounded-md border border-line px-3 text-sm font-semibold text-ink">
              Next <ChevronRight className="size-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>
        {trackingMessage ? <p className="text-xs text-muted" role="status">{trackingMessage}</p> : null}
        {attempt ? (
          <div className="space-y-4 border-t border-line pt-4">
            <div className={attempt.correct ? "rounded-md border border-success-border bg-success-bg px-4 py-3" : "rounded-md border border-danger-border bg-danger-bg px-4 py-3"}>
              <p className={attempt.correct ? "font-semibold text-success-ink" : "font-semibold text-danger-ink"}>
                {attempt.correct
                  ? "Correct — well done."
                  : retryAvailable
                    ? "Not quite. You have one more chance — try a different answer."
                    : "Not quite. Review the correct answer and solution below."}
              </p>
              {showFinalAnswer ? (
                <p className={attempt.correct ? "mt-1 text-sm text-success-ink" : "mt-1 text-sm text-danger-ink"}>{question.why}</p>
              ) : null}
            </div>
            {revealDesmos ? (
              <div className="space-y-3 rounded-md border border-line bg-papyrus p-4">
                <p className="text-sm font-semibold tracking-widest text-lapis uppercase">Desmos walkthrough</p>
                <ol className="list-decimal space-y-1 pl-5 text-sm leading-relaxed text-ink">
                  {question.desmos.map((step) => <li key={step}>{step}</li>)}
                </ol>
                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">Expressions for the calculator</p>
                  {getDesmosSolution(question.id).length ? (
                    <ol className="list-decimal space-y-1 pl-5">
                      {getDesmosSolution(question.id).map((expression, index) => (
                        <li key={index}><code className="break-all rounded bg-sheet px-1.5 py-1 text-sm text-ink">{expression}</code></li>
                      ))}
                    </ol>
                  ) : (
                    <p className="text-sm text-muted">This is a reasoning question; a graphing expression is not needed.</p>
                  )}
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <p className="text-sm text-muted">Choose an answer and check it. The Desmos solution button will unlock after your first attempt.</p>
        )}
      </article>
      <div className="lg:sticky lg:top-4">
        <DesmosPane
          questionId={question.id}
          solutionExpressions={attempt && revealDesmos ? getDesmosSolution(question.id) : undefined}
          solutionSteps={attempt && revealDesmos ? question.desmos : undefined}
        />
      </div>
    </div>
  );
}
