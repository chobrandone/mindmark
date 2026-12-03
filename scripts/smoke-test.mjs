// Pre-launch smoke test. Run against a running site:
//   npm run build && npm start          (terminal 1)
//   npm run test:smoke                   (terminal 2)   — or BASE_URL=https://staging.example.com npm run test:smoke
// Creates test records with @smoke-test.example emails and deletes them at the end (needs DATABASE_URL).
import { PrismaClient } from "@prisma/client";

const BASE = (process.env.BASE_URL ?? "http://localhost:3000").replace(/\/$/, "");
const TEST_DOMAIN = "@smoke-test.example";
const results = [];
const ok = (name, pass, detail = "") => { results.push({ name, pass, detail }); console.log(`${pass ? "PASS" : "FAIL"}  ${name}${detail ? `  — ${detail}` : ""}`); };

async function get(path, opts = {}) {
  const res = await fetch(BASE + path, { redirect: "manual", ...opts });
  const body = res.headers.get("content-type")?.includes("text") || res.headers.get("content-type")?.includes("json") || res.headers.get("content-type")?.includes("xml") ? await res.text() : "";
  return { res, body };
}
const post = (path, data) => fetch(BASE + path, { method: "POST", headers: { "Content-Type": "application/json", "X-Forwarded-For": `10.0.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}` }, body: JSON.stringify(data) });

const pages = [
  "/", "/about", "/solutions", "/solutions/communications-marketing", "/solutions/events-experiences", "/solutions/business-advisory",
  "/solutions/diaspora-partnerships", "/solutions/technology-ai", "/global-connections", "/our-projects",
  "/our-projects/africa-europe-americas-diaspora-forum", "/ai-portal", "/contact", "/join",
  "/privacy-policy", "/terms", "/cookie-policy",
];

// ---------- Pages, both languages ----------
for (const locale of ["en", "fr"]) {
  for (const p of pages) {
    const path = locale === "fr" ? (p === "/" ? "/fr" : `/fr${p}`) : p;
    const { res, body } = await get(path);
    const checks = [];
    if (res.status !== 200) checks.push(`status ${res.status}`);
    if (!body.includes(`<html lang="${locale}"`)) checks.push("wrong html lang");
    if (!/<title>[^<]{5,}<\/title>/.test(body)) checks.push("missing title");
    if (!body.includes('rel="canonical"')) checks.push("missing canonical");
    if (!body.includes('hrefLang="fr"') && !body.includes('hreflang="fr"')) checks.push("missing hreflang");
    if (!body.includes('name="description"')) checks.push("missing meta description");
    if (/\|\s*USA/.test(body)) checks.push("logo still shows USA");
    ok(`page ${path}`, checks.length === 0, checks.join(", "));
  }
}

// Division pages: who we serve, what you can commission, what you receive, division inquiry form
for (const slug of ["communications-marketing", "events-experiences", "business-advisory", "diaspora-partnerships", "technology-ai"]) {
  const { body } = await get(`/solutions/${slug}`);
  ok(`division sections on ${slug}`, ["id=\"overview\"", "id=\"commission\"", "id=\"receive\"", "id=\"inquire\""].every((x) => body.includes(x)) && !body.includes('id="packages"') && body.includes("application/ld+json"));
}
{
  const { body } = await get("/");
  ok("homepage: no USA badge, proposal CTA present", !/\|\s*USA/.test(body) && body.includes("/contact?type=PROPOSAL"));
  const fr = await get("/fr");
  ok("French homepage has proposal CTA", fr.body.includes("/fr/contact?type=PROPOSAL") && fr.body.includes("Demander une proposition"));
  const gc = await get("/global-connections");
  ok("Global Connections: Cameroon focus + strategic partner link", gc.body.includes("Cameroon") && gc.body.includes("Become a Strategic Partner"));
  const ai = await get("/ai-portal");
  ok("AI Portal: use cases, no vendor notes", ai.body.includes("Appointment assistant") && !ai.body.includes("white-label"));
}

