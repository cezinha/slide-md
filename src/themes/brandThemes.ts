import { themes } from './themes.ts';
import type { BrandTheme } from './types.ts';

// ============================================================================
// BRAND THEMES
// ============================================================================
// The brand theme drives slide *content* colors (background/text per light or
// dark variant, auto-detected per slide by ThemeDetector) — independent from
// the editor chrome theme in themes.ts/ThemeContext. Built by reusing the
// existing light/dark preset values, so no new colors are invented here.
export const DEFAULT_BRAND_THEME: BrandTheme = {
  name: 'Default',
  brand: {
    primary: themes.light.colors.primary,
    secondary: themes.light.colors.secondary,
    accent: themes.light.colors.accent,
  },
  variants: {
    light: {
      background: themes.light.colors.background,
      surface: themes.light.colors.surface,
      border: themes.light.colors.border,
      text: themes.light.colors.text,
    },
    dark: {
      background: themes.dark.colors.background,
      surface: themes.dark.colors.surface,
      border: themes.dark.colors.border,
      text: themes.dark.colors.text,
    },
  },
};
