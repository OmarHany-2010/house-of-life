import { sendError, supabaseFetch, type ApiRequest, type ApiResponse } from "../server/shared.js";
import { keepHighestScorePerName } from "../src/lib/leaderboard.js";

type Candidate = {
  display_name?: unknown;
  correct_answers?: unknown;
};

const placeholderWords = new Set([
  "test", "testing", "tester", "apple", "meow", "random", "fake", "sample",
  "demo", "guest", "user", "anonymous", "anon", "unknown", "asdf", "qwerty",
  "abc", "xyz", "xxx", "admin", "bot", "robot", "student", "learner",
  "teacher", "name", "firstname", "lastname", "first", "last", "nobody",
  "none", "null", "hello", "welcome", "cool", "noob", "banana", "orange",
  "mango", "cat", "dog", "lion", "tiger", "pizza", "foo", "bar", "baz",
  "lol", "haha", "hehe", "whatever", "blue", "sky", "cool", "guy",
]);

function publicDisplayName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const parts = value.normalize("NFKC").trim().replace(/\s+/g, " ").split(" ");
  if (parts.length < 2 || parts.length > 4) return null;

  const validToken = /^[\p{L}\p{M}][\p{L}\p{M}'’\-]*$/u;
  if (!parts.every((part) => part.length >= 2 && validToken.test(part))) return null;

  const normalized = parts.map((part) =>
    part.toLocaleLowerCase().replace(/[’']/g, "").replace(/-/g, ""),
  );
  const fullName = normalized.join(" ");
  if (fullName === "john doe" || fullName === "jane doe") return null;
  if (normalized.some((part) => placeholderWords.has(part))) return null;
  if (normalized.some((part) => /(.)\1{3,}/u.test(part))) return null;

  const firstName = parts[0];
  const lastName = parts[parts.length - 1];
  const firstInitial = Array.from(firstName)[0];
  const lastInitial = Array.from(lastName)[0];
  if (!firstInitial || !lastInitial) return null;

  const formattedFirst = firstInitial.toLocaleUpperCase() + firstName.slice(firstInitial.length);
  return `${formattedFirst} ${lastInitial.toLocaleUpperCase()}.`;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "GET") return sendError(res, 405, "Method not allowed.");
  res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");

  try {
    const candidates: Candidate[] = [];
    const pageSize = 1000;
    for (let pageNumber = 0; pageNumber < 100; pageNumber += 1) {
      const start = pageNumber * pageSize;
      const response = await supabaseFetch("rpc/get_public_leaderboard_candidates", {
        method: "POST",
        headers: { Range: `${start}-${start + pageSize - 1}`, "Range-Unit": "items" },
        body: "{}",
      });
      if (!response.ok) {
        console.error("[api/leaderboard] Database function is unavailable:", response.status, await response.text());
        return res.status(503).json({
          ready: false,
          entries: [],
          message: "The leaderboard is being set up. Please check back soon.",
        });
      }
      const page = await response.json() as unknown;
      if (!Array.isArray(page)) throw new Error("Unexpected leaderboard database response.");
      for (const candidate of page) candidates.push(candidate as Candidate);
      if (page.length < pageSize) break;
      if (pageNumber === 99) throw new Error("Leaderboard has exceeded the supported candidate limit.");
    }

    const ranked = candidates
      .map((candidate) => {
        const name = typeof candidate.display_name === "string" ? candidate.display_name : "";
        const correctAnswers = Number(candidate.correct_answers);
        if (!publicDisplayName(name) || !Number.isSafeInteger(correctAnswers) || correctAnswers < 1) return null;
        return { name, correctAnswers };
      })
      .filter((entry): entry is { name: string; correctAnswers: number } => entry !== null)
      .sort((a, b) => b.correctAnswers - a.correctAnswers || a.name.localeCompare(b.name));
    const entries = keepHighestScorePerName(ranked)
      .map((candidate) => ({ name: publicDisplayName(candidate.name), correctAnswers: candidate.correctAnswers }))
      .filter((entry): entry is { name: string; correctAnswers: number } => entry.name !== null)
      .sort((a, b) => b.correctAnswers - a.correctAnswers || a.name.localeCompare(b.name))
      .slice(0, 5);

    return res.status(200).json({ ready: true, entries });
  } catch (error) {
    console.error("[api/leaderboard] Failed to load public leaderboard:", error);
    return sendError(res, 500, "Could not load the leaderboard right now.");
  }
}
