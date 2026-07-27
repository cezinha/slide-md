import { createContext, useContext, useState } from 'react';
import type { Dispatch, ReactNode, SetStateAction } from 'react';
import { themes } from './themes.ts';
import type { Theme, ThemeName } from './types.ts';

// ============================================================================
// THEME CONTEXT
// ============================================================================
interface ThemeContextValue {
  currentTheme: ThemeName;
  setCurrentTheme: Dispatch<SetStateAction<ThemeName>>;
  theme: Theme;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children, initialTheme = 'light' }: { children: ReactNode; initialTheme?: ThemeName }) {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>(initialTheme);
  const theme = themes[currentTheme];
  return <ThemeContext.Provider value={{ currentTheme, setCurrentTheme, theme }}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used inside a ThemeProvider');
  return context;
}
