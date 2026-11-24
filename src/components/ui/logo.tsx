import { Link } from "@/i18n/provider";
import clsx from "clsx";

/** Wordmark: MIND MARK dominant, USA as a smaller geographic identifier. Swap for the final logo file once approved. */
export function Logo({ dark = false, className }: { dark?: boolean; className?: string }) {
  return (
    <Link href="/" aria-label="Mind Mark International — home" className={clsx("group inline-flex items-center gap-3", className)}>
      <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-forest-700 text-white shadow-[inset_0_-6px_12px_rgb(0_0_0/0.2)] ring-1 ring-white/10 transition-transform duration-500 group-hover:rotate-[8deg]">
        <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden>
          <path d="M5 24V9l7 9 4-5 4 5 7-9v15" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="16" cy="13" r="2.2" fill="#34d399" />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className={clsx("font-display text-[1.15rem] font-extrabold tracking-[0.06em]", dark ? "text-white" : "text-forest-800")}>
          MIND MARK
        </span>
        <span className={clsx("mt-1 flex items-center gap-1.5 text-[0.58rem] font-semibold tracking-[0.3em]", dark ? "text-emerald-300" : "text-emerald-600")}>
          INTERNATIONAL <span className="h-2.5 w-px bg-current opacity-50" /> USA
        </span>
      </span>
    </Link>
  );
}
