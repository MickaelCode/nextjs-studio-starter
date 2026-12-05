/**
 * Galerie de projets fictifs de démonstration.
 * Remplacez ces projets, catégories et visuels par vos propres réalisations.
 */

export type ProjectCategory =
  | "Tous"
  | "Web & Produit"
  | "Branding"
  | "E-commerce"
  | "Design System";

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  year: string;
  category: Exclude<ProjectCategory, "Tous">;
  summary: string;
  impact: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export const projectCategories: ProjectCategory[] = [
  "Tous",
  "Web & Produit",
  "Branding",
  "E-commerce",
  "Design System",
];

export const projectsIntro = {
  eyebrow: "Portfolio fictif",
  title: "Réalisations sélectionnées",
  description:
    "Une sélection d'études de cas fictives illustrant l'éventail des formats couverts par le template : SaaS, e-commerce éditorial, produit connecté et design system.",
};

export const projectsData: ProjectItem[] = [
  {
    id: "kinetik-analytics",
    title: "Kinetik Analytics",
    client: "Kinetik Cloud (fictif)",
    year: "2026",
    category: "Web & Produit",
    summary:
      "Refonte complète de l'interface SaaS et du site marketing d'une plateforme de pilotage de données temps réel destinée aux équipes produit.",
    impact: "+42 % de demandes de démonstration (donnée fictive)",
    deliverables: ["Direction artistique", "UI/UX SaaS", "Développement Next.js"],
    image: "/images/project-kinetik.jpg",
    imageAlt:
      "Interface analytique sombre de la plateforme fictive Kinetik présentée sur un écran flottant",
    featured: true,
  },
  {
    id: "atelier-solaire",
    title: "Atelier Solaire",
    client: "Maison Solaire Objets (fictif)",
    year: "2026",
    category: "E-commerce",
    summary:
      "Expérience e-commerce éditoriale pour une maison d'objets architecturaux en céramique et pierre naturelle, alliant narration visuelle et parcours d'achat fluide.",
    impact: "Temps de chargement inférieur à 0,9 s (donnée fictive)",
    deliverables: ["Identité digitale", "Expérience e-commerce", "Motion UI"],
    image: "/images/project-atelier-solaire.jpg",
    imageAlt:
      "Présentation sur tablette de la boutique éditoriale fictive Atelier Solaire près d'un objet en céramique",
    featured: true,
  },
  {
    id: "aether-audio",
    title: "Aether Acoustics",
    client: "Aether Labs (fictif)",
    year: "2025",
    category: "Branding",
    summary:
      "Territoire de marque, lancement produit et interface d'application compagnon pour un casque studio sans fil au design industriel minimaliste.",
    impact: "Lancement international en 3 langues (donnée fictive)",
    deliverables: ["Identité visuelle", "Landing page produit", "App UI"],
    image: "/images/project-aether.jpg",
    imageAlt:
      "Casque audio minimaliste noir mat et application mobile sombre du projet fictif Aether",
    featured: true,
  },
  {
    id: "nordic-lab-system",
    title: "Nordic Lab System",
    client: "Nordic Architecture Institute (fictif)",
    year: "2025",
    category: "Design System",
    summary:
      "Création d'une identité typographique suisse et d'un design system multi-marques unifiant le site éditorial, les expositions et les outils internes.",
    impact: "65 composants réutilisables documentés (donnée fictive)",
    deliverables: ["Design System", "Typographie", "Documentation Front-end"],
    image: "/images/project-nordic-lab.jpg",
    imageAlt:
      "Affiches graphiques et système typographique minimaliste exposés dans une galerie bétonnée",
    featured: true,
  },
];
