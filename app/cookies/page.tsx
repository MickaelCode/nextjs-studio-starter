import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Politique de cookies",
  description: `Informations relatives à l'usage des cookies sur ${siteConfig.brand.name}.`,
  alternates: {
    canonical: "/cookies",
  },
};

export default function CookiesPage() {
  return (
    <div className="bg-brand-bg min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent mb-3">
          Gestion des traceurs
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brand-fg tracking-tight mb-4">
          Politique de cookies
        </h1>
        <p className="text-sm text-brand-muted mb-12 pb-6 border-b border-brand-border/70">
          Modèle informatif pour {siteConfig.brand.name}.
        </p>

        <div className="space-y-10 text-brand-muted leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-heading font-bold text-brand-fg text-xl">
              1. Qu&apos;est-ce qu&apos;un cookie ?
            </h2>
            <p>
              Un cookie est un petit fichier texte enregistré sur votre
              navigateur lors de la consultation d&apos;un site web. Il permet
              par exemple de mémoriser des préférences d&apos;affichage ou
              d&apos;assurer le bon fonctionnement technique du site.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-bold text-brand-fg text-xl">
              2. Cookies utilisés sur ce template
            </h2>
            <p>
              Par défaut, ce template n&apos;intègre aucun traceur publicitaire
              ni script d&apos;analyse tiers. Si vous ajoutez ultérieurement un
              outil de mesure d&apos;audience (comme Plausible, Matomo ou Google
              Analytics), pensez à mettre à jour cette page et à ajouter un
              bandeau de consentement si requis.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-bold text-brand-fg text-xl">
              3. Paramétrage du navigateur
            </h2>
            <p>
              Vous pouvez configurer votre navigateur à tout moment pour
              accepter, refuser ou supprimer les cookies selon vos préférences.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
