import { divisionDetailsEn } from "./division-details";
// Approved website copy for Mind Mark International (source: "Final Website Content, Architecture & Launch Checklist").
// Edit wording here (division services/deliverables live in ./division-details.ts); dynamic content (projects, team, testimonials, FAQs) is managed in the admin dashboard.

export const img = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  name: "Mind Mark International",
  shortName: "Mind Mark",
  tagline: "Integrated Solutions. Global Opportunities.",
  subTagline: "Empowering Businesses. Connecting People. Bridging Continents.",
  description:
    "Mind Mark International provides strategic communications, corporate events, business advisory, diaspora partnerships, and AI solutions connecting Africa, Europe, and the Americas.",
  footerBlurb:
    "Empowering businesses, connecting communities, and creating opportunities through strategic communications, corporate events, business advisory, global diaspora engagement, and innovative technology solutions.",
  regions: ["Africa", "Europe", "The Americas"],
  // Add confirmed details here before launch (checklist Phase 1). Empty values are hidden on the site.
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
    location: "Serving clients worldwide",
  },
  social: {
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "",
    facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL ?? "",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "",
  },
};

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Solutions", href: "/solutions", children: true },
  { label: "Global Connections", href: "/global-connections" },
  { label: "Our Projects", href: "/our-projects" },
  { label: "AI Portal", href: "/ai-portal" },
  { label: "Contact", href: "/contact" },
];

export const images = {
  hero: img("1600880292203-757bb62b4baf", 1800),
  heroSecondary: img("1486406146926-c627a92ad1ab", 900),
  heroTertiary: img("1573497019940-1c28c88b4f3e", 700),
  about: img("1522071820081-009f0129c71c", 1400),
  aboutSecondary: img("1556761175-b413da4baf72", 800),
  handshake: img("1521791136064-7986c2920216", 1400),
  globe: img("1451187580459-43490279c0fa", 1800),
  city: img("1477959858617-67f85cf4f1df", 2000),
  office: img("1497366216548-37526070297c", 1600),
  meeting: img("1542744173-8e7e53415bb0", 1400),
  team: img("1552664730-d307ca884978", 1400),
  contact: img("1556761175-5973dc0f32e7", 1600),
};

export type DivisionSlug =
  | "communications-marketing"
  | "events-experiences"
  | "business-advisory"
  | "diaspora-partnerships"
  | "technology-ai";

export type Division = {
  slug: DivisionSlug;
  key: "COMMUNICATIONS" | "EVENTS" | "ADVISORY" | "DIASPORA" | "TECHNOLOGY";
  number: string;
  title: string;
  shortTitle: string;
  icon: "megaphone" | "calendar" | "briefcase" | "globe" | "cpu";
  tagline: string;
  summary: string;
  intro: string;
  image: string;
  detailImage: string;
  seoTitle: string;
  /** Work a client can commission */
  services: { title: string; description: string }[];
  /** What the client receives (sample deliverables) */
  deliverables: string[];
  /** Division-specific highlight: events support stages, U.S.–Cameroon corridor, AI workflows */
  focus?: { title: string; note?: string; items: { title: string; body: string }[] };
  whoWeServe: string;
  process?: string[];
  extras?: { title: string; body: string }[];
  cta: { primary: string; secondary?: string };
};

