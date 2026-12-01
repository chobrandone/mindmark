"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Building2, MapPin } from "lucide-react";
import clsx from "clsx";
import { images } from "@/content/site";
import { Link, useI18n } from "@/i18n/provider";

export type ProjectStatus = "COMPLETED" | "ONGOING" | "PROPOSED";
export type ProjectCard = {
  slug: string; title: string; division: string; status: ProjectStatus;
  location: string; summary: string; imageUrl: string | null;
  client?: string | null; objectives?: string | null; role?: string | null; gallery?: string[];
};

const statusStyle = {
  COMPLETED: "bg-emerald-500 text-forest-950",
  ONGOING: "bg-white text-forest-800",
  PROPOSED: "bg-amber-300 text-amber-950",
} as const;
const statusOrder: ProjectStatus[] = ["COMPLETED", "ONGOING", "PROPOSED"];

/** Filterable portfolio. `variant="grid"` for teasers; `"profiles"` stacks full project profiles vertically. */
export function ProjectShowcase({ projects, variant = "grid" }: { projects: ProjectCard[]; variant?: "grid" | "profiles" }) {
  const { t, c } = useI18n();
  const divisions = c.divisions;
  const [division, setDivision] = useState<string>("ALL");
  const [status, setStatus] = useState<string>("ALL");
  const availableDiv = useMemo(() => new Set(projects.map((p) => p.division)), [projects]);
  const availableStatus = useMemo(() => statusOrder.filter((s) => projects.some((p) => p.status === s)), [projects]);
  const divTabs = [{ key: "ALL", label: t.projects.filterAll }, ...divisions.filter((d) => availableDiv.has(d.key)).map((d) => ({ key: d.key, label: d.shortTitle }))];
  const shown = projects.filter((p) => (division === "ALL" || p.division === division) && (status === "ALL" || p.status === status));

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        {divTabs.length > 2 && (
          <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.projects.filterLabel}>
            {divTabs.map((tab) => (
              <button
                key={tab.key}
                role="tab"
                aria-selected={division === tab.key}
                onClick={() => setDivision(tab.key)}
                className={clsx("relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors", division === tab.key ? "text-white" : "bg-mist text-forest-800 hover:bg-mist-200")}
              >
                {division === tab.key && <motion.span layoutId={`project-filter-${variant}`} className="absolute inset-0 rounded-full bg-forest-700" transition={{ type: "spring", damping: 26, stiffness: 300 }} />}
                <span className="relative">{tab.label}</span>
              </button>
            ))}
          </div>
        )}
        {availableStatus.length > 1 && (
          <div className="flex flex-wrap gap-2" role="group" aria-label={t.projectsExtra.statusLabel}>
            {["ALL", ...availableStatus].map((s) => (
              <button key={s} onClick={() => setStatus(s)} aria-pressed={status === s}
                className={clsx("rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors", status === s ? "border-forest-700 bg-forest-700 text-white" : "border-mist-200 text-forest-800 hover:border-forest-700")}>
                {s === "ALL" ? t.projectsExtra.allStatuses : t.projects.status[s as ProjectStatus]}
              </button>
            ))}
          </div>
        )}
      </div>

      {variant === "grid" ? (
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
                      <span className={clsx("absolute left-4 top-4 rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider", statusStyle[p.status])}>{t.projects.status[p.status]}</span>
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
      ) : (
        <div className="mt-12 space-y-10">
          <AnimatePresence mode="popLayout">
            {shown.map((p, i) => {
              const div = divisions.find((d) => d.key === p.division);
              return (
                <motion.article
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="grid overflow-hidden rounded-[28px] bg-white shadow-card ring-1 ring-forest-900/5 lg:grid-cols-2"
                >
                  <div className={clsx("relative min-h-[280px]", i % 2 && "lg:order-2")}>
                    <Image src={p.imageUrl || div?.detailImage || images.office} alt={p.title} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/50 to-transparent" />
                    <span className={clsx("absolute left-5 top-5 rounded-full px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider", statusStyle[p.status])}>{t.projects.status[p.status]}</span>
                    {!!p.gallery?.length && (
                      <div className="absolute bottom-4 left-4 flex gap-2">
                        {p.gallery.slice(0, 3).map((g) => (
                          <span key={g} className="relative h-14 w-14 overflow-hidden rounded-lg ring-2 ring-white">
                            <Image src={g} alt="" fill sizes="56px" className="object-cover" />
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col p-8 lg:p-10">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold uppercase tracking-wider">
                      <span className="text-emerald-600">{div?.title}</span>
                      <span className="flex items-center gap-1 text-slate-ink"><MapPin className="h-3.5 w-3.5" />{p.location}</span>
                      {p.client && <span className="flex items-center gap-1 text-slate-ink"><Building2 className="h-3.5 w-3.5" />{p.client}</span>}
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-forest-900 lg:text-3xl">{p.title}</h3>
                    <p className="mt-4 leading-relaxed text-slate-ink">{p.summary}</p>
                    {p.objectives && (
                      <div className="mt-6 border-l-2 border-emerald-500 pl-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-forest-700">{t.projectDetail.objectives}</p>
                        <p className="mt-1 line-clamp-3 text-sm text-slate-ink">{p.objectives}</p>
                      </div>
                    )}
                    <Link href={`/our-projects/${p.slug}`} className="group mt-auto inline-flex items-center gap-3 pt-8 font-bold text-forest-700">
                      {t.common.viewProject}
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-forest-700 text-white transition-all duration-500 group-hover:rotate-45 group-hover:bg-emerald-500 group-hover:text-forest-950">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
