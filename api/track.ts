import { env, readBody, sendError, supabaseFetch, type ApiRequest, type ApiResponse } from "../server/shared.js";
import { questionById } from "../src/data/questions.js";
import { answerMatches } from "../src/lib/answer-matching.js";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") return sendError(res, 405, "Method not allowed.");
  try {
    env("HOST_ACCESS_CODE");
    const body = readBody(req);
    const sessionId = typeof body.sessionId === "string" ? body.sessionId : "";
    const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
    const questionId = typeof body.questionId === "string" ? body.questionId : "";
    const choice = typeof body.choice === "string" ? body.choice.trim() : "";
    const attemptNumber = Number(body.attemptNumber);
    const question = questionById(questionId);
    if (!uuidPattern.test(sessionId) || name.length < 2 || name.length > 60
      || !/^[\p{L}\p{M} .'-]+$/u.test(name)
      || questionId.length < 1 || questionId.length > 100
      || choice.length < 1 || choice.length > 20
      || !question
      || !Number.isInteger(attemptNumber) || attemptNumber < 1 || attemptNumber > 20) {
      return sendError(res, 400, "Please check the learner name and attempt details.");
    }

    const correct = answerMatches(choice, question);
    const learner = await supabaseFetch("learners?on_conflict=session_id", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({
        session_id: sessionId,
        display_name: name,
        last_seen: new Date().toISOString(),
      }),
    });
    if (!learner.ok) {
      const detail = await learner.text();
      console.error("[api/track] Learner upsert failed:", learner.status, detail);
      return sendError(res, 502, "The server could not register the learner. Check the Vercel function log.");
    }

    const attempt = await supabaseFetch("learner_attempts?on_conflict=session_id,question_id,attempt_number", {
      method: "POST",
      headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
      body: JSON.stringify({
        session_id: sessionId,
        question_id: questionId,
        choice,
        correct,
        attempt_number: attemptNumber,
      }),
    });
    if (!attempt.ok) {
      const detail = await attempt.text();
      console.error("[api/track] Attempt insert failed:", attempt.status, detail);
      return sendError(res, 502, "The server could not save this answer. Check the Vercel function log.");
    }
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error("[api/track] Unexpected tracking error:", error);
    return sendError(res, 500, "Activity tracking failed on the server. Check the Vercel function log.");
  }
}