export const divisions: Division[] = ([
  {
    slug: "communications-marketing",
    key: "COMMUNICATIONS",
    number: "01",
    title: "Strategic Communications & Marketing",
    shortTitle: "Communications & Marketing",
    icon: "megaphone",
    tagline: "Building Brands. Creating Impact. Driving Engagement.",
    summary:
      "We develop strategic communications and marketing solutions that help organizations strengthen their brand identity, enhance visibility, engage audiences, and communicate with impact.",
    intro:
      "Effective communication establishes credibility, builds trust, and supports growth. Mind Mark International develops integrated communications and marketing solutions combining strategy, creativity, market intelligence, and digital innovation.",
    image: img("1557838923-2985c318be48", 900),
    detailImage: img("1432888498266-38ffec3eaf0a", 1600),
    seoTitle: "Strategic Communications & Marketing",
    services: [
      { title: "Brand Strategy & Corporate Identity", description: "Brand positioning, visual identity, corporate branding, messaging frameworks, and brand guidelines." },
      { title: "Corporate Communications", description: "Internal and external communications, executive messaging, stakeholder engagement, and corporate publications." },
      { title: "Public Relations & Media Relations", description: "Media engagement, press releases, public announcements, reputation communications, and executive visibility." },
      { title: "Social Media Management", description: "Social media strategy, content calendars, community engagement, and campaign coordination." },
      { title: "Creative Content & Production", description: "Corporate profiles, brochures, presentations, promotional materials, videos, and branded content." },
      { title: "Executive & Institutional Branding", description: "Thought leadership, executive profiles, professional positioning, and institutional visibility." },
    ],
    whoWeServe:
      "Corporations, financial institutions, government agencies, international organizations, SMEs, entrepreneurs, and professional service firms.",
    cta: { primary: "Request a Marketing Proposal" },
  },
  {
    slug: "events-experiences",
    key: "EVENTS",
    number: "02",
    title: "Events, Conferences & Experiences",
    shortTitle: "Events & Conferences",
    icon: "calendar",
    tagline: "Exceptional Experiences. Meaningful Connections. Lasting Impact.",
    summary:
      "We conceptualize, plan, and coordinate professional events that bring people together, strengthen business relationships, and create opportunities.",
    intro:
      "Great events create connections, inspire ideas, strengthen relationships, and generate opportunities. Mind Mark International conceptualizes, plans, and coordinates professional events aligned with organizational objectives.",
    image: img("1540575467063-178a50c2df87", 900),
    detailImage: img("1505373877841-8d25f7d46678", 1600),
    seoTitle: "Corporate Events & International Conferences",
    services: [
      { title: "International Conferences & Summits", description: "Concept development, program planning, speaker coordination, registration, and event operations." },
      { title: "Corporate Events & Receptions", description: "Corporate celebrations, executive receptions, networking events, award ceremonies, and institutional functions." },
      { title: "Business Forums & Executive Roundtables", description: "Business networking, professional forums, industry discussions, and executive engagement." },
      { title: "Trade Shows & Exhibitions", description: "Exhibition planning, exhibitor coordination, participation, and promotional activations." },
      { title: "Product Launches & Brand Activations", description: "Launch concepts, promotional experiences, media events, and customer engagement." },
      { title: "Event Marketing & Communications", description: "Event branding, promotional campaigns, media coordination, invitations, and registration communications." },
      { title: "VIP & Delegate Coordination", description: "Protocol planning, guest management, speaker support, and executive event coordination." },
      { title: "Event Production & Logistics", description: "Venue sourcing, supplier coordination, audiovisual arrangements, production schedules, and on-site operations." },
    ],
    process: ["Conceptualization", "Planning", "Coordination", "Execution", "Evaluation"],
    whoWeServe:
      "Corporations, chambers of commerce, government institutions, international organizations, professional associations, and private clients.",
    cta: { primary: "Request an Event Proposal" },
  },
  {
    slug: "business-advisory",
    key: "ADVISORY",
    number: "03",
    title: "Business Advisory & Market Development",
    shortTitle: "Business Advisory",
    icon: "briefcase",
    tagline: "Strategic Insight. Market Opportunities. Sustainable Growth.",
    summary:
      "We help organizations navigate business challenges, identify commercial opportunities, develop strategic partnerships, and explore new markets.",
    intro:
      "Mind Mark International supports organizations navigating dynamic markets through strategic analysis, market intelligence, relationship development, and practical implementation support.",
    image: img("1542744173-8e7e53415bb0", 900),
    detailImage: img("1504868584819-f8e8b4b6d7e3", 1600),
    seoTitle: "Business Advisory & Market Development",
    services: [
      { title: "Business Strategy & Growth Advisory", description: "Business planning, strategic development, growth initiatives, and organizational improvement." },
      { title: "Market Entry & Expansion", description: "Support for exploring geographic markets, evaluating opportunities, and developing expansion strategies." },
      { title: "Strategic Partnerships & Business Development", description: "Business introductions, partnership identification, relationship development, and commercial engagement." },
      { title: "Commercial Representation", description: "Market development and commercial engagement under clearly defined client mandates." },
      { title: "Project Development & Coordination", description: "Project planning, stakeholder engagement, implementation coordination, and performance monitoring." },
      { title: "International Business Support", description: "Cross-border coordination, international relationship development, and market orientation." },
    ],
    whoWeServe: "Established companies, growing businesses, entrepreneurs, professional organizations, and institutions.",
    cta: { primary: "Schedule a Business Consultation" },
  },
  {
    slug: "diaspora-partnerships",
    key: "DIASPORA",
    number: "04",
    title: "Global Diaspora Engagement & Partnerships",
    shortTitle: "Diaspora & Partnerships",
    icon: "globe",
    tagline: "Bridging Continents. Connecting People. Creating Opportunities.",
    summary:
      "We create opportunities for African diaspora communities, entrepreneurs, professionals, businesses, and institutions to connect across Africa, Europe, and the Americas.",
    intro:
      "The African diaspora represents a dynamic community of entrepreneurs, professionals, innovators, investors, and leaders. Mind Mark International seeks to strengthen connections between diaspora communities and organizations through networking, exchanges, partnerships, and tailored engagement programs.",
    image: img("1600880292089-90a7e086ee0c", 900),
    detailImage: img("1531545514256-b1400bc00f31", 1600),
    seoTitle: "Global Diaspora Engagement & Partnerships",
    services: [
      { title: "Diaspora Business & Professional Networking", description: "Networking platforms, professional forums, industry gatherings, and relationship-building initiatives." },
      { title: "Diaspora Entrepreneurship & Business Connections", description: "Commercial opportunity exploration, strategic introductions, business information, and entrepreneurial collaboration." },
      { title: "Diaspora Investment Engagement", description: "Networking, information sharing, stakeholder engagement, and introductions to appropriately qualified or licensed professionals where required; not regulated investment advice." },
      { title: "International Professional & Cultural Exchanges", description: "Cross-cultural understanding, professional collaboration, mentorship, and knowledge sharing." },
      { title: "Diaspora Conferences & Global Forums", description: "Entrepreneurship summits, professional networking events, business forums, and international gatherings." },
      { title: "Institutional & Corporate Diaspora Engagement", description: "Outreach initiatives, community partnerships, stakeholder engagement, and targeted networking programs." },
    ],
    extras: [
      { title: "Africa", body: "Links with African markets and institutions." },
      { title: "Europe", body: "Professional and entrepreneurial networks." },
      { title: "North America", body: "United States and Canada." },
      { title: "The Americas", body: "Broader diaspora and business connections." },
    ],
    whoWeServe:
      "Diaspora entrepreneurs and professionals, associations, corporations, public institutions, development organizations, professional networks, NGOs, and business leaders.",
    cta: { primary: "Explore Diaspora Partnerships", secondary: "Become a Partner" },
  },
  {
    slug: "technology-ai",
    key: "TECHNOLOGY",
    number: "05",
    title: "Technology & Artificial Intelligence",
    shortTitle: "Technology & AI",
    icon: "cpu",
    tagline: "Intelligent Technology. Smarter Business. Greater Possibilities.",
    summary:
      "We help organizations embrace digital innovation through AI-powered business agents, intelligent automation, digital solutions, and managed technology services.",
    intro:
      "Mind Mark International helps businesses adopt practical AI and digital solutions to improve productivity, streamline workflows, enhance customer experiences, and support growth.",
    image: img("1677442136019-21780ecad995", 900),
    detailImage: img("1550751827-4bd374c3f58b", 1600),
    seoTitle: "AI Business Agents & Automation",
    services: [
      { title: "AI-Powered Business Agents", description: "Digital assistants supporting personal assistant, administrative tasks, sales, marketing, and information management." },
      { title: "AI Sales & Lead Management", description: "Tools to capture inquiries, qualify prospects, coordinate follow-ups, and support sales." },
      { title: "AI Receptionists & Appointment Assistants", description: "Virtual reception and scheduling, bookings, confirmations, and reminders." },
      { title: "AI Marketing & Content Assistants", description: "Content planning, research, campaign preparation, and routine communications." },
      { title: "Business Process Automation", description: "Reduce repetitive tasks, improve coordination, and connect applications." },
      { title: "Custom AI Solutions", description: "Tailored AI workflows, assistants, and integrations." },
      { title: "Managed AI & Subscription Services", description: "Configuration, maintenance, support, and optimization through recurring plans." },
    ],
    extras: [
      { title: "Business Applications", body: "Customer service, sales, marketing, administration, and operations." },
      { title: "Multilingual Solutions", body: "Where supported by the chosen platform, AI tools may be configured for English, French, and other languages." },
      { title: "Flexible Service Models", body: "Subscriptions, custom implementations, and managed support." },
      { title: "Responsible Technology", body: "Appropriate data protection, transparency, human oversight, and responsible deployment." },
    ],
    whoWeServe: "Businesses and institutions adopting AI across customer service, sales, marketing, administration, and operations.",
    cta: { primary: "Request an AI Demo", secondary: "Explore AI Solutions" },
  },
] as Omit<Division, "deliverables">[] as Division[]);

