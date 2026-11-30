import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getLearnerIdentity, saveLearnerName, type LearnerIdentity } from "@/lib/learner";
import { ArrowRight, ChartColumn, Compass, Landmark, Sigma, Spline } from "lucide-react";
import { domains, questions, questionsIn } from "@/data/questions";
import { Reveal } from "@/components/reveal";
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
    <div className="space-y-7 sm:space-y-9">
      {identityReady && !learner ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#102636]/80 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="learner-checkin-title">
          <div className="egyptian-panel w-full max-w-md p-6 shadow-2xl sm:p-8">
            <div className="flex size-12 items-center justify-center rounded-xl bg-papyrus text-gold">
              <Landmark className="size-6" aria-hidden="true" />
            </div>
            <p className="mt-5 eyebrow">Welcome to House of Life</p>
            <h2 id="learner-checkin-title" className="mt-2 font-display text-3xl text-ink">Before you begin…</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">Enter a display name so your practice activity can appear in the host dashboard. Please do not enter your email, phone number, or other private information.</p>
            <form className="mt-6 space-y-3" onSubmit={joinPractice}>
              <label className="block text-sm font-semibold text-ink">
                Your display name
                <input
                  autoFocus
                  required
                  minLength={2}
                  maxLength={60}
                  value={learnerName}
                  onChange={(event) => setLearnerName(event.target.value)}
                  autoComplete="nickname"
                  className="mt-2 h-12 w-full rounded-xl border border-line bg-white px-4 text-base text-ink shadow-inner"
                  placeholder="Enter your name"
                />
              </label>
              <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink px-4 text-sm font-bold text-papyrus shadow-sm transition-colors hover:bg-lapis">
                Join practice <ArrowRight className="ml-2 size-4" aria-hidden="true" />
              </button>
            </form>
            {joinStatus ? <p role="status" className="mt-3 text-sm text-muted">{joinStatus}</p> : null}
            <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">Your display name and practice activity are used for this learning session. No email address is needed.</p>
          </div>
        </div>
      ) : null}

      <Reveal>
        <section className="rounded-2xl border border-line bg-sheet/80 p-4 shadow-card sm:rounded-2xl sm:p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-papyrus text-gold">
                <Landmark className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow">Learner check-in</p>
                {learner ? (
                  <p className="mt-1 text-sm leading-relaxed text-ink">Welcome, <strong>{learner.name}</strong>. Your practice activity will be recorded for the session host.</p>
                ) : (
                  <p className="mt-1 text-sm leading-relaxed text-muted">A quick check-in is required before you start practising. Enter your display name in the welcome pop-up.</p>
                )}
              </div>
            </div>
            {learner ? (
              <button type="button" className="min-h-10 rounded-full px-3 text-sm font-semibold text-lapis transition-colors hover:bg-papyrus" onClick={() => { setLearnerName(learner.name); setLearner(null); }}>
                Change name
              </button>
            ) : null}
          </div>
          <p className="mt-3 pl-[3.25rem] text-xs leading-relaxed text-muted">Only the display name you enter and your practice answers are recorded. You do not need to enter an email address.</p>
          {joinStatus ? <p className="mt-2 text-xs text-muted" role="status">{joinStatus}</p> : null}
        </section>
      </Reveal>

      <Reveal delay={70}>
        <section className="hero-surface grid gap-7 rounded-[1.5rem] p-6 shadow-panel sm:p-8 lg:grid-cols-5 lg:items-center lg:gap-8 lg:p-10">
          <div className="relative z-10 space-y-5 lg:col-span-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#dfc184]/30 bg-white/10 px-3 py-1.5">
              <span className="size-1.5 rounded-full bg-[#dfc184]" aria-hidden="true" />
              <p className="text-[11px] font-bold uppercase tracking-[.22em] text-[#e5cf9e]">Per Ankh · The House of Life</p>
            </div>
            <h1 className="max-w-3xl font-display text-3xl leading-tight text-white sm:text-4xl lg:text-[2.7rem]">
              A sharper way to master SAT Math.
            </h1>
            <p className="max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {questions.length} original problems across four focused halls. Build confidence from warm-up practice to hard challenges, with a graphing calculator beside every question.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/practice/$domain"
                params={{ domain: "algebra" }}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#e4c17e] px-5 text-sm font-bold text-[#182b38] shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#f1d99f]"
              >
                Enter the algebra hall <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                to="/moves"
                className="inline-flex min-h-12 items-center rounded-full border border-white/25 bg-white/8 px-5 text-sm font-bold text-white transition-colors hover:bg-white/15"
              >
                Explore calculator moves
              </Link>
            </div>
          </div>

          <aside className="relative z-10 rounded-2xl border border-white/15 bg-[#0d2637]/45 p-5 backdrop-blur-sm lg:col-span-2">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-[.2em] text-[#dfc184]">Your learning slate</p>
              <Sigma className="size-5 text-[#dfc184]" aria-hidden="true" />
            </div>
            <p className="mt-4 font-display text-4xl tabular-nums text-white">
              {solved}<span className="text-2xl text-white/45"> / {questions.length}</span>
            </p>
            <p className="mt-1 text-sm text-white/65">answered correctly · {tried} attempted</p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/15">
              <div className="h-full rounded-full bg-gradient-to-r from-[#4e9a93] to-[#e4c17e]" style={{ width: `${questions.length ? (solved / questions.length) * 100 : 0}%` }} />
            </div>
            <button
              type="button"
              className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold text-[#e5cf9e] underline decoration-white/30 underline-offset-4 transition-colors hover:text-white"
              onClick={clearProgress}
            >
              Clear all saved progress
            </button>
          </aside>
        </section>
      </Reveal>

      <Reveal delay={110}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="eyebrow">Choose your path</p>
            <h2 className="mt-2 font-display text-2xl text-ink sm:text-3xl">Four halls of practice</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted">Each hall tracks your completed questions and time spent as you work.</p>
        </div>
      </Reveal>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {domains.map((domain, index) => {
          const Icon = icons[domain.id];
          const set = questionsIn(domain.id);
          const done = set.filter((question) => attempts[question.id]?.correct).length;
          return (
            <Reveal key={domain.id} delay={index * 65} className="h-full">
              <Link
                to="/practice/$domain"
                params={{ domain: domain.id }}
                className="card-lift group flex h-full min-h-64 flex-col rounded-2xl border border-line bg-sheet/90 p-5 shadow-card"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl border border-gold/20 bg-papyrus text-lapis transition-colors group-hover:bg-lapis group-hover:text-white">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-papyrus px-3 py-1.5 font-display text-xs font-semibold tabular-nums text-gold">
                    {done}/{set.length}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl leading-snug text-ink">{domain.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{domain.blurb}</p>
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-lapis">{domain.focus}</span>
                  <ArrowRight className="size-4 shrink-0 text-gold transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            </Reveal>
          );
        })}
      </section>
    </div>
  );
}
