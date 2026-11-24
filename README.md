# Mind Mark International: website & admin

Full-stack Next.js 15 (App Router, TypeScript) site with PostgreSQL + Prisma, Tailwind CSS 4, Framer Motion, and a secured admin dashboard.

## Run locally

```bash
npm install
cp .env.example .env        # then set AUTH_SECRET and ADMIN_PASSWORD (12+ chars)
npm run db:local            # terminal 1: local PostgreSQL on :5433 (no install needed)
npx prisma migrate dev      # terminal 2: create tables
npm run db:seed             # admin account, approved FAQs, proposed Diaspora Forum
npm run dev                 # http://localhost:3000   admin: /admin
```

## What's where

| Area | Location |
| --- | --- |
| Approved copy, English (divisions, services, values, FAQs defaults) | `src/content/site.ts` |
| Approved copy, French | `src/content/site.fr.ts` |
| Interface text (buttons, headings, forms, SEO), EN / FR | `src/i18n/dictionaries/en.ts`, `fr.ts` |
| Public pages | `src/app/[locale]/…` |
| Homepage sections | `src/components/home/…` |
| Admin dashboard | `src/app/admin/(panel)/…` |
| Form APIs (inquiries, newsletter) | `src/app/api/…` |
| Database schema | `prisma/schema.prisma` |

## Languages (English / French)

- English lives at `/` (e.g. `/about`), French at `/fr` (e.g. `/fr/about`); the EN/FR switch in the header keeps visitors on the same page.
- Each page publishes `lang`, canonical and `hreflang` tags; the sitemap lists both languages.
- Projects, FAQs, testimonials and team members have optional French fields in the admin; when a French field is empty, the English text is shown.
- Every lead and newsletter signup records the visitor's language (shown as **FR** in the CRM and in CSV exports).

## Admin dashboard (`/admin`)

- **Leads & Inquiries (CRM):** every form (contact, proposal, partnership, diaspora, AI demo, portal waitlist) lands here. Status pipeline, notes, follow-up dates, search/filter, CSV export.
- **Projects:** create/edit with status (Completed / Ongoing / **Proposed**), client consent gate, image upload, publish/feature.
- **Testimonials:** stay hidden on the site until a testimonial is published **and** client permission is ticked.
- **Team:** the team section appears only once members are published (portraits, roles, LinkedIn).
- **FAQs**, **Newsletter subscribers** (CSV export), **Account** (password change).

## Content integrity rules built in

- No invented statistics: the counters use only facts from the approved profile (5 divisions, 3 continents, 2 languages).
- Proposed initiatives are always labelled; client names require recorded consent.
- Testimonials and team are hidden until real entries are published.

## Security

Bcrypt password hashes, signed httpOnly session cookie (8 h), middleware + server-side checks on every admin page/action, login and form rate limiting, honeypot spam trap, Zod validation, CSV formula-injection escaping, security headers, upload type/size limits.

## Optional configuration (`.env`)

`NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER` (enables floating WhatsApp button), `NEXT_PUBLIC_LINKEDIN_URL` / `FACEBOOK` / `INSTAGRAM`, `NEXT_PUBLIC_GA_ID` (loads only after cookie consent), `NOTIFY_WEBHOOK_URL` (forward new leads to email/Slack/Zapier).

## Deploying

Any Node host (Vercel, Render, Railway…) plus a managed PostgreSQL (Neon, Supabase, RDS). Set env vars, run `npm run db:deploy`, then `npm run db:seed` once. For multi-instance serverless hosting, replace the in-memory rate limiter in `src/lib/rate-limit.ts` with Redis/Upstash.

## Not yet done (needs client input)

- Professional review of the French translation (written in-house; a native business-French reviewer should proofread before launch).
- Final logo file, confirmed email/phone/WhatsApp/social handles.
- Legal review of Privacy Policy, Terms, Cookie Policy (pages carry a "draft for review" banner).
- Licensed corporate photography (currently Unsplash placeholders).
