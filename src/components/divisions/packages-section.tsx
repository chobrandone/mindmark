import { Check, Sparkles } from "lucide-react";
import clsx from "clsx";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import type { Dictionary } from "@/i18n/config";

export type PackageItem = {
  id: string; kind: "PACKAGE" | "RETAINER" | "SUBSCRIPTION" | "PROGRAM" | "PARTNERSHIP"; highlighted: boolean;
  name: string; summary: string; features: string[]; priceLabel: string | null;
};

/** Packages, retainers, subscriptions and programs for one division (managed in Admin → Packages). */
export function PackagesSection({ items, t, title }: { items: PackageItem[]; t: Dictionary; title?: string }) {
  if (items.length === 0) return null;
  const p = t.packages;
  return (
    <section id="packages" className="scroll-mt-28 py-24 lg:py-28">
      <div className="container-x">
        <SectionHeading align="center" eyebrow={p.eyebrow} title={title ?? p.title} intro={p.intro} />
        <Stagger className={clsx("mt-14 grid gap-6", items.length >= 4 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3")}>
          {items.map((pkg) => (
            <StaggerItem key={pkg.id} className="h-full">
              <article
                className={clsx(
                  "relative flex h-full flex-col rounded-[24px] p-8 transition-all duration-500 hover:-translate-y-1",
                  pkg.highlighted ? "bg-forest-800 text-white shadow-lift ring-2 ring-emerald-400" : "bg-white shadow-card ring-1 ring-forest-900/5 hover:shadow-lift",
                )}
              >
                {pkg.highlighted && (
                  <span className="absolute -top-3 left-8 inline-flex items-center gap-1 rounded-full bg-emerald-500 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-forest-950">
                    <Sparkles className="h-3 w-3" /> {p.recommended}
                  </span>
                )}
                <p className={clsx("text-xs font-bold uppercase tracking-[0.16em]", pkg.highlighted ? "text-emerald-300" : "text-emerald-600")}>{p.kinds[pkg.kind]}</p>
                <h3 className="mt-3 font-display text-xl font-bold leading-snug">{pkg.name}</h3>
                <p className={clsx("mt-3 text-sm leading-relaxed", pkg.highlighted ? "text-white/70" : "text-slate-ink")}>{pkg.summary}</p>
                <p className={clsx("mt-6 font-display text-2xl font-extrabold", pkg.highlighted ? "text-white" : "text-forest-900")}>{pkg.priceLabel || p.customQuote}</p>
                <ul className={clsx("mt-6 flex-1 space-y-3 border-t pt-6 text-sm", pkg.highlighted ? "border-white/15" : "border-mist-200")}>
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5">
                      <span className={clsx("mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full", pkg.highlighted ? "bg-emerald-500 text-forest-950" : "bg-emerald-500/15 text-emerald-600")}>
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className={pkg.highlighted ? "text-white/85" : "text-forest-900"}>{f}</span>
                    </li>
                  ))}
                </ul>
                {/* Plain anchor: reloads the same page with ?package=… so the inquiry form below is pre-filled. */}
                <a
                  href={`?package=${encodeURIComponent(pkg.name)}#inquire`}
                  className={clsx(
                    "mt-8 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition-colors",
                    pkg.highlighted ? "bg-emerald-500 text-forest-950 hover:bg-emerald-400" : "bg-forest-700 text-white hover:bg-emerald-500 hover:text-forest-950",
                  )}
                >
                  {p.request}
                </a>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
