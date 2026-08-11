import { useEffect, useState } from 'react';

import type { Theme } from '../../lib/theme';

/**
 * Reads the theme that is actually applied to the document.
 *
 * This is deliberately *not* another theme state. `applyTheme` writes
 * `data-theme` on <html> and every design token hangs off that attribute,
 * so the attribute is the single source of truth — this hook just watches
 * it. `useTheme` cannot be used for this: it holds its own `useState` per
 * call site, so a component reading it would never re-render when the
 * navbar's toggle changed the theme somewhere else in the tree.
 *
 * Needed because one part of the page has to branch on the theme in JS
 * rather than in CSS: the console preview swaps a dark screenshot for a
 * light DOM replica, which no stylesheet can express.
 */
export function useAppliedTheme(): Theme {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof document === 'undefined') return 'light';
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  });

  useEffect(() => {
    const root = document.documentElement;

    const sync = () => {
      setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
    };

    sync();

    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  }, []);

  return theme;
}
