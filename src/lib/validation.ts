import { z } from "zod";

const optional = (max: number) =>
  z.string().trim().max(max).optional().transform((v) => (v ? v : undefined));

export const inquirySchema = z.object({
  type: z.enum(["GENERAL", "PROPOSAL", "PARTNERSHIP", "DIASPORA", "AI_DEMO", "PORTAL_WAITLIST"]).default("GENERAL"),
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().toLowerCase().email("Please enter a valid business email.").max(200),
  company: optional(160),
  jobTitle: optional(120),
  phone: optional(40),
  country: optional(80),
  service: optional(120),
  budget: optional(60),
  details: z.string().trim().min(10, "Please share a few details (at least 10 characters).").max(5000),
  consent: z.literal(true, { errorMap: () => ({ message: "Please confirm you agree to be contacted." }) }),
  sourcePage: optional(200),
  locale: z.enum(["en", "fr"]).default("en"),
  // Honeypot: real users never fill this hidden field.
  website: z.string().max(0).optional(),
});

export type InquiryInput = z.input<typeof inquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email("Please enter a valid email.").max(200),
  consent: z.literal(true, { errorMap: () => ({ message: "Please confirm your subscription consent." }) }),
  locale: z.enum(["en", "fr"]).default("en"),
  website: z.string().max(0).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1).max(200),
});
