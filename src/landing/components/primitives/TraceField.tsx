import { useId } from 'react';

/**
 * The page signature: an orthogonal routed-trace field, the way network
 * topology and PCB routing are actually drawn. Small packets travel the
 * traces via `offset-path`, so a single CSS media query stops them for
 * reduced-motion users.
 *
 * The artboard is sized close to a real viewport (1440x600) so `slice`
 * scaling stays near 1:1 — at a smaller artboard the scale factor stretches
 * short routing segments into hard full-height lines.
 *
 * Routes are kept to the left and right margins so they never run behind
 * the headline, and vertical runs stay short so they read as routing.
 */

const TRACES = [
  { d: 'M-40 120 H180 Q212 120 212 152 V240 Q212 272 244 272 H430', duration: 13, delay: 0 },
  { d: 'M-40 476 H120 Q152 476 152 444 V336 Q152 304 184 304 H310', duration: 16, delay: 3.1 },
  { d: 'M1480 92 H1244 Q1212 92 1212 124 V212 Q1212 244 1180 244 H1010', duration: 14.5, delay: 1.4 },
  { d: 'M1480 404 H1304 Q1272 404 1272 372 V304 Q1272 272 1240 272 H1124', duration: 11, delay: 4.2 },
  { d: 'M1480 536 H1188 Q1156 536 1156 504 V446 Q1156 414 1124 414 H986', duration: 17, delay: 2.2 },
];

/** Junction points where a route turns — the visual nodes of the fabric. */
const NODES = [
  { cx: 212, cy: 152 },
  { cx: 212, cy: 272 },
  { cx: 152, cy: 444 },
  { cx: 152, cy: 304 },
  { cx: 1212, cy: 124 },
  { cx: 1212, cy: 244 },
  { cx: 1272, cy: 372 },
  { cx: 1156, cy: 504 },
  { cx: 1156, cy: 414 },
];

interface TraceFieldProps {
  className?: string;
}

export default function TraceField({ className = '' }: TraceFieldProps) {
  const uid = useId().replace(/:/g, '');

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMid slice"
        className="size-full"
        focusable="false"
      >
        <defs>
          <pattern id={`${uid}-grid`} width="32" height="32" patternUnits="userSpaceOnUse">
            <path
              d="M32 0 H0 V32"
              fill="none"
              stroke="var(--color-line)"
              strokeWidth="1"
              strokeOpacity="0.6"
            />
          </pattern>

          {/* Fades the fabric out toward the centre so text always sits clean */}
          <radialGradient id={`${uid}-fade`} cx="50%" cy="50%" r="52%">
            <stop offset="0%" stopColor="var(--color-canvas)" stopOpacity="0.92" />
            <stop offset="55%" stopColor="var(--color-canvas)" stopOpacity="0.45" />
            <stop offset="100%" stopColor="var(--color-canvas)" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1440" height="600" fill={`url(#${uid}-grid)`} />

        {TRACES.map((trace) => (
          <path
            key={trace.d}
            d={trace.d}
            fill="none"
            stroke="var(--color-line-strong)"
            strokeWidth="1.25"
            strokeLinecap="round"
          />
        ))}

        {NODES.map((node) => (
          <circle
            key={`${node.cx}-${node.cy}`}
            cx={node.cx}
            cy={node.cy}
            r="3"
            fill="var(--color-canvas)"
            stroke="var(--color-line-strong)"
            strokeWidth="1.25"
          />
        ))}

        {/* Packets ride the same routes */}
        {TRACES.map((trace) => (
          <circle
            key={`packet-${trace.d}`}
            r="3"
            fill="var(--color-accent)"
            fillOpacity="0.55"
            className="ce-packet"
            style={
              {
                offsetPath: `path("${trace.d}")`,
                '--packet-duration': `${trace.duration}s`,
                '--packet-delay': `${trace.delay}s`,
              } as React.CSSProperties
            }
          />
        ))}

        <rect width="1440" height="600" fill={`url(#${uid}-fade)`} />
      </svg>
    </div>
  );
}
