import type { Theme, ThemeName } from './types.ts';

// ============================================================================
// DESIGN TOKENS & THEMES
// ============================================================================
export const themes: Record<ThemeName, Theme> = {
  light: {
    name: 'Light',
    colors: {
      primary: '#2563eb',
      secondary: '#7c3aed',
      accent: '#f59e0b',
      background: '#fafafa',
      surface: '#ffffff',
      border: '#e5e7eb',
      text: { primary: '#1f2937', secondary: '#6b7280', tertiary: '#9ca3af' },
    },
  },
  dark: {
    name: 'Dark',
    colors: {
      primary: '#3b82f6',
      secondary: '#8b5cf6',
      accent: '#fbbf24',
      background: '#0f172a',
      surface: '#1e293b',
      border: '#334155',
      text: { primary: '#f1f5f9', secondary: '#cbd5e1', tertiary: '#94a3b8' },
    },
  },
  corporate: {
    name: 'Corporate',
    colors: {
      primary: '#1e40af',
      secondary: '#065f46',
      accent: '#dc2626',
      background: '#f8fafc',
      surface: '#ffffff',
      border: '#cbd5e1',
      text: { primary: '#0f172a', secondary: '#475569', tertiary: '#78716c' },
    },
  },
};