// ---------- Routing / SEO files ----------
{
  const { res } = await get("/en/about");
  ok("/en/about redirects to /about", [301, 307, 308].includes(res.status) && res.headers.get("location")?.endsWith("/about"));
  const nf = await get("/fr/page-that-does-not-exist");
  ok("French 404 page", nf.res.status === 404 && nf.body.includes("introuvable"));
  const sm = await get("/sitemap.xml");
  const urls = (sm.body.match(/<url>/g) ?? []).length;
  ok("sitemap.xml lists both languages", sm.res.status === 200 && urls >= 34 && sm.body.includes('hreflang="fr"'), `${urls} URLs`);
  const rb = await get("/robots.txt");
  ok("robots.txt blocks /admin and points to sitemap", rb.body.includes("Disallow: /admin") && rb.body.includes("sitemap.xml"));
  const mf = await fetch(BASE + "/manifest.webmanifest");
  ok("web manifest", mf.status === 200);
  const ic = await fetch(BASE + "/icon.svg");
  ok("favicon", ic.status === 200);
  for (const p of ["/opengraph-image", "/fr/opengraph-image"]) {
    const og = await fetch(BASE + p);
    ok(`social share image ${p}`, og.status === 200 && og.headers.get("content-type") === "image/png");
  }
  const home = await get("/");
  ok("security headers", home.res.headers.get("x-frame-options") === "DENY" && !!home.res.headers.get("strict-transport-security") && !home.res.headers.get("x-powered-by"));
  const contact = await get("/contact");
  ok("FAQ + structured data on contact page", contact.body.includes('"FAQPage"'));
}

// ---------- Forms (both languages) ----------
{
  for (const locale of ["en", "fr"]) {
    let r = await post("/api/inquiries", { type: "PROPOSAL", fullName: "Smoke Proposal", email: `proposal-${locale}${TEST_DOMAIN}`, service: "Business Advisory", timeline: "Within 1–3 months", details: "Automated pre-launch proposal test.", consent: true, locale });
    ok(`[${locale}] proposal with timeline`, r.status === 200);
    r = await post("/api/inquiries", { type: "PARTNERSHIP", fullName: "Smoke Partner", email: `partner-${locale}${TEST_DOMAIN}`, details: "Automated partnership test.", consent: true, locale });
    ok(`[${locale}] partnership inquiry`, r.status === 200);
    r = await post("/api/inquiries", { type: "AI_DEMO", fullName: "Smoke Demo", email: `demo-${locale}${TEST_DOMAIN}`, workflow: "Sales follow-up", details: "We want faster follow-up on leads.", consent: true, locale });
    ok(`[${locale}] AI demo request with workflow`, r.status === 200);
    r = await post("/api/inquiries", { type: "PORTAL_WAITLIST", fullName: "Smoke Waitlist", email: `waitlist-${locale}${TEST_DOMAIN}`, consent: true, locale });
    ok(`[${locale}] waitlist signup without project details`, r.status === 200);
    r = await post("/api/newsletter", { email: `news-${locale}${TEST_DOMAIN}`, consent: true, locale });
    ok(`[${locale}] newsletter subscription`, r.status === 200);
  }

  let r = await post("/api/inquiries", { type: "PROPOSAL", fullName: "Smoke Test", email: `inquiry${TEST_DOMAIN}`, details: "Automated pre-launch test.", consent: true, locale: "en" });
  ok("contact / proposal form accepts a valid inquiry", r.status === 200);
  r = await post("/api/inquiries", { fullName: "x", email: "bad", details: "", consent: false });
  const j = await r.json();
  ok("contact form rejects invalid input", r.status === 422 && j.fieldErrors?.email && j.fieldErrors?.consent);
  r = await post("/api/inquiries", { type: "NETWORK_SIGNUP", fullName: "Smoke Signup", email: `signup${TEST_DOMAIN}`, profileType: "ENTREPRENEUR", interests: ["DIASPORA", "TECHNOLOGY"], newsletter: true, consent: true, locale: "fr" });
  ok("network signup form", r.status === 200);
  r = await post("/api/inquiries", { type: "NETWORK_SIGNUP", fullName: "Smoke Signup", email: `signup2${TEST_DOMAIN}`, consent: true });
  ok("network signup requires a profile", r.status === 422);
  r = await post("/api/newsletter", { email: `newsletter${TEST_DOMAIN}`, consent: true, locale: "en" });
  ok("newsletter signup", r.status === 200);
  r = await post("/api/inquiries", { fullName: "Bot", email: `bot${TEST_DOMAIN}`, details: "spam spam spam", consent: true, website: "http://spam" });
  ok("honeypot silently drops bots", r.status === 200);
}

