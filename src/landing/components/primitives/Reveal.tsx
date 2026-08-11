import type { ElementType, ReactNode } from 'react';

import { useInView } from '../../hooks/useInView';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /** Stagger in ms, applied as a transition delay. */
  delay?: number;
  as?: ElementType;
}

/** Fades and lifts its children into place the first time they're scrolled to. */
export default function Reveal({
  children,
  className = '',
  delay = 0,
  as: Tag = 'div',
}: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <Tag
      ref={ref}
      className={`ce-reveal ${className}`}
      data-visible={inView ? 'true' : 'false'}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
