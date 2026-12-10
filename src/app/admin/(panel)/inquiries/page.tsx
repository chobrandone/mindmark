import Link from "next/link";
import { Download, Search } from "lucide-react";
import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { AdminHeader, Badge, Card } from "@/components/admin/ui";
import { EmptySpam } from "@/components/admin/spam-buttons";
import { fmtDate, inquiryStatusLabel, inquiryStatusTone, inquiryTypeLabel } from "@/lib/labels";

export const metadata = { title: "Leads & Inquiries" };
const PAGE = 25;

export default async function InquiriesPage({ searchParams }: { searchParams: Promise<{ status?: string; type?: string; q?: string; page?: string; spam?: string }> }) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const spam = sp.spam === "1";
  const where: Prisma.InquiryWhereInput = {
    isSpam: spam,
    ...(sp.status && sp.status in inquiryStatusLabel ? { status: sp.status as Prisma.InquiryWhereInput["status"] } : {}),
    ...(sp.type && sp.type in inquiryTypeLabel ? { type: sp.type as Prisma.InquiryWhereInput["type"] } : {}),
    ...(sp.q ? { OR: [
      { fullName: { contains: sp.q, mode: "insensitive" } },
      { email: { contains: sp.q, mode: "insensitive" } },
      { company: { contains: sp.q, mode: "insensitive" } },
      { details: { contains: sp.q, mode: "insensitive" } },
    ] } : {}),
  };
  const [rows, count, spamCount] = await Promise.all([
    prisma.inquiry.findMany({ where, orderBy: { createdAt: "desc" }, take: PAGE, skip: (page - 1) * PAGE }),
    prisma.inquiry.count({ where }),
    prisma.inquiry.count({ where: { isSpam: true } }),
  ]);
  const pages = Math.max(1, Math.ceil(count / PAGE));
  const qs = (p: number) => new URLSearchParams({ ...(spam ? { spam: "1" } : {}), ...(sp.status ? { status: sp.status } : {}), ...(sp.type ? { type: sp.type } : {}), ...(sp.q ? { q: sp.q } : {}), page: String(p) }).toString();

  return (
    <>
      <AdminHeader title="Leads & Inquiries" description="Every website form submission is captured here. Track status, add notes, and schedule follow-ups." />
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <Link href="/admin/inquiries" className={`rounded-full px-4 py-2 text-sm font-semibold ${!spam ? "bg-forest-700 text-white" : "bg-white ring-1 ring-mist-200"}`}>Leads</Link>
        <Link href="/admin/inquiries?spam=1" className={`rounded-full px-4 py-2 text-sm font-semibold ${spam ? "bg-forest-700 text-white" : "bg-white ring-1 ring-mist-200"}`}>Spam ({spamCount})</Link>
        {spam && spamCount > 0 && <EmptySpam count={spamCount} />}
        {spam && <p className="w-full text-sm text-slate-ink">Held back automatically; no emails were sent. Check it now and then: open a message and choose “Not spam” to move it to your leads.</p>}
      </div>
      <Card className="mb-6">
        <form className="grid gap-3 sm:grid-cols-[1fr_180px_180px_auto_auto]">
          {spam && <input type="hidden" name="spam" value="1" />}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-ink" />
            <input name="q" defaultValue={sp.q} placeholder="Search name, email, company, details…" className="field !pl-9" />
          </div>
          <select name="status" defaultValue={sp.status ?? ""} className="field">
            <option value="">All statuses</option>
            {Object.entries(inquiryStatusLabel).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <select name="type" defaultValue={sp.type ?? ""} className="field">
            <option value="">All types</option>
            {Object.entries(inquiryTypeLabel).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button className="rounded-xl bg-forest-700 px-5 text-sm font-bold text-white">Filter</button>
          <a download href="/api/admin/export/inquiries" className="inline-flex items-center justify-center gap-2 rounded-xl border border-mist-200 px-4 py-3 text-sm font-semibold text-forest-800 hover:bg-mist"><Download className="h-4 w-4" /> CSV</a>
        </form>
      </Card>

      <Card className="overflow-x-auto !p-0">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-mist-200 text-xs uppercase tracking-wider text-slate-ink">
            <tr><th className="px-5 py-3">Received</th><th className="px-5 py-3">Contact</th><th className="px-5 py-3">Type</th><th className="px-5 py-3">Service</th><th className="px-5 py-3">Status</th></tr>
          </thead>
          <tbody className="divide-y divide-mist-200">
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-mist/60">
                <td className="whitespace-nowrap px-5 py-3 text-slate-ink">{fmtDate(r.createdAt)}</td>
                <td className="px-5 py-3">
                  <Link href={`/admin/inquiries/${r.id}`} className="font-semibold text-forest-900 hover:underline">{r.fullName}</Link>
                  <span className="block text-xs text-slate-ink">{r.email}{r.company ? ` · ${r.company}` : ""}</span>
                  {r.spamReason && <span className="block text-xs text-red-700">{r.spamReason}</span>}
                </td>
                <td className="px-5 py-3">{inquiryTypeLabel[r.type]}{r.locale === "fr" && <span className="ml-2 rounded bg-mist-200 px-1.5 py-0.5 text-[0.65rem] font-bold text-forest-800">FR</span>}</td>
                <td className="px-5 py-3 text-slate-ink">{r.service ?? "—"}</td>
                <td className="px-5 py-3"><Badge tone={inquiryStatusTone[r.status]}>{inquiryStatusLabel[r.status]}</Badge></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={5} className="px-5 py-12 text-center text-slate-ink">No inquiries match these filters.</td></tr>}
          </tbody>
        </table>
      </Card>
      {pages > 1 && (
        <div className="mt-5 flex items-center justify-between text-sm">
          <span className="text-slate-ink">{count} results · page {page} of {pages}</span>
          <div className="flex gap-2">
            {page > 1 && <Link href={`?${qs(page - 1)}`} className="rounded-lg bg-white px-4 py-2 font-semibold ring-1 ring-mist-200">Previous</Link>}
            {page < pages && <Link href={`?${qs(page + 1)}`} className="rounded-lg bg-white px-4 py-2 font-semibold ring-1 ring-mist-200">Next</Link>}
          </div>
        </div>
      )}
    </>
  );
}
