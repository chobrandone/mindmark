"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CalendarCheck2, MessageSquareText } from "lucide-react";
import clsx from "clsx";
import { Link, useI18n } from "@/i18n/provider";
import { stripLocale } from "@/i18n/config";

/** Phone-only sticky action bar, shown after the visitor scrolls past the hero. */
export function MobileCtaBar() {
  const { t, bookingEnabled } = useI18n();
  const path = stripLocale(usePathname() || "/");
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (path.startsWith("/book-consultation") || path.startsWith("/contact") || path.startsWith("/join")) return null;

  return (
    <div
      className={clsx(
        "fixed inset-x-0 bottom-0 z-40 border-t border-forest-900/10 bg-white/95 px-3 pb-[calc(env(safe-area-inset-bottom)+0.6rem)] pt-2.5 backdrop-blur-xl transition-transform duration-300 md:hidden",
        show ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className={clsx("grid gap-2", bookingEnabled ? "grid-cols-2" : "grid-cols-1")}>
{bookingEnabled && (
        <Link href="/book-consultation" className="inline-flex items-center justify-center gap-2 rounded-full bg-forest-700 px-3 py-3 text-[0.8rem] font-bold text-white">
          <CalendarCheck2 className="h-4 w-4 shrink-0" /> <span className="truncate">{t.common.mobileBook}</span>
        </Link>
        )}
        <Link href="/contact?type=PROPOSAL" className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-3 py-3 text-[0.8rem] font-bold text-forest-950">
          <MessageSquareText className="h-4 w-4 shrink-0" /> <span className="truncate">{bookingEnabled ? t.common.mobileProposal : t.common.requestProposal}</span>
        </Link>
      </div>
    </div>
  );
}
