import type { VmMetricsState } from '../../hooks/useVmDemo';

interface VmMetricsProps {
  metrics: VmMetricsState;
  ramGb: number;
  diskGb: number;
  live: boolean;
}

/** Builds a smooth polyline across a fixed 100x32 box. */
function sparkline(values: number[], max: number) {
  if (values.length < 2) return '';
  const step = 100 / (values.length - 1);
  return values
    .map((value, index) => {
      const x = index * step;
      const y = 32 - Math.min(1, value / max) * 30;
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

function Bar({ label, value, max, display }: { label: string; value: number; max: number; display: string }) {
  const percent = Math.min(100, Math.round((value / max) * 100));

  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-[0.8125rem] text-ink-soft">{label}</p>
        <p className="font-mono text-[0.8125rem] font-medium text-ink tabular-nums">{display}</p>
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
          className="h-full rounded-full bg-accent transition-[width] duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export default function VmMetrics({ metrics, ramGb, diskGb, live }: VmMetricsProps) {
  return (
    <div className="space-y-5">
      <p aria-live="polite" className="sr-only">
        {live
          ? `CPU ${metrics.cpu.toFixed(0)} percent, memory ${metrics.memGb.toFixed(1)} of ${ramGb} gigabytes.`
          : 'Instance is not running. Metrics paused.'}
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <Bar label="CPU usage" value={metrics.cpu} max={100} display={`${metrics.cpu.toFixed(0)}%`} />
        <Bar
          label="Memory"
          value={metrics.memGb}
          max={ramGb}
          display={`${metrics.memGb.toFixed(1)} GB / ${ramGb} GB`}
        />
        <Bar
          label="Disk"
          value={metrics.diskGb}
          max={diskGb}
          display={`${metrics.diskGb.toFixed(1)} GB / ${diskGb} GB`}
        />
        <Bar
          label="Network"
          value={metrics.netMbps}
          max={10}
          display={`${metrics.netMbps.toFixed(2)} Mb/s`}
        />
      </div>

      {/* Trend lines */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {[
          { title: 'CPU', values: metrics.cpuHistory, max: 100, stroke: 'var(--color-accent)' },
          { title: 'Network', values: metrics.netHistory, max: 10, stroke: 'var(--color-info)' },
        ].map((chart) => (
          <figure key={chart.title} className="rounded-card border border-line bg-canvas/70 p-3">
            <figcaption className="text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-ink-faint">
              {chart.title} · last 60s
            </figcaption>
            <svg
              viewBox="0 0 100 32"
              preserveAspectRatio="none"
              className="mt-2 h-12 w-full"
              role="img"
              aria-label={`${chart.title} trend over the last minute`}
            >
              <path
                d={sparkline(chart.values, chart.max)}
                fill="none"
                stroke={chart.stroke}
                strokeWidth="1.5"
                strokeLinejoin="round"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </figure>
        ))}
      </div>

      <p className="font-mono text-[0.625rem] text-ink-faint">
        Simulated telemetry — values are generated in the browser.
      </p>
    </div>
  );
}
