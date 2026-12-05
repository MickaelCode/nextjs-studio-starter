import type { Metadata } from "next";
import ServicesSection from "@/components/sections/ServicesSection";
import PricingSection from "@/components/sections/PricingSection";
import RoadmapSection from "@/components/sections/RoadmapSection";
import FaqSection from "@/components/sections/FaqSection";
import CtaSection from "@/components/sections/CtaSection";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Services, Tarifs & Méthode",
  description: `Identité de marque, sites Next.js, design systems et formules indicatives de ${siteConfig.brand.name}.`,
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="pt-20 bg-brand-bg min-h-screen">
      <ServicesSection detailed />
      <PricingSection />
      <RoadmapSection />
      <FaqSection />
      <CtaSection />
    </div>
  );
}
