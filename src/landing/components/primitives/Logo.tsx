import { Link } from 'react-router-dom';

interface LogoProps {
  className?: string;
}

/**
 * The mark on its own, for places that already say "CloudEdge" in words —
 * the sign-in card, for one. Kept here so the brand glyph has exactly one
 * definition in the codebase.
 */
export function LogoMark({ className = 'size-8 shrink-0' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role="img"
      aria-label="CloudEdge logo"
      focusable="false"
    >
      <rect width="32" height="32" rx="9" fill="var(--color-accent)" />
      <path
        d="M11 18.5a3.4 3.4 0 0 1 .5-6.76 5 5 0 0 1 9.35 1.2A3.2 3.2 0 0 1 20.6 18.5H11Z"
        fill="var(--color-on-accent)"
        fillOpacity="0.95"
      />
      <path
        d="M11.5 22.5h9"
        stroke="var(--color-on-accent)"
        strokeOpacity="0.55"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="11.5" cy="22.5" r="1.9" fill="var(--color-accent)" stroke="var(--color-on-accent)" strokeWidth="1.5" />
      <circle cx="20.5" cy="22.5" r="1.9" fill="var(--color-accent)" stroke="var(--color-on-accent)" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * CloudEdge wordmark. The mark reads as a cloud whose underside is a routed
 * edge node — the same trace language used across the page.
 */
export default function Logo({ className = '' }: LogoProps) {
  return (
    <Link
      to="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="CloudEdge home"
    >
      <LogoMark />

      <span className="text-[1.0625rem] font-semibold tracking-[-0.015em] text-ink">
        Cloud<span className="text-accent-text">Edge</span>
      </span>
    </Link>
  );
}
