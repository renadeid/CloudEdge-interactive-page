import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import Container from './primitives/Container';
import Reveal from './primitives/Reveal';
import SectionHeading from './primitives/SectionHeading';
import StoryScene from './StoryScene';
import { STORY_STEPS } from '../data/story';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function InfrastructureStory() {
  const [index, setIndex] = useState(0);
  const railRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = useReducedMotion();
  const total = STORY_STEPS.length;

  const goTo = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(next, total - 1));
      setIndex(clamped);

      const rail = railRef.current;
      const item = itemRefs.current[clamped];
      if (!rail || !item) return;

      // Align the target card to the rail's left edge — the same left edge
      // every other section on the page starts from.
      rail.scrollTo({ left: item.offsetLeft, behavior: reduced ? 'auto' : 'smooth' });
    },
    [total, reduced],
  );

  // Keep the active index in sync when the user swipes or scrolls the rail.
  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    let ticking = false;

    const sync = () => {
      ticking = false;
      // Whichever card sits closest to the rail's left edge is the active one.
      const edge = rail.scrollLeft;

      let nearest = 0;
      let smallest = Number.POSITIVE_INFINITY;

      itemRefs.current.forEach((item, i) => {
        if (!item) return;
        const distance = Math.abs(item.offsetLeft - edge);
        if (distance < smallest) {
          smallest = distance;
          nearest = i;
        }
      });

      setIndex(nearest);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(sync);
    };

    rail.addEventListener('scroll', onScroll, { passive: true });
    return () => rail.removeEventListener('scroll', onScroll);
  }, []);

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      goTo(index + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goTo(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goTo(total - 1);
    }
  };

  const atStart = index === 0;
  const atEnd = index === total - 1;

  return (
    <section id="solutions" className="ce-section scroll-mt-20 border-y border-line bg-canvas-sunk/50">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="How it works"
            title="Configure, deploy, monitor"
            description="Three moves from an empty project to a running instance you can watch."
          />

          {/* Controls */}
          <Reveal className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => goTo(index - 1)}
              disabled={atStart}
              aria-label="Previous step"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-200 hover:border-line-strong hover:bg-canvas disabled:pointer-events-none disabled:opacity-35"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1)}
              disabled={atEnd}
              aria-label="Next step"
              className="inline-flex size-11 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors duration-200 hover:border-line-strong hover:bg-canvas disabled:pointer-events-none disabled:opacity-35"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </Reveal>
        </div>

        {/* Rail — native scroll-snap gives swipe and momentum for free */}
        <div
          ref={railRef}
          role="group"
          aria-roledescription="carousel"
          aria-label="Deployment sequence"
          tabIndex={0}
          onKeyDown={onKeyDown}
          /* `relative` so item offsetLeft is measured against the rail.
             Trailing padding lets the final card still reach the left edge. */
          className="ce-no-scrollbar relative mt-8 flex snap-x snap-mandatory gap-10 overflow-x-auto pb-2 pr-[max(0px,calc(100%-40rem))]"
        >
          {STORY_STEPS.map((step, i) => (
            <div
              key={step.id}
              ref={(node) => {
                itemRefs.current[i] = node;
              }}
              /* The measured element is exactly the card, so centring is exact.
                 The connector is taken out of flow into the gap. */
              className="relative w-[min(100%,40rem)] shrink-0 snap-start"
            >
              <StoryScene step={step} index={i} total={total} isActive={i === index} />

              {/* Visual connection to the next step */}
              {i < total - 1 ? (
                <div
                  aria-hidden="true"
                  className="absolute left-full top-1/2 flex w-10 -translate-y-1/2 items-center justify-center px-1"
                >
                  <svg viewBox="0 0 40 8" className="w-full" focusable="false">
                    <path
                      d="M0 4 H30"
                      stroke="var(--color-line-strong)"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M29 1 L33 4 L29 7"
                      fill="none"
                      stroke="var(--color-line-strong)"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              ) : null}
            </div>
          ))}
        </div>

        {/* Progress */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
          <p className="font-mono text-[0.75rem] text-ink-soft" aria-live="polite">
            <span className="font-semibold text-ink">{String(index + 1).padStart(2, '0')}</span>
            <span className="text-ink-faint"> / {String(total).padStart(2, '0')}</span>
            <span className="ml-3 text-ink">{STORY_STEPS[index].heading}</span>
          </p>

          <ol className="flex items-center gap-1.5">
            {STORY_STEPS.map((step, i) => (
              <li key={step.id}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to step ${i + 1}: ${step.heading}`}
                  aria-current={i === index ? 'true' : undefined}
                  className="group inline-flex h-11 w-4 items-center justify-center"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ease-out ${
                      i === index
                        ? 'w-6 bg-accent'
                        : 'w-1.5 bg-line-strong group-hover:bg-ink-faint'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
