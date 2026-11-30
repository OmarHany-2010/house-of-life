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
    const response = await supabaseFetch("learners?on_conflict=session_id", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({
        session_id: sessionId,
        display_name: name,
        leaderboard_opt_in: leaderboardOptIn,
        last_seen: new Date().toISOString(),
      }),
    });
    if (!response.ok) return sendError(res, 502, "Could not register this learner. The leaderboard database update may not be installed yet.");
    return res.status(200).json({ ok: true, leaderboardOptIn });
  } catch {
    return sendError(res, 500, "Learner check-in is not configured correctly yet.");
  }
}
