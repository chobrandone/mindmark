import "server-only";
import type { BookingSettings } from "@prisma/client";
import { prisma } from "./db";

// ---------- Time-zone helpers (no external library) ----------

/** Offset in minutes of `tz` from UTC at the given instant (e.g. New York in winter = -300). */
function tzOffsetMinutes(at: Date, tz: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit",
  }).formatToParts(at);
  const v = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const asUtc = Date.UTC(v("year"), v("month") - 1, v("day"), v("hour"), v("minute"), v("second"));
  return Math.round((asUtc - at.getTime()) / 60000);
}

/** The UTC instant for a wall-clock time in `tz`. */
export function zonedToUtc(dateKey: string, hour: number, minute: number, tz: string) {
  const [y, m, d] = dateKey.split("-").map(Number);
  const guess = Date.UTC(y, m - 1, d, hour, minute);
  let ts = guess - tzOffsetMinutes(new Date(guess), tz) * 60000;
  ts = guess - tzOffsetMinutes(new Date(ts), tz) * 60000; // second pass settles DST edges
  return new Date(ts);
}

/** YYYY-MM-DD of an instant as seen in `tz`. */
export function dateKeyInTz(at: Date, tz: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(at);
}

function addDays(dateKey: string, n: number) {
  const [y, m, d] = dateKey.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10);
}

/** ISO weekday 1 (Mon) … 7 (Sun) of a calendar date. */
function isoWeekday(dateKey: string) {
  const [y, m, d] = dateKey.split("-").map(Number);
  return ((new Date(Date.UTC(y, m - 1, d)).getUTCDay() + 6) % 7) + 1;
}

export function isValidTimeZone(tz: string) {
  try { new Intl.DateTimeFormat("en-US", { timeZone: tz }); return true; } catch { return false; }
}

// ---------- Availability ----------

export async function getBookingSettings(): Promise<BookingSettings> {
  return prisma.bookingSettings.upsert({ where: { id: "default" }, create: { id: "default" }, update: {} });
}

const ACTIVE = ["REQUESTED", "CONFIRMED"] as const;

/** All open slot start times (UTC) between `from` and `to`, honouring settings and existing bookings. */
export async function getOpenSlots(from: Date, to: Date, settings?: BookingSettings) {
  const s = settings ?? (await getBookingSettings());
  const now = Date.now();
  const earliest = now + s.minNoticeHours * 3600_000;
  const latest = now + s.maxDaysAhead * 86400_000;
  const start = new Date(Math.max(from.getTime(), earliest));
  const end = new Date(Math.min(to.getTime(), latest));
  if (start >= end) return [];

  const taken = await prisma.booking.findMany({
    where: { status: { in: [...ACTIVE] }, startsAt: { gte: new Date(start.getTime() - 86400_000), lte: new Date(end.getTime() + 86400_000) } },
    select: { startsAt: true, durationMin: true },
  });
  const overlaps = (a: number, aLen: number) =>
    taken.some((b) => a < b.startsAt.getTime() + b.durationMin * 60000 && b.startsAt.getTime() < a + aLen * 60000);

  const slots: Date[] = [];
  let key = dateKeyInTz(start, s.timezone);
  const lastKey = dateKeyInTz(end, s.timezone);
  for (let guard = 0; key <= lastKey && guard < 120; guard++, key = addDays(key, 1)) {
    if (!s.weekdays.includes(isoWeekday(key)) || s.blockedDates.includes(key)) continue;
    for (let mins = s.startHour * 60; mins + s.slotMinutes <= s.endHour * 60; mins += s.slotMinutes) {
      const at = zonedToUtc(key, Math.floor(mins / 60), mins % 60, s.timezone);
      const t = at.getTime();
      if (t < start.getTime() || t > end.getTime()) continue;
      if (!overlaps(t, s.slotMinutes)) slots.push(at);
    }
  }
  return slots;
}

/** True when `at` is exactly one of the currently open slots. */
export async function isSlotOpen(at: Date) {
  const slots = await getOpenSlots(new Date(at.getTime() - 60_000), new Date(at.getTime() + 60_000));
  return slots.some((s) => s.getTime() === at.getTime());
}

// ---------- Calendar invitation ----------

const icsDate = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const icsText = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/**
 * `forVisitor`: the file is emailed to an address anyone could have typed in, so it must not carry any text from the
 * form. Otherwise the booking form could be used to send spam to strangers from our domain.
 */
export function buildIcs(b: { id: string; startsAt: Date; durationMin: number; fullName: string; email: string; topic: string; meetingType: string; status: string }, opts: { forVisitor?: boolean } = {}) {
  const end = new Date(b.startsAt.getTime() + b.durationMin * 60000);
  const organizer = process.env.TEAM_NOTIFY_EMAIL || "no-reply@localhost";
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Mind Mark International//Consultations//EN", "METHOD:REQUEST", "BEGIN:VEVENT",
    `UID:${b.id}@mindmark`,
    `DTSTAMP:${icsDate(new Date())}`,
    `DTSTART:${icsDate(b.startsAt)}`,
    `DTEND:${icsDate(end)}`,
    `SUMMARY:${icsText(opts.forVisitor ? "Consultation — Mind Mark International" : `Consultation — Mind Mark International / ${b.fullName}`)}`,
    `DESCRIPTION:${icsText(`${b.meetingType.replace("_", " ").toLowerCase()} consultation${opts.forVisitor ? "" : `\n\n${b.topic}`}`)}`,
    `ORGANIZER;CN=Mind Mark International:mailto:${organizer}`,
    opts.forVisitor ? `ATTENDEE;RSVP=TRUE:mailto:${b.email}` : `ATTENDEE;CN="${b.fullName.replace(/["\r\n]/g, " ")}";RSVP=TRUE:mailto:${b.email}`,
    `STATUS:${b.status === "CONFIRMED" ? "CONFIRMED" : b.status === "CANCELLED" ? "CANCELLED" : "TENTATIVE"}`,
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
}
