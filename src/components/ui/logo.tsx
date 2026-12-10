import { useId } from "react";
import clsx from "clsx";
import { Link } from "@/i18n/provider";
import { LOGO_MIND, LOGO_STOPS, LOGO_TEXT, LOGO_VIEWBOX } from "./logo-paths";

/** The approved Mind Mark International logo. `dark`: white lettering for dark backgrounds. */
export function LogoMark({ dark = false, className }: { dark?: boolean; className?: string }) {
  // Unique per logo: a gradient shared with a hidden (display: none) logo would not paint.
  const id = `mm-logo-${useId().replace(/[^a-zA-Z0-9-]/g, "")}`;
  return (
    <svg viewBox={LOGO_VIEWBOX} className={clsx("w-auto shrink-0", className)} role="img" aria-label="Mind Mark International">
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="191" y1="0" x2="1409" y2="0">
          {LOGO_STOPS.map(([at, color]) => <stop key={at} offset={`${at}%`} stopColor={color} />)}
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} fillRule="evenodd" d={LOGO_MIND} />
      <path fill={dark ? "#ffffff" : "#1f1d20"} fillRule="evenodd" d={LOGO_TEXT} />
    </svg>
  );
}

export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Mind Mark International — home" className={clsx("inline-flex shrink-0 transition-opacity hover:opacity-85", className)}>
      <LogoMark dark={dark} className="h-14" />
    </Link>
  );
}
