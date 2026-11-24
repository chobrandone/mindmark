import Image from "next/image";
import { Bot, CalendarCheck, LineChart, Workflow } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { ImageReveal, Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import type { I18nProps } from "@/i18n/config";

const icons = [Bot, CalendarCheck, LineChart, Workflow];

export function AiBand({ t, c }: I18nProps) {
  const tech = c.divisions.find((d) => d.key === "TECHNOLOGY")!;
  return (
    <section className="relative overflow-hidden bg-mist py-24 lg:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <SectionHeading eyebrow={t.ai.eyebrow} title={t.ai.title} highlight={t.ai.highlight} intro={t.ai.intro} />
          <div className="mt-10 grid grid-cols-2 gap-4">
            {t.ai.items.map((label, i) => {
              const I = icons[i];
              return (
                <Reveal key={label} delay={0.08 * i} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card ring-1 ring-forest-900/5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-forest-700 text-emerald-300"><I className="h-5 w-5" /></span>
                  <span className="text-sm font-semibold text-forest-900">{label}</span>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
            <ButtonLink href="/ai-portal#demo">{t.ai.demo}</ButtonLink>
            <ButtonLink href={`/solutions/${tech.slug}`} variant="outline">{t.ai.explore}</ButtonLink>
          </Reveal>
        </div>
        <div className="relative">
          <ImageReveal className="relative aspect-[5/4] overflow-hidden rounded-[28px] shadow-lift">
            <Image src={tech.detailImage} alt={t.ai.imgAlt} fill sizes="(min-width:1024px) 45vw, 90vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-forest-950/70 via-forest-900/20 to-transparent" />
          </ImageReveal>
          <Reveal delay={0.5} className="absolute -bottom-8 left-6 right-6 rounded-2xl bg-forest-900 p-6 text-white shadow-lift sm:left-auto sm:right-[-1rem] sm:w-[300px]">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">{t.ai.portalEyebrow}</p>
            <p className="mt-2 font-display text-lg font-bold leading-snug">{t.ai.portalTitle}</p>
            <p className="mt-2 text-sm text-white/65">{t.ai.portalBody}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
