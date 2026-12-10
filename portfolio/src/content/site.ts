export type Locale = "en" | "fr";

export type Localized = Record<Locale, string>;

export const defaultLocale: Locale = "en";

export const todo = (note: string) => `TODO: ${note}`;

export type Claim<T> =
  | { readonly status: "confirmed"; readonly value: T }
  | { readonly status: "pending"; readonly value: null; readonly note: string };

export const confirmed = <T>(value: T): Claim<T> => ({ status: "confirmed", value });

export const pending = <T = never>(note: string): Claim<T> => ({
  status: "pending",
  value: null,
  note: todo(note),
});

export type NavItem = {
  readonly id: string;
  readonly href: string;
  readonly label: Localized;
};

export const navigation: NavItem[] = [
  { id: "work", href: "#work", label: { en: "Work", fr: "Projets" } },
  { id: "creatives", href: "#creatives", label: { en: "Creative", fr: "Créations" } },
  { id: "services", href: "#services", label: { en: "Services", fr: "Services" } },
  { id: "about", href: "#about", label: { en: "About", fr: "À propos" } },
  { id: "contact", href: "#contact", label: { en: "Contact", fr: "Contact" } },
];

export const profile = {
  name: "Zakaria Souhar",
  role: {
    en: "Strategic & Digital Marketer",
    fr: "Marketing stratégique et digital",
  },
  shortRole: {
    en: "Strategy · Content · Campaigns",
    fr: "Stratégie · Contenu · Campagnes",
  },
  intro: {
    en: "Marketing specialist with experience in strategic planning, content production and campaign execution for Moroccan and international brands.",
    fr: "Spécialiste marketing avec de l'expérience en planification stratégique, production de contenu et exécution de campagnes pour des marques marocaines et internationales.",
  },
  location: {
    en: "El Jadida, Morocco",
    fr: "El Jadida, Maroc",
  },
  email: "sh.kzakaria98@gmail.com",
  phone: "0613031413",
  phoneHref: "tel:+212613031413",
  address: "79 Rue 1 Hay Erryad, El Jadida",
  cvPath: "/zakaria-souhar.pdf",
  cvUpdated: pending<string>("Confirm the latest CV PDF before launch"),
  availability: {
    en: "Open to roles and mandates",
    fr: "Ouvert aux postes et mandats",
  },
} as const;

export const hero = {
  kicker: {
    en: "Zakaria Souhar · Strategic & Digital Marketer",
    fr: "Zakaria Souhar · Marketing stratégique et digital",
  },
  headline: {
    en: "Strategy with a pulse. Creative with a purpose.",
    fr: "Une stratégie vivante. Une création qui a du sens.",
  },
  intro: {
    en: "I plan, produce and execute digital campaigns for Moroccan and international brands — from positioning and content systems to paid social and creative direction.",
    fr: "Je planifie, produis et exécute des campagnes digitales pour des marques marocaines et internationales — du positionnement et des systèmes de contenu au paid social et à la direction créative.",
  },
  primaryCta: { en: "View selected work", fr: "Voir les projets" },
  secondaryCta: { en: "Start a conversation", fr: "Démarrer une conversation" },
  proof: [
    { en: "Strategic planning", fr: "Planification stratégique" },
    { en: "Content production", fr: "Production de contenu" },
    { en: "Campaign execution", fr: "Exécution de campagnes" },
  ],
} as const;

export const about = {
  label: { en: "About", fr: "À propos" },
  title: {
    en: "Strategy, content, execution.",
    fr: "Stratégie, contenu, exécution.",
  },
  paragraphs: [
    {
      en: "I am a marketing specialist with experience in strategic planning, content production and campaign execution for Moroccan and international brands. My work sits between the brief and the feed: finding the angle, shaping the message and making sure it looks right in the channel it lives in.",
      fr: "Je suis un spécialiste marketing avec de l'expérience en planification stratégique, production de contenu et exécution de campagnes pour des marques marocaines et internationales. Mon travail se situe entre le brief et le feed : trouver l'angle, construire le message et veiller à ce qu'il soit juste dans le canal où il vit.",
    },
    {
      en: "That means thinking in systems — positioning, content pillars, visual language and paid distribution — while staying close to the details that make a campaign feel considered rather than assembled.",
      fr: "Cela signifie penser en systèmes — positionnement, piliers de contenu, langage visuel et diffusion payante — tout en restant proche des détails qui font qu'une campagne semble réfléchie plutôt qu'assemblée.",
    },
  ],
  principles: [
    {
      title: { en: "Clarity before volume", fr: "La clarté avant le volume" },
      body: {
        en: "A clear proposition travels further than a busy content calendar.",
        fr: "Une proposition claire voyage plus loin qu'un calendrier de contenu chargé.",
      },
    },
    {
      title: { en: "Design is part of the message", fr: "Le design fait partie du message" },
      body: {
        en: "The visual system has to carry the same idea as the copy.",
        fr: "Le système visuel doit porter la même idée que le texte.",
      },
    },
    {
      title: { en: "Measure what matters", fr: "Mesurer ce qui compte" },
      body: {
        en: "Reporting should make the next decision easier, not just document the last one.",
        fr: "Le reporting doit rendre la prochaine décision plus simple, pas seulement documenter la précédente.",
      },
    },
  ],
} as const;

