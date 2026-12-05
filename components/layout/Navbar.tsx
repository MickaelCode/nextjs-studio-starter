"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import DesignSwitcher from "@/components/ui/DesignSwitcher";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <motion.header
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b",
        isScrolled || isMobileMenuOpen
          ? "bg-brand-bg/90 backdrop-blur-md border-brand-border py-3.5 shadow-sm"
          : "bg-brand-bg/70 backdrop-blur-sm border-transparent py-5"
      )}
    >
      <nav
        aria-label="Navigation principale"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-4"
      >
        <Link
          href="/"
          onClick={() => setIsMobileMenuOpen(false)}
          className="inline-flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent rounded-md shrink-0"
        >
          <span className="w-8 h-8 rounded-lg bg-[#0F172A] border border-brand-border flex items-center justify-center group-hover:border-brand-accent transition-colors">
            <svg
              width="17"
              height="17"
              viewBox="0 0 64 64"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M16 48V16H23.5L40.5 37.8V16H48V48H40.8L23.5 25.8V48H16Z"
                fill="#F7F8FA"
              />
              <circle cx="48" cy="16" r="5" fill="#2DD4BF" />
            </svg>
          </span>
          <span className="text-lg font-heading font-bold tracking-tight text-brand-fg">
            <span>{siteConfig.brand.primary}</span>{" "}
            <span className="text-brand-accent font-normal italic">
              {siteConfig.brand.secondary}
            </span>
          </span>
        </Link>

        {/* Navigation Desktop */}
        <div className="hidden lg:flex items-center gap-7">
          {siteConfig.navigation.main.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname?.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors relative py-1",
                  isActive
                    ? "text-brand-fg"
                    : "text-brand-muted hover:text-brand-fg"
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-brand-accent rounded-full" />
                )}
              </Link>
            );
          })}
        </div>

        {/* Actions Desktop : Switcher 2 designs + CTA */}
        <div className="hidden lg:flex items-center gap-3.5 shrink-0">
          <DesignSwitcher layoutId="navbar-design-pill" />
          <Link
            href={siteConfig.navigation.cta.href}
            className="px-5 py-2.5 bg-brand-btn-bg text-brand-btn-fg hover:bg-brand-btn-hover hover:text-brand-btn-hover-fg font-semibold text-sm transition-colors rounded-full"
          >
            {siteConfig.navigation.cta.label}
          </Link>
        </div>

        {/* Actions Mobile / Tablette : Switcher compact + Menu */}
        <div className="flex lg:hidden items-center gap-2.5">
          <DesignSwitcher layoutId="mobile-topbar-design-pill" compact />
          <button
            type="button"
            className="text-brand-fg p-2 rounded-lg border border-brand-border bg-brand-card hover:border-brand-accent transition-colors"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Menu Mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-brand-bg border-t border-brand-border"
          >
            <div className="px-6 py-8 flex flex-col gap-5">
              {siteConfig.navigation.main.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname?.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={cn(
                      "text-xl font-heading font-semibold transition-colors",
                      isActive
                        ? "text-brand-accent"
                        : "text-brand-fg hover:text-brand-accent"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <div className="pt-2 flex items-center justify-between border-t border-brand-border">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-muted">
                  Ambiance visuelle
                </span>
                <DesignSwitcher layoutId="mobile-drawer-design-pill" />
              </div>

              <Link
                href={siteConfig.navigation.cta.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-1 px-6 py-3.5 bg-brand-btn-bg text-brand-btn-fg hover:bg-brand-btn-hover hover:text-brand-btn-hover-fg font-semibold text-center rounded-full transition-colors"
              >
                {siteConfig.navigation.cta.label}
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
