import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getLearnerIdentity, saveLearnerName, type LearnerIdentity } from "@/lib/learner";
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
  const [learner, setLearner] = useState<LearnerIdentity | null>(null);
  const [learnerName, setLearnerName] = useState("");
  const [joinStatus, setJoinStatus] = useState("");
  const [identityReady, setIdentityReady] = useState(false);
  useEffect(() => {
    setLearner(getLearnerIdentity());
    setIdentityReady(true);
  }, []);
  async function joinPractice(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleaned = learnerName.trim().replace(/\s+/g, " ");
    if (cleaned.length < 2 || cleaned.length > 60) return;
    const identity = saveLearnerName(cleaned);
    setLearner(identity);
    setJoinStatus("Registering your check-in…");
    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(identity),
      });
      if (!response.ok) throw new Error("Check-in failed");
      setJoinStatus("You are checked in. Your name is visible to the session host.");
    } catch {
      setJoinStatus("Your name is saved on this device, but check-in could not reach the host. Try refreshing.");
    }
  }
  const attempts = useDesk((state) => state.attempts);
  const clearProgress = useDesk((state) => state.clearProgress);
  const solved = questions.filter((question) => attempts[question.id]?.correct).length;
  const tried = questions.filter((question) => attempts[question.id]).length;

  return (
    <div className="space-y-8">
      {identityReady && !learner ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-4" role="dialog" aria-modal="true" aria-labelledby="learner-checkin-title">
          <div className="w-full max-w-md rounded-card border border-line bg-sheet p-6 shadow-2xl">
            <p className="text-sm font-semibold tracking-widest text-gold uppercase">Welcome to House of Life</p>
            <h2 id="learner-checkin-title" className="mt-2 font-display text-3xl text-ink">Before you begin…</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">Enter a display name so your practice activity can appear in the host dashboard. Please do not enter your email, phone number, or other private information.</p>
            <form className="mt-5 space-y-3" onSubmit={joinPractice}>
              <label className="block text-sm font-medium text-ink">Your display name
                <input autoFocus required minLength={2} maxLength={60} value={learnerName} onChange={(event) => setLearnerName(event.target.value)} autoComplete="nickname" className="mt-1 h-12 w-full rounded-md border border-line bg-papyrus px-3 text-base text-ink" placeholder="Enter your name" />
              </label>
              <button type="submit" className="inline-flex h-11 w-full items-center justify-center rounded-md bg-ink px-4 text-sm font-semibold text-papyrus">Join practice</button>
            </form>
            {joinStatus ? <p role="status" className="mt-3 text-sm text-muted">{joinStatus}</p> : null}
          </div>
        </div>
      ) : null}
      <section className="rounded-card border border-line bg-sheet p-5">
        <p className="font-display text-sm tracking-widest text-gold uppercase">Learner check-in</p>
        {learner ? (
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <p className="text-base text-ink">Welcome, <strong>{learner.name}</strong>. Your practice activity will be recorded for the host dashboard.</p>
            <button type="button" className="text-sm font-semibold text-lapis underline" onClick={() => { setLearnerName(learner.name); setLearner(null); }}>Change name</button>
          </div>
        ) : (
          <p className="mt-2 text-sm text-muted">A quick check-in is required before you start practising. Enter your display name in the pop-up.</p>
        )}
        <p className="mt-2 text-xs text-muted">Only the display name you enter and your practice answers are recorded. You do not need to enter an email address.</p>
        {joinStatus ? <p className="mt-2 text-xs text-muted" role="status">{joinStatus}</p> : null}
      </section>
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
