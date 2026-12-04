import { env, readBody, sendError, supabaseFetch, type ApiRequest, type ApiResponse } from "../server/shared.js";
import { questionById } from "../src/data/questions.js";
import { answerMatches } from "../src/lib/answer-matching.js";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

type SavedAnswer = {
  questionId: string;
  choice: string;
  attemptNumber: number;
};

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") return sendError(res, 405, "Method not allowed.");

  try {
    env("HOST_ACCESS_CODE");
    const body = readBody(req);
    const sessionId = typeof body.sessionId === "string" ? body.sessionId : "";
    const name = typeof body.name === "string" ? body.name.trim().replace(/\s+/g, " ") : "";
    const input = Array.isArray(body.answers) ? body.answers : null;

    if (!uuidPattern.test(sessionId) || name.length < 2 || name.length > 60
      || !/^[\p{L}\p{M} .'-]+$/u.test(name)
      || !input || input.length > 1000) {
      return sendError(res, 400, "Please check the learner identity and saved answers.");
    }

    const unique = new Map<string, SavedAnswer>();
    let skipped = 0;

    for (const item of input) {
      if (!item || typeof item !== "object") {
        skipped += 1;
        continue;
      }
      const answer = item as Record<string, unknown>;
      const questionId = typeof answer.questionId === "string" ? answer.questionId : "";
      const choice = typeof answer.choice === "string" ? answer.choice.trim() : "";
      const attemptNumber = Number(answer.attemptNumber);
      const question = questionById(questionId);

      if (!question || questionId.length > 100 || !choice || choice.length > 20
        || !Number.isInteger(attemptNumber) || attemptNumber < 1 || attemptNumber > 20) {
        skipped += 1;
        continue;
      }

      unique.set(questionId, { questionId, choice, attemptNumber });
    }

    const answers = Array.from(unique.values());
    if (!answers.length) {
      return res.status(200).json({ ok: true, syncedQuestions: 0, skippedQuestions: skipped });
    }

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
      console.error("[api/sync-progress] Learner upsert failed:", learner.status, await learner.text());
      return sendError(res, 502, "The server could not register the learner for progress recovery.");
    }

    const rows = answers.map((answer) => {
      const question = questionById(answer.questionId)!;
      return {
        session_id: sessionId,
        question_id: answer.questionId,
        choice: answer.choice,
        correct: answerMatches(answer.choice, question),
        attempt_number: answer.attemptNumber,
      };
    });

    for (let start = 0; start < rows.length; start += 100) {
      const response = await supabaseFetch(
        "learner_attempts?on_conflict=session_id,question_id,attempt_number",
        {
          method: "POST",
          headers: { Prefer: "resolution=merge-duplicates,return=minimal" },
          body: JSON.stringify(rows.slice(start, start + 100)),
        },
      );
      if (!response.ok) {
        console.error("[api/sync-progress] Saved answer batch failed:", response.status, await response.text());
        return sendError(res, 502, "Some saved answers could not be synced. Please try again.");
      }
    }

    return res.status(200).json({
      ok: true,
      syncedQuestions: rows.length,
      skippedQuestions: skipped,
    });
  } catch (error) {
    console.error("[api/sync-progress] Progress recovery failed:", error);
    return sendError(res, 500, "Saved progress could not be synced right now.");
  }
}
