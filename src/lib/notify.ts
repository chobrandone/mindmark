import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { rateLimit } from "./rate-limit";

/**
 * Lead notifications. Every submission is always stored in the database (admin CRM) first;
 * these are best-effort extras that never block or fail a submission:
 *  - Email to the team (TEAM_NOTIFY_EMAIL) and a confirmation to the visitor, when SMTP_* is configured.
 *  - JSON webhook (NOTIFY_WEBHOOK_URL) for Slack / Zapier / Make / a CRM.
 *
 * Visitor emails go to an address anyone could have typed in, so they contain only our own fixed wording (plus the
 * booking time), never text from the form, and are capped per address and overall.
 */
const HOUR = 3600_000;
const autoReply = { "Auto-Submitted": "auto-replied", "X-Auto-Response-Suppress": "All" };

let transporter: Transporter | null | undefined;
function getTransporter() {
  if (transporter !== undefined) return transporter;
  const host = process.env.SMTP_HOST;
  transporter = host
    ? nodemailer.createTransport({
        host,
        port: Number(process.env.SMTP_PORT ?? 587),
        secure: Number(process.env.SMTP_PORT ?? 587) === 465,
        auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
      })
    : null;
  return transporter;
}

const from = () => process.env.MAIL_FROM ?? "Mind Mark International <no-reply@localhost>";
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function layout(title: string, bodyHtml: string) {
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#10282c">
  <div style="background:#ffffff;border:1px solid #d9eae8;border-bottom:4px solid #40b984;padding:20px 24px;border-radius:12px 12px 0 0"><img src="${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/logo.png" alt="Mind Mark International" width="140" style="display:block;color:#06292f;font-weight:800;font-size:18px"></div>
  <div style="border:1px solid #d9eae8;border-top:0;padding:24px;border-radius:0 0 12px 12px">
    <h2 style="margin:0 0 12px;font-size:20px">${esc(title)}</h2>${bodyHtml}
  </div></div>`;
}

type Kind = "inquiry" | "booking" | "signup";

const confirmations: Record<Kind, Record<"en" | "fr", { subject: string; body: string }>> = {
  inquiry: {
    en: { subject: "We received your inquiry — Mind Mark International", body: "Thank you for contacting Mind Mark International. A member of our team will review your message and respond with next steps." },
    fr: { subject: "Nous avons bien reçu votre demande — Mind Mark International", body: "Merci d’avoir contacté Mind Mark International. Un membre de notre équipe étudiera votre message et vous répondra avec les prochaines étapes." },
  },
  booking: {
    en: { subject: "Your consultation request — Mind Mark International", body: "Thank you for requesting a consultation. We will confirm your appointment by email shortly. Requested time:" },
    fr: { subject: "Votre demande de consultation — Mind Mark International", body: "Merci pour votre demande de consultation. Nous vous confirmerons le rendez-vous par e-mail très prochainement. Créneau demandé :" },
  },
  signup: {
    en: { subject: "Welcome to the Mind Mark International network", body: "Thank you for joining our network. We will keep you informed about relevant opportunities, programs and events across Africa, Europe and the Americas." },
    fr: { subject: "Bienvenue dans le réseau Mind Mark International", body: "Merci d’avoir rejoint notre réseau. Nous vous tiendrons informé(e) des opportunités, programmes et événements pertinents en Afrique, en Europe et dans les Amériques." },
  },
};

/** Tell a client their consultation was confirmed or cancelled (no-op without SMTP). Returns true if sent. */
export async function sendBookingUpdate(opts: { to: string; locale: string; status: "CONFIRMED" | "CANCELLED"; when: string; ics: string }) {
  const tx = getTransporter();
  if (!tx) return false;
  const fr = opts.locale === "fr";
  const confirmed = opts.status === "CONFIRMED";
  const subject = confirmed
    ? (fr ? "Consultation confirmée — Mind Mark International" : "Consultation confirmed — Mind Mark International")
    : (fr ? "Consultation annulée — Mind Mark International" : "Consultation cancelled — Mind Mark International");
  const body = confirmed
    ? (fr ? "Votre consultation est confirmée pour :" : "Your consultation is confirmed for:")
    : (fr ? "Votre consultation prévue le créneau suivant a été annulée. N’hésitez pas à réserver un autre horaire :" : "Your consultation at the following time has been cancelled. You are welcome to book another time:");
  await tx.sendMail({
    from: from(), to: opts.to, subject,
    html: layout(subject, `<p>${esc(body)} <strong>${esc(opts.when)}</strong></p>`),
    icalEvent: { method: confirmed ? "REQUEST" : "CANCEL", content: opts.ics },
  });
  return true;
}

export async function notifyLead(opts: {
  kind: Kind;
  locale: string;
  name: string;
  email: string;
  summary: Record<string, string | null | undefined>;
  extraForVisitor?: string;
  adminPath: string;
  ics?: string;
}) {
  const tasks: Promise<unknown>[] = [];
  const tx = getTransporter();
  const site = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const rows = Object.entries(opts.summary).filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#47595c">${esc(k)}</td><td>${esc(String(v))}</td></tr>`).join("");

  if (tx && process.env.TEAM_NOTIFY_EMAIL && (await rateLimit("mail:team", 60, HOUR)).ok) {
    tasks.push(tx.sendMail({
      from: from(), to: process.env.TEAM_NOTIFY_EMAIL, replyTo: opts.email,
      subject: `New ${opts.kind}: ${opts.name}`,
      html: layout(`New ${opts.kind} from ${opts.name}`, `<table style="font-size:14px">${rows}</table><p><a href="${site}${opts.adminPath}">Open in admin</a></p>`),
    }));
  }
  if (tx && (await rateLimit(`mail:to:${opts.email}`, 2, 24 * HOUR)).ok && (await rateLimit("mail:visitors", 100, HOUR)).ok) {
    const c = confirmations[opts.kind][opts.locale === "fr" ? "fr" : "en"];
    tasks.push(tx.sendMail({
      from: from(), to: opts.email, subject: c.subject, headers: autoReply,
      html: layout(c.subject, `<p>${esc(c.body)}${opts.extraForVisitor ? ` <strong>${esc(opts.extraForVisitor)}</strong>` : ""}</p>`),
      ...(opts.ics ? { icalEvent: { method: "REQUEST", content: opts.ics } } : {}),
    }));
  }
  if (process.env.NOTIFY_WEBHOOK_URL) {
    tasks.push(fetch(process.env.NOTIFY_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: `${opts.kind}.created`, name: opts.name, email: opts.email, locale: opts.locale, ...opts.summary, admin: `${site}${opts.adminPath}` }),
      signal: AbortSignal.timeout(5000),
    }));
  }
  const results = await Promise.allSettled(tasks);
  results.forEach((r) => r.status === "rejected" && console.error("[notify]", r.reason));
}
