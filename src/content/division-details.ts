// Division page content from the 1 Dec 2026 website review: the work a client can commission,
// what the client receives, and division-specific highlights. English + French.
import type { Division } from "./site";

type Details = Pick<Division, "services" | "deliverables" | "focus" | "cta"> & { extras?: Division["extras"] | null };

export const divisionDetailsEn: Record<Division["key"], Details> = {
  COMMUNICATIONS: {
    services: [
      { title: "Brand Strategy", description: "Brand positioning, messaging frameworks, visual identity and brand guidelines." },
      { title: "Corporate & Institutional Communications", description: "Stakeholder communications, executive messaging, internal communications and corporate publications." },
      { title: "Public Relations", description: "Media relations, press releases, public announcements and reputation communications." },
      { title: "Digital Campaigns", description: "Campaign planning, content and coordination across social media, email and digital channels." },
      { title: "Content Production", description: "Corporate profiles, brochures, presentations, photography, video and branded content." },
      { title: "Executive Positioning", description: "Thought leadership, executive profiles, speaking opportunities and professional visibility." },
    ],
    deliverables: ["Communications plan", "Brand guidelines and messaging framework", "Campaign assets: visuals, copy and video", "Media launch plan and press materials", "Executive profile and thought-leadership content"],
    cta: { primary: "Request a Communications Proposal" },
  },
  EVENTS: {
    services: [
      { title: "Conferences & Summits", description: "National and international conferences, summits and business forums." },
      { title: "Executive Roundtables", description: "Curated discussions that bring decision-makers together around a shared agenda." },
      { title: "Corporate Retreats", description: "Leadership and team retreats combining strategy sessions, networking and hospitality." },
      { title: "Training Events", description: "Workshops, seminars and capacity-building programs for teams and partners." },
      { title: "Brand Activations", description: "Product launches, promotional experiences and media events." },
      { title: "Trade Delegations", description: "Business missions and delegation programs that connect participants with markets and partners." },
    ],
    focus: {
      title: "Support from concept to report",
      items: [
        { title: "Concept", body: "Objectives, audience, format and budget framework." },
        { title: "Programming", body: "Agenda, sessions and run-of-show." },
        { title: "Speakers", body: "Speaker identification, invitations and briefing." },
        { title: "Sponsorship", body: "Sponsorship prospectus and partner coordination." },
        { title: "VIP Protocol", body: "Protocol planning, guest management and delegations." },
        { title: "Registration", body: "Invitations, registration and attendee communications." },
        { title: "Production", body: "Venue, suppliers, audiovisual and on-site operations." },
        { title: "Post-event Reporting", body: "Attendance, feedback and outcomes report." },
      ],
    },
    deliverables: ["Event concept and run-of-show", "Program and speaker line-up", "Sponsorship prospectus", "Registration and guest management", "Post-event report"],
    cta: { primary: "Request an Event Proposal" },
  },
  ADVISORY: {
    services: [
      { title: "Market Entry", description: "Orientation, opportunity assessment and entry strategy for a new market." },
      { title: "Market Research", description: "Desk and field research on sectors, competitors, buyers and partners." },
      { title: "Partner Mapping", description: "Identification and screening of potential partners, distributors and suppliers." },
      { title: "Business Matchmaking", description: "Qualified introductions and organized business-to-business meetings." },
      { title: "Business Representation", description: "Market development and commercial engagement under clearly defined client mandates." },
      { title: "Institutional Engagement", description: "Engagement with chambers of commerce, public institutions and business associations." },
    ],
    focus: {
      title: "The United States – Cameroon corridor",
      items: [
        { title: "U.S. companies looking at Cameroon", body: "Orientation on the business and institutional landscape, partner identification, introductions and meeting programs in Cameroon." },
        { title: "Cameroonian companies looking at the U.S.", body: "Market research, buyer and partner identification, introductions and business-representation support in the United States." },
        { title: "Institutions on both sides", body: "Stakeholder engagement, delegations and partnership development between U.S. and Cameroonian organizations." },
      ],
    },
    deliverables: ["Market-entry brief", "Partner shortlist", "Stakeholder engagement plan", "Business matchmaking meetings", "Market research summary"],
    cta: { primary: "Request an Advisory Proposal" },
  },
  DIASPORA: {
    services: [
      { title: "Diaspora Business Networks", description: "Networks that connect diaspora entrepreneurs, professionals and businesses across borders." },
      { title: "Entrepreneurship Programs", description: "Programs that support diaspora entrepreneurs with connections, knowledge and opportunities." },
      { title: "Professional Exchanges", description: "Mentorship, knowledge sharing and professional collaboration between continents." },
      { title: "Investment Forums", description: "Networking and information forums. Introductions to licensed professionals where required; not regulated investment advice." },
      { title: "Institutional Partnerships", description: "Partnerships with corporations, public institutions, development organizations and associations." },
    ],
    deliverables: ["Partnership proposal and program design", "Engagement plan for diaspora audiences", "Forum or networking event delivery", "Program report"],
    cta: { primary: "Propose a Collaboration", secondary: "Join Our Network" },
  },
  TECHNOLOGY: {
    services: [
      { title: "AI Assistants", description: "Assistants for customer service, scheduling, sales and routine administration." },
      { title: "Business Process Automation", description: "Automations that remove repetitive tasks and connect your applications." },
      { title: "AI Training", description: "Practical workshops so teams can use AI tools effectively and responsibly." },
      { title: "CRM Integration", description: "Connecting assistants and forms to your customer relationship management system." },
      { title: "Digital Implementation", description: "Setting up the websites, tools and digital workflows your team relies on." },
    ],
    focus: {
      title: "Example client workflows",
      note: "Supported languages and integrations will be published as they are verified.",
      items: [
        { title: "Customer support", body: "An assistant answers routine questions at any hour and hands complex cases to your team." },
        { title: "Appointment scheduling", body: "An assistant books, confirms and reminds clients of appointments." },
        { title: "Sales follow-up", body: "Inquiries are captured, qualified and followed up, with every contact recorded in your CRM." },
      ],
    },
    deliverables: ["Workflow assessment", "Configured AI assistant or automation", "CRM integration", "Team training session", "Ongoing support and optimization"],
    extras: null,
    cta: { primary: "Request an AI Demo" },
  },
};

