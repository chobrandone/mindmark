"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck2, CheckCircle2, ChevronLeft, ChevronRight, Clock, Globe, Loader2 } from "lucide-react";
import clsx from "clsx";
import { Link, useI18n } from "@/i18n/provider";
import { useFormGuard } from "@/components/forms/use-form-guard";

const localKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
type ErrKey = "fullName" | "email" | "topic" | "consent" | "startsAt";

export function BookingWidget({ defaultService }: { defaultService?: string }) {
  const { t, c, locale } = useI18n();
  const b = t.booking;
  const f = t.form;
  const guard = useFormGuard();
  const loc = locale === "fr" ? "fr-FR" : "en-US";
  const tz = useMemo(() => Intl.DateTimeFormat().resolvedOptions().timeZone, []);

  const [month, setMonth] = useState(() => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), 1); });
  const [slots, setSlots] = useState<Record<string, string[]>>({});
  const [loading, setLoading] = useState(true);
  const [slotMinutes, setSlotMinutes] = useState(45);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ErrKey, boolean>>>({});

  const load = useCallback(async (m: Date) => {
    setLoading(true);
    const start = new Date(m.getFullYear(), m.getMonth(), 1);
    const end = new Date(m.getFullYear(), m.getMonth() + 1, 1);
    const res = await fetch(`/api/bookings/availability?start=${start.toISOString()}&end=${end.toISOString()}`).catch(() => null);
    const json = res?.ok ? await res.json() : { slots: [] };
    const byDay: Record<string, string[]> = {};
    for (const iso of json.slots as string[]) (byDay[localKey(new Date(iso))] ??= []).push(iso);
    setSlots(byDay);
    if (json.slotMinutes) setSlotMinutes(json.slotMinutes);
    setLoading(false);
  }, []);

  useEffect(() => { load(month); }, [month, load]);

  const today = new Date(); today.setHours(0, 0, 0, 0);
  const firstWeekday = (month.getDay() + 6) % 7; // Monday-first grid
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const weekdayNames = Array.from({ length: 7 }, (_, i) => new Intl.DateTimeFormat(loc, { weekday: "short" }).format(new Date(2024, 0, 1 + i)));
  const canGoBack = month > new Date(today.getFullYear(), today.getMonth(), 1);
  const timeFmt = new Intl.DateTimeFormat(loc, { hour: "numeric", minute: "2-digit" });
  const longFmt = new Intl.DateTimeFormat(loc, { weekday: "long", day: "numeric", month: "long", hour: "numeric", minute: "2-digit" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!slot) return;
    const fd = new FormData(e.currentTarget);
    const payload = { ...Object.fromEntries(fd.entries()), startsAt: slot, visitorTz: tz, locale, consent: fd.get("consent") === "on" };
    setState("sending"); setError(""); setFieldErrors({});
    const res = await guard.submit("/api/bookings", payload);
    if (res?.ok) { setState("done"); return; }
    setState("idle");
    if (!res) return setError(f.networkError);
    const json = await res.json().catch(() => ({}));
    if (res.status === 409) { setError(b.slotTaken); setSlot(null); load(month); return; }
    const keys = Object.keys(json?.fieldErrors ?? {}) as ErrKey[];
    setFieldErrors(Object.fromEntries(keys.map((k) => [k, true])));
    setError(res.status === 422 ? f.checkFields : res.status === 429 ? f.tooMany : res.status === 403 ? f.verifyFailed : f.serverError);
  }

  const errText = (k: ErrKey) => (fieldErrors[k] ? (k === "topic" || k === "startsAt" ? b.errors[k] : f.errors[k]) : undefined);

  if (state === "done") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center rounded-[28px] bg-white px-6 py-16 text-center shadow-card" role="status">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-gold-500 text-forest-950"><CheckCircle2 className="h-8 w-8" /></span>
        <h2 className="mt-6 font-display text-2xl font-bold text-forest-900">{b.successTitle}</h2>
        {slot && <p className="mt-3 font-semibold text-forest-700">{longFmt.format(new Date(slot))} ({tz})</p>}
        <p className="mt-3 max-w-md text-slate-ink">{b.successBody}</p>
      </motion.div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[28px] bg-white shadow-card ring-1 ring-forest-900/5">
      <div className="grid lg:grid-cols-[1.1fr_1fr]">
        {/* Step 1: date */}
        <div className="border-b border-mist-200 p-6 sm:p-8 lg:border-b-0 lg:border-r">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold-600"><span className="grid h-6 w-6 place-items-center rounded-full bg-gold-500 text-[0.7rem] text-forest-950">1</span>{b.step1}</p>
          <div className="mt-5 flex items-center justify-between">
            <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} disabled={!canGoBack}
              className="grid h-10 w-10 place-items-center rounded-full bg-mist text-forest-800 disabled:opacity-30" aria-label={b.prevMonth}><ChevronLeft className="h-5 w-5" /></button>
            <p className="font-display text-lg font-bold capitalize text-forest-900">{new Intl.DateTimeFormat(loc, { month: "long", year: "numeric" }).format(month)}</p>
            <button type="button" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
              className="grid h-10 w-10 place-items-center rounded-full bg-mist text-forest-800" aria-label={b.nextMonth}><ChevronRight className="h-5 w-5" /></button>
          </div>
          <div className="mt-5 grid grid-cols-7 gap-1 text-center text-xs font-semibold uppercase text-slate-ink">
            {weekdayNames.map((w) => <span key={w} className="py-1">{w}</span>)}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {Array.from({ length: firstWeekday }).map((_, i) => <span key={`b${i}`} />)}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const date = new Date(month.getFullYear(), month.getMonth(), i + 1);
              const key = localKey(date);
              const open = !!slots[key]?.length;
              const selected = day === key;
              return (
                <button
                  key={key}
                  type="button"
                  disabled={!open}
                  onClick={() => { setDay(key); setSlot(null); }}
                  aria-pressed={selected}
                  aria-label={new Intl.DateTimeFormat(loc, { dateStyle: "full" }).format(date)}
                  className={clsx(
                    "relative aspect-square rounded-xl text-sm font-semibold transition-colors",
                    selected ? "bg-forest-700 text-white" : open ? "bg-gold-500/10 text-forest-900 hover:bg-gold-500/25" : "text-slate-ink/40",
                  )}
                >
                  {i + 1}
                  {open && !selected && <span className="absolute bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-gold-500" />}
                </button>
              );
            })}
          </div>
          <p className="mt-5 flex items-center gap-2 text-xs text-slate-ink"><Globe className="h-3.5 w-3.5 text-gold-600" /> {b.tzNote} <strong className="text-forest-800">{tz}</strong></p>
        </div>

        {/* Step 2: time */}
        <div className="p-6 sm:p-8">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold-600"><span className="grid h-6 w-6 place-items-center rounded-full bg-gold-500 text-[0.7rem] text-forest-950">2</span>{b.step2}</p>
          <p className="mt-2 flex items-center gap-2 text-sm text-slate-ink"><Clock className="h-4 w-4" /> {slotMinutes} {b.duration}</p>
          <div className="mt-5 min-h-[180px]">
            {loading ? (
              <p className="flex items-center gap-2 text-sm text-slate-ink"><Loader2 className="h-4 w-4 animate-spin" /> {b.loading}</p>
            ) : !day ? (
              <p className="text-sm text-slate-ink">{Object.keys(slots).length ? b.pickDate : b.noSlots}</p>
            ) : (
              <>
                <p className="mb-3 font-display font-bold capitalize text-forest-900">{new Intl.DateTimeFormat(loc, { weekday: "long", day: "numeric", month: "long" }).format(new Date(`${day}T12:00:00`))}</p>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {(slots[day] ?? []).map((iso) => (
                    <button key={iso} type="button" onClick={() => setSlot(iso)} aria-pressed={slot === iso}
                      className={clsx("rounded-xl border px-3 py-3 text-sm font-semibold transition-colors", slot === iso ? "border-forest-700 bg-forest-700 text-white" : "border-mist-200 text-forest-900 hover:border-gold-500")}>
                      {timeFmt.format(new Date(iso))}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Step 3: details */}
      <AnimatePresence>
        {slot && (
          <motion.form
            key="details"
            initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            onFocus={guard.arm} onSubmit={onSubmit} noValidate className="overflow-hidden border-t border-mist-200 bg-mist/60"
          >
            <div className="grid gap-5 p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-gold-600"><span className="grid h-6 w-6 place-items-center rounded-full bg-gold-500 text-[0.7rem] text-forest-950">3</span>{b.step3}</p>
                <p className="flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm text-forest-900 ring-1 ring-forest-900/10">
                  <CalendarCheck2 className="h-4 w-4 text-gold-600" /> {b.selected} <strong className="capitalize">{longFmt.format(new Date(slot))}</strong>
                  <button type="button" onClick={() => setSlot(null)} className="ml-1 text-xs font-semibold text-gold-700 underline">{b.change}</button>
                </p>
              </div>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={`${f.fullName} *`} name="fullName" autoComplete="name" error={errText("fullName")} />
                <Field label={`${f.email} *`} name="email" type="email" autoComplete="email" error={errText("email")} />
                <Field label={f.phone} name="phone" type="tel" autoComplete="tel" />
                <Field label={f.company} name="company" autoComplete="organization" />
                <Field label={f.country} name="country" autoComplete="country-name" />
                <div>
                  <label className="label" htmlFor="meetingType">{b.meetingType}</label>
                  <select id="meetingType" name="meetingType" className="field" defaultValue="VIDEO">
                    {(["VIDEO", "PHONE", "IN_PERSON"] as const).map((m) => <option key={m} value={m}>{b.meetingTypes[m]}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="service">{f.service}</label>
                  <select id="service" name="service" className="field" defaultValue={c.divisions.find((d) => d.key === defaultService)?.title ?? ""}>
                    <option value="">{f.selectDivision}</option>
                    {c.divisions.map((d) => <option key={d.key} value={d.title}>{d.title}</option>)}
                    <option value={f.multiple}>{f.multiple}</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="label" htmlFor="topic">{b.topic} *</label>
                <textarea id="topic" name="topic" rows={4} className={clsx("field resize-y", errText("topic") && "!border-red-400")} placeholder={b.topicPlaceholder} aria-invalid={!!errText("topic")} />
                {errText("topic") && <p className="mt-1.5 text-xs text-red-600">{errText("topic")}</p>}
              </div>
              <label className="flex items-start gap-3 text-sm text-slate-ink">
                <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-gold-600" />
                <span>{f.consentBefore} <Link href="/privacy-policy" className="font-semibold text-forest-700 underline">{f.privacy}</Link>.</span>
              </label>
              {errText("consent") && <p className="-mt-3 text-xs text-red-600">{errText("consent")}</p>}
              {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}
              {guard.shield}
          <button type="submit" disabled={state === "sending"}
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-forest-700 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-gold-500 hover:text-forest-950 disabled:opacity-60 sm:w-auto sm:justify-self-start">
                {state === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <CalendarCheck2 className="h-4 w-4" />} {b.submit}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({ label, name, error, ...props }: { label: string; name: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <input id={name} name={name} className={clsx("field", error && "!border-red-400")} aria-invalid={!!error} {...props} />
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}
