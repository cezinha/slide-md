import type { ButtonHTMLAttributes, CSSProperties } from 'react';
import { useTheme } from '../themes/ThemeContext.tsx';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'style'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  style?: CSSProperties;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  disabled = false,
  style = {},
  ...props
}: ButtonProps) {
  const { theme } = useTheme();
  const variants: Record<ButtonVariant, { bg: string; text: string; border?: string }> = {
    primary: { bg: theme.colors.primary, text: '#ffffff' },
    secondary: { bg: theme.colors.secondary, text: '#ffffff' },
    outline: { bg: 'transparent', text: theme.colors.primary, border: `2px solid ${theme.colors.primary}` },
    ghost: { bg: 'rgba(255,255,255,0.1)', text: '#ffffff', border: '1px solid rgba(255,255,255,0.3)' },
  };
  const sizes: Record<ButtonSize, CSSProperties> = {
    sm: { padding: '0.375rem 0.75rem', fontSize: '0.875rem' },
    md: { padding: '0.5rem 1rem', fontSize: '1rem' },
    lg: { padding: '0.75rem 1.25rem', fontSize: '1rem' },
  };
  const v = variants[variant];
  const s = sizes[size];

  return (
    <button
      disabled={disabled}
      style={{
        backgroundColor: v.bg,
        color: v.text,
        border: v.border || 'none',
        borderRadius: '0.5rem',
        fontWeight: '600',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s',
        opacity: disabled ? 0.5 : 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.4rem',
        ...s,
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}
