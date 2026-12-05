/**
 * Configuration globale de la marque et du site.
 *
 * Modifiez ce fichier en priorité pour personnaliser le template :
 * le nom de la marque, les coordonnées, les métadonnées SEO et les liens
 * de navigation se répercutent automatiquement sur l'ensemble du site.
 */

const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://nova-studio.example";

const normalizedSiteUrl = rawSiteUrl.replace(/\/+$/, "");

export const siteConfig = {
  brand: {
    /** Première partie du nom (affichée en couleur d'accent dans le logo) */
    primary: "NOVA",
    /** Seconde partie du nom */
    secondary: "Studio",
    /** Nom complet généré automatiquement */
    get name(): string {
      return `${this.primary} ${this.secondary}`;
    },
    tagline: "Studio créatif & digital indépendant",
    shortDescription:
      "Design d'interfaces, identité de marque et développement Next.js sur mesure pour les entreprises ambitieuses.",
    location: "Lyon & Remote — France",
    foundedYear: 2022,
  },

  url: normalizedSiteUrl,
  locale: "fr_FR",
  language: "fr",

  seo: {
    titleSuffix: "Studio Créatif, Design UI/UX & Développement Web",
    description:
      "Template de démonstration Next.js pour studio créatif et digital : identité de marque, design produit UI/UX et développement web moderne.",
    keywords: [
      "studio créatif",
      "studio digital",
      "design ui ux",
      "développement next.js",
      "identité de marque",
      "direction artistique",
      "template next.js",
      "site vitrine moderne",
    ],
    ogImage: "/images/hero-studio.jpg",
    twitterHandle: "@novastudio_demo",
  },

  contact: {
    email: "bonjour@nova-studio.example",
    phone: "+33 (0)1 00 00 00 00",
    addressLine1: "42 rue des Ateliers Numériques (adresse fictive)",
    addressLine2: "69002 Lyon, France",
    hours: "Lundi – Vendredi, 9h30 – 18h30",
    responseDelay: "Réponse sous 24h ouvrées (mode démonstration)",
  },

  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com",
      handle: "@nova-studio-demo",
    },
    {
      label: "GitHub",
      href: "https://github.com",
      handle: "nova-studio-demo",
    },
    {
      label: "Dribbble",
      href: "https://dribbble.com",
      handle: "novastudio",
    },
  ],

  navigation: {
    main: [
      { href: "/", label: "Accueil" },
      { href: "/studio", label: "Le Studio" },
      { href: "/services", label: "Services" },
      { href: "/projets", label: "Projets" },
    ],
    cta: {
      href: "/contact",
      label: "Démarrer un projet",
    },
    legal: [
      { href: "/mentions-legales", label: "Mentions légales" },
      { href: "/confidentialite", label: "Politique de confidentialité" },
      { href: "/cookies", label: "Politique de cookies" },
    ],
  },

  legal: {
    companyName: "NOVA Studio SAS (entité fictive de démonstration)",
    legalForm: "Société par Actions Simplifiée au capital fictif de 10 000 €",
    siret: "000 000 000 00000 (exemple)",
    publicationDirector: "Alexandre Delacroix (personnage fictif)",
    hostName: "Votre hébergeur web (ex. Vercel, Netlify, Scaleway, OVH)",
    hostAddress: "Adresse de votre hébergeur à renseigner avant mise en ligne",
  },

  demoNotice:
    "Site de démonstration fictif — toutes les données, statistiques et témoignages présentés servent d'exemples modifiables.",
} as const;

export type SiteConfig = typeof siteConfig;

/** Helper pour générer le copyright dynamique à partir du nom de marque */
export function getCopyrightText(): string {
  const year = new Date().getFullYear();
  return `© ${year} ${siteConfig.brand.name}. Tous droits réservés.`;
}
