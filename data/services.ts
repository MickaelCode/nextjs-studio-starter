/**
 * Services, formules tarifaires fictives et feuille de route des sprints.
 * Modifiez ces tableaux pour adapter vos offres commerciales.
 */

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export type OfferCategory =
  | "Site Vitrine"
  | "Produit & Web App"
  | "Design System";

export type BillingMode = "Forfait Projet" | "Accompagnement Mensuel";

export interface OfferPlan {
  price: string;
  periodNote: string;
  summary: string;
  features: string[];
  highlighted?: boolean;
}

export type TrackCategory = "Site Vitrine" | "Application Web";
export type SprintWeek =
  | "Semaine 1"
  | "Semaine 2"
  | "Semaine 3"
  | "Semaine 4";

export interface SprintMilestone {
  title: string;
  phase: "Stratégie" | "Design" | "Développement" | "Recette";
  duration: string;
  deliverable: string;
}

export const servicesIntro = {
  eyebrow: "Expertises",
  title: "Des prestations taillées pour l'impact.",
  description:
    "Du positionnement visuel jusqu'à la mise en ligne, chaque mission combine sensibilité éditoriale et rigueur logicielle.",
};

export const servicesData: ServiceItem[] = [
  {
    id: "identite-marque",
    title: "Identité & Direction Artistique",
    subtitle: "Branding, systèmes visuels & guidelines",
    description:
      "Nous façonnons des identités sobres et mémorables qui clarifient votre discours et installent votre crédibilité dès le premier regard.",
    deliverables: [
      "Plateforme de marque & ton éditorial",
      "Logotype, palette & système typographique",
      "Guide d'utilisation complet (Brandbook)",
    ],
    image: "/images/service-branding.jpg",
    imageAlt:
      "Présentation d'une identité de marque minimaliste sur pierre sombre avec cartes typographiques",
  },
  {
    id: "design-developpement-web",
    title: "Sites & Applications Next.js",
    subtitle: "UI/UX design, intégration & performance",
    description:
      "Conception d'interfaces modernes, responsives et accessibles, développées avec une architecture maintenable pensée pour le référencement naturel.",
    deliverables: [
      "Maquettes interactives desktop & mobile",
      "Développement Next.js, TypeScript & Tailwind CSS",
      "SEO technique, métadonnées & accessibilité",
    ],
    image: "/images/service-web.jpg",
    imageAlt:
      "Ordinateur portable affichant une interface web contemporaine sur un bureau d'architecte sombre",
  },
  {
    id: "design-systems-motion",
    title: "Design Systems & Motion UI",
    subtitle: "Composants modulaires & micro-interactions",
    description:
      "Industrialisation de vos interfaces grâce à des bibliothèques de composants documentées et des animations subtiles qui guident la lecture.",
    deliverables: [
      "Bibliothèque de composants réutilisables",
      "Tokens de couleurs, grilles & espacements",
      "Micro-interactions fluides avec Framer Motion",
    ],
    image: "/images/service-direction.jpg",
    imageAlt:
      "Composition abstraite 3D de verre dépoli et formes géométriques éclairées d'une lumière cyan",
  },
];

export const pricingIntro = {
  eyebrow: "Formules indicatives",
  title: "Des offres claires et modulaires",
  disclaimer: "Tarifs fictifs fournis à titre d'exemple dans le template.",
};

export const offerCategories: OfferCategory[] = [
  "Site Vitrine",
  "Produit & Web App",
  "Design System",
];

export const billingModes: BillingMode[] = [
  "Forfait Projet",
  "Accompagnement Mensuel",
];

export const pricingData: Record<
  OfferCategory,
  Record<BillingMode, OfferPlan>
> = {
  "Site Vitrine": {
    "Forfait Projet": {
      price: "4 900 € HT",
      periodNote: "Paiement échelonné — exemple fictif",
      summary:
        "Idéal pour lancer une présence digitale crédible, rapide et administrable.",
      features: [
        "Atelier de cadrage & architecture de contenu",
        "Direction artistique sur mesure (5 à 8 pages)",
        "Développement Next.js responsive mobile-first",
        "Optimisation SEO technique, sitemap & Open Graph",
        "Formation de prise en main et documentation",
      ],
    },
    "Accompagnement Mensuel": {
      price: "890 € / mois",
      periodNote: "Sans engagement long — exemple fictif",
      summary:
        "Évolutions continues, nouvelles pages et maintenance technique de votre site.",
      features: [
        "Mises à jour Next.js, dépendances et sécurité",
        "Création de nouvelles sections ou landing pages",
        "Suivi des performances Core Web Vitals",
        "Support prioritaire par messagerie dédiée",
        "Rapport mensuel d'amélioration continue",
      ],
    },
  },
  "Produit & Web App": {
    "Forfait Projet": {
      price: "11 500 € HT",
      periodNote: "Sprint complet 6 à 8 semaines — exemple fictif",
      summary:
        "Conception et développement front-end d'une plateforme SaaS ou d'un portail client.",
      highlighted: true,
      features: [
        "Parcours utilisateurs & wireframes interactifs",
        "Interface complète en React, TypeScript & Tailwind",
        "Architecture de composants modulaires et typés",
        "Intégration API REST/GraphQL prête à brancher",
        "Tests de recette multi-navigateurs & documentation",
      ],
    },
    "Accompagnement Mensuel": {
      price: "2 400 € / mois",
      periodNote: "Équipe produit intégrée — exemple fictif",
      summary:
        "Un binôme designer + développeur dédié à votre feuille de route produit.",
      features: [
        "2 sprints de livraison mensuels planifiés",
        "Itérations UX basées sur les retours utilisateurs",
        "Revue de code et amélioration continue du socle",
        "Point hebdomadaire de synchronisation",
        "Priorisation agile de votre backlog",
      ],
    },
  },
  "Design System": {
    "Forfait Projet": {
      price: "6 800 € HT",
      periodNote: "Livraison en 4 semaines — exemple fictif",
      summary:
        "Unifiez vos produits numériques autour d'une librairie de composants cohérente.",
      features: [
        "Audit visuel et inventaire des composants existants",
        "Définition des tokens (couleurs, typo, grilles)",
        "Kit Figma structuré avec variantes et états",
        "Composants React/Tailwind prêts à l'emploi",
        "Guide de gouvernance pour vos équipes",
      ],
    },
    "Accompagnement Mensuel": {
      price: "1 350 € / mois",
      periodNote: "Évolution continue — exemple fictif",
      summary:
        "Maintenez votre design system aligné avec la croissance de vos équipes.",
      features: [
        "Ajout mensuel de nouveaux composants documentés",
        "Accompagnement des développeurs et designers",
        "Contrôle qualité accessibilité (WCAG AA)",
        "Synchronisation Figma et code front-end",
        "Ateliers trimestriels d'adoption interne",
      ],
    },
  },
};

