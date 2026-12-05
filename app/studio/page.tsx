import type { Metadata } from "next";
import StudioSection from "@/components/sections/StudioSection";
import TeamSection from "@/components/sections/TeamSection";
import StatsSection from "@/components/sections/StatsSection";
import CtaSection from "@/components/sections/CtaSection";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Le Studio & l'Équipe",
  description: `Découvrez la vision, les principes de travail et l'équipe fictive de ${siteConfig.brand.name}.`,
  alternates: {
    canonical: "/studio",
  },
};

export default function StudioPage() {
  return (
    <div className="pt-20 bg-brand-bg min-h-screen">
      <StudioSection />
      <TeamSection />
      <StatsSection />
      <CtaSection />
    </div>
  );
}
