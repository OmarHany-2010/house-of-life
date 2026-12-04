import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LockKeyhole, RefreshCw, Trophy, Users } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { normalizeLearnerName } from "@/lib/leaderboard";

async function readApiResponse(response: Response): Promise<any> {
  const raw = await response.text();
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    const detail = raw.trim().replace(/\s+/g, " ").slice(0, 180);
    throw new Error(detail || `Server returned an unreadable response (${response.status}).`);
  }
}

export const Route = createFileRoute("/host")({ component: HostDashboard });

type Learner = {
  session_id: string;
  display_name: string;
  started_at: string;
  last_seen: string;
};
type Attempt = {
  id: string;
  session_id: string;
  question_id: string;
  choice: string;
  correct: boolean;
  attempt_number: number;
  created_at: string;
};

export function HostDashboard() {
  const [code, setCode] = useState("");
  const [token, setToken] = useState("");
  const [learners, setLearners] = useState<Learner[]>([]);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("");
  const [removingSessionId, setRemovingSessionId] = useState<string | null>(null);

  const loadData = useCallback(async (activeToken: string) => {
    const response = await fetch("/api/host-data", {
      headers: { Authorization: "Bearer " + activeToken },
    });
    const data = await readApiResponse(response);
    if (!response.ok) throw new Error(typeof data.error === "string" ? data.error : "Could not load dashboard.");
    const incomingLearners = Array.isArray(data.learners) ? data.learners as Learner[] : [];
    setLearners([...incomingLearners].sort((a, b) => new Date(b.last_seen).getTime() - new Date(a.last_seen).getTime()));
    setAttempts(data.attempts ?? []);
    setLastUpdated(new Date().toLocaleTimeString());
  }, []);

  useEffect(() => {
    const saved = window.sessionStorage.getItem("house-of-life-host-token");
    if (saved) {
      setToken(saved);
      loadData(saved).catch(() => {
        window.sessionStorage.removeItem("house-of-life-host-token");
        setToken("");
      });
    }
  }, [loadData]);

  useEffect(() => {
    if (!token) return;
    const timer = window.setInterval(() => {
      loadData(token).catch((reason: unknown) => {
        setError(reason instanceof Error ? reason.message : "Refresh failed.");
      });
    }, 20000);
    return () => window.clearInterval(timer);
  }, [token, loadData]);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/host-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(typeof data.error === "string" ? data.error : "Access denied.");
      window.sessionStorage.setItem("house-of-life-host-token", data.token);
      setToken(data.token);
      setCode("");
      await loadData(data.token);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not sign in.");
    } finally {
      setLoading(false);
    }
  }

  function signOut() {
    window.sessionStorage.removeItem("house-of-life-host-token");
    setToken("");
    setLearners([]);
    setAttempts([]);
  }

  async function removeLearner(learner: Learner) {
    const confirmed = window.confirm(
      `Remove “${learner.display_name}”? This permanently deletes the learner record and all associated answer history.`,
    );
    if (!confirmed) return;

    setError("");
    setRemovingSessionId(learner.session_id);
    try {
      const response = await fetch("/api/host-remove-learner", {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ sessionId: learner.session_id }),
      });
      const data = await readApiResponse(response);
      if (!response.ok) throw new Error(typeof data.error === "string" ? data.error : "Could not remove learner.");
      setLearners((current) => current.filter((item) => item.session_id !== learner.session_id));
      setAttempts((current) => current.filter((item) => item.session_id !== learner.session_id));
      setLastUpdated(new Date().toLocaleTimeString());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not remove learner.");
    } finally {
      setRemovingSessionId(null);
    }
  }

  const sessionStats = useMemo(() => {
    const bySession = new Map<string, {
      attemptCount: number;
      attemptedQuestions: Set<string>;
      correctQuestions: Set<string>;
      attemptsByQuestion: Map<string, number>;
    }>();
    for (const attempt of attempts) {
      let stats = bySession.get(attempt.session_id);
      if (!stats) {
        stats = {
          attemptCount: 0,
          attemptedQuestions: new Set(),
          correctQuestions: new Set(),
          attemptsByQuestion: new Map(),
        };
        bySession.set(attempt.session_id, stats);
      }
      stats.attemptedQuestions.add(attempt.question_id);
      stats.attemptsByQuestion.set(
        attempt.question_id,
        Math.max(stats.attemptsByQuestion.get(attempt.question_id) ?? 0, attempt.attempt_number),
      );
      if (attempt.correct) stats.correctQuestions.add(attempt.question_id);
    }
    for (const stats of bySession.values()) {
      stats.attemptCount = Array.from(stats.attemptsByQuestion.values()).reduce((sum, count) => sum + count, 0);
    }
    return bySession;
  }, [attempts]);

  const stats = useMemo(() => {
    const correct = Array.from(sessionStats.values()).reduce((sum, item) => sum + item.correctQuestions.size, 0);
    const active = learners.filter((item) => Date.now() - new Date(item.last_seen).getTime() < 120000).length;
    const totalAttempts = Array.from(sessionStats.values()).reduce((sum, item) => sum + item.attemptCount, 0);
    return { total: learners.length, attempts: totalAttempts, correct, active };
  }, [learners, attempts, sessionStats]);

  const topLearners = useMemo(() => {
    const bestByName = new Map<string, { key: string; name: string; correctAnswers: number; lastSeen: string }>();
    for (const learner of learners) {
      const key = normalizeLearnerName(learner.display_name);
      const correctAnswers = sessionStats.get(learner.session_id)?.correctQuestions.size ?? 0;
      if (!key || correctAnswers < 1) continue;
      const candidate = { key, name: learner.display_name, correctAnswers, lastSeen: learner.last_seen };
      const previous = bestByName.get(key);
      if (!previous || candidate.correctAnswers > previous.correctAnswers
        || (candidate.correctAnswers === previous.correctAnswers
          && new Date(candidate.lastSeen).getTime() > new Date(previous.lastSeen).getTime())) {
        bestByName.set(key, candidate);
      }
    }
    return Array.from(bestByName.values())
      .sort((a, b) => b.correctAnswers - a.correctAnswers || a.name.localeCompare(b.name))
      .slice(0, 5);
  }, [learners, sessionStats]);

  if (!token) {
    return (
      <Reveal className="mx-auto max-w-lg">
      <section className="host-login rounded-2xl border border-line p-6 shadow-panel sm:p-8">
        <div className="brand-mark mb-5">
          <LockKeyhole aria-hidden="true" />
        </div>
        <p className="eyebrow">Private area</p>
        <h1 className="mt-2 font-display text-3xl text-ink">Host Dashboard</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">Enter your private host access code to view learner names and practice activity.</p>
        <form className="mt-5 space-y-3" onSubmit={signIn}>
          <label className="block text-sm font-medium text-ink">Host access code
            <input type="password" autoComplete="current-password" required value={code} onChange={(event) => setCode(event.target.value)} className="mt-1 h-12 w-full rounded-md border border-line bg-papyrus px-3 text-base text-ink" />
          </label>
          <button disabled={loading} className="inline-flex h-11 items-center rounded-md bg-ink px-4 text-sm font-semibold text-papyrus disabled:opacity-50">
            {loading ? "Checking…" : "Unlock dashboard"}
          </button>
        </form>
        {error ? <p role="alert" className="mt-3 text-sm text-danger-ink">{error}</p> : null}
      </section>
      </Reveal>
    );
  }

  return (
    <div className="space-y-6">
      <Reveal>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold tracking-widest text-gold uppercase">Private host area</p>
          <h1 className="mt-1 font-display text-4xl text-ink">Learner activity</h1>
          <p className="mt-2 text-sm text-muted">Automatically refreshes every 20 seconds. Last updated: {lastUpdated || "Loading…"}</p>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => loadData(token).catch((reason) => setError(String(reason)))} className="inline-flex h-11 items-center gap-2 rounded-md border border-line bg-sheet px-3 text-sm font-semibold text-ink"><RefreshCw className="size-4" /> Refresh</button>
          <button type="button" onClick={signOut} className="inline-flex h-11 items-center rounded-md border border-line bg-sheet px-3 text-sm font-semibold text-ink">Lock</button>
        </div>
      </div>
      </Reveal>
      {error ? <p role="alert" className="rounded-md border border-danger-border bg-danger-bg p-3 text-sm text-danger-ink">{error}</p> : null}
      <Reveal delay={70}>
      <section className="host-metrics grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Learners", stats.total],
          ["Recent activity", stats.active],
          ["Answer attempts", stats.attempts],
          ["Correct questions", stats.correct],
        ].map(([label, value]) => (
          <div key={label} className="host-stat rounded-card border border-line bg-sheet p-4">
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-1 font-display text-3xl text-ink">{value}</p>
          </div>
        ))}
      </section>
      </Reveal>
      <Reveal delay={110}>
      <section className="overflow-hidden rounded-2xl border border-line bg-sheet p-5 shadow-card" aria-labelledby="host-leaderboard-title">
        <div className="flex items-start gap-3">
          <Trophy className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
          <div>
            <h2 id="host-leaderboard-title" className="font-display text-xl text-ink">Top five by correctly solved questions</h2>
            <p className="mt-1 text-sm text-muted">Host-only view of all learners. Each question counts once; repeated names keep the higher score.</p>
          </div>
        </div>
        {topLearners.length === 0 ? (
          <p className="mt-4 rounded-xl border border-line bg-papyrus/60 p-4 text-sm text-muted">No learners have correctly solved a question yet.</p>
        ) : (
          <ol className="mt-4 grid gap-2">
            {topLearners.map((learner, index) => (
              <li key={learner.key} className="leaderboard-row flex items-center gap-3 rounded-xl px-3 py-3 sm:px-4">
                <span className="leaderboard-rank" aria-label={`Rank ${index + 1}`}>{String(index + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1 truncate font-semibold text-ink">{learner.name}</span>
                <span className="shrink-0 text-sm font-bold tabular-nums text-[#1f526d]">{learner.correctAnswers} correct</span>
              </li>
            ))}
          </ol>
        )}
      </section>
      </Reveal>
      <Reveal delay={130}>
      <section className="host-table overflow-hidden rounded-2xl border border-line bg-sheet shadow-card">
        <div className="flex items-center gap-2 border-b border-line p-4">
          <Users className="size-5 text-gold" />
          <h2 className="font-display text-xl text-ink">Learners</h2>
        </div>
        {learners.length === 0 ? (
          <p className="p-5 text-sm text-muted">No learners have joined yet. Share the practice page and ask learners to enter their names.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-papyrus text-muted"><tr><th className="p-3 font-semibold">Name</th><th className="p-3 font-semibold">Attempts</th><th className="p-3 font-semibold">Correct questions</th><th className="p-3 font-semibold">Accuracy</th><th className="p-3 font-semibold">Last active</th><th className="p-3 font-semibold">Joined</th></tr></thead>
              <tbody>
                {learners.map((learner) => {
                  const mine = sessionStats.get(learner.session_id);
                  const correct = mine?.correctQuestions.size ?? 0;
                  const accuracy = mine?.attemptedQuestions.size
                    ? Math.round((correct / mine.attemptedQuestions.size) * 100)
                    : 0;
                  const active = Date.now() - new Date(learner.last_seen).getTime() < 120000;
                  return (
                    <tr key={learner.session_id} className="border-t border-line">
                      <td className="p-3 font-semibold text-ink">
                        {learner.display_name}{active ? <span className="ml-2 rounded-full bg-success-bg px-2 py-1 text-xs text-success-ink">Recent</span> : null}
                        <button type="button" onClick={() => void removeLearner(learner)} disabled={removingSessionId !== null} aria-label={`Remove ${learner.display_name} and their answer history`} className="ml-2 inline-flex rounded border border-line px-2 py-1 text-xs font-semibold text-danger-ink transition-colors hover:bg-danger-bg disabled:cursor-not-allowed disabled:opacity-50">
                          {removingSessionId === learner.session_id ? "Removing…" : "Remove"}
                        </button>
                      </td>
                      <td className="p-3 text-ink">{mine?.attemptCount ?? 0}</td><td className="p-3 text-ink">{correct}</td><td className="p-3 text-ink">{accuracy}%</td>
                      <td className="p-3 text-muted">{new Date(learner.last_seen).toLocaleString()}</td><td className="p-3 text-muted">{new Date(learner.started_at).toLocaleDateString()}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
      </Reveal>
      <Reveal delay={190}>
      <section className="overflow-hidden rounded-2xl border border-line bg-sheet shadow-card">
        <div className="border-b border-line p-4"><h2 className="font-display text-xl text-ink">Recent answers</h2></div>
        {attempts.length === 0 ? <p className="p-5 text-sm text-muted">Answers will appear here as learners practise.</p> : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left text-sm">
              <thead className="bg-papyrus text-muted"><tr><th className="p-3 font-semibold">Learner</th><th className="p-3 font-semibold">Question</th><th className="p-3 font-semibold">Choice</th><th className="p-3 font-semibold">Result</th><th className="p-3 font-semibold">Time</th></tr></thead>
              <tbody>{attempts.slice(0, 100).map((attempt) => {
                const learner = learners.find((item) => item.session_id === attempt.session_id);
                return <tr key={attempt.id} className="border-t border-line"><td className="p-3 text-ink">{learner?.display_name ?? "Learner"}</td><td className="p-3 text-ink">{attempt.question_id}</td><td className="p-3 text-ink">{attempt.choice}</td><td className={attempt.correct ? "p-3 font-semibold text-success-ink" : "p-3 font-semibold text-danger-ink"}>{attempt.correct ? "Correct" : "Incorrect"}</td><td className="p-3 text-muted">{new Date(attempt.created_at).toLocaleString()}</td></tr>;
              })}</tbody>
            </table>
          </div>
        )}
      </section>
      </Reveal>
      <p className="text-xs text-muted">Learner names are self-entered and are not identity-verified. Activity is associated with this browser session, not a verified account.</p>
    </div>
  );
}
