import { NextResponse } from "next/server";
import { issueFormToken } from "@/lib/form-guard";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

/** One-time token a form must present when it is submitted (see lib/form-guard.ts). */
export async function GET(req: Request) {
  if (!(await rateLimit(`token:${clientIp(req.headers)}`, 60, 10 * 60_000)).ok) {
    return NextResponse.json({ error: "rate_limited" }, { status: 429 });
  }
  return NextResponse.json({ token: issueFormToken() }, { headers: { "Cache-Control": "no-store" } });
}