// Apply the review content (services, deliverables, focus, CTAs) on top of the base division data.
for (const d of divisions) {
  const x = divisionDetailsEn[d.key];
  Object.assign(d, { ...x, extras: x.extras === null ? undefined : d.extras });
}

export const divisionByKey = Object.fromEntries(divisions.map((d) => [d.key, d])) as Record<Division["key"], Division>;

export const whyUs = [
  { title: "Integrated Business Solutions", body: "Multiple professional services through one coordinated platform.", icon: "layers" },
  { title: "International Perspective", body: "International business practices and an understanding of diverse markets and cultures.", icon: "globe" },
  { title: "Meaningful Connections", body: "Strong relationships, professional networks, and strategic partnerships.", icon: "handshake" },
  { title: "Innovation-Driven Approach", body: "Creativity, emerging technologies, and modern business practices.", icon: "sparkles" },
  { title: "Tailored Solutions", body: "Solutions aligned with each client’s objectives, resources, and operating environment.", icon: "target" },
  { title: "Commitment to Excellence", body: "Professionalism, integrity, accountability, and quality.", icon: "award" },
] as const;

export const processSteps = [
  { title: "Discover", body: "We listen first: understanding your objectives, market, resources, and the outcomes that matter most." },
  { title: "Strategize", body: "We connect the right expertise and design a tailored strategy across our divisions." },
  { title: "Execute", body: "We coordinate implementation with partners and stakeholders, keeping delivery accountable." },
  { title: "Deliver & Grow", body: "We evaluate outcomes, refine what works, and build long-term relationships for lasting growth." },
];

