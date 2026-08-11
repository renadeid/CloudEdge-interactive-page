import type { CSSProperties } from 'react';

/**
 * Connector primitives shared by every infrastructure scene on the page.
 *
 * Scenes are built from ordinary HTML nodes joined by 1px divs rather than
 * one scaled SVG, so they reflow with the layout instead of shrinking into
 * illegibility, and every colour comes from the theme tokens — one
 * implementation serves light and dark.
 *
 * All motion here is the single `ce-flow-y` keyframe, which is removed
 * outright under prefers-reduced-motion.
 */

interface FlowDotProps {
  /** Travel distance in px. Negative travels upward. */
  distance: number;
  delay?: number;
  duration?: number;
  className?: string;
}

/** One packet travelling a connector. */
export function FlowDot({ distance, delay = 0, duration = 1.5, className = '' }: FlowDotProps) {
  return (
    <span
      aria-hidden="true"
      className={`ce-flow-y absolute left-1/2 top-0 size-1.5 rounded-full bg-accent ${className}`}
      style={
        {
          '--flow-distance': `${distance}px`,
          '--flow-duration': `${duration}s`,
          '--flow-delay': `${delay}ms`,
        } as CSSProperties
      }
    />
  );
}

interface HorizontalFlowDotProps {
  distance: number;
  delay?: number;
  duration?: number;
}

/** The same packet, travelling left to right. */
export function HorizontalFlowDot({ distance, delay = 0, duration = 1.6 }: HorizontalFlowDotProps) {
  return (
    <span
      aria-hidden="true"
      className="ce-flow-x absolute left-0 top-1/2 size-1.5 rounded-full bg-accent"
      style={
        {
          '--flow-distance': `${distance}px`,
          '--flow-duration': `${duration}s`,
          '--flow-delay': `${delay}ms`,
        } as CSSProperties
      }
    />
  );
}

interface HorizontalLinkProps {
  width: number;
  active: boolean;
  flowing: boolean;
  delay?: number;
}

/** A single left-to-right hop between two nodes laid out in a row. */
export function HorizontalLink({ width, active, flowing, delay = 0 }: HorizontalLinkProps) {
  return (
    <div aria-hidden="true" className="relative h-px self-center" style={{ width }}>
      <span
        className={`absolute inset-0 transition-colors duration-500 ${
          active ? 'bg-accent/60' : 'bg-line-strong'
        }`}
      />
      {flowing && active ? <HorizontalFlowDot distance={width} delay={delay} /> : null}
    </div>
  );
}

interface VerticalLinkProps {
  height: number;
  active: boolean;
  flowing: boolean;
  /** Which way packets travel. `both` sends one each way, offset in time. */
  flow?: 'down' | 'up' | 'both';
  delay?: number;
  className?: string;
}

/** A single vertical hop, optionally carrying travelling data dots. */
export function VerticalLink({
  height,
  active,
  flowing,
  flow = 'down',
  delay = 0,
  className = '',
}: VerticalLinkProps) {
  const dots: { distance: number; delay: number; atBottom: boolean }[] = [];
  if (flow === 'down' || flow === 'both') {
    dots.push({ distance: height, delay, atBottom: false });
  }
  if (flow === 'up' || flow === 'both') {
    dots.push({ distance: -height, delay: delay + (flow === 'both' ? 750 : 0), atBottom: true });
  }

  return (
    <div aria-hidden="true" className={`relative mx-auto w-px ${className}`} style={{ height }}>
      <span
        className={`absolute inset-0 transition-colors duration-500 ${
          active ? 'bg-accent/60' : 'bg-line-strong'
        }`}
      />

      {flowing && active
        ? dots.map((dot) => (
            <span
              key={dot.atBottom ? 'up' : 'down'}
              className="absolute inset-x-0"
              style={dot.atBottom ? { bottom: 0 } : { top: 0 }}
            >
              <FlowDot distance={dot.distance} delay={dot.delay} />
            </span>
          ))
        : null}
    </div>
  );
}

interface FanBusProps {
  /** How many columns the bus serves. Centres match an n-column grid. */
  columns?: number;
  /** `down` fans out from one node, `up` converges onto one node. */
  direction: 'down' | 'up';
  active: boolean;
  flowing: boolean;
  stub?: number;
  drop?: number;
}

/**
 * The split between a single node and a row of n nodes. Column centres are
 * placed at (i + 0.5) / n, which is exactly where an n-column grid puts
 * them, so the drops always meet the cards they belong to.
 */
export function FanBus({
  columns = 3,
  direction,
  active,
  flowing,
  stub = 14,
  drop = 14,
}: FanBusProps) {
  const total = stub + drop;
  const busOffset = direction === 'down' ? stub : drop;
  const tone = active ? 'bg-accent/60' : 'bg-line-strong';
  const centres = Array.from({ length: columns }, (_, i) => ((i + 0.5) / columns) * 100);
  const first = centres[0];
  const last = centres[centres.length - 1];

  return (
    <div aria-hidden="true" className="relative w-full" style={{ height: total }}>
      {/* Trunk to / from the single node */}
      <span
        className={`absolute left-1/2 w-px -translate-x-1/2 transition-colors duration-500 ${tone}`}
        style={direction === 'down' ? { top: 0, height: stub } : { bottom: 0, height: stub }}
      />

      {/* Horizontal bus spanning the outer two columns */}
      <span
        className={`absolute h-px transition-colors duration-500 ${tone}`}
        style={{ left: `${first}%`, right: `${100 - last}%`, top: busOffset }}
      />

      {/* Drops to / from each column */}
      {centres.map((centre, i) => (
        <span
          key={centre}
          className={`absolute w-px -translate-x-1/2 transition-colors duration-500 ${tone}`}
          style={{
            left: `${centre}%`,
            height: drop,
            ...(direction === 'down' ? { top: busOffset } : { bottom: busOffset }),
            transitionDelay: `${i * 160}ms`,
          }}
        />
      ))}

      {/* Packets ride the drops — outward when fanning out, inward when
          converging — staggered left to right. */}
      {flowing && active
        ? centres.map((centre, i) => (
            <span
              key={`dot-${centre}`}
              className="absolute"
              style={{ left: `${centre}%`, top: direction === 'down' ? busOffset : 0 }}
            >
              <FlowDot distance={drop} delay={i * 260} />
            </span>
          ))
        : null}
    </div>
  );
}
