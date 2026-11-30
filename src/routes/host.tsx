import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LockKeyhole, RefreshCw, Users } from "lucide-react";
import { Reveal } from "@/components/reveal";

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

  const loadData = useCallback(async (activeToken: string) => {
    const response = await fetch("/api/host-data", {
      headers: { Authorization: "Bearer " + activeToken },
    });
    const data = await readApiResponse(response);
    if (!response.ok) throw new Error(typeof data.error === "string" ? data.error : "Could not load dashboard.");
    setLearners(data.learners ?? []);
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

  const stats = useMemo(() => {
    const correct = attempts.filter((item) => item.correct).length;
    const active = learners.filter((item) => Date.now() - new Date(item.last_seen).getTime() < 120000).length;
    return { total: learners.length, attempts: attempts.length, correct, active };
  }, [learners, attempts]);

  if (!token) {
    return (
      <Reveal className="mx-auto max-w-lg">
      <section className="rounded-2xl border border-line bg-sheet p-6 shadow-panel">
        <div className="mb-4 inline-flex size-12 items-center justify-center rounded-md bg-papyrus text-lapis">
          <LockKeyhole aria-hidden="true" />
        </div>
        <p className="text-sm font-semibold tracking-widest text-gold uppercase">Private area</p>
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
      <section className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Learners", stats.total],
          ["Recent activity", stats.active],
          ["Answer attempts", stats.attempts],
          ["Correct answers", stats.correct],
        ].map(([label, value]) => (
          <div key={label} className="rounded-card border border-line bg-sheet p-4">
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-1 font-display text-3xl text-ink">{value}</p>
          </div>
        ))}
      </section>
      </Reveal>
      <Reveal delay={130}>
      <section className="overflow-hidden rounded-2xl border border-line bg-sheet shadow-card">
        <div className="flex items-center gap-2 border-b border-line p-4">
          <Users className="size-5 text-gold" />
          <h2 className="font-display text-xl text-ink">Learners</h2>
        </div>
        {learners.length === 0 ? (
          <p className="p-5 text-sm text-muted">No learners have joined yet. Share the practice page and ask learners to enter their names.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="bg-papyrus text-muted"><tr><th className="p-3 font-semibold">Name</th><th className="p-3 font-semibold">Attempts</th><th className="p-3 font-semibold">Correct</th><th className="p-3 font-semibold">Accuracy</th><th className="p-3 font-semibold">Last active</th><th className="p-3 font-semibold">Joined</th></tr></thead>
              <tbody>
                {learners.map((learner) => {
                  const mine = attempts.filter((item) => item.session_id === learner.session_id);
                  const correct = mine.filter((item) => item.correct).length;
                  const accuracy = mine.length ? Math.round((correct / mine.length) * 100) : 0;
                  const active = Date.now() - new Date(learner.last_seen).getTime() < 120000;
                  return (
                    <tr key={learner.session_id} className="border-t border-line">
                      <td className="p-3 font-semibold text-ink">{learner.display_name}{active ? <span className="ml-2 rounded-full bg-success-bg px-2 py-1 text-xs text-success-ink">Recent</span> : null}</td>
                      <td className="p-3 text-ink">{mine.length}</td><td className="p-3 text-ink">{correct}</td><td className="p-3 text-ink">{accuracy}%</td>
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
