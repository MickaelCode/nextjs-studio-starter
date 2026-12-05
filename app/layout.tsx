import type { Metadata, Viewport } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { DesignProvider } from "@/components/providers/DesignProvider";
import { siteConfig } from "@/config/site";
import {
  DEFAULT_DESIGN,
  DESIGN_STORAGE_KEY,
  themeConfig,
} from "@/config/theme";
import "./globals.css";

const defaultTitle = `${siteConfig.brand.name} | ${siteConfig.seo.titleSuffix}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description: siteConfig.seo.description,
  keywords: [...siteConfig.seo.keywords],
  authors: [{ name: siteConfig.brand.name, url: siteConfig.url }],
  creator: siteConfig.brand.name,
  publisher: siteConfig.brand.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: defaultTitle,
    description: siteConfig.seo.description,
    url: siteConfig.url,
    siteName: siteConfig.brand.name,
    locale: siteConfig.locale,
    type: "website",
    images: [
      {
        url: siteConfig.seo.ogImage,
        width: 1200,
        height: 675,
        alt: `${siteConfig.brand.name} — ${siteConfig.brand.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.seo.description,
    creator: siteConfig.seo.twitterHandle,
    images: [siteConfig.seo.ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: themeConfig.colors.background,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: siteConfig.brand.name,
      url: siteConfig.url,
      description: siteConfig.brand.shortDescription,
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phone,
      sameAs: siteConfig.socials.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      name: siteConfig.brand.name,
      url: siteConfig.url,
      inLanguage: siteConfig.language,
      description: siteConfig.seo.description,
    },
  ],
};

/** Script minimal exécuté avant hydratation pour éviter tout flash visuel entre les deux designs. */
const designInitScript = `(function(){try{var k=${JSON.stringify(
  DESIGN_STORAGE_KEY
)};var s=window.localStorage.getItem(k);var m=s==="nocturne"?"nocturne":"editorial";document.documentElement.dataset.design=m;}catch(e){document.documentElement.dataset.design=${JSON.stringify(
  DEFAULT_DESIGN
)};}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={siteConfig.language}
      data-design={DEFAULT_DESIGN}
      suppressHydrationWarning
      className="antialiased scroll-smooth"
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: designInitScript }} />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-brand-bg text-brand-fg flex flex-col font-sans"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <DesignProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </DesignProvider>
      </body>
    </html>
  );
}
