import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { AdminNav } from "@/components/admin/admin-nav";

export const metadata: Metadata = { title: { default: "Admin", template: "%s · Admin — Mind Mark International" }, robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await requireAdmin();
  const [newLeads, newBookings] = await Promise.all([
    prisma.inquiry.count({ where: { status: "NEW", isSpam: false } }),
    prisma.booking.count({ where: { status: "REQUESTED", startsAt: { gte: new Date() } } }),
  ]);
  return (
    <div className="min-h-screen bg-mist lg:grid lg:grid-cols-[260px_1fr]">
      <AdminNav name={session.name} email={session.email} newLeads={newLeads} newBookings={newBookings} />
      <div className="min-w-0 px-4 py-8 sm:px-8 lg:px-10 lg:py-10">{children}</div>
    </div>
  );
}
