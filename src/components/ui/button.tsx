import { Link } from "@/i18n/provider";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-light" | "outline";

const styles: Record<Variant, string> = {
  primary: "bg-emerald-500 text-forest-950 hover:bg-emerald-400 shadow-[0_10px_30px_-10px_rgb(16_185_129/0.7)]",
  secondary: "bg-forest-700 text-white hover:bg-forest-600",
  ghost: "text-forest-700 hover:text-emerald-600 !px-0 !py-0",
  light: "bg-white text-forest-800 hover:bg-mist",
  "outline-light": "border border-white/30 text-white hover:bg-white/10 hover:border-white/60",
  outline: "border border-forest-700/20 text-forest-800 hover:border-forest-700 hover:bg-forest-700 hover:text-white",
};

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 disabled:opacity-60 disabled:pointer-events-none";

function Arrow() {
  return (
    <span className="relative grid h-6 w-6 place-items-center overflow-hidden rounded-full bg-black/10">
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-5 group-hover:translate-x-5" />
      <ArrowUpRight className="absolute h-3.5 w-3.5 -translate-x-5 translate-y-5 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
    </span>
  );
}

export function ButtonLink({
  href, children, variant = "primary", arrow = true, className,
}: { href: string; children: ReactNode; variant?: Variant; arrow?: boolean; className?: string }) {
  return (
    <Link href={href} className={clsx(base, styles[variant], className)}>
      {children}
      {arrow && variant !== "ghost" && <Arrow />}
      {variant === "ghost" && <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />}
    </Link>
  );
}

export function Button({ variant = "primary", className, children, arrow = false, ...props }: ComponentProps<"button"> & { variant?: Variant; arrow?: boolean }) {
  return (
    <button className={clsx(base, styles[variant], className)} {...props}>
      {children}
      {arrow && <Arrow />}
    </button>
  );
}
