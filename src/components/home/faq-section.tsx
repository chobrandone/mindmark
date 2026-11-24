"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import clsx from "clsx";
import { SectionHeading } from "@/components/ui/section-heading";
import { ImageReveal, Reveal } from "@/components/ui/motion";
import { ButtonLink } from "@/components/ui/button";
import { images } from "@/content/site";
import { useI18n } from "@/i18n/provider";

export type FaqItem = { id: string; question: string; answer: string };

export function FaqSection({ faqs }: { faqs: FaqItem[] }) {
  const { t } = useI18n();
  const [open, setOpen] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section className="relative overflow-hidden py-24 lg:py-32">
      <div className="container-x grid gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative">
          <SectionHeading eyebrow={t.faq.eyebrow} title={t.faq.title} highlight={t.faq.highlight} intro={t.faq.intro} />
          <div className="relative mt-10 hidden lg:block">
            <ImageReveal className="relative aspect-[4/3] overflow-hidden rounded-[28px]">
              <Image src={images.meeting} alt={t.faq.imgAlt} fill sizes="40vw" className="object-cover" />
            </ImageReveal>
            <Reveal delay={0.4} className="absolute -bottom-8 -right-6 max-w-[260px] rounded-2xl bg-forest-700 p-6 text-white shadow-lift">
              <p className="font-display text-lg font-bold">{t.faq.stillQ}</p>
              <p className="mt-1 text-sm text-white/70">{t.faq.ready}</p>
              <ButtonLink href="/contact" variant="primary" className="mt-4 !px-5 !py-2.5">{t.common.contactUs}</ButtonLink>
            </Reveal>
          </div>
        </div>

        <div className="divide-y divide-mist-200 rounded-[28px] border border-mist-200 bg-white px-2 shadow-card sm:px-4">
          {faqs.map((f, i) => {
            const isOpen = open === f.id;
            return (
              <Reveal key={f.id} delay={0.05 * i}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : f.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${f.id}`}
                    className="flex w-full items-center justify-between gap-6 px-4 py-6 text-left"
                  >
                    <span className={clsx("font-display text-lg font-bold transition-colors", isOpen ? "text-forest-700" : "text-forest-900")}>{f.question}</span>
                    <span className={clsx("grid h-10 w-10 shrink-0 place-items-center rounded-full transition-all duration-500", isOpen ? "rotate-45 bg-emerald-500 text-forest-950" : "bg-mist text-forest-700")}>
                      <Plus className="h-5 w-5" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${f.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-6 pr-16 leading-relaxed text-slate-ink">{f.answer}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
