import Link from "next/link";
import { prisma } from "@/lib/db";
import { AdminHeader, Badge, Card } from "@/components/admin/ui";
import { RowDelete } from "@/components/admin/row-delete";

export const metadata = { title: "FAQs" };

export default async function FaqsAdmin() {
  const rows = await prisma.faq.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
  return (
    <>
      <AdminHeader title="FAQs" description="Questions shown in the homepage FAQ accordion." action={{ href: "/admin/faqs/new", label: "New FAQ" }} />
      <div className="grid gap-3">
        {rows.map((f) => (
          <Card key={f.id} className="flex flex-wrap items-center gap-4 !py-4">
            <span className="w-8 text-center font-display font-bold text-slate-ink">{f.sortOrder}</span>
            <div className="min-w-0 flex-1">
              <Link href={`/admin/faqs/${f.id}`} className="font-semibold text-forest-900 hover:underline">{f.question}</Link>
              <p className="truncate text-xs text-slate-ink">{f.category}</p>
            </div>
            {f.published ? <Badge tone="green">Published</Badge> : <Badge>Hidden</Badge>}
            <RowDelete kind="faq" id={f.id} />
          </Card>
        ))}
        {rows.length === 0 && <Card className="text-sm text-slate-ink">No FAQs in the database. The website shows the default approved FAQs until you add some.</Card>}
      </div>
    </>
  );
}
