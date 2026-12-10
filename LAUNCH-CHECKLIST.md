# Internal launch checklist — Mind Mark International

Internal document (not published on the website). Based on the December 2026 website review.

## Before launch

- [ ] Connect the final domain and set `NEXT_PUBLIC_SITE_URL` to it
- [ ] Branded email: configure `SMTP_*`, `MAIL_FROM`, `TEAM_NOTIFY_EMAIL`
- [x] Fix header overflow; proposal button visible in English and French at laptop, tablet and phone widths
- [ ] Publish initial project content (Admin → Projects). If Mind Mark engagements are not yet complete, add relevant prior work as **Selected Founder Experience** (clearly credited)
- [x] Simplify the AI waitlist (name, email, optional company)
- [ ] Obtain written permission before publishing client names, logos, testimonials and project images
- [ ] Publish verified contact details, WhatsApp Business number and company LinkedIn page (`.env`: `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_CONTACT_PHONE`, `NEXT_PUBLIC_WHATSAPP_NUMBER`, `NEXT_PUBLIC_LINKEDIN_URL`)
- [ ] Replace stock photography with authentic company photography where available
- [ ] Create free Cloudflare Turnstile keys for the final domain and add them to the hosting settings (strongest spam protection); mention Turnstile in the Privacy Policy if enabled
- [ ] Add SPF, DKIM and DMARC DNS records so nobody can send email pretending to be your domain
- [ ] Legal review of the Privacy Policy, Terms of Use and Cookie Policy

## Testing (both languages)

- [x] Proposals, partnerships, AI demo requests, waitlist signups and newsletter subscriptions (automated: `npm run test:smoke`)
- [ ] Staff notification emails and visitor confirmation emails arrive (needs SMTP)
- [ ] Mobile layouts on a real iPhone and Android phone
- [x] Bilingual page titles, descriptions, hreflang and XML sitemap (automated)
- [ ] Social sharing previews (paste links into LinkedIn / WhatsApp)
- [x] Reduced-motion support (animations disabled when the device asks for reduced motion)
- [x] Privacy and cookie pages published
- [ ] Configure analytics (`NEXT_PUBLIC_GA_ID`) and Google Search Console for the final domain; submit `/sitemap.xml`

## Consultation booking

Booking is built but **hidden** until a calendar is configured. To turn it on: Admin → Consultations → Availability settings → set time zone, days and hours → tick “Accept consultation bookings on the website”.

## AI Portal — before opening client access

Moved here from the public AI Portal page:

- Confirm platform resale and white-label rights with the vendor
- Customer account separation and secure authentication
- Data processing terms and privacy notices
- Secure document handling
- Subscription terms and payment integration
- Verified language support and integration list (publish on the Technology & AI page once verified)
- Product catalog, pricing, client login, billing and onboarding (introduce as each becomes available)

## Reserved for the physical company package (not on the website)

Monthly retainers, recurring service packages, pricing and terms.

## After launch

- [ ] Publish approved testimonials (Admin → Testimonials, with client permission ticked)
- [ ] Add AI subscription plans and client access when ready
- [ ] Enable consultation booking once the calendar is configured
