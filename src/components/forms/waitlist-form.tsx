"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import clsx from "clsx";
import { Link, useI18n } from "@/i18n/provider";
import { useFormGuard } from "./use-form-guard";

type ErrKey = "fullName" | "email" | "consent";

/** AI Portal waitlist: name, email, optional company and consent only. */
export function WaitlistForm() {
  const { t, locale } = useI18n();
  const f = t.form;
  const guard = useFormGuard();
  const w = t.review.ai;
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ErrKey, boolean>>>({});

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("loading"); setError(""); setFieldErrors({});
    const res = await guard.submit("/api/inquiries", {
      type: "PORTAL_WAITLIST", fullName: fd.get("fullName"), email: fd.get("email"), company: fd.get("company") || undefined,
      consent: fd.get("consent") === "on", website: fd.get("website") || undefined, locale, sourcePage: window.location.pathname,
    });
    if (res?.ok) { setState("done"); return; }
    setState("idle");
    if (!res) return setError(f.networkError);
    const json = await res.json().catch(() => ({}));
    setFieldErrors(Object.fromEntries((Object.keys(json?.fieldErrors ?? {}) as ErrKey[]).map((k) => [k, true])));
    setError(res.status === 422 ? f.checkFields : res.status === 429 ? f.tooMany : res.status === 403 ? f.verifyFailed : f.serverError);
  }

  if (state === "done") {
    return (
      <p className="flex items-start gap-3 rounded-2xl bg-leaf-500/15 p-5 font-semibold text-leaf-200" role="status">
        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" /> {w.waitlistDone}
      </p>
    );
  }

  const input = (name: ErrKey | "company", label: string, type = "text", autoComplete?: string) => (
    <div>
      <label className="mb-1.5 block text-xs font-semibold text-white/80" htmlFor={`wl-${name}`}>{label}</label>
      <input id={`wl-${name}`} name={name} type={type} autoComplete={autoComplete}
        className={clsx("w-full rounded-xl border bg-white/[0.06] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-leaf-400 focus:outline-none", fieldErrors[name as ErrKey] ? "border-red-400" : "border-white/15")} />
      {fieldErrors[name as ErrKey] && <p className="mt-1 text-xs text-red-300">{f.errors[name as ErrKey]}</p>}
    </div>
  );

  return (
    <form onFocus={guard.arm} onSubmit={onSubmit} noValidate className="grid gap-4">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-4 sm:grid-cols-2">
        {input("fullName", `${f.fullName} *`, "text", "name")}
        {input("email", `${f.email} *`, "email", "email")}
      </div>
      {input("company", f.company, "text", "organization")}
      <label className="flex items-start gap-3 text-xs text-white/65">
        <input type="checkbox" name="consent" className="mt-0.5 h-4 w-4 accent-lagoon-600" />
        <span>{f.consentBefore} <Link href="/privacy-policy" className="underline">{f.privacy}</Link>.</span>
      </label>
      {fieldErrors.consent && <p className="-mt-2 text-xs text-red-300">{f.errors.consent}</p>}
      {error && <p className="rounded-xl bg-red-500/15 px-4 py-3 text-sm text-red-200" role="alert">{error}</p>}
      {guard.shield}
      <button type="submit" disabled={state === "loading"} className="inline-flex items-center justify-center gap-2 rounded-full bg-leaf-500 px-6 py-3.5 text-sm font-bold text-brand-950 hover:bg-leaf-400 disabled:opacity-60 sm:justify-self-start">
        {state === "loading" && <Loader2 className="h-4 w-4 animate-spin" />} {w.waitlistSubmit}
      </button>
    </form>
  );
}
