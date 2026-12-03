import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { inquirySchema } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { notifyLead } from "@/lib/notify";

export async function POST(req: Request) {
  const ip = clientIp(req.headers);
  if (!rateLimit(`inquiry:${ip}`, 5, 10 * 60_000).ok) {
    return NextResponse.json({ error: "Too many submissions. Please try again in a few minutes." }, { status: 429 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = inquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    // Silently accept bot submissions caught by the honeypot.
    if (fieldErrors.website) return NextResponse.json({ ok: true });
    return NextResponse.json({ error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }

  const { website: _hp, newsletter, ...data } = parsed.data;
  void _hp;

  try {
    const inquiry = await prisma.inquiry.create({ data: { ...data, details: data.details || "—" } });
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
