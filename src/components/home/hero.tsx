"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Globe2Badge } from "./globe-badge";
import { ButtonLink } from "@/components/ui/button";
import { AnimatedHeading } from "@/components/ui/motion";
import { Icon } from "@/components/ui/icons";
import { images } from "@/content/site";
import { useI18n } from "@/i18n/provider";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const { t, c } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yMain = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const ySmall = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -60]);
  const yShape = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 140]);

  return (
    <section ref={ref} className="relative overflow-hidden bg-mist pt-[112px] lg:pt-[128px]">
      <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <motion.div style={{ y: yShape }} className="pointer-events-none absolute -right-[18%] top-0 hidden h-[130%] w-[62%] -skew-x-[14deg] bg-forest-700 lg:block" />
      <motion.div style={{ y: yShape }} className="pointer-events-none absolute -right-[18%] top-0 hidden h-[130%] w-[63.5%] -skew-x-[14deg] border-l-[10px] border-emerald-500/80 lg:block" />
      <div className="pointer-events-none absolute right-[10%] top-[18%] hidden h-[420px] w-[420px] rounded-full bg-emerald-400/25 blur-[110px] lg:block" />

      <div className="container-x relative grid items-center gap-14 pb-24 pt-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pb-32 lg:pt-16">
        <div className="relative z-10">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}
            className="inline-flex items-center gap-3 rounded-full bg-white px-4 py-2 text-xs font-semibold text-forest-700 shadow-card ring-1 ring-forest-900/5"
          >
            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" /></span>
            {t.hero.pill}
          </motion.p>

          <AnimatedHeading
            as="h1"
            immediate
            delay={0.15}
            text={c.site.tagline}
            highlight={t.hero.highlight}
            className="mt-7 font-display text-[2.6rem] font-extrabold leading-[1.02] text-forest-900 sm:text-6xl xl:text-[4.6rem]"
          />

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.7, ease }}
            className="mt-6 text-lg font-semibold text-forest-700"
          >
            {c.site.subTagline}
          </motion.p>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8, ease }}
            className="mt-4 max-w-xl text-base leading-relaxed text-slate-ink sm:text-lg"
          >
            {t.hero.body}
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.95, ease }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <ButtonLink href="/solutions">{t.common.exploreSolutions}</ButtonLink>
            <ButtonLink href="/contact?type=PROPOSAL" variant="outline">{t.common.requestProposal}</ButtonLink>
          </motion.div>

          <motion.ul
            initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }}
            className="mt-12 flex flex-wrap gap-x-6 gap-y-3 border-t border-forest-900/10 pt-6 text-sm font-medium text-forest-800"
          >
            {t.hero.chips.map((chip) => (
              <li key={chip} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rotate-45 bg-emerald-500" />{chip}</li>
            ))}
          </motion.ul>
        </div>

        <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
          <motion.div style={{ y: yMain }} className="relative">
            <motion.div
              initial={reduce ? false : { clipPath: "inset(100% 0 0 0 round 28px)" }}
              animate={{ clipPath: "inset(0% 0 0 0 round 28px)" }}
              transition={{ duration: 1.3, delay: 0.3, ease }}
              className="relative ml-auto aspect-[4/5] w-[86%] overflow-hidden rounded-[28px] shadow-lift"
            >
              <motion.div initial={reduce ? false : { scale: 1.25 }} animate={{ scale: 1 }} transition={{ duration: 1.8, delay: 0.3, ease }} className="absolute inset-0">
                <Image src={images.hero} alt={t.hero.imgMain} fill priority sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />
            </motion.div>
          </motion.div>

          <motion.div
            style={{ y: ySmall }}
            initial={reduce ? false : { opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.9, ease }}
            className="absolute -left-2 bottom-10 w-[46%] overflow-hidden rounded-2xl border-[6px] border-white shadow-lift sm:-left-6"
          >
            <div className="relative aspect-[4/3]">
              <Image src={images.heroSecondary} alt={t.hero.imgSecondary} fill sizes="25vw" className="object-cover" />
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.1, ease }}
            className="animate-float absolute -left-2 top-8 rounded-2xl bg-white/95 p-4 shadow-lift ring-1 ring-forest-900/5 backdrop-blur sm:-left-10 sm:top-14"
          >
            <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-emerald-600">{t.hero.fiveDivisions}</p>
            <div className="mt-2.5 flex -space-x-2">
              {c.divisions.map((d) => (
                <span key={d.slug} title={d.title} className="grid h-9 w-9 place-items-center rounded-full bg-forest-700 text-white ring-2 ring-white">
                  <Icon name={d.icon} className="h-4 w-4" />
                </span>
              ))}
            </div>
            <p className="mt-2 text-xs font-semibold text-forest-900">{t.hero.coordinated}</p>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 1.3, ease }}
            className="absolute -bottom-6 right-2 sm:right-6"
          >
            <Globe2Badge text={t.hero.badge} label={t.header.megaTitle} />
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 border-y border-forest-900/10 bg-forest-900 py-5 text-white">
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee flex shrink-0 items-center gap-12 pr-12">
            {[...c.divisions, ...c.divisions].map((d, i) => (
              <span key={i} className="flex shrink-0 items-center gap-4 font-display text-lg font-bold tracking-tight text-white/85">
                <Icon name={d.icon} className="h-5 w-5 text-emerald-400" />
                {d.title}
                <span className="ml-8 h-2 w-2 rotate-45 bg-emerald-500" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
