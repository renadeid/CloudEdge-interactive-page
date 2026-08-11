import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'md' | 'lg';

const base =
  'ce-press ce-hover-lift inline-flex items-center justify-center gap-2 rounded-pill font-medium disabled:pointer-events-none disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent shadow-panel hover:bg-accent-strong hover:shadow-glow',
  secondary:
    'border border-line-strong bg-surface/70 text-ink backdrop-blur-sm hover:border-accent-border hover:bg-accent-tint hover:text-accent-text',
  ghost: 'text-ink-soft hover:bg-canvas-sunk hover:text-ink',
};

const sizes: Record<Size, string> = {
  // min-h-11 keeps every target at/above the 44px touch guideline
  md: 'min-h-11 px-4 text-sm',
  lg: 'min-h-12 px-5 text-[0.9375rem]',
};

interface CtaButtonProps {
  children: ReactNode;
  /** Internal router destination. */
  to?: string;
  /** Same-page anchor, e.g. "#platform". */
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  size?: Size;
  className?: string;
  ariaLabel?: string;
}

/** One button implementation for every CTA, so states stay identical. */
export default function CtaButton({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  ariaLabel,
}: CtaButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </button>
  );
}
