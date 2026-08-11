import { useCallback, useEffect, useState } from 'react';

import {
  applyTheme,
  getStoredTheme,
  getSystemTheme,
  resolveInitialTheme,
  storeTheme,
  type Theme,
} from '../../lib/theme';

/**
 * Reads the theme the bootstrap script already applied, and lets the user
 * override it. Once a choice is stored the OS setting stops being followed,
 * which is the point of having a manual toggle.
 */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof document === 'undefined') return 'light';
    const applied = document.documentElement.dataset.theme;
    return applied === 'dark' || applied === 'light' ? applied : resolveInitialTheme();
  });

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    applyTheme(next);
    storeTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      storeTheme(next);
      return next;
    });
  }, []);

  // Track the OS only while the visitor has not made an explicit choice.
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;

    const mql = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      if (getStoredTheme()) return;
      const next = getSystemTheme();
      setThemeState(next);
      applyTheme(next);
    };

    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

  return { theme, setTheme, toggleTheme };
}
