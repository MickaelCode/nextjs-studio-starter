"use client";

import { motion } from "framer-motion";
import { homeData } from "@/data/home";

export default function StatsSection() {
  const { stats } = homeData;

  return (
    <section
      aria-label="Indicateurs de démonstration"
      className="bg-brand-surface border-y border-brand-border py-14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-8">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
            {stats.eyebrow}
          </span>
          <span className="inline-flex items-center self-start sm:self-auto px-3 py-1 rounded-full text-xs bg-brand-card text-brand-muted border border-brand-border">
            {stats.disclaimer}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.items.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              className="p-6 rounded-2xl bg-brand-card border border-brand-border brand-card-interactive"
            >
              <div className="font-heading text-3xl sm:text-4xl font-bold text-brand-fg mb-2">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-brand-accent mb-1">
                {stat.label}
              </div>
              <p className="text-xs text-brand-muted leading-relaxed">
                {stat.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
