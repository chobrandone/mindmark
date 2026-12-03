import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getBookingSettings } from "@/lib/booking";
import { SettingsForm } from "./settings-form";

export const metadata = { title: "Availability settings" };

export default async function BookingSettingsPage() {
  const s = await getBookingSettings();
  return (
    <>
      <Link href="/admin/bookings" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:underline"><ArrowLeft className="h-4 w-4" /> Consultations</Link>
      <h1 className="mb-2 font-display text-3xl font-extrabold text-forest-900">Availability settings</h1>
      <p className="mb-8 max-w-2xl text-sm text-slate-ink">Controls which consultation times visitors can book. Visitors see these times converted to their own time zone.</p>
      <SettingsForm s={{ enabled: s.enabled, timezone: s.timezone, weekdays: s.weekdays, startHour: s.startHour, endHour: s.endHour, slotMinutes: s.slotMinutes, minNoticeHours: s.minNoticeHours, maxDaysAhead: s.maxDaysAhead, blockedDates: s.blockedDates }} />
    </>
  );
}
