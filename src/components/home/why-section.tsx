import Image from "next/image";
import { Icon } from "@/components/ui/icons";
import { Stagger, StaggerItem, Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Counter } from "./counter";
import { images } from "@/content/site";
import type { I18nProps } from "@/i18n/config";

export function WhySection({ t, c }: I18nProps) {
  return (
    <section className="relative overflow-hidden bg-forest-900 py-24 text-white lg:py-32">
      <div className="pointer-events-none absolute inset-0">
        <Image src={images.city} alt="" fill sizes="100vw" className="object-cover opacity-[0.12] mix-blend-luminosity" />
        <div className="grid-lines-dark absolute inset-0" />
        <div className="absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-emerald-500/15 blur-[120px]" />
      </div>

      <div className="container-x relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <SectionHeading dark eyebrow={t.why.eyebrow} title={t.why.title} highlight={t.why.highlight} />
          <Reveal delay={0.15}>
            <p className="text-lg leading-relaxed text-white/70">{t.why.body}</p>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid gap-px overflow-hidden rounded-[28px] bg-white/10 ring-1 ring-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {c.whyUs.map((w, i) => (
            <StaggerItem key={w.title} className="group relative bg-forest-900/80 p-8 backdrop-blur transition-colors duration-500 hover:bg-forest-800 lg:p-10">
              <div className="flex items-start justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-500/10 text-emerald-300 ring-1 ring-emerald-400/20 transition-all duration-500 group-hover:bg-emerald-500 group-hover:text-forest-950">
                  <Icon name={w.icon} className="h-6 w-6" />
                </span>
                <span className="font-display text-sm font-bold text-white/25">0{i + 1}</span>
              </div>
              <h3 className="mt-8 font-display text-xl font-bold">{w.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/65">{w.body}</p>
              <span className="absolute bottom-0 left-0 h-[3px] w-0 bg-emerald-400 transition-all duration-700 group-hover:w-full" />
            </StaggerItem>
          ))}
        </Stagger>

        {/* Verifiable facts only */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-t border-white/10 pt-12 lg:grid-cols-4">
          {c.facts.map((f) => (
            <Reveal key={f.label} className="flex items-center gap-4">
              <span className="font-display text-5xl font-extrabold text-emerald-300 lg:text-6xl"><Counter value={f.value} suffix={f.suffix} /></span>
              <span className="text-sm leading-snug text-white/70">{f.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
