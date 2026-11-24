"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Link } from "@/i18n/provider";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import clsx from "clsx";
import { images } from "@/content/site";
import { useI18n } from "@/i18n/provider";

export type ProjectCard = {
  slug: string; title: string; division: string; status: "COMPLETED" | "ONGOING" | "PROPOSED";
  location: string; summary: string; imageUrl: string | null;
};

const statusStyle = {
  COMPLETED: "bg-emerald-500 text-forest-950",
  ONGOING: "bg-white text-forest-800",
  PROPOSED: "bg-amber-300 text-amber-950",
} as const;

export function ProjectShowcase({ projects }: { projects: ProjectCard[] }) {
  const { t, c } = useI18n();
  const divisions = c.divisions;
  const [filter, setFilter] = useState<string>("ALL");
  const available = useMemo(() => new Set(projects.map((p) => p.division)), [projects]);
  const tabs = [{ key: "ALL", label: t.projects.filterAll }, ...divisions.filter((d) => available.has(d.key)).map((d) => ({ key: d.key, label: d.shortTitle }))];
  const shown = filter === "ALL" ? projects : projects.filter((p) => p.division === filter);

  return (
    <div>
      {tabs.length > 2 && (
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.projects.filterLabel}>
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={filter === t.key}
              onClick={() => setFilter(t.key)}
              className={clsx("relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors", filter === t.key ? "text-white" : "bg-mist text-forest-800 hover:bg-mist-200")}
            >
              {filter === t.key && <motion.span layoutId="project-filter" className="absolute inset-0 rounded-full bg-forest-700" transition={{ type: "spring", damping: 26, stiffness: 300 }} />}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
      )}

      <motion.div layout className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => {
            const div = divisions.find((d) => d.key === p.division);
            return (
              <motion.article
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="group overflow-hidden rounded-[24px] bg-white shadow-card ring-1 ring-forest-900/5"
              >
                <Link href={`/our-projects/${p.slug}`} className="block">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={p.imageUrl || div?.image || images.office} alt="" fill sizes="(min-width:1024px) 30vw, (min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                    <span className={clsx("absolute left-4 top-4 rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider", statusStyle[p.status])}>
                      {t.projects.status[p.status]}
                    </span>
                    <span className="absolute bottom-4 right-4 grid h-12 w-12 translate-y-4 place-items-center rounded-full bg-emerald-500 text-forest-950 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-wider">
                      <span className="text-emerald-600">{div?.shortTitle}</span>
                      <span className="flex items-center gap-1 text-slate-ink"><MapPin className="h-3.5 w-3.5" />{p.location}</span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold leading-snug text-forest-900 transition-colors group-hover:text-forest-600">{p.title}</h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-ink">{p.summary}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-forest-700 group-hover:text-emerald-600">
                      {t.common.viewProject} <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
