import { readBody, sendError, supabaseFetch, type ApiRequest, type ApiResponse } from "../server/shared.js";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "DELETE") return sendError(res, 405, "Method not allowed.");
  res.setHeader("Cache-Control", "private, no-store");

  const sessionId = readBody(req).sessionId;
  if (typeof sessionId !== "string" || !uuidPattern.test(sessionId)) {
    return sendError(res, 400, "Please refresh and try again with a valid learner session.");
  }

  try {
    // The existing SECURITY DEFINER RPC is executable only by service_role and
    // deletes the learner row; learner_attempts are removed by the FK cascade.
    const response = await supabaseFetch("rpc/remove_learner_session", {
      method: "POST",
      body: JSON.stringify({ p_session_id: sessionId }),
    });
    if (!response.ok) {
      console.error("[api/erase-progress] Database erase failed:", response.status, await response.text());
      return sendError(res, 502, "Could not erase your saved activity from the learning site. Your local progress was kept; please try again.");
    }

    // Treat an already-empty learner as success without revealing whether the ID exists.
    await response.json().catch(() => null);
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("[api/erase-progress] Unexpected erase error:", error);
    return sendError(res, 500, "Could not erase your saved activity right now. Your local progress was kept; please try again.");
  }
}
