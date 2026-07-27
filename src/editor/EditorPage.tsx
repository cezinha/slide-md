import { useState, useCallback, useEffect } from 'react';
import { useTheme } from '../themes/ThemeContext.tsx';
import { themes } from '../themes/themes.ts';
import type { ThemeName } from '../themes/types.ts';
import { Button } from '../ui/Button.tsx';
import { Heading } from '../ui/Heading.tsx';
import { IconPlay, IconChevronLeft, IconChevronRight } from '../ui/icons.tsx';
import { SlideStage } from '../stage/SlideStage.tsx';
import { SlideRenderer } from '../stage/SlideRenderer.tsx';
import { SlideCompiler } from '../compiler/SlideCompiler.ts';
import { PresentationMode } from '../presentation/PresentationMode.tsx';
import { requestFullscreenCompat } from '../presentation/fullscreen.ts';
import { DEFAULT_MARKUP } from './defaultMarkup.ts';

// ============================================================================
// MAIN EDITOR
// ============================================================================
export function EditorPage() {
  const [markup, setMarkup] = useState(DEFAULT_MARKUP);

  const compiler = new SlideCompiler();
  const { currentTheme, setCurrentTheme, theme } = useTheme();
  const slides = compiler.parseMarkup(markup);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPresenting, setIsPresenting] = useState(false);

  const handlePrevSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  }, []);

  const handleNextSlide = useCallback(() => {
    setCurrentSlide((prev) => Math.min(slides.length - 1, prev + 1));
  }, [slides.length]);

  // IMPORTANT: requestFullscreen needs to be called synchronously,
  // directly inside the click handler (user gesture). If it's called
  // later, inside a useEffect for example, browsers like Safari
  // silently block the call.
  const handleEnterPresentation = useCallback(() => {
    requestFullscreenCompat(document.documentElement).catch(() => {
      // No support/permission: proceed anyway in "fake fullscreen"
      // (the overlay covers 100% of the viewport via CSS, it just doesn't hide the browser UI).
    });
    setIsPresenting(true);
  }, []);

  // Keyboard navigation in editor mode too (not just presentation)
  useEffect(() => {
    if (isPresenting) return; // PresentationMode handles this on its own
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') handlePrevSlide();
      if (e.key === 'ArrowRight') handleNextSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPresenting, handlePrevSlide, handleNextSlide]);

  // Keeps currentSlide within range if the markup changes
  useEffect(() => {
    if (currentSlide > slides.length - 1) {
      setCurrentSlide(Math.max(0, slides.length - 1));
    }
  }, [slides.length, currentSlide]);

  if (isPresenting) {
    return (
      <PresentationMode
        slides={slides}
        currentSlide={currentSlide}
        onNext={handleNextSlide}
        onPrev={handlePrevSlide}
        onExit={() => setIsPresenting(false)}
        setCurrentSlide={setCurrentSlide}
      />
    );
  }

  return (
    <div style={{ display: 'flex', height: '100%' }}>
      {/* EDITOR PANEL */}
      <div
        style={{
          width: '35%',
          backgroundColor: theme.colors.surface,
          borderRight: `1px solid ${theme.colors.border}`,
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            padding: '1.5rem',
            borderBottom: `1px solid ${theme.colors.border}`,
            backgroundColor: theme.colors.background,
          }}
        >
          <Heading level={2} style={{ marginBottom: '0.5rem' }}>
            Slide Editor
          </Heading>
          <p style={{ color: theme.colors.text.tertiary, fontSize: '0.875rem', margin: 0 }}>
            Markdown-like syntax • Real-time preview
          </p>
        </div>

        <textarea
          value={markup}
          onChange={(e) => setMarkup(e.target.value)}
          style={{
            flex: 1,
            padding: '1.5rem',
            fontFamily: 'Monaco, monospace',
            fontSize: '0.875rem',
            lineHeight: '1.6',
            border: 'none',
            backgroundColor: theme.colors.background,
            color: theme.colors.text.primary,
            resize: 'none',
            outline: 'none',
          }}
          placeholder="Write your presentation here..."
        />

        <div
          style={{
            padding: '1.5rem',
            borderTop: `1px solid ${theme.colors.border}`,
            backgroundColor: theme.colors.background,
          }}
        >
          <p
            style={{
              fontSize: '0.875rem',
              fontWeight: '600',
              color: theme.colors.text.primary,
              margin: '0 0 0.75rem 0',
            }}
          >
            Theme:
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {(Object.entries(themes) as [ThemeName, (typeof themes)[ThemeName]][]).map(([key, t]) => (
              <Button
                key={key}
                variant={currentTheme === key ? 'primary' : 'outline'}
                size="sm"
                onClick={() => setCurrentTheme(key)}
              >
                {t.name}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* PREVIEW PANEL */}
      <div
        style={{
          width: '65%',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          backgroundColor: theme.colors.background,
        }}
      >
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <SlideStage>
            <SlideRenderer slide={slides[currentSlide]} />
          </SlideStage>
        </div>

        <div
          style={{
            backgroundColor: theme.colors.surface,
            borderTop: `1px solid ${theme.colors.border}`,
            padding: '1.5rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Button onClick={handlePrevSlide} variant="secondary" size="md" disabled={currentSlide === 0}>
            <IconChevronLeft /> Previous
          </Button>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: theme.colors.text.secondary }}>
            <span style={{ fontWeight: '600' }}>Slide {currentSlide + 1}</span>
            <span style={{ color: theme.colors.text.tertiary }}>of {slides.length}</span>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
            <Button
              onClick={handleNextSlide}
              variant="secondary"
              size="md"
              disabled={currentSlide === slides.length - 1}
            >
              Next <IconChevronRight />
            </Button>

            <Button variant="primary" size="md" onClick={handleEnterPresentation}>
              <IconPlay /> Present
            </Button>
          </div>
        </div>

        <div
          style={{
            backgroundColor: theme.colors.background,
            padding: '0.75rem 1.5rem',
            fontSize: '0.75rem',
            color: theme.colors.text.tertiary,
            borderTop: `1px solid ${theme.colors.border}`,
            textAlign: 'center',
          }}
        >
          ⌨️ Use the keyboard arrows to navigate • Click "Present" for fullscreen
        </div>
      </div>
    </div>
  );
}
