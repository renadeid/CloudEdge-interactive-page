import { useCallback, useId, useRef, useState, type KeyboardEvent } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight } from 'lucide-react';

import Container from './primitives/Container';
import CtaButton from './primitives/CtaButton';
import Reveal from './primitives/Reveal';
import SectionHeading from './primitives/SectionHeading';
import LightConsolePreview from './showcase/LightConsolePreview';
import { PRODUCTS, SHOT_HEIGHT, SHOT_WIDTH, TRUST_POINTS } from '../data/products';
import { useAppliedTheme } from '../hooks/useAppliedTheme';
import { CONSOLE_ROUTE } from '../../lib/routes';

/**
 * The console product tour.
 *
 * One panel, five surfaces: the left third carries the copy, the right two
 * thirds carry a real screenshot of that surface in the console. Selection
 * lives in a single index that the arrows, the dots and the thumbnail rail
 * all write to, so there is one source of truth and the markup for a slide
 * exists exactly once.
 *
 * All five screenshots are mounted at once and cross-faded on opacity and a
 * 15px X offset — the outgoing shot leaves the way the incoming one
 * arrives. Keeping them mounted is also what makes switching instant: no
 * decode flash on first click, and no layout shift, because every file
 * shares one aspect ratio and the frame reserves it up front.
 *
 * The thumbnail rail is a real tablist, so arrow keys move between surfaces
 * whenever focus is anywhere inside the showcase — no global key handler,
 * which would fight the page's own scrolling.
 */
