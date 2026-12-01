import Link from "next/link";
import { Settings } from "lucide-react";
import { prisma } from "@/lib/db";
import { getBookingSettings } from "@/lib/booking";
import { AdminHeader, Badge, Card } from "@/components/admin/ui";
import { bookingStatusLabel, bookingStatusTone } from "@/lib/labels";

export const metadata = { title: "Consultations" };

export default async function BookingsAdmin({ searchParams }: { searchParams: Promise<{ view?: string }> }) {
  const { view } = await searchParams;
  const past = view === "past";
  const now = new Date();
  const [rows, settings] = await Promise.all([
    prisma.booking.findMany({
      where: past ? { startsAt: { lt: now } } : { startsAt: { gte: new Date(now.getTime() - 3600_000) } },
      orderBy: { startsAt: past ? "desc" : "asc" },
      take: 200,
    }),
    getBookingSettings(),
  ]);
  const fmt = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: settings.timezone });

  return (
    <>
      <AdminHeader title="Consultations" description={`Booking requests from the website. Times shown in ${settings.timezone}. Confirming or cancelling emails the client a calendar update (when email is configured).`} />
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          <Link href="/admin/bookings" className={`rounded-full px-4 py-2 text-sm font-semibold ${!past ? "bg-forest-700 text-white" : "bg-white ring-1 ring-mist-200"}`}>Upcoming</Link>
          <Link href="/admin/bookings?view=past" className={`rounded-full px-4 py-2 text-sm font-semibold ${past ? "bg-forest-700 text-white" : "bg-white ring-1 ring-mist-200"}`}>Past</Link>
        </div>
        <Link href="/admin/bookings/settings" className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-forest-800 ring-1 ring-mist-200 hover:bg-mist"><Settings className="h-4 w-4" /> Availability settings</Link>
      </div>
      <Card className="overflow-x-auto !p-0">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-mist-200 text-xs uppercase tracking-wider text-slate-ink">
            <tr><th className="px-5 py-3">When ({settings.timezone})</th><th className="px-5 py-3">Client</th><th className="px-5 py-3">Format</th><th className="px-5 py-3">Service</th><th className="px-5 py-3">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-mist-200">
            {rows.map((b) => (
              <tr key={b.id} className="hover:bg-mist/60">
                <td className="whitespace-nowrap px-5 py-3 font-medium text-forest-900">{fmt.format(b.startsAt)}</td>
                <td className="px-5 py-3">
                  <Link href={`/admin/bookings/${b.id}`} className="font-semibold text-forest-900 hover:underline">{b.fullName}</Link>
                  <span className="block text-xs text-slate-ink">{b.email}{b.company ? ` · ${b.company}` : ""}{b.locale === "fr" ? " · FR" : ""}</span>
                </td>
                <td className="px-5 py-3">{b.meetingType.replace("_", " ").toLowerCase()}</td>
                <td className="px-5 py-3 text-slate-ink">{b.service ?? "—"}</td>
                <td className="px-5 py-3"><Badge tone={bookingStatusTone[b.status]}>{bookingStatusLabel[b.status]}</Badge></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={5} className="px-5 py-12 text-center text-slate-ink">No {past ? "past" : "upcoming"} consultations.</td></tr>}
          </tbody>
        </table>
      </Card>
    </>
  );
}
