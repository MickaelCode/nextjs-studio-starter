import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { themeConfig } from "@/config/theme";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
    short_name: siteConfig.brand.name,
    description: siteConfig.seo.description,
    start_url: "/",
    display: "standalone",
    background_color: themeConfig.colors.background,
    theme_color: themeConfig.colors.background,
    icons: [
      {
        src: "/images/brand/nova-mark.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
