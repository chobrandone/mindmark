# Mind Mark International: website & admin

Full-stack Next.js 15 (App Router, TypeScript) site with PostgreSQL + Prisma, Tailwind CSS 4, Framer Motion, and a secured admin dashboard.

## Run locally

```bash
npm install
cp .env.example .env        # then set AUTH_SECRET and ADMIN_PASSWORD (12+ chars)
npm run db:local            # terminal 1: local PostgreSQL on :5434 (no install needed)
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

- **Leads & Inquiries (CRM):** every form (contact, proposal, partnership, diaspora, AI demo, portal waitlist, network signup) lands here. Status pipeline, notes, follow-up dates, search/filter, CSV export.
- **Consultations:** bookings from `/book-consultation`, **hidden on the site until you tick “Accept consultation bookings” in Availability settings**. Confirm/cancel (emails the client a calendar update when SMTP is set), notes, `.ics` download. **Availability settings:** time zone, days, hours, consultation length, minimum notice, closed dates.
- **Projects:** status Completed / In Progress / Planned; type *Mind Mark project* or *Selected Founder Experience* (own, clearly credited section); scope, role, verified results, photo gallery, optional video link; client-consent gate.
- **Testimonials:** stay hidden on the site until a testimonial is published **and** client permission is ticked.
- **Team:** the team section appears only once members are published (portraits, roles, LinkedIn).
- **FAQs**, **Newsletter subscribers** (CSV export), **Account** (password change).

## Content integrity rules built in

- No invented statistics: the counters use only facts from the approved profile (5 divisions, 3 continents, 2 languages).
- Proposed initiatives are always labelled; client names require recorded consent.
- Testimonials and team are hidden until real entries are published.

## Security

Bcrypt password hashes, signed httpOnly session cookie (8 h), middleware + server-side checks on every admin page/action, login and form rate limiting, honeypot spam trap, Zod validation, CSV formula-injection escaping, security headers, upload type/size limits.

## Spam protection

Every public form goes through `src/lib/form-guard.ts` and `src/lib/spam.ts`:

- One-time signed form token with a 3-second minimum fill time; posts from other websites, scripts and replays are refused.
- Rate limits stored in PostgreSQL (hashed keys): 5 accepted submissions per form per IP every 10 minutes; 2 open bookings per email address.
- Hidden trap field and content scoring. Suspected spam is kept in **Admin → Leads → Spam**, triggers no email and never takes a calendar slot. "Not spam" moves it to Leads.
- Emails to visitors contain only fixed wording (never text typed into a form), max 2 per address per day and 100 per hour overall.
- Optional Cloudflare Turnstile: set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`, then redeploy.

## Optional configuration (`.env`)

**Email:** `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `TEAM_NOTIFY_EMAIL`. When set, every inquiry, signup and booking emails your team and sends the visitor a confirmation in their language (bookings include a calendar invite). Without them, everything is still saved in the admin.

`NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER` (enables floating WhatsApp button), `NEXT_PUBLIC_LINKEDIN_URL` / `FACEBOOK` / `INSTAGRAM`, `NEXT_PUBLIC_GA_ID` (loads only after cookie consent), `NOTIFY_WEBHOOK_URL` (forward new leads to email/Slack/Zapier).

## Testing

`npm run test:smoke` runs 110 pre-launch checks (including simulated spam attacks) (every page in both languages, SEO tags, forms, booking, admin protection) against a running site. See [TESTING.md](TESTING.md) for the latest results and the remaining live-server checklist.

## Deploying

Any Node host (Vercel, Render, Railway…) plus a managed PostgreSQL (Neon, Supabase, RDS). Set env vars, run `npm run db:deploy`, then `npm run db:seed` once. Rate limits live in PostgreSQL, so they work across serverless instances.

## Division content

Each division's services ("what you can commission"), sample deliverables ("what you receive") and highlights (events support stages, U.S.–Cameroon corridor, AI workflows) live in `src/content/division-details.ts` (English and French). Retainers, packages and pricing are intentionally not on the website; they belong in the physical company package (see [LAUNCH-CHECKLIST.md](LAUNCH-CHECKLIST.md)).

## Not yet done (needs client input)

- Professional review of the French translation (written in-house; a native business-French reviewer should proofread before launch).
- Final logo file, confirmed email/phone/WhatsApp/social handles.
- Real project case studies (with client permission) in Admin → Projects.
- Legal review of Privacy Policy, Terms, Cookie Policy (pages carry a "draft for review" banner).
- Licensed corporate photography (currently Unsplash placeholders).