export type Service = {
  readonly id: string;
  readonly title: Localized;
  readonly description: Localized;
};

export const services: Service[] = [
  {
    id: "content-strategy",
    title: { en: "Content strategy", fr: "Stratégie de contenu" },
    description: {
      en: "Editorial direction, content pillars and messaging that give a brand a consistent voice across channels.",
      fr: "Direction éditoriale, piliers de contenu et messaging qui donnent à une marque une voix cohérente sur tous les canaux.",
    },
  },
  {
    id: "social-media",
    title: { en: "Social media management", fr: "Gestion des réseaux sociaux" },
    description: {
      en: "Day-to-day channel management, publishing and community-facing content built around a clear plan.",
      fr: "Gestion quotidienne des canaux, publication et contenu orienté communauté, construits autour d'un plan clair.",
    },
  },
  {
    id: "paid-campaigns",
    title: { en: "Paid campaign coordination", fr: "Coordination de campagnes payantes" },
    description: {
      en: "Campaign planning and coordination across paid social, aligned with objectives, audiences and creative.",
      fr: "Planification et coordination de campagnes sur le paid social, alignées sur les objectifs, les audiences et la création.",
    },
  },
  {
    id: "graphic-design",
    title: { en: "Graphic design for digital", fr: "Design graphique digital" },
    description: {
      en: "Social-first visuals and campaign assets designed for the feed, the story and the ad unit.",
      fr: "Visuels social-first et assets de campagne pensés pour le feed, la story et l'unité publicitaire.",
    },
  },
  {
    id: "performance",
    title: { en: "Performance analysis & reporting", fr: "Analyse de performance et reporting" },
    description: {
      en: "Readouts that connect creative decisions to the metrics that matter, with a clear next step.",
      fr: "Des bilans qui relient les décisions créatives aux métriques qui comptent, avec une prochaine étape claire.",
    },
  },
];

export type ProcessStep = {
  readonly number: string;
  readonly title: Localized;
  readonly description: Localized;
};

export const process: ProcessStep[] = [
  {
    number: "01",
    title: { en: "Diagnose", fr: "Diagnostiquer" },
    description: {
      en: "Understand the brand, the audience and the constraint before proposing a direction.",
      fr: "Comprendre la marque, l'audience et la contrainte avant de proposer une direction.",
    },
  },
  {
    number: "02",
    title: { en: "Position", fr: "Positionner" },
    description: {
      en: "Turn the brief into a clear proposition, message hierarchy and visual territory.",
      fr: "Transformer le brief en proposition claire, hiérarchie de messages et territoire visuel.",
    },
  },
  {
    number: "03",
    title: { en: "Build", fr: "Construire" },
    description: {
      en: "Produce the content and campaign assets, then prepare them for the channels they will live in.",
      fr: "Produire les contenus et assets de campagne, puis les préparer pour les canaux où ils vont vivre.",
    },
  },
  {
    number: "04",
    title: { en: "Measure", fr: "Mesurer" },
    description: {
      en: "Read the response, document what worked and make the next iteration sharper.",
      fr: "Lire la réponse, documenter ce qui a fonctionné et rendre l'itération suivante plus précise.",
    },
  },
];

export type ExperienceItem = {
  readonly role: Localized;
  readonly company: string;
  readonly period: string;
  readonly details: Localized;
};

