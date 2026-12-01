// Starter service packages per division (drafts — edit, price or unpublish them in Admin → Packages).
// No prices are set: the site shows "Custom quote" until a price label is entered.
import type { Division, PackageKind } from "@prisma/client";

type Pkg = {
  division: Division; kind: PackageKind; highlighted?: boolean;
  name: string; nameFr: string; summary: string; summaryFr: string; features: string[]; featuresFr: string[];
};

export const starterPackages: Pkg[] = [
  // ---- Strategic Communications & Marketing ----
  {
    division: "COMMUNICATIONS", kind: "PACKAGE",
    name: "Brand Identity Package", nameFr: "Forfait Identité de marque",
    summary: "A complete brand foundation for new or repositioning organizations.",
    summaryFr: "Des fondations de marque complètes pour les organisations nouvelles ou en repositionnement.",
    features: ["Brand positioning workshop", "Visual identity and logo refinement", "Messaging framework and key messages", "Brand guidelines document"],
    featuresFr: ["Atelier de positionnement de marque", "Identité visuelle et affinage du logo", "Plateforme de messages et messages clés", "Charte de marque"],
  },
  {
    division: "COMMUNICATIONS", kind: "RETAINER", highlighted: true,
    name: "Social Media Management Retainer", nameFr: "Gestion des réseaux sociaux (forfait mensuel)",
    summary: "Ongoing, strategy-led management of your social media presence.",
    summaryFr: "Une gestion continue et stratégique de votre présence sur les réseaux sociaux.",
    features: ["Social media strategy and content calendar", "Content creation and publishing", "Community engagement", "Monthly performance reporting"],
    featuresFr: ["Stratégie et calendrier éditorial", "Création et publication de contenus", "Animation de communauté", "Rapport de performance mensuel"],
  },
  {
    division: "COMMUNICATIONS", kind: "RETAINER",
    name: "Corporate Communications & PR Retainer", nameFr: "Forfait mensuel Communication & Relations presse",
    summary: "A dedicated communications partner for executives and institutions.",
    summaryFr: "Un partenaire de communication dédié pour les dirigeants et les institutions.",
    features: ["Corporate and stakeholder communications", "Press releases and media relations", "Executive messaging and visibility", "Corporate publications and presentations"],
    featuresFr: ["Communication institutionnelle et parties prenantes", "Communiqués et relations presse", "Messages et visibilité des dirigeants", "Publications et présentations d’entreprise"],
  },
  // ---- Events, Conferences & Experiences ----
  {
    division: "EVENTS", kind: "PACKAGE",
    name: "Corporate Event Management", nameFr: "Gestion d’événements d’entreprise",
    summary: "End-to-end management of receptions, celebrations, networking events and award ceremonies.",
    summaryFr: "Gestion de bout en bout de réceptions, célébrations, soirées de networking et cérémonies.",
    features: ["Concept and event plan", "Venue sourcing and supplier coordination", "Guest management and invitations", "On-site coordination and production"],
    featuresFr: ["Concept et plan de l’événement", "Recherche de lieu et coordination des prestataires", "Gestion des invités et invitations", "Coordination et production sur site"],
  },
  {
    division: "EVENTS", kind: "PACKAGE", highlighted: true,
    name: "Conference & Summit Package", nameFr: "Forfait Conférence & Sommet",
    summary: "For international conferences, business forums and executive roundtables.",
    summaryFr: "Pour les conférences internationales, forums d’affaires et tables rondes de dirigeants.",
    features: ["Program design and speaker coordination", "Registration and delegate management", "VIP protocol and delegate coordination", "Event marketing and media coordination", "Audiovisual and production logistics"],
    featuresFr: ["Conception du programme et coordination des intervenants", "Inscriptions et gestion des délégués", "Protocole VIP et coordination des délégations", "Marketing événementiel et coordination médias", "Logistique audiovisuelle et production"],
  },
  {
    division: "EVENTS", kind: "PACKAGE",
    name: "Launch & Brand Activation", nameFr: "Lancement & Activation de marque",
    summary: "Product launches, exhibitions and promotional experiences that engage customers.",
    summaryFr: "Lancements de produits, salons et expériences promotionnelles qui engagent vos clients.",
    features: ["Launch concept and experience design", "Trade show and exhibition participation", "Media event coordination", "Promotional activations"],
    featuresFr: ["Concept de lancement et design d’expérience", "Participation à des salons et expositions", "Coordination d’événements presse", "Activations promotionnelles"],
  },
  // ---- Business Advisory & Market Development ----
  {
    division: "ADVISORY", kind: "PACKAGE",
    name: "Strategy & Growth Consultation", nameFr: "Consultation Stratégie & Croissance",
    summary: "A focused engagement to clarify priorities and build a practical growth plan.",
    summaryFr: "Une mission ciblée pour clarifier vos priorités et bâtir un plan de croissance concret.",
    features: ["Business diagnostic session", "Growth opportunities assessment", "Strategic recommendations", "Action plan and next steps"],
    featuresFr: ["Séance de diagnostic d’entreprise", "Évaluation des opportunités de croissance", "Recommandations stratégiques", "Plan d’action et prochaines étapes"],
  },
  {
    division: "ADVISORY", kind: "PACKAGE", highlighted: true,
    name: "Market-Entry Package", nameFr: "Forfait Entrée sur le marché",
    summary: "Support for exploring and entering new markets across Africa, Europe and the Americas.",
    summaryFr: "Un accompagnement pour explorer et pénétrer de nouveaux marchés en Afrique, en Europe et dans les Amériques.",
    features: ["Market orientation briefing", "Opportunity and partner assessment", "Market-entry strategy", "Strategic introductions"],
    featuresFr: ["Note d’orientation sur le marché", "Évaluation des opportunités et des partenaires", "Stratégie d’entrée sur le marché", "Mises en relation stratégiques"],
  },
  {
    division: "ADVISORY", kind: "RETAINER",
    name: "Business Development Retainer", nameFr: "Forfait mensuel Développement commercial",
    summary: "Ongoing partnership development and commercial engagement under a defined mandate.",
    summaryFr: "Développement continu de partenariats et engagement commercial dans le cadre d’un mandat défini.",
    features: ["Partner identification and introductions", "Commercial representation under mandate", "Stakeholder engagement", "Regular progress reporting"],
    featuresFr: ["Identification de partenaires et mises en relation", "Représentation commerciale sous mandat", "Mobilisation des parties prenantes", "Rapports d’avancement réguliers"],
  },
  // ---- Global Diaspora Engagement & Partnerships ----
  {
    division: "DIASPORA", kind: "PROGRAM",
    name: "Diaspora Engagement Program", nameFr: "Programme d’engagement de la diaspora",
    summary: "Tailored programs for organizations seeking to engage diaspora communities.",
    summaryFr: "Des programmes sur mesure pour les organisations souhaitant mobiliser les communautés de la diaspora.",
    features: ["Engagement strategy and outreach plan", "Networking events and forums", "Community partnerships", "Program reporting"],
    featuresFr: ["Stratégie d’engagement et plan de proximité", "Événements et forums de networking", "Partenariats communautaires", "Suivi du programme"],
  },
  {
    division: "DIASPORA", kind: "PARTNERSHIP", highlighted: true,
    name: "Institutional Partnership", nameFr: "Partenariat institutionnel",
    summary: "For corporations, public institutions, development organizations and associations.",
    summaryFr: "Pour les entreprises, institutions publiques, organisations de développement et associations.",
    features: ["Co-designed initiatives and exchanges", "Partner visibility at forums and events", "Targeted networking programs", "Joint knowledge-sharing activities"],
    featuresFr: ["Initiatives et échanges co-construits", "Visibilité des partenaires lors des forums et événements", "Programmes de networking ciblés", "Activités conjointes de partage de connaissances"],
  },
  {
    division: "DIASPORA", kind: "PROGRAM",
    name: "Entrepreneur & Professional Network", nameFr: "Réseau des entrepreneurs & professionnels",
    summary: "Join our network to hear about opportunities, introductions and events.",
    summaryFr: "Rejoignez notre réseau pour être informé(e) des opportunités, mises en relation et événements.",
    features: ["Network registration", "Opportunity and event updates", "Professional networking", "Mentorship and exchange initiatives"],
    featuresFr: ["Inscription au réseau", "Informations sur les opportunités et événements", "Networking professionnel", "Initiatives de mentorat et d’échange"],
  },
  // ---- Technology & Artificial Intelligence ----
  {
    division: "TECHNOLOGY", kind: "SUBSCRIPTION",
    name: "AI Starter", nameFr: "IA Démarrage",
    summary: "One AI assistant to handle a single high-value task, such as reception or customer inquiries.",
    summaryFr: "Un assistant IA dédié à une tâche clé, comme l’accueil ou les demandes clients.",
    features: ["One configured AI assistant", "Setup and onboarding", "Monthly maintenance", "Email support"],
    featuresFr: ["Un assistant IA configuré", "Mise en place et prise en main", "Maintenance mensuelle", "Assistance par e-mail"],
  },
  {
    division: "TECHNOLOGY", kind: "SUBSCRIPTION", highlighted: true,
    name: "AI Business Growth", nameFr: "IA Croissance",
    summary: "Multiple AI agents working across sales, marketing and scheduling.",
    summaryFr: "Plusieurs agents IA au service des ventes, du marketing et de la prise de rendez-vous.",
    features: ["Sales, marketing and appointment assistants", "Lead capture and follow-up workflows", "Monthly optimization", "Priority support"],
    featuresFr: ["Assistants ventes, marketing et rendez-vous", "Captation et relance des prospects", "Optimisation mensuelle", "Assistance prioritaire"],
  },
  {
    division: "TECHNOLOGY", kind: "SUBSCRIPTION",
    name: "AI Enterprise & Custom", nameFr: "IA Entreprise & Sur mesure",
    summary: "Custom AI solutions, integrations and managed services for larger organizations.",
    summaryFr: "Solutions d’IA sur mesure, intégrations et services gérés pour les grandes organisations.",
    features: ["Custom AI workflows and assistants", "Integration with your applications", "Managed service and governance", "Dedicated account management"],
    featuresFr: ["Flux et assistants IA sur mesure", "Intégration avec vos applications", "Service géré et gouvernance", "Gestionnaire de compte dédié"],
  },
  {
    division: "TECHNOLOGY", kind: "PACKAGE",
    name: "Business Process Automation", nameFr: "Automatisation des processus",
    summary: "Remove repetitive work by connecting your tools and automating routine steps.",
    summaryFr: "Supprimez les tâches répétitives en connectant vos outils et en automatisant les étapes courantes.",
    features: ["Workflow review", "Automation design and build", "Application integration", "Team handover and documentation"],
    featuresFr: ["Revue des processus", "Conception et mise en place des automatisations", "Intégration des applications", "Transfert à l’équipe et documentation"],
  },
];
