"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button";
import { images } from "@/content/site";
import { useI18n } from "@/i18n/provider";

const ease = [0.22, 1, 0.36, 1] as const;

/** Calm hero: one photograph, a two-line headline, short copy and two calls to action. */
export function Hero() {
  const { t, c } = useI18n();
  const reduce = useReducedMotion();
  const fade = (delay: number) => (reduce ? {} : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.7, delay, ease } });
  const [line1, ...rest] = c.site.tagline.split(". ");

  return (
    <section className="relative overflow-hidden bg-white pt-[112px] lg:pt-[128px]">
      <div className="container-x grid items-center gap-12 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:py-24">
        <div>
          <motion.h1 {...fade(0)} className="font-display text-[2.4rem] font-extrabold leading-[1.08] text-brand-900 sm:text-5xl xl:text-[3.6rem]">
            <span className="block">{line1}.</span>
            <span className="block text-logo-gradient w-fit">{rest.join(". ")}</span>
          </motion.h1>
          <motion.p {...fade(0.1)} className="mt-6 max-w-xl text-lg leading-relaxed text-slate-ink">{t.review.heroBody}</motion.p>
          <motion.div {...fade(0.2)} className="mt-9 flex flex-wrap items-center gap-4">
            <ButtonLink href="/contact?type=PROPOSAL">{t.common.requestProposal}</ButtonLink>
            <ButtonLink href="/solutions" variant="outline">{t.common.exploreSolutions}</ButtonLink>
          </motion.div>
        </div>

        <motion.div {...(reduce ? {} : { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.9, delay: 0.15 } })} className="relative">
          <div className="absolute -bottom-4 -right-4 h-full w-full rounded-[28px] bg-leaf-500/15" aria-hidden />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[5/4] lg:aspect-[4/5]">
            <Image src={images.hero} alt={t.hero.imgMain} fill priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
