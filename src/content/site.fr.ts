// Contenu français de Mind Mark International — même structure que le contenu anglais.
// À faire relire par un traducteur professionnel avant le lancement (checklist, phase 2).
import { divisionDetailsFr } from "./division-details";
import { divisions as enDivisions, regions as enRegions, type Content, type Division } from "./site";

type DivisionText = Pick<Division, "title" | "shortTitle" | "tagline" | "summary" | "intro" | "seoTitle" | "services" | "whoWeServe" | "process" | "extras" | "cta">;

const divisionFr: Record<Division["key"], DivisionText> = {
  COMMUNICATIONS: {
    title: "Communication stratégique & Marketing",
    shortTitle: "Communication & Marketing",
    tagline: "Bâtir des marques. Créer de l’impact. Stimuler l’engagement.",
    summary:
      "Nous concevons des solutions de communication et de marketing stratégiques qui aident les organisations à renforcer leur identité de marque, accroître leur visibilité, mobiliser leurs publics et communiquer avec impact.",
    intro:
      "Une communication efficace établit la crédibilité, instaure la confiance et soutient la croissance. Mind Mark International développe des solutions intégrées de communication et de marketing qui associent stratégie, créativité, intelligence de marché et innovation numérique.",
    seoTitle: "Communication stratégique & Marketing",
    services: [
      { title: "Stratégie de marque & Identité d’entreprise", description: "Positionnement de marque, identité visuelle, image de marque institutionnelle, plateformes de messages et chartes de marque." },
      { title: "Communication d’entreprise", description: "Communication interne et externe, messages de la direction, relations avec les parties prenantes et publications institutionnelles." },
      { title: "Relations publiques & Relations presse", description: "Relations avec les médias, communiqués de presse, annonces publiques, communication de réputation et visibilité des dirigeants." },
      { title: "Gestion des réseaux sociaux", description: "Stratégie sur les réseaux sociaux, calendriers éditoriaux, animation de communauté et coordination de campagnes." },
      { title: "Contenus créatifs & Production", description: "Profils d’entreprise, brochures, présentations, supports promotionnels, vidéos et contenus de marque." },
      { title: "Image des dirigeants & des institutions", description: "Leadership éclairé, profils de dirigeants, positionnement professionnel et visibilité institutionnelle." },
    ],
    whoWeServe:
      "Entreprises, institutions financières, administrations publiques, organisations internationales, PME, entrepreneurs et cabinets de services professionnels.",
    cta: { primary: "Demander une proposition marketing" },
  },
  EVENTS: {
    title: "Événements, Conférences & Expériences",
    shortTitle: "Événements & Conférences",
    tagline: "Des expériences d’exception. Des liens qui comptent. Un impact durable.",
    summary:
      "Nous concevons, planifions et coordonnons des événements professionnels qui rassemblent, renforcent les relations d’affaires et créent des opportunités.",
    intro:
      "Les grands événements créent des liens, inspirent des idées, renforcent les relations et génèrent des opportunités. Mind Mark International conçoit, planifie et coordonne des événements professionnels alignés sur les objectifs de chaque organisation.",
    seoTitle: "Événements d’entreprise & Conférences internationales",
    services: [
      { title: "Conférences & Sommets internationaux", description: "Conception, élaboration du programme, coordination des intervenants, inscriptions et opérations événementielles." },
      { title: "Événements d’entreprise & Réceptions", description: "Célébrations d’entreprise, réceptions de dirigeants, soirées de networking, cérémonies de remise de prix et manifestations institutionnelles." },
      { title: "Forums d’affaires & Tables rondes de dirigeants", description: "Networking d’affaires, forums professionnels, débats sectoriels et engagement des dirigeants." },
      { title: "Salons & Expositions", description: "Planification d’expositions, coordination des exposants, participation et activations promotionnelles." },
      { title: "Lancements de produits & Activations de marque", description: "Concepts de lancement, expériences promotionnelles, événements presse et engagement client." },
      { title: "Marketing & Communication événementiels", description: "Identité de l’événement, campagnes promotionnelles, coordination médias, invitations et communication des inscriptions." },
      { title: "Coordination VIP & Délégations", description: "Organisation du protocole, gestion des invités, accompagnement des intervenants et coordination des dirigeants." },
      { title: "Production & Logistique événementielles", description: "Recherche de lieux, coordination des prestataires, dispositifs audiovisuels, plannings de production et opérations sur site." },
    ],
    process: ["Conception", "Planification", "Coordination", "Exécution", "Évaluation"],
    whoWeServe:
      "Entreprises, chambres de commerce, institutions publiques, organisations internationales, associations professionnelles et clients privés.",
    cta: { primary: "Demander une proposition événementielle" },
  },
  ADVISORY: {
    title: "Conseil aux entreprises & Développement de marchés",
    shortTitle: "Conseil aux entreprises",
    tagline: "Vision stratégique. Opportunités de marché. Croissance durable.",
    summary:
      "Nous aidons les organisations à relever leurs défis, identifier des opportunités commerciales, développer des partenariats stratégiques et explorer de nouveaux marchés.",
    intro:
      "Mind Mark International accompagne les organisations sur des marchés en mutation grâce à l’analyse stratégique, l’intelligence de marché, le développement de relations et un appui concret à la mise en œuvre.",
    seoTitle: "Conseil aux entreprises & Développement de marchés",
    services: [
      { title: "Stratégie d’entreprise & Conseil en croissance", description: "Planification d’entreprise, développement stratégique, initiatives de croissance et amélioration organisationnelle." },
      { title: "Entrée & Expansion sur les marchés", description: "Accompagnement dans l’exploration de nouveaux marchés, l’évaluation des opportunités et l’élaboration de stratégies d’expansion." },
      { title: "Partenariats stratégiques & Développement commercial", description: "Mises en relation d’affaires, identification de partenaires, développement de relations et engagement commercial." },
      { title: "Représentation commerciale", description: "Développement de marchés et engagement commercial dans le cadre de mandats clients clairement définis." },
      { title: "Montage & Coordination de projets", description: "Planification de projets, mobilisation des parties prenantes, coordination de la mise en œuvre et suivi de la performance." },
      { title: "Accompagnement international des entreprises", description: "Coordination transfrontalière, développement de relations internationales et orientation sur les marchés." },
    ],
    whoWeServe: "Entreprises établies, entreprises en croissance, entrepreneurs, organisations professionnelles et institutions.",
    cta: { primary: "Planifier une consultation" },
  },
  DIASPORA: {
    title: "Engagement de la diaspora mondiale & Partenariats",
    shortTitle: "Diaspora & Partenariats",
    tagline: "Relier les continents. Connecter les personnes. Créer des opportunités.",
    summary:
      "Nous créons des opportunités permettant aux communautés de la diaspora africaine, entrepreneurs, professionnels, entreprises et institutions de se connecter entre l’Afrique, l’Europe et les Amériques.",
    intro:
      "La diaspora africaine forme une communauté dynamique d’entrepreneurs, de professionnels, d’innovateurs, d’investisseurs et de leaders. Mind Mark International s’attache à renforcer les liens entre les communautés de la diaspora et les organisations grâce au networking, aux échanges, aux partenariats et à des programmes d’engagement sur mesure.",
    seoTitle: "Engagement de la diaspora mondiale & Partenariats",
    services: [
      { title: "Networking d’affaires & professionnel de la diaspora", description: "Plateformes de networking, forums professionnels, rencontres sectorielles et initiatives de création de relations." },
      { title: "Entrepreneuriat de la diaspora & Mises en relation d’affaires", description: "Exploration d’opportunités commerciales, mises en relation stratégiques, information économique et collaboration entrepreneuriale." },
      { title: "Engagement de la diaspora dans l’investissement", description: "Networking, partage d’informations, mobilisation des parties prenantes et mise en relation avec des professionnels dûment qualifiés ou agréés lorsque nécessaire ; il ne s’agit pas de conseil en investissement réglementé." },
      { title: "Échanges professionnels & culturels internationaux", description: "Compréhension interculturelle, collaboration professionnelle, mentorat et partage de connaissances." },
      { title: "Conférences & Forums mondiaux de la diaspora", description: "Sommets de l’entrepreneuriat, rencontres de networking professionnel, forums d’affaires et rassemblements internationaux." },
      { title: "Engagement institutionnel & des entreprises envers la diaspora", description: "Initiatives de proximité, partenariats communautaires, mobilisation des parties prenantes et programmes de networking ciblés." },
    ],
    extras: [
      { title: "Afrique", body: "Liens avec les marchés et les institutions africains." },
      { title: "Europe", body: "Réseaux professionnels et entrepreneuriaux." },
      { title: "Amérique du Nord", body: "États-Unis et Canada." },
      { title: "Les Amériques", body: "Liens élargis avec la diaspora et le monde des affaires." },
    ],
    whoWeServe:
      "Entrepreneurs et professionnels de la diaspora, associations, entreprises, institutions publiques, organisations de développement, réseaux professionnels, ONG et dirigeants d’entreprise.",
    cta: { primary: "Découvrir les partenariats diaspora", secondary: "Devenir partenaire" },
  },
  TECHNOLOGY: {
    title: "Technologie & Intelligence artificielle",
    shortTitle: "Technologie & IA",
    tagline: "Une technologie intelligente. Une entreprise plus performante. Des possibilités élargies.",
    summary:
      "Nous aidons les organisations à adopter l’innovation numérique grâce aux agents d’affaires propulsés par l’IA, à l’automatisation intelligente, aux solutions numériques et aux services technologiques gérés.",
    intro:
      "Mind Mark International aide les entreprises à adopter des solutions d’IA et numériques concrètes pour améliorer la productivité, fluidifier les processus, enrichir l’expérience client et soutenir la croissance.",
    seoTitle: "Agents d’affaires IA & Automatisation",
    services: [
      { title: "Agents d’affaires propulsés par l’IA", description: "Assistants numériques pour le secrétariat, les tâches administratives, les ventes, le marketing et la gestion de l’information." },
      { title: "IA pour les ventes & la gestion des prospects", description: "Outils pour capter les demandes, qualifier les prospects, coordonner les relances et soutenir les ventes." },
      { title: "Réceptionnistes IA & Assistants de rendez-vous", description: "Accueil virtuel et prise de rendez-vous, réservations, confirmations et rappels." },
      { title: "Assistants IA marketing & contenus", description: "Planification de contenus, recherche, préparation de campagnes et communications courantes." },
      { title: "Automatisation des processus métier", description: "Réduire les tâches répétitives, améliorer la coordination et connecter les applications." },
      { title: "Solutions d’IA sur mesure", description: "Flux de travail, assistants et intégrations d’IA adaptés à vos besoins." },
      { title: "Services d’IA gérés & par abonnement", description: "Configuration, maintenance, assistance et optimisation dans le cadre de formules récurrentes." },
    ],
    extras: [
      { title: "Applications métier", body: "Service client, ventes, marketing, administration et opérations." },
      { title: "Solutions multilingues", body: "Selon les capacités de la plateforme choisie, les outils d’IA peuvent être configurés en anglais, en français et dans d’autres langues." },
      { title: "Modèles de service flexibles", body: "Abonnements, déploiements sur mesure et assistance gérée." },
      { title: "Technologie responsable", body: "Protection appropriée des données, transparence, supervision humaine et déploiement responsable." },
    ],
    whoWeServe: "Entreprises et institutions qui adoptent l’IA pour le service client, les ventes, le marketing, l’administration et les opérations.",
    cta: { primary: "Demander une démo IA", secondary: "Découvrir nos solutions IA" },
  },
};

