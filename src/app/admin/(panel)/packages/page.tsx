import Link from "next/link";
import { prisma } from "@/lib/db";
import { AdminHeader, Badge, Card } from "@/components/admin/ui";
import { RowDelete } from "@/components/admin/row-delete";
import { divisions } from "@/content/site";

export const metadata = { title: "Packages" };

const kindLabel = { PACKAGE: "Package", RETAINER: "Retainer", SUBSCRIPTION: "Subscription", PROGRAM: "Program", PARTNERSHIP: "Partnership" } as const;

export default async function PackagesAdmin() {
  const rows = await prisma.servicePackage.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
  return (
    <>
      <AdminHeader
        title="Packages & offerings"
        description="Packages, retainers, subscriptions and programs shown on each division page. Leave the price empty to show “Custom quote”."
        action={{ href: "/admin/packages/new", label: "New package" }}
      />
      <div className="space-y-8">
        {divisions.map((d) => {
          const items = rows.filter((r) => r.division === d.key);
          return (
            <section key={d.key}>
              <h2 className="mb-3 font-display text-lg font-bold text-forest-900">{d.number} · {d.title}</h2>
              <div className="grid gap-3">
                {items.map((p) => (
                  <Card key={p.id} className="flex flex-wrap items-center gap-4 !py-4">
                    <div className="min-w-0 flex-1">
                      <Link href={`/admin/packages/${p.id}`} className="font-semibold text-forest-900 hover:underline">{p.name}</Link>
                      <p className="truncate text-xs text-slate-ink">{kindLabel[p.kind]} · {p.priceLabel || "Custom quote"}{p.nameFr ? "" : " · no French translation"}</p>
                    </div>
                    {p.highlighted && <Badge tone="dark">Recommended</Badge>}
                    {p.published ? <Badge tone="green">Published</Badge> : <Badge>Hidden</Badge>}
                    <RowDelete kind="package" id={p.id} />
                  </Card>
                ))}
                {items.length === 0 && <Card className="text-sm text-slate-ink">No packages for this division. The section is hidden on its page.</Card>}
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
