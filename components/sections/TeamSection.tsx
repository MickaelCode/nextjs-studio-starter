"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, User } from "lucide-react";
import { siteConfig } from "@/config/site";
import { studioData } from "@/data/team";

export default function TeamSection() {
  const { founder, teamIntro, teamMembers } = studioData;

  return (
    <section
      id="equipe"
      className="bg-brand-surface py-24 border-b border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        {/* Mise en avant du fondateur fictif */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative aspect-[3/4] w-full max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden border border-brand-border bg-brand-card shadow-md"
          >
            {founder.image ? (
              <Image
                src={founder.image}
                alt={founder.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover object-top"
              />
            ) : (
              <div className="relative h-full w-full flex flex-col justify-between p-8 bg-brand-cta-bg text-brand-cta-fg">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 brand-dot-grid opacity-30"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-brand-accent/25 blur-3xl"
                />

                <div className="relative z-10 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-brand-cta-eyebrow">
                  <span>{siteConfig.brand.name}</span>
                  <span>Direction</span>
                </div>

                <div className="relative z-10 flex flex-col items-center text-center my-auto py-8">
                  <div className="w-28 h-28 rounded-full border border-brand-accent/40 bg-brand-accent/15 flex items-center justify-center mb-6 shadow-lg">
                    <span className="font-heading text-4xl font-bold text-brand-cta-fg tracking-tight">
                      {founder.initials}
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs text-brand-cta-muted mb-3">
                    <User size={13} aria-hidden="true" />
                    <span>Portrait à insérer (3:4)</span>
                  </div>
                  <p className="font-heading text-2xl font-bold text-brand-cta-fg">
                    {founder.name}
                  </p>
                  <p className="text-sm text-brand-cta-muted mt-1">
                    {founder.role}
                  </p>
                </div>

                <div className="relative z-10 pt-4 border-t border-white/10 text-[11px] text-brand-cta-muted/85 text-center">
                  Remplacez <code className="text-brand-cta-eyebrow">founder.image</code>{" "}
                  dans <code className="text-brand-cta-eyebrow">data/team.ts</code>
                </div>
              </div>
            )}
          </motion.div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent">
              {founder.eyebrow}
            </p>
            <div>
              <h2 className="font-heading text-3xl sm:text-5xl font-bold text-brand-fg tracking-tight mb-2">
                {founder.name}
              </h2>
              <p className="text-sm sm:text-base font-semibold text-brand-accent">
                {founder.role}
              </p>
            </div>

            <blockquote className="border-l-2 border-brand-accent pl-5 py-1 text-lg sm:text-xl text-brand-fg font-heading italic leading-relaxed">
              « {founder.quote} »
            </blockquote>

            <div className="space-y-4">
              {founder.bio.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-brand-muted text-base leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-btn-bg text-brand-btn-fg hover:bg-brand-btn-hover hover:text-brand-btn-hover-fg font-semibold text-sm rounded-full transition-colors"
              >
                <span>Échanger sur votre projet</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        {/* Cartes de l'équipe noyau */}
        <div>
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent mb-2">
              {teamIntro.eyebrow}
            </p>
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-brand-fg">
              {teamIntro.title}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="p-7 rounded-2xl bg-brand-card border border-brand-border brand-card-interactive flex flex-col"
              >
                <div className="w-12 h-12 rounded-xl bg-brand-accent-soft text-brand-accent font-heading font-bold flex items-center justify-center mb-5">
                  {member.initials}
                </div>
                <h4 className="font-heading text-xl font-bold text-brand-fg">
                  {member.name}
                </h4>
                <p className="text-sm font-semibold text-brand-accent mt-1 mb-3">
                  {member.role}
                </p>
                <p className="text-xs uppercase tracking-wider text-brand-muted mb-3">
                  {member.specialty}
                </p>
                <p className="text-sm text-brand-muted leading-relaxed mt-auto">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
