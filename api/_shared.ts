import { createHmac, timingSafeEqual } from "node:crypto";

export type ApiRequest = {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
};
export type ApiResponse = {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
};

export function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing server environment variable: ${name}`);
  return value;
}

export function sendError(res: ApiResponse, status: number, message: string) {
  res.status(status).json({ error: message });
}

export function readBody(req: ApiRequest): Record<string, unknown> {
  return req.body && typeof req.body === "object" && !Array.isArray(req.body)
    ? req.body as Record<string, unknown>
    : {};
}

export function supabaseHeaders() {
  const key = env("SUPABASE_SERVICE_ROLE_KEY");
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };
}

function sign(value: string) {
  return createHmac("sha256", env("SUPABASE_SERVICE_ROLE_KEY"))
    .update(value)
    .digest("base64url");
}

export function createHostToken() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + 8 * 60 * 60 * 1000 }))
    .toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function isValidHostToken(token: string) {
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return false;
  const expected = sign(payload);
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  try {
    const decoded = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return typeof decoded.exp === "number" && decoded.exp > Date.now();
  } catch {
    return false;
  }
}

export function isHostRequest(req: ApiRequest) {
  const header = req.headers.authorization;
  const value = Array.isArray(header) ? header[0] : header;
  return typeof value === "string" && value.startsWith("Bearer ")
    && isValidHostToken(value.slice(7));
}

export async function supabaseFetch(path: string, init: RequestInit = {}) {
  const base = env("VITE_SUPABASE_URL").replace(/\/$/, "");
  return fetch(`${base}/rest/v1/${path}`, {
    ...init,
    headers: { ...supabaseHeaders(), ...init.headers },
  });
}
