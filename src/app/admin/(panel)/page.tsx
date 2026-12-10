import Link from "next/link";
import { ArrowUpRight, Inbox, FolderKanban, Mail, CalendarClock } from "lucide-react";
import { prisma } from "@/lib/db";
import { AdminHeader, Badge, Card } from "@/components/admin/ui";
import { fmtDate, inquiryStatusLabel, inquiryStatusTone, inquiryTypeLabel } from "@/lib/labels";

export const metadata = { title: "Dashboard" };

export default async function AdminDashboard() {
  const since = new Date(Date.now() - 30 * 24 * 3600 * 1000);
  const [total, last30, byStatus, byType, recent, projects, subscribers, followUps] = await Promise.all([
    prisma.inquiry.count({ where: { isSpam: false } }),
    prisma.inquiry.count({ where: { isSpam: false, createdAt: { gte: since } } }),
    prisma.inquiry.groupBy({ by: ["status"], _count: true, where: { isSpam: false } }),
    prisma.inquiry.groupBy({ by: ["type"], _count: true, where: { isSpam: false, createdAt: { gte: since } } }),
    prisma.inquiry.findMany({ where: { isSpam: false }, orderBy: { createdAt: "desc" }, take: 8 }),
    prisma.project.count({ where: { published: true } }),
    prisma.newsletterSubscriber.count({ where: { unsubscribedAt: null } }),
    prisma.inquiry.findMany({ where: { isSpam: false, followUpAt: { not: null, lte: new Date(Date.now() + 7 * 24 * 3600 * 1000) }, status: { notIn: ["WON", "CLOSED"] } }, orderBy: { followUpAt: "asc" }, take: 5 }),
  ]);
  const statusCount = Object.fromEntries(byStatus.map((s) => [s.status, s._count]));
  const pipeline = ["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL_SENT", "WON", "CLOSED"];
  const maxType = Math.max(1, ...byType.map((t) => t._count));

  return (
    <>
      <AdminHeader title="Dashboard" description="Lead pipeline, content, and newsletter at a glance." />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { Icon: Inbox, label: "Total inquiries", value: total, href: "/admin/inquiries" },
          { Icon: CalendarClock, label: "Inquiries (last 30 days)", value: last30, href: "/admin/inquiries" },
          { Icon: FolderKanban, label: "Published projects", value: projects, href: "/admin/projects" },
          { Icon: Mail, label: "Newsletter subscribers", value: subscribers, href: "/admin/subscribers" },
        ].map(({ Icon, label, value, href }) => (
          <Link key={label} href={href} className="group rounded-2xl bg-white p-6 shadow-card ring-1 ring-forest-900/5 transition-all hover:-translate-y-0.5">
            <div className="flex items-center justify-between">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-500/10 text-gold-600"><Icon className="h-5 w-5" /></span>
              <ArrowUpRight className="h-4 w-4 text-slate-ink opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
            <p className="mt-5 font-display text-3xl font-extrabold text-forest-900">{value}</p>
            <p className="text-sm text-slate-ink">{label}</p>
          </Link>
        ))}
      </div>

      <Card className="mt-6">
        <h2 className="font-display text-lg font-bold text-forest-900">Pipeline</h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {pipeline.map((s) => (
            <Link key={s} href={`/admin/inquiries?status=${s}`} className="rounded-xl bg-mist p-4 hover:bg-mist-200">
              <p className="font-display text-2xl font-extrabold text-forest-900">{statusCount[s] ?? 0}</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-ink">{inquiryStatusLabel[s]}</p>
            </Link>
          ))}
        </div>
      </Card>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-forest-900">Recent inquiries</h2>
            <Link href="/admin/inquiries" className="text-sm font-semibold text-gold-600 hover:underline">View all</Link>
          </div>
          {recent.length === 0 ? (
            <p className="mt-6 text-sm text-slate-ink">No inquiries yet. Submissions from every website form appear here.</p>
          ) : (
            <ul className="mt-4 divide-y divide-mist-200">
              {recent.map((r) => (
                <li key={r.id}>
                  <Link href={`/admin/inquiries/${r.id}`} className="flex flex-wrap items-center gap-3 py-3 hover:bg-mist/60">
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-forest-900">{r.fullName}{r.company && <span className="font-normal text-slate-ink"> · {r.company}</span>}</span>
                      <span className="block text-xs text-slate-ink">{fmtDate(r.createdAt)} · {inquiryTypeLabel[r.type]}</span>
                    </span>
                    <Badge tone={inquiryStatusTone[r.status]}>{inquiryStatusLabel[r.status]}</Badge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <div className="space-y-6">
          <Card>
            <h2 className="font-display text-lg font-bold text-forest-900">Inquiry types (30 days)</h2>
            {byType.length === 0 ? <p className="mt-4 text-sm text-slate-ink">No data yet.</p> : (
              <ul className="mt-4 space-y-3">
                {byType.sort((a, b) => b._count - a._count).map((t) => (
                  <li key={t.type}>
                    <div className="flex justify-between text-sm"><span className="font-medium text-forest-900">{inquiryTypeLabel[t.type]}</span><span className="text-slate-ink">{t._count}</span></div>
                    <div className="mt-1 h-2 rounded-full bg-mist"><div className="h-2 rounded-full bg-gold-500" style={{ width: `${(t._count / maxType) * 100}%` }} /></div>
                  </li>
                ))}
              </ul>
            )}
          </Card>
          <Card>
            <h2 className="font-display text-lg font-bold text-forest-900">Follow-ups due (7 days)</h2>
            {followUps.length === 0 ? <p className="mt-4 text-sm text-slate-ink">Nothing scheduled.</p> : (
              <ul className="mt-4 space-y-2 text-sm">
                {followUps.map((f) => (
                  <li key={f.id}><Link href={`/admin/inquiries/${f.id}`} className="flex justify-between gap-3 hover:underline"><span className="font-medium text-forest-900">{f.fullName}</span><span className="text-slate-ink">{fmtDate(f.followUpAt!)}</span></Link></li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </>
  );
}
