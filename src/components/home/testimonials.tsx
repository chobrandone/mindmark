"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useI18n } from "@/i18n/provider";

export type TestimonialItem = { id: string; quote: string; authorName: string; authorRole: string | null; company: string | null; imageUrl: string | null };

/** Renders only genuine, published testimonials (filtered server-side). Hidden entirely when there are none. */
export function Testimonials({ items }: { items: TestimonialItem[] }) {
  const { t: tr } = useI18n();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const n = items.length;

  useEffect(() => {
    if (n < 2) return;
    const id = setInterval(() => { setDir(1); setI((v) => (v + 1) % n); }, 7000);
    return () => clearInterval(id);
  }, [n]);

  if (n === 0) return null;
  const t = items[i];
  const go = (d: number) => { setDir(d); setI((v) => (v + d + n) % n); };

  return (
    <section className="relative overflow-hidden bg-forest-800 py-24 text-white lg:py-28">
      <div className="dot-pattern pointer-events-none absolute -right-10 top-10 h-64 w-64 opacity-20" />
      <div className="container-x relative">
        <p className="eyebrow eyebrow-light justify-center text-center">{tr.testimonials.eyebrow}</p>
        <div className="relative mx-auto mt-10 max-w-4xl text-center">
          <Quote className="mx-auto h-12 w-12 text-emerald-400" />
          <AnimatePresence mode="wait" custom={dir}>
            <motion.figure
              key={t.id}
              custom={dir}
              initial={{ opacity: 0, x: 60 * dir }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 * dir }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <blockquote className="mt-8 font-display text-2xl font-semibold leading-snug sm:text-3xl">“{t.quote}”</blockquote>
              <figcaption className="mt-10 flex items-center justify-center gap-4">
                {t.imageUrl && <Image src={t.imageUrl} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover ring-2 ring-emerald-400" />}
                <span className="text-left">
                  <span className="block font-bold">{t.authorName}</span>
                  <span className="block text-sm text-white/60">{[t.authorRole, t.company].filter(Boolean).join(", ")}</span>
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
          {n > 1 && (
            <div className="mt-10 flex items-center justify-center gap-4">
              <button onClick={() => go(-1)} aria-label={tr.testimonials.prev} className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-white/20 hover:bg-emerald-500 hover:text-forest-950"><ChevronLeft className="h-5 w-5" /></button>
              <div className="flex gap-2">
                {items.map((x, k) => (
                  <button key={x.id} onClick={() => { setDir(k > i ? 1 : -1); setI(k); }} aria-label={`${tr.testimonials.show} ${k + 1}`}
                    className={`h-2 rounded-full transition-all ${k === i ? "w-8 bg-emerald-400" : "w-2 bg-white/30"}`} />
                ))}
              </div>
              <button onClick={() => go(1)} aria-label={tr.testimonials.next} className="grid h-12 w-12 place-items-center rounded-full ring-1 ring-white/20 hover:bg-emerald-500 hover:text-forest-950"><ChevronRight className="h-5 w-5" /></button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