export const coreValues = [
  { title: "Excellence", body: "Quality and accountability." },
  { title: "Integrity", body: "Transparency and ethical responsibility." },
  { title: "Innovation", body: "Creativity and technology." },
  { title: "Collaboration", body: "Meaningful partnerships." },
  { title: "Diversity & Inclusion", body: "Diverse cultures and perspectives." },
  { title: "Global Connectivity", body: "Relationships across borders." },
];

export const regions = [
  {
    name: "United States",
    body: "Our U.S. base provides a foundation for corporate operations, business development, technology services, and international engagement.",
    coords: { x: 24, y: 36 },
  },
  {
    name: "Africa",
    body: "A central focus of our strategy, particularly Cameroon and collaboration across African markets.",
    coords: { x: 52.5, y: 54 },
  },
  {
    name: "Europe",
    body: "Developing relationships with European businesses, professional networks, and African diaspora communities.",
    coords: { x: 50, y: 28 },
  },
  {
    name: "The Americas",
    body: "Strengthening connections among diaspora communities, entrepreneurs, businesses, and institutions across North America and beyond.",
    coords: { x: 32, y: 66 },
  },
];

// Verifiable facts only (derived from the approved company profile) — no invented performance figures.
export const facts = [
  { value: 5, suffix: "", label: "Specialized business divisions" },
  { value: 3, suffix: "", label: "Continents of strategic focus" },
  { value: 2, suffix: "", label: "Priority languages: English & French" },
  { value: 1, suffix: "", label: "Coordinated partner for every engagement" },
];

