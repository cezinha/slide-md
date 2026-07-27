import { COMPONENT_REGISTRY } from '../components/registry.ts';
import { SLIDE_PADDING_X, SLIDE_PADDING_Y } from './constants.ts';
import { ThemeDetector } from '../themes/ThemeDetector.ts';
import { DEFAULT_BRAND_THEME } from '../themes/brandThemes.ts';
import { FONT_HEADING } from '../themes/fonts.ts';
import type { Slide } from '../compiler/types.ts';
import type { ThemeColors } from '../themes/types.ts';

const HEADING_SIZES: Record<1 | 2 | 3, { fontSize: string; lineHeight: string }> = {
  1: { fontSize: '3.5rem', lineHeight: '1.1' },
  2: { fontSize: '2.5rem', lineHeight: '1.2' },
  3: { fontSize: '1.875rem', lineHeight: '1.3' },
};

// ============================================================================
// SLIDE RENDERER
// ============================================================================
export function SlideRenderer({ slide }: { slide: Slide }) {
  const metadata = slide.metadata;

  // Slide content colors come from the brand theme, with the variant
  // (light/dark) auto-detected per slide — independent from the editor's
  // own chrome theme (ThemeContext), which never enters slide content.
  const variant = ThemeDetector.detectVariant(metadata, DEFAULT_BRAND_THEME.brand);
  const colors: ThemeColors = {
    primary: DEFAULT_BRAND_THEME.brand.primary,
    secondary: DEFAULT_BRAND_THEME.brand.secondary,
    accent: DEFAULT_BRAND_THEME.brand.accent,
    ...DEFAULT_BRAND_THEME.variants[variant],
  };
  // Registry components (Timeline, ColumnTable, SidebarColumns) expect a
  // Theme-shaped prop ({name, colors}) — build it from the resolved colors
  // above so those components don't need any changes.
  const componentTheme = { name: DEFAULT_BRAND_THEME.name, colors };

  const bgColor = metadata.background
    ? (DEFAULT_BRAND_THEME.brand[metadata.background] ?? metadata.background)
    : colors.background;
  const isCenter = metadata.layout === 'center';

  return (
    <div
      style={{
        backgroundColor: bgColor,
        color: colors.text.primary,
        width: '100%',
        height: '100%',
        padding: `${SLIDE_PADDING_Y}px ${SLIDE_PADDING_X}px`,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: isCenter ? 'center' : 'flex-start',
        alignItems: isCenter ? 'center' : 'flex-start',
        textAlign: isCenter ? 'center' : 'left',
        boxSizing: 'border-box',
        transition: 'background-color 0.3s ease',
      }}
    >
      {slide.blocks.map((block, idx) => {
        switch (block.type) {
          case 'heading-1':
          case 'heading-2':
          case 'heading-3': {
            const level = Number(block.type.slice(-1)) as 1 | 2 | 3;
            const Component = `h${level}` as 'h1' | 'h2' | 'h3';
            return (
              <Component
                key={idx}
                style={{
                  ...HEADING_SIZES[level],
                  fontFamily: FONT_HEADING,
                  fontWeight: 600,
                  color: colors.text.primary,
                  margin: '0 0 1rem 0',
                }}
              >
                {block.content}
              </Component>
            );
          }
          case 'list':
            return (
              <ul
                key={idx}
                style={{ listStylePosition: 'inside', marginBottom: '1.5rem', paddingLeft: isCenter ? 0 : '2rem' }}
              >
                {block.items.map((item, i) => (
                  <li
                    key={i}
                    style={{
                      color: colors.text.secondary,
                      fontSize: '1.125rem',
                      lineHeight: '1.8',
                      marginBottom: '0.5rem',
                      marginLeft: '1rem',
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            );
          case 'paragraph':
            return (
              <p
                key={idx}
                style={{
                  color: colors.text.secondary,
                  fontSize: '1.125rem',
                  lineHeight: '1.6',
                  marginBottom: '1.5rem',
                  maxWidth: '70ch',
                }}
              >
                {block.content}
              </p>
            );
          case 'component': {
            const Component = COMPONENT_REGISTRY[block.component];
            if (!Component) {
              return (
                <div
                  key={idx}
                  style={{
                    alignSelf: 'stretch',
                    padding: '1rem',
                    marginBottom: '1rem',
                    border: '2px dashed #f87171',
                    borderRadius: '0.5rem',
                    color: '#b91c1c',
                    fontSize: '0.875rem',
                  }}
                >
                  Unknown component: "{block.component}". Check that it's registered in COMPONENT_REGISTRY.
                </div>
              );
            }
            const fillHeight = Boolean(Component.fillHeight);
            return (
              // alignSelf: stretch guarantees full width even inside slides
              // with {layout: center}, where the container uses align-items: center.
              // Components with fillHeight (e.g. SidebarColumns) grow via
              // flex to occupy the slide's entire remaining height — needed
              // for background panels that "bleed" to the canvas edge.
              <div
                key={idx}
                style={{
                  alignSelf: 'stretch',
                  width: '100%',
                  marginBottom: fillHeight ? 0 : '1rem',
                  flex: fillHeight ? '1 1 auto' : '0 0 auto',
                  minHeight: 0,
                }}
              >
                <Component {...block.props} theme={componentTheme} />
              </div>
            );
          }
          case 'component-error':
            return (
              <div
                key={idx}
                style={{
                  alignSelf: 'stretch',
                  padding: '1rem',
                  marginBottom: '1rem',
                  border: '2px dashed #f87171',
                  borderRadius: '0.5rem',
                  color: '#b91c1c',
                  fontSize: '0.875rem',
                  fontFamily: 'Monaco, monospace',
                }}
              >
                ⚠ {block.message}
              </div>
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
