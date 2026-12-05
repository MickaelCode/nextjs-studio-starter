import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: `Mentions légales de démonstration pour le site ${siteConfig.brand.name}.`,
  alternates: {
    canonical: "/mentions-legales",
  },
};

export default function LegalPage() {
  return (
    <div className="bg-brand-bg min-h-screen pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent mb-3">
          Informations légales
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brand-fg tracking-tight mb-4">
          Mentions légales
        </h1>
        <p className="text-sm text-brand-muted mb-12 pb-6 border-b border-brand-border/70">
          Modèle générique à adapter avec vos informations réelles avant toute
          mise en production.
        </p>

        <div className="space-y-10 text-brand-muted leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-heading font-bold text-brand-fg text-xl">
              1. Éditeur du site
            </h2>
            <p>
              Le présent site de démonstration{" "}
              <strong className="text-brand-fg">{siteConfig.brand.name}</strong>{" "}
              est présenté par :
            </p>
            <ul className="space-y-1.5 text-sm bg-brand-card border border-brand-border rounded-2xl p-5 shadow-xs">
              <li>
                <span className="text-brand-fg font-medium">Raison sociale :</span>{" "}
                {siteConfig.legal.companyName}
              </li>
              <li>
                <span className="text-brand-fg font-medium">Forme juridique :</span>{" "}
                {siteConfig.legal.legalForm}
              </li>
              <li>
                <span className="text-brand-fg font-medium">SIRET :</span>{" "}
                {siteConfig.legal.siret}
              </li>
              <li>
                <span className="text-brand-fg font-medium">
                  Directeur de la publication :
                </span>{" "}
                {siteConfig.legal.publicationDirector}
              </li>
              <li>
                <span className="text-brand-fg font-medium">Adresse :</span>{" "}
                {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
              </li>
              <li>
                <span className="text-brand-fg font-medium">E-mail :</span>{" "}
                {siteConfig.contact.email}
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-bold text-brand-fg text-xl">
              2. Hébergement
            </h2>
            <p>
              {siteConfig.legal.hostName} — {siteConfig.legal.hostAddress}.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-heading font-bold text-brand-fg text-xl">
              3. Propriété intellectuelle
            </h2>
            <p>
              L&apos;ensemble des textes, visuels de démonstration, composants et
              éléments graphiques présentés sur {siteConfig.brand.name} sont
              fournis dans le cadre de ce template pédagogique. Pensez à remplacer
              l&apos;identité fictive et à vérifier les droits de vos propres
              contenus avant publication commerciale.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
