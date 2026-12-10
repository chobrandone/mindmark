"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Loader2, UserPlus } from "lucide-react";
import clsx from "clsx";
import { Link, useI18n } from "@/i18n/provider";
import { useFormGuard } from "./use-form-guard";

const profiles = ["ENTREPRENEUR", "PROFESSIONAL", "BUSINESS", "INVESTOR", "INSTITUTION", "ORGANIZATION", "OTHER"] as const;
type ErrKey = "fullName" | "email" | "profileType" | "consent";

/** "Join our network" registration — creates a NETWORK_SIGNUP lead (and optional newsletter subscription). */
export function SignupForm({ compact = false }: { compact?: boolean }) {
  const { t, c, locale } = useI18n();
  const j = t.join;
  const f = t.form;
  const guard = useFormGuard();
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ErrKey, boolean>>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const payload = {
      type: "NETWORK_SIGNUP",
      fullName: fd.get("fullName"), email: fd.get("email"), company: fd.get("company") || undefined, country: fd.get("country") || undefined,
      profileType: fd.get("profileType") || undefined,
      interests: fd.getAll("interests"),
      details: fd.get("details") || "",
      newsletter: fd.get("newsletter") === "on",
      consent: fd.get("consent") === "on",
      website: fd.get("website") || undefined,
      locale,
      sourcePage: window.location.pathname,
    };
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
          <h3 className="mt-6 font-display text-2xl font-bold text-forest-900">{j.successTitle}</h3>
          <p className="mt-3 max-w-md text-slate-ink">{j.successBody}</p>
        </motion.div>
      ) : (
        <motion.form key="form" onFocus={guard.arm} onSubmit={onSubmit} noValidate className="grid gap-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
          <div className="grid gap-5 sm:grid-cols-2">
            <Input label={`${f.fullName} *`} name="fullName" autoComplete="name" error={err("fullName")} />
            <Input label={`${f.email} *`} name="email" type="email" autoComplete="email" error={err("email")} />
            {!compact && <Input label={f.company} name="company" autoComplete="organization" />}
            {!compact && <Input label={f.country} name="country" autoComplete="country-name" />}
          </div>
          <fieldset>
            <legend className="label">{j.profile} *</legend>
            <div className="flex flex-wrap gap-2">
              {profiles.map((p) => (
                <label key={p} className="cursor-pointer">
                  <input type="radio" name="profileType" value={p} className="peer sr-only" />
                  <span className="inline-block rounded-full border border-mist-200 bg-white px-4 py-2 text-sm font-medium text-forest-900 transition-colors peer-checked:border-forest-700 peer-checked:bg-forest-700 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-gold-500">
                    {j.profiles[p]}
                  </span>
                </label>
              ))}
            </div>
            {err("profileType") && <p className="mt-1.5 text-xs text-red-600">{err("profileType")}</p>}
          </fieldset>
          <fieldset>
            <legend className="label">{j.interests}</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {c.divisions.map((d) => (
                <label key={d.key} className="flex items-center gap-2.5 rounded-xl border border-mist-200 bg-white px-3 py-2.5 text-sm text-forest-900">
                  <input type="checkbox" name="interests" value={d.key} className="h-4 w-4 accent-gold-600" /> {d.shortTitle}
                </label>
              ))}
            </div>
          </fieldset>
          {!compact && (
            <div>
              <label className="label" htmlFor="signup-details">{j.message}</label>
              <textarea id="signup-details" name="details" rows={3} className="field resize-y" />
            </div>
          )}
          <label className="flex items-start gap-3 text-sm text-slate-ink">
            <input type="checkbox" name="newsletter" defaultChecked className="mt-1 h-4 w-4 accent-gold-600" />
            <span>{j.newsletter}</span>
          </label>
          <label className="flex items-start gap-3 text-sm text-slate-ink">
            <input type="checkbox" name="consent" className="mt-1 h-4 w-4 accent-gold-600" />
            <span>{f.consentBefore} <Link href="/privacy-policy" className="font-semibold text-forest-700 underline">{f.privacy}</Link>.</span>
          </label>
          {err("consent") && <p className="-mt-3 text-xs text-red-600">{err("consent")}</p>}
          {error && <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{error}</p>}
          {guard.shield}
          <button type="submit" disabled={state === "loading"}
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-forest-700 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white transition-colors hover:bg-gold-500 hover:text-forest-950 disabled:opacity-60 sm:w-auto sm:justify-self-start">
            {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <UserPlus className="h-4 w-4" />} {j.submit}
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Input({ label, name, error, ...props }: { label: string; name: string; error?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="label" htmlFor={`signup-${name}`}>{label}</label>
      <input id={`signup-${name}`} name={name} className={clsx("field", error && "!border-red-400")} aria-invalid={!!error} {...props} />
      {error && <p className="mt-1.5 text-xs text-red-600">{error}</p>}
    </div>
  );
}
