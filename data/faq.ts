/**
 * Foire aux questions (FAQ) du studio et du template.
 * Modifiez ou ajoutez des entrées pour répondre aux questions fréquentes de vos visiteurs.
 */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqIntro = {
  eyebrow: "Questions fréquentes",
  title: "Tout savoir avant de démarrer",
  description:
    "Les réponses aux questions les plus courantes sur notre fonctionnement, nos délais et la personnalisation technique.",
};

export const faqData: FaqItem[] = [
  {
    id: "faq-delais",
    question: "Quels sont les délais moyens pour concevoir et livrer un site ?",
    answer:
      "Un site vitrine complet prend généralement entre 3 et 5 semaines, du cadrage stratégique à la mise en production. Pour une application web ou un design system sur mesure, comptez plutôt 6 à 8 semaines découpées en sprints hebdomadaires.",
  },
  {
    id: "faq-stack",
    question: "Pourquoi choisir Next.js, TypeScript et Tailwind CSS ?",
    answer:
      "Cette stack garantit d'excellentes performances natives, un référencement naturel (SEO) facilité grâce au rendu serveur et une maintenance durable. Les composants typés réduisent les régressions et simplifient l'évolution du projet dans le temps.",
  },
  {
    id: "faq-personnalisation",
    question: "Comment personnaliser facilement les textes, couleurs et images ?",
    answer:
      "Les paramètres de marque sont centralisés dans config/site.ts, la palette de couleurs dans app/globals.css et tous les contenus éditoriaux dans le dossier data/. Il suffit de modifier ces fichiers et de remplacer les visuels dans public/images/ pour adapter tout le site.",
  },
  {
    id: "faq-contact-demo",
    question: "Le formulaire de contact envoie-t-il réellement des e-mails ?",
    answer:
      "Par défaut, le formulaire fonctionne en mode démonstration afin de rester 100 % autonome sans clé API ni configuration serveur. Vous pouvez facilement le relier à un Route Handler Next.js, Resend, Brevo ou Formspree avant votre mise en ligne.",
  },
  {
    id: "faq-seo",
    question: "Le template inclut-il les bonnes pratiques SEO et responsive ?",
    answer:
      "Oui : métadonnées dynamiques par page, balises Open Graph et Twitter Cards, données structurées JSON-LD, sitemap.xml, robots.txt, manifest.webmanifest et mise en page testée du mobile jusqu'aux grands écrans.",
  },
];
