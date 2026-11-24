import { Download } from "lucide-react";
import { prisma } from "@/lib/db";
import { AdminHeader, Card } from "@/components/admin/ui";
import { RowDelete } from "@/components/admin/row-delete";
import { fmtDate } from "@/lib/labels";

export const metadata = { title: "Newsletter" };

export default async function SubscribersAdmin() {
  const rows = await prisma.newsletterSubscriber.findMany({ where: { unsubscribedAt: null }, orderBy: { createdAt: "desc" }, take: 500 });
  return (
    <>
      <AdminHeader title="Newsletter subscribers" description="Opt-in subscribers from the website footer. Export to your email marketing platform." />
      <div className="mb-4 flex justify-end">
        <a download href="/api/admin/export/subscribers" className="inline-flex items-center gap-2 rounded-full border border-mist-200 bg-white px-5 py-2.5 text-sm font-semibold text-forest-800 hover:bg-mist"><Download className="h-4 w-4" /> Export CSV</a>
      </div>
      <Card className="overflow-x-auto !p-0">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="border-b border-mist-200 text-xs uppercase tracking-wider text-slate-ink"><tr><th className="px-5 py-3">Email</th><th className="px-5 py-3">Subscribed</th><th className="px-5 py-3" /></tr></thead>
          <tbody className="divide-y divide-mist-200">
            {rows.map((s) => (
              <tr key={s.id}><td className="px-5 py-3 font-medium text-forest-900">{s.email} <span className="ml-1 text-xs uppercase text-slate-ink">{s.locale}</span></td><td className="px-5 py-3 text-slate-ink">{fmtDate(s.createdAt)}</td><td className="px-5 py-3 text-right"><RowDelete kind="subscriber" id={s.id} /></td></tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={3} className="px-5 py-12 text-center text-slate-ink">No subscribers yet.</td></tr>}
          </tbody>
        </table>
      </Card>
    </>
  );
}
