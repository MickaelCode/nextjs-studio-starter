"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { faqData, faqIntro } from "@/data/faq";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(faqData[0]?.id ?? null);

  return (
    <section
      id="faq"
      className="bg-brand-bg py-24 border-b border-brand-border"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand-accent mb-3">
            {faqIntro.eyebrow}
          </p>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-brand-fg tracking-tight mb-4">
            {faqIntro.title}
          </h2>
          <p className="text-brand-muted text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            {faqIntro.description}
          </p>
        </div>

        <div className="space-y-3.5">
          {faqData.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `${item.id}-panel`;

            return (
              <div
                key={item.id}
                className={cn(
                  "rounded-2xl border transition-all bg-brand-card",
                  isOpen
                    ? "border-brand-accent/60 shadow-sm shadow-brand-fg/5"
                    : "border-brand-border hover:border-brand-muted/50"
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-2xl"
                >
                  <span className="font-heading font-bold text-base sm:text-lg text-brand-fg">
                    {item.question}
                  </span>
                  <ChevronDown
                    size={20}
                    aria-hidden="true"
                    className={cn(
                      "text-brand-accent shrink-0 transition-transform duration-300",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm sm:text-base text-brand-muted leading-relaxed border-t border-brand-border pt-4">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
