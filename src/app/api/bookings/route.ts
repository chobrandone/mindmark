import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { bookingSchema } from "@/lib/validation";
import { clientIp, rateLimit } from "@/lib/rate-limit";
import { buildIcs, getBookingSettings, isSlotOpen, isValidTimeZone } from "@/lib/booking";
import { notifyLead } from "@/lib/notify";

export async function POST(req: Request) {
  if (!rateLimit(`booking:${clientIp(req.headers)}`, 5, 10 * 60_000).ok) {
    return NextResponse.json({ error: "Too many requests. Please try again in a few minutes." }, { status: 429 });
  }
  const parsed = bookingSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    if (fieldErrors.website) return NextResponse.json({ ok: true });
    return NextResponse.json({ error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }
  const { website: _hp, ...data } = parsed.data;
  void _hp;
  const startsAt = new Date(data.startsAt);
  const visitorTz = data.visitorTz && isValidTimeZone(data.visitorTz) ? data.visitorTz : undefined;

  try {
    const settings = await getBookingSettings();
    if (!settings.enabled) return NextResponse.json({ error: "Booking is not available." }, { status: 403 });
    // Serialize concurrent requests so the same slot can't be booked twice.
    const booking = await prisma.$transaction(async (tx) => {
      await tx.$executeRaw`SELECT pg_advisory_xact_lock(424242)`;
      if (!(await isSlotOpen(startsAt))) return null;
      return tx.booking.create({ data: { ...data, startsAt, visitorTz, durationMin: settings.slotMinutes } });
    });
    if (!booking) return NextResponse.json({ error: "slot_taken" }, { status: 409 });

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
      ics: buildIcs(booking),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[bookings] create failed", err);
    return NextResponse.json({ error: "We could not save your booking right now. Please try again shortly." }, { status: 500 });
  }
}