export const roadmapIntro = {
  eyebrow: "Déroulement type",
  title: "Feuille de route de production",
  description:
    "Explorez comment s'organise une mission semaine par semaine selon la typologie de votre projet.",
};

export const sprintTracks: TrackCategory[] = [
  "Site Vitrine",
  "Application Web",
];

export const sprintWeeks: SprintWeek[] = [
  "Semaine 1",
  "Semaine 2",
  "Semaine 3",
  "Semaine 4",
];

export const roadmapData: Record<
  TrackCategory,
  Record<SprintWeek, SprintMilestone[]>
> = {
  "Site Vitrine": {
    "Semaine 1": [
      {
        title: "Atelier de découverte & positionnement",
        phase: "Stratégie",
        duration: "Jours 1 – 2",
        deliverable: "Brief créatif validé",
      },
      {
        title: "Arborescence & maquettes fil de fer",
        phase: "Stratégie",
        duration: "Jours 3 – 5",
        deliverable: "Wireframes cliquables",
      },
    ],
    "Semaine 2": [
      {
        title: "Direction artistique & page d'accueil",
        phase: "Design",
        duration: "Jours 1 – 3",
        deliverable: "Maquette HD Desktop & Mobile",
      },
      {
        title: "Déclinaison des pages internes",
        phase: "Design",
        duration: "Jours 4 – 5",
        deliverable: "Kit UI & états interactifs",
      },
    ],
    "Semaine 3": [
      {
        title: "Architecture Next.js & fichiers de données",
        phase: "Développement",
        duration: "Jours 1 – 3",
        deliverable: "Socle technique & composants",
      },
      {
        title: "Animations, responsive & formulaires",
        phase: "Développement",
        duration: "Jours 4 – 5",
        deliverable: "Prévisualisation en ligne",
      },
    ],
    "Semaine 4": [
      {
        title: "Audit SEO, accessibilité & Lighthouse",
        phase: "Recette",
        duration: "Jours 1 – 3",
        deliverable: "Rapport qualité & corrections",
      },
      {
        title: "Mise en ligne & session de prise en main",
        phase: "Recette",
        duration: "Jours 4 – 5",
        deliverable: "Déploiement + documentation",
      },
    ],
  },
  "Application Web": {
    "Semaine 1": [
      {
        title: "Cartographie des parcours & cas d'usage",
        phase: "Stratégie",
        duration: "Jours 1 – 3",
        deliverable: "Spécifications fonctionnelles",
      },
      {
        title: "Architecture technique & modèles de données",
        phase: "Stratégie",
        duration: "Jours 4 – 5",
        deliverable: "Schéma d'architecture",
      },
    ],
    "Semaine 2": [
      {
        title: "Tokens & bibliothèque de composants UI",
        phase: "Design",
        duration: "Jours 1 – 3",
        deliverable: "Design System Figma",
      },
      {
        title: "Prototypage des écrans clés & tableaux",
        phase: "Design",
        duration: "Jours 4 – 5",
        deliverable: "Prototype testable",
      },
    ],
    "Semaine 3": [
      {
        title: "Développement des vues & états interactifs",
        phase: "Développement",
        duration: "Jours 1 – 3",
        deliverable: "Version alpha navigable",
      },
      {
        title: "Connexion des flux de données & validations",
        phase: "Développement",
        duration: "Jours 4 – 5",
        deliverable: "Version bêta complète",
      },
    ],
    "Semaine 4": [
      {
        title: "Tests multi-écrans & sécurisation",
        phase: "Recette",
        duration: "Jours 1 – 3",
        deliverable: "Cahier de recette validé",
      },
      {
        title: "Livraison, CI/CD & passation équipe",
        phase: "Recette",
        duration: "Jours 4 – 5",
        deliverable: "Release v1.0 documentée",
      },
    ],
  },
};
