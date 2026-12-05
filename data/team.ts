/**
 * Présentation du studio, du fondateur fictif et de l'équipe.
 * Tous les profils ci-dessous sont fictifs et destinés à être remplacés.
 */

export interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  bio: string;
  initials: string;
}

export interface FounderProfile {
  eyebrow: string;
  name: string;
  role: string;
  initials: string;
  /** Chemin d'une photo dans `public/images/` (ex. "/images/founder-portrait.jpg") ou null pour la carte éditoriale. */
  image: string | null;
  imageAlt: string;
  quote: string;
  bio: string[];
}

export const studioData = {
  eyebrow: "À propos du studio",
  title: "Un atelier digital à taille humaine, obsédé par le détail.",
  lead: "Concevoir moins, mais concevoir mieux : telle est la ligne directrice de ce studio fictif.",
  paragraphs: [
    "Né de la rencontre entre design éditorial et ingénierie front-end moderne, notre studio accompagne les startups, PME innovantes et indépendants qui souhaitent une présence web à la hauteur de leur savoir-faire.",
    "Nous travaillons sans intermédiaire, en équipe resserrée, afin de garantir une cohérence absolue entre la stratégie initiale, la direction artistique et la qualité du code livré en production.",
    "Chaque interface est pensée comme un outil durable : rapide sur mobile, lisible, accessible et facile à faire évoluer par vos équipes internes.",
  ],
  spaceImage: "/images/studio-space.jpg",
  spaceImageAlt:
    "Intérieur contemporain d'un loft de studio créatif avec grandes verrières et table en bois sombre",
  valuesTitle: "Nos principes de travail",
  values: [
    "Clarté éditoriale avant les effets superflus",
    "Architecture Next.js propre et maintenable",
    "Accessibilité et lisibilité sur tous les écrans",
    "Transparence totale sur les délais et livrables",
    "Performances mesurées et SEO soigné dès le départ",
    "Autonomie client grâce à des données centralisées",
  ],
  founder: {
    eyebrow: "Direction & Fondation (profil fictif)",
    name: "Alexandre Delacroix",
    role: "Fondateur & Directeur de Création",
    initials: "AD",
    image: "/images/founder-silhouette.svg",
    imageAlt:
      "Portrait stylisé en ombre et contour lumineux du fondateur fictif Alexandre Delacroix",
    quote:
      "Un bon site web ne cherche pas à tout montrer en même temps : il crée de la confiance en quelques secondes grâce à la précision des détails.",
    bio: [
      "Fort de 12 années d'expérience fictive en direction artistique numérique entre Paris, Lyon et Montréal, Alexandre a accompagné des studios produits et des marques indépendantes dans leur transformation digitale.",
      "Il supervise la cohérence visuelle, les ateliers stratégiques et la qualité typographique de chaque projet afin que le design serve toujours un objectif concret.",
    ],
  } as FounderProfile,
  teamIntro: {
    eyebrow: "Équipe noyau (profils fictifs)",
    title: "Les expertises réunies sur votre projet",
  },
  teamMembers: [
    {
      name: "Alexandre Delacroix",
      role: "Fondateur & Direction Artistique",
      specialty: "Branding, systèmes visuels & direction créative",
      bio: "Garant de la cohérence esthétique et de la justesse éditoriale sur chaque prise de parole digitale.",
      initials: "AD",
    },
    {
      name: "Thomas Vermeer",
      role: "Lead Développeur Front-end",
      specialty: "Next.js, TypeScript, Tailwind CSS & performance",
      bio: "Transforme les maquettes en interfaces rapides, typées et accessibles, prêtes pour la production.",
      initials: "TV",
    },
    {
      name: "Amélie Laurent",
      role: "Stratégie & UX Design",
      specialty: "Architecture d'information, parcours & conversion",
      bio: "Structure les contenus et valide l'ergonomie pour offrir une navigation intuitive sur mobile comme sur desktop.",
      initials: "AL",
    },
  ] as TeamMember[],
} as const;
