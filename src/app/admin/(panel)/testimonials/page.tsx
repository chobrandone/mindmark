import Link from "next/link";
import { prisma } from "@/lib/db";
import { AdminHeader, Badge, Card } from "@/components/admin/ui";
import { RowDelete } from "@/components/admin/row-delete";

export const metadata = { title: "Testimonials" };

export default async function TestimonialsAdmin() {
  const rows = await prisma.testimonial.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });
  return (
    <>
      <AdminHeader title="Testimonials" description="Genuine client testimonials only. The testimonial section stays hidden on the website until at least one is published with documented client permission." action={{ href: "/admin/testimonials/new", label: "New testimonial" }} />
      <div className="grid gap-4">
        {rows.map((t) => (
          <Card key={t.id} className="flex flex-wrap items-start gap-4">
            <div className="min-w-0 flex-1">
              <Link href={`/admin/testimonials/${t.id}`} className="font-semibold text-forest-900 hover:underline">{t.authorName}{t.company && `, ${t.company}`}</Link>
              <p className="mt-1 line-clamp-2 text-sm text-slate-ink">“{t.quote}”</p>
            </div>
            <div className="flex items-center gap-2">
              {t.clientPermission ? <Badge tone="green">Permission</Badge> : <Badge tone="amber">No permission</Badge>}
              {t.published ? <Badge tone="green">Published</Badge> : <Badge>Hidden</Badge>}
              <RowDelete kind="testimonial" id={t.id} />
            </div>
          </Card>
        ))}
        {rows.length === 0 && <Card className="text-center text-sm text-slate-ink">No testimonials yet. Add them once genuine client testimonials are received.</Card>}
      </div>
    </>
  );
}
