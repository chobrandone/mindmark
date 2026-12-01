"use client";

import { WhatsAppIcon } from "@/components/ui/icons";
import { site } from "@/content/site";
import { useI18n } from "@/i18n/provider";

/** Floating WhatsApp business chat. Hidden until NEXT_PUBLIC_WHATSAPP_NUMBER is configured. */
export function WhatsAppButton() {
  const { t } = useI18n();
  if (!site.contact.whatsapp) return null;
  return (
    <a
      href={`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(t.whatsapp.message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.label}
      className="fixed bottom-24 right-4 z-40 md:bottom-6 md:right-6 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-forest-950 shadow-lift transition-transform hover:scale-105"
    >
      <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/40" />
      <WhatsAppIcon className="relative h-7 w-7" />
    </a>
  );
}
