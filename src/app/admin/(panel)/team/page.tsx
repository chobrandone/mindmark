import Link from "next/link";
import { UserRound } from "lucide-react";
import { prisma } from "@/lib/db";
import { AdminHeader, Badge, Card } from "@/components/admin/ui";
import { RowDelete } from "@/components/admin/row-delete";

export const metadata = { title: "Team" };

export default async function TeamAdmin() {
  const rows = await prisma.teamMember.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });
  return (
    <>
      <AdminHeader title="Team" description="Leadership and team profiles. The team section appears on the website once at least one member is published." action={{ href: "/admin/team/new", label: "Add member" }} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {rows.map((m) => (
          <Card key={m.id} className="flex items-center gap-4">
            <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-mist">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {m.imageUrl ? <img src={m.imageUrl} alt="" className="h-full w-full object-cover" /> : <UserRound className="m-4 h-8 w-8 text-slate-ink" />}
            </div>
            <div className="min-w-0 flex-1">
              <Link href={`/admin/team/${m.id}`} className="block truncate font-semibold text-forest-900 hover:underline">{m.name}</Link>
              <p className="truncate text-sm text-slate-ink">{m.role}</p>
              <div className="mt-1">{m.published ? <Badge tone="green">Published</Badge> : <Badge>Hidden</Badge>}</div>
            </div>
            <RowDelete kind="team" id={m.id} />
          </Card>
        ))}
        {rows.length === 0 && <Card className="text-sm text-slate-ink sm:col-span-2 xl:col-span-3">No team members yet.</Card>}
      </div>
    </>
  );
}