export default function ProductShowcase() {
  const [active, setActive] = useState(0);
  // Which way the last move went, so entering content travels the right way.
  const [forward, setForward] = useState(true);
  const baseId = useId();
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  // The only thing on the page that has to branch on the theme in JS: a
  // dark PNG cannot be restyled into a light console.
  const isDark = useAppliedTheme() === 'dark';

  const product = PRODUCTS[active];
  const enter = forward ? 'ce-slide-from-right' : 'ce-slide-from-left';

  const select = useCallback(
    (next: number, focusTab = false) => {
      const total = PRODUCTS.length;
      const index = (next + total) % total;
      setForward(
        // Treat a wrap as continuing in the same direction it was going.
        index === (active + 1) % total ? true : index === (active - 1 + total) % total ? false : index > active,
      );
      setActive(index);
      if (focusTab) tabRefs.current[index]?.focus();
    },
    [active],
  );

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();

    // Focus follows selection only when it already sits on a thumbnail —
    // the tablist pattern. From an arrow or a dot, focus stays put.
    const onTab = tabRefs.current.includes(document.activeElement as HTMLButtonElement);
    select(event.key === 'ArrowRight' ? active + 1 : active - 1, onTab);
  };

  return (
    /* scroll-mt clears the floating navbar (62px tall, 12–16px from the
       top) with room to breathe, so jumping to "Developers" never parks
       the eyebrow underneath it. */
    <section id="resources" className="ce-section scroll-mt-28 border-y border-line bg-canvas-sunk/50">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="For engineers"
          title={
            <>
              Five powerful surfaces.
              <br />
              One unified control plane.
            </>
          }
          description="Everything you need to build, operate and secure your infrastructure. Explore CloudEdge through five surfaces built for engineers."
        />

        <div
          role="group"
          aria-roledescription="carousel"
          aria-label="CloudEdge Console surfaces"
          onKeyDown={onKeyDown}
          className="mt-8"
        >
          {/* ------------------------------------------- main panel */}
          <Reveal className="relative">
            {/* Ambient wash behind the card only — light mode's one hint of
                green under the panel. Transparent in dark. */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-8 -inset-y-10 -z-10 bg-[radial-gradient(circle_at_65%_45%,var(--showcase-glow),transparent_40%)]"
            />

            {/* Side arrows — desktop. Below lg they move under the panel,
                where they cannot sit on top of the stacked content. */}
            <ArrowButton
              direction="prev"
              onClick={() => select(active - 1)}
              className="absolute -left-4 top-1/2 z-10 hidden -translate-y-1/2 lg:inline-flex xl:-left-6"
            />
            <ArrowButton
              direction="next"
              onClick={() => select(active + 1)}
              className="absolute -right-4 top-1/2 z-10 hidden -translate-y-1/2 lg:inline-flex xl:-right-6"
            />

            <div className="ce-showcase-card overflow-hidden border">
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,35fr)_minmax(0,65fr)]">
                {/* ------------------------------------- copy */}
                <div className="flex flex-col justify-center gap-5 p-6 sm:p-7 lg:min-h-[26rem] lg:p-8">
                  <div key={`${product.id}-copy`} className={enter}>
                    <span
                      aria-hidden="true"
                      className="inline-flex size-10 items-center justify-center rounded-control bg-accent-tint text-accent-text"
                    >
                      <product.icon className="size-5" />
                    </span>

                    <p className="mt-4 font-mono text-[0.6875rem] tracking-[0.08em] text-ink-faint">
                      {String(active + 1).padStart(2, '0')} / {String(PRODUCTS.length).padStart(2, '0')}
                    </p>

                    <h3 className="mt-1.5 text-[1.375rem] font-semibold tracking-[-0.02em] text-ink">
                      {product.name}
                    </h3>

                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">
                      {product.description}
                    </p>

                    <ul className="mt-5 flex flex-col gap-3">
                      {product.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center gap-2.5 text-[0.875rem] text-ink"
                        >
                          <span
                            aria-hidden="true"
                            className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent-text"
                          >
                            <Check className="size-2.5" strokeWidth={3} />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <CtaButton
                      to={CONSOLE_ROUTE}
                      variant="primary"
                      className="ce-showcase-cta group mt-7 px-[18px] py-3"
                      ariaLabel={`${product.cta} in the CloudEdge Console`}
                    >
                      {product.cta}
                      <ArrowRight
                        className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px]"
                        aria-hidden="true"
                      />
                    </CtaButton>
                  </div>
                </div>

                {/* -------------------------------- screenshot */}
                <div className="p-4 sm:p-5 lg:py-6 lg:pl-0 lg:pr-6">
                  {/* Console frame. The layering is the point in light mode:
                      light page → white card → soft frame → dark capture,
                      so the screenshot reads as the product being presented
                      rather than an image dropped on the card. */}
                  <div className="ce-showcase-frame group/shot rounded-[16px] border p-2">
                    <div className="flex h-8 items-center gap-2.5 px-1.5">
                      <span aria-hidden="true" className="flex shrink-0 gap-1.5">
                        <span className="size-2 rounded-full bg-line-strong" />
                        <span className="size-2 rounded-full bg-line-strong" />
                        <span className="size-2 rounded-full bg-line-strong" />
                      </span>

                      <p
                        className="min-w-0 truncate font-mono text-[0.6875rem]"
                        style={{ color: 'var(--showcase-toolbar-ink)' }}
                      >
                        {product.consoleUrl}
                      </p>
                    </div>

                    <div
                      className="ce-showcase-shot relative overflow-hidden rounded-[11px] bg-canvas-sunk"
                      style={{ aspectRatio: `${SHOT_WIDTH} / ${SHOT_HEIGHT}` }}
                    >
                      {/* The captures are dark PNGs, so light mode renders a
                          DOM replica of the console instead. The screenshots
                          are not mounted at all here — not hidden, not
                          overlaid — and dark mode is untouched. */}
                      {isDark ? (
                        PRODUCTS.map((item, index) => {
                          const isActive = index === active;
                          return (
                            <img
                              key={item.id}
                              src={item.image}
                              alt={isActive ? item.alt : ''}
                              width={SHOT_WIDTH}
                              height={SHOT_HEIGHT}
                              loading={index === 0 ? 'eager' : 'lazy'}
                              decoding="async"
                              draggable={false}
                              aria-hidden={!isActive}
                              /* Tailwind v4 emits `translate` and `scale` as
                                 their own properties, so the transition names
                                 those rather than `transform`. */
                              className={`absolute inset-0 size-full object-cover object-top transition-[opacity,translate,scale] duration-[340ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
                                isActive
                                  ? 'z-[1] translate-x-0 opacity-100 [@media(hover:hover)]:group-hover/shot:scale-[1.015]'
                                  : `pointer-events-none opacity-0 ${
                                      index > active ? 'translate-x-[15px]' : '-translate-x-[15px]'
                                    }`
                              }`}
                            />
                          );
                        })
                      ) : (
                        <div key={product.id} className={`absolute inset-0 ${enter}`}>
                          <LightConsolePreview type={product.id} />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ------------------------------- dots + mobile arrows */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <ArrowButton
              direction="prev"
              onClick={() => select(active - 1)}
              className="inline-flex lg:hidden"
              size="sm"
            />

            <div className="flex items-center gap-2">
              {PRODUCTS.map((item, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => select(index)}
                    aria-label={`Show ${item.name}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="inline-flex size-6 items-center justify-center rounded-full"
                  >
                    <span
                      aria-hidden="true"
                      className={`block rounded-full transition-[width,height,background-color] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                        isActive ? 'h-1.5 w-5 bg-accent' : 'size-1.5 bg-line-strong hover:bg-ink-faint'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <ArrowButton
              direction="next"
              onClick={() => select(active + 1)}
              className="inline-flex lg:hidden"
              size="sm"
            />
          </div>

          {/* ----------------------------------------- thumbnails */}
          <div
            role="tablist"
            aria-label="Console surfaces"
            className="ce-no-scrollbar -mx-5 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-1 sm:gap-4 lg:mx-0 lg:overflow-visible lg:px-0"
          >
            {PRODUCTS.map((item, index) => {
              const isActive = index === active;
              return (
                <button
                  key={item.id}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  role="tab"
                  id={`${baseId}-tab-${item.id}`}
                  aria-selected={isActive}
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => select(index)}
                  className={`group/thumb w-[74%] shrink-0 snap-start rounded-control p-1.5 text-left transition-[translate,border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[44%] lg:w-auto lg:flex-1 ${
                    isActive
                      ? 'ce-showcase-thumb-active border-[1.5px] border-accent'
                      : 'ce-showcase-thumb-idle border border-line bg-surface hover:-translate-y-[3px] hover:shadow-panel'
                  }`}
                >
                  <span
                    className="block overflow-hidden rounded-[9px] border border-line bg-canvas-sunk"
                    style={{ aspectRatio: `${SHOT_WIDTH} / ${SHOT_HEIGHT}` }}
                  >
                    {isDark ? (
                      <img
                        src={item.image}
                        alt=""
                        width={SHOT_WIDTH}
                        height={SHOT_HEIGHT}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className={`size-full object-cover object-top transition-opacity duration-300 ${
                          isActive
                            ? 'opacity-100'
                            : 'opacity-[var(--showcase-shot-idle)] group-hover/thumb:opacity-100'
                        }`}
                      />
                    ) : (
                      <span
                        className={`block size-full transition-opacity duration-300 ${
                          isActive
                            ? 'opacity-100'
                            : 'opacity-[var(--showcase-shot-idle)] group-hover/thumb:opacity-100'
                        }`}
                      >
                        <LightConsolePreview type={item.id} compact />
                      </span>
                    )}
                  </span>

                  <span
                    className={`mt-1.5 block truncate px-1 text-[0.8125rem] font-medium transition-colors duration-200 ${
                      isActive ? 'text-accent-text' : 'text-ink-soft group-hover/thumb:text-ink'
                    }`}
                  >
                    <span className="font-mono text-[0.75rem] text-ink-faint">{index + 1}.</span>{' '}
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ------------------------------------------ trust strip */}
        <Reveal className="mt-8">
          {/* gap-px over a line-coloured container draws the 1px rules
              between cells at every column count, so the strip needs no
              per-item border bookkeeping. */}
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
            {TRUST_POINTS.map((point) => (
              <li key={point.title} className="flex items-start gap-3 bg-surface px-4 py-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex size-7 shrink-0 items-center justify-center rounded-control bg-accent-tint text-accent-text"
                >
                  <point.icon className="size-3.5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[0.8125rem] font-semibold text-ink">{point.title}</span>
                  <span className="mt-0.5 block text-[0.75rem] leading-relaxed text-ink-soft">
                    {point.detail}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Carousel arrow                                                      */
/* ------------------------------------------------------------------ */

interface ArrowButtonProps {
  direction: 'prev' | 'next';
  onClick: () => void;
  className?: string;
  size?: 'sm' | 'md';
}

function ArrowButton({ direction, onClick, className = '', size = 'md' }: ArrowButtonProps) {
  const Icon = direction === 'prev' ? ChevronLeft : ChevronRight;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === 'prev' ? 'Previous surface' : 'Next surface'}
      /* No display utility here on purpose — each call site owns it, so a
         `hidden lg:inline-flex` cannot lose to a base `inline-flex`. */
      className={`ce-press ce-showcase-control shrink-0 items-center justify-center rounded-full border ${
        size === 'sm' ? 'size-9' : 'size-10'
      } ${className}`}
    >
      <Icon className={size === 'sm' ? 'size-4' : 'size-[18px]'} aria-hidden="true" />
    </button>
  );
}
