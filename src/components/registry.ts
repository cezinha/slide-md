import type { ComponentType } from 'react';
import { TimelineComponent } from './Timeline.tsx';
import { ColumnTableComponent } from './ColumnTable.tsx';
import { SidebarColumnsComponent } from './SidebarColumns.tsx';

/**
 * Catalog of components available in the editor. To add a new component
 * to the design system:
 *   1. Write the React component (receives the block's JSON props + `theme`)
 *   2. Register it here: `name: Component`
 *   3. Use it in the markup: ```component:name  { ...props... }  ```
 */
// Each entry has its own prop shape (Timeline/ColumnTable/SidebarColumns); unified only here.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const COMPONENT_REGISTRY: Record<string, ComponentType<any> & { fillHeight?: boolean }> = {
  timeline: TimelineComponent,
  columnTable: ColumnTableComponent,
  sidebarColumns: SidebarColumnsComponent,
};
