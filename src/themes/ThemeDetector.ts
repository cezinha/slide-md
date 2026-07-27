import type { SlideMetadata } from '../compiler/types.ts';

export type SlideVariant = 'light' | 'dark';

// ============================================================================
// THEME DETECTOR
// ============================================================================
export class ThemeDetector {
  // Perceived-brightness luminance (ITU-R BT.601), not WCAG relative luminance.
  static isLightColor(hexColor: string | undefined): boolean {
    if (!hexColor || !hexColor.startsWith('#')) return true;

    const rgb = parseInt(hexColor.slice(1), 16);
    const r = (rgb >> 16) & 255;
    const g = (rgb >> 8) & 255;
    const b = rgb & 255;

    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance > 0.5;
  }

  static detectVariant(metadata: SlideMetadata, brand: Record<string, string>): SlideVariant {
    // Priority 1: explicit {variant: light|dark}. 'auto' (or omitted) falls through.
    if (metadata.variant === 'light' || metadata.variant === 'dark') {
      return metadata.variant;
    }

    // Priority 2: detect from {background: ...} — named brand color or literal hex.
    if (metadata.background) {
      const color = brand[metadata.background] ?? metadata.background;
      return this.isLightColor(color) ? 'light' : 'dark';
    }

    // Priority 3: default.
    return 'light';
  }
}
