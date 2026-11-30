import { env, readBody, sendError, supabaseFetch, type ApiRequest, type ApiResponse } from "../server/shared.js";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") return sendError(res, 405, "Method not allowed.");
  try {
    env("HOST_ACCESS_CODE");
    const body = readBody(req);
    const sessionId = typeof body.sessionId === "string" ? body.sessionId : "";
    const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
    const leaderboardOptIn = body.leaderboardOptIn === true;
    if (!uuidPattern.test(sessionId) || name.length < 2 || name.length > 60 || !/^[\p{L}\p{M} .'-]+$/u.test(name)) {
      return sendError(res, 400, "Please enter a valid display name.");
    }
    const path = "learners?on_conflict=session_id";
    const headers = { Prefer: "resolution=merge-duplicates,return=minimal" };
    const response = await supabaseFetch(path, {
      method: "POST",
      headers,
      body: JSON.stringify({
        session_id: sessionId,
        display_name: name,
        leaderboard_opt_in: leaderboardOptIn,
        last_seen: new Date().toISOString(),
      }),
    });

    if (response.ok) return res.status(200).json({ ok: true, leaderboardReady: true, leaderboardOptIn });

    // Keep normal learner check-in working if the one-time leaderboard migration
    // has not been run yet. In that case the opt-in cannot be saved until setup.
    const fallback = await supabaseFetch(path, {
      method: "POST",
      headers,
      body: JSON.stringify({
        session_id: sessionId,
        display_name: name,
        last_seen: new Date().toISOString(),
      }),
    });
    if (!fallback.ok) return sendError(res, 502, "Could not register this learner.");
    return res.status(200).json({
      ok: true,
      leaderboardReady: false,
      message: "Learner check-in saved. The leaderboard database setup is still required.",
    });
  } catch {
    return sendError(res, 500, "Learner check-in is not configured correctly yet.");
  }
}
