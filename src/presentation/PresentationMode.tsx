import { useState, useRef, useCallback, useEffect } from 'react';
import type { Dispatch, MouseEvent, SetStateAction } from 'react';
import { useTheme } from '../themes/ThemeContext.tsx';
import { Button } from '../ui/Button.tsx';
import { IconExit, IconChevronLeft, IconChevronRight } from '../ui/icons.tsx';
import { SlideStage } from '../stage/SlideStage.tsx';
import { SlideRenderer } from '../stage/SlideRenderer.tsx';
import { requestFullscreenCompat, exitFullscreenCompat, isFullscreenActive } from './fullscreen.ts';
import type { Slide } from '../compiler/types.ts';

// ============================================================================
// PRESENTATION MODE (fullscreen, overlay controls on hover)
// ============================================================================
interface PresentationModeProps {
  slides: Slide[];
  currentSlide: number;
  onNext: () => void;
  onPrev: () => void;
  onExit: () => void;
  setCurrentSlide: Dispatch<SetStateAction<number>>;
}

export function PresentationMode({
  slides,
  currentSlide,
  onNext,
  onPrev,
  onExit,
  setCurrentSlide,
}: PresentationModeProps) {
  const { theme } = useTheme();
  const [showOverlay, setShowOverlay] = useState(true);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const scheduleHide = useCallback(() => {
    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    hideTimeoutRef.current = setTimeout(() => setShowOverlay(false), 2200);
  }, []);

  // Shows the overlay on real mouse movement; hides it after inactivity.
  // We use a distance threshold to ignore mouse/trackpad micro-jitter
  // (which fires "mousemove" continuously even with the hand practically
  // still, which would make the overlay never disappear).
  useEffect(() => {
    const MOVEMENT_THRESHOLD = 4; // px
    const lastPos: { x: number | null; y: number | null } = { x: null, y: null };

    const handleMouseMove = (e: globalThis.MouseEvent) => {
      if (lastPos.x !== null && lastPos.y !== null) {
        const dx = e.clientX - lastPos.x;
        const dy = e.clientY - lastPos.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < MOVEMENT_THRESHOLD) {
          return; // insignificant movement, ignore
        }
      }
      lastPos.x = e.clientX;
      lastPos.y = e.clientY;

      setShowOverlay((prev) => (prev ? prev : true));
      scheduleHide();
    };

    window.addEventListener('mousemove', handleMouseMove);
    scheduleHide(); // hide initially after a few seconds

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    };
  }, [scheduleHide]);

  // Exits presentation mode: releases browser fullscreen and notifies the parent.
  const handleExit = useCallback(() => {
    if (isFullscreenActive()) {
      exitFullscreenCompat().catch(() => {});
    }
    onExit();
  }, [onExit]);

  // Keyboard navigation: arrows + Esc to exit
  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        onNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        onPrev();
      } else if (e.key === 'Escape') {
        handleExit();
      } else if (e.key === 'Home') {
        setCurrentSlide(0);
      } else if (e.key === 'End') {
        setCurrentSlide(slides.length - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNext, onPrev, handleExit, setCurrentSlide, slides.length]);

  // Fallback: guarantees fullscreen even if the original click (on the
  // "Present" button) failed to trigger the API — for example, if this
  // component gets mounted programmatically without a direct user gesture.
  useEffect(() => {
    if (!isFullscreenActive()) {
      requestFullscreenCompat(document.documentElement).catch(() => {});
    }
  }, []);

  // Keeps the state synced if the user exits fullscreen from outside
  // (the browser's native Esc, F11, system gesture, etc.)
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!isFullscreenActive()) {
        onExit();
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, [onExit]);

  const progress = ((currentSlide + 1) / slides.length) * 100;

  return (
    <div
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        backgroundColor: theme.colors.background,
        cursor: showOverlay ? 'default' : 'none',
      }}
      onClick={(e: MouseEvent<HTMLDivElement>) => {
        // click on the right half advances, left half goes back (outside the buttons)
        const target = e.target as HTMLElement;
        if (e.target === e.currentTarget || target.dataset.slideArea) {
          const { left, width } = e.currentTarget.getBoundingClientRect();
          const clickX = e.clientX - left;
          if (clickX > width / 2) onNext();
          else onPrev();
        }
      }}
    >
      {/* Thin progress bar at the top */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          height: '3px',
          width: `${progress}%`,
          backgroundColor: theme.colors.primary,
          transition: 'width 0.3s ease',
          zIndex: 2,
        }}
      />

      {/* Fullscreen slide, always 16:9, black letterboxing around it */}
      <div data-slide-area style={{ width: '100%', height: '100%' }}>
        <SlideStage>
          <SlideRenderer slide={slides[currentSlide]} />
        </SlideStage>
      </div>

      {/* Exit button (top-right corner) */}
      <div
        style={{
          position: 'absolute',
          top: '1.5rem',
          right: '1.5rem',
          opacity: showOverlay ? 1 : 0,
          transition: 'opacity 0.3s ease',
          pointerEvents: showOverlay ? 'auto' : 'none',
        }}
      >
        <Button variant="ghost" size="sm" onClick={handleExit} style={{ backdropFilter: 'blur(8px)' }}>
          <IconExit /> Exit (Esc)
        </Button>
      </div>

      {/* Controls overlay at the bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          padding: '2rem 2rem 1.5rem',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '1.5rem',
          background: 'linear-gradient(to top, rgba(0,0,0,0.55), transparent)',
          opacity: showOverlay ? 1 : 0,
          transform: showOverlay ? 'translateY(0)' : 'translateY(12px)',
          transition: 'opacity 0.3s ease, transform 0.3s ease',
          pointerEvents: showOverlay ? 'auto' : 'none',
        }}
      >
        <Button variant="ghost" size="md" onClick={onPrev} disabled={currentSlide === 0}>
          <IconChevronLeft />
        </Button>

        <span
          style={{
            color: '#fff',
            fontSize: '0.875rem',
            fontWeight: 600,
            minWidth: '80px',
            textAlign: 'center',
            textShadow: '0 1px 3px rgba(0,0,0,0.5)',
          }}
        >
          {currentSlide + 1} / {slides.length}
        </span>

        <Button variant="ghost" size="md" onClick={onNext} disabled={currentSlide === slides.length - 1}>
          <IconChevronRight />
        </Button>
      </div>
    </div>
  );
}
