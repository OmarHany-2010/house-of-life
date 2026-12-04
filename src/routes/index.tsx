import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { clearLearnerIdentity, getLearnerIdentity, saveLearnerName, type LearnerIdentity } from "@/lib/learner";
import { ArrowDownRight, ArrowRight, ChartColumn, Compass, Flame, Landmark, LockKeyhole, Sigma, Spline, Sparkles, Trophy } from "lucide-react";
import { domains, questions, questionsIn } from "@/data/questions";
import { Reveal } from "@/components/reveal";
import { useDesk } from "@/lib/desk";

export const Route = createFileRoute("/")({ component: Home });

const icons = {
  algebra: Sigma,
  advanced: Spline,
  "problem-solving": ChartColumn,
  geometry: Compass,
  extreme: Flame,
} as const;

const hallNumbers: Record<string, string> = {
  algebra: "01",
  advanced: "02",
  "problem-solving": "03",
  geometry: "04",
  extreme: "05",
};

function Home() {
  const [learner, setLearner] = useState<LearnerIdentity | null>(null);
  const [learnerName, setLearnerName] = useState("");
  const [joinStatus, setJoinStatus] = useState("");
  const [identityReady, setIdentityReady] = useState(false);
  const [leaderboardEntries, setLeaderboardEntries] = useState<{ name: string; correctAnswers: number }[]>([]);
  const [leaderboardState, setLeaderboardState] = useState<"loading" | "ready" | "unavailable">("loading");
  const [eraseDialogOpen, setEraseDialogOpen] = useState(false);
  const [eraseBusy, setEraseBusy] = useState(false);
  const [eraseStatus, setEraseStatus] = useState("");
  const [progressSyncStatus, setProgressSyncStatus] = useState("");

  useEffect(() => {
    const savedIdentity = getLearnerIdentity();
    setLearner(savedIdentity);
    setIdentityReady(true);
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadLeaderboard() {
      try {
        const response = await fetch("/api/leaderboard");
        const data = await response.json() as {
          ready?: boolean;
          entries?: { name: string; correctAnswers: number }[];
        };
        if (!response.ok || data.ready !== true) throw new Error("Leaderboard is not ready.");
        if (!cancelled) {
          setLeaderboardEntries(Array.isArray(data.entries) ? data.entries : []);
          setLeaderboardState("ready");
        }
      } catch {
        if (!cancelled) setLeaderboardState("unavailable");
      }
    }

    void loadLeaderboard();
    const interval = window.setInterval(() => void loadLeaderboard(), 60000);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
    };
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
      const result = await response.json() as { leaderboardReady?: boolean };
      if (!response.ok) throw new Error("Check-in failed");
      setJoinStatus(result.leaderboardReady === true
        ? "You are checked in."
        : "Your check-in is saved, but the public leaderboard is not available yet.");
    } catch {
      setJoinStatus("Your name is saved on this device, but check-in could not reach the host. Try refreshing.");
    }
  }

  const attempts = useDesk((state) => state.attempts);
  const hydrated = useDesk((state) => state.hydrated);
  const clearProgress = useDesk((state) => state.clearProgress);

  useEffect(() => {
    if (!hydrated || !learner) return;
    const savedAnswers = Object.entries(attempts)
      .map(([questionId, attempt]) => ({
        questionId,
        choice: attempt.choice,
        attemptNumber: Math.max(1, Math.min(20, Number(attempt.tries ?? 1))),
      }))
      .filter((answer) => typeof answer.choice === "string" && answer.choice.trim().length > 0);
    if (!savedAnswers.length) return;

    let cancelled = false;
    async function syncSavedProgress() {
      setProgressSyncStatus("Checking locally saved answers…");
      const response = await fetch("/api/sync-progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: learner!.sessionId,
          name: learner!.name,
          answers: savedAnswers,
        }),
      });
      const data = await response.json() as {
        error?: string;
        syncedQuestions?: number;
        skippedQuestions?: number;
      };
      if (!response.ok) throw new Error(data.error || "Could not sync saved progress.");
      if (cancelled) return;
      const synced = Number(data.syncedQuestions ?? 0);
      const skipped = Number(data.skippedQuestions ?? 0);
      setProgressSyncStatus(
        synced > 0
          ? `Synced ${synced} saved question records to the host dashboard.${skipped ? ` ${skipped} unavailable records were skipped.` : ""}`
          : "Your saved progress is already up to date.",
      );
    }

    void syncSavedProgress().catch((error: unknown) => {
      if (!cancelled) {
        setProgressSyncStatus(error instanceof Error
          ? `Saved progress could not sync: ${error.message}`
          : "Saved progress could not sync. Please try again.");
      }
    });
    return () => { cancelled = true; };
  }, [attempts, hydrated, learner?.sessionId, learner?.name]);

  const solved = questions.filter((question) => attempts[question.id]?.correct).length;
  const tried = questions.filter((question) => attempts[question.id]).length;

  async function eraseMyProgress() {
    setEraseBusy(true);
    setEraseStatus("");
    try {
      if (learner) {
        const response = await fetch("/api/erase-progress", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId: learner.sessionId }),
        });
        if (!response.ok) {
          const result = await response.json().catch(() => ({})) as { error?: string };
          throw new Error(result.error || "Could not erase your saved progress. Please try again.");
        }
      }
      clearProgress();
      clearLearnerIdentity();
      setLearner(null);
      setLearnerName("");
      setEraseDialogOpen(false);
      setEraseStatus("Your learner record and saved progress have been erased. Enter a display name to join again.");
    } catch (error) {
      setEraseStatus(error instanceof Error ? error.message : "Could not erase your saved progress. Please try again.");
    } finally {
      setEraseBusy(false);
    }
  }

  return (
    <div className="space-y-10 sm:space-y-14">
      {progressSyncStatus ? (
        <p role="status" className="rounded-xl border border-[#bd914d]/30 bg-papyrus/70 px-4 py-3 text-sm text-muted">
          {progressSyncStatus}
        </p>
      ) : null}
      {eraseDialogOpen ? (
        <div className="fixed inset-0 z-[60] grid place-items-center bg-[#0c202c]/85 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="erase-progress-title" aria-describedby="erase-progress-description">
          <div className="egyptian-panel w-full max-w-md p-6 shadow-2xl sm:p-8">
            <p className="eyebrow">Permanent action</p>
            <h2 id="erase-progress-title" className="mt-2 font-display text-2xl text-ink">Erase your progress?</h2>
            <p id="erase-progress-description" className="mt-3 text-sm leading-relaxed text-muted">
              This permanently deletes your learner record, display name, saved practice attempts, answers, scores, timings, and leaderboard activity. It will not delete course content or anyone else’s records. You’ll return to the first-time welcome screen and can join again with a new display name.
            </p>
            <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button type="button" disabled={eraseBusy} className="inline-flex min-h-11 items-center justify-center rounded-full border border-line px-5 text-sm font-semibold text-muted transition-colors hover:bg-papyrus disabled:opacity-50" onClick={() => setEraseDialogOpen(false)}>
                Keep my progress
              </button>
              <button type="button" disabled={eraseBusy} className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#8f3028] px-5 text-sm font-bold text-white transition-colors hover:bg-[#71251f] disabled:opacity-50" onClick={() => void eraseMyProgress()}>
                {eraseBusy ? "Erasing…" : "Yes, erase my progress"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
      {identityReady && !learner ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#0c202c]/85 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="learner-checkin-title">
          <div className="egyptian-panel w-full max-w-md p-6 shadow-2xl sm:p-8">
            <div className="brand-mark"><Landmark className="size-5" aria-hidden="true" /></div>
            <p className="mt-5 eyebrow">Mastering SAT with Omar · learner check-in</p>
            <h2 id="learner-checkin-title" className="mt-2 font-display text-3xl text-ink">Welcome to practice</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">Choose a display name so your practice activity can appear in the host dashboard. Please do not enter your email, phone number, or other private information.</p>
            {eraseStatus ? <p className="mt-3 rounded-xl border border-[#438b83]/30 bg-[#438b83]/10 p-3 text-sm text-ink" role="status">{eraseStatus}</p> : null}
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
              <p className="rounded-xl border border-[#bd914d]/30 bg-papyrus/60 p-3 text-sm leading-relaxed text-muted">
                If you reach the public top five, your display name will appear there. Multi-word names show as your first name and last initial; a one-word name shows as entered. Use a nickname if you prefer, and do not enter private information.
              </p>
              <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#102633] px-4 text-sm font-bold text-[#fff7e8] transition-colors hover:bg-[#1f526d]">
                Begin practice <ArrowRight className="size-4" aria-hidden="true" />
              </button>
            </form>
            {joinStatus ? <p role="status" className="mt-3 text-sm text-muted">{joinStatus}</p> : null}
            <p className="mt-5 border-t border-line pt-4 text-xs leading-relaxed text-muted">A display name is all you need. No email address or phone number is required.</p>
          </div>
        </div>
      ) : null}

      <Reveal delay={20}>
        <section className="leaderboard-card rounded-2xl p-5 shadow-card sm:p-6" aria-labelledby="leaderboard-title">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Community honours</p>
              <h2 id="leaderboard-title" className="mt-1 section-heading text-2xl sm:text-3xl">Top five learners</h2>
              <p className="mt-2 text-sm text-muted">Ranked by the number of different questions answered correctly.</p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#bd914d]/35 bg-[#f1e4ca] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#785b2e]">
              <Trophy className="size-4" aria-hidden="true" /> Leaderboard
            </span>
          </div>

          <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-[#bd914d]/40 bg-gradient-to-r from-[#102633] via-[#173f59] to-[#1f526d] p-5 text-[#fff8e9] shadow-md sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[.2em] text-[#dfbd82]">The race is on</p>
              <h3 className="mt-1 font-display text-xl font-semibold sm:text-2xl">Get your seat in the Top 5!</h3>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-white/75">
                Five places. One leaderboard. Solve different questions correctly, climb the ranks, and make your mark.
              </p>
            </div>
            <a
              href="#five-halls"
              className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#d8b574] px-5 text-sm font-extrabold text-[#152c39] transition-all hover:-translate-y-0.5 hover:bg-[#efd39e]"
            >
              Start your climb <ArrowRight className="size-4" aria-hidden="true" />
            </a>
          </div>

          {leaderboardEntries.length > 0 ? (
            <ol className="mt-5 grid gap-2">
              {leaderboardEntries.map((entry, index) => (
                <li key={`${entry.name}-${index}`} className="leaderboard-row flex items-center gap-3 rounded-xl px-3 py-3 sm:px-4">
                  <span className="leaderboard-rank" aria-label={`Rank ${index + 1}`}>{String(index + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1 truncate font-semibold text-ink">{entry.name}</span>
                  <span className="shrink-0 text-sm font-bold tabular-nums text-[#1f526d]">{entry.correctAnswers} correct</span>
                </li>
              ))}
            </ol>
          ) : (
            <p className="mt-5 rounded-xl border border-line bg-white/55 px-4 py-4 text-sm text-muted" role="status">
              {leaderboardState === "loading"
                ? "Loading the leaderboard…"
                : leaderboardState === "unavailable"
                  ? "The leaderboard is being set up. Please check back soon."
                  : "No learners have qualified yet. The top five will appear as learners answer questions correctly."}
            </p>
          )}
        </section>
      </Reveal>

      <Reveal>
        <section className="home-hero grid gap-8 rounded-[1.5rem] p-6 sm:p-9 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:gap-10 lg:p-12">
          <div className="relative z-10 space-y-6">
            <div className="home-kicker">A smarter way to master SAT Math</div>
            <div className="space-y-4">
              <h1 className="max-w-3xl font-display text-[2.45rem] font-semibold leading-[1.13] tracking-[-.045em] text-[#fff8e9] sm:text-4xl lg:text-[3.65rem]">
                Mastering SAT<br />
                <span className="text-[#dfbd82]">with Omar.</span>
              </h1>
              <div className="gold-rule" />
              <p className="max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
                Your place to master SAT Math. Enter five halls of carefully structured practice, sharpen your Desmos instincts, and measure every step of your progress.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to="/practice/$domain"
                params={{ domain: "algebra" }}
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#d8b574] px-6 text-sm font-extrabold text-[#152c39] shadow-lg shadow-black/15 transition-all hover:-translate-y-1 hover:bg-[#efd39e]"
              >
                Enter the first hall <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                to="/moves"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/25 px-5 text-sm font-bold text-[#fff8e9] transition-colors hover:bg-white/10"
              >
                Explore Desmos guide <ArrowDownRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 border-t border-white/15 pt-5 text-xs font-semibold uppercase tracking-[.15em] text-white/55">
              <span className="inline-flex items-center gap-2"><Sparkles className="size-3.5 text-[#d8b574]" /> Original practice</span>
              <span className="inline-flex items-center gap-2"><LockKeyhole className="size-3.5 text-[#d8b574]" /> Learner progress</span>
            </div>
          </div>

          <div className="relative z-10">
            <div className="hero-architecture">
              <div className="hero-sun" aria-hidden="true" />
              <div className="hero-pyramid" aria-hidden="true" />
              <div className="absolute left-5 top-5 text-[10px] font-bold uppercase tracking-[.22em] text-[#e2c48d]/70">Per Ankh</div>
              <div className="absolute right-5 top-5 text-[10px] font-bold uppercase tracking-[.22em] text-[#e2c48d]/70">Knowledge · Wisdom</div>
              <div className="hero-caption">Practice with purpose · Progress with confidence</div>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal delay={70}>
        <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="home-stat">
            <p className="eyebrow">The collection</p>
            <p className="mt-2 font-display text-3xl tabular-nums text-ink sm:text-4xl">{questions.length}</p>
            <p className="mt-1 text-sm text-muted">Practice questions</p>
          </div>
          <div className="home-stat">
            <p className="eyebrow">The curriculum</p>
            <p className="mt-2 font-display text-3xl tabular-nums text-ink sm:text-4xl">05</p>
            <p className="mt-1 text-sm text-muted">Dedicated halls</p>
          </div>
          <div className="home-stat">
            <p className="eyebrow">Your progress</p>
            <p className="mt-2 font-display text-3xl tabular-nums text-ink sm:text-4xl">{solved}</p>
            <p className="mt-1 text-sm text-muted">Correct answers</p>
          </div>
          <div className="home-stat">
            <p className="eyebrow">In motion</p>
            <p className="mt-2 font-display text-3xl tabular-nums text-ink sm:text-4xl">{tried}</p>
            <p className="mt-1 text-sm text-muted">Questions attempted</p>
          </div>
        </section>
      </Reveal>

      <Reveal delay={110}>
        <section className="flex flex-col gap-4 rounded-2xl border border-[#173f59]/20 bg-[#fff9ed]/75 p-5 shadow-card sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-4">
            <span className="brand-mark shrink-0"><Landmark className="size-5" aria-hidden="true" /></span>
            <div>
              <p className="eyebrow">Your learner record</p>
              {learner ? (
                <p className="mt-1 text-sm leading-relaxed text-ink">Welcome back, <strong>{learner.name}</strong>. Your saved attempts and practice timings are ready.</p>
              ) : (
                <p className="mt-1 text-sm leading-relaxed text-muted">Enter a display name before you start so the host can follow your practice progress.</p>
              )}
              <p className="mt-2 text-xs text-muted">No email address or phone number is needed.</p>
              {learner ? (
                <p className="mt-3 text-xs leading-relaxed text-muted">
                  If you reach the public top five, your display name will appear there. Multi-word names show as your first name and last initial; a one-word name shows as entered.
                </p>
              ) : null}
              {joinStatus ? <p className="mt-2 text-xs text-muted" role="status">{joinStatus}</p> : null}
              {eraseStatus ? <p className="mt-2 text-xs text-muted" role="status">{eraseStatus}</p> : null}
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            {learner ? (
              <button type="button" className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm font-semibold text-lapis transition-colors hover:bg-papyrus" onClick={() => { setLearnerName(learner.name); setLearner(null); }}>
                Change display name
              </button>
            ) : (
              <button type="button" className="inline-flex min-h-10 items-center rounded-full bg-[#102633] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1f526d]" onClick={() => { setLearnerName(""); setLearner(null); }}>
                Join the session
              </button>
            )}
            <button type="button" className="inline-flex min-h-10 items-center rounded-full border border-[#8f3028]/40 px-4 text-sm font-semibold text-[#8f3028] transition-colors hover:bg-[#8f3028]/5" onClick={() => { setEraseStatus(""); setEraseDialogOpen(true); }}>
              Erase my progress
            </button>
          </div>
        </section>
      </Reveal>

      <Reveal delay={130}>
        <section id="five-halls" className="scroll-mt-6 space-y-3">
          <p className="eyebrow">Choose your discipline</p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="section-heading text-3xl sm:text-4xl">Five halls. One goal.</h2>
            <p className="max-w-md text-sm leading-relaxed text-muted">Each hall has its own question sequence, progress record, and practice timer. Start anywhere and return whenever you like.</p>
          </div>
        </section>
      </Reveal>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {domains.map((domain, index) => {
          const Icon = icons[domain.id];
          const set = questionsIn(domain.id);
          const done = set.filter((question) => attempts[question.id]?.correct).length;
          return (
            <Reveal key={domain.id} delay={index * 65} className="h-full">
              <Link
                to="/practice/$domain"
                params={{ domain: domain.id }}
                className="hall-card group h-full"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex size-12 items-center justify-center rounded-xl border border-[#b88b43]/30 bg-[#efe2c7] text-[#1f526d] transition-colors group-hover:bg-[#173f59] group-hover:text-[#fff9ed]">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="hall-index">{hallNumbers[domain.id]}</span>
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-[#142633]">{domain.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{domain.blurb}</p>
                <div className="mt-6 border-t border-[#d8c8a8] pt-4">
                  <div className="mb-3 flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold uppercase tracking-[.15em] text-[#8d6b35]">Your progress</span>
                    <span className="font-bold tabular-nums text-[#142633]">{done} / {set.length}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#ded2ba]">
                    <div className="h-full rounded-full bg-gradient-to-r from-[#438b83] to-[#bd914d]" style={{ width: `${set.length ? (done / set.length) * 100 : 0}%` }} />
                  </div>
                  <div className="mt-4 flex items-center justify-between text-sm font-bold text-[#1f526d]">
                    <span>Enter hall</span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            </Reveal>
          );
        })}
      </section>
    </div>
  );
}
