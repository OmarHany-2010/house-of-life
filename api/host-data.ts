import { isHostRequest, sendError, supabaseFetch, type ApiRequest, type ApiResponse } from "../server/shared.js";

const PAGE_SIZE = 1000;
const PAGE_BATCH_SIZE = 5;
const MAX_PAGES = 100;

async function fetchAllRows<T>(query: string, resource: string): Promise<T[]> {
  const rows: T[] = [];
  for (let pageStart = 0; pageStart < MAX_PAGES; pageStart += PAGE_BATCH_SIZE) {
    const pages = await Promise.all(
      Array.from({ length: PAGE_BATCH_SIZE }, async (_, batchIndex) => {
        const page = pageStart + batchIndex;
        if (page >= MAX_PAGES) return [] as T[];
        const response = await supabaseFetch(`${query}&limit=${PAGE_SIZE}&offset=${page * PAGE_SIZE}`);
        if (!response.ok) throw new Error(`Could not load ${resource} (HTTP ${response.status}).`);
        const result = await response.json() as unknown;
        if (!Array.isArray(result)) throw new Error(`Unexpected ${resource} response.`);
        return result as T[];
      }),
    );

    for (const page of pages) rows.push(...page);
    if (pages.some((page) => page.length < PAGE_SIZE)) return rows;
  }
  throw new Error("Activity records exceed the dashboard's supported limit.");
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "GET") return sendError(res, 405, "Method not allowed.");
  if (!isHostRequest(req)) return sendError(res, 401, "Host session expired. Please sign in again.");
  res.setHeader("Cache-Control", "private, no-store");
  try {
    const [learners, attempts] = await Promise.all([
      fetchAllRows("learners?select=session_id,display_name,started_at,last_seen&order=session_id.asc", "learners"),
      fetchAllRows("learner_attempts?select=id,session_id,question_id,choice,correct,attempt_number,created_at&order=id.asc", "answer attempts"),
    ]);
    return res.status(200).json({ learners, attempts });
  } catch (error) {
    console.error("[api/host-data] Failed to load learner activity:", error);
    return sendError(res, 502, error instanceof Error ? error.message : "Could not load learner records.");
  }
}
