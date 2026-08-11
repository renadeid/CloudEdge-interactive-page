import { useEffect, useState } from 'react';

/**
 * Returns the id of the section currently occupying the reading area,
 * used to mark the active navbar link.
 */
export function useScrollSpy(sectionIds: readonly string[], offset = 120) {
  const [activeId, setActiveId] = useState<string | null>(null);

  useEffect(() => {
    if (sectionIds.length === 0) return;

    let ticking = false;

    const evaluate = () => {
      ticking = false;
      const line = window.scrollY + offset;

      // Order by actual document position — the nav order need not match the
      // order sections appear on the page.
      const positioned = sectionIds
        .map((id) => {
          const el = document.getElementById(id);
          return el ? { id, top: el.getBoundingClientRect().top + window.scrollY } : null;
        })
        .filter((entry): entry is { id: string; top: number } => entry !== null)
        .sort((a, b) => a.top - b.top);

      if (positioned.length === 0) {
        setActiveId(null);
        return;
      }

      // Bottom of page: always highlight the last section on the page.
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;

      if (atBottom) {
        setActiveId(positioned[positioned.length - 1].id);
        return;
      }

      let current: string | null = null;
      for (const entry of positioned) {
        if (entry.top <= line) current = entry.id;
      }
      setActiveId(current);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(evaluate);
    };

    evaluate();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sectionIds, offset]);

  return activeId;
}
