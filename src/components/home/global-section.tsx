"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import clsx from "clsx";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/motion";
import { useI18n } from "@/i18n/provider";

const Globe = dynamic(() => import("./globe").then((m) => m.Globe), {
  ssr: false,
  loading: () => <div className="aspect-square w-full animate-pulse rounded-full bg-forest-800" />,
});

// Indexed like content.regions: United States, Africa, Europe, The Americas.
const focusPoints: [number, number][] = [[-85, 36], [15, 4], [6, 46], [-62, 8]];

export function GlobalSection({ showCta = true }: { showCta?: boolean }) {
  const { t, c } = useI18n();
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-forest-950 py-24 text-white lg:py-32">
      <div className="grid-lines-dark pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute right-0 top-1/2 h-[700px] w-[700px] -translate-y-1/2 translate-x-1/4 rounded-full bg-emerald-500/10 blur-[140px]" />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-2">
        <div>
          <SectionHeading
            dark
            eyebrow={t.global.eyebrow}
            title={t.global.title}
            highlight={t.global.highlight}
            intro={t.global.intro}
          />

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {c.regions.map((r, i) => (
              <Reveal key={r.name} delay={0.08 * i}>
                <button
                  type="button"
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  className={clsx(
                    "group h-full w-full rounded-2xl p-5 text-left ring-1 transition-all duration-500",
                    active === i ? "bg-emerald-500 text-forest-950 ring-emerald-400" : "bg-white/[0.04] ring-white/10 hover:bg-white/[0.08]",
                  )}
                  aria-pressed={active === i}
                >
                  <span className="flex items-center gap-2 font-display text-lg font-bold">
                    <MapPin className={clsx("h-4 w-4", active === i ? "text-forest-900" : "text-emerald-400")} /> {r.name}
                  </span>
                  <span className={clsx("mt-2 block text-sm leading-relaxed", active === i ? "text-forest-950/80" : "text-white/60")}>{r.body}</span>
                </button>
              </Reveal>
            ))}
          </ul>

          {showCta && (
            <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
              <ButtonLink href="/global-connections">{t.global.explore}</ButtonLink>
              <ButtonLink href="/contact?type=PARTNERSHIP" variant="outline-light">{t.common.becomePartner}</ButtonLink>
            </Reveal>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-[560px]"
        >
          <div className="absolute inset-[-8%] rounded-full border border-dashed border-emerald-400/20 animate-spin-slow" />
          <div className="absolute inset-[-16%] rounded-full border border-white/5" />
          <Globe focus={active !== null ? focusPoints[active] : undefined} label={t.global.globeLabel} />
          <div className="absolute -bottom-2 left-1/2 flex -translate-x-1/2 gap-2 rounded-full bg-forest-900/90 px-4 py-2 text-xs font-semibold ring-1 ring-white/10 backdrop-blur">
            {c.site.regions.map((r, i) => (
              <span key={r} className="flex items-center gap-2">{i > 0 && <span className="h-1 w-1 rounded-full bg-emerald-400" />}{r}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
