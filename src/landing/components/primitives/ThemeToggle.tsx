import { Moon, Sun } from 'lucide-react';

import { useTheme } from '../../hooks/useTheme';
import type { Theme } from '../../../lib/theme';

interface ThemeToggleProps {
  className?: string;
}

const OPTIONS: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: 'light', label: 'Light mode', icon: Sun },
  { value: 'dark', label: 'Dark mode', icon: Moon },
];

/**
 * A two-position switch rather than a single mystery button: both
 * destinations are visible at once, so which theme is active and what the
 * other one is are readable without hovering. The sliding pill is the only
 * thing that moves, which keeps the control the same size in both themes.
 */
export default function ThemeToggle({ className = '' }: ThemeToggleProps) {
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className={`relative inline-flex h-10 shrink-0 items-center rounded-pill border border-line bg-canvas p-0.5 ${className}`}
    >
      {/* Sliding indicator */}
      <span
        aria-hidden="true"
        className={`absolute left-0.5 top-0.5 size-9 rounded-pill bg-surface shadow-hairline transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isDark ? 'translate-x-9' : 'translate-x-0'
        }`}
      />

      {OPTIONS.map((option) => {
        const active = theme === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => setTheme(option.value)}
            aria-pressed={active}
            aria-label={option.label}
            title={option.label}
            className={`relative inline-flex size-9 items-center justify-center rounded-pill transition-colors duration-200 ${
              active ? 'text-accent-text' : 'text-ink-faint hover:text-ink'
            }`}
          >
            <option.icon className="size-[17px]" aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
