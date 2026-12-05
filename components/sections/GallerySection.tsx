"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  projectCategories,
  projectsData,
  projectsIntro,
  type ProjectCategory,
} from "@/data/projects";

interface GallerySectionProps {
  showFilters?: boolean;
  showViewAllLink?: boolean;
}

export default function GallerySection({
  showFilters = true,
  showViewAllLink = false,
}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("Tous");

  const filteredProjects =
    activeCategory === "Tous"
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projets"
      className="bg-brand-bg py-24 border-b border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent mb-3">
              {projectsIntro.eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-fg tracking-tight mb-4">
              {projectsIntro.title}
            </h2>
            <p className="text-brand-muted text-base sm:text-lg leading-relaxed">
              {projectsIntro.description}
            </p>
          </div>

          {showViewAllLink && (
            <Link
              href="/projets"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-accent hover:text-brand-accent-hover transition-colors shrink-0"
            >
              <span>Explorer tout le portfolio</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          )}
        </div>

        {/* Filtres par catégorie */}
        {showFilters && (
          <div
            role="tablist"
            aria-label="Filtrer les projets par catégorie"
            className="flex flex-wrap gap-2.5 mb-12"
          >
            {projectCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all border cursor-pointer",
                    isSelected
                      ? "bg-brand-btn-bg text-brand-btn-fg border-brand-btn-bg shadow-xs"
                      : "bg-brand-card text-brand-muted border-brand-border hover:text-brand-fg hover:border-brand-accent"
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Grille de projets */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="group rounded-2xl overflow-hidden bg-brand-card border border-brand-border hover:border-brand-accent/60 brand-card-interactive flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-brand-surface">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-brand-card/90 text-brand-accent border border-brand-border backdrop-blur-md">
                      {project.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-xs font-medium bg-[#0F172A]/85 text-[#F8FAFC] backdrop-blur-md">
                      {project.year}
                    </span>
                  </div>
                </div>

                <div className="p-7 flex flex-col flex-grow">
                  <p className="text-xs font-medium text-brand-muted mb-1.5">
                    {project.client}
                  </p>
                  <h3 className="font-heading text-2xl font-bold text-brand-fg mb-3 group-hover:text-brand-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-brand-muted text-sm leading-relaxed mb-5">
                    {project.summary}
                  </p>

                  <div className="mt-auto space-y-4 pt-4 border-t border-brand-border">
                    <p className="text-xs font-semibold text-brand-accent">
                      Résultat : {project.impact}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.deliverables.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-full text-xs bg-brand-surface text-brand-muted border border-brand-border"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
