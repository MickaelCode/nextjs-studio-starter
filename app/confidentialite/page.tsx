import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: `Politique de confidentialité type pour ${siteConfig.brand.name}.`,
  alternates: {
    canonical: "/confidentialite",
  },
};

export default function PrivacyPage() {
  return (
    <div className="bg-brand-bg min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent mb-3">
          Protection des données
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brand-fg tracking-tight mb-4">
          Politique de confidentialité
        </h1>
        <p className="text-sm text-brand-muted mb-12 pb-6 border-b border-brand-border/70">
          Contenu type à personnaliser conformément au RGPD lorsque vous
          connectez un formulaire réel ou des outils de suivi.
        </p>

        <div className="space-y-10 text-brand-muted leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-heading font-bold text-brand-fg text-xl">
              1. Données personnelles collectées
            </h2>
            <p>
              Dans sa configuration par défaut (mode démonstration),{" "}
              <strong className="text-brand-fg">{siteConfig.brand.name}</strong>{" "}
              ne stocke ni ne transmet aucune donnée saisie dans le formulaire de
              contact. Lorsque vous connecterez un service d&apos;envoi réel,
              indiquez ici la liste exacte des champs collectés.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-bold text-brand-fg text-xl">
              2. Finalité et durée de conservation
            </h2>
            <p>
              Les informations recueillies via un futur formulaire de contact
              seront utilisées exclusivement pour répondre aux demandes
              commerciales ou d&apos;information adressées à{" "}
              {siteConfig.brand.name}, pendant une durée proportionnée au suivi
              de la relation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-bold text-brand-fg text-xl">
              3. Vos droits
            </h2>
            <p>
              Conformément au Règlement Général sur la Protection des Données
              (RGPD), toute personne concernée dispose d&apos;un droit
              d&apos;accès, de rectification, de suppression et d&apos;opposition
              sur ses données en écrivant à{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-brand-accent hover:underline"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
