import StatusDot from '../primitives/StatusDot';
import type { VmDemo } from '../../hooks/useVmDemo';

interface VmOverviewProps {
  demo: VmDemo;
  statusLabel: string;
  running: boolean;
}

const formatTime = (date: Date) =>
  date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

export default function VmOverview({ demo, statusLabel, running }: VmOverviewProps) {
  const { config, region, os, cpu, ramGb, instance, firewallRules } = demo;
  if (!instance) return null;

  const groups: { title: string; rows: { label: string; value: string }[] }[] = [
    {
      title: 'Instance',
      rows: [
        { label: 'Name', value: config.name },
        { label: 'Status', value: statusLabel },
        { label: 'Region', value: `${region.name} · ${region.id}` },
        { label: 'Operating system', value: `${os.name} ${os.version}` },
        { label: 'Created', value: formatTime(instance.createdAt) },
      ],
    },
    {
      title: 'Resources',
      rows: [
        { label: 'vCPU', value: String(cpu) },
        { label: 'Memory', value: `${ramGb} GB` },
        {
          label: 'Boot disk',
          value: `${config.diskGb} GB ${config.storageType === 'nvme' ? 'NVMe' : 'SSD'}`,
        },
        {
          label: 'Backups',
          value: config.snapshots
            ? `${config.snapshotFrequency === 'daily' ? 'Daily' : 'Weekly'} snapshots`
            : 'None',
        },
      ],
    },
    {
      title: 'Network',
      rows: [
        { label: 'Private IP', value: instance.privateIp },
        { label: 'Public IP', value: instance.publicIp ?? 'Not assigned' },
        { label: 'Hostname', value: instance.hostname },
        {
          label: 'Firewall',
          value: config.firewall
            ? firewallRules.map((rule) => `${rule.name}/${rule.port}`).join(', ')
            : 'Disabled',
        },
      ],
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {groups.map((group) => (
        <section key={group.title} className="rounded-card border border-line bg-canvas/70 p-1">
          <h4 className="px-4 pb-1 pt-3 text-[0.6875rem] font-medium uppercase tracking-[0.06em] text-ink-faint">
            {group.title}
          </h4>
          <dl>
            {group.rows.map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-3 border-t border-line px-4 py-2.5"
              >
                <dt className="shrink-0 text-[0.75rem] text-ink-soft">{row.label}</dt>
                <dd className="min-w-0 break-all text-right font-mono text-[0.75rem] font-medium text-ink">
                  {row.label === 'Status' ? (
                    <span className="inline-flex items-center gap-1.5">
                      <StatusDot tone={running ? 'ok' : 'idle'} pulse={running} />
                      {row.value}
                    </span>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
