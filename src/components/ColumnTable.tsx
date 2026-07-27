import { TABLE_ICON_REGISTRY } from '../ui/icons.tsx';
import type { Theme } from '../themes/types.ts';

/**
 * ColumnTable: column grid with a circular icon + colored header per
 * column, and content rows with alternating stripes (zebra striping) —
 * a common pattern in "N-step process", comparison, RACI, etc. templates.
 *
 * Props:
 * - columns: [{ icon, label, color }]
 *     icon  = TABLE_ICON_REGISTRY key ('alert' | 'rocket' | 'shuffle' | 'megaphone' | 'user')
 *     label = that column's header text
 *     color = that column's header background color
 * - rows: [[cell, cell, ...], ...]   // each row = 1 value per column
 * - iconBackground: icon circles' background color (optional; default = theme.colors.text.primary)
 */
interface TableColumn {
  icon: string;
  label: string;
  color?: string;
}

interface ColumnTableProps {
  columns?: TableColumn[];
  rows?: string[][];
  iconBackground?: string;
  theme: Theme;
}

export function ColumnTableComponent({ columns = [], rows = [], iconBackground, theme }: ColumnTableProps) {
  const iconBg = iconBackground || theme.colors.text.primary;
  const stripeColors = ['#ffffff', '#f3f4f6'];

  return (
    <div style={{ width: '100%' }}>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns.length}, 1fr)`, gap: '6px' }}>
        {/* Icon row */}
        {columns.map((col, i) => {
          const Icon = TABLE_ICON_REGISTRY[col.icon as keyof typeof TABLE_ICON_REGISTRY];
          return (
            <div key={`icon-${i}`} style={{ display: 'flex', justifyContent: 'center', paddingBottom: '10px' }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: '50%',
                  background: iconBg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#ffffff',
                  flexShrink: 0,
                }}
              >
                {Icon ? <Icon /> : null}
              </div>
            </div>
          );
        })}

        {/* Colored headers, one per column */}
        {columns.map((col, i) => (
          <div
            key={`header-${i}`}
            style={{
              background: col.color || theme.colors.primary,
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.82rem',
              textAlign: 'center',
              padding: '14px 10px',
              borderRadius: '6px 6px 0 0',
            }}
          >
            {col.label}
          </div>
        ))}

        {/* Content rows, with a full-row stripe (zebra) */}
        {rows.map((row, rowIndex) =>
          row.map((cell, colIndex) => (
            <div
              key={`cell-${rowIndex}-${colIndex}`}
              style={{
                background: stripeColors[rowIndex % 2],
                color: '#4b5563',
                fontSize: '0.66rem',
                textAlign: 'center',
                lineHeight: 1.5,
                padding: '12px 10px',
                borderRadius: rowIndex === rows.length - 1 ? '0 0 6px 6px' : '0',
              }}
            >
              {cell}
            </div>
          )),
        )}
      </div>
    </div>
  );
}
