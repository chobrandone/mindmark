import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

const esc = (v: unknown) => {
  if (v == null) return "";
  let s = v instanceof Date ? v.toISOString() : String(v);
  // Prevent spreadsheet formula injection.
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

function csv(rows: Record<string, unknown>[], cols: string[]) {
  return [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\r\n");
}

export async function GET(_req: Request, { params }: { params: Promise<{ kind: string }> }) {
  if (!(await getSession())) return new Response("Unauthorized", { status: 401 });
  const { kind } = await params;
  let body: string;
  if (kind === "inquiries") {
    const rows = await prisma.inquiry.findMany({ where: { isSpam: false }, orderBy: { createdAt: "desc" } });
    body = csv(rows, ["createdAt", "type", "status", "fullName", "email", "company", "jobTitle", "phone", "country", "service", "budget", "timeline", "workflow", "profileType", "interests", "details", "consent", "locale", "sourcePage", "followUpAt", "internalNotes"]);
  } else if (kind === "subscribers") {
    const rows = await prisma.newsletterSubscriber.findMany({ where: { unsubscribedAt: null }, orderBy: { createdAt: "desc" } });
    body = csv(rows, ["createdAt", "email", "locale", "consent"]);
  } else {
    return new Response("Not found", { status: 404 });
  }
  return new Response("﻿" + body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="mindmark-${kind}-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "no-store",
    },
  });
}
