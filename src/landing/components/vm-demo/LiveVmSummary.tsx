import InfraChain from './InfraChain';
import { formatEur } from '../../lib/vmPricing';
import type { VmDemo } from '../../hooks/useVmDemo';

interface LiveVmSummaryProps {
  demo: VmDemo;
}

/** Configuration mirror shown beside the wizard, updating on every change. */
export default function LiveVmSummary({ demo }: LiveVmSummaryProps) {
  const { config, region, os, cpu, ramGb, price, readiness, step } = demo;

  /* `mono` marks true machine values — identifiers and codes. Plain product
     names read better in the body face. */
  const rows = [
    { label: 'Instance', value: config.name, mono: true },
    { label: 'Region', value: region.id, mono: true },
    { label: 'OS', value: `${os.name} ${os.version}`, mono: false },
    { label: 'Compute', value: `${cpu} vCPU · ${ramGb} GB`, mono: true },
    {
      label: 'Storage',
      value: `${config.diskGb} GB ${config.storageType === 'nvme' ? 'NVMe' : 'SSD'}`,
      mono: true,
    },
  ];

  return (
    <div className="rounded-card border border-line bg-surface">
      <div className="flex items-center justify-between gap-3 border-b border-line bg-canvas-sunk/60 px-4 py-2.5">
        <p className="text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-ink-soft">
          Live summary
        </p>
        <span className="font-mono text-[0.6875rem] font-medium text-accent-text">{readiness}% ready</span>
      </div>

      {/* Readiness */}
      <div className="px-4 pt-3">
        <div
          className="h-1.5 overflow-hidden rounded-full bg-line"
          role="progressbar"
          aria-valuenow={readiness}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Deployment readiness"
        >
          <div
            className="h-full rounded-full bg-accent transition-[width] duration-300 ease-out"
            style={{ width: `${readiness}%` }}
          />
        </div>
      </div>

      <dl className="px-4 py-2.5">
        {rows.map((row, index) => (
          <div
            key={row.label}
            className={`flex items-baseline justify-between gap-3 py-2 ${
              index > 0 ? 'border-t border-line' : ''
            }`}
          >
            <dt className="shrink-0 text-[0.8125rem] text-ink-soft">{row.label}</dt>
            <dd
              className={`truncate text-right text-[0.875rem] font-semibold text-ink ${
                row.mono ? 'font-mono' : ''
              }`}
            >
              {row.value}
            </dd>
          </div>
        ))}
      </dl>

      {/* Price — the one accent surface in the panel */}
      <div className="mx-4 mb-3 rounded-card border border-accent-border/35 bg-accent-tint px-4 py-3">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-[0.8125rem] font-medium text-ink">Estimated monthly</p>
          <p className="font-mono text-[1.25rem] font-bold leading-tight tracking-[-0.01em] text-accent-text">
            {formatEur(price.total)}
          </p>
        </div>
        <p className="mt-0.5 text-[0.6875rem] leading-tight text-ink-faint">Illustrative estimate</p>
      </div>

      {/* Request path */}
      <div className="border-t border-line px-4 py-3">
        <p className="mb-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-ink-soft">
          Request path
        </p>
        <InfraChain
          region={region.id}
          osLabel={`${os.name} ${os.version}`}
          sizeLabel={`${cpu} vCPU · ${ramGb} GB`}
          storageLabel={`${config.diskGb} GB ${config.storageType === 'nvme' ? 'NVMe' : 'SSD'}`}
          activeCount={Math.min(5, step + 2)}
        />
      </div>
    </div>
  );
}
