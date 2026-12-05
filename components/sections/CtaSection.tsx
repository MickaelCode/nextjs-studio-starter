"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { homeData } from "@/data/home";

export default function CtaSection() {
  const { cta } = homeData;

  return (
    <section className="bg-brand-bg py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl bg-brand-cta-bg border border-brand-cta-border text-brand-cta-fg px-6 py-16 sm:px-12 lg:px-20 text-center shadow-xl"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[240px] rounded-full bg-brand-accent/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 brand-dot-grid opacity-25"
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-cta-eyebrow mb-4">
              {cta.eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold text-brand-cta-fg tracking-tight mb-5">
              {cta.title}
            </h2>
            <p className="text-brand-cta-muted text-base sm:text-lg leading-relaxed mb-10">
              {cta.descriptionPrefix}{" "}
              <span className="text-brand-cta-fg font-semibold">
                {siteConfig.brand.name}
              </span>{" "}
              {cta.descriptionSuffix}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={cta.primaryCta.href}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-accent text-brand-accent-contrast font-semibold rounded-full hover:bg-brand-accent-hover transition-colors"
              >
                <span>{cta.primaryCta.label}</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link
                href={cta.secondaryCta.href}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-transparent text-brand-cta-fg border border-brand-cta-fg/25 hover:border-brand-cta-fg/70 font-medium rounded-full transition-colors"
              >
                {cta.secondaryCta.label}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
