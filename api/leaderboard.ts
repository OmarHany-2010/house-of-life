import { sendError, supabaseFetch, type ApiRequest, type ApiResponse } from "../server/shared.js";
import { keepHighestScorePerName } from "../src/lib/leaderboard.js";

type Candidate = {
  display_name?: unknown;
  correct_answers?: unknown;
};

function publicDisplayName(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value.normalize("NFKC").trim().replace(/\s+/g, " ");
  if (!cleaned || cleaned.length > 60 || !/^[\p{L}\p{M} .’'-]+$/u.test(cleaned)) return null;

  const parts = cleaned.split(" ");
  const firstName = parts[0];
  const firstInitial = Array.from(firstName)[0];
  if (!firstInitial) return null;
  const formattedFirst = firstInitial.toLocaleUpperCase() + firstName.slice(firstInitial.length);
  if (parts.length === 1) return formattedFirst;

  const lastName = parts[parts.length - 1];
  const lastInitial = Array.from(lastName)[0];
  if (!lastInitial) return null;
  return `${formattedFirst} ${lastInitial.toLocaleUpperCase()}.`;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "GET") return sendError(res, 405, "Method not allowed.");
  res.setHeader("Cache-Control", "no-store");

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
        const name = publicDisplayName(candidate.display_name);
        const correctAnswers = Number(candidate.correct_answers);
        if (!name || !Number.isSafeInteger(correctAnswers) || correctAnswers < 1) return null;
        return { name, correctAnswers };
      })
      .filter((entry): entry is { name: string; correctAnswers: number } => entry !== null)
      .sort((a, b) => b.correctAnswers - a.correctAnswers || a.name.localeCompare(b.name));

    const entries = keepHighestScorePerName(ranked)
      .sort((a, b) => b.correctAnswers - a.correctAnswers || a.name.localeCompare(b.name))
      .slice(0, 5);

    return res.status(200).json({ ready: true, entries });
  } catch (error) {
    console.error("[api/leaderboard] Failed to load public leaderboard:", error);
    return sendError(res, 500, "Could not load the leaderboard right now.");
  }
}
