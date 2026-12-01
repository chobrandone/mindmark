"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";

export type FormState = { error?: string; ok?: boolean };

const MAX_UPLOAD = 4 * 1024 * 1024;
const IMAGE_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);

const str = (max: number) => z.string().trim().max(max);
const optStr = (max: number) => z.string().trim().max(max).optional().transform((v) => (v ? v : null));
const bool = z.preprocess((v) => v === "on" || v === "true", z.boolean());
const int = z.preprocess((v) => (v === "" || v == null ? 0 : Number(v)), z.number().int().min(-9999).max(9999));
/** Only our own media endpoint or Unsplash are allowed, so next/image never proxies arbitrary hosts. */
const imageUrl = z
  .string().trim().max(500).optional()
  .transform((v) => (v ? v : null))
  .refine((v) => !v || v.startsWith("/api/media/") || v.startsWith("https://images.unsplash.com/"), "Image URL must be an uploaded image or an images.unsplash.com link.");
const urlOpt = z.string().trim().max(300).optional().transform((v) => (v ? v : null))
  .refine((v) => !v || /^https:\/\/([a-z0-9-]+\.)*linkedin\.com\//i.test(v), "Enter a full https://linkedin.com/… URL.");

/** Store an uploaded image in Postgres; returns its public URL or null when no file was chosen. */
async function saveUpload(file: FormDataEntryValue | null): Promise<string | null> {
  if (!(file instanceof File) || file.size === 0) return null;
  if (file.size > MAX_UPLOAD) throw new Error("Image must be 4 MB or smaller.");
  if (!IMAGE_TYPES.has(file.type)) throw new Error("Image must be JPEG, PNG, WebP, or AVIF.");
  const media = await prisma.media.create({
    data: { filename: file.name.slice(0, 200), mimeType: file.type, size: file.size, data: Buffer.from(await file.arrayBuffer()) },
  });
  return `/api/media/${media.id}`;
}

function fields(fd: FormData) {
  return Object.fromEntries([...fd.entries()].filter(([, v]) => typeof v === "string"));
}

function revalidateSite() {
  revalidatePath("/", "layout");
}

const slugify = (s: string) => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80);

// ---------- Projects ----------
const projectSchema = z.object({
  title: str(200).min(3, "Title is required."),
  slug: optStr(90),
  division: z.enum(["COMMUNICATIONS", "EVENTS", "ADVISORY", "DIASPORA", "TECHNOLOGY"]),
  status: z.enum(["COMPLETED", "ONGOING", "PROPOSED"]),
  location: str(160).min(2, "Location is required."),
  summary: str(1200).min(10, "Add a short description."),
  client: optStr(160),
  clientConsent: bool,
  objectives: optStr(4000),
  role: optStr(4000),
  deliverables: optStr(4000),
  results: optStr(4000),
  titleFr: optStr(200),
  locationFr: optStr(160),
  summaryFr: optStr(1200),
  objectivesFr: optStr(4000),
  roleFr: optStr(4000),
  deliverablesFr: optStr(4000),
  resultsFr: optStr(4000),
  imageUrl,
  published: bool,
  featured: bool,
  sortOrder: int,
});

