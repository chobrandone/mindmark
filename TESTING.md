# Pre-launch test report — Mind Mark International

**Date:** 1 December 2026 · **Build:** production (`next build` + `next start`) · **Result: 70 / 70 automated checks passed**

Re-run at any time (against local or staging):

```bash
npm run build && npm start      # terminal 1
npm run test:smoke              # terminal 2  (or BASE_URL=https://staging.your-domain.com npm run test:smoke)
```

The suite creates test records with `@smoke-test.example` emails and deletes them when it finishes.

## Static checks

- ✅ TypeScript: no errors (`npm run typecheck`)
- ✅ ESLint (Next.js rules): no errors or warnings
- ✅ Production build compiles; all public pages pre-rendered in English and French

## Automated checks (`scripts/smoke-test.mjs`)

What each page check covers: HTTP 200, correct `<html lang>`, page title, meta description, canonical URL, EN/FR `hreflang` alternates, and no "USA" beside the logo.

- ✅ page /
- ✅ page /about
- ✅ page /solutions
- ✅ page /solutions/communications-marketing
- ✅ page /solutions/events-experiences
- ✅ page /solutions/business-advisory
- ✅ page /solutions/diaspora-partnerships
- ✅ page /solutions/technology-ai
- ✅ page /global-connections
- ✅ page /our-projects
- ✅ page /our-projects/africa-europe-americas-diaspora-forum
- ✅ page /ai-portal
- ✅ page /contact
- ✅ page /book-consultation
- ✅ page /join
- ✅ page /privacy-policy
- ✅ page /terms
- ✅ page /cookie-policy
- ✅ page /fr
- ✅ page /fr/about
- ✅ page /fr/solutions
- ✅ page /fr/solutions/communications-marketing
- ✅ page /fr/solutions/events-experiences
- ✅ page /fr/solutions/business-advisory
- ✅ page /fr/solutions/diaspora-partnerships
- ✅ page /fr/solutions/technology-ai
- ✅ page /fr/global-connections
- ✅ page /fr/our-projects
- ✅ page /fr/our-projects/africa-europe-americas-diaspora-forum
- ✅ page /fr/ai-portal
- ✅ page /fr/contact
- ✅ page /fr/book-consultation
- ✅ page /fr/join
- ✅ page /fr/privacy-policy
- ✅ page /fr/terms
- ✅ page /fr/cookie-policy
- ✅ packages on communications-marketing
- ✅ packages on events-experiences
- ✅ packages on business-advisory
- ✅ packages on diaspora-partnerships
- ✅ packages on technology-ai
- ✅ /en/about redirects to /about
- ✅ French 404 page
- ✅ sitemap.xml lists both languages  — 36 URLs
- ✅ robots.txt blocks /admin and points to sitemap
- ✅ web manifest
- ✅ favicon
- ✅ social share image /opengraph-image
- ✅ social share image /fr/opengraph-image
- ✅ security headers
- ✅ FAQ structured data on homepage
- ✅ contact / proposal form accepts a valid inquiry
- ✅ contact form rejects invalid input
- ✅ network signup form
- ✅ network signup requires a profile
- ✅ newsletter signup
- ✅ honeypot silently drops bots
- ✅ booking availability returns open slots  — 280 slots
- ✅ slots respect minimum notice
- ✅ consultation can be booked
- ✅ same slot cannot be double-booked
- ✅ booked slot disappears from availability
- ✅ off-schedule time is refused
- ✅ booking form validates input
- ✅ /admin requires login
- ✅ /admin/inquiries requires login
- ✅ /admin/bookings requires login
- ✅ /admin/packages requires login
- ✅ CSV export requires login
- ✅ admin login page loads

## Manual browser checks (desktop 1280–1440 px and phone 375 px)

- ✅ Logo shows "MIND MARK / INTERNATIONAL" on one line, no USA; header fits in English and French without overflow
- ✅ Division pages: in-page navigation, service catalog, packages (incl. "Recommended" card), inquiry form
- ✅ "Request this package" pre-fills the inquiry message (tested in French)
- ✅ Booking: calendar shows only open days, times shown in the visitor's own time zone, details form appears after choosing a time
- ✅ Network signup form (French): profile chips, interests, newsletter opt-in
- ✅ Our Projects: vertical project profiles with status label; division + status filters
- ✅ Phone: no horizontal scrolling; sticky "Book a Call / Get a Proposal" bar appears after scrolling and fits
- ✅ French form validation messages appear in French

## Still to verify on the live/staging server

These need real accounts or a public URL, so they can't be tested locally:

- [ ] **Email delivery:** set `SMTP_*`, `MAIL_FROM`, `TEAM_NOTIFY_EMAIL`, then submit each form and a booking; confirm team alert + visitor confirmation (and the calendar invite) arrive and aren't marked as spam.
- [ ] **Real devices:** iPhone Safari and an Android phone (form inputs, date picker, sticky bar above the browser toolbar).
- [ ] **Lighthouse / PageSpeed Insights** on the public URL (performance, accessibility, SEO).
- [ ] **Google Search Console:** verify the domain and submit `https://your-domain/sitemap.xml`.
- [ ] **Social previews:** paste a page link into LinkedIn / WhatsApp to confirm the share image.
- [ ] **Booking availability:** set your real time zone, days and hours in Admin → Consultations → Availability settings.
- [ ] **Rate limiting:** if hosting on multiple serverless instances, move the limiter to Redis/Upstash (see README).
