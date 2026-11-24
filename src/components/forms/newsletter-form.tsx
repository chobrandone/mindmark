"use client";

import { useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { Link, useI18n } from "@/i18n/provider";

export function NewsletterForm() {
  const { t, locale } = useI18n();
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setState("loading");
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: fd.get("email"), consent: fd.get("consent") === "on", locale, website: fd.get("website") || undefined }),
    }).catch(() => null);
    setState(res?.ok ? "done" : "error");
  }

  if (state === "done") {
    return (
      <p className="flex items-center gap-3 rounded-full bg-emerald-500/15 px-6 py-4 text-sm font-semibold text-emerald-300" role="status">
        <Check className="h-5 w-5" /> {t.newsletter.success}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md">
      <div className="flex rounded-full bg-white/5 p-1.5 ring-1 ring-white/15 focus-within:ring-emerald-400">
        <label htmlFor="nl-email" className="sr-only">{t.newsletter.label}</label>
        <input id="nl-email" name="email" type="email" required placeholder={t.newsletter.placeholder} autoComplete="email"
          className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white placeholder:text-white/40 focus:outline-none" />
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button type="submit" disabled={state === "loading"}
          className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-5 py-3 text-sm font-bold text-forest-950 transition-colors hover:bg-emerald-400 disabled:opacity-60">
          {state === "loading" ? <Loader2 className="h-4 w-4 animate-spin" /> : <>{t.newsletter.subscribe} <ArrowRight className="h-4 w-4" /></>}
        </button>
      </div>
      <label className="mt-3 flex items-start gap-2 px-2 text-xs text-white/55">
        <input type="checkbox" name="consent" required className="mt-0.5 accent-emerald-500" />
        <span>{t.newsletter.consent} <Link href="/privacy-policy" className="underline hover:text-white">{t.newsletter.privacy}</Link>.</span>
      </label>
      {state === "error" && <p className="mt-2 px-2 text-xs text-red-300" role="alert">{t.newsletter.error}</p>}
    </form>
  );
}