export async function saveProject(id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = projectSchema.safeParse(fields(fd));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  const data = parsed.data;
  if (data.client && !data.clientConsent) return { error: "A client name can only be saved once client consent is confirmed." };
  const galleryUrls = String(fd.get("gallery") ?? "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
  if (galleryUrls.some((u) => !u.startsWith("/api/media/") && !u.startsWith("https://images.unsplash.com/"))) {
    return { error: "Gallery images must be uploaded images or images.unsplash.com links." };
  }
  try {
    const uploaded = await saveUpload(fd.get("imageFile"));
    const galleryUploads: string[] = [];
    for (const f of fd.getAll("galleryFiles").slice(0, 12)) {
      const url = await saveUpload(f);
      if (url) galleryUploads.push(url);
    }
    const slug = slugify(data.slug || data.title);
    const payload = { ...data, slug, imageUrl: uploaded ?? data.imageUrl, gallery: [...galleryUrls, ...galleryUploads].slice(0, 24) };
    if (id) await prisma.project.update({ where: { id }, data: payload });
    else await prisma.project.create({ data: payload });
  } catch (e) {
    const msg = (e as Error).message;
    return { error: msg.includes("Unique constraint") ? "Another project already uses this slug." : msg };
  }
  revalidateSite();
  redirect("/admin/projects");
}

export async function deleteProject(id: string) {
  await requireAdmin();
  await prisma.project.delete({ where: { id } });
  revalidateSite();
}

// ---------- Testimonials ----------
const testimonialSchema = z.object({
  quote: str(1500).min(10, "Quote is required."),
  quoteFr: optStr(1500),
  authorRoleFr: optStr(120),
  authorName: str(120).min(2, "Author name is required."),
  authorRole: optStr(120),
  company: optStr(160),
  imageUrl,
  clientPermission: bool,
  published: bool,
  sortOrder: int,
});

export async function saveTestimonial(id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = testimonialSchema.safeParse(fields(fd));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  if (parsed.data.published && !parsed.data.clientPermission) return { error: "Testimonials can only be published with documented client permission." };
  try {
    const uploaded = await saveUpload(fd.get("imageFile"));
    const data = { ...parsed.data, imageUrl: uploaded ?? parsed.data.imageUrl };
    if (id) await prisma.testimonial.update({ where: { id }, data });
    else await prisma.testimonial.create({ data });
  } catch (e) {
    return { error: (e as Error).message };
  }
  revalidateSite();
  redirect("/admin/testimonials");
}

export async function deleteTestimonial(id: string) {
  await requireAdmin();
  await prisma.testimonial.delete({ where: { id } });
  revalidateSite();
}

// ---------- Team ----------
const teamSchema = z.object({
  name: str(120).min(2, "Name is required."),
  role: str(120).min(2, "Role is required."),
  bio: optStr(1500),
  roleFr: optStr(120),
  bioFr: optStr(1500),
  imageUrl,
  linkedinUrl: urlOpt,
  published: bool,
  sortOrder: int,
});

export async function saveTeamMember(id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = teamSchema.safeParse(fields(fd));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  try {
    const uploaded = await saveUpload(fd.get("imageFile"));
    const data = { ...parsed.data, imageUrl: uploaded ?? parsed.data.imageUrl };
    if (id) await prisma.teamMember.update({ where: { id }, data });
    else await prisma.teamMember.create({ data });
  } catch (e) {
    return { error: (e as Error).message };
  }
  revalidateSite();
  redirect("/admin/team");
}

export async function deleteTeamMember(id: string) {
  await requireAdmin();
  await prisma.teamMember.delete({ where: { id } });
  revalidateSite();
}

// ---------- FAQs ----------
const faqSchema = z.object({
  question: str(300).min(5, "Question is required."),
  answer: str(3000).min(5, "Answer is required."),
  questionFr: optStr(300),
  answerFr: optStr(3000),
  category: str(60).default("General"),
  published: bool,
  sortOrder: int,
});

export async function saveFaq(id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = faqSchema.safeParse(fields(fd));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  if (id) await prisma.faq.update({ where: { id }, data: parsed.data });
  else await prisma.faq.create({ data: parsed.data });
  revalidateSite();
  redirect("/admin/faqs");
}

export async function deleteFaq(id: string) {
  await requireAdmin();
  await prisma.faq.delete({ where: { id } });
  revalidateSite();
}

// ---------- Service packages ----------
const packageSchema = z.object({
  division: z.enum(["COMMUNICATIONS", "EVENTS", "ADVISORY", "DIASPORA", "TECHNOLOGY"]),
  kind: z.enum(["PACKAGE", "RETAINER", "SUBSCRIPTION", "PROGRAM", "PARTNERSHIP"]),
  name: str(120).min(2, "Name is required."),
  nameFr: optStr(120),
  summary: str(500).min(5, "Short description is required."),
  summaryFr: optStr(500),
  features: str(3000).min(2, "Add at least one feature (one per line)."),
  featuresFr: optStr(3000),
  priceLabel: optStr(60),
  priceLabelFr: optStr(60),
  highlighted: bool,
  published: bool,
  sortOrder: int,
});

export async function savePackage(id: string | null, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = packageSchema.safeParse(fields(fd));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  if (id) await prisma.servicePackage.update({ where: { id }, data: parsed.data });
  else await prisma.servicePackage.create({ data: parsed.data });
  revalidateSite();
  redirect("/admin/packages");
}

export async function deletePackage(id: string) {
  await requireAdmin();
  await prisma.servicePackage.delete({ where: { id } });
  revalidateSite();
}

// ---------- Consultation bookings ----------
const bookingUpdate = z.object({
  status: z.enum(["REQUESTED", "CONFIRMED", "COMPLETED", "CANCELLED"]),
  internalNotes: optStr(10000),
});

export async function updateBooking(id: string, _prev: FormState & { emailed?: boolean }, fd: FormData): Promise<FormState & { emailed?: boolean }> {
  await requireAdmin();
  const parsed = bookingUpdate.safeParse(fields(fd));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  const before = await prisma.booking.findUnique({ where: { id } });
  if (!before) return { error: "Booking not found." };
  const b = await prisma.booking.update({ where: { id }, data: parsed.data });
  let emailed = false;
  if (b.status !== before.status && (b.status === "CONFIRMED" || b.status === "CANCELLED")) {
    const { buildIcs, getBookingSettings } = await import("@/lib/booking");
    const { sendBookingUpdate } = await import("@/lib/notify");
    const tz = b.visitorTz ?? (await getBookingSettings()).timezone;
    const when = new Intl.DateTimeFormat(b.locale === "fr" ? "fr-FR" : "en-US", { dateStyle: "full", timeStyle: "short", timeZone: tz }).format(b.startsAt) + ` (${tz})`;
    emailed = await sendBookingUpdate({ to: b.email, locale: b.locale, status: b.status, when, ics: buildIcs(b) }).catch((e) => { console.error("[booking email]", e); return false; });
  }
  revalidatePath("/admin", "layout");
  return { ok: true, emailed };
}

export async function deleteBooking(id: string) {
  await requireAdmin();
  await prisma.booking.delete({ where: { id } });
  revalidatePath("/admin", "layout");
}

const settingsSchema = z.object({
  timezone: str(80).refine((tz) => { try { new Intl.DateTimeFormat("en-US", { timeZone: tz }); return true; } catch { return false; } }, "Unknown time zone (use e.g. America/New_York, Europe/Paris, Africa/Douala)."),
  startHour: z.coerce.number().int().min(0).max(23),
  endHour: z.coerce.number().int().min(1).max(24),
  slotMinutes: z.coerce.number().int().min(15).max(240),
  minNoticeHours: z.coerce.number().int().min(0).max(720),
  maxDaysAhead: z.coerce.number().int().min(1).max(365),
  blockedDates: z.string().optional().transform((v) => (v ?? "").split(/[\s,]+/).map((x) => x.trim()).filter((x) => /^\d{4}-\d{2}-\d{2}$/.test(x))),
}).refine((v) => v.endHour > v.startHour, { message: "End hour must be after start hour." });

export async function saveBookingSettings(_prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = settingsSchema.safeParse(fields(fd));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  const weekdays = fd.getAll("weekdays").map(Number).filter((n) => n >= 1 && n <= 7);
  if (weekdays.length === 0) return { error: "Choose at least one weekday." };
  await prisma.bookingSettings.upsert({ where: { id: "default" }, create: { id: "default", ...parsed.data, weekdays }, update: { ...parsed.data, weekdays } });
  return { ok: true };
}

// ---------- Inquiries (CRM) ----------
const inquiryUpdate = z.object({
  status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL_SENT", "WON", "CLOSED"]),
  internalNotes: optStr(10000),
  followUpAt: z.string().optional().transform((v) => (v ? new Date(v) : null)).refine((d) => !d || !isNaN(d.getTime()), "Invalid follow-up date."),
});

export async function updateInquiry(id: string, _prev: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const parsed = inquiryUpdate.safeParse(fields(fd));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message };
  await prisma.inquiry.update({ where: { id }, data: parsed.data });
  revalidatePath("/admin", "layout");
  return { ok: true };
}

export async function deleteInquiry(id: string) {
  await requireAdmin();
  await prisma.inquiry.delete({ where: { id } });
  revalidatePath("/admin", "layout");
  redirect("/admin/inquiries");
}

export async function deleteSubscriber(id: string) {
  await requireAdmin();
  await prisma.newsletterSubscriber.delete({ where: { id } });
  revalidatePath("/admin/subscribers");
}

// ---------- Account ----------
export async function changePassword(_prev: FormState, fd: FormData): Promise<FormState> {
  const session = await requireAdmin();
  const current = String(fd.get("current") ?? "");
  const next = String(fd.get("next") ?? "");
  if (next.length < 12) return { error: "New password must be at least 12 characters." };
  if (next !== String(fd.get("confirm") ?? "")) return { error: "New passwords do not match." };
  const bcrypt = (await import("bcryptjs")).default;
  const user = await prisma.adminUser.findUnique({ where: { id: session.sub } });
  if (!user || !(await bcrypt.compare(current, user.passwordHash))) return { error: "Current password is incorrect." };
  await prisma.adminUser.update({ where: { id: user.id }, data: { passwordHash: await bcrypt.hash(next, 12) } });
  return { ok: true };
}
