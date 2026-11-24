import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { newsletterSchema } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export async function POST(req: Request) {
  if (!rateLimit(`newsletter:${clientIp(req.headers)}`, 5, 10 * 60_000).ok) {
    return NextResponse.json({ error: "Too many attempts. Please try again later." }, { status: 429 });
  }
  const parsed = newsletterSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    if (parsed.error.flatten().fieldErrors.website) return NextResponse.json({ ok: true });
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid email." }, { status: 422 });
  }
  try {
    await prisma.newsletterSubscriber.upsert({
      where: { email: parsed.data.email },
      create: { email: parsed.data.email, consent: true, locale: parsed.data.locale },
      update: { consent: true, locale: parsed.data.locale, unsubscribedAt: null },
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[newsletter] failed", err);
    return NextResponse.json({ error: "Subscription failed. Please try again shortly." }, { status: 500 });
  }
}
