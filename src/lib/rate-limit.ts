import "server-only";
import { createHmac } from "node:crypto";
import { prisma } from "./db";

// Fixed-window limiter stored in PostgreSQL, so limits hold across restarts and serverless instances.
// Keys (IP addresses, emails) are stored only as keyed hashes. Falls back to memory if the database is down.
const memory = new Map<string, { count: number; resetAt: number }>();

function memoryHit(key: string, windowMs: number) {
  const now = Date.now();
  const b = memory.get(key);
  if (!b || b.resetAt < now) {
    if (memory.size > 5000) for (const [k, v] of memory) if (v.resetAt < now) memory.delete(k);
    memory.set(key, { count: 1, resetAt: now + windowMs });
    return 1;
  }
  return ++b.count;
}

export async function rateLimit(key: string, limit: number, windowMs: number) {
  const id = createHmac("sha256", process.env.AUTH_SECRET ?? "rate-limit").update(key).digest("hex");
  const now = Date.now();
  let count: number;
  try {
    const rows = await prisma.$queryRaw<{ count: number }[]>`
      INSERT INTO "RateLimit" ("key", "count", "resetAt") VALUES (${id}, 1, ${now + windowMs}::bigint)
      ON CONFLICT ("key") DO UPDATE SET
        "count" = CASE WHEN "RateLimit"."resetAt" < ${now}::bigint THEN 1 ELSE "RateLimit"."count" + 1 END,
        "resetAt" = CASE WHEN "RateLimit"."resetAt" < ${now}::bigint THEN ${now + windowMs}::bigint ELSE "RateLimit"."resetAt" END
      RETURNING "count"`;
    count = Number(rows[0].count);
    if (Math.random() < 0.01) await prisma.rateLimit.deleteMany({ where: { resetAt: { lt: BigInt(now) } } });
  } catch (err) {
    console.error("[rate-limit] using memory fallback:", (err as Error).message);
    count = memoryHit(id, windowMs);
  }
  return { ok: count <= limit };
}

/**
 * Visitor IP. Proxies append to X-Forwarded-For, so only the right-most entries are trustworthy: anything to the
 * left can be forged by the sender. TRUSTED_PROXY_HOPS = number of proxies in front of the app (default 1, e.g. Vercel).
 */
export function clientIp(headers: Headers) {
  const hops = Math.max(1, Number(process.env.TRUSTED_PROXY_HOPS) || 1);
  const chain = (headers.get("x-forwarded-for") ?? "").split(",").map((x) => x.trim()).filter(Boolean);
  return chain[Math.max(0, chain.length - hops)] || headers.get("x-real-ip") || "unknown";
}
