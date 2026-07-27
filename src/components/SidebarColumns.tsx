import { Heading } from '../ui/Heading.tsx';
import { SLIDE_WIDTH, SLIDE_PADDING_X, SLIDE_PADDING_Y } from '../stage/constants.ts';
import type { Theme } from '../themes/types.ts';

/**
 * SidebarColumns: gray background panel occupying the left 30% of the
 * ENTIRE SLIDE (not a box with padding — the gray literally reaches the
 * slide's edge, on top, bottom, and left). In the remaining 70%: title
 * at the top, with the content subtitle right below it. Slide pattern
 * "highlighted summary + detail".
 *
 * IMPORTANT: since the gray panel needs to reach the slide's actual edge
 * (outside SlideRenderer's padding) and the height needs to fill the
 * whole slide, this component must be used ALONE on the slide — without
 * an external `#` title before it (the title is already embedded via the
 * `title` prop).
 *
 * Props:
 * - title: string (optional) — title, rendered via the design system (Fraunces 600)
 * - sidebar: { subtitle, bullets: [] }        // left zone (30% of the slide, over the gray background)
 * - content: { subtitle, text, bullets: [] }  // right zone (70%, no background), title sits here at the top
 * - sidebarBackground: gray panel color (optional, default '#EAECEF')
 *
 * Font sizes: the title uses 2.5rem (same size as Heading level 2).
 * The sidebar subtitle is 60% of that size; the content subtitle is 75%.
 */
interface SidebarSection {
  subtitle?: string;
  bullets?: string[];
}

interface ContentSection {
  subtitle?: string;
  text?: string;
  bullets?: string[];
}

interface SidebarColumnsProps {
  title?: string;
  sidebar?: SidebarSection;
  content?: ContentSection;
  sidebarBackground?: string;
  theme: Theme;
}

export function SidebarColumnsComponent({
  title,
  sidebar = {},
  content = {},
  sidebarBackground,
  theme,
}: SidebarColumnsProps) {
  const TITLE_SIZE_REM = 2.5; // same value used by Heading level 2
  const sidebarSubtitleSize = `${TITLE_SIZE_REM * 0.6}rem`; // 60% of the title
  const contentSubtitleSize = `${TITLE_SIZE_REM * 0.75}rem`; // 75% of the title

  // Gray panel width = 30% of the TOTAL SLIDE WIDTH (not of the area
  // that already has padding subtracted). The sidebar's text zone stays
  // aligned to the same left margin as the rest of the content
  // (SLIDE_PADDING_X), so its usable width is the panel width minus that
  // padding.
  const sidebarPanelWidth = SLIDE_WIDTH * 0.3; // px, measured from the slide's actual edge
  const sidebarTextZoneWidth = sidebarPanelWidth - SLIDE_PADDING_X; // px, within the padded area

  const bulletListStyle = { margin: 0, paddingLeft: '1.1rem' };
  const bulletItemStyle = {
    fontSize: '0.85rem',
    color: theme.colors.text.secondary,
    lineHeight: 1.6,
    marginBottom: '0.5rem',
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      {/* Background panel: bleeds outside the slide's padding until it
          literally reaches the 1280x720 canvas edge — on top, bottom,
          and left — occupying 30% of the slide's TOTAL width. */}
      <div
        style={{
          position: 'absolute',
          top: -SLIDE_PADDING_Y,
          bottom: -SLIDE_PADDING_Y,
          left: -SLIDE_PADDING_X,
          width: `${sidebarPanelWidth}px`,
          background: sidebarBackground || '#EAECEF',
          zIndex: 0,
        }}
      />

      {/* Foreground content, above the panel */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', height: '100%' }}>
        {/* Left zone — text over the gray panel, aligned to the same
            left margin as the rest of the slide */}
        <div
          style={{
            flex: `0 0 ${sidebarTextZoneWidth}px`,
            maxWidth: `${sidebarTextZoneWidth}px`,
            boxSizing: 'border-box',
            paddingRight: '1.5rem',
          }}
        >
          {sidebar.subtitle && (
            <div
              style={{
                fontWeight: 700,
                fontSize: sidebarSubtitleSize,
                color: theme.colors.text.primary,
                marginBottom: '0.9rem',
                lineHeight: 1.2,
              }}
            >
              {sidebar.subtitle}
            </div>
          )}
          {sidebar.bullets && sidebar.bullets.length > 0 && (
            <ul style={bulletListStyle}>
              {sidebar.bullets.map((b, i) => (
                <li key={i} style={bulletItemStyle}>
                  {b}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Right zone — title at the top, then subtitle + text + bullets, no background */}
        <div style={{ flex: '1 1 auto', minWidth: 0, boxSizing: 'border-box', paddingLeft: '2rem' }}>
          {title && (
            <Heading level={2} style={{ marginBottom: '1.5rem' }}>
              {title}
            </Heading>
          )}
          {content.subtitle && (
            <div
              style={{
                fontWeight: 700,
                fontSize: contentSubtitleSize,
                color: theme.colors.text.primary,
                marginBottom: '0.9rem',
                lineHeight: 1.2,
              }}
            >
              {content.subtitle}
            </div>
          )}
          {content.text && (
            <p
              style={{
                fontSize: '0.9rem',
                color: theme.colors.text.secondary,
                lineHeight: 1.6,
                marginBottom: '0.9rem',
              }}
            >
              {content.text}
            </p>
          )}
          {content.bullets && content.bullets.length > 0 && (
            <ul style={bulletListStyle}>
              {content.bullets.map((b, i) => (
                <li key={i} style={bulletItemStyle}>
                  {b}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
// Signals to SlideRenderer that this component should fill the slide's
// entire available height (needed for the background panel to work).
SidebarColumnsComponent.fillHeight = true;
