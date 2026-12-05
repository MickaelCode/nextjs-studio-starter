/**
 * Contenus éditoriaux de la page d'accueil (Hero, statistiques, méthode et CTA).
 * Remplacez ces textes fictifs par ceux de votre projet ou de votre client.
 */

export interface StatItem {
  value: string;
  label: string;
  detail: string;
}

export interface MethodStep {
  number: string;
  title: string;
  description: string;
}

export const homeData = {
  hero: {
    badge: "Studio créatif & ingénierie web — Modèle de démonstration",
    headline: "Des expériences digitales pensées pour durer.",
    description:
      "Nous concevons des identités visuelles singulières, des interfaces sur mesure et des sites Next.js ultra-rapides pour les marques qui visent l'exigence.",
    primaryCta: {
      label: "Découvrir nos projets",
      href: "/projets",
    },
    secondaryCta: {
      label: "Explorer les services",
      href: "/services",
    },
    backgroundImage: "/images/hero-studio.jpg",
    backgroundAlt:
      "Espace de travail contemporain du studio créatif NOVA Studio avec éclairage architectural",
  },

  stats: {
    eyebrow: "Indicateurs clés",
    disclaimer: "Chiffres fictifs de démonstration",
    items: [
      {
        value: "48+",
        label: "Projets livrés",
        detail: "Sites vitrines, produits SaaS et identités de marque",
      },
      {
        value: "98/100",
        label: "Score performance moyen",
        detail: "Optimisation Lighthouse et Core Web Vitals",
      },
      {
        value: "14",
        label: "Clients accompagnés / an",
        detail: "Un suivi volontairement sélectif et dédié",
      },
      {
        value: "4 sem.",
        label: "Délai moyen d'un sprint",
        detail: "De l'atelier stratégique à la mise en ligne",
      },
    ] as StatItem[],
  },

  method: {
    eyebrow: "Notre approche",
    titlePrefix: "La méthode",
    description:
      "Une méthodologie claire en quatre temps, conçue pour aligner direction artistique, expérience utilisateur et performance technique sans friction.",
    steps: [
      {
        number: "01",
        title: "Stratégie & Cadrage",
        description:
          "Audit de votre positionnement, cartographie des parcours utilisateurs et définition précise des objectifs mesurables avant la première maquette.",
      },
      {
        number: "02",
        title: "Direction Artistique",
        description:
          "Création d'un système visuel cohérent : typographie, palette chromatique, composants réutilisables et prototypes interactifs haute fidélité.",
      },
      {
        number: "03",
        title: "Ingénierie Front-end",
        description:
          "Développement propre en Next.js, TypeScript et Tailwind CSS avec une attention constante à l'accessibilité, au SEO technique et aux animations fluides.",
      },
      {
        number: "04",
        title: "Lancement & Transmission",
        description:
          "Recette multi-écrans, mise en production accompagnée et documentation complète pour vous rendre pleinement autonome sur vos contenus.",
      },
    ] as MethodStep[],
  },

  cta: {
    eyebrow: "Prêt à lancer votre projet ?",
    title: "Construisons votre prochaine vitrine digitale.",
    descriptionPrefix: "Discutez de vos objectifs avec l'équipe",
    descriptionSuffix:
      "et recevez une proposition structurée en mode démonstration.",
    primaryCta: {
      label: "Prendre contact",
      href: "/contact",
    },
    secondaryCta: {
      label: "Voir les formules",
      href: "/services",
    },
  },
} as const;
