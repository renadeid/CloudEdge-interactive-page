import type { ElementType, ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}

/**
 * The page's only horizontal rhythm. Navbar, every section and the footer
 * render through this, which is what guarantees they all start at the same
 * left edge at every viewport width.
 */
export default function Container({ children, className = '', as: Tag = 'div' }: ContainerProps) {
  return <Tag className={`ce-container ${className}`}>{children}</Tag>;
}
