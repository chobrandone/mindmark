import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { newsletterSchema } from "@/lib/validation";
import { openRequest, verifyHuman } from "@/lib/form-guard";
import { scoreMessage } from "@/lib/spam";

export async function POST(req: Request) {
  const opened = await openRequest(req, "newsletter");
  if (!opened.ok) return opened.res;

  const parsed = newsletterSchema.safeParse(opened.body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid email." }, { status: 422 });
  }
  const human = await verifyHuman(opened.body, opened.ip, "newsletter");
  if (!human.ok) return human.res;

  const { email, locale, website: honeypot } = parsed.data;
  // Nothing to review in a bare email address, so bots are dropped rather than kept.
  if (scoreMessage({ name: "", email, text: "", honeypot, flags: human.flags }).isSpam) return NextResponse.json({ ok: true });

  try {
    await prisma.newsletterSubscriber.upsert({
      where: { email },
      create: { email, consent: true, locale },
      update: { consent: true, locale, unsubscribedAt: null },
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[newsletter] failed", err);
    return NextResponse.json({ error: "Subscription failed. Please try again shortly." }, { status: 500 });
  }
}
