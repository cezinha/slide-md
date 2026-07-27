// ============================================================================
// FULLSCREEN API (cross-browser compatibility)
// ============================================================================

interface FullscreenElement extends Element {
  webkitRequestFullscreen?: () => Promise<void>; // Safari
  mozRequestFullScreen?: () => Promise<void>; // old Firefox
  msRequestFullscreen?: () => Promise<void>; // old Edge
}

interface FullscreenDocument extends Document {
  webkitExitFullscreen?: () => Promise<void>;
  mozCancelFullScreen?: () => Promise<void>;
  msExitFullscreen?: () => Promise<void>;
  webkitFullscreenElement?: Element | null;
  mozFullScreenElement?: Element | null;
  msFullscreenElement?: Element | null;
}

export function requestFullscreenCompat(el: Element): Promise<void> {
  const target = el as FullscreenElement;
  const request =
    target.requestFullscreen ||
    target.webkitRequestFullscreen ||
    target.mozRequestFullScreen ||
    target.msRequestFullscreen;
  if (request) {
    return request.call(target);
  }
  return Promise.reject(new Error('Fullscreen API not supported in this browser'));
}

export function exitFullscreenCompat(): Promise<void> {
  const doc = document as FullscreenDocument;
  const exit = doc.exitFullscreen || doc.webkitExitFullscreen || doc.mozCancelFullScreen || doc.msExitFullscreen;
  if (exit) {
    return exit.call(doc);
  }
  return Promise.resolve();
}

export function isFullscreenActive(): boolean {
  const doc = document as FullscreenDocument;
  return !!(
    doc.fullscreenElement ||
    doc.webkitFullscreenElement ||
    doc.mozFullScreenElement ||
    doc.msFullscreenElement
  );
}
