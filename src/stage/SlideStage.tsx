import { useEffect, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import { SLIDE_WIDTH, SLIDE_HEIGHT } from './constants.ts';

/**
 * Measures the available container and computes the scale factor needed
 * for the SLIDE_WIDTH x SLIDE_HEIGHT canvas to fit entirely, uncropped.
 */
function useStageScale(containerRef: RefObject<HTMLDivElement | null>) {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const computeScale = () => {
      const { clientWidth, clientHeight } = el;
      if (!clientWidth || !clientHeight) return;
      const nextScale = Math.min(clientWidth / SLIDE_WIDTH, clientHeight / SLIDE_HEIGHT);
      setScale(nextScale);
    };

    computeScale();

    const resizeObserver = new ResizeObserver(computeScale);
    resizeObserver.observe(el);
    window.addEventListener('resize', computeScale);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', computeScale);
    };
  }, [containerRef]);

  return scale;
}

/**
 * SlideStage: fills 100% of its parent's space, paints everything black,
 * and centers a fixed 16:9-ratio canvas inside it. Any leftover area
 * (letterbox) stays black — only the slide's own area gets the
 * background color from the theme/metadata.
 */
export function SlideStage({ children }: { children: ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scale = useStageScale(containerRef);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: '#000000',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: `${SLIDE_WIDTH}px`,
          height: `${SLIDE_HEIGHT}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
          flexShrink: 0,
          overflow: 'hidden',
        }}
      >
        {children}
      </div>
    </div>
  );
}
