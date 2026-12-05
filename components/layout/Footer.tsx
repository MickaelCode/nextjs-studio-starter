import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig, getCopyrightText } from "@/config/site";

export default function Footer() {
  return (
    <footer className="bg-brand-surface border-t border-brand-border pt-16 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-14">
          {/* Colonne Marque */}
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xl font-heading font-bold tracking-tight text-brand-fg"
            >
              <span>{siteConfig.brand.primary}</span>
              <span className="text-brand-accent font-normal italic">
                {siteConfig.brand.secondary}
              </span>
            </Link>
            <p className="text-brand-muted text-sm leading-relaxed">
              {siteConfig.brand.shortDescription}
            </p>
            <p className="text-xs font-medium text-brand-muted">
              {siteConfig.brand.location}
            </p>
          </div>

          {/* Colonne Navigation */}
          <div>
            <h3 className="text-brand-fg font-semibold uppercase tracking-[0.16em] mb-5 text-xs">
              Navigation
            </h3>
            <ul className="space-y-3">
              {siteConfig.navigation.main.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-brand-muted hover:text-brand-accent transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={siteConfig.navigation.cta.href}
                  className="text-brand-muted hover:text-brand-accent transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne Informations légales */}
          <div>
            <h3 className="text-brand-fg font-semibold uppercase tracking-[0.16em] mb-5 text-xs">
              Informations
            </h3>
            <ul className="space-y-3">
              {siteConfig.navigation.legal.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-brand-muted hover:text-brand-fg transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne Contact & Réseaux */}
          <div>
            <h3 className="text-brand-fg font-semibold uppercase tracking-[0.16em] mb-5 text-xs">
              Contact & Réseaux
            </h3>
            <div className="space-y-2.5 text-sm text-brand-muted mb-5">
              <p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-brand-accent transition-colors"
                >
                  {siteConfig.contact.email}
                </a>
              </p>
              <p>{siteConfig.contact.phone}</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-brand-card border border-brand-border text-xs font-medium text-brand-fg hover:text-brand-accent hover:border-brand-accent transition-colors"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Barre inférieure */}
        <div className="border-t border-brand-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-muted">
          <p className="text-center md:text-left">{getCopyrightText()}</p>
          <p className="text-center md:text-right max-w-xl">
            {siteConfig.demoNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}
