"use client";

import { ButtonLink } from "@/components/ui/button";
import { useI18n } from "@/i18n/provider";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <section className="grid min-h-[80vh] place-items-center bg-mist px-5 pt-32 text-center">
      <div>
        <p className="font-display text-8xl font-extrabold text-emerald-500">404</p>
        <h1 className="mt-4 font-display text-3xl font-extrabold text-forest-900">{t.notFound.title}</h1>
        <p className="mt-3 text-slate-ink">{t.notFound.body}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/">{t.common.backHome}</ButtonLink>
          <ButtonLink href="/contact" variant="outline">{t.common.contactUs}</ButtonLink>
        </div>
      </div>
    </section>
  );
}
