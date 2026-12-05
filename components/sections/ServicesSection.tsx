"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { servicesData, servicesIntro } from "@/data/services";

interface ServicesSectionProps {
  detailed?: boolean;
}

export default function ServicesSection({
  detailed = false,
}: ServicesSectionProps) {
  return (
    <section
      id="services"
      className="bg-brand-bg py-24 relative z-10 border-b border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent mb-3">
              {servicesIntro.eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-fg tracking-tight mb-4">
              {servicesIntro.title}
            </h2>
            <p className="text-brand-muted text-base sm:text-lg leading-relaxed">
              {servicesIntro.description}
            </p>
          </div>
          {!detailed && (
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-accent hover:text-brand-accent-hover transition-colors shrink-0"
            >
              <span>Voir toutes nos offres</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {servicesData.map((service, index) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col rounded-2xl overflow-hidden bg-brand-card border border-brand-border hover:border-brand-accent/60 brand-card-interactive"
            >
              <div className="relative h-56 w-full overflow-hidden bg-brand-surface">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
              </div>

              <div className="p-7 flex flex-col flex-grow">
                <p className="text-xs font-semibold uppercase tracking-wider text-brand-accent mb-2">
                  {service.subtitle}
                </p>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-heading text-2xl font-bold text-brand-fg leading-snug">
                    {service.title}
                  </h3>
                  <ArrowUpRight
                    size={22}
                    aria-hidden="true"
                    className="text-brand-muted group-hover:text-brand-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1"
                  />
                </div>
                <p className="text-brand-muted text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                <ul className="mt-auto space-y-2.5 pt-5 border-t border-brand-border">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-brand-fg/90"
                    >
                      <Check
                        size={16}
                        aria-hidden="true"
                        className="text-brand-accent shrink-0 mt-0.5"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
