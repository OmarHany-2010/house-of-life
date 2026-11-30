export type LearnerIdentity = {
  sessionId: string;
  name: string;
  leaderboardOptIn: boolean;
};

const STORAGE_KEY = "house-of-life-learner-v1";

export function getLearnerIdentity(): LearnerIdentity | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<LearnerIdentity>;
    if (typeof value.sessionId !== "string" || typeof value.name !== "string") return null;
    return {
      sessionId: value.sessionId,
      name: value.name,
      leaderboardOptIn: value.leaderboardOptIn === true,
    };
  } catch {
    return null;
  }
}

export function saveLearnerName(name: string, leaderboardOptIn?: boolean): LearnerIdentity {
  const cleaned = name.trim().replace(/\s+/g, " ");
  const previous = getLearnerIdentity();
  const identity: LearnerIdentity = {
    sessionId: previous?.sessionId ?? window.crypto.randomUUID(),
    name: cleaned,
    leaderboardOptIn: leaderboardOptIn ?? previous?.leaderboardOptIn ?? false,
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(identity));
  return identity;
}