const regionFr: Record<string, { name: string; body: string }> = {
  "United States": { name: "États-Unis", body: "Notre base américaine soutient nos opérations, notre développement commercial, nos services technologiques et notre engagement international." },
  Africa: { name: "Afrique", body: "Un axe central de notre stratégie, en particulier le Cameroun et la collaboration entre les marchés africains." },
  Europe: { name: "Europe", body: "Développer des relations avec les entreprises européennes, les réseaux professionnels et les communautés de la diaspora africaine." },
  "The Americas": { name: "Les Amériques", body: "Renforcer les liens entre communautés de la diaspora, entrepreneurs, entreprises et institutions en Amérique du Nord et au-delà." },
};

export const frContent: Content = {
  site: {
    name: "Mind Mark International",
    tagline: "Solutions intégrées. Opportunités mondiales.",
    subTagline: "Accompagner les entreprises. Connecter les personnes. Relier les continents.",
    description:
      "Mind Mark International propose communication stratégique, événements d’entreprise, conseil aux entreprises, partenariats avec la diaspora et solutions d’IA pour relier l’Afrique, l’Europe et les Amériques.",
    footerBlurb:
      "Accompagner les entreprises, connecter les communautés et créer des opportunités grâce à la communication stratégique, aux événements d’entreprise, au conseil, à l’engagement de la diaspora mondiale et à des solutions technologiques innovantes.",
    location: "Des clients dans le monde entier",
    regions: ["Afrique", "Europe", "Les Amériques"],
  },
  nav: [
    { label: "Accueil", href: "/" },
    { label: "À propos", href: "/about" },
    { label: "Nos solutions", href: "/solutions", children: true },
    { label: "Connexions mondiales", href: "/global-connections" },
    { label: "Nos projets", href: "/our-projects" },
    { label: "Portail IA", href: "/ai-portal" },
    { label: "Contact", href: "/contact" },
  ],
  divisions: enDivisions.map((d) => {
    const x = divisionDetailsFr[d.key];
    return { ...d, ...divisionFr[d.key], ...x, extras: x.extras === null ? undefined : divisionFr[d.key].extras };
  }),
  whyUs: [
    { title: "Solutions d’affaires intégrées", body: "De multiples services professionnels réunis au sein d’une plateforme coordonnée.", icon: "layers" },
    { title: "Perspective internationale", body: "Des pratiques d’affaires internationales et une compréhension de marchés et de cultures variés.", icon: "globe" },
    { title: "Des liens qui comptent", body: "Des relations solides, des réseaux professionnels et des partenariats stratégiques.", icon: "handshake" },
    { title: "Une approche axée sur l’innovation", body: "Créativité, technologies émergentes et pratiques d’affaires modernes.", icon: "sparkles" },
    { title: "Des solutions sur mesure", body: "Des solutions alignées sur les objectifs, les ressources et l’environnement de chaque client.", icon: "target" },
    { title: "L’exigence de l’excellence", body: "Professionnalisme, intégrité, responsabilité et qualité.", icon: "award" },
  ],
  processSteps: [
    { title: "Découvrir", body: "Nous commençons par écouter : vos objectifs, votre marché, vos ressources et les résultats qui comptent le plus." },
    { title: "Élaborer la stratégie", body: "Nous mobilisons les bonnes expertises et concevons une stratégie sur mesure à travers nos divisions." },
    { title: "Exécuter", body: "Nous coordonnons la mise en œuvre avec les partenaires et les parties prenantes, en garantissant une exécution rigoureuse." },
    { title: "Livrer & Développer", body: "Nous évaluons les résultats, affinons ce qui fonctionne et bâtissons des relations durables pour une croissance pérenne." },
  ],
  coreValues: [
    { title: "Excellence", body: "Qualité et responsabilité." },
    { title: "Intégrité", body: "Transparence et responsabilité éthique." },
    { title: "Innovation", body: "Créativité et technologie." },
    { title: "Collaboration", body: "Des partenariats qui ont du sens." },
    { title: "Diversité & Inclusion", body: "Diversité des cultures et des points de vue." },
    { title: "Connectivité mondiale", body: "Des relations au-delà des frontières." },
  ],
  regions: enRegions.map((r) => ({ ...r, ...regionFr[r.name] })),
  facts: [
    { value: 5, suffix: "", label: "Divisions spécialisées" },
    { value: 3, suffix: "", label: "Continents au cœur de notre stratégie" },
    { value: 2, suffix: "", label: "Langues prioritaires : anglais & français" },
    { value: 1, suffix: "", label: "Partenaire coordonné pour chaque mission" },
  ],
  defaultFaqs: [
    {
      question: "Qu’est-ce que Mind Mark International ?",
      answer:
        "Mind Mark International est une société de solutions d’affaires internationales basée aux États-Unis, spécialisée dans la communication stratégique, les événements d’entreprise, le conseil aux entreprises, l’engagement de la diaspora mondiale et les solutions technologiques innovantes, avec un accent stratégique sur l’Afrique, l’Europe et les Amériques.",
      category: "Entreprise",
    },
    {
      question: "Quelles sont vos cinq divisions ?",
      answer:
        "Communication stratégique & Marketing ; Événements, Conférences & Expériences ; Conseil aux entreprises & Développement de marchés ; Engagement de la diaspora mondiale & Partenariats ; Technologie & Intelligence artificielle. Nos clients peuvent solliciter une seule division ou une équipe intégrée couvrant plusieurs d’entre elles.",
      category: "Divisions",
    },
    {
      question: "Comment accompagnez-vous les entreprises à l’international ?",
      answer:
        "Par un appui à l’entrée et à l’expansion sur les marchés, des mises en relation stratégiques et le développement de partenariats, la coordination transfrontalière et l’orientation sur les marchés. Lorsqu’un conseil réglementé est requis, nous vous mettons en relation avec des professionnels dûment qualifiés ou agréés.",
      category: "International",
    },
    {
      question: "Comment mon organisation peut-elle devenir partenaire de Mind Mark International ?",
      answer:
        "Nous accueillons volontiers les collaborations d’affaires, les partenariats institutionnels et les initiatives internationales. Sélectionnez l’option « Partenariat stratégique » sur notre page de contact : notre équipe reviendra vers vous pour étudier les synergies possibles.",
      category: "Partenariats",
    },
    {
      question: "Quelles solutions d’IA et technologiques proposez-vous ?",
      answer:
        "Des agents d’affaires propulsés par l’IA, des réceptionnistes et assistants de rendez-vous IA, des outils de gestion des ventes et des prospects, des assistants marketing et contenus, l’automatisation des processus, des solutions d’IA sur mesure et des services d’IA gérés par abonnement, déployés avec une protection appropriée des données et une supervision humaine.",
      category: "Technologie",
    },
    {
      question: "Comment demander une proposition ?",
      answer:
        "Remplissez le formulaire « Demander une proposition » en précisant vos objectifs, la ou les divisions concernées, ainsi que vos contraintes de calendrier ou de budget. Notre équipe étudie chaque demande et vous répond avec les prochaines étapes.",
      category: "Pour commencer",
    },
  ],
  inquiryTypes: [
    { value: "GENERAL", label: "Demande générale", body: "Informations sur Mind Mark International, nos services et les opportunités d’affaires." },
    { value: "PROPOSAL", label: "Demander une proposition", body: "Soumettez les besoins de votre projet pour une solution sur mesure." },
    { value: "PARTNERSHIP", label: "Partenariat stratégique", body: "Collaborations d’affaires, partenariats institutionnels et initiatives internationales." },
    { value: "DIASPORA", label: "Engagement de la diaspora", body: "Networking professionnel, programmes diaspora, entrepreneuriat et collaboration internationale." },
    { value: "AI_DEMO", label: "Demande de démo IA", body: "Agents IA, automatisation, services numériques et abonnements." },
  ],
  budgetOptions: ["Moins de 5 000 $", "5 000 $ – 15 000 $", "15 000 $ – 50 000 $", "Plus de 50 000 $", "Pas encore défini"],
};
