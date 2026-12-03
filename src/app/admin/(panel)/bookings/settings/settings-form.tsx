"use client";

import { Card, Field, FormError, SubmitButton, TextArea, Toggle, useActionForm } from "@/components/admin/ui";
import { saveBookingSettings } from "@/app/admin/actions/content";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type S = { enabled: boolean; timezone: string; weekdays: number[]; startHour: number; endHour: number; slotMinutes: number; minNoticeHours: number; maxDaysAhead: number; blockedDates: string[] };

export function SettingsForm({ s }: { s: S }) {
  const { state, onSubmit, pending } = useActionForm(saveBookingSettings, {});
  return (
    <form onSubmit={onSubmit} className="grid max-w-3xl gap-6">
      <Card className="grid gap-5">
        <Toggle label="Accept consultation bookings on the website" name="enabled" defaultChecked={s.enabled} hint="Off until your calendar is configured. When on, “Book a Consultation” links appear across the site." />
        <Field label="Business time zone" name="timezone" defaultValue={s.timezone} hint="IANA name, e.g. America/New_York, Europe/Paris, Africa/Douala." required />
        <div>
          <p className="label">Days open for consultations</p>
          <div className="flex flex-wrap gap-2">
            {days.map((d, i) => (
              <label key={d} className="flex items-center gap-2 rounded-xl border border-mist-200 px-4 py-2.5 text-sm font-semibold text-forest-900">
                <input type="checkbox" name="weekdays" value={i + 1} defaultChecked={s.weekdays.includes(i + 1)} className="accent-emerald-600" /> {d}
              </label>
            ))}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="First slot starts (hour, 0–23)" name="startHour" type="number" defaultValue={s.startHour} min={0} max={23} />
          <Field label="Last slot ends by (hour, 1–24)" name="endHour" type="number" defaultValue={s.endHour} min={1} max={24} />
          <Field label="Consultation length (minutes)" name="slotMinutes" type="number" defaultValue={s.slotMinutes} min={15} max={240} />
          <Field label="Minimum notice (hours)" name="minNoticeHours" type="number" defaultValue={s.minNoticeHours} min={0} />
          <Field label="Bookable up to (days ahead)" name="maxDaysAhead" type="number" defaultValue={s.maxDaysAhead} min={1} max={365} />
        </div>
        <TextArea label="Closed dates" name="blockedDates" defaultValue={s.blockedDates.join("\n")} rows={4} hint="One date per line, format YYYY-MM-DD (holidays, travel days…)." />
        <FormError {...state} okText="Availability saved." />
        <div><SubmitButton pending={pending}>Save availability</SubmitButton></div>
      </Card>
    </form>
  );
}
