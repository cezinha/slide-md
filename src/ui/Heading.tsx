import React from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { useTheme } from '../themes/ThemeContext.tsx';
import { FONT_HEADING } from '../themes/fonts.ts';

type HeadingLevel = 1 | 2 | 3;

interface HeadingProps {
  level?: HeadingLevel;
  children?: ReactNode;
  style?: CSSProperties;
}

export function Heading({ level = 1, children, style = {} }: HeadingProps) {
  const { theme } = useTheme();
  const Component = `h${level}` as keyof JSX.IntrinsicElements;
  // All levels use Fraunces, semi bold (600) — only the size/line-height
  // varies per level, to keep the visual hierarchy.
  const sizes: Record<HeadingLevel, CSSProperties> = {
    1: { fontSize: '3.5rem', lineHeight: '1.1' },
    2: { fontSize: '2.5rem', lineHeight: '1.2' },
    3: { fontSize: '1.875rem', lineHeight: '1.3' },
  };
  return React.createElement(Component, {
    style: {
      ...sizes[level],
      fontFamily: FONT_HEADING,
      fontWeight: 600,
      color: theme.colors.text.primary,
      margin: '0 0 1rem 0',
      ...style,
    },
    children,
  });
}