// ---------- Consultation booking (hidden until enabled) ----------
const prismaForToggle = process.env.DATABASE_URL ? new PrismaClient() : null;
const initialBooking = prismaForToggle ? (await prismaForToggle.bookingSettings.findUnique({ where: { id: "default" } }))?.enabled ?? false : null;
if (prismaForToggle && !initialBooking) {
  const page = await get("/book-consultation");
  ok("booking page hidden while booking is off", page.res.status === 404);
  const r = await post("/api/bookings", { startsAt: new Date(Date.now() + 5 * 86400_000).toISOString(), fullName: "Smoke Off", email: `off${TEST_DOMAIN}`, topic: "Booking while disabled test.", consent: true });
  ok("booking API refuses while off", r.status === 403);
  await prismaForToggle.bookingSettings.upsert({ where: { id: "default" }, create: { id: "default", enabled: true }, update: { enabled: true } });
}
{
  const page = await get("/book-consultation");
  ok("booking page loads when enabled", page.res.status === 200);
  const start = new Date(), end = new Date(Date.now() + 40 * 86400_000);
  const av = await fetch(`${BASE}/api/bookings/availability?start=${start.toISOString()}&end=${end.toISOString()}`);
  const { slots = [] } = await av.json();
  ok("booking availability returns open slots", av.status === 200 && slots.length > 0, `${slots.length} slots`);
  const now = Date.now();
  ok("slots respect minimum notice", slots.every((s) => new Date(s).getTime() > now + 3600_000));
  if (slots.length) {
    const slot = slots[slots.length - 1];
    const payload = { startsAt: slot, meetingType: "VIDEO", visitorTz: "Africa/Douala", fullName: "Smoke Booking", email: `booking${TEST_DOMAIN}`, topic: "Automated pre-launch booking test.", consent: true, locale: "en" };
    let r = await post("/api/bookings", payload);
    ok("consultation can be booked", r.status === 200);
    r = await post("/api/bookings", { ...payload, email: `booking2${TEST_DOMAIN}` });
    ok("same slot cannot be double-booked", r.status === 409);
    const av2 = await (await fetch(`${BASE}/api/bookings/availability?start=${start.toISOString()}&end=${end.toISOString()}`)).json();
    ok("booked slot disappears from availability", !av2.slots.includes(slot));
    r = await post("/api/bookings", { ...payload, startsAt: new Date(now + 3600_000).toISOString().replace(/\.\d+Z/, ".000Z"), email: `booking3${TEST_DOMAIN}` });
    ok("off-schedule time is refused", r.status === 409);
  }
  const bad = await post("/api/bookings", { fullName: "x", email: "bad", topic: "", consent: false });
  ok("booking form validates input", bad.status === 422);
}

if (prismaForToggle) {
  await prismaForToggle.bookingSettings.update({ where: { id: "default" }, data: { enabled: initialBooking } });
  await prismaForToggle.$disconnect();
}

// ---------- Admin protection ----------
{
  for (const p of ["/admin", "/admin/inquiries", "/admin/bookings", "/admin/projects"]) {
    const { res } = await get(p);
    ok(`${p} requires login`, [302, 307].includes(res.status) && res.headers.get("location")?.includes("/admin/login"));
  }
  const { res } = await get("/api/admin/export/inquiries");
  ok("CSV export requires login", res.status === 401);
  const login = await get("/admin/login");
  ok("admin login page loads", login.res.status === 200);
}

// ---------- Cleanup ----------
if (process.env.DATABASE_URL) {
  const prisma = new PrismaClient();
  const a = await prisma.inquiry.deleteMany({ where: { email: { endsWith: TEST_DOMAIN } } });
  const b = await prisma.booking.deleteMany({ where: { email: { endsWith: TEST_DOMAIN } } });
  const c = await prisma.newsletterSubscriber.deleteMany({ where: { email: { endsWith: TEST_DOMAIN } } });
  console.log(`\nCleaned up ${a.count} inquiries, ${b.count} bookings, ${c.count} subscribers.`);
  await prisma.$disconnect();
}

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);
process.exit(failed.length ? 1 : 0);
