# Pre-launch test report — Mind Mark International

**Date:** 10 December 2026 (after adding spam protection) · **Build:** production (`next build` + `next start`) · **Result: 110 / 110 automated checks passed**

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
- ✅ page /fr/join
- ✅ page /fr/privacy-policy
- ✅ page /fr/terms
- ✅ page /fr/cookie-policy
- ✅ division sections on communications-marketing
- ✅ division sections on events-experiences
- ✅ division sections on business-advisory
- ✅ division sections on diaspora-partnerships
- ✅ division sections on technology-ai
- ✅ homepage: no USA badge, proposal CTA present
- ✅ French homepage has proposal CTA
- ✅ Global Connections: Cameroon focus + strategic partner link
- ✅ AI Portal: use cases, no vendor notes
- ✅ /en/about redirects to /about
- ✅ French 404 page
- ✅ sitemap.xml lists both languages  — 34 URLs
- ✅ robots.txt blocks /admin and points to sitemap
- ✅ web manifest
- ✅ favicon
- ✅ social share image /opengraph-image
- ✅ social share image /fr/opengraph-image
- ✅ security headers
- ✅ FAQ + structured data on contact page
- ✅ [en] proposal with timeline
- ✅ [en] partnership inquiry
- ✅ [en] AI demo request with workflow
- ✅ [en] waitlist signup without project details
- ✅ [en] newsletter subscription
- ✅ [fr] proposal with timeline
- ✅ [fr] partnership inquiry
- ✅ [fr] AI demo request with workflow
- ✅ [fr] waitlist signup without project details
- ✅ [fr] newsletter subscription
- ✅ contact / proposal form accepts a valid inquiry
- ✅ contact form rejects invalid input
- ✅ network signup form
- ✅ network signup requires a profile
- ✅ newsletter signup
- ✅ honeypot silently drops bots
- ✅ booking page hidden while booking is off
- ✅ booking API refuses while off
- ✅ booking page loads when enabled
- ✅ booking availability returns open slots  — 270 slots
- ✅ slots respect minimum notice
- ✅ consultation can be booked
- ✅ same slot cannot be double-booked
- ✅ booked slot disappears from availability
- ✅ off-schedule time is refused
- ✅ booking form validates input
- ✅ /admin requires login
- ✅ /admin/inquiries requires login
- ✅ /admin/bookings requires login
- ✅ /admin/projects requires login
- ✅ CSV export requires login
- ✅ admin login page loads

## Forms and spam protection (10 Dec 2026)

- ✅ Submitted through the real pages: contact, division proposal, AI demo (FR), waitlist (FR), network signup, newsletter, booking, admin login. All saved correctly
- ✅ Outgoing email captured with a local fake mail server: every genuine lead sent one team alert and one confirmation; spam sent none; no visitor email contained text typed into a form
- ✅ Simulated attacks refused: no token, forged token, robot speed, replay, other website, script, oversized, flooding, faked IP
- ✅ Spam folder: held messages show the reason; "Not spam" moves them to Leads
- ✅ Cloudflare Turnstile checked with Cloudflare's always-pass and always-fail test keys

## Manual browser checks (3 Dec 2026)

- ✅ Header: "Request a Proposal" fully visible with no overflow at 1440, 1280, 1024 and 768 px in English and French; menu button below 1280 px
- ✅ Keyboard: Tab opens the Solutions menu and reaches its links; Escape closes it and returns focus; Escape closes the mobile menu
- ✅ Homepage: one photo, two-line headline, review copy; sequence hero → divisions → who we serve → featured work → global → AI → contact
- ✅ Division pages: who we serve, what you can commission, what you receive; inquiry form pre-selects the division and shows the optional timeline
- ✅ Global Connections: U.S. base / Cameroon focus / markets served / relationships in development; Become a Strategic Partner
- ✅ Our Projects: full-width bands with status (Completed / In Progress / Planned), location, role, scope and results
- ✅ AI Portal (French): use cases, demo form with workflow question, waitlist with name and email only
- ✅ Phone (375 px): no horizontal scrolling; sticky bar shows only the proposal button while booking is off

## Still to verify on the live/staging server

These need real accounts or a public URL, so they can't be tested locally:

- [ ] **Email delivery:** set `SMTP_*`, `MAIL_FROM`, `TEAM_NOTIFY_EMAIL`, then submit each form and a booking; confirm team alert + visitor confirmation (and the calendar invite) arrive and aren't marked as spam.
- [ ] **Real devices:** iPhone Safari and an Android phone (form inputs, date picker, sticky bar above the browser toolbar).
- [ ] **Lighthouse / PageSpeed Insights** on the public URL (performance, accessibility, SEO).
- [ ] **Google Search Console:** verify the domain and submit `https://your-domain/sitemap.xml`.
- [ ] **Social previews:** paste a page link into LinkedIn / WhatsApp to confirm the share image.
- [ ] **Booking:** hidden until enabled. Set your time zone, days and hours in Admin → Consultations → Availability settings, then tick “Accept consultation bookings”.
