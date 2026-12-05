/**
 * Témoignages clients fictifs de démonstration.
 * Remplacez-les impérativement par de vrais retours clients avant publication.
 */

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  projectType: string;
}

export const testimonialsIntro = {
  eyebrow: "Retours clients",
  title: "Ce qu'ils disent de notre accompagnement",
  disclaimer:
    "Témoignages fictifs inclus à des fins de démonstration visuelle.",
};

export const testimonialsData: TestimonialItem[] = [
  {
    id: "testimonial-1",
    quote:
      "La refonte de notre vitrine et de notre produit a immédiatement clarifié notre positionnement. L'équipe a livré un socle Next.js propre que nos développeurs ont pu reprendre en une journée.",
    author: "Julien Moreau",
    role: "Co-fondateur (profil fictif)",
    company: "Kinetik Cloud",
    projectType: "Produit & Site Vitrine",
  },
  {
    id: "testimonial-2",
    quote:
      "Nous cherchions un studio capable d'allier sobriété éditoriale et rapidité technique. Chaque détail typographique et chaque animation ont été pensés avec mesure et cohérence.",
    author: "Camille Rochefort",
    role: "Directrice de marque (profil fictif)",
    company: "Atelier Solaire",
    projectType: "E-commerce éditorial",
  },
  {
    id: "testimonial-3",
    quote:
      "Le design system mis en place nous fait gagner plusieurs jours sur chaque nouvelle fonctionnalité. La méthodologie en sprints courts rend le suivi limpide du début à la fin.",
    author: "Marc-Antoine B.",
    role: "VP Product (profil fictif)",
    company: "Aether Labs",
    projectType: "Design System",
  },
];
