import { useEffect, useRef, useState } from 'react';

interface Options {
  /** Once true, the element never reverts to hidden. */
  once?: boolean;
  rootMargin?: string;
  threshold?: number;
}

/**
 * Reports whether an element has entered the viewport. Defaults to firing a
 * single time so scroll-reveals and counters don't re-run on every small
 * scroll adjustment.
 */
export function useInView<T extends HTMLElement>({
  once = true,
  rootMargin = '0px 0px -12% 0px',
  threshold = 0.15,
}: Options = {}) {
  const ref = useRef<T | null>(null);
  // Without IntersectionObserver everything is treated as visible, decided at
  // mount so the effect never has to set state synchronously.
  const [inView, setInView] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [once, rootMargin, threshold]);

  return { ref, inView };
}
