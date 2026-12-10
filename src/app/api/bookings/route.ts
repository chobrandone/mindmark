import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { bookingSchema } from "@/lib/validation";
import { openRequest, verifyHuman } from "@/lib/form-guard";
import { scoreMessage } from "@/lib/spam";
import { buildIcs, getBookingSettings, isSlotOpen, isValidTimeZone } from "@/lib/booking";
import { notifyLead } from "@/lib/notify";

const MAX_OPEN_BOOKINGS = 2; // per email address, so nobody can fill the calendar

export async function POST(req: Request) {
  const opened = await openRequest(req, "booking");
  if (!opened.ok) return opened.res;

  const parsed = bookingSchema.safeParse(opened.body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors }, { status: 422 });
  }

  try {
    const settings = await getBookingSettings();
    if (!settings.enabled) return NextResponse.json({ error: "Booking is not available." }, { status: 404 });

    const human = await verifyHuman(opened.body, opened.ip, "booking");
    if (!human.ok) return human.res;

    const { website: honeypot, ...data } = parsed.data;
    const startsAt = new Date(data.startsAt);
    const visitorTz = data.visitorTz && isValidTimeZone(data.visitorTz) ? data.visitorTz : undefined;

    const spam = scoreMessage({ name: data.fullName, email: data.email, company: data.company, text: data.topic, honeypot, flags: human.flags });
    if (spam.isSpam) {
      // Never let spam occupy a calendar slot; keep it in the Spam folder for review.
      await prisma.inquiry.create({
        data: {
          type: "GENERAL", fullName: data.fullName, email: data.email, company: data.company, phone: data.phone, country: data.country,
          service: data.service, details: `[Consultation request for ${startsAt.toISOString()}]\n${data.topic}`, consent: true, locale: data.locale,
          sourcePage: "/book-consultation", isSpam: true, spamReason: spam.reason,
        },
      });
      return NextResponse.json({ ok: true });
    }

    // Serialize concurrent requests so the same slot can't be booked twice.
    const booking = await prisma.$transaction(async (tx) => {
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(424242)`;
      const open = await tx.booking.count({ where: { email: data.email, status: { in: ["REQUESTED", "CONFIRMED"] }, startsAt: { gte: new Date() } } });
      if (open >= MAX_OPEN_BOOKINGS) return "limit" as const;
      if (!(await isSlotOpen(startsAt))) return "taken" as const;
      return tx.booking.create({ data: { ...data, startsAt, visitorTz, durationMin: settings.slotMinutes } });
    });
    if (booking === "limit") return NextResponse.json({ error: "rate_limited" }, { status: 429 });
    if (booking === "taken") return NextResponse.json({ error: "slot_taken" }, { status: 409 });

    const when = new Intl.DateTimeFormat(data.locale === "fr" ? "fr-FR" : "en-US", {
      dateStyle: "full", timeStyle: "short", timeZone: visitorTz ?? settings.timezone,
    }).format(startsAt) + ` (${visitorTz ?? settings.timezone})`;

    await notifyLead({
      kind: "booking",
      locale: data.locale,
      name: data.fullName,
      email: data.email,
      summary: { When: when, Format: data.meetingType, Company: data.company, Country: data.country, Service: data.service, Phone: data.phone, Topic: data.topic },
      extraForVisitor: when,
      adminPath: `/admin/bookings/${booking.id}`,
      ics: buildIcs(booking, { forVisitor: true }),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[bookings] create failed", err);
    return NextResponse.json({ error: "We could not save your booking right now. Please try again shortly." }, { status: 500 });
  }
}
