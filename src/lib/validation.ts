import { z } from "zod";

/** Single-line text: line breaks and control characters become spaces, so they can never reach an email header. */
const line = (v: string) => v.replace(/[\u0000-\u001f\u007f\u2028\u2029]+/g, " ").trim();
const optional = (max: number) =>
  z.string().trim().max(max).optional().transform((v) => (v ? line(v) : undefined));

export const profileTypes = ["ENTREPRENEUR", "PROFESSIONAL", "BUSINESS", "INVESTOR", "INSTITUTION", "ORGANIZATION", "OTHER"] as const;
export const divisionKeys = ["COMMUNICATIONS", "EVENTS", "ADVISORY", "DIASPORA", "TECHNOLOGY"] as const;

export const inquirySchema = z
  .object({
    type: z.enum(["GENERAL", "PROPOSAL", "PARTNERSHIP", "DIASPORA", "AI_DEMO", "PORTAL_WAITLIST", "NETWORK_SIGNUP"]).default("GENERAL"),
    fullName: z.string().transform(line).pipe(z.string().min(2, "Please enter your full name.").max(120)),
    email: z.string().trim().toLowerCase().email("Please enter a valid business email.").max(200),
    company: optional(160),
    jobTitle: optional(120),
    phone: optional(40),
    country: optional(80),
    service: optional(160),
    budget: optional(60),
    timeline: optional(60),
    workflow: optional(80),
    details: z.string().trim().max(5000).default(""),
    profileType: z.enum(profileTypes).optional(),
    interests: z.array(z.enum(divisionKeys)).max(5).default([]),
    newsletter: z.boolean().default(false),
    consent: z.literal(true, { errorMap: () => ({ message: "Please confirm you agree to be contacted." }) }),
    sourcePage: optional(200),
    locale: z.enum(["en", "fr"]).default("en"),
    // Honeypot: real users never see this field. Filling it sends the message to the Spam folder.
    website: z.string().max(500).optional(),
  })
  .superRefine((v, ctx) => {
    // Network signups and portal waitlist sign-ups are short registrations; every other form needs a message.
    if (v.type !== "NETWORK_SIGNUP" && v.type !== "PORTAL_WAITLIST" && v.details.length < 10) {
      ctx.addIssue({ code: "custom", path: ["details"], message: "Please share a few details (at least 10 characters)." });
    }
    if (v.type === "NETWORK_SIGNUP" && !v.profileType) {
      ctx.addIssue({ code: "custom", path: ["profileType"], message: "Please choose a profile." });
    }
  });

export type InquiryInput = z.input<typeof inquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().toLowerCase().email("Please enter a valid email.").max(200),
  consent: z.literal(true, { errorMap: () => ({ message: "Please confirm your subscription consent." }) }),
  locale: z.enum(["en", "fr"]).default("en"),
  website: z.string().max(500).optional(),
});

export const bookingSchema = z.object({
  startsAt: z.string().datetime({ message: "Please choose a time slot." }),
  meetingType: z.enum(["VIDEO", "PHONE", "IN_PERSON"]).default("VIDEO"),
  visitorTz: optional(80),
  fullName: z.string().transform(line).pipe(z.string().min(2, "Please enter your full name.").max(120)),
  email: z.string().trim().toLowerCase().email("Please enter a valid business email.").max(200),
  phone: optional(40),
  company: optional(160),
  country: optional(80),
  service: optional(160),
  topic: z.string().trim().min(10, "Please describe what you would like to discuss (at least 10 characters).").max(3000),
  consent: z.literal(true, { errorMap: () => ({ message: "Please confirm you agree to be contacted." }) }),
  locale: z.enum(["en", "fr"]).default("en"),
  website: z.string().max(500).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email(),
  password: z.string().min(1).max(200),
});