export const experience: ExperienceItem[] = [
  {
    role: { en: "Digital Marketing Intern", fr: "Stagiaire en marketing digital" },
    company: "Omniscient Agency",
    period: "2024",
    details: {
      en: "Content creation for SANLAM, NOODY and DALIA. Managed influencer relations for NIVEA.",
      fr: "Création de contenu pour SANLAM, NOODY et DALIA. Gestion des relations influenceurs pour NIVEA.",
    },
  },
  {
    role: { en: "Founder", fr: "Fondateur" },
    company: "SOUHAR.AGENCY",
    period: "2022",
    details: {
      en: "Specialized in social media management, Facebook Ads campaigns and content marketing.",
      fr: "Spécialisé en gestion des réseaux sociaux, campagnes Facebook Ads et content marketing.",
    },
  },
  {
    role: { en: "Financial Intern", fr: "Stagiaire financier" },
    company: "FATHI MESSAGERIE",
    period: "2021",
    details: {
      en: "Handled financial data and reporting.",
      fr: "Traitement des données financières et du reporting.",
    },
  },
];

export type EducationItem = {
  readonly degree: Localized;
  readonly school: string;
  readonly period: string;
};

export const education: EducationItem[] = [
  {
    degree: {
      en: "Master's in Strategic and Digital Marketing",
      fr: "Master en Marketing Stratégique et Digital",
    },
    school: "Université Internationale de Rabat",
    period: "2022–2024",
  },
  {
    degree: {
      en: "Bachelor's in Business Management",
      fr: "Licence Fondamentale en Gestion des Entreprises",
    },
    school: "FSJES El Jadida",
    period: "2018–2020",
  },
  {
    degree: {
      en: "Preparatory classes (PCSI)",
      fr: "Classes Préparatoires (PCSI)",
    },
    school: "Errazi El Jadida",
    period: "2016–2017",
  },
];

export type LanguageItem = {
  readonly name: Localized;
  readonly level: Localized;
};

export const languages: LanguageItem[] = [
  { name: { en: "Arabic", fr: "Arabe" }, level: { en: "Native", fr: "Langue maternelle" } },
  { name: { en: "French", fr: "Français" }, level: { en: "Fluent", fr: "Courant" } },
  { name: { en: "English", fr: "Anglais" }, level: { en: "Fluent", fr: "Courant" } },
];

export const capabilities: Localized[] = [
  { en: "Content strategy", fr: "Stratégie de contenu" },
  { en: "Social media management", fr: "Gestion des réseaux sociaux" },
  { en: "Paid campaign coordination", fr: "Coordination de campagnes payantes" },
  { en: "Graphic design for digital channels", fr: "Design graphique digital" },
  { en: "Performance analysis and reporting", fr: "Analyse de performance et reporting" },
];

export const software: string[] = ["WordPress", "OpenERP / SPSS", "Microsoft Office Suite"];

export type Campaign = {
  readonly id: string;
  readonly client: string;
  readonly sector: Localized;
  readonly description: Localized;
  readonly images: ReadonlyArray<{
    readonly src: string;
    readonly width: number;
    readonly height: number;
    readonly alt: Localized;
  }>;
};

