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
  phone: "+212 613 031 413",
  phoneHref: "tel:+212613031413",
  address: "El Jadida, Morocco",
  cvPath: "/Zakaria-Souhar-CV.pdf",
  cvUpdated: confirmed("2026"),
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
    en: "Campaigns, content and creative direction for ambitious brands.",
    fr: "Campagnes, contenu et direction créative pour des marques ambitieuses.",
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
    en: "Short version.",
    fr: "Version courte.",
  },
  paragraphs: [
    {
      en: "I plan, produce and execute digital campaigns for Moroccan and international brands.",
      fr: "Je planifie, produis et exécute des campagnes digitales pour des marques marocaines et internationales.",
    },
    {
      en: "Strategy first — then content, campaigns and the details that make them land.",
      fr: "La stratégie d'abord — puis le contenu, les campagnes et les détails qui font la différence.",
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
      en: "Editorial direction and messaging.",
      fr: "Direction éditoriale et messaging.",
    },
  },
  {
    id: "social-media",
    title: { en: "Social media management", fr: "Gestion des réseaux sociaux" },
    description: {
      en: "Planning, publishing, community.",
      fr: "Planning, publication, communauté.",
    },
  },
  {
    id: "paid-campaigns",
    title: { en: "Paid campaign coordination", fr: "Coordination de campagnes payantes" },
    description: {
      en: "Briefs, budgets, creative, reporting.",
      fr: "Briefs, budgets, création, reporting.",
    },
  },
  {
    id: "graphic-design",
    title: { en: "Graphic design for digital", fr: "Design graphique digital" },
    description: {
      en: "Feed-first campaign visuals.",
      fr: "Visuels de campagne pensés pour le feed.",
    },
  },
  {
    id: "performance",
    title: { en: "Performance analysis & reporting", fr: "Analyse de performance et reporting" },
    description: {
      en: "Clear readouts and next steps.",
      fr: "Bilans clairs et prochaines étapes.",
    },
  },
];

export type ProcessStep = {
  readonly number: string;
  readonly title: Localized;
};

export const process: ProcessStep[] = [
  { number: "01", title: { en: "Diagnose", fr: "Diagnostiquer" } },
  { number: "02", title: { en: "Position", fr: "Positionner" } },
  { number: "03", title: { en: "Build", fr: "Construire" } },
  { number: "04", title: { en: "Measure", fr: "Mesurer" } },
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
];

export type CreativeClient = "morholidays" | "sanlam" | "noody" | "other";

export const creativeClients: ReadonlyArray<{
  readonly id: CreativeClient | "all";
  readonly label: Localized;
}> = [
  { id: "all", label: { en: "All", fr: "Toutes" } },
  { id: "morholidays", label: { en: "MorHolidays", fr: "MorHolidays" } },
  { id: "sanlam", label: { en: "SANLAM", fr: "SANLAM" } },
  { id: "noody", label: { en: "NOODY", fr: "NOODY" } },
  { id: "other", label: { en: "Other", fr: "Autres" } },
];

export type Creative = {
  readonly slug: string;
  readonly client: string;
  readonly clientKey: CreativeClient;
  readonly title: Localized;
  readonly platform: Claim<Localized>;
  readonly year: Claim<string>;
  readonly role: Claim<Localized>;
  readonly alt: Localized;
  readonly hidden?: boolean;
};

const creativePlatform = pending<Localized>("Confirm the platform(s) for this creative");
const creativeYear = pending<string>("Confirm the year this creative was produced");
const creativeRole = pending<Localized>("Confirm your role on this creative");

