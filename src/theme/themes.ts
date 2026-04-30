export type ThemeId = "night" | "desert" | "garden" | "bloom" | "ivory" | "mauve";

export interface ThemeMeta {
  id: ThemeId;
  label: string;
  tagline: string;
  preview: [string, string, string]; // for swatches (raw hex for previews only)
  isLight?: boolean;
}

export const THEMES: ThemeMeta[] = [
  { id: "night",  label: "Night Sky",   tagline: "Calm navy under stars",     preview: ["#0b1424", "#162a44", "#7eb8f7"] },
  { id: "desert", label: "Desert Gold", tagline: "Warm ink and gold leaf",    preview: ["#1a1208", "#3d2e10", "#e8cc80"] },
  { id: "garden", label: "Garden",      tagline: "Forest green & sage",       preview: ["#0f1f14", "#1e3d26", "#7dd4a0"] },
  { id: "bloom",  label: "Rose Bloom",  tagline: "Plum with dusty rose",      preview: ["#2a0d0d", "#581a1a", "#f4a4a4"] },
  { id: "ivory",  label: "Ivory",       tagline: "Cream paper, dark gold",    preview: ["#faf6ee", "#e8dcc8", "#8b6914"], isLight: true },
  { id: "mauve",  label: "Mauve Dusk",  tagline: "Aubergine & lavender",      preview: ["#1e0d2e", "#3b1a58", "#c8a4f8"] },
];
