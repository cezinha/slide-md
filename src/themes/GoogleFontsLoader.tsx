import { useEffect } from 'react';

/**
 * Injects the Google Fonts <link> into <head> exactly once.
 * Needs to stay outside any render conditional (e.g. presentation mode)
 * so the font is already loaded regardless of which screen is active.
 */
export function GoogleFontsLoader() {
  useEffect(() => {
    const linkId = 'slide-editor-google-fonts';
    if (document.getElementById(linkId)) return; // avoid injecting it twice
    const link = document.createElement('link');
    link.id = linkId;
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=Fraunces:wght@600&family=Lato:wght@400;700&display=swap';
    document.head.appendChild(link);
  }, []);
  return null;
}
