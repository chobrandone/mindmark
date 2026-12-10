import { Link } from "@/i18n/provider";
import { ArrowUpRight } from "lucide-react";
import clsx from "clsx";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outline-light" | "outline";

const styles: Record<Variant, string> = {
  primary: "bg-linear-to-r from-[#40b984] to-leaf-400 text-brand-950 hover:brightness-105 shadow-[0_10px_30px_-12px_rgb(64_185_132/0.65)]",
  secondary: "bg-brand-700 text-white hover:bg-brand-600",
  ghost: "text-brand-700 hover:text-lagoon-600 !px-0 !py-0",
  light: "bg-white text-brand-800 hover:bg-mist",
  "outline-light": "border border-white/30 text-white hover:bg-white/10 hover:border-white/60",
  outline: "border border-brand-700/20 text-brand-800 hover:border-brand-700 hover:bg-brand-700 hover:text-white",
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
