import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarPlus, Mail } from "lucide-react";
import { prisma } from "@/lib/db";
import { getBookingSettings } from "@/lib/booking";
import { Badge, Card } from "@/components/admin/ui";
import { bookingStatusLabel, bookingStatusTone, fmtDate } from "@/lib/labels";
import { BookingEditor } from "./booking-editor";

export const metadata = { title: "Consultation" };

export default async function BookingDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [b, settings] = await Promise.all([prisma.booking.findUnique({ where: { id } }), getBookingSettings()]);
  if (!b) notFound();
  const fmt = (tz: string) => new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeStyle: "short", timeZone: tz }).format(b.startsAt);
  const rows: [string, string | null][] = [
    ["When (business time)", `${fmt(settings.timezone)} — ${settings.timezone}`],
    ["When (client time)", b.visitorTz ? `${fmt(b.visitorTz)} — ${b.visitorTz}` : null],
    ["Duration", `${b.durationMin} minutes`], ["Format", b.meetingType.replace("_", " ").toLowerCase()],
    ["Email", b.email], ["Phone", b.phone], ["Company", b.company], ["Country", b.country], ["Service", b.service],
    ["Language", b.locale === "fr" ? "French — reply in French" : "English"], ["Requested", fmtDate(b.createdAt)],
  ];
  return (
    <>
      <Link href="/admin/bookings" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:underline"><ArrowLeft className="h-4 w-4" /> All consultations</Link>
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <h1 className="font-display text-3xl font-extrabold text-forest-900">{b.fullName}</h1>
        <Badge tone={bookingStatusTone[b.status]}>{bookingStatusLabel[b.status]}</Badge>
      </div>
      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          <Card>
            <h2 className="font-display text-lg font-bold text-forest-900">Topic</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-forest-900">{b.topic}</p>
          </Card>
          <Card>
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {rows.map(([k, v]) => (
                <div key={k}><dt className="text-xs font-semibold uppercase tracking-wider text-slate-ink">{k}</dt><dd className="mt-0.5 break-words text-sm text-forest-900">{v || "—"}</dd></div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${b.email}`} className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-bold text-white"><Mail className="h-4 w-4" /> Email client</a>
              <a download href={`/api/admin/bookings/${b.id}/ics`} className="inline-flex items-center gap-2 rounded-full border border-mist-200 px-5 py-2.5 text-sm font-bold text-forest-800"><CalendarPlus className="h-4 w-4" /> Add to my calendar (.ics)</a>
            </div>
          </Card>
        </div>
        <BookingEditor id={b.id} status={b.status} notes={b.internalNotes} />
      </div>
    </>
  );
}
