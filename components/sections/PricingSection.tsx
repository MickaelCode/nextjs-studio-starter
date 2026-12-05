"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  billingModes,
  offerCategories,
  pricingData,
  pricingIntro,
  type BillingMode,
  type OfferCategory,
} from "@/data/services";

export default function PricingSection() {
  const [activeCategory, setActiveCategory] =
    useState<OfferCategory>("Site Vitrine");
  const [activeMode, setActiveMode] =
    useState<BillingMode>("Forfait Projet");

  const currentPlan = pricingData[activeCategory][activeMode];

  return (
    <section
      id="tarifs"
      className="py-24 bg-brand-surface border-b border-brand-border"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent mb-3">
            {pricingIntro.eyebrow}
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-fg tracking-tight mb-3">
            {pricingIntro.title}
          </h2>
          <p className="text-xs sm:text-sm text-brand-muted">
            {pricingIntro.disclaimer}
          </p>
        </div>

        {/* Sélecteur d'offre */}
        <div className="flex justify-center mb-4">
          <div
            role="tablist"
            aria-label="Choisir une catégorie de prestation"
            className="grid grid-cols-1 sm:grid-cols-3 bg-brand-card rounded-2xl p-1.5 w-full max-w-3xl border border-brand-border gap-1 shadow-xs"
          >
            {offerCategories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "py-3 px-4 rounded-xl text-sm font-semibold transition-all",
                  activeCategory === category
                    ? "bg-brand-btn-bg text-brand-btn-fg shadow-xs"
                    : "text-brand-muted hover:text-brand-fg"
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Sélecteur de modalité */}
        <div className="flex justify-center mb-10">
          <div
            role="tablist"
            aria-label="Choisir une formule de facturation"
            className="grid grid-cols-2 bg-brand-card rounded-2xl p-1.5 w-full max-w-xl border border-brand-border gap-1 shadow-xs"
          >
            {billingModes.map((mode) => (
              <button
                key={mode}
                type="button"
                role="tab"
                aria-selected={activeMode === mode}
                onClick={() => setActiveMode(mode)}
                className={cn(
                  "py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-all",
                  activeMode === mode
                    ? "bg-brand-accent text-brand-accent-contrast shadow-xs"
                    : "text-brand-muted hover:text-brand-fg"
                )}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        {/* Carte de tarif active */}
        <div className="flex justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeCategory}-${activeMode}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-xl bg-brand-card rounded-3xl p-8 sm:p-10 shadow-lg shadow-brand-fg/5 border border-brand-border"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <h3 className="font-heading text-2xl font-bold text-brand-fg">
                  {activeCategory}
                </h3>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-accent-soft text-brand-accent">
                  {activeMode}
                </span>
              </div>

              <div className="font-heading text-4xl sm:text-5xl font-bold text-brand-accent mt-4 mb-1">
                {currentPlan.price}
              </div>
              <p className="text-xs text-brand-muted mb-5">
                {currentPlan.periodNote}
              </p>
              <p className="text-sm sm:text-base text-brand-muted leading-relaxed mb-7 pb-6 border-b border-brand-border">
                {currentPlan.summary}
              </p>

              <ul className="space-y-3.5 mb-8">
                {currentPlan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-3 text-sm sm:text-base text-brand-fg/90"
                  >
                    <Check
                      size={18}
                      aria-hidden="true"
                      className="text-brand-accent shrink-0 mt-0.5"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-brand-btn-bg text-brand-btn-fg hover:bg-brand-btn-hover hover:text-brand-btn-hover-fg font-semibold rounded-full transition-colors"
              >
                <span>Demander un devis de démonstration</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
