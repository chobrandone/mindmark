import Link from "next/link";
import { prisma } from "@/lib/db";
import { AdminHeader, Badge, Card } from "@/components/admin/ui";
import { RowDelete } from "@/components/admin/row-delete";
import { divisionByKey } from "@/content/site";
import { projectStatusLabel } from "@/lib/labels";

export const metadata = { title: "Projects" };

export default async function ProjectsAdmin() {
  const rows = await prisma.project.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }] });
  return (
    <>
      <AdminHeader title="Projects" description="Publish only verified work with client permission. Initiatives still in development must use the Proposed status." action={{ href: "/admin/projects/new", label: "New project" }} />
      <Card className="overflow-x-auto !p-0">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-mist-200 text-xs uppercase tracking-wider text-slate-ink">
            <tr><th className="px-5 py-3">Title</th><th className="px-5 py-3">Division</th><th className="px-5 py-3">Status</th><th className="px-5 py-3">Visibility</th><th className="px-5 py-3" /></tr>
          </thead>
          <tbody className="divide-y divide-mist-200">
            {rows.map((p) => (
              <tr key={p.id} className="hover:bg-mist/60">
                <td className="px-5 py-3"><Link href={`/admin/projects/${p.id}`} className="font-semibold text-forest-900 hover:underline">{p.title}</Link><span className="block text-xs text-slate-ink">{p.location}</span></td>
                <td className="px-5 py-3">{divisionByKey[p.division].shortTitle}</td>
                <td className="px-5 py-3"><Badge tone={p.status === "PROPOSED" ? "amber" : p.status === "COMPLETED" ? "green" : "blue"}>{projectStatusLabel[p.status]}</Badge></td>
                <td className="px-5 py-3">{p.published ? <Badge tone="green">Published</Badge> : <Badge>Draft</Badge>}{p.featured && <span className="ml-2"><Badge tone="dark">Featured</Badge></span>}{p.kind === "FOUNDER_EXPERIENCE" && <span className="ml-2"><Badge tone="amber">Founder experience</Badge></span>}</td>
                <td className="px-5 py-3 text-right"><RowDelete kind="project" id={p.id} /></td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={5} className="px-5 py-12 text-center text-slate-ink">No projects yet.</td></tr>}
          </tbody>
        </table>
      </Card>
    </>
  );
}
