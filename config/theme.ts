/**
 * Configuration centralisée des deux designs du template NOVA Studio.
 *
 * Les variables CSS correspondantes sont déclarées dans `app/globals.css`
 * sous `[data-design="editorial"]` et `[data-design="nocturne"]`.
 */

export type DesignMode = "editorial" | "nocturne";

export const DEFAULT_DESIGN: DesignMode = "editorial";
export const DESIGN_STORAGE_KEY = "nova-studio-design";

export const designPresets = {
  editorial: {
    id: "editorial" as const,
    label: "Éditorial",
    tagline: "Clair architectural · Porcelaine, Ardoise & Pétrole",
    colors: {
      background: "#F7F8FA",
      surface: "#EEF2F6",
      card: "#FFFFFF",
      border: "#DCE3EC",
      foreground: "#0F172A",
      muted: "#475569",
      accent: "#0F766E",
    },
  },
  nocturne: {
    id: "nocturne" as const,
    label: "Nocturne",
    tagline: "Sombre immersif · Obsidian, Verre fumé & Émeraude-Glacier",
    colors: {
      background: "#070B14",
      surface: "#0D1424",
      card: "#111B2E",
      border: "#1F2F4A",
      foreground: "#F8FAFC",
      muted: "#94A3B8",
      accent: "#2DD4BF",
    },
  },
} as const;

export const themeConfig = {
  defaultDesign: DEFAULT_DESIGN,
  colors: designPresets[DEFAULT_DESIGN].colors,
  presets: designPresets,
} as const;

export type ThemeConfig = typeof themeConfig;
