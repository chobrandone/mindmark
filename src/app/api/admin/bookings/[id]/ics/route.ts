import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { buildIcs } from "@/lib/booking";

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  if (!(await getSession())) return new Response("Unauthorized", { status: 401 });
  const { id } = await params;
  const b = await prisma.booking.findUnique({ where: { id } });
  if (!b) return new Response("Not found", { status: 404 });
  return new Response(buildIcs(b), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="consultation-${b.id}.ics"`,
      "Cache-Control": "no-store",
    },
  });
}
