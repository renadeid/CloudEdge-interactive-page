/** Height of the sticky navbar, kept clear when scrolling to a section. */
export const NAV_OFFSET = 80;

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Scrolls a section into view.
 *
 * The app uses HashRouter, so `href="#section"` anchors would be read as
 * routes. Every in-page jump goes through this helper instead.
 *
 * Smoothness is decided here rather than with `html { scroll-behavior }` so
 * this stays the single place that reads the motion preference.
 */
export function scrollToSection(id: string) {
  const behavior: ScrollBehavior = prefersReducedMotion() ? 'auto' : 'smooth';

  if (id === 'top') {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const el = document.getElementById(id);
  if (!el) return;

  window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET,
    behavior,
  });
}
