import { CalendarCheck2, UserPlus } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/motion";
import type { Dictionary } from "@/i18n/config";

/** Two lead-generation entry points: join the network, or book a consultation. */
export function LeadBand({ t }: { t: Dictionary }) {
  return (
    <section className="py-20 lg:py-24">
      <div className="container-x grid gap-6 lg:grid-cols-2">
        <Reveal className="relative overflow-hidden rounded-[28px] bg-forest-800 p-8 text-white sm:p-10">
          <div className="dot-pattern pointer-events-none absolute -right-8 -top-8 h-40 w-40 opacity-30" />
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-500 text-forest-950"><UserPlus className="h-6 w-6" /></span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-emerald-300">{t.join.bandEyebrow}</p>
          <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">{t.join.bandTitle}</h2>
          <p className="mt-3 text-white/70">{t.join.bandBody}</p>
          <ButtonLink href="/join" className="mt-7">{t.common.joinNetwork}</ButtonLink>
        </Reveal>
        <Reveal delay={0.1} className="relative overflow-hidden rounded-[28px] bg-mist p-8 sm:p-10">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-forest-700 text-emerald-300"><CalendarCheck2 className="h-6 w-6" /></span>
          <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-emerald-600">{t.booking.eyebrow}</p>
          <h2 className="mt-2 font-display text-2xl font-bold text-forest-900 sm:text-3xl">{t.booking.title}</h2>
          <p className="mt-3 text-slate-ink">{t.booking.benefits.join(" · ")}</p>
          <ButtonLink href="/book-consultation" variant="secondary" className="mt-7">{t.common.bookConsultation}</ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}