export const divisionDetailsFr: Record<Division["key"], Details> = {
  COMMUNICATIONS: {
    services: [
      { title: "Stratégie de marque", description: "Positionnement, plateforme de messages, identité visuelle et charte de marque." },
      { title: "Communication institutionnelle & d’entreprise", description: "Communication avec les parties prenantes, messages de la direction, communication interne et publications." },
      { title: "Relations publiques", description: "Relations presse, communiqués, annonces publiques et communication de réputation." },
      { title: "Campagnes digitales", description: "Planification, contenus et coordination de campagnes sur les réseaux sociaux, l’e-mail et le web." },
      { title: "Production de contenus", description: "Profils d’entreprise, brochures, présentations, photographie, vidéo et contenus de marque." },
      { title: "Positionnement des dirigeants", description: "Leadership éclairé, profils de dirigeants, prises de parole et visibilité professionnelle." },
    ],
    deliverables: ["Plan de communication", "Charte de marque et plateforme de messages", "Supports de campagne : visuels, textes et vidéo", "Plan de lancement presse et dossier de presse", "Profil de dirigeant et contenus de leadership éclairé"],
    cta: { primary: "Demander une proposition de communication" },
  },
  EVENTS: {
    services: [
      { title: "Conférences & Sommets", description: "Conférences, sommets et forums d’affaires nationaux et internationaux." },
      { title: "Tables rondes de dirigeants", description: "Des échanges ciblés qui réunissent les décideurs autour d’un même enjeu." },
      { title: "Séminaires d’entreprise", description: "Séminaires de direction et d’équipe alliant sessions stratégiques, networking et accueil." },
      { title: "Événements de formation", description: "Ateliers, séminaires et programmes de renforcement des capacités pour les équipes et partenaires." },
      { title: "Activations de marque", description: "Lancements de produits, expériences promotionnelles et événements presse." },
      { title: "Délégations commerciales", description: "Missions d’affaires et programmes de délégation pour rencontrer marchés et partenaires." },
    ],
    focus: {
      title: "Un accompagnement de la conception au bilan",
      items: [
        { title: "Conception", body: "Objectifs, publics, format et cadre budgétaire." },
        { title: "Programmation", body: "Agenda, sessions et conducteur." },
        { title: "Intervenants", body: "Identification, invitations et préparation des intervenants." },
        { title: "Sponsoring", body: "Dossier de sponsoring et coordination des partenaires." },
        { title: "Protocole VIP", body: "Organisation du protocole, gestion des invités et des délégations." },
        { title: "Inscriptions", body: "Invitations, inscriptions et communication avec les participants." },
        { title: "Production", body: "Lieu, prestataires, audiovisuel et opérations sur site." },
        { title: "Bilan", body: "Rapport sur la participation, les retours et les résultats." },
      ],
    },
    deliverables: ["Concept et conducteur de l’événement", "Programme et liste des intervenants", "Dossier de sponsoring", "Gestion des inscriptions et des invités", "Rapport post-événement"],
    cta: { primary: "Demander une proposition événementielle" },
  },
  ADVISORY: {
    services: [
      { title: "Entrée sur le marché", description: "Orientation, évaluation des opportunités et stratégie d’entrée sur un nouveau marché." },
      { title: "Études de marché", description: "Recherche documentaire et terrain sur les secteurs, concurrents, acheteurs et partenaires." },
      { title: "Cartographie des partenaires", description: "Identification et sélection de partenaires, distributeurs et fournisseurs potentiels." },
      { title: "Mise en relation d’affaires", description: "Introductions qualifiées et rendez-vous d’affaires organisés." },
      { title: "Représentation commerciale", description: "Développement de marché et engagement commercial dans le cadre de mandats clairement définis." },
      { title: "Engagement institutionnel", description: "Relations avec les chambres de commerce, institutions publiques et associations professionnelles." },
    ],
    focus: {
      title: "Le corridor États-Unis – Cameroun",
      items: [
        { title: "Entreprises américaines intéressées par le Cameroun", body: "Orientation sur l’environnement économique et institutionnel, identification de partenaires, mises en relation et programmes de rendez-vous au Cameroun." },
        { title: "Entreprises camerounaises intéressées par les États-Unis", body: "Études de marché, identification d’acheteurs et de partenaires, mises en relation et appui à la représentation commerciale aux États-Unis." },
        { title: "Institutions des deux pays", body: "Mobilisation des parties prenantes, délégations et développement de partenariats entre organisations américaines et camerounaises." },
      ],
    },
    deliverables: ["Note d’entrée sur le marché", "Liste restreinte de partenaires", "Plan de mobilisation des parties prenantes", "Rendez-vous de mise en relation", "Synthèse d’étude de marché"],
    cta: { primary: "Demander une proposition de conseil" },
  },
  DIASPORA: {
    services: [
      { title: "Réseaux d’affaires de la diaspora", description: "Des réseaux qui relient entrepreneurs, professionnels et entreprises de la diaspora au-delà des frontières." },
      { title: "Programmes d’entrepreneuriat", description: "Des programmes qui apportent aux entrepreneurs de la diaspora contacts, connaissances et opportunités." },
      { title: "Échanges professionnels", description: "Mentorat, partage de connaissances et collaboration professionnelle entre continents." },
      { title: "Forums d’investissement", description: "Forums de networking et d’information. Mise en relation avec des professionnels agréés si nécessaire ; pas de conseil en investissement réglementé." },
      { title: "Partenariats institutionnels", description: "Partenariats avec des entreprises, institutions publiques, organisations de développement et associations." },
    ],
    deliverables: ["Proposition de partenariat et conception du programme", "Plan d’engagement des publics de la diaspora", "Organisation de forums ou d’événements de networking", "Rapport de programme"],
    cta: { primary: "Proposer une collaboration", secondary: "Rejoindre notre réseau" },
  },
  TECHNOLOGY: {
    services: [
      { title: "Assistants IA", description: "Assistants pour le service client, la prise de rendez-vous, les ventes et l’administration courante." },
      { title: "Automatisation des processus", description: "Des automatisations qui suppriment les tâches répétitives et relient vos applications." },
      { title: "Formation à l’IA", description: "Des ateliers pratiques pour utiliser les outils d’IA de façon efficace et responsable." },
      { title: "Intégration CRM", description: "Connexion des assistants et formulaires à votre outil de gestion de la relation client." },
      { title: "Mise en œuvre digitale", description: "Mise en place des sites, outils et flux de travail numériques de vos équipes." },
    ],
    focus: {
      title: "Exemples de flux de travail clients",
      note: "Les langues et intégrations prises en charge seront publiées au fur et à mesure de leur vérification.",
      items: [
        { title: "Service client", body: "Un assistant répond aux questions courantes à toute heure et transmet les cas complexes à votre équipe." },
        { title: "Prise de rendez-vous", body: "Un assistant réserve, confirme et rappelle les rendez-vous de vos clients." },
        { title: "Suivi commercial", body: "Les demandes sont captées, qualifiées et relancées, chaque contact étant enregistré dans votre CRM." },
      ],
    },
    deliverables: ["Analyse des processus", "Assistant IA ou automatisation configuré", "Intégration CRM", "Session de formation de l’équipe", "Assistance et optimisation continues"],
    extras: null,
    cta: { primary: "Demander une démo IA" },
  },
};
