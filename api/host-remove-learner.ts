import { isHostRequest, readBody, sendError, supabaseFetch, type ApiRequest, type ApiResponse } from "../server/shared.js";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "DELETE") return sendError(res, 405, "Method not allowed.");
  if (!isHostRequest(req)) return sendError(res, 401, "Host session expired. Please sign in again.");
  res.setHeader("Cache-Control", "private, no-store");

  const sessionId = readBody(req).sessionId;
  if (typeof sessionId !== "string" || !uuidPattern.test(sessionId)) {
    return sendError(res, 400, "Please select a valid learner record.");
  }

  try {
    const response = await supabaseFetch("rpc/remove_learner_session", {
      method: "POST",
      body: JSON.stringify({ p_session_id: sessionId }),
    });
    if (!response.ok) {
      console.error("[api/host-remove-learner] Database removal failed:", response.status, await response.text());
      return sendError(res, 502, "Could not remove this learner. Check that the host-removal database setup has been applied.");
    }
    const removed = await response.json() as unknown;
    if (removed !== true) return sendError(res, 404, "This learner record was not found.");
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("[api/host-remove-learner] Unexpected removal error:", error);
    return sendError(res, 500, "Could not remove this learner right now.");
  }
}
