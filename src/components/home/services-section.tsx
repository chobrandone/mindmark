import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Link } from "@/i18n/provider";
import { Icon } from "@/components/ui/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import type { I18nProps } from "@/i18n/config";

export function ServicesSection({ t, c }: I18nProps) {
  return (
    <section className="relative overflow-hidden bg-mist py-24 lg:py-32">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-70" />
      <div className="container-x relative">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={t.services.eyebrow} title={t.services.title} highlight={t.services.highlight} intro={t.services.intro} />
          <Reveal delay={0.2} className="shrink-0">
            <ButtonLink href="/solutions" variant="secondary">{t.common.allSolutions}</ButtonLink>
          </Reveal>
        </div>

        <Stagger className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
          {c.divisions.map((d, i) => (
            <StaggerItem key={d.slug} className={i < 2 ? "lg:col-span-3" : "lg:col-span-2"}>
              <Link
                href={`/solutions/${d.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[24px] bg-white shadow-card ring-1 ring-forest-900/5 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift"
              >
                <div className={`relative overflow-hidden ${i < 2 ? "aspect-[16/8]" : "aspect-[16/10]"}`}>
                  <Image src={d.image} alt="" fill sizes="(min-width:1024px) 40vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-forest-950/10 to-transparent" />
                  <span className="absolute left-5 top-5 rounded-full bg-white/15 px-3 py-1 font-display text-xs font-bold text-white ring-1 ring-white/30 backdrop-blur">{d.number}</span>
                </div>
                <div className="relative flex flex-1 flex-col p-7 pt-10">
                  <span className="absolute -top-7 left-7 grid h-14 w-14 place-items-center rounded-2xl bg-forest-700 text-white shadow-lift transition-all duration-500 group-hover:rotate-[-6deg] group-hover:bg-emerald-500 group-hover:text-forest-950">
                    <Icon name={d.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-forest-900">{d.title}</h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-emerald-600">{d.tagline}</p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-ink">{d.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-forest-700 transition-colors group-hover:text-emerald-600">
                    {t.common.exploreMore}
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-mist transition-all duration-500 group-hover:rotate-45 group-hover:bg-emerald-500 group-hover:text-forest-950">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                </div>
                <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-emerald-500 transition-transform duration-500 group-hover:scale-x-100" />
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