export const creatives: Creative[] = [
  {
    slug: "morholidays-bresil-rio-sao-paulo-12-jours",
    client: "MorHolidays",
    clientKey: "morholidays",
    title: {
      en: "Rio de Janeiro & São Paulo — 12 days",
      fr: "Rio de Janeiro et São Paulo — 12 jours",
    },
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "MorHolidays social media ad for a 12-day Brazil trip, showing a carnival dancer in a green and gold feathered costume, with price and included services.",
      fr: "Publicité sociale MorHolidays pour un séjour de 12 jours au Brésil, montrant une danseuse de carnaval en costume à plumes vert et or, avec le prix et les services inclus.",
    },
  },
  {
    slug: "morholidays-espagne-barcelone-4-jours",
    client: "MorHolidays",
    clientKey: "morholidays",
    title: { en: "Barcelona — 4 days", fr: "Barcelone — 4 jours" },
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "MorHolidays social media ad for a 4-day Barcelona trip, showing Barcelona beach, the W hotel and a palm tree, with dates, price and included services.",
      fr: "Publicité sociale MorHolidays pour un séjour de 4 jours à Barcelone, montrant la plage, l'hôtel W et un palmier, avec les dates, le prix et les services inclus.",
    },
  },
  {
    slug: "morholidays-bresil-carnaval-11-jours",
    client: "MorHolidays",
    clientKey: "morholidays",
    title: { en: "Brazil Carnival — 11 days", fr: "Carnaval du Brésil — 11 jours" },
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
    clientKey: "morholidays",
    title: { en: "São Paulo — 11 days", fr: "São Paulo — 11 jours" },
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "MorHolidays social media ad for an 11-day Brazil trip, showing a São Paulo street mural with a winged figure beneath the city skyline.",
      fr: "Publicité sociale MorHolidays pour un séjour de 11 jours au Brésil, montrant une fresque de rue à São Paulo avec une figure ailée sous les gratte-ciel.",
    },
  },
  {
    slug: "morholidays-espagne-malaga-4-jours",
    client: "MorHolidays",
    clientKey: "morholidays",
    title: { en: "Málaga — 4 days", fr: "Málaga — 4 jours" },
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "MorHolidays social media ad for a 4-day Málaga trip, showing an aerial view of Málaga port and the city, with dates, price and included services.",
      fr: "Publicité sociale MorHolidays pour un séjour de 4 jours à Málaga, montrant une vue aérienne du port et de la ville, avec les dates, le prix et les services inclus.",
    },
  },
  {
    slug: "sanlam-maroc-famille",
    client: "SANLAM Maroc",
    clientKey: "sanlam",
    title: { en: "Family insurance", fr: "Assurance famille" },
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "SANLAM Maroc social campaign visual for family insurance, showing a family seated together in front of a house illustration.",
      fr: "Visuel de campagne sociale SANLAM Maroc pour l'assurance famille, montrant une famille assise devant une illustration de maison.",
    },
  },
  {
    slug: "noody-spicy-ramen",
    client: "NOODY Maroc",
    clientKey: "noody",
    title: { en: "Spicy ramen challenge", fr: "Défi ramen épicé" },
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "NOODY Maroc social visual for a spicy ramen challenge, showing a hand holding a ramen cup amid red chili flames.",
      fr: "Visuel social NOODY Maroc pour un défi ramen épicé, montrant une main tenant un pot de ramen au milieu de flammes de piment rouge.",
    },
  },
  {
    slug: "mobilier-moderne",
    client: "Furniture",
    clientKey: "other",
    title: { en: "Modern furniture promo", fr: "Promo mobilier moderne" },
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "Promotional visual for a modern yellow armchair with a 50% discount.",
      fr: "Visuel promotionnel pour un fauteuil jaune moderne avec une remise de 50 %.",
    },
  },
  {
    slug: "sanlam-app-sante",
    client: "SANLAM Maroc",
    clientKey: "sanlam",
    title: { en: "Health app", fr: "Application santé" },
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "SANLAM Maroc social visual promoting the SANLAM health app, showing a man presenting a phone interface.",
      fr: "Visuel social SANLAM Maroc pour l'application santé SANLAM, montrant un homme présentant une interface mobile.",
    },
  },
  {
    slug: "sanlam-assurance-auto",
    client: "SANLAM Maroc",
    clientKey: "sanlam",
    title: { en: "Auto insurance", fr: "Assurance auto" },
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "SANLAM Maroc social visual for auto insurance, showing a smiling driver at the wheel.",
      fr: "Visuel social SANLAM Maroc pour l'assurance auto, montrant un conducteur souriant au volant.",
    },
  },
  {
    slug: "noody-saveurs",
    client: "NOODY Maroc",
    clientKey: "noody",
    title: { en: "Which flavour?", fr: "Quelle saveur ?" },
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "NOODY Maroc social visual showing three ramen cup flavours with a which-flavour question.",
      fr: "Visuel social NOODY Maroc montrant trois saveurs de ramen avec une question sur la saveur préférée.",
    },
  },
  {
    slug: "morholidays-bresil-carnaval-nuit-11-jours",
    client: "MorHolidays",
    clientKey: "morholidays",
    title: { en: "Carnival by night — 11 days", fr: "Carnaval de nuit — 11 jours" },
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "MorHolidays social media ad for an 11-day Brazil trip, showing a brightly lit carnival parade float and crowd at night.",
      fr: "Publicité sociale MorHolidays pour un séjour de 11 jours au Brésil, montrant un char de carnaval illuminé et la foule de nuit.",
    },
  },
  {
    slug: "morholidays-dubai-bangkok-phuket-13-jours",
    client: "MorHolidays",
    clientKey: "morholidays",
    title: { en: "Dubai, Bangkok & Phuket — 13 days", fr: "Dubaï, Bangkok et Phuket — 13 jours" },
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    alt: {
      en: "MorHolidays social media ad for a 13-day Dubai, Bangkok and Phuket trip, showing a beach, a boat and the Burj Al Arab, with price and included services.",
      fr: "Publicité sociale MorHolidays pour un séjour de 13 jours à Dubaï, Bangkok et Phuket, montrant une plage, un bateau et le Burj Al Arab, avec le prix et les services inclus.",
    },
  },
  {
    slug: "morholidays-dubai-8-jours",
    client: "MorHolidays",
    clientKey: "morholidays",
    title: { en: "Dubai — 8 days", fr: "Dubaï — 8 jours" },
    platform: creativePlatform,
    year: creativeYear,
    role: creativeRole,
    hidden: true,
    alt: {
      en: "MorHolidays social media ad for an 8-day Dubai trip, showing the Dubai skyline at night with Burj Khalifa, Burj Al Arab and a desert illustration.",
      fr: "Publicité sociale MorHolidays pour un séjour de 8 jours à Dubaï, montrant la skyline nocturne avec Burj Khalifa, Burj Al Arab et une illustration de désert.",
    },
  },
];

