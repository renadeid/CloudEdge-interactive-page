export type Theme = 'light' | 'dark';

/** Shared with the bootstrap script in index.html — keep the two in step. */
export const THEME_STORAGE_KEY = 'cloudedge-theme';

export function getSystemTheme(): Theme {
  if (typeof window === 'undefined' || !window.matchMedia) return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function getStoredTheme(): Theme | null {
  if (typeof window === 'undefined') return null;
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    // Private mode or storage disabled — fall back to the system setting.
    return null;
  }
}

export function storeTheme(theme: Theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Persisting is best-effort; the toggle still works for this session.
  }
}

/** The attribute is what every dark-theme token hangs off. */
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

export function resolveInitialTheme(): Theme {
  return getStoredTheme() ?? getSystemTheme();
}
