import type { Metadata } from "next";
import GallerySection from "@/components/sections/GallerySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import CtaSection from "@/components/sections/CtaSection";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Projets & Études de cas",
  description: `Parcourez la galerie de projets fictifs de ${siteConfig.brand.name} : plateformes SaaS, e-commerce éditorial, branding et design systems.`,
  alternates: {
    canonical: "/projets",
  },
};

export default function ProjectsPage() {
  return (
    <div className="pt-20 bg-brand-bg min-h-screen">
      <GallerySection showFilters />
      <TestimonialsSection />
      <CtaSection />
    </div>
  );
}
