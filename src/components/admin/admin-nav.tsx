"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import clsx from "clsx";
import { LayoutDashboard, CalendarClock, Package, Inbox, FolderKanban, MessageSquareQuote, Users, HelpCircle, Mail, UserCog, LogOut, ExternalLink, Menu, X } from "lucide-react";
import { logoutAction } from "@/app/admin/actions/auth";

const items = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/admin/inquiries", label: "Leads & Inquiries", Icon: Inbox },
  { href: "/admin/bookings", label: "Consultations", Icon: CalendarClock },
  { href: "/admin/packages", label: "Packages", Icon: Package },
  { href: "/admin/projects", label: "Projects", Icon: FolderKanban },
  { href: "/admin/testimonials", label: "Testimonials", Icon: MessageSquareQuote },
  { href: "/admin/team", label: "Team", Icon: Users },
  { href: "/admin/faqs", label: "FAQs", Icon: HelpCircle },
  { href: "/admin/subscribers", label: "Newsletter", Icon: Mail },
  { href: "/admin/account", label: "Account", Icon: UserCog },
];

export function AdminNav({ name, email, newLeads, newBookings }: { name: string; email: string; newLeads: number; newBookings: number }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <>
      <div className="flex items-center justify-between bg-forest-900 px-4 py-3 text-white lg:hidden">
        <span className="font-display font-extrabold tracking-wider">MIND MARK <span className="text-xs text-emerald-300">ADMIN</span></span>
        <button onClick={() => setOpen(!open)} aria-label="Toggle menu" className="grid h-10 w-10 place-items-center rounded-lg bg-white/10">{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</button>
      </div>
      <aside className={clsx("flex-col bg-forest-900 text-white lg:sticky lg:top-0 lg:flex lg:h-screen", open ? "flex" : "hidden")}>
        <div className="hidden px-6 py-7 lg:block">
          <p className="font-display text-lg font-extrabold tracking-[0.06em]">MIND MARK</p>
          <p className="text-[0.6rem] font-semibold tracking-[0.3em] text-emerald-300">ADMINISTRATION</p>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-3">
          {items.map(({ href, label, Icon }) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}
              className={clsx("flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors", active(href) ? "bg-emerald-500 text-forest-950" : "text-white/70 hover:bg-white/5 hover:text-white")}>
              <Icon className="h-4 w-4" />
              <span className="flex-1">{label}</span>
              {((href === "/admin/inquiries" && newLeads > 0) || (href === "/admin/bookings" && newBookings > 0)) && (
                <span className={clsx("rounded-full px-2 py-0.5 text-xs font-bold", active(href) ? "bg-forest-900 text-white" : "bg-emerald-500 text-forest-950")}>{href === "/admin/bookings" ? newBookings : newLeads}</span>
              )}
            </Link>
          ))}
        </nav>
        <div className="space-y-2 border-t border-white/10 p-4">
          <a href="/" target="_blank" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white"><ExternalLink className="h-4 w-4" /> View website</a>
          <div className="px-3 pt-2">
            <p className="truncate text-sm font-semibold">{name}</p>
            <p className="truncate text-xs text-white/50">{email}</p>
          </div>
          <form action={logoutAction}>
            <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white"><LogOut className="h-4 w-4" /> Sign out</button>
          </form>
        </div>
      </aside>
    </>
  );
}
