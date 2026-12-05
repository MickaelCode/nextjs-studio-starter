"use client";

import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useDesign } from "@/components/providers/DesignProvider";
import type { DesignMode } from "@/config/theme";

interface DesignSwitcherProps {
  layoutId?: string;
  compact?: boolean;
  className?: string;
}

const options: {
  id: DesignMode;
  label: string;
  Icon: typeof Sun;
}[] = [
  { id: "editorial", label: "Éditorial", Icon: Sun },
  { id: "nocturne", label: "Nocturne", Icon: Moon },
];

export default function DesignSwitcher({
  layoutId = "design-switcher-pill",
  compact = false,
  className,
}: DesignSwitcherProps) {
  const { design, setDesign } = useDesign();

  return (
    <div
      role="group"
      aria-label="Choisir le design du site"
      className={cn(
        "relative inline-flex items-center p-1 rounded-full bg-brand-surface border border-brand-border shadow-xs",
        className
      )}
    >
      {options.map(({ id, label, Icon }) => {
        const isActive = design === id;

        return (
          <button
            key={id}
            type="button"
            onClick={() => setDesign(id)}
            aria-pressed={isActive}
            title={`Activer le design ${label}`}
            className={cn(
              "relative z-10 inline-flex items-center gap-1.5 rounded-full font-medium transition-colors cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent",
              compact ? "px-2.5 py-1.5 text-xs" : "px-3.5 py-1.5 text-xs",
              isActive
                ? "text-brand-btn-fg"
                : "text-brand-muted hover:text-brand-fg"
            )}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
                className="absolute inset-0 -z-10 rounded-full bg-brand-btn-bg shadow-sm"
              />
            )}
            <Icon size={13} aria-hidden="true" />
            <span className={compact ? "sr-only sm:not-sr-only" : undefined}>
              {label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
