import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getLearnerIdentity, saveLearnerName, type LearnerIdentity } from "@/lib/learner";
import { ArrowDownRight, ArrowRight, ChartColumn, Compass, Flame, Landmark, LockKeyhole, Sigma, Spline, Sparkles, Trophy } from "lucide-react";
import { domains, questions, questionsIn } from "@/data/questions";
import { extremeQuestions } from "@/data/extreme";
import { Reveal } from "@/components/reveal";
import { useDesk } from "@/lib/desk";

export const Route = createFileRoute("/")({ component: Home });

const icons = {
  algebra: Sigma,
  advanced: Spline,
  "problem-solving": ChartColumn,
  geometry: Compass,
} as const;

const hallNumbers: Record<string, string> = {
  algebra: "01",
  advanced: "02",
  "problem-solving": "03",
  geometry: "04",
};

function Home() {
  const [learner, setLearner] = useState<LearnerIdentity | null>(null);
  const [learnerName, setLearnerName] = useState("");
  const [joinStatus, setJoinStatus] = useState("");
  const [identityReady, setIdentityReady] = useState(false);
  const [leaderboardOptIn, setLeaderboardOptIn] = useState(false);
  const [leaderboardEntries, setLeaderboardEntries] = useState<{ name: string; correctAnswers: number }[]>([]);
  const [leaderboardState, setLeaderboardState] = useState<"loading" | "ready" | "unavailable">("loading");

  useEffect(() => {
    const savedIdentity = getLearnerIdentity();
    setLearner(savedIdentity);
    setLeaderboardOptIn(savedIdentity?.leaderboardOptIn ?? false);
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
    const identity = saveLearnerName(cleaned, leaderboardOptIn);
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
      setJoinStatus(leaderboardOptIn && result.leaderboardReady !== true
        ? "You are checked in, but the leaderboard database setup is still required before your opt-in can be saved."
        : "You are checked in. Your leaderboard preference has been saved.");
    } catch {
      setJoinStatus("Your name is saved on this device, but check-in could not reach the host. Try refreshing.");
    }
  }

  async function updateLeaderboardPreference(nextValue: boolean) {
    if (!learner) return;
    setJoinStatus("Updating your leaderboard preference…");
    const updatedIdentity = { ...learner, leaderboardOptIn: nextValue };
    try {
      const response = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedIdentity),
      });
      const result = await response.json() as { leaderboardReady?: boolean };
      if (!response.ok) throw new Error("Preference update failed.");
      if (nextValue && result.leaderboardReady !== true) {
        throw new Error("The leaderboard database setup is not complete yet.");
      }
      saveLearnerName(learner.name, nextValue);
      setLearner(updatedIdentity);
      setLeaderboardOptIn(nextValue);
      setJoinStatus(nextValue
        ? "You are included in the public leaderboard as your first name and last initial."
        : "You are no longer included in the public leaderboard.");
    } catch {
      setJoinStatus("Could not update your leaderboard preference. Please try again.");
    }
  }

  const attempts = useDesk((state) => state.attempts);
  const clearProgress = useDesk((state) => state.clearProgress);
  const solved = questions.filter((question) => attempts[question.id]?.correct).length;
  const tried = questions.filter((question) => attempts[question.id]).length;

  return (
    <div className="space-y-10 sm:space-y-14">
      {identityReady && !learner ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#0c202c]/85 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-labelledby="learner-checkin-title">
          <div className="egyptian-panel w-full max-w-md p-6 shadow-2xl sm:p-8">
            <div className="brand-mark"><Landmark className="size-5" aria-hidden="true" /></div>
            <p className="mt-5 eyebrow">Mastering SAT with Omar · learner check-in</p>
            <h2 id="learner-checkin-title" className="mt-2 font-display text-3xl text-ink">Welcome to practice</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">Choose a display name so your practice activity can appear in the host dashboard. Please do not enter your email, phone number, or other private information.</p>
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
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-line bg-papyrus/60 p-3 text-sm leading-relaxed text-muted">
                <input
                  type="checkbox"
                  checked={leaderboardOptIn}
                  onChange={(event) => setLeaderboardOptIn(event.target.checked)}
                  className="mt-1 size-4 accent-[#173f59]"
                />
                <span>
                  <strong className="text-ink">Include me in the public top five.</strong>
                  Only my first name and last initial will be shown, and I can opt out later.
                </span>
              </label>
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
                  : "No eligible learners yet. The top five will appear as learners opt in and answer questions correctly."}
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
                Your place to master SAT Math. Enter four halls of carefully structured practice, sharpen your Desmos instincts, and measure every step of your progress.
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
            <p className="mt-2 font-display text-3xl tabular-nums text-ink sm:text-4xl">04</p>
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

      <Reveal delay={105}>
        <Link to="/extreme" className="extreme-home-card group flex flex-col gap-5 rounded-2xl p-5 shadow-card transition-all hover:-translate-y-1 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex items-start gap-4">
            <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl border border-[#bd914d]/40 bg-[#f1e4ca] text-[#8d6b35]">
              <Flame className="size-5" aria-hidden="true" />
            </span>
            <div>
              <p className="eyebrow">For your hardest practice</p>
              <h2 className="mt-1 font-display text-2xl text-ink">Extreme Challenge: {extremeQuestions.length} questions</h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">25 questions per SAT Math domain, detailed worked solutions, and a dedicated Desmos walkthrough for every challenge.</p>
            </div>
          </div>
          <span className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#102633] px-5 text-sm font-bold text-white transition-colors group-hover:bg-[#1f526d]">
            Enter the challenge <ArrowRight className="size-4" aria-hidden="true" />
          </span>
        </Link>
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
                <label className="mt-3 flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
                  <input
                    type="checkbox"
                    checked={leaderboardOptIn}
                    onChange={(event) => void updateLeaderboardPreference(event.target.checked)}
                    className="mt-1 size-4 accent-[#173f59]"
                  />
                  <span>Include me in the public top five as my first name and last initial.</span>
                </label>
              ) : null}
              {joinStatus ? <p className="mt-2 text-xs text-muted" role="status">{joinStatus}</p> : null}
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
            <button type="button" className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-sm font-semibold text-muted transition-colors hover:border-[#b88b43] hover:text-ink" onClick={clearProgress}>
              Clear progress
            </button>
          </div>
        </section>
      </Reveal>

      <Reveal delay={130}>
        <section className="space-y-3">
          <p className="eyebrow">Choose your discipline</p>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="section-heading text-3xl sm:text-4xl">Four halls. One goal.</h2>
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
        <Reveal delay={260} className="h-full">
          <Link to="/extreme" className="hall-card group h-full">
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex size-12 items-center justify-center rounded-xl border border-[#b88b43]/30 bg-[#efe2c7] text-[#8d6b35] transition-colors group-hover:bg-[#173f59] group-hover:text-[#fff9ed]">
                <Flame className="size-5" aria-hidden="true" />
              </span>
              <span className="hall-index">{extremeQuestions.length}</span>
            </div>
            <h3 className="mt-6 font-display text-xl font-semibold leading-snug text-[#142633]">Extreme {extremeQuestions.length}</h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">Your original question set: 25 questions in each of the four SAT Math domains, with detailed solutions and Desmos walkthroughs.</p>
            <div className="mt-6 border-t border-[#d8c8a8] pt-4">
              <div className="mb-3 flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold uppercase tracking-[.15em] text-[#8d6b35]">Challenge collection</span>
                <span className="font-bold tabular-nums text-[#142633]">{extremeQuestions.length} questions</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-[#ded2ba]">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-[#438b83] to-[#bd914d]" />
              </div>
              <div className="mt-4 flex items-center justify-between text-sm font-bold text-[#1f526d]">
                <span>Enter challenge</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </div>
          </Link>
        </Reveal>
      </section>
    </div>
  );
}
