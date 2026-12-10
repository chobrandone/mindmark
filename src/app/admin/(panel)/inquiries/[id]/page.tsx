import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Mail, Phone } from "lucide-react";
import { prisma } from "@/lib/db";
import { Badge, Card } from "@/components/admin/ui";
import { fmtDate, inquiryStatusLabel, inquiryStatusTone, inquiryTypeLabel } from "@/lib/labels";
import { SpamToggle } from "@/components/admin/spam-buttons";
import { InquiryEditor } from "./inquiry-editor";

export const metadata = { title: "Inquiry" };

export default async function InquiryDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const r = await prisma.inquiry.findUnique({ where: { id } });
  if (!r) notFound();
  const rows: [string, string | null][] = [
    ["Type", inquiryTypeLabel[r.type]], ["Company", r.company], ["Title", r.jobTitle], ["Email", r.email], ["Phone / WhatsApp", r.phone],
    ["Country", r.country], ["Service of interest", r.service], ["Budget", r.budget], ["Timeline", r.timeline], ["AI workflow", r.workflow], ["Submitted from", r.sourcePage],
    ["Profile", r.profileType], ["Interests", r.interests.join(", ") || null], ["Language", r.locale === "fr" ? "French — reply in French" : "English"], ["Consent given", r.consent ? "Yes" : "No"], ["Received", fmtDate(r.createdAt)],
  ];
  const wa = r.phone?.replace(/[^\d]/g, "");

  return (
    <>
      <Link href="/admin/inquiries" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-forest-700 hover:underline"><ArrowLeft className="h-4 w-4" /> All inquiries</Link>
      <div className="mb-8 flex flex-wrap items-center gap-4">
        <h1 className="font-display text-3xl font-extrabold text-forest-900">{r.fullName}</h1>
        {r.isSpam ? <Badge tone="red">Spam</Badge> : <Badge tone={inquiryStatusTone[r.status]}>{inquiryStatusLabel[r.status]}</Badge>}
        <SpamToggle id={r.id} isSpam={r.isSpam} />
      </div>
      {r.isSpam && r.spamReason && <p className="mb-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">Why it was held back: {r.spamReason}. Avoid clicking links in this message.</p>}
      <div className="grid gap-6 xl:grid-cols-[1.3fr_1fr]">
        <div className="space-y-6">
          <Card>
            <h2 className="font-display text-lg font-bold text-forest-900">Project details</h2>
            <p className="mt-3 whitespace-pre-line leading-relaxed text-forest-900">{r.details}</p>
          </Card>
          <Card>
            <dl className="grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {rows.map(([k, v]) => (
                <div key={k}><dt className="text-xs font-semibold uppercase tracking-wider text-slate-ink">{k}</dt><dd className="mt-0.5 break-words text-sm text-forest-900">{v || "—"}</dd></div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${r.email}`} className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-5 py-2.5 text-sm font-bold text-white"><Mail className="h-4 w-4" /> Email</a>
              {r.phone && <a href={`tel:${r.phone}`} className="inline-flex items-center gap-2 rounded-full border border-mist-200 px-5 py-2.5 text-sm font-bold text-forest-800"><Phone className="h-4 w-4" /> Call</a>}
              {wa && <a href={`https://wa.me/${wa}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-mist-200 px-5 py-2.5 text-sm font-bold text-forest-800">WhatsApp</a>}
            </div>
          </Card>
        </div>
        <InquiryEditor id={r.id} status={r.status} notes={r.internalNotes} followUpAt={r.followUpAt ? r.followUpAt.toISOString().slice(0, 16) : ""} />
      </div>
    </>
  );
}
