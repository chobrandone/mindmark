import Image from "next/image";
import { UserRound } from "lucide-react";
import { LinkedInIcon } from "@/components/ui/icons";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { SectionHeading } from "@/components/ui/section-heading";
import type { I18nProps } from "@/i18n/config";

export type TeamItem = { id: string; name: string; role: string; bio: string | null; imageUrl: string | null; linkedinUrl: string | null };

/** Leadership & team. Renders only published members from the admin dashboard; hidden when none. */
export function TeamSection({ members, t }: { members: TeamItem[] } & Pick<I18nProps, "t">) {
  if (members.length === 0) return null;
  return (
    <section className="py-24 lg:py-32">
      <div className="container-x">
        <SectionHeading align="center" eyebrow={t.team.eyebrow} title={t.team.title} intro={t.team.intro} />
        <Stagger className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((m) => (
            <StaggerItem key={m.id} className="group">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-mist">
                {m.imageUrl ? (
                  <Image src={m.imageUrl} alt={`${t.team.portraitOf} ${m.name}`} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover grayscale-[30%] transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0" />
                ) : (
                  <div className="grid h-full place-items-center text-forest-700/30"><UserRound className="h-24 w-24" /></div>
                )}
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-forest-950/70 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                {m.linkedinUrl && (
                  <a href={m.linkedinUrl} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} ${t.team.onLinkedIn}`}
                    className="absolute bottom-4 right-4 grid h-11 w-11 translate-y-3 place-items-center rounded-full bg-emerald-500 text-forest-950 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100">
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                )}
              </div>
              <div className="mt-5">
                <h3 className="font-display text-lg font-bold text-forest-900">{m.name}</h3>
                <p className="text-sm font-semibold text-emerald-600">{m.role}</p>
                {m.bio && <p className="mt-2 line-clamp-3 text-sm text-slate-ink">{m.bio}</p>}
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
