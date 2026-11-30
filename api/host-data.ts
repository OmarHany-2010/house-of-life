import { isHostRequest, sendError, supabaseFetch, type ApiRequest, type ApiResponse } from "../server/shared.js";

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "GET") return sendError(res, 405, "Method not allowed.");
  if (!isHostRequest(req)) return sendError(res, 401, "Host session expired. Please sign in again.");
  try {
    const [learnersResponse, attemptsResponse] = await Promise.all([
      supabaseFetch("learners?select=session_id,display_name,started_at,last_seen&order=last_seen.desc&limit=500"),
      supabaseFetch("learner_attempts?select=id,session_id,question_id,choice,correct,attempt_number,created_at&order=created_at.desc&limit=5000"),
    ]);
    if (!learnersResponse.ok || !attemptsResponse.ok) {
      return sendError(res, 502, "Could not load the learner records.");
    }
    const [learners, attempts] = await Promise.all([
      learnersResponse.json(),
      attemptsResponse.json(),
    ]);
    return res.status(200).json({ learners, attempts });
  } catch {
    return sendError(res, 500, "Could not connect to the activity database.");
  }
}
