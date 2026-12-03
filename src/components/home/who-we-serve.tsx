import { Building2, Flag, Globe2, Handshake, Rocket, Users } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import type { Dictionary } from "@/i18n/config";

const icons = [Building2, Flag, Globe2, Rocket, Handshake, Users];

export function WhoWeServe({ t }: { t: Dictionary }) {
  const w = t.review.whoServe;
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading eyebrow={w.eyebrow} title={w.title} highlight={w.highlight} />
        <Stagger className="mt-12 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {w.items.map(({ title, body }, i) => {
            const I = icons[i];
            return (
              <StaggerItem key={title} className="flex gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-600"><I className="h-5 w-5" /></span>
                <div>
                  <h3 className="font-display text-lg font-bold text-forest-900">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-ink">{body}</p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
