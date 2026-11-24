"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import { AnimatePresence, motion } from "framer-motion";
import { Link, useI18n } from "@/i18n/provider";

const KEY = "mm_cookie_consent";
type Consent = "all" | "essential";

/** Essential cookies only by default; analytics loads solely after an explicit "Accept analytics" choice. */
export function CookieConsent() {
  const { t } = useI18n();
  const [consent, setConsent] = useState<Consent | null>(null);
  const [ready, setReady] = useState(false);
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  useEffect(() => {
    try { setConsent((localStorage.getItem(KEY) as Consent) || null); } catch { /* storage blocked */ }
    setReady(true);
    const reopen = () => setConsent(null);
    window.addEventListener("mm:cookie-settings", reopen);
    return () => window.removeEventListener("mm:cookie-settings", reopen);
  }, []);

  function choose(c: Consent) {
    try { localStorage.setItem(KEY, c); } catch { /* ignore */ }
    setConsent(c);
  }

  return (
    <>
      {consent === "all" && gaId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
          <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`}</Script>
        </>
      )}
      <AnimatePresence>
        {ready && consent === null && (
          <motion.div
            initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}
            className="fixed inset-x-4 bottom-4 z-[60] mx-auto max-w-3xl rounded-2xl bg-forest-900 p-5 text-white shadow-lift ring-1 ring-white/10 sm:flex sm:items-center sm:gap-6"
            role="dialog" aria-label={t.cookie.dialog}
          >
            <p className="text-sm leading-relaxed text-white/75">
              {t.cookie.text}{" "}
              <Link href="/cookie-policy" className="text-emerald-300 underline">{t.cookie.policy}</Link>
            </p>
            <div className="mt-4 flex shrink-0 gap-2 sm:mt-0">
              <button onClick={() => choose("essential")} className="rounded-full px-4 py-2.5 text-xs font-bold uppercase tracking-wider ring-1 ring-white/25 hover:bg-white/10">{t.cookie.essential}</button>
              <button onClick={() => choose("all")} className="rounded-full bg-emerald-500 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-forest-950 hover:bg-emerald-400">{t.cookie.accept}</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function CookieSettingsLink() {
  const { t } = useI18n();
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event("mm:cookie-settings"))} className="hover:text-white">
      {t.cookie.settings}
    </button>
  );
}
