import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { inquirySchema } from "@/lib/validation";
import { openRequest, verifyHuman } from "@/lib/form-guard";
import { scoreMessage } from "@/lib/spam";
import { notifyLead } from "@/lib/notify";

export async function POST(req: Request) {
  const opened = await openRequest(req, "inquiry");
  if (!opened.ok) return opened.res;

  const parsed = inquirySchema.safeParse(opened.body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[] | undefined> = parsed.error.flatten().fieldErrors;
    // Zod skips cross-field rules while basic fields are invalid; add them so every problem shows at once.
    const { type, details, profileType } = opened.body;
    if (type === "NETWORK_SIGNUP") { if (!profileType) fieldErrors.profileType ??= ["Please choose a profile."]; }
    else if (type !== "PORTAL_WAITLIST" && String(details ?? "").trim().length < 10) fieldErrors.details ??= ["Please share a few details (at least 10 characters)."];
    return NextResponse.json({ error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }
  const human = await verifyHuman(opened.body, opened.ip, "inquiry");
  if (!human.ok) return human.res;

  const { website: honeypot, newsletter, ...data } = parsed.data;

  try {
    const duplicates = data.details.length > 30
      ? await prisma.inquiry.count({ where: { details: data.details, createdAt: { gte: new Date(Date.now() - 86400_000) } } })
      : 0;
    const spam = scoreMessage({ name: data.fullName, email: data.email, company: data.company, text: data.details, honeypot, duplicates, flags: human.flags });
    const inquiry = await prisma.inquiry.create({
      data: { ...data, details: data.details || "—", isSpam: spam.isSpam, spamReason: spam.isSpam ? spam.reason : null },
    });
    // Suspected spam goes to the admin Spam folder: no emails, no newsletter. The sender gets the normal reply,
    // so spammers learn nothing and a real client is never lost.
    if (spam.isSpam) return NextResponse.json({ ok: true });

    if (newsletter) {
      await prisma.newsletterSubscriber.upsert({
        where: { email: data.email },
        create: { email: data.email, consent: true, locale: data.locale },
        update: { consent: true, locale: data.locale, unsubscribedAt: null },
      });
    }
    await notifyLead({
      kind: data.type === "NETWORK_SIGNUP" ? "signup" : "inquiry",
      locale: data.locale,
      name: data.fullName,
      email: data.email,
      summary: { Type: data.type, Company: data.company, Country: data.country, Service: data.service, Timeline: data.timeline, Workflow: data.workflow, Profile: data.profileType, Interests: data.interests.join(", "), Details: data.details },
      adminPath: `/admin/inquiries/${inquiry.id}`,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[inquiries] create failed", err);
    return NextResponse.json({ error: "We could not save your inquiry right now. Please try again shortly." }, { status: 500 });
  }
}
