export function normalizeLearnerName(name: string): string {
  return name
    .normalize("NFKC")
    .trim()
    .replace(/\s+/g, " ")
    .replace(/[’‘]/g, "'")
    .replace(/[‐‑‒–—]/g, "-")
    .toLowerCase();
}

export type NameScore = {
  name: string;
  correctAnswers: number;
};

export function keepHighestScorePerName<T extends NameScore>(entries: T[]): T[] {
  const bestByName = new Map<string, T>();
  for (const entry of entries) {
    const key = normalizeLearnerName(entry.name);
    if (!key) continue;
    const previous = bestByName.get(key);
    if (!previous || entry.correctAnswers > previous.correctAnswers) {
      bestByName.set(key, entry);
    }
  }
  return Array.from(bestByName.values());
}
