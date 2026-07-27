import type { Theme } from '../themes/types.ts';

/**
 * Timeline: horizontal timeline with date markers, content columns with a
 * dotted line, and a phase bar (chevrons) — the pattern from the
 * "3 Phase Horizontal Timeline Template" slide.
 *
 * Props:
 * - milestones: [{ period, year, title, bullets: [] }]
 * - phases: [{ label, span }]   // span = relative width (number of months covered)
 * - gradientColors: ['#...', '#...', '#...']  // optional, defaults to the theme
 */
interface Milestone {
  period: string;
  year: string;
  title: string;
  bullets?: string[];
}

interface Phase {
  label: string;
  span?: number;
}

interface TimelineProps {
  milestones?: Milestone[];
  phases?: Phase[];
  gradientColors?: string[];
  theme: Theme;
}

export function TimelineComponent({ milestones = [], phases = [], gradientColors, theme }: TimelineProps) {
  const colors =
    gradientColors && gradientColors.length > 0
      ? gradientColors
      : [theme.colors.secondary, theme.colors.primary, theme.colors.accent];

  const colorFor = (i: number) => colors[Math.min(i, colors.length - 1)];

  return (
    <div style={{ width: '100%' }}>
      {/* Top bar: date markers on a gradient strip */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          background: `linear-gradient(to right, ${colors.join(', ')})`,
          clipPath: 'polygon(0 0, calc(100% - 28px) 0, 100% 50%, calc(100% - 28px) 100%, 0 100%)',
          padding: '16px 44px 16px 22px',
        }}
      >
        {milestones.map((m, i) => (
          <div key={i} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span
              style={{
                width: 16,
                height: 16,
                borderRadius: '50%',
                background: '#ffffff',
                border: `3px solid ${colorFor(i)}`,
                flexShrink: 0,
              }}
            />
            <div style={{ color: '#ffffff', lineHeight: 1.15 }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 600, opacity: 0.9, letterSpacing: '0.02em' }}>
                {m.period}
              </div>
              <div style={{ fontSize: '0.92rem', fontWeight: 700 }}>{m.year}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Content columns, one per milestone, with a dotted line connecting to the bar */}
      <div style={{ display: 'flex' }}>
        {milestones.map((m, i) => (
          <div key={i} style={{ flex: 1, padding: '0 18px', minWidth: 0 }}>
            <div
              style={{
                width: 0,
                height: '24px',
                margin: '0 auto',
                borderLeft: `2px dotted ${colorFor(i)}`,
              }}
            />
            <div
              style={{
                fontWeight: 700,
                fontSize: '0.85rem',
                color: colorFor(i),
                margin: '0.4rem 0 0.5rem 0',
              }}
            >
              {m.title}
            </div>
            <ul style={{ margin: 0, paddingLeft: '0.9rem', fontSize: '0.68rem', color: '#4b5563', lineHeight: 1.45 }}>
              {(m.bullets || []).map((b, bi) => (
                <li key={bi} style={{ marginBottom: '0.35rem' }}>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar: phases, in interlocking chevron-style segments */}
      {phases.length > 0 && (
        <div style={{ display: 'flex', marginTop: '1.25rem', gap: '4px' }}>
          {phases.map((p, i) => (
            <div
              key={i}
              style={{
                flex: p.span || 1,
                background: colorFor(i),
                clipPath:
                  i === 0
                    ? 'polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%)'
                    : 'polygon(0 0, calc(100% - 22px) 0, 100% 50%, calc(100% - 22px) 100%, 0 100%, 22px 50%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '12px 22px 12px 30px',
              }}
            >
              <span style={{ color: '#ffffff', fontWeight: 700, fontSize: '0.85rem' }}>{p.label}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