export const campaigns: Campaign[] = [
  {
    id: "morholidays",
    client: "MorHolidays",
    sector: { en: "Travel & Tourism", fr: "Voyage et tourisme" },
    description: {
      en: "Managed the digital presence for high-end travel packages, with a focus on premium transfers, curated excursions and elevated visual storytelling.",
      fr: "Gestion de la présence digitale pour des voyages haut de gamme, avec un focus sur les transferts premium, les excursions sélectionnées et un storytelling visuel soigné.",
    },
    images: [
      {
        src: "/assets/travel-promo.jpg",
        width: 2160,
        height: 2160,
        alt: {
          en: "MorHolidays travel promotion visual",
          fr: "Visuel de promotion voyage MorHolidays",
        },
      },
    ],
  },
  {
    id: "sanlam",
    client: "SANLAM Maroc",
    sector: { en: "Insurance", fr: "Assurance" },
    description: {
      en: "Insurance and health app communication visuals.",
      fr: "Visuels de communication pour l'application assurance et santé.",
    },
    images: [
      {
        src: "/assets/sanlam-1.jpg",
        width: 725,
        height: 823,
        alt: {
          en: "SANLAM Maroc campaign visual",
          fr: "Visuel de campagne SANLAM Maroc",
        },
      },
      {
        src: "/assets/sanlam-app.jpg",
        width: 597,
        height: 823,
        alt: {
          en: "SANLAM Maroc health app promotion visual",
          fr: "Visuel de promotion de l'application santé SANLAM Maroc",
        },
      },
      {
        src: "/assets/sanlam-auto.jpg",
        width: 729,
        height: 823,
        alt: {
          en: "SANLAM Maroc auto insurance visual",
          fr: "Visuel d'assurance auto SANLAM Maroc",
        },
      },
    ],
  },
  {
    id: "noody",
    client: "NOODY Maroc",
    sector: { en: "FMCG / Spicy Ramen", fr: "FMCG / Ramen épicé" },
    description: {
      en: "Social campaign visuals for product flavours and spicy challenge concepts.",
      fr: "Visuels de campagne sociale pour les saveurs produit et les concepts de défi épicé.",
    },
    images: [
      {
        src: "/assets/noody-spicy.jpg",
        width: 727,
        height: 823,
        alt: {
          en: "NOODY spicy ramen challenge visual",
          fr: "Visuel du défi ramen épicé NOODY",
        },
      },
      {
        src: "/assets/noody-flavors.jpg",
        width: 583,
        height: 823,
        alt: {
          en: "NOODY ramen flavours visual",
          fr: "Visuel des saveurs de ramen NOODY",
        },
      },
    ],
  },
  {
    id: "furniture",
    client: "Furniture",
    sector: { en: "E-commerce", fr: "E-commerce" },
    description: {
      en: "Modern furniture promotional creative.",
      fr: "Création promotionnelle pour du mobilier moderne.",
    },
    images: [
      {
        src: "/assets/modern-furniture.jpg",
        width: 1080,
        height: 1080,
        alt: {
          en: "Modern furniture promotional visual",
          fr: "Visuel promotionnel de mobilier moderne",
        },
      },
    ],
  },
];

export type Website = {
  readonly name: string;
  readonly url: string;
  readonly note: Claim<Localized>;
};

const websiteNote = pending<Localized>(
  "Confirm whether this website may be publicly claimed and what Zakaria's role was",
);

export const websites: Website[] = [
  "ecristonhymne.com",
  "nextshift.ai",
  "italset.ma",
  "chezmassimo.com",
  "soleyoutdoor.com",
  "excel-clean.ma",
  "archibs.ma",
  "nomad.surf",
  "mabelka.com",
  "dcarbonize.com",
].map((name) => ({
  name,
  url: `https://${name}`,
  note: websiteNote,
}));

export type CreativeCategory = "europe" | "south-america" | "middle-east";

export const creativeCategories: ReadonlyArray<{
  readonly id: CreativeCategory | "all";
  readonly label: Localized;
}> = [
  { id: "all", label: { en: "All", fr: "Toutes" } },
  { id: "europe", label: { en: "Europe", fr: "Europe" } },
  { id: "south-america", label: { en: "South America", fr: "Amérique du Sud" } },
  { id: "middle-east", label: { en: "Middle East", fr: "Moyen-Orient" } },
];

export type Creative = {
  readonly slug: string;
  readonly client: string;
  readonly title: Localized;
  readonly category: CreativeCategory;
  readonly platform: Claim<Localized>;
  readonly year: Claim<string>;
  readonly role: Claim<Localized>;
  readonly alt: Localized;
};

const creativePlatform = pending<Localized>("Confirm the platform(s) for this creative");
const creativeYear = pending<string>("Confirm the year this creative was produced");
const creativeRole = pending<Localized>("Confirm your role on this creative");

