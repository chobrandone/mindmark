import clsx from "clsx";
import { AnimatedHeading, Reveal } from "./motion";

export function SectionHeading({
  eyebrow, title, intro, align = "left", dark = false, highlight, className, as = "h2",
}: {
  eyebrow: string; title: string; intro?: string; align?: "left" | "center"; dark?: boolean;
  highlight?: string[]; className?: string; as?: "h1" | "h2";
}) {
  return (
    <div className={clsx(align === "center" && "mx-auto text-center", "max-w-3xl", className)}>
      <Reveal>
        <span className={clsx("eyebrow", dark && "eyebrow-light", align === "center" && "justify-center")}>{eyebrow}</span>
      </Reveal>
      <AnimatedHeading
        dark={dark}
        as={as}
        text={title}
        highlight={highlight}
        className={clsx("mt-4 text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[3.1rem]", dark ? "text-white" : "text-forest-900")}
      />
      {intro && (
        <Reveal delay={0.15}>
          <p className={clsx("mt-5 text-lg leading-relaxed", dark ? "text-white/70" : "text-slate-ink")}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
