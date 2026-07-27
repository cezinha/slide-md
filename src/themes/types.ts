export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  border: string;
  text: { primary: string; secondary: string; tertiary: string };
}

export interface Theme {
  name: string;
  colors: ThemeColors;
}

export type ThemeName = 'light' | 'dark' | 'corporate';

// ============================================================================
// BRAND THEME (slide content — separate from the editor chrome theme above)
// ============================================================================
export interface VariantPalette {
  background: string;
  surface: string;
  border: string;
  text: { primary: string; secondary: string; tertiary: string };
}

export interface BrandTheme {
  name: string;
  // Stable identity colors (primary/secondary/accent/...), shared across
  // both variants — resolves named {background: <key>} metadata.
  brand: Record<string, string>;
  variants: {
    light: VariantPalette;
    dark: VariantPalette;
  };
}
