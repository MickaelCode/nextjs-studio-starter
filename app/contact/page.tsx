import type { Metadata } from "next";
import ContactSection from "@/components/sections/ContactSection";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contactez ${siteConfig.brand.name} via le formulaire de démonstration ou consultez nos coordonnées fictives.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-20 bg-brand-bg min-h-screen">
      <ContactSection />
    </div>
  );
}
