import type { Inquiry } from "@prisma/client";

/**
 * Notify the team of a new lead. Every inquiry is already stored in the CRM (admin dashboard);
 * this optional webhook forwards it to email/Slack/Zapier/Make etc. once NOTIFY_WEBHOOK_URL is configured.
 */
export async function notifyNewInquiry(inquiry: Inquiry) {
  const url = process.env.NOTIFY_WEBHOOK_URL;
  if (!url) return;
  await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      event: "inquiry.created",
      id: inquiry.id,
      type: inquiry.type,
      name: inquiry.fullName,
      email: inquiry.email,
      company: inquiry.company,
      service: inquiry.service,
      createdAt: inquiry.createdAt,
    }),
    signal: AbortSignal.timeout(5000),
  });
}