export const defaultFaqs = [
  {
    question: "What is Mind Mark International?",
    answer:
      "Mind Mark International is a U.S.-based international business solutions company specializing in strategic communications, corporate events, business advisory, global diaspora engagement, and innovative technology solutions, with a strategic focus on Africa, Europe, and the Americas.",
    category: "Company",
  },
  {
    question: "What are your five business divisions?",
    answer:
      "Strategic Communications & Marketing; Events, Conferences & Experiences; Business Advisory & Market Development; Global Diaspora Engagement & Partnerships; and Technology & Artificial Intelligence. Clients can engage one division or an integrated team across several.",
    category: "Divisions",
  },
  {
    question: "How do you support international business?",
    answer:
      "Through market entry and expansion support, strategic introductions and partnership development, cross-border coordination, and market orientation. Where regulated advice is required, we introduce appropriately qualified or licensed professionals.",
    category: "International",
  },
  {
    question: "How can my organization partner with Mind Mark International?",
    answer:
      "We welcome business collaborations, institutional partnerships, and international initiatives. Use the partnership option on our contact page and our team will follow up to explore alignment.",
    category: "Partnerships",
  },
  {
    question: "What AI and technology solutions do you offer?",
    answer:
      "AI-powered business agents, AI receptionists and appointment assistants, sales and lead management tools, marketing and content assistants, business process automation, custom AI solutions, and managed AI subscription services, deployed with appropriate data protection and human oversight.",
    category: "Technology",
  },
  {
    question: "How do I request a proposal?",
    answer:
      "Complete the Request a Proposal form with your objectives, the division(s) of interest, and any timeline or budget considerations. Our team reviews every request and responds with next steps.",
    category: "Getting started",
  },
];

export const inquiryTypes = [
  { value: "GENERAL", label: "General Inquiry", body: "Information about Mind Mark International, services, and business opportunities." },
  { value: "PROPOSAL", label: "Request a Proposal", body: "Submit project requirements for tailored solutions." },
  { value: "PARTNERSHIP", label: "Strategic Partnership", body: "Business collaborations, institutional partnerships, and international initiatives." },
  { value: "DIASPORA", label: "Diaspora Engagement", body: "Professional networking, diaspora programs, entrepreneurship, and international collaboration." },
  { value: "AI_DEMO", label: "AI Demo Request", body: "AI agents, automation, digital services, and subscriptions." },
] as const;

export const budgetOptions = ["Under $5,000", "$5,000 – $15,000", "$15,000 – $50,000", "$50,000+", "Not sure yet"];

// ---------------------------------------------------------------------------
// Localized content bundle. English is assembled from the exports above;
// French lives in ./site.fr.ts with the same shape.
// ---------------------------------------------------------------------------

export type Content = {
  site: { name: string; tagline: string; subTagline: string; description: string; footerBlurb: string; location: string; regions: string[] };
  nav: { label: string; href: string; children?: boolean }[];
  divisions: Division[];
  whyUs: { title: string; body: string; icon: "layers" | "globe" | "handshake" | "sparkles" | "target" | "award" }[];
  processSteps: { title: string; body: string }[];
  coreValues: { title: string; body: string }[];
  regions: { name: string; body: string; coords: { x: number; y: number } }[];
  facts: { value: number; suffix: string; label: string }[];
  defaultFaqs: { question: string; answer: string; category: string }[];
  inquiryTypes: { value: "GENERAL" | "PROPOSAL" | "PARTNERSHIP" | "DIASPORA" | "AI_DEMO"; label: string; body: string }[];
  budgetOptions: string[];
};

export const enContent: Content = {
  site: {
    name: site.name,
    tagline: site.tagline,
    subTagline: site.subTagline,
    description: site.description,
    footerBlurb: site.footerBlurb,
    location: site.contact.location,
    regions: site.regions,
  },
  nav,
  divisions,
  whyUs: [...whyUs],
  processSteps,
  coreValues,
  regions,
  facts,
  defaultFaqs,
  inquiryTypes: [...inquiryTypes],
  budgetOptions,
};
