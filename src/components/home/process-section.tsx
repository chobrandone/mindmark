"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Compass, Lightbulb, Rocket, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { useI18n } from "@/i18n/provider";

const icons = [Compass, Lightbulb, Rocket, TrendingUp];
const ease = [0.22, 1, 0.36, 1] as const;

export function ProcessSection(props: { steps?: { title: string; body: string }[]; eyebrow?: string; title?: string; highlight?: string[] }) {
  const { t, c } = useI18n();
  const steps = props.steps ?? c.processSteps;
  const eyebrow = props.eyebrow ?? t.process.eyebrow;
  const title = props.title ?? t.process.title;
  const highlight = props.highlight ?? (props.title ? [] : t.process.highlight);
  const reduce = useReducedMotion();
  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading align="center" eyebrow={eyebrow} title={title} highlight={highlight} className="max-w-4xl" />

        <div className="relative mt-20">
          {/* Animated connector line */}
          <svg className="pointer-events-none absolute left-0 right-0 top-[52px] hidden h-4 w-full lg:block" preserveAspectRatio="none" viewBox="0 0 100 4" aria-hidden>
            <line x1="12" y1="2" x2="88" y2="2" stroke="#e6ece8" strokeWidth="0.4" strokeDasharray="1 1" />
            <motion.line
              x1="12" y1="2" x2="88" y2="2" stroke="#10b981" strokeWidth="0.5"
              initial={reduce ? false : { pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, margin: "-120px" }}
              transition={{ duration: 2, ease }}
            />
          </svg>

          <ol className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {steps.map((s, i) => {
              const I = icons[i % icons.length];
              return (
                <motion.li
                  key={s.title}
                  initial={reduce ? false : { opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7, delay: 0.25 * i, ease }}
                  className="group relative text-center"
                >
                  <div className="relative mx-auto h-[104px] w-[104px]">
                    <motion.span
                      className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-500/40"
                      animate={reduce ? undefined : { rotate: 360 }}
                      transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
                    />
                    <span className="absolute inset-3 grid place-items-center rounded-full bg-forest-700 text-white shadow-lift transition-all duration-500 group-hover:scale-105 group-hover:bg-emerald-500 group-hover:text-forest-950">
                      <I className="h-8 w-8" strokeWidth={1.5} />
                    </span>
                    <span className="absolute -right-1 -top-1 grid h-8 w-8 place-items-center rounded-full bg-emerald-500 font-display text-xs font-extrabold text-forest-950 ring-4 ring-white">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-7 font-display text-xl font-bold text-forest-900">{s.title}</h3>
                  <p className="mx-auto mt-3 max-w-[260px] text-sm leading-relaxed text-slate-ink">{s.body}</p>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
