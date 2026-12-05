"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { studioData } from "@/data/team";

export default function StudioSection() {
  return (
    <section
      id="le-studio"
      className="bg-brand-bg pt-12 pb-24 border-b border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          {/* Colonne gauche sticky */}
          <div className="w-full lg:w-5/12 lg:sticky lg:top-28">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent mb-3">
                {studioData.eyebrow}
              </p>
              <h1 className="font-heading text-4xl sm:text-5xl font-bold text-brand-fg tracking-tight leading-tight mb-6">
                {studioData.title}
              </h1>
              <p className="text-brand-muted text-base sm:text-lg leading-relaxed mb-8">
                {studioData.lead}
              </p>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-card border border-brand-border text-xs font-medium text-brand-muted shadow-xs">
                <span className="w-2 h-2 rounded-full bg-brand-accent" />
                <span>
                  {siteConfig.brand.name} · {siteConfig.brand.location}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Colonne droite éditoriale */}
          <div className="w-full lg:w-7/12 space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border border-brand-border bg-brand-surface shadow-sm"
            >
              <Image
                src={studioData.spaceImage}
                alt={studioData.spaceImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
            </motion.div>

            <div className="space-y-5">
              {studioData.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-brand-muted text-base sm:text-lg leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="rounded-2xl bg-brand-card border border-brand-border p-7 sm:p-8 shadow-xs">
              <h2 className="font-heading text-xl font-bold text-brand-fg mb-6">
                {studioData.valuesTitle}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {studioData.values.map((value) => (
                  <li
                    key={value}
                    className="flex items-start gap-3 text-sm sm:text-base text-brand-fg/90"
                  >
                    <Check
                      size={18}
                      aria-hidden="true"
                      className="text-brand-accent shrink-0 mt-0.5"
                    />
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-btn-bg text-brand-btn-fg hover:bg-brand-btn-hover hover:text-brand-btn-hover-fg font-semibold rounded-full transition-colors"
              >
                <span>Découvrir nos services & formules</span>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
