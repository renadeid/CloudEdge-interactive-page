import { AlertCircle, ShieldCheck } from 'lucide-react';

import { formatEur } from '../../../lib/vmPricing';
import type { VmDemo } from '../../../hooks/useVmDemo';

interface ReviewStepProps {
  demo: VmDemo;
}

export default function ReviewStep({ demo }: ReviewStepProps) {
  const { config, region, os, cpu, ramGb, price, nameError, firewallRules, setConfig } = demo;

  const rows: { label: string; value: string }[] = [
    { label: 'Region', value: `${region.name} · ${region.id}` },
    { label: 'Operating system', value: `${os.name} ${os.version}` },
    { label: 'vCPU', value: String(cpu) },
    { label: 'RAM', value: `${ramGb} GB` },
    { label: 'Boot disk', value: `${config.diskGb} GB` },
    {
      label: 'Storage type',
      value: config.storageType === 'nvme' ? 'Premium NVMe' : 'Standard SSD',
    },
    { label: 'Public IPv4', value: config.publicIp ? 'Enabled' : 'Disabled' },
    { label: 'Private network', value: config.privateNetwork ? 'Enabled' : 'Disabled' },
    {
      label: 'Firewall',
      value: config.firewall ? `${firewallRules.length} rules` : 'Disabled',
    },
    {
      label: 'Backups',
      value: config.snapshots
        ? `${config.snapshotFrequency === 'daily' ? 'Daily' : 'Weekly'} snapshots`
        : 'None',
    },
  ];

  const errorId = 'vm-name-error';

  return (
    <div className="space-y-4">
      {/* Instance name */}
      <div>
        <label htmlFor="vm-name" className="block text-[0.875rem] font-medium leading-snug text-ink">
          Instance name
        </label>
        <input
          id="vm-name"
          type="text"
          value={config.name}
          onChange={(event) => setConfig({ name: event.target.value })}
          aria-invalid={nameError ? 'true' : 'false'}
          aria-describedby={nameError ? errorId : undefined}
          spellCheck={false}
          autoComplete="off"
          className={`mt-1.5 w-full rounded-lg border bg-surface px-3 py-2 font-mono text-[0.875rem] text-ink transition-colors duration-200 placeholder:text-ink-faint ${
            nameError ? 'border-warn' : 'border-line focus:border-accent'
          }`}
        />
        {nameError ? (
          <p
            id={errorId}
            role="alert"
            className="mt-1.5 flex items-start gap-1.5 text-[0.8125rem] leading-snug text-warn"
          >
            <AlertCircle className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
            {nameError}
          </p>
        ) : (
          <p className="mt-1.5 font-mono text-[0.6875rem] leading-snug text-ink-faint">
            3–32 characters · lowercase letters, numbers and hyphens · must begin with a letter
          </p>
        )}
      </div>

      {/* Summary table — two columns from `sm` up, so ten rows read as five.
          The row rules are drawn per column, with a divider down the middle. */}
      <dl className="grid grid-cols-1 rounded-card border border-line bg-surface p-1 sm:grid-cols-2">
        {rows.map((row, index) => (
          <div
            key={row.label}
            className={`flex items-center justify-between gap-3 border-line px-3 py-2 sm:even:border-l ${
              index > 1 ? 'border-t' : index === 1 ? 'border-t sm:border-t-0' : ''
            }`}
          >
            <dt className="shrink-0 text-[0.8125rem] leading-tight text-ink-soft">{row.label}</dt>
            <dd className="truncate text-right font-mono text-[0.8125rem] font-medium leading-tight text-ink">
              {row.value}
            </dd>
          </div>
        ))}

        <div className="flex items-center justify-between gap-4 border-t border-line bg-accent-tint px-3 py-2.5 sm:col-span-2">
          <dt className="text-[0.875rem] font-medium text-ink">Estimated monthly cost</dt>
          <dd className="text-right font-mono text-[1rem] font-semibold text-accent-text">
            {formatEur(price.total)}
          </dd>
        </div>
      </dl>

      <p className="flex items-start gap-2 rounded-lg border border-line bg-canvas/70 px-3 py-2 text-[0.8125rem] leading-snug text-ink-soft">
        <ShieldCheck className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden="true" />
        Everything looks ready. CloudEdge will configure compute, storage, networking, and security
        automatically.
      </p>
    </div>
  );
}