export const creatives: Creative[] = [
  {
    slug: "morholidays-espagne-barcelone-4-jours",
    client: "MorHolidays",
    title: { en: "Barcelona — 4 days", fr: "Barcelone — 4 jours" },
    category: "europe",
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "MorHolidays social media ad for a 4-day Barcelona trip, showing Barcelona beach, the W hotel and a palm tree, with dates, price and included services.",
      fr: "Publicité sociale MorHolidays pour un séjour de 4 jours à Barcelone, montrant la plage, l'hôtel W et un palmier, avec les dates, le prix et les services inclus.",
    },
  },
  {
    slug: "morholidays-espagne-malaga-4-jours",
    client: "MorHolidays",
    title: { en: "Málaga — 4 days", fr: "Málaga — 4 jours" },
    category: "europe",
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "MorHolidays social media ad for a 4-day Málaga trip, showing an aerial view of Málaga port and the city, with dates, price and included services.",
      fr: "Publicité sociale MorHolidays pour un séjour de 4 jours à Málaga, montrant une vue aérienne du port et de la ville, avec les dates, le prix et les services inclus.",
    },
  },
  {
    slug: "morholidays-bresil-rio-sao-paulo-12-jours",
    client: "MorHolidays",
    title: {
      en: "Rio de Janeiro & São Paulo — 12 days",
      fr: "Rio de Janeiro et São Paulo — 12 jours",
    },
    category: "south-america",
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "MorHolidays social media ad for a 12-day Brazil trip, showing a carnival dancer in a green and gold feathered costume, with price and included services.",
      fr: "Publicité sociale MorHolidays pour un séjour de 12 jours au Brésil, montrant une danseuse de carnaval en costume à plumes vert et or, avec le prix et les services inclus.",
    },
  },
  {
    slug: "morholidays-bresil-carnaval-11-jours",
    client: "MorHolidays",
    title: { en: "Brazil Carnival — 11 days", fr: "Carnaval du Brésil — 11 jours" },
    category: "south-america",
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "MorHolidays social media ad for an 11-day Brazil trip, showing a carnival dancer in a blue and purple feathered costume against a dark background.",
      fr: "Publicité sociale MorHolidays pour un séjour de 11 jours au Brésil, montrant une danseuse de carnaval en costume à plumes bleu et violet sur fond sombre.",
    },
  },
  {
    slug: "morholidays-bresil-sao-paulo-11-jours",
    client: "MorHolidays",
    title: { en: "São Paulo — 11 days", fr: "São Paulo — 11 jours" },
    category: "south-america",
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "MorHolidays social media ad for an 11-day Brazil trip, showing a São Paulo street mural with a winged figure beneath the city skyline.",
      fr: "Publicité sociale MorHolidays pour un séjour de 11 jours au Brésil, montrant une fresque de rue à São Paulo avec une figure ailée sous les gratte-ciel.",
    },
  },
  {
    slug: "morholidays-bresil-carnaval-nuit-11-jours",
    client: "MorHolidays",
    title: { en: "Carnival by night — 11 days", fr: "Carnaval de nuit — 11 jours" },
    category: "south-america",
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "MorHolidays social media ad for an 11-day Brazil trip, showing a brightly lit carnival parade float and crowd at night.",
      fr: "Publicité sociale MorHolidays pour un séjour de 11 jours au Brésil, montrant un char de carnaval illuminé et la foule de nuit.",
    },
  },
  {
    slug: "morholidays-dubai-8-jours",
    client: "MorHolidays",
    title: { en: "Dubai — 8 days", fr: "Dubaï — 8 jours" },
    category: "middle-east",
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "MorHolidays social media ad for an 8-day Dubai trip, showing the Dubai skyline at night with Burj Khalifa, Burj Al Arab and a desert illustration. A Canva watermark is visible in the centre.",
      fr: "Publicité sociale MorHolidays pour un séjour de 8 jours à Dubaï, montrant la skyline nocturne avec Burj Khalifa, Burj Al Arab et une illustration de désert. Un filigrane Canva est visible au centre.",
    },
  },
];

export const bestCreativeSlug = "morholidays-bresil-rio-sao-paulo-12-jours";

export type ResultItem = {
  readonly label: Localized;
  readonly value: Claim<string>;
};

export type CaseStudy = {
  readonly slug: string;
  readonly client: string;
  readonly industry: Localized;
  readonly location: Localized;
  readonly liveUrl: Claim<string>;
  readonly cover: string;
  readonly coverCreativeSlug?: string;
  readonly coverAlt: Localized;
  readonly summary: Claim<Localized>;
  readonly challenge: Claim<Localized>;
  readonly strategy: Claim<Localized>;
  readonly execution: Claim<Localized>;
  readonly role: Claim<Localized>;
  readonly period: Claim<string>;
  readonly results: ResultItem[];
  readonly status: "published" | "draft";
};

const resultLabels = [
  { en: "Reach", fr: "Portée" },
  { en: "Leads", fr: "Leads" },
  { en: "CTR", fr: "CTR" },
  { en: "ROAS", fr: "ROAS" },
  { en: "Follower growth", fr: "Croissance des abonnés" },
  { en: "Sales", fr: "Ventes" },
];

const pendingResults: ResultItem[] = resultLabels.map((label) => ({
  label,
  value: pending<string>("Confirm the verified result and its measurement period"),
}));

