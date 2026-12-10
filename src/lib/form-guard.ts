import "server-only";
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "./rate-limit";

/**
 * Shared protection for every public form endpoint:
 *  1. openRequest()  — same-site check, size cap, JSON parsing, coarse rate limit
 *  2. (the route validates its fields)
 *  3. verifyHuman()  — signed one-time form token, minimum fill time, optional Cloudflare Turnstile, strict rate limit
 * Content scoring lives in ./spam.ts.
 */

const MAX_BODY = 32 * 1024;
export const MIN_FILL_MS = 3000;
const TOKEN_TTL_MS = 12 * 3600_000;

const fail = (code: string, status: number) => NextResponse.json({ error: code }, { status });

const sign = (value: string) => {
  const secret = process.env.AUTH_SECRET;
  if (!secret) throw new Error("AUTH_SECRET is not set.");
  return createHmac("sha256", secret).update(`form-token:${value}`).digest("base64url");
};

export function issueFormToken() {
  const value = `${Date.now()}.${randomBytes(12).toString("base64url")}`;
  return `${value}.${sign(value)}`;
}

function readToken(token: unknown) {
  if (typeof token !== "string" || token.length > 200) return null;
  const [ts, nonce, mac] = token.split(".");
  if (!ts || !nonce || !mac) return null;
  const expected = Buffer.from(sign(`${ts}.${nonce}`));
  const given = Buffer.from(mac);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return null;
  return { nonce, age: Date.now() - Number(ts) };
}

/** Browsers always send Origin with a POST; reject other websites and scripts that leave it out. */
function isSameSite(req: Request) {
  if (req.headers.get("sec-fetch-site") === "cross-site") return false;
  const origin = req.headers.get("origin");
  if (!origin) return false;
  try {
    const host = new URL(origin).host;
    const allowed = [req.headers.get("x-forwarded-host"), req.headers.get("host")];
    if (process.env.NEXT_PUBLIC_SITE_URL) allowed.push(new URL(process.env.NEXT_PUBLIC_SITE_URL).host);
    return allowed.includes(host);
  } catch {
    return false;
  }
}

type Opened = { ok: true; body: Record<string, unknown>; ip: string } | { ok: false; res: NextResponse };

export async function openRequest(req: Request, form: string): Promise<Opened> {
  if (!isSameSite(req)) return { ok: false, res: fail("forbidden", 403) };
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) return { ok: false, res: fail("too_large", 413) };
  const ip = clientIp(req.headers);
  // Generous: people correcting a mistake must not be locked out. The strict limit applies to accepted submissions.
  if (!(await rateLimit(`${form}:try:${ip}`, 30, 10 * 60_000)).ok) return { ok: false, res: fail("rate_limited", 429) };
  try {
    const text = await req.text();
    if (text.length > MAX_BODY) return { ok: false, res: fail("too_large", 413) };
    const body: unknown = JSON.parse(text);
    if (!body || typeof body !== "object" || Array.isArray(body)) return { ok: false, res: fail("invalid", 400) };
    return { ok: true, body: body as Record<string, unknown>, ip };
  } catch {
    return { ok: false, res: fail("invalid", 400) };
  }
}

const turnstileOn = () => !!process.env.TURNSTILE_SECRET_KEY && !!process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

type Verified = { ok: true; flags: string[] } | { ok: false; res: NextResponse };

/** Call only once the fields are valid: it uses up the form token. `flags` feed the spam score. */
export async function verifyHuman(body: Record<string, unknown>, ip: string, form: string): Promise<Verified> {
  const token = readToken(body.formToken);
  if (!token || token.age < MIN_FILL_MS || token.age > TOKEN_TTL_MS) return { ok: false, res: fail("verify", 403) };

  const flags: string[] = [];
  if (turnstileOn()) {
    try {
      const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ secret: process.env.TURNSTILE_SECRET_KEY, response: String(body.turnstileToken ?? ""), remoteip: ip }),
        signal: AbortSignal.timeout(5000),
      });
      const json = (await res.json()) as { success?: boolean };
      if (!json.success) return { ok: false, res: fail("verify", 403) };
    } catch {
      // Cloudflare unreachable: keep the message, but in the spam folder for a human to check.
      flags.push("human check unavailable");
    }
  }

  // One-time use, then the strict limit for accepted submissions.
  if (!(await rateLimit(`nonce:${token.nonce}`, 1, TOKEN_TTL_MS)).ok) return { ok: false, res: fail("verify", 403) };
  if (!(await rateLimit(`${form}:ok:${ip}`, 5, 10 * 60_000)).ok) return { ok: false, res: fail("rate_limited", 429) };
  return { ok: true, flags };
}