export const bestCreativeSlug = "morholidays-bresil-rio-sao-paulo-12-jours";

export type SiteScreens = {
  readonly desktop: string;
  readonly mobile: string;
  readonly full: string;
};

export type CaseStudy = {
  readonly slug: string;
  readonly client: string;
  readonly industry: Localized;
  readonly location: Localized;
  readonly liveUrl: Claim<string>;
  readonly cover: string;
  readonly coverCreativeSlug?: string;
  readonly coverScreen?: string;
  readonly screens?: SiteScreens;
  readonly coverAlt: Localized;
  readonly summary: Claim<Localized>;
  readonly bullets: ReadonlyArray<Claim<Localized>>;
  readonly status: "published" | "draft";
};

const projectBullet = (project: string, index: number) =>
  pending<Localized>(`Confirm what Zakaria did on ${project} (bullet ${index} of 3)`);

const confirmedSummary = (en: string, fr: string) => confirmed<Localized>({ en, fr });

export const caseStudies: CaseStudy[] = [
  {
    slug: "italset",
    client: "Italset",
    industry: { en: "Custom kitchens & dressings", fr: "Cuisines et dressings sur mesure" },
    location: { en: "Morocco", fr: "Maroc" },
    liveUrl: confirmed("https://italset.ma/"),
    cover: "/work/sites/italset-desktop.webp",
    coverScreen: "italset-desktop",
    screens: {
      desktop: "italset-desktop",
      mobile: "italset-mobile",
      full: "italset-full",
    },
    coverAlt: {
      en: "Italset website homepage",
      fr: "Page d'accueil du site Italset",
    },
    summary: confirmedSummary(
      "Website for a Moroccan custom-kitchen manufacturer.",
      "Site web pour un fabricant marocain de cuisines sur mesure.",
    ),
    bullets: [projectBullet("Italset", 1), projectBullet("Italset", 2), projectBullet("Italset", 3)],
    status: "published",
  },
  {
    slug: "chez-massimo",
    client: "Chez Massimo",
    industry: { en: "Italian restaurant", fr: "Restaurant italien" },
    location: { en: "Morocco", fr: "Maroc" },
    liveUrl: confirmed("https://chezmassimo.com/"),
    cover: "/work/sites/chez-massimo-desktop.webp",
    coverScreen: "chez-massimo-desktop",
    screens: {
      desktop: "chez-massimo-desktop",
      mobile: "chez-massimo-mobile",
      full: "chez-massimo-full",
    },
    coverAlt: {
      en: "Chez Massimo website homepage",
      fr: "Page d'accueil du site Chez Massimo",
    },
    summary: confirmedSummary(
      "Website for an Italian restaurant in Morocco.",
      "Site web pour un restaurant italien au Maroc.",
    ),
    bullets: [
      projectBullet("Chez Massimo", 1),
      projectBullet("Chez Massimo", 2),
      projectBullet("Chez Massimo", 3),
    ],
    status: "published",
  },
  {
    slug: "kh-global-tax-advisory",
    client: "KH Global Tax Advisory",
    industry: { en: "Tax advisory", fr: "Conseil fiscal" },
    location: { en: "Casablanca, Morocco", fr: "Casablanca, Maroc" },
    liveUrl: confirmed("https://khglobaltaxadvisory.ma/"),
    cover: "/work/sites/kh-global-tax-advisory-desktop.webp",
    coverScreen: "kh-global-tax-advisory-desktop",
    screens: {
      desktop: "kh-global-tax-advisory-desktop",
      mobile: "kh-global-tax-advisory-mobile",
      full: "kh-global-tax-advisory-full",
    },
    coverAlt: {
      en: "KH Global Tax Advisory website homepage",
      fr: "Page d'accueil du site KH Global Tax Advisory",
    },
    summary: confirmedSummary(
      "Website for a Casablanca tax advisory firm.",
      "Site web pour un cabinet de conseil fiscal à Casablanca.",
    ),
    bullets: [
      projectBullet("KH Global Tax Advisory", 1),
      projectBullet("KH Global Tax Advisory", 2),
      projectBullet("KH Global Tax Advisory", 3),
    ],
    status: "published",
  },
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
    summary: confirmedSummary(
      "Social media and campaign creative for travel packages.",
      "Réseaux sociaux et création de campagnes pour des voyages.",
    ),
    bullets: [
      projectBullet("MorHolidays", 1),
      projectBullet("MorHolidays", 2),
      projectBullet("MorHolidays", 3),
    ],
    status: "published",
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
    en: "Tell me about the project.",
    fr: "Parlez-moi du projet.",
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

export type MoreWebsite = {
  readonly domain: string;
  readonly category: Localized;
  readonly screens?: {
    readonly desktop: string;
    readonly full: string;
  };
};

export const moreWebsites: MoreWebsite[] = [
  {
    domain: "ecristonhymne.com",
    category: { en: "Custom songs", fr: "Chansons sur mesure" },
    screens: { desktop: "ecristonhymne-desktop", full: "ecristonhymne-full" },
  },
  {
    domain: "nextshift.ai",
    category: { en: "AI platform", fr: "Plateforme IA" },
  },
  {
    domain: "soleyoutdoor.com",
    category: { en: "Outdoor furniture", fr: "Mobilier extérieur" },
    screens: { desktop: "soley-outdoor-desktop", full: "soley-outdoor-full" },
  },
  {
    domain: "excel-clean.ma",
    category: { en: "Cleaning services", fr: "Nettoyage" },
  },
  {
    domain: "archibs.ma",
    category: { en: "Architecture studio", fr: "Studio d'architecture" },
  },
  {
    domain: "nomad.surf",
    category: { en: "Surf camp", fr: "Camp de surf" },
    screens: { desktop: "nomad-surf-desktop", full: "nomad-surf-full" },
  },
  {
    domain: "mabelka.com",
    category: { en: "Outsourcing & recruitment", fr: "Externalisation et recrutement" },
    screens: { desktop: "mabelka-desktop", full: "mabelka-full" },
  },
  {
    domain: "dcarbonize.com",
    category: { en: "Carbon consulting", fr: "Conseil carbone" },
  },
];

export function publishedCaseStudies(): CaseStudy[] {
  return caseStudies.filter((study) => study.status === "published");
}
