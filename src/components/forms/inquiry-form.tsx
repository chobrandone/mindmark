"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import clsx from "clsx";
import { Link, useI18n } from "@/i18n/provider";
import { useFormGuard } from "./use-form-guard";

type InquiryType = "GENERAL" | "PROPOSAL" | "PARTNERSHIP" | "DIASPORA" | "AI_DEMO" | "PORTAL_WAITLIST";
type ErrKey = "fullName" | "email" | "details" | "consent";

export function InquiryForm({
  defaultType = "GENERAL", lockType = false, defaultService, submitLabel, sourcePage, compact = false,
}: {
  defaultType?: InquiryType; lockType?: boolean; defaultService?: string; submitLabel?: string; sourcePage?: string; compact?: boolean;
}) {
  const { t, c, locale } = useI18n();
  const f = t.form;
  const guard = useFormGuard();
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ErrKey, boolean>>>({});
  const detailsRef = useRef<HTMLTextAreaElement>(null);
  const [type, setType] = useState<InquiryType>(defaultType);

  // Pre-fill the message when arriving from a package card (?package=Name).
  useEffect(() => {
    const pkg = new URLSearchParams(window.location.search).get("package");
    if (pkg && detailsRef.current && !detailsRef.current.value) detailsRef.current.value = `${t.packages.interestedIn} ${pkg.slice(0, 120)}\n\n`;
  }, [t.packages.interestedIn]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload: Record<string, unknown> = Object.fromEntries(fd.entries());
    payload.consent = fd.get("consent") === "on";
    payload.sourcePage = sourcePage ?? window.location.pathname;
    payload.locale = locale;
    if (lockType) payload.type = defaultType;
    setState("loading"); setError(""); setFieldErrors({});
    const res = await guard.submit("/api/inquiries", payload);
    if (res?.ok) { setState("done"); return; }
    setState("idle");
    if (!res) return setError(f.networkError);
    const json = await res.json().catch(() => ({}));
    const keys = Object.keys(json?.fieldErrors ?? {}) as ErrKey[];
    setFieldErrors(Object.fromEntries(keys.map((k) => [k, true])));
    setError(res.status === 422 ? f.checkFields : res.status === 429 ? f.tooMany : res.status === 403 ? f.verifyFailed : f.serverError);
  }

  const err = (k: ErrKey) => (fieldErrors[k] ? f.errors[k] : undefined);

  return (
    <AnimatePresence mode="wait">
      {state === "done" ? (
        <motion.div key="done" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center rounded-2xl bg-mist px-6 py-14 text-center" role="status">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-gold-500 text-forest-950"><CheckCircle2 className="h-8 w-8" /></span>
          <h3 className="mt-6 font-display text-2xl font-bold text-forest-900">{f.thanksTitle}</h3>
          <p className="mt-3 max-w-md text-slate-ink">{f.thanksBody}</p>
        </motion.div>
      ) : (
        <motion.form key="form" onFocus={guard.arm} onSubmit={onSubmit} noValidate className="grid gap-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label={`${f.fullName} *`} name="fullName" autoComplete="name" error={err("fullName")} required />
            <Field label={`${f.email} *`} name="email" type="email" autoComplete="email" error={err("email")} required />
            <Field label={f.company} name="company" autoComplete="organization" />
            <Field label={f.phone} name="phone" type="tel" autoComplete="tel" />
            <Field label={f.country} name="country" autoComplete="country-name" />
            {!lockType && (
              <div>
                <label className="label" htmlFor="type">{f.inquiryType}</label>
                <select id="type" name="type" defaultValue={defaultType} onChange={(e) => setType(e.target.value as InquiryType)} className="field">
                  {c.inquiryTypes.map((it) => <option key={it.value} value={it.value}>{it.label}</option>)}
                </select>
              </div>
            )}
            {compact && lockType && defaultService ? (
              <input type="hidden" name="service" value={defaultService} />
            ) : (
              <div>
              <label className="label" htmlFor="service">{f.service}</label>
              <select id="service" name="service" defaultValue={defaultService ?? ""} className="field">
                <option value="">{f.selectDivision}</option>
                {c.divisions.map((d) => <option key={d.slug} value={d.title}>{d.title}</option>)}
                <option value={f.multiple}>{f.multiple}</option>
              </select>
            </div>
            )}
            {(type === "PROPOSAL" || type === "PARTNERSHIP") && (
              <div>
                <label className="label" htmlFor="timeline">{t.review.timeline.label}</label>
                <select id="timeline" name="timeline" defaultValue="" className="field">
                  <option value="">—</option>
                  {t.review.timeline.options.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
            )}
            {type === "AI_DEMO" && (
              <div className="sm:col-span-2">
                <label className="label" htmlFor="workflow">{t.review.ai.workflowLabel}</label>
                <select id="workflow" name="workflow" defaultValue={t.review.ai.workflows[0]} className="field">
                  {t.review.ai.workflows.map((o) => <option key={o}>{o}</option>)}
                </select>
              </div>
            )}
          </div>
          <div>
            <label className="label" htmlFor="details">{f.details} *</label>
            <textarea ref={detailsRef} id="details" name="details" rows={compact ? 4 : 6} required className={clsx("field resize-y", err("details") && "!border-red-400")}
              placeholder={f.detailsPlaceholder} aria-invalid={!!err("details")} />
            {err("details") && <p className="mt-1.5 text-xs text-red-600">{err("details")}</p>}
          </div>
          <label className="flex items-start gap-3 text-sm text-slate-ink">
            <input type="checkbox" name="consent" required className="mt-1 h-4 w-4 accent-gold-600" />
            <span>
              {f.consentBefore} <Link href="/privacy-policy" className="font-semibold text-forest-700 underline">{f.privacy}</Link>.
            </span>
          </label>
          {err("consent") && <p className="-mt-3 text-xs text-red-600">{err("consent")}</p>}
          {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}
          {guard.shield}
          <button type="submit" disabled={state === "loading"}
            className="group inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-forest-700 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-gold-500 hover:text-forest-950 disabled:opacity-60 sm:w-auto sm:justify-self-start">
            {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />}
            {submitLabel ?? f.sendInquiry}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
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
