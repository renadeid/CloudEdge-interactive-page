import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import StatusDot from '../primitives/StatusDot';
import { HorizontalLink } from '../primitives/FlowConnectors';

/**
 * The window every capability visualization is drawn inside.
 *
 * It is deliberately landscape — a console screen with a left-to-right
 * request path, a detail band and a figure strip — which is what keeps it
 * distinct from the narrow vertical topology cards used in the Platform
 * section, even where the two describe the same service.
 */

export interface PathNode {
  id: string;
  icon: LucideIcon;
  label: string;
  meta?: string;
  /** Nodes light in sequence as the scene's loop advances. */
  active?: boolean;
}

export interface FrameStat {
  label: string;
  value: string;
  tone?: 'ink' | 'ok' | 'info';
}

const STAT_TONE = {
  ink: 'text-ink',
  ok: 'text-ok',
  info: 'text-info',
} as const;

const LINK_WIDTH = 26;

interface ExplorerFrameProps {
  /** Path shown in the window's address line. */
  route: string;
  status: string;
  nodes: readonly PathNode[];
  stats: readonly FrameStat[];
  flowing: boolean;
  children: ReactNode;
}

export default function ExplorerFrame({
  route,
  status,
  nodes,
  stats,
  flowing,
  children,
}: ExplorerFrameProps) {
  return (
    <div className="overflow-hidden rounded-card border border-line bg-surface shadow-panel">
      {/* Window chrome */}
      <div className="flex items-center gap-2 border-b border-line bg-canvas-sunk/50 px-4 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
          <span className="size-2 rounded-full bg-line-strong" />
        </span>
        <p className="ml-1 truncate font-mono text-[0.6875rem] text-ink-faint">
          console.cloudedge.com{route}
        </p>
        <span className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full bg-ok-tint px-2 py-0.5 font-mono text-[0.625rem] font-medium text-ok">
          <StatusDot tone="ok" pulse />
          {status}
        </span>
      </div>

      {/* Request path. Scrolls inside itself on narrow screens rather than
          shrinking the nodes into unreadability — the page never scrolls. */}
      <div className="ce-no-scrollbar overflow-x-auto px-4 py-5 sm:px-5">
        <ol className="flex min-w-max items-stretch justify-center gap-0">
          {nodes.map((node, index) => (
            <li key={node.id} className="flex items-stretch">
              <div
                /* Sized so the four-node views clear the visual column at
                   every two-column width without falling back to the
                   frame's internal scroll. */
                className={`flex w-[104px] flex-col items-center gap-1.5 rounded-control border px-2 py-3 text-center transition-[border-color,background-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] sm:w-[112px] xl:w-[124px] ${
                  node.active
                    ? 'border-accent-border bg-accent-tint'
                    : 'border-line bg-canvas'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`inline-flex size-8 items-center justify-center rounded-lg transition-colors duration-500 ${
                    node.active ? 'bg-accent text-on-accent' : 'bg-canvas-sunk text-ink-faint'
                  }`}
                >
                  <node.icon className="size-4" />
                </span>

                <span className="text-[0.75rem] font-medium leading-tight text-ink">
                  {node.label}
                </span>
                {node.meta ? (
                  <span className="truncate font-mono text-[0.625rem] leading-tight text-ink-soft">
                    {node.meta}
                  </span>
                ) : null}
              </div>

              {index < nodes.length - 1 ? (
                <HorizontalLink
                  width={LINK_WIDTH}
                  active={Boolean(node.active)}
                  flowing={flowing}
                  delay={index * 320}
                />
              ) : null}
            </li>
          ))}
        </ol>
      </div>

      {/* Detail band — whatever this particular capability needs to show.
          Every view's content is authored to sit under this floor, so all
          five frames render at exactly the same height and switching
          capability cannot move the section's bottom edge. */}
      <div className="flex min-h-[212px] flex-col justify-center gap-4 border-t border-line px-4 py-4 sm:px-5">
        {children}
      </div>

      {/* Figure strip. The 1px rules are the grid's own gap, so they stay
          exact at two and at four columns. */}
      <dl className="grid grid-cols-2 gap-px border-t border-line bg-line sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-canvas px-3.5 py-2.5">
            <dt className="truncate text-[0.5625rem] font-medium uppercase tracking-[0.08em] text-ink-faint">
              {stat.label}
            </dt>
            <dd
              className={`mt-0.5 truncate font-mono text-[0.75rem] font-medium tabular-nums ${
                STAT_TONE[stat.tone ?? 'ink']
              }`}
            >
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Detail-band building blocks                                         */
/* ------------------------------------------------------------------ */

interface FrameMeterProps {
  label: string;
  value: string;
  percent: number;
  tone?: 'accent' | 'info';
}

/** A labelled progress or capacity bar. */
export function FrameMeter({ label, value, percent, tone = 'accent' }: FrameMeterProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[0.75rem] font-medium text-ink">{label}</p>
        <p className="font-mono text-[0.75rem] font-medium text-ink tabular-nums">{value}</p>
      </div>
      <div
        className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
      >
        <div
          className={`h-full rounded-full transition-[width] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            tone === 'info' ? 'bg-info' : 'bg-accent'
          }`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

/** Fixed heights and phases per bar — a live signal with no JS behind it. */
const BAR_SHAPE = [
  0.42, 0.66, 0.5, 0.78, 0.58, 0.9, 0.62, 0.46, 0.72, 0.54, 0.84, 0.6, 0.48, 0.76, 0.56, 0.68,
  0.44, 0.82, 0.52, 0.7,
];

interface FrameActivityProps {
  label: string;
  value: string;
}

/** The scanning activity graph used by the network and monitoring views. */
export function FrameActivity({ label, value }: FrameActivityProps) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[0.75rem] font-medium text-ink">{label}</p>
        <p className="font-mono text-[0.75rem] font-medium text-ink tabular-nums">{value}</p>
      </div>

      {/* Only the leading edge of the graph carries the accent — the rest
          stays neutral, so a live signal doesn't become a green block. */}
      <div aria-hidden="true" className="mt-2 flex h-9 items-end gap-[3px]">
        {BAR_SHAPE.map((min, index) => (
          <span
            key={index}
            className={`ce-bar flex-1 rounded-sm ${
              index >= BAR_SHAPE.length - 4 ? 'bg-accent/70' : 'bg-line-strong'
            }`}
            style={
              {
                height: `${Math.round(min * 100)}%`,
                '--bar-min': String(0.45 + (index % 4) * 0.1),
                '--bar-delay': `${(index % 7) * 180}ms`,
                '--bar-duration': `${2.2 + (index % 3) * 0.5}s`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}

interface FrameRowsProps {
  title: string;
  rows: readonly { label: string; value: string; tone?: 'ok' | 'idle' | 'info' }[];
}

const ROW_TONE = {
  ok: 'bg-ok-tint text-ok',
  info: 'bg-info-tint text-info',
  idle: 'bg-canvas-sunk text-ink-soft',
} as const;

/** A short labelled list — firewall rules, recent events. */
export function FrameRows({ title, rows }: FrameRowsProps) {
  return (
    <div>
      <p className="text-[0.5625rem] font-medium uppercase tracking-[0.08em] text-ink-faint">
        {title}
      </p>
      <ul className="mt-1.5">
        {rows.map((row, index) => (
          <li
            key={row.label}
            className={`flex items-center justify-between gap-3 py-1.5 ${
              index > 0 ? 'border-t border-line' : ''
            }`}
          >
            <span className="truncate font-mono text-[0.75rem] text-ink">{row.label}</span>
            <span
              className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[0.625rem] font-medium ${
                ROW_TONE[row.tone ?? 'idle']
              }`}
            >
              {row.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
