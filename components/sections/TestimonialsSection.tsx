"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonialsData, testimonialsIntro } from "@/data/testimonials";

export default function TestimonialsSection() {
  return (
    <section
      id="temoignages"
      className="bg-brand-surface py-24 border-b border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent mb-3">
              {testimonialsIntro.eyebrow}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-brand-fg tracking-tight">
              {testimonialsIntro.title}
            </h2>
          </div>
          <span className="inline-flex items-center self-start md:self-auto px-3 py-1 rounded-full text-xs bg-brand-card text-brand-muted border border-brand-border">
            {testimonialsIntro.disclaimer}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonialsData.map((item, index) => (
            <motion.figure
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="flex flex-col justify-between p-7 rounded-2xl bg-brand-card border border-brand-border brand-card-interactive"
            >
              <div>
                <Quote
                  size={24}
                  aria-hidden="true"
                  className="text-brand-accent/70 mb-5"
                />
                <blockquote className="text-brand-fg/90 text-sm sm:text-base leading-relaxed mb-6">
                  « {item.quote} »
                </blockquote>
              </div>

              <figcaption className="pt-5 border-t border-brand-border">
                <div className="font-heading font-bold text-brand-fg text-base">
                  {item.author}
                </div>
                <div className="text-xs text-brand-muted mt-0.5">
                  {item.role} · {item.company}
                </div>
                <span className="inline-block mt-3 px-3 py-0.5 rounded-full text-[11px] font-semibold bg-brand-accent-soft text-brand-accent">
                  {item.projectType}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