export const caseStudies: CaseStudy[] = [
  {
    slug: "morholidays",
    client: "MorHolidays",
    industry: { en: "Travel & Tourism", fr: "Voyage et tourisme" },
    location: { en: "Morocco", fr: "Maroc" },
    liveUrl: pending<string>(
      "Confirm the live MorHolidays URL; the .com domain did not resolve during the audit",
    ),
    cover: "/work/creatives/morholidays-bresil-rio-sao-paulo-12-jours-800.avif",
    coverCreativeSlug: "morholidays-bresil-rio-sao-paulo-12-jours",
    coverAlt: {
      en: "MorHolidays Brazil campaign creative with a carnival dancer",
      fr: "Création de campagne MorHolidays Brésil avec une danseuse de carnaval",
    },
    summary: confirmed({
      en: "Managed the digital presence for high-end travel packages, with a focus on premium transfers, curated excursions and elevated visual storytelling.",
      fr: "Gestion de la présence digitale pour des voyages haut de gamme, avec un focus sur les transferts premium, les excursions sélectionnées et un storytelling visuel soigné.",
    }),
    challenge: confirmed({
      en: "Make each package immediately legible — destination, dates, price and inclusions — while keeping the MorHolidays feed visually rich and consistent.",
      fr: "Rendre chaque offre immédiatement lisible — destination, dates, prix et inclusions — tout en gardant le feed MorHolidays riche et cohérent visuellement.",
    }),
    strategy: confirmed({
      en: "Lead with destination photography and a consistent template: script destination headline, airline partner, package facts and a clear price.",
      fr: "Mener avec la photo de destination et un gabarit cohérent : titre manuscrit, compagnie partenaire, informations du voyage et prix clair.",
    }),
    execution: confirmed({
      en: "Produced square social creatives for Spain, Brazil and Dubai packages, each combining destination imagery with dates, duration, price and included services.",
      fr: "Production de créations sociales carrées pour les offres Espagne, Brésil et Dubaï, combinant images de destination, dates, durée, prix et services inclus.",
    }),
    role: pending<Localized>(
      "Confirm Zakaria's role for MorHolidays: content, social media, ads, design or another scope",
    ),
    period: pending<string>("Confirm the campaign period"),
    results: pendingResults,
    status: "published",
  },
  {
    slug: "italset",
    client: "Italset",
    industry: { en: "Custom kitchens & dressings", fr: "Cuisines et dressings sur mesure" },
    location: { en: "Morocco", fr: "Maroc" },
    liveUrl: confirmed("https://italset.ma/"),
    cover: "/work/case-studies/italset-cover.avif",
    coverAlt: {
      en: "Italset website homepage",
      fr: "Page d'accueil du site Italset",
    },
    summary: confirmed({
      en: "Website for Italset, a Moroccan manufacturer of custom kitchens and dressings.",
      fr: "Site web pour Italset, fabricant marocain de cuisines et dressings sur mesure.",
    }),
    challenge: pending<Localized>(
      "Audit the live site and confirm the brief before publishing this case study",
    ),
    strategy: pending<Localized>("Confirm the strategy used for this project"),
    execution: pending<Localized>("Confirm the work delivered for this project"),
    role: pending<Localized>("Confirm Zakaria's role on the Italset project"),
    period: pending<string>("Confirm the project period"),
    results: pendingResults,
    status: "draft",
  },
  {
    slug: "chez-massimo",
    client: "Chez Massimo",
    industry: { en: "Italian restaurant", fr: "Restaurant italien" },
    location: { en: "Morocco", fr: "Maroc" },
    liveUrl: confirmed("https://chezmassimo.com/"),
    cover: "/work/case-studies/chez-massimo-cover.avif",
    coverAlt: {
      en: "Chez Massimo website homepage",
      fr: "Page d'accueil du site Chez Massimo",
    },
    summary: confirmed({
      en: "Website for Chez Massimo, an Italian restaurant.",
      fr: "Site web pour Chez Massimo, un restaurant italien.",
    }),
    challenge: pending<Localized>(
      "Audit the live site and confirm the brief before publishing this case study",
    ),
    strategy: pending<Localized>("Confirm the strategy used for this project"),
    execution: pending<Localized>("Confirm the work delivered for this project"),
    role: pending<Localized>("Confirm Zakaria's role on the Chez Massimo project"),
    period: pending<string>("Confirm the project period"),
    results: pendingResults,
    status: "draft",
  },
  {
    slug: "kh-global-tax-advisory",
    client: "KH Global Tax Advisory",
    industry: { en: "Tax advisory", fr: "Conseil fiscal" },
    location: { en: "Casablanca, Morocco", fr: "Casablanca, Maroc" },
    liveUrl: confirmed("https://khglobaltaxadvisory.ma/"),
    cover: "/work/case-studies/kh-global-tax-advisory-cover.avif",
    coverAlt: {
      en: "KH Global Tax Advisory website homepage",
      fr: "Page d'accueil du site KH Global Tax Advisory",
    },
    summary: confirmed({
      en: "Website for KH Global Tax Advisory, a Casablanca-based tax advisory firm.",
      fr: "Site web pour KH Global Tax Advisory, cabinet de conseil fiscal basé à Casablanca.",
    }),
    challenge: pending<Localized>(
      "Audit the live site and confirm the brief before publishing this case study",
    ),
    strategy: pending<Localized>("Confirm the strategy used for this project"),
    execution: pending<Localized>("Confirm the work delivered for this project"),
    role: pending<Localized>("Confirm Zakaria's role on the KH Global Tax Advisory project"),
    period: pending<string>("Confirm the project period"),
    results: pendingResults,
    status: "draft",
  },
];

