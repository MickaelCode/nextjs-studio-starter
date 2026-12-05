import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function NotFound() {
  return (
    <section className="min-h-[82vh] bg-brand-bg flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-28 pb-20">
      <div className="max-w-xl w-full text-center bg-brand-card border border-brand-border rounded-3xl p-8 sm:p-12 shadow-sm">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-brand-accent-soft text-brand-accent mb-6">
          <Compass size={28} aria-hidden="true" />
        </div>

        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-brand-accent mb-3">
          Erreur 404 · {siteConfig.brand.name}
        </p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brand-fg tracking-tight mb-4">
          Page introuvable
        </h1>
        <p className="text-brand-muted text-base leading-relaxed mb-9">
          La page que vous recherchez a peut-être été déplacée, renommée ou
          n&apos;existe pas sur ce site.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-brand-btn-bg text-brand-btn-fg hover:bg-brand-btn-hover hover:text-brand-btn-hover-fg font-semibold text-sm rounded-full transition-colors"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Retour à l&apos;accueil</span>
          </Link>
          <Link
            href="/projets"
            className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 bg-brand-card text-brand-fg border border-brand-border hover:border-brand-accent hover:text-brand-accent font-medium text-sm rounded-full transition-colors"
          >
            Voir les projets
          </Link>
        </div>
      </div>
    </section>
  );
}
