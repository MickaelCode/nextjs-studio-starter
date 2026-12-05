"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { homeData } from "@/data/home";

export default function MethodSection() {
  const { method } = homeData;

  return (
    <section
      id="methode"
      className="bg-brand-surface py-24 relative border-b border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent mb-3">
            {method.eyebrow}
          </p>
          <motion.h2
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-fg tracking-tight mb-5"
          >
            {method.titlePrefix}{" "}
            <span className="text-brand-accent italic font-normal">
              {siteConfig.brand.name}
            </span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="w-16 h-0.5 bg-brand-accent mx-auto mb-6 rounded-full"
          />
          <p className="text-brand-muted text-base sm:text-lg leading-relaxed">
            {method.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {method.steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-brand-card border border-brand-border p-7 rounded-2xl hover:border-brand-accent/60 brand-card-interactive group flex flex-col"
            >
              <span className="text-xs font-semibold tracking-widest text-brand-accent bg-brand-accent-soft self-start px-3 py-1 rounded-full mb-5">
                {step.number}
              </span>
              <h3 className="font-heading text-xl font-bold text-brand-fg mb-3 group-hover:text-brand-accent transition-colors">
                {step.title}
              </h3>
              <p className="text-brand-muted text-sm leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
