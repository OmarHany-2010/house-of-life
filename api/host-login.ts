import { createHostToken, env, readBody, sendError, type ApiRequest, type ApiResponse } from "../server/shared.js";
import { timingSafeEqual } from "node:crypto";

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== "POST") return sendError(res, 405, "Method not allowed.");
  try {
    const expected = Buffer.from(env("HOST_ACCESS_CODE"));
    const suppliedValue = readBody(req).code;
    const supplied = Buffer.from(typeof suppliedValue === "string" ? suppliedValue : "");
    if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) {
      return sendError(res, 401, "Incorrect host access code.");
    }
    return res.status(200).json({ token: createHostToken(), expiresIn: 28800 });
  } catch {
    return sendError(res, 500, "Host access is not configured correctly.");
  }
}
