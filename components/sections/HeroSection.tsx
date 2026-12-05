"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Palette } from "lucide-react";
import { siteConfig } from "@/config/site";
import { designPresets } from "@/config/theme";
import { homeData } from "@/data/home";
import { useDesign } from "@/components/providers/DesignProvider";
import DesignSwitcher from "@/components/ui/DesignSwitcher";

export default function HeroSection() {
  const { hero } = homeData;
  const { design } = useDesign();
  const activePreset = designPresets[design];

  return (
    <section
      id="accueil"
      className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-brand-bg pt-28 pb-20"
    >
      {/* Visuel architectural + texture grille + halo d'ambiance adaptés aux deux designs */}
      <div className="absolute inset-0 z-0">
        <Image
          src={hero.backgroundImage}
          alt={hero.backgroundAlt}
          fill
          priority
          sizes="100vw"
          style={{ opacity: "var(--brand-hero-img-opacity)" }}
          className="object-cover object-center transition-opacity duration-700"
        />
        <div className="absolute inset-0 brand-dot-grid opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-bg/92 via-brand-bg/72 to-brand-bg transition-colors duration-500" />
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 68% 48% at 50% 24%, var(--brand-hero-glow), transparent 72%)",
          }}
          className="absolute inset-0 transition-all duration-700"
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-card/90 border border-brand-border text-brand-accent text-xs sm:text-sm font-medium mb-8 backdrop-blur-md shadow-xs"
        >
          <Sparkles size={14} aria-hidden="true" />
          <span>{hero.badge}</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-brand-muted mb-5"
        >
          {siteConfig.brand.primary} {siteConfig.brand.secondary} ·{" "}
          {siteConfig.brand.tagline}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.14 }}
          className="font-heading text-4xl sm:text-6xl lg:text-7xl font-bold text-brand-fg leading-[1.08] tracking-tight mb-6"
        >
          {hero.headline}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.25 }}
          className="max-w-2xl text-base sm:text-lg md:text-xl text-brand-muted leading-relaxed mb-10"
        >
          {hero.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.36 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto mb-12"
        >
          <Link
            href={hero.primaryCta.href}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand-btn-bg text-brand-btn-fg hover:bg-brand-btn-hover hover:text-brand-btn-hover-fg font-semibold text-sm sm:text-base rounded-full transition-colors shadow-md"
          >
            <span>{hero.primaryCta.label}</span>
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link
            href={hero.secondaryCta.href}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-brand-card/90 text-brand-fg border border-brand-border hover:border-brand-accent hover:text-brand-accent font-medium text-sm sm:text-base rounded-full transition-colors backdrop-blur-sm"
          >
            {hero.secondaryCta.label}
          </Link>
        </motion.div>

        {/* Bandeau interactif de mise en valeur du double design */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.48 }}
          className="inline-flex flex-col sm:flex-row items-center gap-3.5 px-5 py-3 rounded-2xl sm:rounded-full bg-brand-card/85 border border-brand-border backdrop-blur-md shadow-sm"
        >
          <div className="flex items-center gap-2 text-xs text-brand-muted">
            <Palette
              size={15}
              aria-hidden="true"
              className="text-brand-accent shrink-0"
            />
            <span>
              Design actif :{" "}
              <strong className="text-brand-fg font-semibold">
                {activePreset.label}
              </strong>
              <span className="hidden md:inline">
                {" "}
                — {activePreset.tagline}
              </span>
            </span>
          </div>
          <DesignSwitcher layoutId="hero-design-pill" />
        </motion.div>
      </div>
    </section>
  );
}
