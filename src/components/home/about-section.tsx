import Image from "next/image";
import { Eye, Target } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { ImageReveal, Reveal } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { images } from "@/content/site";
import type { I18nProps } from "@/i18n/config";

export function AboutSection({ t }: I18nProps) {
  const a = t.homeAbout;
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <div className="relative pb-16 pr-10 sm:pr-16">
          <div className="dot-pattern absolute -left-6 -top-6 h-40 w-40 opacity-60" />
          <ImageReveal className="relative aspect-[5/6] overflow-hidden rounded-[28px] shadow-lift">
            <Image src={images.about} alt={a.imgMain} fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover" />
          </ImageReveal>
          <ImageReveal delay={0.3} className="absolute bottom-0 right-0 w-[52%] overflow-hidden rounded-2xl border-[8px] border-white shadow-lift">
            <div className="relative aspect-square">
              <Image src={images.aboutSecondary} alt={a.imgSecondary} fill sizes="25vw" className="object-cover" />
            </div>
          </ImageReveal>
          <Reveal delay={0.5} className="absolute left-6 top-6 rounded-2xl bg-forest-800/95 px-5 py-4 text-white shadow-lift backdrop-blur sm:left-8 sm:top-8">
            <p className="font-display text-4xl font-extrabold text-emerald-300">05</p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/75">{a.badge[0]}<br />{a.badge[1]}</p>
          </Reveal>
        </div>

        <div>
          <SectionHeading eyebrow={a.eyebrow} title={a.title} highlight={a.highlight} />
          <Reveal delay={0.1}>
            <p className="mt-6 text-lg leading-relaxed text-slate-ink">{a.body}</p>
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {[
              { Icon: Target, title: a.missionTitle, body: a.mission },
              { Icon: Eye, title: a.visionTitle, body: a.vision },
            ].map(({ Icon, title, body }, i) => (
              <Reveal key={title} delay={0.15 + i * 0.1} className="group rounded-2xl border border-mist-200 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-card">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600 transition-colors duration-500 group-hover:bg-emerald-500 group-hover:text-forest-950">
                  <Icon className="h-6 w-6" strokeWidth={1.6} />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-forest-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-ink">{body}</p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-10 flex flex-wrap items-center gap-6">
            <ButtonLink href="/about" variant="secondary">{a.button}</ButtonLink>
            <p className="font-display text-sm font-bold text-forest-700">{a.tagline}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