export type Testimonial = {
  readonly quote: Localized;
  readonly name: string;
  readonly role: Localized;
  readonly company: string;
};

export const testimonials: Testimonial[] = [];

export type Metric = {
  readonly label: Localized;
  readonly value: string;
  readonly context: Localized;
};

export const metrics: Metric[] = [];

export const contact = {
  label: { en: "Contact", fr: "Contact" },
  title: { en: "Let's work together.", fr: "Travaillons ensemble." },
  intro: {
    en: "For new mandates, collaborations or project discussions, use the form or the details below.",
    fr: "Pour de nouveaux mandats, collaborations ou discussions de projet, utilisez le formulaire ou les coordonnées ci-dessous.",
  },
  form: {
    name: { en: "Name", fr: "Nom" },
    email: { en: "Email", fr: "Email" },
    message: { en: "Message", fr: "Message" },
    submit: { en: "Send message", fr: "Envoyer le message" },
    sending: { en: "Sending…", fr: "Envoi…" },
    success: { en: "Message sent. Thank you.", fr: "Message envoyé. Merci." },
    error: {
      en: "The message could not be sent. Please try again or email directly.",
      fr: "Le message n'a pas pu être envoyé. Réessayez ou écrivez directement par email.",
    },
    required: { en: "This field is required.", fr: "Ce champ est obligatoire." },
    invalidEmail: { en: "Enter a valid email address.", fr: "Saisissez une adresse email valide." },
  },
  details: [
    { label: { en: "Email", fr: "Email" }, value: profile.email, href: `mailto:${profile.email}` },
    { label: { en: "Phone", fr: "Téléphone" }, value: profile.phone, href: profile.phoneHref },
    {
      label: { en: "Location", fr: "Localisation" },
      value: profile.address,
      href: undefined,
    },
  ] as ReadonlyArray<{ label: Localized; value: string; href?: string }>,
} as const;

export const social = {
  linkedin: pending<string>("Add the confirmed LinkedIn profile URL"),
  whatsapp: pending<string>("Add the confirmed WhatsApp number and link"),
} as const;

export const analytics = {
  ga4Id: pending<string>("Add the GA4 measurement ID (G-XXXXXXX)"),
  vercelAnalytics: true,
} as const;

export const seo = {
  siteUrl: "https://portfolio-zakaria-sh-3z1z.vercel.app",
  title: {
    en: "Zakaria Souhar — Strategic & Digital Marketer",
    fr: "Zakaria Souhar — Marketing stratégique et digital",
  },
  description: profile.intro,
  ogImage: "/og-image.png",
} as const;

export function localePath(locale: Locale, path = "/"): string {
  if (locale === "en") return path;
  return path === "/" ? "/fr" : `/fr${path}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === "en" ? "fr" : "en";
}

export function localized(value: Localized, locale: Locale): string {
  return value[locale];
}

export function claimValue<T>(claim: Claim<T>): T | null {
  return claim.status === "confirmed" ? claim.value : null;
}

export function publishedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((study) => study.status === "published");
}
