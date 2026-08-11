import type { ReactNode } from 'react';

import Reveal from './Reveal';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
}

/** Consistent eyebrow / title / description block used by every section. */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <Reveal className={`${centered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'} ${className}`}>
      <p className="ce-eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-section font-bold leading-[1.12] tracking-[-0.025em] text-ink">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-[1rem] leading-relaxed text-ink-soft">{description}</p>
      ) : null}
    </Reveal>
  );
}
